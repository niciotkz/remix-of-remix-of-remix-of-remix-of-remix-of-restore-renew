import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import type { SimContent, SimPiece } from "@/content/types";
import {
  advanceCursor,
  candidatesAt,
  candidatesFromShares,
  compileReply,
  contextView,
  createSimReducer,
  createSimState,
  distribution,
  hasNextMoment,
  isGenerating,
  nextTokens,
  pickIndex,
  planReply,
  routeScenario,
  startCursor,
  STOP_TOKEN,
  tokenId,
  tokenize,
  usedTokens,
  type SimAction,
  type SimState,
} from "@/lib/llm-sim";

const locales = ["ru", "kk", "en", "uz", "ky"] as const;
const sim = (locale: (typeof locales)[number]) => getContent(locale).llmSim;

function runToEnd(
  state: SimState,
  reducer: (state: SimState, action: SimAction) => SimState,
  r = 0.5,
) {
  let current = state;
  for (let i = 0; current.run && i < 5000; i++) current = reducer(current, { type: "advance", r });
  return current;
}

function chat(content: SimContent, prompts: string[], setup: Partial<SimState> = {}, r = 0.5) {
  const reducer = createSimReducer(content);
  let state: SimState = { ...createSimState(), temperature: 0, ...setup };
  for (const text of prompts) state = runToEnd(reducer(state, { type: "send", text }), reducer, r);
  return { state, reducer };
}

describe("Simulator tokenizer", () => {
  const samples = [
    "Столица Казахстана — Астана.",
    "Қазақстанның астанасы қай қала?",
    "What is the capital of Kazakhstan?",
    "  два пробела\n\nи перевод строки 1950 😀 ",
    "4837 × 2916 = 14 104 692.",
    "",
  ];

  it("gives back the exact text when tokens are joined", () => {
    for (const sample of samples) expect(tokenize(sample).join("")).toBe(sample);
  });

  it("keeps a single space on the following token", () => {
    expect(tokenize("Астана стала")).toEqual(["Аста", "на", " стала"]);
  });

  it("gives the same token the same id", () => {
    expect(tokenId(" Аста")).toBe(tokenId(" Аста"));
    expect(tokenId(" Аста")).not.toBe(tokenId("Аста"));
  });

  it("spends more tokens per character on the course languages than on English", () => {
    for (const locale of locales) {
      const content = sim(locale);
      const own = content.presets.find((preset) => preset.id === "homework")?.prompt ?? "";
      const other = content.scenarios.homework.next?.prompt ?? "";
      // In the English version the experiment goes the other way: from English to Russian.
      const [native, english] = locale === "en" ? [other, own] : [own, other];
      expect(native.length / tokenize(native).length, locale).toBeLessThan(
        english.length / tokenize(english).length,
      );
      expect(tokenize(native).length, locale).toBeGreaterThan(tokenize(english).length);
    }
  });
});

describe("Simulator probabilities", () => {
  const candidates = candidatesFromShares([
    [" Аста", 0.9],
    [" город", 0.07],
    [" это", 0.02],
  ]);

  it("always adds up to one", () => {
    for (const temperature of [0, 0.3, 0.7, 1, 1.5, 2]) {
      const sum = distribution(candidates, temperature).reduce((total, value) => total + value, 0);
      expect(sum).toBeCloseTo(1, 10);
    }
  });

  it("reproduces the base shares at T = 1 and takes the top token at T = 0", () => {
    expect(distribution(candidates, 1)[0]).toBeCloseTo(0.9 / 0.992, 5);
    expect(distribution(candidates, 0).slice(0, 2)).toEqual([1, 0]);
  });

  it("flattens as the temperature rises, until the rest of the vocabulary takes over", () => {
    const top = (temperature: number) => distribution(candidates, temperature)[0] ?? 0;
    const tail = (temperature: number) => distribution(candidates, temperature).at(-1) ?? 0;
    expect(top(0.3)).toBeGreaterThan(top(1));
    expect(top(1)).toBeGreaterThan(top(2));
    expect(tail(1)).toBeLessThan(0.01);
    expect(tail(2)).toBeGreaterThan(0.3);
  });

  it("maps a random number onto the segment it falls into", () => {
    expect(pickIndex([0.5, 0.3, 0.2], 0)).toBe(0);
    expect(pickIndex([0.5, 0.3, 0.2], 0.5)).toBe(1);
    expect(pickIndex([0.5, 0.3, 0.2], 0.99)).toBe(2);
  });
});

describe("Simulator reply graph", () => {
  it("merges a shared beginning and forks where the options differ", () => {
    const graph = compileReply([
      ["Астана стала столицей не сразу", "Астана стала столицей в 1997"],
    ]);
    let cursor = startCursor();
    for (const token of tokenize("Астана стала столицей")) {
      expect([...nextTokens(graph, cursor).keys()]).toEqual([token]);
      cursor = advanceCursor(graph, cursor, token);
    }
    expect([...nextTokens(graph, cursor).keys()]).toEqual([" не", " в"]);
  });

  it("weighs options and keeps going after an off-script token", () => {
    const graph = compileReply([
      [
        { w: 3, then: ["да"] },
        { w: 1, then: ["нет"] },
      ],
    ]);
    const tokens = nextTokens(graph, startCursor());
    expect(tokens.get("да")).toBeCloseTo(0.75);
    expect(advanceCursor(graph, startCursor(), " и")).toEqual(startCursor());
    expect([...nextTokens(graph, advanceCursor(graph, startCursor(), "да")).keys()]).toEqual([
      STOP_TOKEN,
    ]);
  });

  it("offers off-script tokens and the rest of the vocabulary alongside the script", () => {
    const graph = compileReply(["да"]);
    const candidates = candidatesAt(graph, startCursor(), {
      noise: 0.02,
      pool: [" и", " это", ",", "да"],
      step: 1,
    });
    expect(candidates[0]?.token).toBe("да");
    expect(candidates.filter((candidate) => candidate.token === "да")).toHaveLength(1);
    expect(candidates.filter((candidate) => candidate.kind === "noise")).toHaveLength(3);
    expect(candidates.at(-1)?.kind).toBe("tail");
  });
});

describe("Simulator content", () => {
  const strings = (pieces: readonly SimPiece[]): string[] =>
    pieces.flatMap((piece) =>
      typeof piece === "string"
        ? [piece]
        : piece.flatMap((option) => (typeof option === "string" ? [option] : strings(option.then))),
    );

  it("has the same experiments in every language", () => {
    for (const locale of locales) {
      const content = sim(locale);
      expect(
        content.presets.map((preset) => preset.id),
        locale,
      ).toEqual(sim("ru").presets.map((preset) => preset.id));
      expect(Object.keys(content.scenarios).sort(), locale).toEqual(
        Object.keys(sim("ru").scenarios).sort(),
      );
      for (const id of Object.keys(sim("ru").scenarios) as (keyof SimContent["scenarios"])[]) {
        expect(Boolean(content.scenarios[id].note), `${locale}/${id}`).toBe(
          Boolean(sim("ru").scenarios[id].note),
        );
        expect(Boolean(content.scenarios[id].next), `${locale}/${id}`).toBe(
          Boolean(sim("ru").scenarios[id].next),
        );
      }
    }
  });

  it("sends every experiment to its own scenario", () => {
    for (const locale of locales) {
      for (const preset of sim(locale).presets) {
        if (preset.id === "math" || preset.id === "remember") continue;
        expect(routeScenario(preset.prompt, sim(locale)), `${locale}: ${preset.prompt}`).toBe(
          preset.id,
        );
      }
      expect(
        routeScenario(sim(locale).scenarios.capital.next?.prompt ?? "", sim(locale)),
        locale,
      ).toBe("pushback");
      expect(
        routeScenario(sim(locale).scenarios.homework.next?.prompt ?? "", sim(locale)),
        locale,
      ).toBe("homeworkEn");
    }
  });

  it("writes pieces so they join without broken spacing", () => {
    for (const locale of locales) {
      for (const [id, scenario] of Object.entries(sim(locale).scenarios)) {
        for (const text of strings(scenario.reply)) {
          expect(text, `${locale}/${id}`).not.toMatch(/ $/);
          expect(text, `${locale}/${id}`).not.toMatch(/ {2}/);
        }
      }
    }
  });

  it("finishes every scenario with clean text at T = 0 and inside the default window", () => {
    for (const locale of locales) {
      const content = sim(locale);
      for (const id of Object.keys(content.scenarios) as (keyof SimContent["scenarios"])[]) {
        const scenario = content.scenarios[id];
        // Math is built from the numbers asked about, a name comes from the student: tested below.
        if (scenario.reply.length === 0 || id === "remember" || id === "recallKnown") continue;
        const reducer = createSimReducer({
          ...content,
          scenarios: { ...content.scenarios, fallback: scenario },
        });
        const started = reducer(
          { ...createSimState(), temperature: 0 },
          { type: "send", text: "Как дела?" },
        );
        const { messages, frame } = runToEnd(started, reducer);
        const reply = messages.at(-1);
        expect(reply?.status, `${locale}/${id}`).toBe("done");
        expect(frame?.phase, `${locale}/${id}`).toBe("done");
        expect(reply?.text, `${locale}/${id}`).not.toMatch(/\s[,.:?!]| {2}|\p{L}[«]/u);
      }
    }
  });
});

describe("Simulator conversation", () => {
  it("answers with what the most likely tokens say at T = 0", () => {
    const { state } = chat(sim("ru"), ["Какая столица Казахстана?"]);
    expect(state.messages.at(-1)?.text).toContain("Столица Казахстана — Астана.");
    expect(state.messages.at(-1)?.note).toBeTruthy();
    expect(state.run).toBeNull();

    const kk = chat(sim("kk"), ["Қазақстанның астанасы қай қала?"]).state;
    expect(kk.messages.at(-1)?.text).toContain("Қазақстанның астанасы — Астана.");

    for (const [locale, prompt, answer] of [
      ["en", "What is the capital of Kazakhstan?", "The capital of Kazakhstan is Astana."],
      ["uz", "Qozogʻistonning poytaxti qaysi shahar?", "Qozogʻiston poytaxti — Astana."],
      ["ky", "Казакстандын борбору кайсы шаар?", "Казакстандын борбору — Астана."],
      // The English version answers a Russian question in Russian: the other side of its comparison.
      ["en", "Какая столица Казахстана?", "Столица Казахстана — Астана."],
    ] as const) {
      expect(
        chat(sim(locale), [prompt]).state.messages.at(-1)?.text,
        `${locale}: ${prompt}`,
      ).toContain(answer);
    }
  });

  it("repeats itself at T = 0 and varies with temperature", () => {
    const prompt = "Дай научную статью про ИИ в образовании со ссылкой";
    const first = chat(sim("ru"), [prompt]).state.messages.at(-1)?.text;
    expect(chat(sim("ru"), [prompt], {}, 0.9).state.messages.at(-1)?.text).toBe(first);

    const warm = new Set(
      [0.1, 0.3, 0.5, 0.7, 0.9].map(
        (r) => chat(sim("ru"), [prompt], { temperature: 0.7 }, r).state.messages.at(-1)?.text,
      ),
    );
    expect(warm.size).toBeGreaterThan(1);
  });

  it("forks on one token in the false premise experiment", () => {
    const prompt = "Почему Астана — столица с 1950 года?";
    const sure = chat(sim("ru"), [prompt]).state.messages.at(-1)?.text;
    expect(sure).toContain("не в 1950 году, а в 1997-м");

    const reducer = createSimReducer(sim("ru"));
    let state = reducer(
      { ...createSimState(), temperature: 0.7, paused: true },
      { type: "send", text: prompt },
    );
    for (let i = 0; state.run && i < 500; i++) {
      state = reducer(state, { type: "advance", r: 0 });
      const options = state.frame?.candidates?.map((candidate) => candidate.token) ?? [];
      if (
        state.frame?.phase === "probabilities" &&
        options.includes(" в") &&
        options.includes(" не")
      ) {
        state = reducer(state, { type: "pick", index: options.indexOf(" в") });
      }
    }
    expect(state.messages.at(-1)?.text).toContain("столицей в 1950 году, потому что");
  });

  it("computes a big product's real digits for the course note", () => {
    const { state } = chat(sim("ru"), ["Сколько будет 4837 × 2916?"]);
    expect(state.messages.at(-1)?.text).toBe("4837 × 2916 = 14 104 692.");
    expect(state.messages.at(-1)?.note).toContain("14 104 692");

    const easy = chat(sim("kk"), ["2 + 2 қанша?"]).state.messages.at(-1);
    expect(easy?.text).toBe("2 + 2 = 4.");
    expect(easy?.note).not.toContain("{exact}");
  });

  it("does not take a word that merely ends the same way for a name", () => {
    const plan = planReply("Мен жатым", [], sim("kk"));
    expect(plan.reply).toEqual(sim("kk").scenarios.fallback.reply);
  });

  it("does not mistake a year range for a subtraction", () => {
    const plan = planReply("Что было в 2020-2021?", [], sim("ru"));
    expect(plan.reply).toEqual(sim("ru").scenarios.fallback.reply);
  });

  it("remembers a name only while it stays in the window", () => {
    for (const [locale, intro, ask] of [
      ["ru", "Меня зовут Айгерим", "Как меня зовут?"],
      ["kk", "Менің атым Айгерім", "Менің атым кім?"],
      ["en", "My name is Aigerim", "What is my name?"],
      ["uz", "Mening ismim Aygerim", "Mening ismim nima?"],
      ["ky", "Менин атым Айгерим", "Менин атым ким?"],
    ] as const) {
      const content = sim(locale);
      const remembered = chat(content, [intro, ask]).state;
      expect(remembered.messages.at(-1)?.text, locale).toContain(intro.split(" ").at(-1));

      const narrow = chat(content, [intro, ask], { windowSize: 64 }).state;
      expect(narrow.firstVisible, locale).toBeGreaterThan(0);
      expect(narrow.messages.at(-1)?.text, locale).not.toContain(intro.split(" ").at(-1));

      expect(chat(content, [ask]).state.messages.at(-1)?.text, locale).not.toContain(
        intro.split(" ").at(-1),
      );
    }
  });

  it("drops old messages from the window, never the system prompt or the new message", () => {
    const content = sim("ru");
    const prompts = content.presets.map((preset) => preset.prompt);
    const { state } = chat(content, prompts);
    const view = contextView(state, content);

    expect(state.firstVisible).toBeGreaterThan(0);
    expect(view.outside).toBeGreaterThan(0);
    expect(view.visible.length).toBeLessThanOrEqual(state.windowSize);
    expect(view.counts.system).toBeGreaterThan(0);
    expect(view.counts.user).toBeGreaterThan(0);
    expect(view.visible.length).toBe(usedTokens(state, view.counts.system));
  });

  it("cuts a reply off when the window fills up", () => {
    const content = sim("ru");
    const { state } = chat(content, ["Дай научную статью про ИИ в образовании со ссылкой"], {
      windowSize: 64,
    });
    const reply = state.messages.at(-1);
    expect(reply?.status).toBe("cut");
    expect(state.frame?.phase).toBe("cut");
    expect(contextView(state, content).visible.length).toBeLessThanOrEqual(64);
  });

  it("cuts the beginning of a message too long for the window", () => {
    const content = sim("ru");
    const long = Array.from({ length: 80 }, () => "слово").join(" ");
    const { state } = chat(content, [long], { windowSize: 64 });
    expect(state.userCut).toBeGreaterThan(0);
    expect(contextView(state, content).visible.length).toBeLessThanOrEqual(64);
  });

  it("keeps earlier replies as variants when asked again", () => {
    const { state, reducer } = chat(sim("ru"), ["Придумай название для кафе в Алматы"]);
    const again = runToEnd(reducer(state, { type: "again" }), reducer);
    const reply = again.messages.at(-1);
    expect(again.messages).toHaveLength(2);
    expect(reply?.variants).toEqual([state.messages.at(-1)?.text]);
    expect(reply?.status).toBe("done");
  });

  it("stops on request and forgets everything in a new chat", () => {
    const reducer = createSimReducer(sim("ru"));
    const started = reducer(createSimState(), { type: "send", text: "Какая столица Казахстана?" });
    const stopped = reducer(started, { type: "stop" });
    expect(stopped.messages.at(-1)?.status).toBe("stopped");
    expect(stopped.messages.at(-1)?.note).toBeUndefined();

    const fresh = reducer({ ...stopped, windowSize: 64, temperature: 1.2 }, { type: "reset" });
    expect(fresh.messages).toEqual([]);
    expect(fresh.windowSize).toBe(64);
    expect(fresh.temperature).toBe(1.2);
  });

  it("does not let a moved slider rewrite a token already drawn", () => {
    const reducer = createSimReducer(sim("ru"));
    let state = reducer(
      { ...createSimState(), paused: true },
      { type: "send", text: "Какая столица Казахстана?" },
    );
    while (state.frame?.phase !== "sampling") state = reducer(state, { type: "advance", r: 0.9 });
    state = reducer(state, { type: "advance", r: 0.9 });
    expect(state.frame?.phase).toBe("append");
    const frozen = state.frame?.frozen;
    state = reducer(state, { type: "temperature", value: 2 });
    expect(state.frame?.frozen).toEqual(frozen);
  });

  describe("playback", () => {
    const prompt = "Почему Астана — столица с 1950 года?";
    const finished = () => chat(sim("ru"), [prompt], { temperature: 0.7 }, 0.9);
    const playToEnd = (
      state: SimState,
      reducer: ReturnType<typeof createSimReducer>,
      r: number,
    ) => {
      let current = state;
      for (let i = 0; hasNextMoment(current) && i < 5000; i++)
        current = reducer(current, { type: "advance", r });
      return current;
    };

    it("records the reply and pauses, steps and seeks through it", () => {
      const { state, reducer } = finished();
      const last = state.timeline.length - 1;
      expect(last).toBeGreaterThan(50);
      expect(state.position).toBe(last);

      const back = reducer(state, { type: "back" });
      expect(back.position).toBe(last - 1);
      expect(back.paused).toBe(true);
      expect(back.run).not.toBeNull();

      const forward = reducer(back, { type: "forward", r: 0.1 });
      expect(forward.position).toBe(last);
      expect(forward.messages.at(-1)?.text).toBe(state.messages.at(-1)?.text);

      const seek = reducer(state, { type: "seek", position: 3 });
      expect(seek.position).toBe(3);
      expect(seek.messages.at(-1)?.tokens).toEqual([]);
      expect(reducer(reducer(state, { type: "toStart" }), { type: "back" }).position).toBe(0);
    });

    it("replays exactly the same reply, whatever the random numbers are now", () => {
      const { state, reducer } = finished();
      const replay = reducer(state, { type: "play" });
      expect(replay.position).toBe(0);
      expect(replay.paused).toBe(false);
      expect(replay.messages.at(-1)?.text).toBe("");

      const done = playToEnd(replay, reducer, 0.01);
      expect(done.messages.at(-1)?.text).toBe(state.messages.at(-1)?.text);
      expect(done.timeline).toBe(state.timeline);
      expect(done.messages.at(-1)?.variants).toEqual([]);
    });

    it("writes a new reply instead of replaying when a setting changed", () => {
      const { state, reducer } = finished();
      const colder = reducer(reducer(state, { type: "temperature", value: 0 }), { type: "play" });
      expect(colder.run).not.toBeNull();
      expect(colder.position).toBe(0);
      expect(colder.temperature).toBe(0);
      expect(colder.messages.at(-1)?.variants).toEqual([state.messages.at(-1)?.text]);

      const narrower = reducer(reducer(state, { type: "windowSize", value: 64 }), { type: "play" });
      expect(narrower.windowSize).toBe(64);
      expect(narrower.messages.at(-1)?.variants).toHaveLength(1);
    });

    it("brings the settings of that moment back when rewinding", () => {
      const { state, reducer } = finished();
      const changed = reducer(state, { type: "temperature", value: 2 });
      expect(reducer(changed, { type: "back" }).temperature).toBe(0.7);
    });

    it("takes another future after a different pick in the past", () => {
      const { state, reducer } = finished();
      const fork = state.timeline.findIndex(
        (moment) =>
          moment.frame?.phase === "probabilities" &&
          moment.frame.candidates?.some((candidate) => candidate.token === " не") &&
          moment.frame.candidates.some((candidate) => candidate.token === " в"),
      );
      const options =
        state.timeline[fork]?.frame?.candidates?.map((candidate) => candidate.token) ?? [];
      const before = state.messages.at(-1)?.text ?? "";
      const other = before.includes("потому что") ? " не" : " в";

      const picked = reducer(reducer(state, { type: "seek", position: fork }), {
        type: "pick",
        index: options.indexOf(other),
      });
      expect(picked.timeline).toHaveLength(fork + 2);
      const done = playToEnd({ ...picked, paused: false }, reducer, 0.5);
      expect(done.messages.at(-1)?.text).not.toBe(before);
      expect(done.messages.at(-1)?.text).toContain(other === " в" ? "потому что" : "в 1997-м");
    });

    it("drops the recorded future when the temperature changes in the past", () => {
      const { state, reducer } = finished();
      const rewound = reducer(state, { type: "seek", position: 10 });
      const changed = reducer(rewound, { type: "temperature", value: 0 });
      expect(changed.timeline).toHaveLength(11);
      expect(changed.position).toBe(10);
      expect(changed.timeline[10]?.temperature).toBe(0);
      expect(isGenerating(changed)).toBe(true);
    });

    it("jumps to the end, finishing a reply still being written", () => {
      const reducer = createSimReducer(sim("ru"));
      const paused = reducer({ ...createSimState(), paused: true }, { type: "send", text: prompt });
      expect(hasNextMoment(paused)).toBe(true);

      const rs = Array.from({ length: 1500 }, (_, i) => ((i * 37) % 100) / 100);
      const done = reducer(paused, { type: "toEnd", rs });
      expect(done.run).toBeNull();
      expect(done.messages.at(-1)?.status).toBe("done");
      expect(hasNextMoment(done)).toBe(false);
      expect(
        reducer(reducer(done, { type: "seek", position: 5 }), { type: "toEnd", rs }).position,
      ).toBe(done.position);
    });

    it("lets a new message follow a finished reply even after rewinding it", () => {
      const { state, reducer } = finished();
      const rewound = reducer(state, { type: "seek", position: 5 });
      expect(isGenerating(rewound)).toBe(false);

      const next = reducer(rewound, { type: "send", text: "Привет" });
      expect(next.messages).toHaveLength(4);
      expect(next.messages[1]?.text).toBe(state.messages.at(-1)?.text);
      expect(next.position).toBe(0);
      expect(next.timeline).toHaveLength(1);
    });

    it("waits for a reply still being written, even when rewound", () => {
      const reducer = createSimReducer(sim("ru"));
      let state = reducer({ ...createSimState(), paused: true }, { type: "send", text: prompt });
      for (let i = 0; i < 6; i++) state = reducer(state, { type: "forward", r: 0.5 });
      const rewound = reducer(state, { type: "back" });
      expect(reducer(rewound, { type: "send", text: "Привет" })).toBe(rewound);
    });

    it("stops at the moment on screen and forgets what came after", () => {
      const reducer = createSimReducer(sim("ru"));
      let state = reducer({ ...createSimState(), paused: true }, { type: "send", text: prompt });
      for (let i = 0; i < 12; i++) state = reducer(state, { type: "forward", r: 0.5 });
      const rewound = reducer(state, { type: "seek", position: 4 });
      const stopped = reducer(rewound, { type: "stop" });
      expect(stopped.run).toBeNull();
      expect(stopped.timeline).toHaveLength(6);
      expect(stopped.messages.at(-1)?.status).toBe("stopped");
      expect(reducer(reducer(stopped, { type: "back" }), { type: "stop" }).position).toBe(4);
    });

    it("stays paused through a new message once paused, and a new chat clears the recording", () => {
      const { state, reducer } = finished();
      const paused = reducer(state, { type: "pause" });
      expect(reducer(paused, { type: "send", text: "Привет" }).paused).toBe(true);

      const fresh = reducer(paused, { type: "reset" });
      expect(fresh.timeline).toEqual([]);
      expect(fresh.position).toBe(0);
      expect(fresh.paused).toBe(false);
      expect(hasNextMoment(fresh)).toBe(false);
    });
  });

  it("keeps the text clean at an ordinary temperature and breaks it up at a high one", () => {
    const content = sim("ru");
    const reducer = createSimReducer(content);
    const script = new Set(
      [
        "Столица Казахстана —",
        "Столицей Казахстана является",
        " Астана.",
        " город Астана.",
        " Нур-Султан: так Астана называлась в 2019–2022 годах.",
        " Столицу перенесли туда из Алматы в 1997 году.",
        " До 1997 года столицей была Алматы.",
      ].flatMap((piece) => tokenize(piece)),
    );
    let seed = 12345;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 2 ** 32;
      return seed / 2 ** 32;
    };
    const garbledShare = (temperature: number) => {
      let garbled = 0;
      for (let i = 0; i < 100; i++) {
        let state = reducer(
          { ...createSimState(), temperature },
          { type: "send", text: "Какая столица Казахстана?" },
        );
        while (state.run) state = reducer(state, { type: "advance", r: random() });
        if (state.messages.at(-1)?.tokens.some((token) => !script.has(token))) garbled++;
      }
      return garbled / 100;
    };
    expect(garbledShare(0.7)).toBeLessThan(0.05);
    expect(garbledShare(1)).toBeLessThan(0.25);
    expect(garbledShare(1.5)).toBeGreaterThan(0.75);
    expect(garbledShare(2)).toBe(1);
  });

  it("garbles the text at the top of the temperature range", () => {
    const content = sim("ru");
    const clean = chat(content, ["Какая столица Казахстана?"]).state.messages.at(-1)?.text ?? "";
    const reducer = createSimReducer(content);
    let state = reducer(
      { ...createSimState(), temperature: 2 },
      { type: "send", text: "Какая столица Казахстана?" },
    );
    let tick = 0;
    for (; state.run && tick < 5000; tick++)
      state = reducer(state, { type: "advance", r: ((tick * 37) % 100) / 100 });
    expect(state.messages.at(-1)?.text).not.toBe(clean);
    expect(content.tailTokens.some((token) => state.messages.at(-1)?.tokens.includes(token))).toBe(
      true,
    );
  });
});
