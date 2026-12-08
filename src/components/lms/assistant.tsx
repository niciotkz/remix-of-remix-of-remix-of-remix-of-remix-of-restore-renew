// The assistant's chat, used in the slide-over panel on every page and on the assistant page. It
// knows the course and the task the user is looking at, and follows the task's AI policy.
import { Link, useRouterState } from "@tanstack/react-router";
import { Bot, Loader2, Mic, MicOff, RotateCcw, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AiLevelBadge, ModeBadge } from "@/components/lms/campus-ui";
import { Markdown } from "@/components/lms/markdown";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useI18n } from "@/lib/i18n";
import { localeTags } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { errorText, useLms } from "@/lms/client";
import { rpc } from "@/lms/rpc";
import { useDictation } from "@/lms/voice";

type Turn = {
  role: "user" | "assistant";
  text: string;
  mode?: "ai" | "offline";
  sources?: string[];
};

// Course and task ids from the address: /c/<course>/i/<item>.
export function useAssistantContext() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const course = /^\/(?:c|teach\/courses)\/([^/]+)/.exec(pathname)?.[1] ?? null;
  const item = /^\/c\/[^/]+\/i\/([^/]+)/.exec(pathname)?.[1] ?? null;
  return { courseId: course, itemId: item };
}

export function AssistantChat({
  courseId,
  itemId,
  className,
}: {
  courseId: string | null;
  itemId: string | null;
  className?: string;
}) {
  const { lms, locale } = useI18n();
  const { status } = useLms();
  const a = lms.campus.assistant;
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [level, setLevel] = useState<number | null>(null);
  const [ai, setAi] = useState<{ ai: boolean; model: string } | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const dictation = useDictation(localeTags[locale]);

  useEffect(() => {
    if (!status.user) return;
    void rpc("assistant.status")
      .then(setAi)
      .catch(() => setAi(null));
  }, [status.user]);

  // A new course or task starts a new conversation.
  useEffect(() => {
    setTurns([]);
    setLevel(null);
  }, [courseId, itemId]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, busy]);

  useEffect(() => {
    if (dictation.transcript) setInput(dictation.transcript);
  }, [dictation.transcript]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Turn[] = [...turns, { role: "user", text: question }];
    setTurns(next);
    setInput("");
    setBusy(true);
    try {
      const reply = await rpc("assistant.chat", {
        courseId,
        itemId,
        locale,
        turns: next.slice(-12).map((turn) => ({ role: turn.role, text: turn.text })),
      });
      setLevel(reply.level);
      setTurns([
        ...next,
        { role: "assistant", text: reply.reply, mode: reply.mode, sources: reply.sources },
      ]);
    } catch (error) {
      setTurns([...next, { role: "assistant", text: errorText(lms, error) }]);
    } finally {
      setBusy(false);
    }
  }

  if (!status.user) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground",
          className,
        )}
      >
        <Bot className="size-8 text-primary" />
        <Link to="/login" className="font-medium text-primary hover:underline">
          {lms.nav.signIn}
        </Link>
      </div>
    );
  }

  const teacher = status.user.role !== "student";
  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-2.5 text-xs text-muted-foreground">
        {ai && <ModeBadge mode={ai.ai ? "ai" : "offline"} />}
        {level !== null && <AiLevelBadge level={level} />}
        <span className="ml-auto">{a.logged}</span>
        {turns.length > 0 && (
          <button
            type="button"
            onClick={() => setTurns([])}
            className="flex items-center gap-1 rounded-md px-1.5 py-0.5 hover:bg-secondary hover:text-foreground"
          >
            <RotateCcw className="size-3" />
            {a.clear}
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {turns.length === 0 && (
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-chart-5/10 p-4 text-sm text-foreground">
            <p className="flex items-center gap-2 font-display font-semibold">
              <Sparkles className="size-4 text-primary" />
              {a.title}
            </p>
            <p className="mt-1 text-muted-foreground">
              {teacher ? a.welcomeTeacher : a.welcomeStudent}
            </p>
          </div>
        )}
        {turns.map((turn, index) => (
          <div
            key={index}
            className={cn("flex", turn.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[92%] rounded-2xl px-4 py-2.5 text-sm",
                turn.role === "user"
                  ? "rounded-br-md bg-primary text-primary-foreground"
                  : "rounded-bl-md border border-border bg-card",
              )}
            >
              {turn.role === "user" ? (
                <p className="whitespace-pre-wrap">{turn.text}</p>
              ) : (
                <>
                  <Markdown text={turn.text} className="text-sm [&_p]:text-sm" />
                  {(turn.mode || (turn.sources && turn.sources.length > 0)) && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-border pt-2 text-[11px] text-muted-foreground">
                      {turn.mode && <ModeBadge mode={turn.mode} />}
                      {turn.sources && turn.sources.length > 0 && (
                        <span>
                          {a.sources}: {turn.sources.join(" · ")}
                        </span>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
        {busy && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            {a.thinking}
          </p>
        )}
        <div ref={end} />
      </div>
      <form
        className="flex items-end gap-2 border-t border-border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          dictation.stop();
          void send(input);
        }}
      >
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              dictation.stop();
              void send(input);
            }
          }}
          rows={2}
          placeholder={a.placeholder}
          className="min-h-11 flex-1 resize-none rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />
        {dictation.supported && (
          <Button
            type="button"
            variant={dictation.listening ? "destructive" : "outline"}
            size="icon"
            aria-label={a.voice}
            title={a.voice}
            onClick={() => (dictation.listening ? dictation.stop() : dictation.start())}
          >
            {dictation.listening ? <MicOff /> : <Mic />}
          </Button>
        )}
        <Button type="submit" size="icon" aria-label={a.send} disabled={busy || !input.trim()}>
          <Send />
        </Button>
      </form>
    </div>
  );
}

// The slide-over assistant reachable from the top bar on every page, and with Ctrl+J.
export function AssistantLauncher() {
  const { lms } = useI18n();
  const { status } = useLms();
  const [open, setOpen] = useState(false);
  const context = useAssistantContext();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "j") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!status.user) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title={`${lms.campus.assistant.open} (Ctrl J)`}
        className="flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-chart-5 px-2 text-sm font-medium text-white shadow-sm shadow-primary/30 transition-opacity hover:opacity-90 sm:px-2.5"
      >
        <Sparkles className="size-4" />
        <span className="hidden md:inline">{lms.campus.assistant.open}</span>
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetTitle className="flex items-center gap-2 border-b border-border px-4 py-3 font-display text-base">
            <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-5 text-white">
              <Sparkles className="size-4" />
            </span>
            {lms.campus.assistant.title}
          </SheetTitle>
          <AssistantChat courseId={context.courseId} itemId={context.itemId} className="flex-1" />
        </SheetContent>
      </Sheet>
    </>
  );
}
