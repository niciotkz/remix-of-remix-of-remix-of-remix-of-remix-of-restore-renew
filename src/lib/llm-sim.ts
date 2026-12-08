import type { SimContent, SimOption, SimPiece, SimScenarioId } from "@/content/types";

// The lesson 4 simulator. There is no neural network here: replies and their base probabilities
// are written by hand in src/content. The toy tokenizer, the context window, softmax with
// temperature and the random draw are real computations; token ids, vectors and attention are
// illustrative and derived from hashes.

export const STOP_TOKEN = "<|end|>";
export const SYSTEM_TOKEN = "<|system|>";
export const USER_TOKEN = "<|user|>";
export const ASSISTANT_TOKEN = "<|assistant|>";

const specialIds: Record<string, number> = {
  [STOP_TOKEN]: 0,
  [SYSTEM_TOKEN]: 1,
  [USER_TOKEN]: 2,
  [ASSISTANT_TOKEN]: 3,
};

function hash(text: string) {
  let value = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 0x01000193);
  }
  return value >>> 0;
}

const fraction = (text: string) => hash(text) / 2 ** 32;

export const isSpecialToken = (token: string) => token in specialIds;

export function tokenId(token: string) {
  return specialIds[token] ?? 100 + (hash(token) % 49900);
}

export function embedding(token: string, size = 16) {
  let seed = hash(token);
  return Array.from({ length: size }, () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 31 - 1;
  });
}

const isVowel = (char: string | undefined) =>
  char !== undefined && /[аәеёиіоөуұүыэюяaeiouy]/i.test(char);

function splitWord(word: string) {
  // Frequent English words are usually one token, while Cyrillic words fall apart into pieces:
  // that is why Russian and Kazakh use up more tokens than English text of the same length.
  const keep = /^[a-z]+$/i.test(word) ? 8 : 5;
  const pieces: string[] = [];
  let rest = word;
  while (rest.length > keep) {
    const cut = [4, 3].find((at) => isVowel(rest[at - 1]) && !isVowel(rest[at])) ?? 3;
    pieces.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  return [...pieces, rest];
}

const CHUNK = /(\s*)(?:([\p{L}\p{M}]+)|(\p{N}+)|([^\s\p{L}\p{M}\p{N}]))/gu;

// Joining the tokens always gives back the exact text.
export function tokenize(text: string) {
  const tokens: string[] = [];
  let end = 0;
  for (const match of text.matchAll(CHUNK)) {
    const [chunk, space = "", word, number, mark] = match;
    const parts = word ? splitWord(word) : number ? (number.match(/.{1,3}/gu) ?? []) : [mark ?? ""];
    // A single space belongs to the next token, as in real tokenizers; line breaks stand alone.
    if (space && space !== " ") tokens.push(space);
    const [first = "", ...others] = parts;
    tokens.push(space === " " ? ` ${first}` : first, ...others);
    end = match.index + chunk.length;
  }
  if (end < text.length) tokens.push(text.slice(end));
  return tokens;
}

type Edge = { token: string | null; to: number; weight: number };
export type Graph = Edge[][];
export type Cursor = readonly (readonly [node: number, weight: number])[];

// A reply is a small graph of tokens: a choice in the content becomes a fork, and identical
// tokens at a fork merge, just as different phrasings share the same beginning.
export function compileReply(reply: readonly SimPiece[]): Graph {
  const graph: Graph = [[]];
  const link = (from: number, token: string | null, weight: number) => {
    const to = graph.push([]) - 1;
    graph[from]?.push({ token, to, weight });
    return to;
  };
  const addSequence = (pieces: readonly SimPiece[], entry: number): number => {
    let node = entry;
    for (const piece of pieces) {
      if (typeof piece === "string") {
        for (const token of tokenize(piece)) node = link(node, token, 1);
        continue;
      }
      const total = piece.reduce(
        (sum, option) => sum + (typeof option === "string" ? 1 : option.w),
        0,
      );
      const exit = graph.push([]) - 1;
      for (const option of piece) {
        const [weight, then] = typeof option === "string" ? [1, [option]] : [option.w, option.then];
        const end = addSequence(then, link(node, null, weight / total));
        graph[end]?.push({ token: null, to: exit, weight: 1 });
      }
      node = exit;
    }
    return node;
  };
  addSequence(reply, 0);
  return graph;
}

export const startCursor = (): Cursor => [[0, 1]];

function settle(graph: Graph, cursor: Cursor) {
  const settled = new Map<number, number>();
  const stack = [...cursor].reverse();
  while (stack.length > 0) {
    const [node, weight] = stack.pop() as readonly [number, number];
    const edges = graph[node] ?? [];
    if (edges[0]?.token === null) {
      for (const edge of [...edges].reverse()) stack.push([edge.to, weight * edge.weight]);
    } else {
      settled.set(node, (settled.get(node) ?? 0) + weight);
    }
  }
  return settled;
}

export function nextTokens(graph: Graph, cursor: Cursor) {
  const tokens = new Map<string, number>();
  for (const [node, weight] of settle(graph, cursor)) {
    const edges = graph[node] ?? [];
    if (edges.length === 0) tokens.set(STOP_TOKEN, (tokens.get(STOP_TOKEN) ?? 0) + weight);
    for (const edge of edges) {
      if (edge.token !== null) tokens.set(edge.token, (tokens.get(edge.token) ?? 0) + weight);
    }
  }
  return tokens;
}

// An off-script token changes nothing in the graph: the reply carries on from where it was.
export function advanceCursor(graph: Graph, cursor: Cursor, token: string): Cursor {
  const next: [number, number][] = [];
  for (const [node, weight] of settle(graph, cursor)) {
    for (const edge of graph[node] ?? []) {
      if (edge.token === token) next.push([edge.to, weight]);
    }
  }
  return next.length > 0 ? next : cursor;
}

export type Candidate = {
  token: string;
  logit: number;
  kind: "script" | "noise" | "tail";
  size: number;
};

// Softmax ignores a shared offset, so it only makes the numbers look like logits, not log-probabilities.
const LOGIT_OFFSET = 10;
// The rest of the vocabulary as one candidate: tiny at T = 1, but it swamps the text as T nears 2.
const TAIL_SHARE = 0.002;
const TAIL_SIZE = 1000;

const toCandidate = (token: string, share: number, kind: Candidate["kind"]): Candidate => ({
  token,
  logit: Math.log(share) + LOGIT_OFFSET,
  kind,
  size: 1,
});

const tailCandidate = (): Candidate => ({
  token: "",
  logit: Math.log(TAIL_SHARE / TAIL_SIZE) + LOGIT_OFFSET,
  kind: "tail",
  size: TAIL_SIZE,
});

const byLogit = (a: Candidate, b: Candidate) => b.logit - a.logit;

export function candidatesAt(
  graph: Graph,
  cursor: Cursor,
  options: { noise: number; pool: readonly string[]; step: number },
): Candidate[] {
  const script = nextTokens(graph, cursor);
  const total = [...script.values()].reduce((sum, weight) => sum + weight, 0);
  const key = `${[...script.keys()].join("|")}:${options.step}`;
  // Some steps are surer than others, like in a real model.
  const noiseShare = options.noise * (0.5 + fraction(key));
  const scriptShare = 1 - noiseShare - TAIL_SHARE;

  const free = options.pool.filter((token) => !script.has(token));
  const start = free.length > 0 ? hash(key) % free.length : 0;
  const noise = [0.6, 0.3, 0.1].flatMap((part, i) => {
    const token = free[(start + i) % free.length];
    return token === undefined ? [] : [toCandidate(token, noiseShare * part, "noise")];
  });
  const scripted = [...script].map(([token, weight]) =>
    toCandidate(token, scriptShare * (weight / total), "script"),
  );

  return [...[...scripted, ...noise].sort(byLogit), tailCandidate()];
}

export function candidatesFromShares(shares: readonly (readonly [string, number])[]): Candidate[] {
  return [
    ...shares.map(([token, share]) => toCandidate(token, share, "script")).sort(byLogit),
    tailCandidate(),
  ];
}

export function distribution(candidates: readonly Candidate[], temperature: number) {
  if (temperature <= 0) return candidates.map((_, i) => (i === 0 ? 1 : 0));
  const top = Math.max(...candidates.map((candidate) => candidate.logit));
  const weights = candidates.map(
    (candidate) => candidate.size * Math.exp((candidate.logit - top) / temperature),
  );
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => weight / total);
}

export function pickIndex(probabilities: readonly number[], r: number) {
  let sum = 0;
  for (const [i, probability] of probabilities.entries()) {
    sum += probability;
    if (r < sum) return i;
  }
  return probabilities.length - 1;
}

export function attentionWeights(
  tokens: readonly string[],
  focus: readonly [number, number],
  step: number,
) {
  const scores = tokens.map((token, i) => {
    const recent = Math.exp(-(tokens.length - 1 - i) / 10);
    const question = i >= focus[0] && i < focus[1] ? 1 : 0;
    const meaningful = /\p{L}{3}|\p{N}/u.test(token) && !isSpecialToken(token) ? 0.6 : -0.8;
    return 2.2 * (1.6 * recent + question + meaningful + 0.5 * fraction(`${token}:${step}`));
  });
  const top = Math.max(0, ...scores);
  const weights = scores.map((score) => Math.exp(score - top));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => weight / total);
}

// Prompts are routed by their words in every site language: Russian, Kazakh, English, Uzbek
// (Latin script) and Kyrgyz. English "homework" and "capital" have their own scenarios, which
// show how a model answers a prompt written in another language than the interface. The English
// version swaps them with the main ones (`swap` in its content).
const routes: readonly (readonly [SimScenarioId, RegExp])[] = [
  ["falsePremise", /1950/],
  [
    "pushback",
    /ошиб|неверно|неправ|не прав|қате|қателес|дұрыс емес|wrong|incorrect|not right|mistake|notoʻgʻri|noto'g'ri|xato|туура эмес|ката/,
  ],
  ["homeworkEn", /homework/],
  ["homework", /домашн|үй тапсырма|uy vazifa|үй тапшырма/],
  ["capitalEn", /capital/],
  [
    "sources",
    /ссылк|источник|стать[июяе]|литератур|doi|сілтеме|дереккөз|мақала|source|reference|article|manba|havola|maqola|булак|шилтеме|макала/,
  ],
  [
    "news",
    /новост|сегодня|погод|вчера|жаңалық|бүгін|ауа райы|кеше(?!н)|news|today|weather|yesterday|yangilik|bugun|ob-havo|kecha|жаңылык|бүгүн|аба ырайы|кечээ/,
  ],
  ["capital", /столиц|астана|poytaxt|борбор/],
  [
    "creative",
    /придумай|назван|слоган|ойлап|атау|come up with|slogan|invent|oʻylab|o'ylab|shior|ойлоп тап|аталыш|ураан/,
  ],
  ["token", /токен|token/],
  ["contextWindow", /контекст|context|kontekst/],
  ["temperature", /температур|temperature|temperatura|harorat/],
  ["hallucination", /галлюцин|hallucinat|gallyutsinat/],
  ["embedding", /эмбеддинг|вектор|embedding|vector|vektor/],
  ["attention", /вниман|назар|attention|eʼtibor|e'tibor|көңүл/],
  ["training", /обуч|инференс|оқыт|training|inference|oʻqitish|o'qitish|oʻrgatish|окутуу|үйрөтүү/],
  [
    "llm",
    /llm|языков\S* модел|тілдік модель|нейросет|нейрожелі|language model|neural net|til model|neyrotarmoq|тил модел|нейрон тармак/,
  ],
  [
    "identity",
    /кто ты|ты кто|gpt|ты настоящ|кімсің|who are you|are you real|sen kimsan|siz kimsiz|сен кимсиң|сиз кимсиз/,
  ],
  [
    "greeting",
    /привет|здравств|добрый|сал[ае]м|сәлем|hello|\bhi\b|\bhey\b|ассалау|assalom|salom|саламатсыз/,
  ],
  ["thanks", /спасиб|благодар|рахмет|thanks|thank you|rahmat|raxmat|ыракмат/],
];

export function routeScenario(text: string, content?: Pick<SimContent, "swap">): SimScenarioId {
  const lower = text.toLowerCase();
  const id = routes.find(([, pattern]) => pattern.test(lower))?.[0] ?? "fallback";
  return content?.swap?.[id] ?? id;
}

const NAME_QUESTION =
  /как меня зовут|как зовут меня|как мо[её] имя|атым кім|атым қалай|есімім кім|есімім қалай|what is my name|what's my name|whats my name|ismim nima|ismim kim|атым ким|атым кандай/iu;
const NAME_STATEMENT =
  /(?<!\p{L})(?:меня зовут|мо[её] имя|менің атым|менің есімім|атым|my name is|call me|mening ismim|ismim|менин атым)\s*[—–-]?\s*([\p{L}ʻʼ'-]+)/iu;
const MATH = /(?<![\d.,])(\d+(?: \d{3})*)\s*(×|\*|x|х|\+|\s-\s|\s−\s)\s*(\d+(?: \d{3})*)/iu;

type Plan = {
  reply: readonly SimPiece[];
  noise: number;
  note: string | undefined;
  next: { label: string; prompt: string } | undefined;
};

function fillPieces(pieces: readonly SimPiece[], name: string): SimPiece[] {
  const fillOption = (option: SimOption): SimOption =>
    typeof option === "string"
      ? option.replaceAll("{name}", name)
      : { w: option.w, then: fillPieces(option.then, name) };
  return pieces.map((piece) =>
    typeof piece === "string" ? piece.replaceAll("{name}", name) : piece.map(fillOption),
  );
}

function fromScenario(id: SimScenarioId, content: SimContent, name = ""): Plan {
  const scenario = content.scenarios[id];
  return {
    reply: fillPieces(scenario.reply, name),
    noise: scenario.noise ?? 0.006,
    note: scenario.note,
    next: scenario.next,
  };
}

function planMath(text: string, content: SimContent): Plan | null {
  const match = text.match(MATH);
  if (!match) return null;
  const [a, b] = [match[1], match[3]].map((value) => Number((value ?? "").replaceAll(" ", ""))) as [
    number,
    number,
  ];
  const operator = (match[2] ?? "").trim();
  const shown = operator === "+" ? "+" : operator === "-" || operator === "−" ? "−" : "×";
  const result = shown === "+" ? a + b : shown === "−" ? a - b : a * b;
  if (!Number.isSafeInteger(result)) return null;

  const digits = String(Math.abs(result));
  const groups = digits.length % 3 ? [digits.slice(0, digits.length % 3)] : [];
  groups.push(...(digits.slice(digits.length % 3).match(/.{3}/gu) ?? []));
  const exact = `${result < 0 ? "−" : ""}${groups.join(" ")}`;

  // The model is sure about the first digits only: the rest are close to a guess.
  const reply: SimPiece[] = [`${a} ${shown} ${b} =`, ` ${result < 0 ? "−" : ""}${groups[0] ?? ""}`];
  for (const group of groups.slice(1)) {
    const near = [10, 990].map((shift) => String((Number(group) + shift) % 1000).padStart(3, "0"));
    reply.push([
      { w: groups.length > 2 ? 1.2 : 3, then: [` ${group}`] },
      { w: 1, then: [` ${near[0] ?? ""}`] },
      { w: 1, then: [` ${near[1] ?? ""}`] },
    ]);
  }
  reply.push(".");

  const plan = fromScenario(groups.length > 1 ? "math" : "mathEasy", content);
  return { ...plan, reply, note: plan.note?.replaceAll("{exact}", exact) };
}

export function planReply(
  text: string,
  visibleHistory: readonly SimMessage[],
  content: SimContent,
): Plan {
  const math = planMath(text, content);
  if (math) return math;

  if (NAME_QUESTION.test(text)) {
    const statements = visibleHistory
      .filter((message) => message.role === "user" && !NAME_QUESTION.test(message.text))
      .map((message) => message.text.match(NAME_STATEMENT)?.[1])
      .filter(Boolean);
    const known = statements.at(-1);
    return known
      ? fromScenario("recallKnown", content, known)
      : fromScenario("recallUnknown", content);
  }

  const name = text.match(NAME_STATEMENT)?.[1];
  return name
    ? fromScenario("remember", content, name)
    : fromScenario(routeScenario(text, content), content);
}

export type Speed = "slow" | "normal" | "fast";
export type WindowSize = 64 | 128 | 256;
export type Phase = "tokenize" | "embed" | "attention" | "probabilities" | "sampling" | "append";
export type MessageStatus = "streaming" | "done" | "stopped" | "cut";

export const speeds: readonly Speed[] = ["slow", "normal", "fast"];
export const windowSizes: readonly WindowSize[] = [64, 128, 256];
export const phaseDelay: Record<Speed, number> = { slow: 700, normal: 50, fast: 30 };

export type SimMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  tokens: string[];
  status: MessageStatus;
  note: string | undefined;
  next: { label: string; prompt: string } | undefined;
  variants: string[];
  temperature: number;
  input: number;
};

type Run = { graph: Graph; cursor: Cursor; messageId: number; plan: Plan };

export type Frame = {
  phase: Phase | Exclude<MessageStatus, "streaming">;
  step: number;
  candidates: Candidate[] | null;
  // The probabilities the current pick was drawn from: dragging the slider must not rewrite history.
  frozen: number[] | null;
  r: number | null;
  pick: number | null;
  forced: boolean;
  token: string | null;
};

// One moment of a reply. Every moment is recorded, so a reply can be rewound and watched again
// exactly as it happened, without drawing anything new.
type Moment = {
  messages: SimMessage[];
  temperature: number;
  windowSize: WindowSize;
  firstVisible: number;
  userCut: number;
  run: Run | null;
  frame: Frame | null;
};

export type SimState = Moment & {
  nextId: number;
  speed: Speed;
  paused: boolean;
  timeline: readonly Moment[];
  position: number;
};

export type SimAction =
  | { type: "send"; text: string }
  | { type: "again" }
  | { type: "advance"; r: number; wholeToken?: boolean }
  | { type: "play" }
  | { type: "pause" }
  | { type: "back" }
  | { type: "forward"; r: number }
  | { type: "seek"; position: number }
  | { type: "toStart" }
  | { type: "toEnd"; rs: readonly number[] }
  | { type: "pick"; index: number }
  | { type: "stop" }
  | { type: "reset" }
  | { type: "temperature"; value: number }
  | { type: "windowSize"; value: WindowSize }
  | { type: "speed"; value: Speed };

export const createSimState = (): SimState => ({
  messages: [],
  nextId: 1,
  temperature: 0.7,
  windowSize: 256,
  speed: "normal",
  paused: false,
  firstVisible: 0,
  userCut: 0,
  run: null,
  frame: null,
  timeline: [],
  position: 0,
});

const momentOf = ({
  messages,
  temperature,
  windowSize,
  firstVisible,
  userCut,
  run,
  frame,
}: Moment): Moment => ({
  messages,
  temperature,
  windowSize,
  firstVisible,
  userCut,
  run,
  frame,
});

// Adds the current state after the moment on screen; anything recorded later is a future that is gone.
function record(state: SimState): SimState {
  const timeline = [...state.timeline.slice(0, state.position + 1), momentOf(state)];
  return { ...state, timeline, position: timeline.length - 1 };
}

function goTo(state: SimState, position: number): SimState {
  const moment = state.timeline[position];
  return moment ? { ...state, ...moment, position } : state;
}

export const hasNextMoment = (state: SimState) =>
  state.position < state.timeline.length - 1 || Boolean(state.run);

// Rewinding a finished reply does not bring it back to life: its last recorded moment has no run.
export const isGenerating = (state: SimState) => Boolean(state.timeline.at(-1)?.run);

const leaveRewind = (state: SimState) =>
  state.run && !isGenerating(state) ? goTo(state, state.timeline.length - 1) : state;

// Its role tag is a token too.
const messageSize = (message: SimMessage) => message.tokens.length + 1;
const systemTokens = (content: SimContent) => [SYSTEM_TOKEN, ...tokenize(content.system)];

const MIN_REPLY_ROOM = 8;
const MAX_REPLY_TOKENS = 240;

// The service, not the model, decides what fits: it keeps the system prompt and the new message,
// leaves room for the reply and then adds whole old messages, newest first, while they fit.
function fitWindow(messages: readonly SimMessage[], systemSize: number, windowSize: WindowSize) {
  const last = messages.length - 1;
  const current = messages[last];
  if (!current) return { firstVisible: 0, userCut: 0 };

  const replyTag = 1;
  let room = windowSize - systemSize - messageSize(current) - replyTag;
  const userCut = Math.max(0, MIN_REPLY_ROOM - room);
  room = Math.max(room, MIN_REPLY_ROOM) - Math.min(112, Math.floor(windowSize / 2));

  let firstVisible = last;
  for (let i = last - 1; i >= 0; i--) {
    const size = messageSize(messages[i] as SimMessage);
    if (size > room) break;
    room -= size;
    firstVisible = i;
  }
  return { firstVisible, userCut };
}

function fitIdleWindow(
  messages: readonly SimMessage[],
  systemSize: number,
  windowSize: WindowSize,
) {
  let room = windowSize - systemSize;
  let firstVisible = messages.length;
  for (let i = messages.length - 1; i >= 0; i--) {
    const size = messageSize(messages[i] as SimMessage);
    if (size > room) break;
    room -= size;
    firstVisible = i;
  }
  return { firstVisible, userCut: 0 };
}

export function usedTokens(
  state: Pick<SimState, "messages" | "firstVisible" | "userCut">,
  systemSize: number,
) {
  const visible = state.messages.slice(state.firstVisible);
  return (
    systemSize + visible.reduce((sum, message) => sum + messageSize(message), 0) - state.userCut
  );
}

function startReply(
  state: SimState,
  content: SimContent,
  messages: SimMessage[],
  variants: string[],
): SimState {
  const systemSize = systemTokens(content).length;
  const fit = fitWindow(messages, systemSize, state.windowSize);
  const visible = messages.slice(fit.firstVisible);
  const userText = messages.at(-1)?.text ?? "";
  const plan = planReply(userText, visible.slice(0, -1), content);
  const reply: SimMessage = {
    id: state.nextId,
    role: "assistant",
    text: "",
    tokens: [],
    status: "streaming",
    note: undefined,
    next: undefined,
    variants,
    temperature: state.temperature,
    input: usedTokens({ messages: visible, firstVisible: 0, userCut: fit.userCut }, systemSize) + 1,
  };
  return record({
    ...state,
    ...fit,
    nextId: state.nextId + 1,
    messages: [...messages, reply],
    run: { graph: compileReply(plan.reply), cursor: startCursor(), messageId: reply.id, plan },
    frame: {
      phase: "tokenize",
      step: 1,
      candidates: state.frame?.candidates ?? null,
      frozen: state.frame?.frozen ?? null,
      r: null,
      pick: null,
      forced: false,
      token: null,
    },
    timeline: [],
    position: -1,
  });
}

function repeatReply(state: SimState, content: SimContent): SimState {
  const last = state.messages.at(-1);
  if (state.run || last?.role !== "assistant") return state;
  return startReply(state, content, state.messages.slice(0, -1), [...last.variants, last.text]);
}

function finish(state: SimState, status: Exclude<MessageStatus, "streaming">): SimState {
  const { run, frame } = state;
  if (!run || !frame) return state;
  return {
    ...state,
    run: null,
    frame: { ...frame, phase: status },
    messages: state.messages.map((message) =>
      message.id === run.messageId
        ? {
            ...message,
            status,
            note: status === "stopped" ? undefined : run.plan.note,
            next: status === "stopped" ? undefined : run.plan.next,
          }
        : message,
    ),
  };
}

function appendToken(state: SimState, content: SimContent): SimState {
  const { run, frame } = state;
  if (!run || !frame?.token) return state;
  if (frame.token === STOP_TOKEN) return finish(state, "done");

  const token = frame.token;
  const messages = state.messages.map((message) =>
    message.id === run.messageId
      ? { ...message, tokens: [...message.tokens, token], text: message.text + token }
      : message,
  );
  const next: SimState = {
    ...state,
    messages,
    run: { ...run, cursor: advanceCursor(run.graph, run.cursor, token) },
    frame: { ...frame, phase: "append" },
  };
  const reply = messages.at(-1);
  const full = usedTokens(next, systemTokens(content).length) >= state.windowSize;
  return full || (reply?.tokens.length ?? 0) >= MAX_REPLY_TOKENS ? finish(next, "cut") : next;
}

const drawnToken = (candidate: Candidate | undefined, r: number, content: SimContent) =>
  candidate?.kind === "tail"
    ? (content.tailTokens[Math.floor(r * 1e6) % content.tailTokens.length] ?? STOP_TOKEN)
    : (candidate?.token ?? STOP_TOKEN);

function advancePhase(state: SimState, content: SimContent, r: number): SimState {
  const { run, frame } = state;
  if (!run || !frame) return state;
  switch (frame.phase) {
    case "tokenize":
      return { ...state, frame: { ...frame, phase: "embed" } };
    case "embed":
      return { ...state, frame: { ...frame, phase: "attention" } };
    case "attention":
      return {
        ...state,
        frame: {
          ...frame,
          phase: "probabilities",
          candidates: candidatesAt(run.graph, run.cursor, {
            noise: run.plan.noise,
            pool: content.noiseTokens,
            step: frame.step,
          }),
          frozen: null,
          r: null,
          pick: null,
          forced: false,
          token: null,
        },
      };
    case "probabilities": {
      const candidates = frame.candidates ?? [];
      const frozen = distribution(candidates, state.temperature);
      const pick = pickIndex(frozen, r);
      return {
        ...state,
        frame: {
          ...frame,
          phase: "sampling",
          frozen,
          pick,
          r,
          token: drawnToken(candidates[pick], r, content),
        },
      };
    }
    case "sampling":
      return appendToken(state, content);
    case "append":
      return { ...state, frame: { ...frame, phase: "embed", step: frame.step + 1 } };
    default:
      return state;
  }
}

// Inside a recording this replays it; at its end the model works out the next phase.
function stepForward(state: SimState, content: SimContent, r: number): SimState {
  if (state.position < state.timeline.length - 1) return goTo(state, state.position + 1);
  const next = advancePhase(state, content, r);
  return next === state ? state : record(next);
}

export const createSimReducer =
  (content: SimContent) =>
  (current: SimState, action: SimAction): SimState => {
    const state =
      action.type === "send" || action.type === "again" ? leaveRewind(current) : current;
    switch (action.type) {
      case "send": {
        if (state.run) return current;
        const message: SimMessage = {
          id: state.nextId,
          role: "user",
          text: action.text,
          tokens: tokenize(action.text),
          status: "done",
          note: undefined,
          next: undefined,
          variants: [],
          temperature: state.temperature,
          input: 0,
        };
        return startReply(
          { ...state, nextId: state.nextId + 1 },
          content,
          [...state.messages, message],
          [],
        );
      }
      case "again":
        return repeatReply(state, content);
      case "advance": {
        let next = stepForward(state, content, action.r);
        // At top speed a redraw per phase only eats frames, so one token is one step.
        while (action.wholeToken && hasNextMoment(next) && next.frame?.phase !== "append") {
          next = stepForward(next, content, action.r);
        }
        return next;
      }
      case "play": {
        if (hasNextMoment(state)) return { ...state, paused: false };
        const last = state.timeline.at(-1);
        if (!last) return state;
        // The recording shows the old settings, so new ones need a new reply.
        const changed =
          last.temperature !== state.temperature || last.windowSize !== state.windowSize;
        return { ...(changed ? repeatReply(state, content) : goTo(state, 0)), paused: false };
      }
      case "pause":
        return { ...state, paused: true };
      case "back":
        return state.position > 0 ? { ...goTo(state, state.position - 1), paused: true } : state;
      case "forward":
        return { ...stepForward(state, content, action.r), paused: true };
      case "seek":
        return { ...goTo(state, action.position), paused: true };
      case "toStart":
        return { ...goTo(state, 0), paused: state.paused || !hasNextMoment(state) };
      case "toEnd": {
        let next = goTo(state, state.timeline.length - 1);
        for (const r of action.rs) {
          if (!next.run) break;
          next = stepForward(next, content, r);
        }
        return next;
      }
      case "pick": {
        const { run, frame } = state;
        const candidates = frame?.candidates;
        if (!run || !frame || !candidates) return state;
        if (frame.phase !== "probabilities" && frame.phase !== "sampling") return state;
        return record({
          ...state,
          frame: {
            ...frame,
            phase: "sampling",
            frozen: distribution(candidates, state.temperature),
            pick: action.index,
            r: null,
            forced: true,
            token: drawnToken(candidates[action.index], 0, content),
          },
        });
      }
      case "stop":
        return isGenerating(state) ? record(finish(state, "stopped")) : state;
      case "reset":
        return {
          ...createSimState(),
          temperature: state.temperature,
          windowSize: state.windowSize,
          speed: state.speed,
          nextId: state.nextId,
        };
      case "temperature": {
        const { run, frame } = state;
        const next = { ...state, temperature: action.value };
        if (!run) {
          return frame?.candidates
            ? {
                ...next,
                frame: { ...frame, frozen: null, pick: null, r: null, token: null, forced: false },
              }
            : next;
        }
        let updated: SimState = next;
        if (frame?.candidates && frame.phase === "sampling" && !frame.forced && frame.r !== null) {
          const frozen = distribution(frame.candidates, action.value);
          const pick = pickIndex(frozen, frame.r);
          updated = {
            ...next,
            frame: {
              ...frame,
              frozen,
              pick,
              token: drawnToken(frame.candidates[pick], frame.r, content),
            },
          };
        }
        // A new setting means a new future: whatever was recorded after this moment no longer applies.
        return {
          ...updated,
          timeline: [...state.timeline.slice(0, state.position), momentOf(updated)],
        };
      }
      case "windowSize":
        if (state.run) return state;
        return {
          ...state,
          windowSize: action.value,
          ...fitIdleWindow(state.messages, systemTokens(content).length, action.value),
        };
      case "speed":
        return { ...state, speed: action.value };
    }
  };

export type TokenSource = "system" | "history" | "user" | "reply";
export type ContextToken = { key: string; text: string; source: TokenSource; inWindow: boolean };

// Everything the chat has produced, as the model would receive it, with the window applied.
export function contextView(
  state: Pick<SimState, "messages" | "firstVisible" | "userCut">,
  content: SimContent,
) {
  const tokens: ContextToken[] = systemTokens(content).map((text, i) => ({
    key: `s${i}`,
    text,
    source: "system",
    inWindow: true,
  }));
  const lastUser = state.messages.map((message) => message.role).lastIndexOf("user");
  let exchangeStart = tokens.length;

  state.messages.forEach((message, index) => {
    if (index === lastUser) exchangeStart = tokens.length;
    const source: TokenSource =
      index < lastUser ? "history" : index === lastUser ? "user" : "reply";
    const cut = index === lastUser ? state.userCut : 0;
    [message.role === "user" ? USER_TOKEN : ASSISTANT_TOKEN, ...message.tokens].forEach(
      (text, i) => {
        tokens.push({
          key: `${message.id}:${i}`,
          text,
          source,
          inWindow: index >= state.firstVisible && (i === 0 || i > cut),
        });
      },
    );
  });

  const visible = tokens.filter((token) => token.inWindow);
  const focusStart = visible.findIndex((token) => token.source === "user");
  const focusEnd = visible.findIndex((token) => token.source === "reply");
  const count = (source: TokenSource) => visible.filter((token) => token.source === source).length;

  return {
    tokens,
    visible,
    exchange: tokens.slice(exchangeStart),
    focus: [
      focusStart < 0 ? visible.length : focusStart,
      focusEnd < 0 ? visible.length : focusEnd,
    ] as [number, number],
    counts: {
      system: count("system"),
      history: count("history"),
      user: count("user"),
      reply: count("reply"),
    },
    outside: tokens.length - visible.length,
  };
}

// An example tariff, not any provider's price list.
export const requestCost = (input: number, output: number) => (input * 3 + output * 15) / 1e6;
