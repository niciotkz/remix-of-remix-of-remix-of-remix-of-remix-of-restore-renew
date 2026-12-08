import { createFileRoute, useRouter } from "@tanstack/react-router";
import {
  Award,
  BookCheck,
  CalendarCheck2,
  ClipboardCheck,
  Copy,
  Database,
  Megaphone,
  RotateCcw,
  UserCheck,
  Users,
} from "lucide-react";
import { useState } from "react";

import { Columns, PageHeader, Panel, Stat } from "@/components/lms/ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { forgetLmsStatus, useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/admin/")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["admin"]);
  },
  loader: () => rpc("admin.stats"),
  head: ({ match }) => ({
    meta: [
      {
        title: `${titleWord(match.context.locale, "admin")} | Proto AI`,
      },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { lms } = useI18n();
  const s = Route.useLoaderData();
  const run = useAction();
  const router = useRouter();
  const ta = lms.teach.admin;
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const users = (s.roles.student ?? 0) + (s.roles.faculty ?? 0) + (s.roles.admin ?? 0);
  const demo = Route.useRouteContext({ select: (context) => context.lms.demo });

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.admin} title={ta.title} subtitle={ta.subtitle} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label={ta.users}
          value={users}
          hint={`${lms.roles.student}: ${s.roles.student ?? 0} · ${lms.roles.faculty}: ${s.roles.faculty ?? 0}`}
          icon={<Users className="size-4" />}
        />
        <Stat label={ta.activeWeek} value={s.activeWeek} icon={<UserCheck className="size-4" />} />
        <Stat label={ta.groups} value={s.groups} icon={<BookCheck className="size-4" />} />
        <Stat label={ta.sessions} value={s.sessions} icon={<CalendarCheck2 className="size-4" />} />
        <Stat
          label={ta.submissions}
          value={s.submissions}
          hint={`${ta.accepted}: ${s.accepted}`}
          icon={<ClipboardCheck className="size-4" />}
        />
        <Stat
          label={ta.attendance}
          value={s.attendance === null ? "—" : `${s.attendance}%`}
          icon={<CalendarCheck2 className="size-4" />}
        />
        <Stat label={ta.lessonsDone} value={s.lessons} icon={<BookCheck className="size-4" />} />
        <Stat label={ta.certificates} value={s.certificates} icon={<Award className="size-4" />} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title={ta.facultyCode}>
          <p className="text-sm text-muted-foreground">{ta.facultyCodeHint}</p>
          <button
            type="button"
            onClick={() => void navigator.clipboard.writeText(s.facultyCode)}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-primary/30 bg-secondary/60 px-5 py-3 font-mono text-2xl font-bold tracking-[0.2em] text-primary"
          >
            {s.facultyCode}
            <Copy className="size-5" />
          </button>
          <p className="mt-5 text-sm font-medium text-foreground">{ta.adminCode}</p>
          <p className="text-xs text-muted-foreground">{ta.adminCodeHint}</p>
          <button
            type="button"
            onClick={() => void navigator.clipboard.writeText(s.adminCode)}
            className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 py-2 font-mono text-base font-bold tracking-[0.15em] text-foreground"
          >
            {s.adminCode}
            <Copy className="size-4" />
          </button>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <Database className="size-3.5" />
            {ta.database(s.driver)}
          </p>
        </Panel>
        <Panel title={ta.signups}>
          <Columns
            values={s.signups.map((row) => row.n)}
            labels={s.signups.map((row) => row.day)}
          />
        </Panel>
      </div>
      <Panel title={lms.teach.group.announce}>
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            if (
              await run(
                () => rpc("social.announce", { groupId: null, title, body }),
                lms.teach.group.published,
              )
            ) {
              setTitle("");
              setBody("");
              await router.invalidate();
            }
          }}
        >
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={lms.teach.group.announceTitle}
            className="h-10 w-full rounded-xl border border-input bg-background px-3"
          />
          <textarea
            required
            rows={3}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder={lms.teach.group.announceBody}
            className="w-full rounded-xl border border-input bg-background p-3 text-sm"
          />
          <Button type="submit">
            <Megaphone />
            {lms.teach.group.publish}
          </Button>
        </form>
      </Panel>
      {demo && (
        <Panel title={ta.demoTitle}>
          <p className="text-sm text-muted-foreground">{ta.demoText}</p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="mt-4">
                <RotateCcw />
                {ta.demoReset}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{ta.demoConfirm}</AlertDialogTitle>
                <AlertDialogDescription>{ta.demoText}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{ta.demoCancel}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={async () => {
                    if (await run(() => rpc("admin.resetDemo"), ta.demoDone)) {
                      forgetLmsStatus();
                      await router.invalidate();
                    }
                  }}
                >
                  {ta.demoReset}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Panel>
      )}
    </div>
  );
}
