import { Link, useRouter } from "@tanstack/react-router";
import { ClipboardCheck, Loader2, NotebookPen, Send, Trash2, UserCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Avatar, RoleBadge, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { celebrate, useAction, useLms } from "@/lms/client";
import { gradedPoints } from "@/lms/course";
import { formatRelative } from "@/lms/format";
import { rpc, type RpcOutput } from "@/lms/rpc";

// Attendance and assignment status for a lesson, right under its title.
export function LessonStatusBar({ lessonId }: { lessonId: string }) {
  const { lms } = useI18n();
  const { status, progress, hydrated } = useLms();
  if (!status.user) return null;
  if (!hydrated) {
    // Placeholders until the account's progress arrives, so "not marked" never flashes.
    return (
      <div className="mt-4 flex flex-wrap gap-2" aria-hidden>
        <span className="h-6 w-44 animate-pulse rounded-full bg-muted" />
        <span className="h-6 w-40 animate-pulse rounded-full bg-muted" />
      </div>
    );
  }
  const attendance = progress.attendance[lessonId];
  const submission = progress.submissions[lessonId];
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs">
        <UserCheck className="size-3.5 text-primary" />
        {attendance ? lms.lesson.attended(lms.status[attendance]) : lms.lesson.notMarked}
      </span>
      <Link
        to="/assignments/$lessonId"
        params={{ lessonId }}
        className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs hover:border-primary/50"
      >
        <ClipboardCheck className="size-3.5 text-primary" />
        {lms.lesson.assignment}: <StatusBadge status={submission ?? null} />
      </Link>
    </div>
  );
}

export function AssignmentCallout({ lessonId }: { lessonId: string }) {
  const { lms } = useI18n();
  const { status, progress, hydrated } = useLms();
  const points = gradedPoints[lessonId];
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 to-chart-5/10 p-5">
      <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <ClipboardCheck className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-display font-semibold text-foreground">
          {lms.lesson.assignment}
          {points !== undefined && (
            <span className="rounded-full bg-chart-4/20 px-2 py-0.5 text-xs">
              {lms.lesson.points(points)}
            </span>
          )}
        </span>
        <span className="block text-sm text-muted-foreground">{lms.lesson.assignmentText}</span>
      </span>
      {status.user ? (
        <span className="flex items-center gap-2">
          {hydrated && <StatusBadge status={progress.submissions[lessonId] ?? null} />}
          <Button asChild>
            <Link to="/assignments/$lessonId" params={{ lessonId }}>
              {lms.lesson.openAssignment}
            </Link>
          </Button>
        </span>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login" search={{ next: `/assignments/${lessonId}` }}>
            {lms.nav.signIn}
          </Link>
        </Button>
      )}
    </div>
  );
}

function Notes({ lessonId }: { lessonId: string }) {
  const { lms } = useI18n();
  const [body, setBody] = useState<string | null>(null);
  const [saved, setSaved] = useState(true);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    void rpc("learn.note", { lessonId }).then((note) => alive && setBody(note.body));
    return () => {
      alive = false;
    };
  }, [lessonId]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 font-display font-semibold text-foreground">
          <NotebookPen className="size-4 text-primary" />
          {lms.lesson.notes}
        </p>
        <span className="text-xs text-muted-foreground">
          {saved ? lms.lesson.notesSaved : <Loader2 className="size-3.5 animate-spin" />}
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{lms.lesson.notesHint}</p>
      <textarea
        value={body ?? ""}
        disabled={body === null}
        onChange={(event) => {
          const next = event.target.value;
          setBody(next);
          setSaved(false);
          window.clearTimeout(timer.current);
          // Saves a moment after typing stops.
          timer.current = window.setTimeout(() => {
            void rpc("learn.saveNote", { lessonId, body: next }).then(() => setSaved(true));
          }, 800);
        }}
        rows={7}
        className="mt-3 w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}

function Discussion({ lessonId }: { lessonId: string }) {
  const { lms } = useI18n();
  const { status } = useLms();
  const run = useAction();
  const [items, setItems] = useState<RpcOutput<"social.comments">>([]);
  const [text, setText] = useState("");
  const load = () =>
    rpc("social.comments", { lessonId })
      .then(setItems)
      .catch(() => {});

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <p className="font-display font-semibold text-foreground">{lms.lesson.discussion}</p>
      <p className="text-xs text-muted-foreground">{lms.lesson.discussionHint}</p>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3">
            <Avatar name={item.userName} hue={item.userHue} size={32} />
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium text-foreground">{item.userName}</span>
                {item.userRole !== "student" && <RoleBadge role={item.userRole} />}
                <span className="text-xs text-muted-foreground">
                  {formatRelative(item.createdAt, lms)}
                </span>
              </p>
              <p className="mt-0.5 whitespace-pre-wrap text-sm text-foreground/90">{item.body}</p>
            </div>
            {(item.userId === status.user?.id || status.user?.role !== "student") && (
              <button
                type="button"
                title={lms.lesson.remove}
                onClick={async () => {
                  if (await run(() => rpc("social.removeComment", { id: item.id }))) await load();
                }}
                className="self-start rounded-lg p-1 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
              </button>
            )}
          </li>
        ))}
      </ul>
      <form
        className="mt-4 flex gap-2"
        onSubmit={async (event) => {
          event.preventDefault();
          const result = await run(() => rpc("social.comment", { lessonId, body: text }));
          if (result) {
            celebrate(result.award);
            setText("");
            await load();
          }
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={lms.lesson.writeComment}
          className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-sm"
        />
        <Button type="submit" disabled={!text.trim()}>
          <Send />
          <span className="hidden sm:inline">{lms.lesson.send}</span>
        </Button>
      </form>
    </div>
  );
}

export function LessonCommunity({ lessonId }: { lessonId: string }) {
  const { lms } = useI18n();
  const { status } = useLms();
  const router = useRouter();
  if (!status.user) {
    return (
      <p className="rounded-2xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
        {lms.lesson.signInToJoin}{" "}
        <Link
          to="/login"
          search={{ next: router.state.location.href }}
          className="font-medium text-primary hover:underline"
        >
          {lms.nav.signIn}
        </Link>
      </p>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Notes lessonId={lessonId} />
      <Discussion lessonId={lessonId} />
    </div>
  );
}
