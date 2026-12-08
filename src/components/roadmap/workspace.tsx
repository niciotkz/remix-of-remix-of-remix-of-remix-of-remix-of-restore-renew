import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Code2,
  Download,
  FileCode2,
  FileText,
  Files,
  FlaskConical,
  Folder,
  GitBranch,
  Layers3,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  buildRoadmap,
  examplePrototype,
  exportRoadmap,
  type PrototypeInput,
  type RoadmapTask,
} from "@/lib/roadmap-plan";

type Tab = "roadmap" | "prototype" | "production";
const categories = {
  engineering: { label: "Инженерия", icon: Code2, color: "text-primary" },
  product: { label: "Продукт", icon: Layers3, color: "text-chart-2" },
  research: { label: "Исследование", icon: FlaskConical, color: "text-chart-5" },
  responsibility: { label: "Ответственность", icon: ShieldCheck, color: "text-success" },
};
const yearNames = ["Фундамент и MVP", "ИИ и доказательства", "Внедрение и продакшен"];
const layerNames = [
  "Python · математика · данные · API",
  "ML · LLM · RAG · исследования",
  "DevOps · экономика · запуск",
];

export function RoadmapWorkspace() {
  const [plan, setPlan] = useState(() => buildRoadmap(examplePrototype));
  const [draft, setDraft] = useState<PrototypeInput>({ ...examplePrototype });
  const [tab, setTab] = useState<Tab>("roadmap");
  const [year, setYear] = useState(1);
  const [semester, setSemester] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState("s1-t1");
  const [search, setSearch] = useState("");
  const [explorer, setExplorer] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const tasks = useMemo(() => plan.semesters.flatMap((s) => s.tasks), [plan]);
  const selected = tasks.find((t) => t.id === selectedId) ?? tasks[0];
  const visibleSemesters = plan.semesters
    .filter((s) => (year === 0 || s.year === year) && (semester === null || s.id === semester))
    .map((s) => ({
      ...s,
      tasks: s.tasks.filter((t) =>
        `${t.discipline} ${t.topic} ${t.artifact}`.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((s) => s.tasks.length > 0);
  function chooseYear(next: number) {
    setYear(next);
    setSemester(null);
    setTab("roadmap");
    setExplorer(false);
  }
  function toggleTask(id: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function download() {
    const markdown =
      exportRoadmap(plan) +
      "\n\n## Отмеченные результаты\n" +
      tasks
        .filter((t) => completed.has(t.id))
        .map((t) => `- [x] ${t.discipline}: ${t.artifact}`)
        .join("\n");
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "proto-ai-roadmap.md";
    a.click();
    URL.revokeObjectURL(url);
    setNotice("План скачан в Markdown");
  }
  function generate() {
    try {
      const next = buildRoadmap(draft);
      setPlan(next);
      setCompleted(new Set());
      setTab("roadmap");
      setYear(0);
      setSemester(null);
      setSelectedId("s1-t1");
      setSearch("");
      setError("");
      setNotice("Ваш план готов: 3 года, 6 семестров");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось составить план");
    }
  }
  const field = <K extends keyof PrototypeInput>(key: K, value: PrototypeInput[K]) =>
    setDraft((prev) => ({ ...prev, [key]: value }));
  return (
    <div className="roadmap-workspace min-h-screen bg-background text-foreground">
      <header className="flex min-h-12 flex-wrap items-center gap-3 border-b border-border bg-muted/50 px-3 sm:px-5">
        <Button asChild variant="ghost" size="icon" className="press shrink-0" title="На главную">
          <Link to="/" aria-label="На главную">
            <ArrowLeft />
          </Link>
        </Button>
        <Link to="/" className="shrink-0 font-display text-sm font-semibold">
          Proto <span className="text-primary">AI</span>
        </Link>
        <span className="hidden text-muted-foreground sm:block">/</span>
        <span className="hidden font-mono text-xs text-muted-foreground sm:block">
          roadmap.workspace
        </span>
        <div className="relative ml-auto w-40 sm:w-72">
          <Search aria-hidden className="absolute left-3 top-2.5 size-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setTab("roadmap");
              setYear(0);
              setSemester(null);
            }}
            placeholder="Найти дисциплину…"
            aria-label="Поиск дисциплин"
            className="h-8 rounded-sm bg-background pl-8 text-xs"
          />
        </div>
        <Button
          variant="ghost"
          size="icon"
          title="Скачать весь план"
          aria-label="Скачать весь план"
          onClick={download}
          className="press"
        >
          <Download />
        </Button>
      </header>
      <div className="flex min-h-[calc(100vh-5rem)]">
        <nav
          aria-label="Панели проекта"
          className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-sidebar-border bg-sidebar py-4 text-sidebar-foreground sm:flex"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setExplorer(!explorer)}
            aria-label="Проводник проекта"
            title="Проводник проекта"
            className="press hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <Files />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTab("prototype")}
            aria-label="Мой прототип"
            title="Мой прототип"
            className="press hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <Braces />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => chooseYear(0)}
            aria-label="Весь путь"
            title="Весь путь"
            className="press hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <GitBranch />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTab("production")}
            aria-label="Готовность к продакшену"
            title="Готовность к продакшену"
            className="press hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <ShieldCheck />
          </Button>
        </nav>
        <aside
          className={cn(
            "w-56 shrink-0 border-r border-border bg-muted/30 px-3 py-5",
            explorer
              ? "block max-lg:absolute max-lg:inset-y-12 max-lg:left-0 max-lg:z-30 max-lg:bg-background max-lg:shadow-[var(--shadow-sheet)]"
              : "hidden lg:block",
          )}
        >
          <div className="mb-5 flex items-center justify-between px-2">
            <span className="font-mono text-[10px] font-semibold uppercase text-muted-foreground">
              Проводник
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 lg:hidden"
              onClick={() => setExplorer(false)}
              aria-label="Закрыть проводник"
            >
              <X />
            </Button>
            <GitBranch className="hidden size-3.5 text-muted-foreground lg:block" />
          </div>
          <p className="mb-2 flex items-center gap-2 px-2 text-xs font-semibold">
            <ChevronDown className="size-3" />
            <Folder className="size-4 text-primary" /> MY-PRODUCT
          </p>
          <Button
            variant="ghost"
            className={cn(
              "press mb-3 h-8 w-full justify-start rounded-sm pl-7 text-xs",
              tab === "prototype" && "bg-accent",
            )}
            onClick={() => {
              setTab("prototype");
              setExplorer(false);
            }}
          >
            <FileCode2 className="text-chart-2" />
            prototype.yaml
          </Button>
          {[1, 2, 3].map((n) => (
            <div key={n} className="mb-3">
              <Button
                variant="ghost"
                className={cn(
                  "press h-8 w-full justify-start rounded-sm px-2 text-xs",
                  year === n && tab === "roadmap" && "bg-accent",
                )}
                onClick={() => chooseYear(n)}
              >
                <ChevronDown />
                <Folder className="text-primary" />
                Год {n}
                <span className="ml-auto font-mono text-[10px] text-muted-foreground">0{n}</span>
              </Button>
              {plan.semesters
                .filter((s) => s.year === n)
                .map((s) => (
                  <Button
                    key={s.id}
                    variant="ghost"
                    className={cn(
                      "press h-8 w-full justify-start rounded-sm pl-7 text-xs text-muted-foreground",
                      semester === s.id && "bg-accent text-foreground",
                    )}
                    onClick={() => {
                      setYear(n);
                      setSemester(s.id);
                      setTab("roadmap");
                      setExplorer(false);
                    }}
                  >
                    <FileText />
                    semester-{s.id}.md
                  </Button>
                ))}
            </div>
          ))}
          <Button
            variant="ghost"
            className={cn(
              "press h-8 w-full justify-start rounded-sm text-xs",
              tab === "production" && "bg-accent",
            )}
            onClick={() => {
              setTab("production");
              setExplorer(false);
            }}
          >
            <ShieldCheck className="text-success" />
            production.md
          </Button>
          <div className="mt-8 border-t border-border px-2 pt-5">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">
              Один продукт · три года
            </p>
            <p className="mt-3 break-words text-sm font-medium">{plan.prototype.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Каждая дисциплина — новый слой вашего продукта.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-success">
              <CheckCircle2 className="size-3.5" />
              После этапа I · Proto AI
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex items-center overflow-x-auto border-b border-border bg-muted/30">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setExplorer(!explorer)}
              aria-label="Открыть проводник"
              className="shrink-0 rounded-none lg:hidden"
            >
              <PanelLeftOpen />
            </Button>
            {(
              [
                { id: "roadmap", name: "roadmap.md", icon: FileText },
                { id: "prototype", name: "prototype.yaml", icon: FileCode2 },
                { id: "production", name: "production.md", icon: ShieldCheck },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => setTab(item.id)}
                className={cn(
                  "press h-11 shrink-0 gap-2 rounded-none border-r border-border px-4 font-mono text-xs",
                  tab === item.id
                    ? "border-t-2 border-t-primary bg-background"
                    : "text-muted-foreground",
                )}
                aria-pressed={tab === item.id}
              >
                <item.icon className={tab === item.id ? "text-primary" : ""} />
                {item.name}
              </Button>
            ))}
          </div>
          <div className="flex min-h-9 items-center gap-2 border-b border-border px-5 font-mono text-[10px] text-muted-foreground sm:px-8">
            <Folder className="size-3" />
            my-product
            <ChevronRight className="size-3" />
            {tab === "prototype"
              ? "prototype.yaml"
              : tab === "production"
                ? "production.md"
                : "roadmap.md"}
            <span className="ml-auto hidden sm:block">Универсальная траектория</span>
          </div>
          {tab === "prototype" ? (
            <section className="mx-auto max-w-3xl px-5 py-8 sm:px-10 sm:py-12">
              <p className="mb-4 font-mono text-xs text-chart-2">
                // начало вашего следующего этапа
              </p>
              <h1 className="font-display text-3xl font-semibold">Ваш прототип → ваш Roadmap</h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Опишите, что уже сделали на Proto AI. Универсальные дисциплины складываются в шесть
                семестров вокруг одного продукта.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  generate();
                }}
                className="mt-8 space-y-6"
              >
                <div>
                  <label htmlFor="prototype-name" className="mb-2 block text-sm font-medium">
                    Название продукта
                  </label>
                  <Input
                    id="prototype-name"
                    value={draft.name}
                    maxLength={100}
                    required
                    onChange={(e) => field("name", e.target.value)}
                    placeholder="Например, ИИ-агент учителя"
                  />
                </div>
                <div>
                  <label htmlFor="prototype-brief" className="mb-2 block text-sm font-medium">
                    Что делает прототип и что уже проверено?
                  </label>
                  <Textarea
                    id="prototype-brief"
                    value={draft.description}
                    minLength={30}
                    maxLength={4000}
                    required
                    onChange={(e) => field("description", e.target.value)}
                    className="min-h-36 leading-relaxed"
                    placeholder="Проблема, главный сценарий, роль ИИ, результаты апробации…"
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Без имён участников, телефонов и других персональных данных.
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prototype-audience" className="mb-2 block text-sm font-medium">
                      Для кого продукт
                    </label>
                    <Input
                      id="prototype-audience"
                      value={draft.audience}
                      maxLength={200}
                      required
                      onChange={(e) => field("audience", e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="prototype-sector" className="mb-2 block text-sm font-medium">
                      Предметная область
                    </label>
                    <select
                      id="prototype-sector"
                      value={draft.sector}
                      onChange={(e) => field("sector", e.target.value as PrototypeInput["sector"])}
                      className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="education">Образование</option>
                      <option value="business">Бизнес и сервисы</option>
                      <option value="health">Здоровье и медицина</option>
                      <option value="general">Другая область</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="prototype-disciplines" className="mb-2 block text-sm font-medium">
                    Дополнительные дисциплины вуза{" "}
                    <span className="font-normal text-muted-foreground">· необязательно</span>
                  </label>
                  <Textarea
                    id="prototype-disciplines"
                    value={draft.disciplines}
                    maxLength={1500}
                    onChange={(e) => field("disciplines", e.target.value)}
                    placeholder="Философия, история, профессиональный английский…"
                    className="min-h-20"
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    До 18 дисциплин через запятую. Каждая получит практический результат для
                    продукта.
                  </p>
                </div>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <Button type="submit" size="lg" className="press">
                    <Sparkles />
                    Составить Roadmap
                    <ArrowRight />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="press h-10"
                    onClick={() => {
                      setDraft({ ...examplePrototype });
                      setError("");
                    }}
                  >
                    <BookOpen />
                    Пример с главной
                  </Button>
                </div>
                <p className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                  План собирается на устройстве по готовой методике, без вызова ИИ. Это проектная
                  траектория, не официальный учебный план вуза. Описания не отправляются на сервер;
                  после обновления страницы изменения сбрасываются.
                </p>
              </form>
            </section>
          ) : tab === "production" ? (
            <section className="mx-auto max-w-4xl px-5 py-8 sm:px-10 sm:py-12">
              <p className="font-mono text-xs text-success">// release checklist</p>
              <h1 className="mt-4 font-display text-3xl font-semibold">Готовность к продакшену</h1>
              <p className="mt-3 text-sm text-muted-foreground">
                {plan.prototype.name} · Результаты, которые предстоит предъявить на защите.
              </p>
              <div className="mt-7 flex items-baseline gap-3 border-y border-border py-5">
                <span className="font-mono text-4xl text-primary">
                  {completed.size}
                  <span className="text-xl text-muted-foreground">/{tasks.length}</span>
                </span>
                <span className="text-sm text-muted-foreground">
                  артефактов отмечено в этой сессии
                </span>
              </div>
              <div className="mt-6 divide-y divide-border">
                {tasks.map((t) => (
                  <div key={t.id} className="flex items-start gap-3 py-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`${completed.has(t.id) ? "Снять отметку" : "Отметить"}: ${t.discipline}`}
                      aria-pressed={completed.has(t.id)}
                      onClick={() => toggleTask(t.id)}
                      className="press h-7 w-7 shrink-0"
                    >
                      {completed.has(t.id) ? (
                        <CheckCircle2 className="text-success" />
                      ) : (
                        <Circle className="text-muted-foreground" />
                      )}
                    </Button>
                    <div>
                      <p className="text-sm font-medium">{t.artifact}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{t.discipline}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Открыть задание"
                      aria-label={`Открыть: ${t.discipline}`}
                      onClick={() => {
                        setSelectedId(t.id);
                        const s = plan.semesters.find((s) => s.tasks.some((x) => x.id === t.id));
                        setYear(s?.year ?? 0);
                        setSemester(s?.id ?? null);
                        setTab("roadmap");
                      }}
                      className="ml-auto shrink-0"
                    >
                      <ArrowRight />
                    </Button>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Отметка — ваша самооценка. Готовность к выпуску подтверждают проверка артефактов,
                испытания и защита с преподавателем.
              </p>
            </section>
          ) : (
            <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_300px] 2xl:grid-cols-[minmax(0,1fr)_340px]">
              <main className="min-w-0 px-5 py-7 sm:px-8 sm:py-9">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <span className="size-1.5 rounded-full bg-success" />
                    PROTO AI · ЭТАП I ЗАВЕРШЁН
                  </span>
                  <span className="mx-1">/</span>
                  <span>СЛЕДУЮЩИЕ 3 ГОДА</span>
                </div>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="font-display text-4xl font-semibold sm:text-5xl">
                      Roadmap<span className="text-primary">.</span>
                    </h1>
                    <p className="mt-3 text-base text-muted-foreground">
                      Не {tasks.length} отдельных заданий.{" "}
                      <span className="font-medium text-foreground">Один настоящий продукт.</span>
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="press rounded-sm"
                    onClick={() => setTab("prototype")}
                  >
                    <Braces />
                    Мой прототип
                    <ArrowRight />
                  </Button>
                </div>
                <div className="mt-7 border-y border-border py-4">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-secondary text-primary">
                      <Braces className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold break-words">{plan.prototype.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {plan.prototype.audience}
                      </p>
                    </div>
                    <span className="ml-auto hidden shrink-0 font-mono text-[10px] text-muted-foreground sm:block">
                      prototype.yaml
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {plan.prototype.description}
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 border-b border-border pb-5">
                  {[
                    ["3", "года развития"],
                    ["6", "семестров"],
                    [String(tasks.length), "слоёв продукта"],
                  ].map(([number, label]) => (
                    <div key={label}>
                      <p className="font-mono text-2xl font-medium">{number}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-1" aria-label="Год обучения">
                  {[1, 2, 3, 0].map((n) => (
                    <Button
                      key={n}
                      variant={year === n ? "secondary" : "ghost"}
                      size="sm"
                      className="press rounded-sm"
                      aria-pressed={year === n}
                      onClick={() => chooseYear(n)}
                    >
                      {n === 0 ? "Все 3 года" : `Год ${n}`}
                    </Button>
                  ))}
                  <span className="ml-auto hidden font-mono text-[10px] text-muted-foreground sm:block">
                    {semester ? `Семестр ${semester}` : "DISCIPLINES → PRODUCT"}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {Object.entries(categories).map(([key, cat]) => (
                    <span
                      key={key}
                      className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
                    >
                      <cat.icon className={cn("size-3", cat.color)} />
                      {cat.label}
                    </span>
                  ))}
                </div>
                {visibleSemesters.length === 0 && (
                  <p className="py-14 text-sm text-muted-foreground">
                    Дисциплины не найдены. Попробуйте другой запрос.
                  </p>
                )}
                {visibleSemesters.map((s) => (
                  <section key={s.id} className="mt-8" aria-label={`Семестр ${s.id}`}>
                    <div className="mb-4 flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-sm border border-border font-mono text-xs text-primary">
                        0{s.id}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] text-muted-foreground">
                          ГОД {s.year} · СЕМЕСТР {s.id}
                        </p>
                        <h2 className="mt-1 font-display text-xl font-semibold">{s.title}</h2>
                      </div>
                    </div>
                    <div className="ml-4 border-l border-border pl-4 sm:pl-6">
                      {s.tasks.map((t) => {
                        const cat = categories[t.category];
                        const active = selectedId === t.id;
                        return (
                          <div key={t.id} className="relative mb-1">
                            <span
                              className={cn(
                                "absolute -left-[21px] top-5 size-2 rounded-full border border-background sm:-left-[29px]",
                                completed.has(t.id)
                                  ? "bg-success"
                                  : active
                                    ? "bg-primary"
                                    : "bg-border",
                              )}
                            />
                            <Button
                              variant="ghost"
                              onClick={() => setSelectedId(t.id)}
                              aria-expanded={active}
                              className={cn(
                                "press h-auto w-full justify-start gap-3 whitespace-normal rounded-sm border px-3 py-4 text-left",
                                active ? "border-border bg-secondary/60" : "border-transparent",
                              )}
                            >
                              <cat.icon className={cn("shrink-0", cat.color)} />
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-medium">{t.discipline}</span>
                                <span className="mt-1 block text-xs font-normal leading-relaxed text-muted-foreground">
                                  {t.artifact}
                                </span>
                              </span>
                              {completed.has(t.id) ? (
                                <Check className="text-success" />
                              ) : (
                                <ChevronRight className="text-muted-foreground" />
                              )}
                            </Button>
                            {active && (
                              <div className="mb-3 border-x border-b border-border px-4 py-5 xl:hidden">
                                <TaskDetail
                                  task={t}
                                  completed={completed.has(t.id)}
                                  toggle={() => toggleTask(t.id)}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                      <div className="mt-3 flex items-start gap-2 border-t border-border py-4">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                        <p className="text-xs leading-relaxed">
                          <span className="font-semibold">Итог семестра: </span>
                          {s.outcome}
                        </p>
                      </div>
                    </div>
                  </section>
                ))}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                    Универсальный план-конструктор, не официальный учебный план. Согласуйте
                    дисциплины и сроки с преподавателем.
                  </p>
                  <Button variant="outline" onClick={download} className="press">
                    <Download />
                    Скачать план
                  </Button>
                </div>
              </main>
              <aside className="hidden min-w-0 border-l border-border xl:block">
                <div className="sticky top-0">
                  <div className="border-b border-border px-5 py-6">
                    <p className="mb-4 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                      <Layers3 className="size-3.5" />
                      АРХИТЕКТУРА ВАШЕГО ПРОДУКТА
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {[3, 2, 1].map((n) => (
                        <div
                          key={n}
                          className={cn(
                            "border-l-2 px-3 py-3",
                            year === 0 || year >= n
                              ? "border-primary bg-secondary/60"
                              : "border-border bg-muted/40",
                          )}
                        >
                          <p
                            className={cn(
                              "font-mono text-[10px]",
                              year === 0 || year >= n ? "text-primary" : "text-muted-foreground",
                            )}
                          >
                            LAYER 0{n} · ГОД {n}
                          </p>
                          <p className="mt-1 text-xs font-medium">{yearNames[n - 1]}</p>
                          <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
                            {layerNames[n - 1]}
                          </p>
                        </div>
                      ))}
                      <div className="border border-border px-3 py-3">
                        <p className="font-mono text-[10px] text-success">BASE · PROTO AI</p>
                        <p className="mt-1 break-words text-xs">{plan.prototype.name}</p>
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-[10px] text-muted-foreground">
                      + этика, маркетинг и предметная область
                    </p>
                  </div>
                  {selected && (
                    <div className="px-5 py-6">
                      <p className="mb-5 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                        <FileCode2 className="size-3.5" />
                        TASK INSPECTOR
                      </p>
                      <h2 className="mb-4 text-base font-semibold">{selected.discipline}</h2>
                      <TaskDetail
                        task={selected}
                        completed={completed.has(selected.id)}
                        toggle={() => toggleTask(selected.id)}
                      />
                    </div>
                  )}
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
      <footer className="flex min-h-8 flex-wrap items-center gap-x-5 gap-y-1 border-t border-border bg-primary px-4 py-1 font-mono text-[10px] text-primary-foreground">
        <span className="flex items-center gap-1.5">
          <GitBranch className="size-3" />
          prototype → production
        </span>
        <span className="hidden sm:block">
          {completed.size}/{tasks.length} артефактов
        </span>
        <span role="status" className="ml-auto">
          {notice || "План на устройстве · без ИИ"}
        </span>
        <span className="hidden md:block">Отметки: текущая сессия</span>
      </footer>
    </div>
  );
}
function TaskDetail({
  task,
  completed,
  toggle,
}: {
  task: RoadmapTask;
  completed: boolean;
  toggle: () => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase text-primary">01 / Изучить</p>
        <p className="text-xs leading-relaxed">{task.topic}</p>
      </div>
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase text-chart-2">02 / Добавить в продукт</p>
        <p className="text-xs leading-relaxed text-muted-foreground">{task.application}</p>
      </div>
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase text-success">
          03 / Предъявить результат
        </p>
        <p className="text-xs font-medium leading-relaxed">{task.artifact}</p>
        <ul className="mt-3 space-y-2">
          {task.checks.map((c) => (
            <li
              key={c}
              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
            >
              <Check className="mt-0.5 size-3 shrink-0 text-success" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      {task.dependsOn.length > 0 && (
        <p className="border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
          Основа: артефакт предыдущего семестра
        </p>
      )}
      <Button
        variant={completed ? "secondary" : "outline"}
        className="press w-full whitespace-normal rounded-sm text-xs"
        onClick={toggle}
        aria-pressed={completed}
      >
        {completed ? <CheckCircle2 /> : <Circle />}
        {completed ? "Результат отмечен" : "Отметить результат"}
      </Button>
    </div>
  );
}
