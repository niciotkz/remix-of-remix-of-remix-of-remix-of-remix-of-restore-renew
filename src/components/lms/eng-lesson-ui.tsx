// The parts of an engineering lesson: code with a Run button, "predict the output", a Parsons
// problem, practice tasks checked in the browser and the quiz with spaced review. A language lesson
// shows texts to read and listen to, orders lines of text and checks writing tasks by rules.
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import type { EngCode, EngTextCheck } from "@/content/eng-lessons";
import { runPython, sameOutput, usePythonStatus, type RunResult } from "@/lib/python-runner";
import { sqlProgram } from "@/lib/sql-runner";
import { useI18n } from "@/lib/i18n";
import { checkText, type TextFailure } from "@/lib/text-check";
import { cn } from "@/lib/utils";

// The lesson parts need only the interface copy, not the Engineering programme, so a page that
// uses them does not download it.
const useEngineering = () => ({ e: useI18n().lms.engineering });

// ── Highlighting ────────────────────────────────────────────────────────────────────────────

const KEYWORDS = new Set(
  "def return if elif else for while in not and or import from as class try except finally raise with pass break continue None True False lambda yield is assert global nonlocal async await del".split(
    " ",
  ),
);
const BUILTINS = new Set(
  "print len range int str float bool list dict set tuple enumerate zip sorted max min sum round open isinstance type abs map any all help repr next divmod super property field dataclass".split(
    " ",
  ),
);
const TOKEN =
  /(#.*$)|([rRbBfF]{0,2}"(?:\\.|[^"\\\n])*"|[rRbBfF]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d[\d_]*(?:\.\d+)?\b)|(@?\b[A-Za-z_]\w*\b)/gm;
// SQL: `--` comments, '...' strings ('' inside), case-insensitive keywords.
const SQL_TOKEN = /(--.*$)|('(?:''|[^'\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;
const SQL_KEYWORDS = new Set(
  "select from where and or not in is null as join left inner cross on using group by having order asc desc limit offset distinct insert into values update set delete create table index unique primary key foreign references check default drop alter add column rename to begin commit rollback savepoint release transaction explain query plan with recursive union all case when then else end exists between like if pragma returning conflict do nothing ignore replace analyze vacuum view trigger before after for each row raise over partition integer text real blob"
    .split(" ")
    .filter(Boolean),
);
const SQL_FUNCTIONS = new Set(
  "count sum avg min max round coalesce ifnull nullif length lower upper substr strftime date datetime julianday changes total abs printf row_number rank dense_rank lag lead json_extract".split(
    " ",
  ),
);

// A prompt: its tags and {{placeholders}} stand out, the words stay plain.
const PROMPT_TOKEN = /(<\/?[A-Za-z_][\w-]*>|\{\{\s*\w+\s*\}\})/g;

function highlight(code: string, lang: EngCode["lang"] = "python"): ReactNode[] {
  if (lang === "text") return [code];
  if (lang === "prompt") {
    return code.split(PROMPT_TOKEN).map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="font-semibold text-primary">
          {part}
        </span>
      ) : (
        part
      ),
    );
  }
  const sql = lang === "sql";
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of code.matchAll(sql ? SQL_TOKEN : TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(code.slice(last, start));
    const [token, comment, string, number, word] = match;
    const lower = word?.toLowerCase() ?? "";
    let className = "";
    if (comment) className = "italic text-muted-foreground";
    else if (lang === "bash") className = "";
    else if (string) className = "text-emerald-700 dark:text-emerald-300";
    else if (number) className = "text-amber-700 dark:text-amber-300";
    else if (sql && word && SQL_KEYWORDS.has(lower)) className = "font-semibold text-primary";
    else if (sql && word && SQL_FUNCTIONS.has(lower))
      className = "text-violet-700 dark:text-violet-300";
    else if (sql) className = "";
    else if (word && KEYWORDS.has(word)) className = "font-semibold text-primary";
    else if (word && (BUILTINS.has(word) || word.startsWith("@")))
      className = "text-violet-700 dark:text-violet-300";
    nodes.push(
      className ? (
        <span key={key++} className={className}>
          {token}
        </span>
      ) : (
        token
      ),
    );
    last = start + token.length;
  }
  if (last < code.length) nodes.push(code.slice(last));
  return nodes;
}

export function CodeBlock({
  code,
  lang = "python",
  className,
}: {
  code: string;
  lang?: EngCode["lang"];
  className?: string;
}) {
  return (
    <pre
      className={cn(
        "overflow-x-auto px-4 py-3 font-mono text-[0.82rem] leading-relaxed text-foreground",
        className,
      )}
    >
      <code>{highlight(code, lang)}</code>
    </pre>
  );
}

// ── Running ─────────────────────────────────────────────────────────────────────────────────

function useRun() {
  const [result, setResult] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async (code: string, checks?: readonly string[]) => {
    setBusy(true);
    try {
      const next = await runPython(code, checks);
      setResult(next);
      return next;
    } finally {
      setBusy(false);
    }
  };
  return { result, busy, run, clear: () => setResult(null) };
}

function RunButton({
  busy,
  onClick,
  label,
}: {
  busy: boolean;
  onClick: () => void;
  label?: string;
}) {
  const { e } = useEngineering();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="press inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-70"
    >
      {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Play className="size-3.5" />}
      {busy ? e.lesson.running : (label ?? e.lesson.run)}
    </button>
  );
}

function LoadingNote({ busy }: { busy: boolean }) {
  const { e } = useEngineering();
  const status = usePythonStatus();
  if (!busy || status !== "loading") return null;
  return <p className="px-4 pb-3 text-xs text-muted-foreground">{e.lesson.loading}</p>;
}

export function RunOutput({ result }: { result: RunResult }) {
  const { e } = useEngineering();
  if (result.status === "offline") {
    return (
      <p className="border-t border-border px-4 py-3 text-sm text-destructive">
        {e.lesson.offline}
      </p>
    );
  }
  if (result.status === "timeout") {
    return (
      <p className="border-t border-border px-4 py-3 text-sm text-destructive">
        {e.lesson.timeout}
      </p>
    );
  }
  return (
    <div className="border-t border-border bg-secondary/30">
      <p className="px-4 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {e.lesson.output}
      </p>
      {result.output.trim() ? (
        <pre className="overflow-x-auto px-4 py-2 font-mono text-[0.82rem] leading-relaxed text-foreground">
          {result.output.replace(/\n$/, "")}
        </pre>
      ) : (
        !result.error && (
          <p className="px-4 py-2 text-sm text-muted-foreground">{e.lesson.noOutput}</p>
        )
      )}
      {result.error && (
        <pre className="overflow-x-auto px-4 pb-3 pt-1 font-mono text-[0.8rem] leading-relaxed text-destructive">
          {result.error}
        </pre>
      )}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const { e } = useEngineering();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copied ? e.lesson.copied : e.lesson.copy}
    </button>
  );
}

const LANG_LABEL: Record<NonNullable<EngCode["lang"]>, string> = {
  python: "Python",
  sql: "SQL",
  bash: "Terminal",
  text: "",
  en: "English",
  prompt: "Prompt",
  json: "JSON",
};

// Reads an English text aloud with the browser's own voices (nothing is sent anywhere). Markdown
// marks are dropped so that the voice does not spell them out.
function ListenButton({ text }: { text: string }) {
  const { e } = useEngineering();
  const [available, setAvailable] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const mine = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setAvailable("speechSynthesis" in window);
    return () => {
      if (mine.current && window.speechSynthesis?.speaking) window.speechSynthesis.cancel();
    };
  }, []);

  if (!available) return null;
  const toggle = () => {
    const voice = window.speechSynthesis;
    voice.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text.replace(/[#*_|>[\]]/g, " "));
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    mine.current = utterance;
    voice.speak(utterance);
    setSpeaking(true);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
    >
      {speaking ? <Square className="size-3.5" /> : <Volume2 className="size-3.5" />}
      {speaking ? e.lesson.stopListening : e.lesson.listen}
    </button>
  );
}

// A text in English: set in the reading font, with line breaks and indents kept.
function EnglishText({ text, className }: { text: string; className?: string }) {
  return (
    <div
      lang="en"
      className={cn(
        "overflow-x-auto whitespace-pre-wrap px-4 py-3 text-[0.95rem] leading-relaxed text-foreground",
        className,
      )}
    >
      {text}
    </div>
  );
}

// What actually runs: Python as written, SQL inside the SQLite harness of sql-runner.ts.
const program = (code: string, setup: string | undefined, header = true) =>
  setup === undefined ? code : sqlProgram(code, setup, { header });

export function CodeExample({ example, setup }: { example: EngCode; setup?: string | undefined }) {
  const { e } = useEngineering();
  const { result, busy, run } = useRun();
  const lang = example.lang ?? "python";
  const runnable = example.run !== false && (lang === "python" || lang === "sql");
  const code = lang === "sql" ? program(example.code, example.setup ?? setup ?? "") : example.code;
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-1.5">
        <span className="px-1 text-xs font-semibold text-muted-foreground">{LANG_LABEL[lang]}</span>
        <span className="flex items-center gap-1">
          {lang === "en" && <ListenButton text={example.code} />}
          <CopyButton text={example.code} />
          {runnable && <RunButton busy={busy} onClick={() => void run(code)} />}
        </span>
      </div>
      {lang === "en" ? (
        <EnglishText text={example.code} />
      ) : (
        <CodeBlock code={example.code} lang={lang} />
      )}
      {lang === "python" && !runnable && (
        <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          {e.lesson.localOnly}
        </figcaption>
      )}
      {lang === "sql" && !runnable && (
        <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          {e.lesson.postgresOnly}
        </figcaption>
      )}
      {example.fails && (
        <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          {e.lesson.failsOnPurpose}
        </figcaption>
      )}
      <LoadingNote busy={busy} />
      {result && <RunOutput result={result} />}
    </figure>
  );
}

// ── Predict the output (PRIMM) ──────────────────────────────────────────────────────────────

// `setup` (an SQL lesson's database) makes `code` SQL; without it the code is Python.
export function PredictBlock({
  code,
  output,
  question,
  explain,
  setup,
}: {
  code: string;
  output: string;
  question: string;
  explain: string;
  setup?: string | undefined;
}) {
  const { e } = useEngineering();
  const [guess, setGuess] = useState("");
  const { result, busy, run } = useRun();
  const matched =
    result?.status === "done" && guess.trim() !== "" && sameOutput(guess, result.output);
  return (
    <div className="space-y-3">
      <p className="text-pretty text-foreground">
        <InlineCode text={question} />
      </p>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <CodeBlock code={code} lang={setup === undefined ? "python" : "sql"} />
        <div className="border-t border-border p-3">
          <label className="text-xs font-semibold text-muted-foreground" htmlFor="eng-predict">
            {e.lesson.yourGuess}
          </label>
          <textarea
            id="eng-predict"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
            rows={Math.max(2, output.split("\n").length)}
            spellCheck={false}
            className="mt-1 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <RunButton
              busy={busy}
              onClick={() => void run(program(code, setup, false))}
              label={e.lesson.compare}
            />
            {result?.status === "done" && guess.trim() !== "" && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-sm font-semibold",
                  matched ? "text-success" : "text-destructive",
                )}
              >
                {matched ? <Check className="size-4" /> : <X className="size-4" />}
                {matched ? e.lesson.match : e.lesson.noMatch}
              </span>
            )}
          </div>
        </div>
        <LoadingNote busy={busy} />
        {result && <RunOutput result={result} />}
      </div>
      {result?.status === "done" && (
        <p className="rounded-xl bg-primary/[0.05] px-4 py-3 text-pretty text-sm text-foreground">
          <span className="font-semibold text-primary">{e.lesson.explain}: </span>
          <InlineCode text={explain} />
        </p>
      )}
    </div>
  );
}

// ── Parsons problem ─────────────────────────────────────────────────────────────────────────

// The same shuffle on the server and in the browser: a PRNG seeded by the lesson id.
function seededOrder(length: number, seed: string) {
  let h = 2166136261;
  for (const char of seed) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  const random = () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = Array.from({ length }, (_, i) => i);
  for (let round = 0; round < 5; round++) {
    for (let i = length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j]!, order[i]!];
    }
    if (order.some((value, i) => value !== i)) break;
  }
  return order;
}

export function ParsonsBlock({
  lines,
  task,
  seed,
  setup,
  text = false,
}: {
  lines: readonly string[];
  task: string;
  seed: string;
  setup?: string | undefined;
  // Lines of an English text: only the written order is right, nothing runs.
  text?: boolean;
}) {
  const { e } = useEngineering();
  const [order, setOrder] = useState(() => seededOrder(lines.length, seed));
  const [verdict, setVerdict] = useState<"right" | "wrong" | null>(null);
  const [busy, setBusy] = useState(false);
  const move = (i: number, step: number) => {
    const j = i + step;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j]!, next[i]!];
    setOrder(next);
    setVerdict(null);
  };
  const check = async () => {
    if (order.every((value, i) => value === i)) return setVerdict("right");
    if (text) return setVerdict("wrong");
    // Another order may also be right (independent lines): compare what both programs print.
    setBusy(true);
    try {
      const mine = await runPython(program(order.map((i) => lines[i]).join("\n"), setup));
      const theirs = await runPython(program(lines.join("\n"), setup));
      setVerdict(
        mine.status === "done" && !mine.error && sameOutput(mine.output, theirs.output)
          ? "right"
          : "wrong",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-3">
      <p className="text-pretty text-foreground">
        <InlineCode text={task} />
      </p>
      <ol className="space-y-1.5">
        {order.map((lineIndex, i) => (
          <li
            key={lineIndex}
            className={cn(
              "flex items-center gap-2 rounded-xl border bg-card px-2 py-1.5 transition-colors duration-150",
              verdict === "right" ? "border-success/50" : "border-border",
            )}
          >
            <span className="flex shrink-0 flex-col">
              <button
                type="button"
                aria-label={e.lesson.up}
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="rounded p-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30"
              >
                <ArrowUp className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label={e.lesson.down}
                onClick={() => move(i, 1)}
                disabled={i === order.length - 1}
                className="rounded p-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30"
              >
                <ArrowDown className="size-3.5" />
              </button>
            </span>
            {text ? (
              <span lang="en" className="min-w-0 flex-1 text-[0.92rem] text-foreground">
                {lines[lineIndex]}
              </span>
            ) : (
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-[0.82rem] text-foreground">
                {highlight(lines[lineIndex] ?? "", setup === undefined ? "python" : "sql")}
              </code>
            )}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void check()}
          disabled={busy}
          className="press inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-70"
        >
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
          {e.lesson.checkOrder}
        </button>
        {verdict && (
          <span
            className={cn(
              "text-sm font-semibold",
              verdict === "right" ? "text-success" : "text-destructive",
            )}
          >
            {verdict === "right"
              ? text
                ? e.lesson.orderRightText
                : e.lesson.orderRight
              : text
                ? e.lesson.orderWrongText
                : e.lesson.orderWrong}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Practice task ───────────────────────────────────────────────────────────────────────────

export function PracticeTask({
  number,
  task,
  hint,
  starter,
  solution,
  check,
  setup,
  solved,
  onSolved,
}: {
  number: number;
  task: string;
  hint: string;
  starter: string;
  solution: string;
  check: string;
  // An SQL task: the student's statements run on this database (sql-runner.ts).
  setup?: string | undefined;
  solved: boolean;
  onSolved: () => void;
}) {
  const { e } = useEngineering();
  const [code, setCode] = useState(starter);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const { result, busy, run, clear } = useRun();
  const checks = useMemo(() => check.split("\n").filter((line) => line.trim()), [check]);
  const passed =
    result?.status === "done" && !result.error && (result.results ?? []).every(Boolean);

  const submit = async () => {
    const next = await run(program(code, setup), checks);
    if (next.status === "done" && !next.error && (next.results ?? []).every(Boolean)) onSolved();
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card">
      <header className="flex flex-wrap items-start justify-between gap-3 px-4 pb-2 pt-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.lesson.task(number)}
          </p>
          <p className="mt-1 text-pretty text-foreground">
            <InlineCode text={task} />
          </p>
        </div>
        {solved && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
            <Check className="size-3.5" />
            {e.lesson.solved}
          </span>
        )}
      </header>
      <div className="px-4">
        <textarea
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            clear();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              void submit();
            } else if (event.key === "Tab") {
              event.preventDefault();
              const target = event.currentTarget;
              const { selectionStart, selectionEnd, value } = target;
              const next = `${value.slice(0, selectionStart)}    ${value.slice(selectionEnd)}`;
              setCode(next);
              requestAnimationFrame(() => {
                target.selectionStart = target.selectionEnd = selectionStart + 4;
              });
            }
          }}
          rows={Math.max(6, code.split("\n").length + 1)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={e.lesson.task(number)}
          className="w-full resize-y rounded-xl border border-input bg-background px-3 py-2.5 font-mono text-[0.82rem] leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="mt-1 text-[11px] text-muted-foreground">{e.lesson.editorHint}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <RunButton busy={busy} onClick={() => void submit()} label={e.lesson.check} />
        <button
          type="button"
          onClick={() => {
            setCode(starter);
            clear();
          }}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <RotateCcw className="size-3.5" />
          {e.lesson.reset}
        </button>
        <button
          type="button"
          onClick={() => setShowHint((value) => !value)}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <Lightbulb className="size-3.5" />
          {e.lesson.hint}
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((value) => !value)}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          {showSolution ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          {showSolution ? e.lesson.hideSolution : e.lesson.solution}
        </button>
      </div>
      {showHint && (
        <p className="mx-4 mb-3 rounded-xl bg-primary/[0.05] px-3 py-2 text-pretty text-sm text-foreground">
          <InlineCode text={hint} />
        </p>
      )}
      {showSolution && (
        <div className="mx-4 mb-3 overflow-hidden rounded-xl border border-border">
          <CodeBlock code={solution} lang={setup === undefined ? "python" : "sql"} />
        </div>
      )}
      <LoadingNote busy={busy} />
      {result && result.status === "done" && result.results && (
        <div
          className={cn(
            "border-t px-4 py-3 text-sm",
            passed ? "border-success/30 bg-success/10" : "border-border",
          )}
        >
          {passed ? (
            <p className="flex items-center gap-1.5 font-semibold text-success">
              <Check className="size-4" />
              {e.lesson.passed}
            </p>
          ) : (
            <>
              <p className="font-semibold text-destructive">{e.lesson.failed}</p>
              <ul className="mt-1 space-y-0.5">
                {checks.map((line, i) =>
                  result.results?.[i] ? null : (
                    <li
                      key={line}
                      className="flex items-baseline gap-1.5 font-mono text-[0.8rem] text-foreground"
                    >
                      <X className="size-3.5 shrink-0 translate-y-0.5 text-destructive" />
                      {line}
                    </li>
                  ),
                )}
              </ul>
            </>
          )}
        </div>
      )}
      {result && (result.status !== "done" || result.error || result.output.trim()) && (
        <RunOutput result={result} />
      )}
    </article>
  );
}

// ── Writing task of a language lesson ───────────────────────────────────────────────────────

function RuleItems({ items }: { items: readonly string[] }) {
  return (
    <span className="inline-flex flex-wrap gap-1">
      {items.map((item) => (
        <code
          key={item}
          lang="en"
          className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.8rem] text-foreground"
        >
          {item}
        </code>
      ))}
    </span>
  );
}

export function WritingTask({
  number,
  task,
  hint,
  starter,
  solution,
  rules,
  solved,
  onSolved,
}: {
  number: number;
  task: string;
  hint: string;
  starter: string;
  solution: string;
  rules: readonly EngTextCheck[];
  solved: boolean;
  onSolved: () => void;
}) {
  const { e } = useEngineering();
  const [answer, setAnswer] = useState(starter);
  const [failures, setFailures] = useState<TextFailure[] | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const submit = () => {
    const next = checkText(answer, rules);
    setFailures(next);
    if (next.length === 0) onSolved();
  };

  const message = (failure: TextFailure) => {
    switch (failure.kind) {
      case "all":
        return [e.lesson.ruleAll, failure.items] as const;
      case "any":
        return [e.lesson.ruleAny, failure.items] as const;
      case "none":
        return [e.lesson.ruleNone, failure.items] as const;
      case "starts":
        return [e.lesson.ruleStarts, failure.items] as const;
      case "count":
        return [e.lesson.ruleCount(failure.found, failure.min), [failure.item]] as const;
      default:
        return [e.lesson.ruleWords(failure.count, failure.min, failure.max), []] as const;
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card">
      <header className="flex flex-wrap items-start justify-between gap-3 px-4 pb-2 pt-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.lesson.task(number)}
          </p>
          <p className="mt-1 text-pretty text-foreground">
            <InlineCode text={task} />
          </p>
        </div>
        {solved && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
            <Check className="size-3.5" />
            {e.lesson.solved}
          </span>
        )}
      </header>
      <div className="px-4">
        <textarea
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setFailures(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              submit();
            }
          }}
          rows={Math.max(5, answer.split("\n").length + 2)}
          lang="en"
          spellCheck={false}
          aria-label={e.lesson.task(number)}
          className="w-full resize-y rounded-xl border border-input bg-background px-3 py-2.5 text-[0.95rem] leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="mt-1 text-[11px] text-muted-foreground">{e.lesson.writingHint}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <button
          type="button"
          onClick={submit}
          className="press inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Check className="size-3.5" />
          {e.lesson.check}
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswer(starter);
            setFailures(null);
          }}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <RotateCcw className="size-3.5" />
          {e.lesson.reset}
        </button>
        <button
          type="button"
          onClick={() => setShowHint((value) => !value)}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <Lightbulb className="size-3.5" />
          {e.lesson.hint}
        </button>
        <button
          type="button"
          onClick={() => setShowSample((value) => !value)}
          className="press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          {showSample ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          {showSample ? e.lesson.hideSample : e.lesson.sample}
        </button>
      </div>
      {showHint && (
        <p className="mx-4 mb-3 rounded-xl bg-primary/[0.05] px-3 py-2 text-pretty text-sm text-foreground">
          <InlineCode text={hint} />
        </p>
      )}
      {showSample && (
        <div className="mx-4 mb-3 overflow-hidden rounded-xl border border-border">
          <EnglishText text={solution} />
        </div>
      )}
      {failures && (
        <div
          className={cn(
            "border-t px-4 py-3 text-sm",
            failures.length === 0 ? "border-success/30 bg-success/10" : "border-border",
          )}
        >
          {failures.length === 0 ? (
            <p className="flex items-center gap-1.5 font-semibold text-success">
              <Check className="size-4" />
              {e.lesson.passed}
            </p>
          ) : (
            <>
              <p className="font-semibold text-destructive">{e.lesson.failed}</p>
              <ul className="mt-1 space-y-1">
                {failures.map((failure, i) => {
                  const [label, items] = message(failure);
                  return (
                    <li key={i} className="flex items-start gap-1.5 text-foreground">
                      <X className="size-3.5 shrink-0 translate-y-1 text-destructive" />
                      <span className="flex flex-wrap items-baseline gap-1.5">
                        {label}
                        {items.length > 0 && <RuleItems items={items} />}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}
    </article>
  );
}

// ── Quiz with spaced review ─────────────────────────────────────────────────────────────────

export type QuizQuestion = {
  q: string;
  options: readonly string[];
  why: string;
  correct: number;
  review?: boolean;
};

export function LessonQuiz({
  questions,
  passed,
  onPassed,
  onScore,
}: {
  questions: QuizQuestion[];
  passed: boolean;
  onPassed?: () => void;
  // Every submitted attempt, passed or not: the Proto AI course keeps the best score.
  onScore?: (correct: number, total: number) => void;
}) {
  const { e } = useEngineering();
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const score = questions.filter((question, i) => answers[i] === question.correct).length;
  const ready = answers.every((answer) => answer !== null);

  return (
    <div className="space-y-4">
      {questions.map((question, qi) => (
        <fieldset
          key={`${qi}-${question.q}`}
          className="rounded-2xl border border-border bg-card p-4"
        >
          <legend className="sr-only">{question.q}</legend>
          {question.review && (
            <span className="mb-2 inline-block rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground">
              {e.lesson.review}
            </span>
          )}
          <p className="text-pretty font-medium text-foreground">
            <InlineCode text={question.q} />
          </p>
          <div className="mt-3 grid gap-2">
            {question.options.map((option, oi) => {
              const chosen = answers[qi] === oi;
              const right = submitted && oi === question.correct;
              const wrong = submitted && chosen && oi !== question.correct;
              return (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm transition-colors duration-150",
                    right
                      ? "border-success/50 bg-success/10"
                      : wrong
                        ? "border-destructive/50 bg-destructive/10"
                        : chosen
                          ? "border-primary bg-primary/[0.06]"
                          : "border-border hover:bg-secondary/50",
                    submitted && "cursor-default",
                  )}
                >
                  <input
                    type="radio"
                    name={`q-${qi}`}
                    className="size-4 accent-primary"
                    checked={chosen}
                    disabled={submitted}
                    onChange={() =>
                      setAnswers((prev) => prev.map((value, i) => (i === qi ? oi : value)))
                    }
                  />
                  <span className="min-w-0 flex-1 text-foreground">
                    <InlineCode text={option} />
                  </span>
                  {right && <Check className="size-4 shrink-0 text-success" />}
                  {wrong && <X className="size-4 shrink-0 text-destructive" />}
                </label>
              );
            })}
          </div>
          {submitted && (
            <p className="mt-3 text-pretty text-sm text-muted-foreground">
              <InlineCode text={question.why} />
            </p>
          )}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            disabled={!ready}
            onClick={() => {
              setSubmitted(true);
              onScore?.(score, questions.length);
              if (score / questions.length >= 0.7) onPassed?.();
            }}
            className="press inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {e.lesson.submit}
          </button>
        ) : (
          <>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-sm font-semibold",
                score / questions.length >= 0.7
                  ? "bg-success/15 text-success"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              {e.lesson.score(score, questions.length)}
            </span>
            <button
              type="button"
              onClick={() => {
                setAnswers(questions.map(() => null));
                setSubmitted(false);
              }}
              className="press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <RotateCcw className="size-4" />
              {e.lesson.retry}
            </button>
          </>
        )}
        {passed && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-success">
            <Check className="size-4" />
            {e.lesson.quizPassed}
          </span>
        )}
      </div>
    </div>
  );
}

// Backticks in quiz text become inline code, like in the lesson's Markdown.
function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 1 ? (
          <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
