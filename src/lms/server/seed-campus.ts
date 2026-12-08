// The campus part of the demo: the institution profile with its faculties, departments and
// programmes, two more teachers, Proto AI as a campus row and the students' project registry. The
// demo has no courses of its own, so the catalog holds only the platform's courses, Proto AI and
// Proto AI Engineering, until teachers create theirs. Everyone here is fictional.
import { randomCode } from "./crypto";
import { indexStatements } from "./campus-core";
import type { Db, SqlValue, Statement } from "./db";

const units: [string, string | null, "faculty" | "department" | "program", string, string][] = [
  ["fac-it", null, "faculty", "Факультет информационных технологий", "ФИТ"],
  ["dep-is", "fac-it", "department", "Кафедра информационных систем", "ИС"],
  ["prog-pi", "dep-is", "program", "6B06101 Прикладная информатика", "ПИ"],
  ["fac-hum", null, "faculty", "Факультет гуманитарных и социальных наук", "ФГСН"],
  ["dep-pp", "fac-hum", "department", "Кафедра педагогики и психологии", "ПП"],
  ["dep-law", "fac-hum", "department", "Кафедра гражданского права", "ГП"],
  ["fac-bus", null, "faculty", "Высшая школа бизнеса", "ВШБ"],
  ["dep-man", "fac-bus", "department", "Кафедра менеджмента", "МЕН"],
  ["prog-bi", "dep-man", "program", "6B04101 Бизнес-информатика", "БИ"],
];

export const campusFaculty = [
  {
    id: "u-ainur",
    name: "Айнур Сейтказы",
    title: "Доцент кафедры менеджмента",
    email: "ainur@demo.test",
    unit: "dep-man",
  },
  {
    id: "u-dauren",
    name: "Даурен Мухамеджанов",
    title: "PhD, старший преподаватель кафедры информационных систем",
    email: "dauren@demo.test",
    unit: "dep-is",
  },
];

// Proto AI as a campus row of kind "proto": its groups and the project registry hang on it, and it
// links to /course wherever it shows. The catalog shows the course from its own card instead.
const protoCourse = {
  id: "c-proto",
  code: "PROTO-101",
  title: "Проект с ИИ-агентом (Proto AI)",
  summary:
    "Курс на 36 часов: от живой профессиональной проблемы до инновационного прототипа, который строит ИИ-агент под вашим руководством. Научный, стартап-трек и трек ППС.",
  unit: "dep-pp",
  owner: "u-asel",
  credits: 3,
  language: "ru",
  level: "open",
  hue: 232,
  aiLevel: 4,
  groups: ["g-science", "g-startup", "g-faculty"],
};

const projectsSeed = [
  {
    id: "p-1",
    owner: "u-s8",
    title: "Помощник для сверки договоров",
    problem:
      "Юристы тратят до 40 минут на сверку типового договора с шаблоном и пропускают отклонения в длинных документах.",
    solution:
      "Помощник сравнивает договор с шаблоном и показывает отклонения с цитатами и оценкой риска.",
    audience: "Юристы малых компаний и юридические клиники",
    stage: "prototype",
  },
  {
    id: "p-2",
    owner: "u-s1",
    title: "Генератор разноуровневых заданий для учителя",
    problem: "Учителю сложно быстро подготовить задания трёх уровней сложности для одного урока.",
    solution:
      "Сервис по теме урока предлагает задания базового, среднего и продвинутого уровня с ключами и критериями.",
    audience: "Учителя школ",
    stage: "idea",
  },
  {
    id: "p-3",
    owner: "u-s9",
    title: "Анализ отзывов клиентов малого бизнеса",
    problem: "Владельцы кафе читают отзывы на трёх площадках и не видят повторяющихся жалоб.",
    solution: "Сервис собирает отзывы, группирует жалобы по темам и присылает еженедельную сводку.",
    audience: "Кафе и небольшие магазины",
    stage: "pilot",
  },
  {
    id: "p-4",
    owner: "u-s10",
    title: "Чат-бот приёмной комиссии",
    problem: "Приёмная комиссия получает сотни одинаковых вопросов о документах и сроках в сезон.",
    solution: "Бот отвечает по базе правил приёма и передаёт сложные вопросы сотруднику.",
    audience: "Абитуриенты и приёмные комиссии вузов",
    stage: "prototype",
  },
  {
    id: "p-5",
    owner: "u-s12",
    title: "Проверка договоров аренды",
    problem:
      "Арендаторы подписывают договоры аренды, не замечая невыгодных условий и отклонений от типового договора.",
    solution:
      "Помощник сравнивает договор аренды с типовым шаблоном и показывает отклонения с цитатами и оценкой риска.",
    audience: "Арендаторы жилья и малый бизнес",
    stage: "idea",
  },
  {
    id: "p-6",
    owner: "u-erzhan",
    title: "Автопроверка SQL-запросов студентов",
    problem: "Проверка лабораторных по SQL занимает у преподавателя несколько часов в неделю.",
    solution:
      "Система запускает запросы студентов на эталонной базе, сравнивает результат и подсвечивает ошибки.",
    audience: "Преподаватели баз данных",
    stage: "launched",
  },
];

export async function seedCampus(db: Db, now: Date, passwordHash: string, rand: () => number) {
  const statements: Statement[] = [];
  const add = (sql: string, ...params: SqlValue[]) => statements.push({ sql, params });
  const at = (date: Date) => date.toISOString();
  const days = (n: number) => new Date(now.getTime() + n * 86_400_000);
  const iso = at(now);

  add(
    "INSERT OR REPLACE INTO settings (key, value) VALUES ('institution', ?)",
    JSON.stringify({
      type: "university",
      name: "Proto University",
      shortName: "Proto U",
      admissionWeight: 0.6,
      admissionMin: 50,
      examMin: 50,
    }),
  );
  for (const [id, parent, kind, name, code] of units) {
    add(
      "INSERT INTO org_units (id, parent_id, kind, name, code, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      id,
      parent,
      kind,
      name,
      code,
      iso,
    );
  }
  for (const person of campusFaculty) {
    add(
      "INSERT INTO users (id, email, name, password_hash, role, title, track_id, hue, created_at, unit_id) VALUES (?, ?, ?, ?, 'faculty', ?, 'faculty', ?, ?, ?)",
      person.id,
      person.email,
      person.name,
      passwordHash,
      person.title,
      Math.floor(rand() * 360),
      at(days(-40)),
      person.unit,
    );
  }
  const unitOf: Record<string, string> = {
    "u-asel": "dep-pp",
    "u-erzhan": "dep-is",
    "u-marat": "dep-law",
  };
  for (let i = 1; i <= 14; i++) unitOf[`u-s${i}`] = i <= 8 ? "prog-pi" : "prog-bi";
  for (const [userId, unitId] of Object.entries(unitOf))
    add("UPDATE users SET unit_id = ? WHERE id = ?", unitId, userId);

  add(
    `INSERT INTO courses (id, code, title, summary, unit_id, owner_id, credits, term, language, level, status, kind, hue, join_code, ai_level, outcomes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'Осень 2026', ?, ?, 'published', 'proto', ?, ?, ?, '[]', ?, ?)`,
    protoCourse.id,
    protoCourse.code,
    protoCourse.title,
    protoCourse.summary,
    protoCourse.unit,
    protoCourse.owner,
    protoCourse.credits,
    protoCourse.language,
    protoCourse.level,
    protoCourse.hue,
    randomCode(6),
    protoCourse.aiLevel,
    at(days(-60)),
    iso,
  );
  add(
    "INSERT INTO course_staff (course_id, user_id, role) VALUES (?, ?, 'owner')",
    protoCourse.id,
    protoCourse.owner,
  );
  for (const groupId of protoCourse.groups)
    add("INSERT INTO course_groups (course_id, group_id) VALUES (?, ?)", protoCourse.id, groupId);

  for (const project of projectsSeed) {
    add(
      "INSERT INTO projects (id, owner_id, course_id, title, problem, solution, audience, stage, created_at, updated_at) VALUES (?, ?, 'c-proto', ?, ?, ?, ?, ?, ?, ?)",
      project.id,
      project.owner,
      project.title,
      project.problem,
      project.solution,
      project.audience,
      project.stage,
      at(days(-20)),
      at(days(-3)),
    );
    statements.push(
      ...indexStatements(
        `project:${project.id}`,
        `${project.title}\n${project.problem}\n${project.solution}\n${project.audience}`,
      ),
    );
  }

  await db.batch(statements);
}
