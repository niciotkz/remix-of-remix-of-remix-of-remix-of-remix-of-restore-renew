// The assistant: a tutor bound by the assignment's AI policy for students, and routine work for
// faculty — a grading draft by the rubric, grading by voice, the syllabus, grant applications and
// oral-check questions. Each tool answers through Claude when a key is set, and from templates
// otherwise; every answer is logged.
import { z } from "zod";
import { z as z4 } from "zod/v4";

import { getContent } from "@/content";
import { locales, type Locale } from "@/lib/locale";

import { letterScale, type AiLevel, type Rubric } from "../../campus";
import { keySentences, tokenize } from "../../integrity";
import { opportunityById } from "../../opportunities";
import { AI_MODEL, aiEnabled, askJson, askText, logAi, type AiMode, type ChatTurn } from "../ai";
import { fail, none, parseJson, teacherProcedure, userProcedure, type AuthedCtx } from "../core";
import {
  courseAccess,
  getInstitution,
  lessonText,
  requireStaff,
  similarityReport,
  type CourseRow,
} from "../campus-core";
import { projectText, saveDocument, type ProjectRow } from "./library";
import { itemData, type WorkRow } from "./work";
import { titleWord } from "@/lms/strings/titles";

import { assistantText } from "../assistant-text";

const id = z.string().max(40);
const locale = z.enum(locales);

const levelText: Record<AiLevel, string> = {
  1: "Уровень 1 — без ИИ: работа выполняется без генеративного ИИ.",
  2: "Уровень 2 — ИИ для планирования: можно обсуждать идеи, план и источники, но текст и решения пишет студент.",
  3: "Уровень 3 — ИИ для доработки: можно просить замечания к своему черновику и правку языка; содержание — студента.",
  4: "Уровень 4 — ИИ как соавтор: можно генерировать части с проверкой и явной пометкой, что сделано ИИ.",
  5: "Уровень 5 — исследование с ИИ: ИИ используется свободно, использование описывается.",
};

const STOP = new Set(
  "это как что для при или его она они был была было быть если чтобы также такой такие который которые этот эта эти очень можно нужно через после перед между только уже ещё еще".split(
    " ",
  ),
);

function terms(text: string) {
  return new Set(
    tokenize(text)
      .map((token) => token.word)
      .filter((word) => word.length > 3 && !STOP.has(word)),
  );
}

type Passage = { title: string; text: string; score: number };

// The material a tutor answer rests on: the course's own lessons, best matches first.
async function coursePassages(
  ctx: AuthedCtx,
  course: CourseRow | null,
  question: string,
  lang: Locale,
) {
  const query = terms(question);
  const sources: { title: string; text: string }[] = [];
  if (course && course.kind === "native") {
    const items = await ctx.db.all<{ title: string; body: string }>(
      "SELECT title, body FROM course_items WHERE course_id = ? AND published = 1 AND kind IN ('lesson', 'assignment')",
      course.id,
    );
    sources.push(...items.map((item) => ({ title: item.title, text: item.body })));
  } else {
    for (const lesson of getContent(lang).allLessons)
      sources.push({ title: lesson.title, text: lessonText(lesson) });
  }
  const passages: Passage[] = [];
  for (const source of sources) {
    for (const paragraph of source.text.split(/\n{1,}/)) {
      const text = paragraph.trim();
      if (text.length < 40) continue;
      const words = terms(text);
      let score = 0;
      for (const word of query) if (words.has(word)) score++;
      if (score > 0) passages.push({ title: source.title, text, score });
    }
  }
  return passages.sort((a, b) => b.score - a.score).slice(0, 5);
}

// A request to do the work instead of the student, in any site language.
const asksForTheWork = (text: string) =>
  /(напиши|сделай|реши|выполни|составь|сгенерируй)\s+(за меня|мне|мою|мое|моё|работу|эссе|реферат|задание|ответ)|жазып бер|орындап бер|шешіп бер|\b(write|do|solve|complete|finish|generate)\s+(it\s+)?(for me|my|the (essay|assignment|work|answer|homework))|(yozib|bajarib|yechib|tayyorlab)\s*ber|(жазып|аткарып|чыгарып|даярдап)\s*бер/iu.test(
    text,
  );

function offlineTutor(passages: Passage[], level: AiLevel, question: string, lang: Locale) {
  const t = assistantText[lang].tutor;
  if (level <= 2 && asksForTheWork(question)) return t.refuse(level);
  if (passages.length === 0) return t.notFound;
  const body = passages
    .slice(0, 3)
    .map(
      (passage) =>
        `**${passage.title}**\n> ${passage.text.length > 600 ? `${passage.text.slice(0, 600)}…` : passage.text}`,
    )
    .join("\n\n");
  return `${t.head}\n\n${body}\n\n${t.tail}`;
}

const numberWords: Record<string, number> = {
  ноль: 0,
  один: 1,
  одна: 1,
  два: 2,
  две: 2,
  три: 3,
  четыре: 4,
  пять: 5,
  шесть: 6,
  семь: 7,
  восемь: 8,
  девять: 9,
  десять: 10,
  одиннадцать: 11,
  двенадцать: 12,
  тринадцать: 13,
  четырнадцать: 14,
  пятнадцать: 15,
  шестнадцать: 16,
  семнадцать: 17,
  восемнадцать: 18,
  девятнадцать: 19,
  двадцать: 20,
  тридцать: 30,
  сорок: 40,
  пятьдесят: 50,
  шестьдесят: 60,
  семьдесят: 70,
  восемьдесят: 80,
  девяносто: 90,
  сто: 100,
  нөл: 0,
  бір: 1,
  екі: 2,
  үш: 3,
  төрт: 4,
  бес: 5,
  алты: 6,
  жеті: 7,
  сегіз: 8,
  тоғыз: 9,
  он: 10,
  жиырма: 20,
  отыз: 30,
  қырық: 40,
  елу: 50,
  алпыс: 60,
  жетпіс: 70,
  сексен: 80,
  тоқсан: 90,
  жүз: 100,
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
  hundred: 100,
  nol: 0,
  bir: 1,
  ikki: 2,
  uch: 3,
  toʻrt: 4,
  besh: 5,
  olti: 6,
  yetti: 7,
  sakkiz: 8,
  toʻqqiz: 9,
  oʻn: 10,
  yigirma: 20,
  oʻttiz: 30,
  qirq: 40,
  ellik: 50,
  oltmish: 60,
  yetmish: 70,
  sakson: 80,
  toʻqson: 90,
  yuz: 100,
  бир: 1,
  эки: 2,
  үч: 3,
  беш: 5,
  жети: 7,
  сегиз: 8,
  тогуз: 9,
  жыйырма: 20,
  отуз: 30,
  кырк: 40,
  элүү: 50,
  алтымыш: 60,
  жетимиш: 70,
  токсон: 90,
};

// Uzbek is typed with any of several apostrophes; the number words above use ʻ.
const uzApostrophes = /[ʼ‘’`']/g;

// "восемьдесят пять из ста, хорошая структура" → 85 and the rest as feedback.
export function parseSpokenGrade(transcript: string) {
  const text = transcript.trim();
  const digits = text.match(
    /(\d+(?:[.,]\d+)?)\s*(?:(?:из|\/|ішінен|ичинен|out of)\s*\d+)?\s*(?:баллов|балла|балл|ұпай|points|point|pts|ball)?/i,
  );
  if (digits?.[1]) {
    const score = Number(digits[1].replace(",", "."));
    const feedback = text
      .replace(digits[0], "")
      .replace(/^[\s,.:;—-]+/, "")
      .trim();
    return { score, feedback };
  }
  const words = text
    .toLowerCase()
    .replace(uzApostrophes, "ʻ")
    .split(/[\s,.;:—-]+/);
  let score: number | null = null;
  let used = 0;
  for (let i = 0; i < words.length; i++) {
    const value = numberWords[words[i] ?? ""];
    if (value === undefined) {
      if (score !== null) break;
      continue;
    }
    // "one hundred" multiplies; elsewhere number words add up.
    score = value === 100 && score !== null && score < 10 ? score * 100 : (score ?? 0) + value;
    used = i + 1;
  }
  if (score === null) return { score: null, feedback: text };
  // Skip "из двадцати пяти" and "баллов" after the score, so the rest is the feedback alone.
  const tokens = text.split(/\s+/);
  const bare = (index: number) =>
    (tokens[index] ?? "")
      .toLowerCase()
      .replace(uzApostrophes, "ʻ")
      .replace(/[,.;:!?—]/g, "");
  let index = used;
  if (bare(index) === "out" && bare(index + 1) === "of") index++;
  if (
    bare(index) === "из" ||
    bare(index) === "ішінен" ||
    bare(index) === "ичинен" ||
    bare(index) === "of"
  ) {
    index++;
    while (
      index < tokens.length &&
      (numberWords[bare(index)] !== undefined || ofNumbers.has(bare(index)))
    )
      index++;
  }
  if (/^(баллов|балла|балл|ұпай|points|point|ball)$/.test(bare(index))) index++;
  return {
    score,
    feedback: tokens
      .slice(index)
      .join(" ")
      .replace(/^[\s,.:;—-]+/, "")
      .trim(),
  };
}

// Number words after "из" come in the genitive: "из двадцати пяти".
const ofNumbers = new Set(
  "одного двух трёх трех четырёх четырех пяти шести семи восьми девяти десяти одиннадцати двенадцати пятнадцати двадцати тридцати сорока пятидесяти шестидесяти семидесяти восьмидесяти девяноста ста".split(
    " ",
  ),
);

const gradeSchema = z4.object({
  criteria: z4.array(
    z4.object({
      criterion: z4.string(),
      score: z4.number(),
      max: z4.number(),
      evidence: z4.string(),
      comment: z4.string(),
    }),
  ),
  feedback: z4.string(),
  confidence: z4.enum(["low", "medium", "high"]),
  concerns: z4.array(z4.string()),
});

export type GradeDraft = z4.infer<typeof gradeSchema> & { mode: AiMode; at: string };

function rubricOf(
  rubric: Rubric,
  points: number,
  criterion = assistantText.ru.grade.criterion,
): Rubric {
  return rubric.length ? rubric : [{ criterion, points }];
}

// The sentence of the work that shares the most words with a criterion: the evidence to quote.
function bestSentence(body: string, wanted: Set<string>) {
  let best: { sentence: string; score: number } | null = null;
  for (const sentence of body.split(/(?<=[.!?…])\s+|\n+/)) {
    const words = terms(sentence);
    let score = 0;
    for (const word of wanted) if (words.has(word)) score++;
    if (score > 0 && (!best || score > best.score)) best = { sentence: sentence.trim(), score };
  }
  return best?.sentence ?? null;
}

function offlineGrade(
  rubric: Rubric,
  body: string,
  deliverable: string,
  lang: Locale = "ru",
): z4.infer<typeof gradeSchema> {
  const t = assistantText[lang].grade;
  const words = tokenize(body).length;
  const vocabulary = terms(body);
  const criteria = rubric.map((row) => {
    const wanted = terms(`${row.criterion} ${row.hint ?? ""} ${deliverable}`);
    let hit = 0;
    for (const word of wanted) if (vocabulary.has(word)) hit++;
    const coverage = wanted.size ? hit / wanted.size : 0.5;
    const volume = Math.min(1, words / 250);
    const share = Math.min(1, 0.35 + coverage * 0.45 + volume * 0.2);
    return {
      criterion: row.criterion,
      score: Math.round(row.points * share),
      max: row.points,
      evidence: bestSentence(body, wanted) ?? keySentences(body, 1)[0] ?? "",
      comment: coverage < 0.4 ? t.weak : t.covered,
    };
  });
  return {
    criteria,
    feedback: words < 120 ? t.short : t.fine,
    confidence: "low",
    concerns: [t.concern],
  };
}

function syllabusDraft(
  lang: Locale,
  course: CourseRow,
  data: {
    teacher: { name: string; title: string; email: string };
    unit: string | null;
    outcomes: string[];
    modules: {
      title: string;
      summary: string;
      weekFrom: number | null;
      weekTo: number | null;
      items: { kind: string; title: string; points: number | null; period: string | null }[];
    }[];
    columns: { title: string; period: string; weight: number; max: number }[];
    admissionWeight: number;
    admissionMin: number;
    institution: string;
  },
) {
  const t = assistantText[lang].syllabus;
  const lines: string[] = [];
  lines.push(`# ${t.title}: ${course.code} ${course.title}`, "", `_${data.institution}_`, "");
  lines.push(`## ${t.info}`, "");
  lines.push(`| ${t.code} | ${course.code} |`, "|---|---|");
  lines.push(`| ${t.credits} | ${course.credits} |`);
  lines.push(`| ${t.unit} | ${data.unit ?? "—"} |`);
  lines.push(`| ${t.term} | ${course.term || "—"} |`);
  lines.push(`| ${t.language} | ${course.language} |`, "");
  lines.push(
    `## ${t.teacher}`,
    "",
    `${data.teacher.name}, ${data.teacher.title}. ${data.teacher.email}`,
    "",
  );
  lines.push(`## ${t.goal}`, "", course.summary || t.fill, "");
  lines.push(`## ${t.outcomes}`, "");
  if (data.outcomes.length)
    data.outcomes.forEach((outcome, index) => lines.push(`${index + 1}. ${outcome}`));
  else lines.push(t.outcomesHint);
  lines.push("", `## ${t.prereq}`, "", t.prereqHint, "");
  lines.push(`## ${t.plan}`, "", `| ${t.week} | ${t.topic} | ${t.tasks} |`, "|---|---|---|");
  for (const module of data.modules) {
    const weeks = module.weekFrom
      ? module.weekTo && module.weekTo !== module.weekFrom
        ? `${module.weekFrom}–${module.weekTo}`
        : `${module.weekFrom}`
      : "—";
    const tasks = module.items
      .filter((item) => item.kind === "assignment")
      .map((item) => `${item.title} (${item.points ?? 0})`)
      .join("; ");
    lines.push(
      `| ${weeks} | **${module.title}**. ${module.items
        .filter((item) => item.kind === "lesson")
        .map((item) => item.title)
        .join("; ")} | ${tasks || "—"} |`,
    );
  }
  lines.push("", `## ${t.assessment}`, "");
  lines.push(
    t.assessmentText(
      data.admissionWeight,
      Math.round((1 - data.admissionWeight) * 100) / 100,
      data.admissionMin,
    ),
    "",
  );
  lines.push(`| ${t.element} | ${t.period} | ${t.weight} | ${t.points} |`, "|---|---|---|---|");
  for (const column of data.columns)
    lines.push(
      `| ${column.title} | ${column.period.toUpperCase()} | ${column.weight} | ${column.max} |`,
    );
  lines.push("", `## ${t.scale}`, "", `| % | ${t.letter} | GPA |`, "|---|---|---|");
  letterScale.forEach((step, index) => {
    const upper = index === 0 ? 100 : (letterScale[index - 1]?.min ?? 101) - 1;
    lines.push(`| ${step.min}–${upper} | ${step.letter} | ${step.gpa} |`);
  });
  const levels = assistantText[lang].levels;
  lines.push("", `## ${t.policy}`, "", levels[course.ai_level as AiLevel] ?? levels[2], "");
  lines.push(t.policyText, "");
  lines.push(`## ${t.literature}`, "", t.literatureHint);
  return lines.join("\n");
}

// Which sections a fact belongs in, by words in the section title (every site language).
const factHomes: Record<string, RegExp> = {
  problem:
    /проблем|мәселе|актуальн|өзектіл|введени|кіріспе|problem|relevance|introduction|muammo|dolzarb|kirish|көйгөй|актуалдуу|киришүү/i,
  solution:
    /решени|шешім|новизн|жаңалығ|отлича|айырмашы|метод|әдіс|solution|novelty|differ|method|yechim|yangilig|farq|metod|чечим|жаңылыг|айырмач|ыкма/i,
  results:
    /результат|нәтиже|трекшн|сделано|істеліп|result|traction|done|natija|trekshn|qilingan|натыйжа|жасалып/i,
  team: /команд|team|jamoa/i,
  field: /обзор|шолу|ключев|түйін|review|keyword|sharh|kalit|сереп|негизги/i,
  journal: /литератур|әдебиет|reference|adabiyot|адабият/i,
};

function documentDraft(
  lang: Locale,
  sections: readonly string[],
  facts: readonly { key: string; label: string; value: string }[],
  title: string,
) {
  const t = assistantText[lang].document;
  const lines = [`# ${title}`, ""];
  const placed = new Set<string>();
  for (const section of sections) {
    lines.push(`## ${section}`, "");
    const here = facts.filter((fact) => fact.value.trim() && factHomes[fact.key]?.test(section));
    for (const fact of here) placed.add(fact.key);
    lines.push(
      here.length ? here.map((fact) => `- **${fact.label}:** ${fact.value}`).join("\n") : t.fill,
      "",
    );
  }
  // Facts that found no section of their own go into the first one.
  const rest = facts.filter(
    (fact) => fact.value.trim() && !placed.has(fact.key) && fact.key !== "title",
  );
  if (rest.length && lines.length > 3)
    lines.splice(4, 0, ...rest.map((fact) => `- **${fact.label}:** ${fact.value}`), "");
  lines.push(t.offline);
  return lines.join("\n");
}

async function workForStaff(ctx: AuthedCtx, workId: string) {
  const work = await ctx.db.first<WorkRow>("SELECT * FROM works WHERE id = ?", workId);
  if (!work) fail("not_found");
  const found = work as WorkRow;
  const access = await courseAccess(ctx, found.course_id);
  if (!access.staff) fail("forbidden");
  const item = await ctx.db.first<{ title: string; body: string; data: string }>(
    "SELECT title, body, data FROM course_items WHERE id = ?",
    found.item_id,
  );
  return {
    work: found,
    course: access.course,
    item: { title: item?.title ?? "", body: item?.body ?? "", data: itemData(item?.data) },
  };
}

const turnSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().trim().min(1).max(6000),
});

export const assistantApi = {
  status: userProcedure(none, async () => ({ ai: aiEnabled(), model: AI_MODEL })),

  myLog: userProcedure(none, async (ctx) =>
    ctx.db.all<{
      id: string;
      tool: string;
      input: string;
      output: string;
      mode: AiMode;
      at: string;
      course_id: string | null;
      item_id: string | null;
    }>(
      "SELECT id, tool, input, output, mode, at, course_id, item_id FROM ai_logs WHERE user_id = ? ORDER BY at DESC LIMIT 100",
      ctx.user.id,
    ),
  ),

  chat: userProcedure(
    z.object({
      courseId: id.nullable(),
      itemId: id.nullable(),
      turns: z.array(turnSchema).min(1).max(16),
      locale,
    }),
    async (ctx, input) => {
      const last = input.turns[input.turns.length - 1];
      if (!last || last.role !== "user") fail("invalid");
      let course: CourseRow | null = null;
      let level: AiLevel = 5;
      let itemTitle = "";
      if (input.courseId) {
        const access = await courseAccess(ctx, input.courseId);
        if (!access.staff && !access.student) fail("not_member");
        course = access.course;
        level = (course.ai_level as AiLevel) ?? 2;
      }
      if (input.itemId) {
        const item = await ctx.db.first<{ title: string; data: string; kind: string }>(
          "SELECT title, data, kind FROM course_items WHERE id = ?",
          input.itemId,
        );
        if (item?.kind === "assignment") level = itemData(item.data).aiLevel;
        itemTitle = item?.title ?? "";
      }
      const question = last?.text ?? "";
      const passages = await coursePassages(ctx, course, question, input.locale);
      const institution = await getInstitution(ctx.db);
      const system = [
        `Ты — ассистент-тьютор платформы «${institution.name}».`,
        course
          ? `Курс: ${course.code} «${course.title}».`
          : "Курс: Proto AI — «Проект с ИИ-агентом».",
        itemTitle ? `Студент сейчас работает над заданием «${itemTitle}».` : "",
        `Политика ИИ: ${levelText[level]}`,
        "Правила:",
        "- Отвечай на языке последнего сообщения студента (русский, казахский, английский, узбекский или кыргызский), коротко и по делу, в Markdown.",
        "- Опирайся на фрагменты материалов курса ниже и называй, на какой материал опираешься. Если в материалах нет ответа, скажи об этом.",
        level <= 2
          ? "- Не пиши текст работы, решения и ответы на задание за студента. Объясняй понятия, задавай наводящие вопросы, помогай с планом."
          : level === 3
            ? "- Можно давать замечания к черновику студента и правку языка, но не писать содержание работы за него."
            : "- Можно помогать с частями работы; напомни, что такое использование нужно описать в заявлении об ИИ.",
        "- Все обращения к ассистенту записываются в журнал ИИ, который видит преподаватель вместе с работой.",
        "",
        "Фрагменты материалов курса:",
        ...passages.map((passage) => `### ${passage.title}\n${passage.text}`),
      ]
        .filter(Boolean)
        .join("\n");
      const answer = await askText({ system, turns: input.turns as ChatTurn[], effort: "low" });
      const mode: AiMode = answer ? "ai" : "offline";
      const reply = answer ?? offlineTutor(passages, level, question, input.locale);
      await logAi(ctx, {
        userId: ctx.user.id,
        tool: "chat",
        input: question,
        output: reply,
        mode,
        courseId: input.courseId,
        itemId: input.itemId,
      });
      return { reply, mode, level, sources: passages.slice(0, 3).map((passage) => passage.title) };
    },
  ),

  gradeDraft: teacherProcedure(
    z.object({ workId: id, locale: locale.optional() }),
    async (ctx, input) => {
      const lang = input.locale ?? "ru";
      const { work, item } = await workForStaff(ctx, input.workId);
      const rubric = rubricOf(
        item.data.rubric,
        item.data.points,
        assistantText[lang].grade.criterion,
      );
      const system =
        "Ты помогаешь преподавателю вуза проверить студенческую работу по рубрике. Ты не выставляешь итоговую оценку: ты предлагаешь балл по каждому критерию с короткой дословной цитатой из работы как доказательством и черновик отзыва студенту на языке работы. Будь строгим и справедливым, не завышай баллы за объём. Если работа не по теме или критерий не выполнен, ставь низкий балл и объясни. В concerns перечисли, что преподавателю стоит проверить лично (например, фактические утверждения или подозрения на чужой текст).";
      const prompt = [
        `Задание: ${item.title}`,
        item.body ? `Описание задания:\n${item.body}` : "",
        item.data.deliverable ? `Что сдать: ${item.data.deliverable}` : "",
        `Рубрика (критерий — максимум баллов):\n${rubric.map((row) => `- ${row.criterion} — ${row.points}${row.hint ? ` (${row.hint})` : ""}`).join("\n")}`,
        `Работа студента:\n"""\n${work.body}\n"""`,
      ]
        .filter(Boolean)
        .join("\n\n");
      const result = await askJson({ system, prompt, schema: gradeSchema, effort: "high" });
      const mode: AiMode = result ? "ai" : "offline";
      const base = result ?? offlineGrade(rubric, work.body, item.data.deliverable, lang);
      // The model's numbers are kept inside the rubric's bounds whatever it returned.
      const draft: GradeDraft = {
        ...base,
        criteria: rubric.map((row, index) => {
          const proposed = base.criteria[index];
          return {
            criterion: row.criterion,
            max: row.points,
            score: Math.max(0, Math.min(row.points, Math.round(proposed?.score ?? 0))),
            evidence: proposed?.evidence ?? "",
            comment: proposed?.comment ?? "",
          };
        }),
        mode,
        at: ctx.iso,
      };
      await ctx.db.run(
        "UPDATE works SET ai_draft = ? WHERE id = ?",
        JSON.stringify(draft),
        work.id,
      );
      await logAi(ctx, {
        userId: ctx.user.id,
        tool: "grade",
        input: work.id,
        output: draft.feedback,
        mode,
        courseId: work.course_id,
        itemId: work.item_id,
      });
      return draft;
    },
  ),

  voiceGrade: teacherProcedure(
    z.object({ workId: id, transcript: z.string().trim().min(1).max(4000) }),
    async (ctx, input) => {
      const { work, item } = await workForStaff(ctx, input.workId);
      const rubric = rubricOf(item.data.rubric, item.data.points);
      const result = await askJson({
        system:
          "Преподаватель надиктовал оценку работы голосом. Извлеки итоговый балл (число или null, если его нет), баллы по критериям рубрики в том же порядке (null, если о критерии не сказано) и отзыв студенту: очищенный от слов-паразитов, вежливый, на языке диктовки. Не добавляй ничего от себя.",
        prompt: `Максимум: ${item.data.points}. Рубрика: ${rubric.map((row) => `${row.criterion} (${row.points})`).join("; ")}.\n\nДиктовка: «${input.transcript}»`,
        schema: z4.object({
          score: z4.number().nullable(),
          criteria: z4.array(z4.number().nullable()),
          feedback: z4.string(),
        }),
        effort: "low",
      });
      const mode: AiMode = result ? "ai" : "offline";
      const parsed = result ?? {
        ...parseSpokenGrade(input.transcript),
        criteria: [] as (number | null)[],
      };
      const score =
        parsed.score === null ? null : Math.max(0, Math.min(item.data.points, parsed.score));
      await logAi(ctx, {
        userId: ctx.user.id,
        tool: "voice_grade",
        input: input.transcript,
        output: parsed.feedback,
        mode,
        courseId: work.course_id,
        itemId: work.item_id,
      });
      return {
        score,
        criteria: parsed.criteria.slice(0, rubric.length),
        feedback: parsed.feedback,
        mode,
      };
    },
  ),

  viva: teacherProcedure(z.object({ workId: id, locale }), async (ctx, input) => {
    const { work, item } = await workForStaff(ctx, input.workId);
    const result = await askJson({
      system:
        "Составь вопросы для короткой устной защиты (5–7 минут), которые проверяют, что студент понимает собственную работу: попроси объяснить ключевые решения своими словами, обосновать цифры и выводы, рассказать, что он сделал бы иначе. Вопросы опираются на конкретные места работы. Пиши на языке работы.",
      prompt: `Задание: ${item.title}\n\nРабота:\n"""\n${work.body}\n"""\n\nДай 4 вопроса.`,
      schema: z4.object({
        questions: z4.array(z4.object({ question: z4.string(), focus: z4.string() })),
      }),
      effort: "medium",
    });
    const mode: AiMode = result ? "ai" : "offline";
    const t = assistantText[input.locale].viva;
    const questions =
      result?.questions ??
      keySentences(work.body, 3)
        .map((sentence) => ({ question: t.explain(sentence), focus: t.understanding }))
        .concat({ question: t.redo, focus: t.reflection });
    await logAi(ctx, {
      userId: ctx.user.id,
      tool: "viva",
      input: work.id,
      output: questions.map((q) => q.question).join("\n"),
      mode,
      courseId: work.course_id,
      itemId: work.item_id,
    });
    return { questions, mode };
  }),

  syllabus: teacherProcedure(z.object({ courseId: id, locale }), async (ctx, input) => {
    const course = await requireStaff(ctx, input.courseId);
    const institution = await getInstitution(ctx.db);
    const teacher = await ctx.db.first<{ name: string; title: string; email: string }>(
      "SELECT name, title, email FROM users WHERE id = ?",
      course.owner_id,
    );
    const unit = course.unit_id
      ? await ctx.db.first<{ name: string }>(
          "SELECT name FROM org_units WHERE id = ?",
          course.unit_id,
        )
      : null;
    const modules = await ctx.db.all<{
      id: string;
      title: string;
      summary: string;
      week_from: number | null;
      week_to: number | null;
    }>(
      "SELECT id, title, summary, week_from, week_to FROM course_modules WHERE course_id = ? ORDER BY position",
      course.id,
    );
    const items = await ctx.db.all<{
      module_id: string;
      kind: string;
      title: string;
      data: string;
    }>(
      "SELECT module_id, kind, title, data FROM course_items WHERE course_id = ? ORDER BY position",
      course.id,
    );
    const columns = await ctx.db.all<{
      title: string;
      period: string;
      weight: number;
      max: number;
    }>(
      "SELECT title, period, weight, max FROM grade_columns WHERE course_id = ? ORDER BY period, position",
      course.id,
    );
    const draft = syllabusDraft(input.locale, course, {
      teacher: teacher ?? { name: "", title: "", email: "" },
      unit: unit?.name ?? null,
      outcomes: parseJson<string[]>(course.outcomes, []),
      modules: modules.map((module) => ({
        title: module.title,
        summary: module.summary,
        weekFrom: module.week_from,
        weekTo: module.week_to,
        items: items
          .filter((item) => item.module_id === module.id)
          .map((item) => {
            const data = item.kind === "assignment" ? itemData(item.data) : null;
            return {
              kind: item.kind,
              title: item.title,
              points: data?.points ?? null,
              period: data?.period ?? null,
            };
          }),
      })),
      columns,
      admissionWeight: institution.admissionWeight,
      admissionMin: institution.admissionMin,
      institution: institution.name,
    });
    const answer = await askText({
      system:
        "Ты методист казахстанского вуза. Превращаешь черновик силлабуса в полный документ по кредитной технологии обучения: сохраняешь все разделы, таблицы, веса и шкалу оценивания без изменений, раскрываешь цель, формулируешь 4–6 результатов обучения глаголами таксономии Блума, дописываешь краткое содержание тем по неделям, политику дисциплины и предлагаешь основную и дополнительную литературу с пометкой «проверьте наличие в библиотеке». Ничего не выдумывай о преподавателе и кафедре. Пиши на языке черновика, в Markdown.",
      turns: [{ role: "user", text: `Черновик силлабуса:\n\n${draft}` }],
      effort: "medium",
    });
    const mode: AiMode = answer ? "ai" : "offline";
    const body = answer ?? draft;
    const docId = await saveDocument(ctx, {
      ownerId: ctx.user.id,
      kind: "syllabus",
      title: `${titleWord(input.locale, "syllabus")}: ${course.code} ${course.title}`,
      body,
      courseId: course.id,
      meta: { mode },
    });
    await logAi(ctx, {
      userId: ctx.user.id,
      tool: "syllabus",
      input: course.id,
      output: body.slice(0, 2000),
      mode,
      courseId: course.id,
    });
    return { id: docId, mode };
  }),

  // A grant, accelerator or competition application from the project's facts, saved as a document.
  application: userProcedure(
    z.object({
      opportunityId: id,
      locale,
      fields: z.object({
        title: z.string().trim().min(3).max(200),
        problem: z.string().trim().max(4000),
        solution: z.string().trim().max(4000),
        results: z.string().trim().max(4000),
        team: z.string().trim().max(2000),
      }),
    }),
    async (ctx, input) => {
      const opportunity = opportunityById(input.opportunityId);
      if (!opportunity) fail("not_found");
      const program = opportunity!;
      const sections = program.sections[input.locale];
      const labels = assistantText[input.locale].application;
      const facts = (Object.keys(labels) as (keyof typeof labels)[]).map((key) => ({
        key,
        label: labels[key],
        value: input.fields[key],
      }));
      const title = `${program.title[input.locale]}: ${input.fields.title}`;
      const answer = await askText({
        system: `Ты помогаешь подготовить заявку на программу «${program.title.ru}» (${program.org}). Пиши честно и конкретно, только на основе фактов пользователя: ничего не выдумывай — где данных не хватает, вставь пометку [уточнить: …]. Структура заявки задана разделами. Пиши на ${assistantText[input.locale].answerIn} языке, в Markdown. В конце добавь чек-лист из 5–7 пунктов, что проверить перед подачей, и напомни сверить требования и сроки на официальном сайте ${program.url}.`,
        turns: [
          {
            role: "user",
            text: `Разделы: ${sections.join("; ")}\n\nФакты о проекте:\n${facts
              .map((fact) => `- ${fact.label}: ${fact.value || "—"}`)
              .join("\n")}`,
          },
        ],
        effort: "medium",
      });
      const mode: AiMode = answer ? "ai" : "offline";
      const body = answer ?? documentDraft(input.locale, sections, facts, title);
      const docId = await saveDocument(ctx, {
        ownerId: ctx.user.id,
        kind: program.kind === "grant" ? "grant" : "application",
        title,
        body,
        meta: { mode, opportunityId: program.id, url: program.url },
      });
      await logAi(ctx, {
        userId: ctx.user.id,
        tool: "application",
        input: `${program.id}: ${input.fields.title}`,
        output: body.slice(0, 2000),
        mode,
      });
      return { id: docId, mode };
    },
  ),

  // The skeleton of a research article (IMRaD) from what the student has found.
  article: userProcedure(
    z.object({
      locale,
      topic: z.string().trim().min(3).max(300),
      field: z.string().trim().max(200),
      findings: z.string().trim().max(6000),
      journal: z.string().trim().max(200),
      style: z.enum(["gost", "apa"]),
    }),
    async (ctx, input) => {
      const t = assistantText[input.locale].article;
      const sections = t.sections;
      const answer = await askText({
        system: `Ты научный редактор. Помогаешь студенту собрать структуру статьи по схеме IMRaD из его собственных результатов: даёшь план каждого раздела с тезисами из его данных, черновик аннотации до 200 слов, 5–7 ключевых слов и требования к списку литературы по стилю ${input.style === "gost" ? "ГОСТ 7.1" : "APA 7"}. Ты не пишешь статью целиком и не придумываешь результаты, источники и цифры: где нужно, ставишь [уточнить: …]. Отдельно перечисли, как выбрать журнал (рекомендованные КОКСНВО, Scopus/Web of Science) и проверить его на хищничество. Пиши на ${assistantText[input.locale].answerIn} языке, в Markdown.`,
        turns: [
          {
            role: "user",
            text: `Тема: ${input.topic}\nОбласть: ${input.field || "—"}\nЖурнал: ${input.journal || "не выбран"}\n\nМои результаты и заметки:\n${input.findings || "—"}`,
          },
        ],
        effort: "medium",
      });
      const mode: AiMode = answer ? "ai" : "offline";
      const body =
        answer ??
        documentDraft(
          input.locale,
          sections,
          [
            { key: "problem", label: t.topic, value: input.topic },
            { key: "field", label: t.field, value: input.field },
            { key: "results", label: t.results, value: input.findings },
            { key: "journal", label: "Журнал", value: input.journal },
          ],
          `${t.doc}: ${input.topic}`,
        );
      const docId = await saveDocument(ctx, {
        ownerId: ctx.user.id,
        kind: "article",
        title: `${t.doc}: ${input.topic}`,
        body,
        meta: { mode, style: input.style },
      });
      await logAi(ctx, {
        userId: ctx.user.id,
        tool: "article",
        input: input.topic,
        output: body.slice(0, 2000),
        mode,
      });
      return { id: docId, mode };
    },
  ),

  // How new a project idea is against everything already in the registry, plus a critique.
  novelty: userProcedure(z.object({ projectId: id, locale }), async (ctx, input) => {
    const project = await ctx.db.first<ProjectRow>(
      "SELECT * FROM projects WHERE id = ?",
      input.projectId,
    );
    if (!project || project.owner_id !== ctx.user.id) fail("not_found");
    const found = project as ProjectRow;
    const text = projectText(found);
    const report = await similarityReport(
      ctx.db,
      text,
      (source) => source === `project:${found.id}`,
      ["project", "work", "submission"],
    );
    const closest = report.matches[0]?.share ?? 0;
    const result = await askJson({
      system:
        "Ты эксперт по инновациям и экспертизе проектов. Оцени новизну идеи студента от 0 до 100: насколько она отличается от уже известных решений и от похожих проектов из реестра платформы (список ниже с долей совпадения текста). Будь честным: распространённая идея без отличий — низкий балл. Дай вердикт в 2–3 предложениях, перечисли пересечения и 3–5 конкретных способов усилить новизну. Пиши на языке проекта.",
      prompt: `Проект:\n${text}\n\nПохожие проекты платформы:\n${report.matches.map((match) => `- ${match.title} (${match.owner ?? ""}): совпадение ${Math.round(match.share * 100)}%`).join("\n") || "нет"}`,
      schema: z4.object({
        score: z4.number(),
        verdict: z4.string(),
        overlaps: z4.array(z4.string()),
        suggestions: z4.array(z4.string()),
      }),
      effort: "medium",
    });
    const mode: AiMode = result ? "ai" : "offline";
    const t = assistantText[input.locale].novelty;
    const verdict = result ?? {
      score: Math.round((1 - Math.min(1, closest * 2)) * 100),
      verdict: closest >= 0.25 ? t.close : closest >= 0.05 ? t.partial : t.none,
      overlaps: report.matches.map((match) => match.title),
      suggestions: t.suggestions,
    };
    const score = Math.max(0, Math.min(100, Math.round(verdict.score)));
    const stored = { ...verdict, score, mode, matches: report.matches, at: ctx.iso };
    await ctx.db.run(
      "UPDATE projects SET novelty = ?, novelty_report = ? WHERE id = ?",
      score,
      JSON.stringify(stored),
      found.id,
    );
    await logAi(ctx, {
      userId: ctx.user.id,
      tool: "novelty",
      input: found.title,
      output: verdict.verdict,
      mode,
      courseId: found.course_id,
    });
    return stored;
  }),
};
