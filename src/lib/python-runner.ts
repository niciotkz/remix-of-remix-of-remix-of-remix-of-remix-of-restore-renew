// Python in the browser for engineering lessons: Pyodide (CPython on WebAssembly) loaded from
// jsDelivr on the first run, inside a module Web Worker so an endless loop cannot freeze the page. A run
// that takes longer than RUN_LIMIT_MS after its packages are loaded is stopped: the worker is
// thrown away and a new one starts. Nothing is sent to a server; files live in the worker's memory.
import { useSyncExternalStore } from "react";

export const PYODIDE_VERSION = "314.0.8";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const RUN_LIMIT_MS = 10_000;
const LOAD_LIMIT_MS = 120_000;

export type PythonStatus = "idle" | "loading" | "ready" | "offline";

export type RunResult = {
  status: "done" | "timeout" | "offline";
  output: string;
  error: string | null;
  // One entry per check expression when checks were given.
  results: boolean[] | null;
};

// The worker: load Pyodide, then run each request in a fresh namespace. Checks are boolean
// expressions evaluated after the code, with OUTPUT (what it printed), SOURCE (its text) and
// raises(exc, fn, *args) available.
const WORKER_SOURCE = `
const INDEX_URL = ${JSON.stringify(INDEX_URL)};
const RAISES = "def raises(exc, fn, *args):\\n    try:\\n        fn(*args)\\n    except exc:\\n        return True\\n    return False\\n";
// A module worker: classic importScripts() of a CDN script is blocked in some browsers.
const ready = import(INDEX_URL + "pyodide.mjs").then(({ loadPyodide }) =>
  loadPyodide({ indexURL: INDEX_URL }),
);
ready.then(() => self.postMessage({ type: "ready" }), () => self.postMessage({ type: "offline" }));

function clean(text) {
  // Keep the student's frames and the error line; drop Pyodide's own frames.
  const lines = String(text).split("\\n");
  const kept = [];
  let skipping = false;
  for (const line of lines) {
    if (/^\\s+File "(\\/lib\\/|<frozen)/.test(line) || /_pyodide/.test(line)) { skipping = true; continue; }
    if (skipping && /^\\s{4,}/.test(line) && !/^\\s+File /.test(line)) continue;
    skipping = false;
    kept.push(line);
  }
  return kept.join("\\n").trim();
}

self.onmessage = async (event) => {
  const { id, code, checks } = event.data;
  let py;
  try { py = await ready; } catch { self.postMessage({ id, type: "result", status: "offline", output: "", error: null, results: null }); return; }
  let output = "";
  const write = (text) => { if (output.length < 20000) output += text + "\\n"; };
  py.setStdout({ batched: write });
  py.setStderr({ batched: write });
  let error = null;
  let results = null;
  const ns = py.globals.get("dict")();
  try {
    try { await py.loadPackagesFromImports(code, { messageCallback: () => {}, errorCallback: () => {} }); } catch {}
    // Importing a big library (pandas) takes seconds the first time: do it before the clock starts.
    const imports = code.split("\\n").filter((line) => /^(import|from)\\s+[A-Za-z_]/.test(line)).join("\\n");
    if (imports) {
      const warm = py.globals.get("dict")();
      try { await py.runPythonAsync(imports, { globals: warm }); } catch {} finally { warm.destroy(); }
    }
    output = "";
    self.postMessage({ id, type: "started" });
    try {
      await py.runPythonAsync(code, { globals: ns });
    } catch (e) {
      error = clean(e && e.message ? e.message : e);
    }
    if (checks) {
      ns.set("OUTPUT", output);
      ns.set("SOURCE", code);
      py.runPython(RAISES, { globals: ns });
      results = checks.map((expression) => {
        try { return py.runPython("bool(" + expression + ")", { globals: ns }) === true; }
        catch { return false; }
      });
    }
  } finally {
    ns.destroy();
  }
  self.postMessage({ id, type: "result", status: "done", output, error, results });
};
`;

let worker: Worker | null = null;
let status: PythonStatus = "idle";
const listeners = new Set<() => void>();
let queue: Promise<unknown> = Promise.resolve();
let nextId = 1;

function setStatus(next: PythonStatus) {
  status = next;
  listeners.forEach((listener) => listener());
}

function startWorker() {
  const url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
  worker = new Worker(url, { type: "module" });
  URL.revokeObjectURL(url);
  setStatus("loading");
  worker.addEventListener("message", (event: MessageEvent) => {
    if (event.data?.type === "ready") setStatus("ready");
    if (event.data?.type === "offline") setStatus("offline");
  });
  worker.addEventListener("error", () => setStatus("offline"));
  return worker;
}

function restart() {
  worker?.terminate();
  worker = null;
  startWorker();
}

function runOnce(code: string, checks?: readonly string[]): Promise<RunResult> {
  const current = worker ?? startWorker();
  const id = nextId++;
  return new Promise<RunResult>((resolve) => {
    let timer = setTimeout(
      () => finish({ status: "offline", output: "", error: null, results: null }),
      LOAD_LIMIT_MS,
    );
    function finish(result: RunResult) {
      clearTimeout(timer);
      current.removeEventListener("message", onMessage);
      resolve(result);
    }
    function onMessage(event: MessageEvent) {
      const data = event.data;
      if (data?.id !== id) return;
      if (data.type === "started") {
        // The code itself has RUN_LIMIT_MS; loading Python and packages had their own limit.
        clearTimeout(timer);
        timer = setTimeout(() => {
          restart();
          finish({ status: "timeout", output: "", error: null, results: null });
        }, RUN_LIMIT_MS);
      }
      if (data.type === "result") {
        finish({
          status: data.status,
          output: data.output,
          error: data.error,
          results: data.results,
        });
      }
    }
    current.addEventListener("message", onMessage);
    current.postMessage({ id, code, checks: checks ? [...checks] : null });
  });
}

// Runs are queued: one program at a time, each in its own namespace.
export function runPython(code: string, checks?: readonly string[]): Promise<RunResult> {
  const run = queue.then(() => runOnce(code, checks));
  queue = run.catch(() => undefined);
  return run;
}

export function usePythonStatus() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => status,
    () => "idle" as PythonStatus,
  );
}

// Compares printed text the way a person reads it: line ends and trailing spaces do not matter.
export const sameOutput = (a: string, b: string) => {
  const norm = (text: string) =>
    text
      .replace(/\r/g, "")
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n")
      .trim();
  return norm(a) === norm(b);
};
