import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  BookText,
  Building2,
  CalendarDays,
  CalendarHeart,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Files,
  Inbox,
  Layers,
  LayoutDashboard,
  Library,
  Lightbulb,
  ListTodo,
  LogOut,
  Map as MapIcon,
  Medal,
  PackageCheck,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Moon,
  NotebookText,
  Presentation,
  Rocket,
  Scale,
  ScanLine,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  UserRound,
  Users,
  type LucideIcon,
  Cpu,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { AssistantLauncher } from "@/components/lms/assistant";
import { Avatar } from "@/components/lms/ui";
import { Logo } from "@/components/lms/brand";
import { SearchDialog } from "@/components/lms/search";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useI18n } from "@/lib/i18n";
import { getTheme, saveTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { forgetLmsStatus, useLms } from "@/lms/client";
import { trackLessons } from "@/lms/course";
import { levelOf } from "@/lms/gamification";
import { rpc } from "@/lms/rpc";
import { LanguageMenu } from "@/components/language-menu";

type Item = { to: string; label: string; icon: LucideIcon; exact?: boolean };

function NavLink({ item, onNavigate }: { item: Item; onNavigate?: (() => void) | undefined }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      activeOptions={{ exact: item.exact ?? false, includeSearch: false }}
      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-sidebar-foreground/75 transition-colors hover:bg-white/5 hover:text-sidebar-foreground [&.active]:bg-gradient-to-r [&.active]:from-primary/90 [&.active]:to-primary/60 [&.active]:font-medium [&.active]:text-white [&.active]:shadow-lg [&.active]:shadow-primary/25"
      activeProps={{ className: "active" }}
    >
      <Icon className="size-[18px] shrink-0 opacity-80 group-[.active]:opacity-100" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

function CourseTree({ onNavigate }: { onNavigate?: (() => void) | undefined }) {
  const { content, lms } = useI18n();
  const { progress, status } = useLms();
  const [open, setOpen] = useState(false);
  const inTrack = new Set(trackLessons(status.user?.trackId ?? "full").map((lesson) => lesson.id));
  return (
    <div className="mt-1">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/45 hover:text-sidebar-foreground/80"
      >
        {lms.nav.course}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="mt-1 space-y-2 pl-1">
          {content.modules.map((mod) => (
            <div key={mod.id}>
              <Link
                to="/module/$moduleId"
                params={{ moduleId: mod.id }}
                onClick={onNavigate}
                className="block truncate px-2 py-1 text-xs font-semibold text-sidebar-foreground/80 hover:text-white"
              >
                {mod.code} · {mod.title}
              </Link>
              {mod.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to="/lesson/$lessonId"
                  params={{ lessonId: lesson.id }}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1 text-xs text-sidebar-foreground/60 hover:bg-white/5 hover:text-white [&.active]:bg-white/10 [&.active]:text-white",
                    !inTrack.has(lesson.id) && "opacity-45",
                  )}
                  activeProps={{ className: "active" }}
                >
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-full border text-[9px]",
                      progress.completed[lesson.id]
                        ? "border-success bg-success text-white"
                        : "border-sidebar-foreground/30",
                    )}
                  >
                    {progress.completed[lesson.id] ? "✓" : lesson.num}
                  </span>
                  <span className="truncate">{lesson.title}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: (() => void) | undefined }) {
  const { lms } = useI18n();
  const { status } = useLms();
  const user = status.user;
  const nav = lms.nav;
  const cn2 = lms.campus.nav;
  // The catalog is open to everyone; the rest of «Учёба» needs an account.
  const catalogs: Item[] = [{ to: "/catalog", label: cn2.catalog, icon: Library }];
  const study: Item[] = user
    ? [
        { to: "/dashboard", label: nav.dashboard, icon: LayoutDashboard },
        { to: "/courses", label: cn2.courses, icon: Layers, exact: true },
        ...catalogs,
        { to: "/work", label: cn2.work, icon: ListTodo },
        { to: "/schedule", label: nav.schedule, icon: CalendarDays },
        { to: "/scan", label: nav.scan, icon: ScanLine },
      ]
    : catalogs;
  const proto: Item[] = [
    { to: "/course", label: nav.course, icon: BookOpen },
    { to: "/syllabus", label: nav.syllabus, icon: NotebookText },
    ...(user
      ? [
          { to: "/assignments", label: nav.assignments, icon: ClipboardCheck },
          ...(user.role === "student"
            ? [{ to: "/handin", label: lms.handin.nav, icon: PackageCheck }]
            : []),
          { to: "/achievements", label: nav.achievements, icon: Trophy },
          { to: "/leaderboard", label: nav.leaderboard, icon: Medal },
          { to: "/certificate", label: nav.certificate, icon: Award },
        ]
      : []),
    { to: "/tracks", label: nav.tracks, icon: MapIcon },
    { to: "/glossary", label: nav.glossary, icon: BookText },
    { to: "/templates", label: nav.templates, icon: FileText },
  ];
  // Proto AI Engineering, the AI engineering course: open to everyone like Proto AI.
  const engineering: Item[] = [
    { to: "/engineering", label: lms.engineering.nav.course, icon: Cpu },
  ];
  const tools: Item[] = [
    { to: "/assistant", label: cn2.assistant, icon: Sparkles },
    { to: "/documents", label: cn2.documents, icon: Files },
    { to: "/events", label: lms.events.nav, icon: CalendarHeart },
    { to: "/opportunities", label: cn2.opportunities, icon: Rocket },
    { to: "/projects", label: cn2.projects, icon: Lightbulb },
    { to: "/integrity", label: cn2.integrity, icon: Scale },
  ];
  const teaching: Item[] = [
    { to: "/teach", label: nav.teachOverview, icon: Presentation, exact: true },
    { to: "/teach/courses", label: cn2.teachCourses, icon: BookMarked },
    { to: "/teach/works", label: cn2.works, icon: Inbox },
    { to: "/teach/review", label: nav.review, icon: ClipboardList },
  ];
  const admin: Item[] = [
    { to: "/admin", label: nav.adminOverview, icon: ShieldCheck, exact: true },
    { to: "/admin/structure", label: cn2.structure, icon: Building2 },
    { to: "/admin/users", label: nav.users, icon: Users },
    { to: "/admin/audit", label: nav.audit, icon: ScrollText },
  ];
  const section = (title: string, items: Item[]) => (
    <div className="mt-5">
      <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/45">
        {title}
      </p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <NavLink key={item.to} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
  const level = user ? levelOf(user.xp) : null;

  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pb-2 pt-5">
        <Logo inverted />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {study.length > 0 && section(cn2.learning, study)}
        {section(cn2.protoAi, proto)}
        <CourseTree onNavigate={onNavigate} />
        {section(lms.engineering.nav.section, engineering)}
        {user && section(cn2.tools, tools)}
        {(user?.role === "faculty" || user?.role === "admin") && section(nav.teaching, teaching)}
        {user?.role === "admin" && section(nav.admin, admin)}
      </nav>
      {user && level && (
        <Link
          to="/profile"
          onClick={onNavigate}
          className="m-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition-colors hover:bg-white/10"
        >
          <Avatar name={user.name} hue={user.hue} size={38} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-white">{user.name}</span>
            <span className="block truncate text-[11px] text-sidebar-foreground/60">
              {lms.level(level.level)} · {user.xp} XP
            </span>
            <span className="mt-1 block h-1 overflow-hidden rounded-full bg-white/10">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-chart-2 to-primary"
                style={{ width: `${level.progress * 100}%` }}
              />
            </span>
          </span>
        </Link>
      )}
    </div>
  );
}

function LanguageToggle() {
  return <LanguageMenu />;
}

function ThemeToggle() {
  const { lms } = useI18n();
  const [theme, setTheme] = useState<Theme>(() => getTheme());
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      aria-label={`${lms.nav.theme}: ${next === "dark" ? lms.nav.dark : lms.nav.light}`}
      title={next === "dark" ? lms.nav.dark : lms.nav.light}
      onClick={() => {
        saveTheme(next);
        setTheme(next);
      }}
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
    >
      {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

function UserMenu() {
  const { lms } = useI18n();
  const { status, refresh } = useLms();
  const navigate = useNavigate();
  const user = status.user;
  if (!user) {
    return status.backend === "server" ? (
      <Link
        to="/login"
        className="rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
      >
        {lms.nav.signIn}
      </Link>
    ) : null;
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full outline-none ring-primary focus-visible:ring-2">
        <Avatar name={user.name} hue={user.hue} size={34} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <span className="block truncate">{user.name}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void navigate({ to: "/profile" })}>
          <UserRound className="size-4" />
          {lms.nav.profile}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void navigate({ to: "/notifications" })}>
          <Settings className="size-4" />
          {lms.nav.notifications}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            await rpc("auth.logout");
            forgetLmsStatus();
            await refresh();
            await navigate({ to: "/" });
          }}
        >
          <LogOut className="size-4" />
          {lms.nav.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function BottomNav() {
  const { lms } = useI18n();
  const items: Item[] = [
    { to: "/dashboard", label: lms.nav.dashboard, icon: LayoutDashboard },
    { to: "/courses", label: lms.campus.nav.coursesShort, icon: Layers },
    { to: "/scan", label: lms.nav.scan, icon: ScanLine },
    { to: "/work", label: lms.campus.nav.workShort, icon: ListTodo },
    { to: "/profile", label: lms.nav.profile, icon: UserRound },
  ];
  return (
    <nav className="print-hide fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const scan = item.to === "/scan";
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex flex-col items-center gap-0.5 py-2 text-[10px] text-muted-foreground [&.active]:text-primary"
              activeProps={{ className: "active" }}
            >
              {scan ? (
                <span className="-mt-6 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-chart-5 text-white shadow-lg shadow-primary/40">
                  <Icon className="size-6" />
                </span>
              ) : (
                <Icon className="size-5" />
              )}
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

const SIDEBAR_KEY = "lms-sidebar-hidden";

export function AppShell({ children }: { children: ReactNode }) {
  const { lms } = useI18n();
  const { status } = useLms();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  // On a wide screen the sidebar can be put away; the choice is kept in this browser.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    setHidden(window.localStorage.getItem(SIDEBAR_KEY) === "1");
  }, []);
  const hide = (value: boolean) => {
    setHidden(value);
    window.localStorage.setItem(SIDEBAR_KEY, value ? "1" : "0");
  };
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      <aside
        className={cn(
          "print-hide fixed inset-y-0 left-0 z-30 hidden w-64 bg-sidebar [color-scheme:dark]",
          !hidden && "lg:block",
        )}
      >
        <SidebarBody />
        <button
          type="button"
          aria-label={lms.nav.hideMenu}
          title={lms.nav.hideMenu}
          onClick={() => hide(true)}
          className="press absolute right-2 top-4 flex size-9 items-center justify-center rounded-lg text-sidebar-foreground/70 hover:bg-white/10 hover:text-white"
        >
          <PanelLeftClose className="size-5" />
        </button>
      </aside>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent
          side="left"
          className="w-72 border-none bg-sidebar p-0 text-sidebar-foreground [color-scheme:dark]"
        >
          <SheetTitle className="sr-only">{lms.nav.menu}</SheetTitle>
          <SidebarBody onNavigate={() => setMenu(false)} />
        </SheetContent>
      </Sheet>

      <div className={cn("print:pl-0", !hidden && "lg:pl-64")}>
        {status.demo && (
          <div className="print-hide bg-gradient-to-r from-primary to-chart-5 px-4 py-1.5 text-center text-xs font-medium text-white">
            {lms.demoBanner}
          </div>
        )}
        {status.backend === "offline" && (
          <div className="print-hide bg-chart-4/20 px-4 py-1.5 text-center text-xs text-foreground">
            {lms.offlineBanner}
          </div>
        )}
        <header className="print-hide sticky top-0 z-20 flex h-16 items-center gap-1.5 border-b border-border bg-background/85 px-3 backdrop-blur sm:gap-2 sm:px-6">
          <button
            type="button"
            aria-label={lms.nav.menu}
            onClick={() => setMenu(true)}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          {hidden && (
            <button
              type="button"
              aria-label={lms.nav.showMenu}
              title={lms.nav.showMenu}
              onClick={() => hide(false)}
              className="press hidden size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary lg:flex"
            >
              <PanelLeftOpen className="size-5" />
            </button>
          )}
          <div className="shrink-0 lg:hidden">
            <Logo className="[&_span]:hidden sm:[&_span]:inline" />
          </div>
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="ml-auto flex h-9 items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 sm:w-64 lg:ml-0"
          >
            <Search className="size-4" />
            <span className="hidden sm:inline">{lms.nav.search}</span>
            <kbd className="ml-auto hidden rounded border border-border bg-background px-1.5 text-[10px] font-medium sm:inline">
              Ctrl K
            </kbd>
          </button>
          <div className="flex items-center gap-1 sm:gap-1.5 lg:ml-auto">
            <AssistantLauncher />
            <LanguageToggle />
            <ThemeToggle />
            {status.user && (
              <Link
                to="/notifications"
                aria-label={lms.nav.notifications}
                className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <Bell className="size-[18px]" />
                {status.unread > 0 && (
                  <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
                    {status.unread > 9 ? "9+" : status.unread}
                  </span>
                )}
              </Link>
            )}
            <UserMenu />
          </div>
        </header>
        <main
          data-path={pathname}
          className={cn(
            "mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:max-w-none print:p-0",
            status.user && "pb-24 lg:pb-8 print:pb-0",
          )}
        >
          {children}
        </main>
      </div>
      {status.user && <BottomNav />}
      <SearchDialog open={search} onOpenChange={setSearch} />
    </div>
  );
}
