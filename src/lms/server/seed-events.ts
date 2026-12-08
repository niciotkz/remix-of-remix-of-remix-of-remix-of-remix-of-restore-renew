import type { EventAudience, EventFormat, EventKind, EventStatus } from "../types";
import { fromLocalParts, toLocalParts } from "../format";
import type { Db, SqlValue, Statement } from "./db";

// The demo world's events: fictional, like everyone in it. Upcoming ones of every kind, one past
// lecture, one cancelled workshop and a student's suggestion waiting for review.

type Plan = {
  id: string;
  kind: EventKind;
  title: string;
  summary: string;
  body: string;
  start: [days: number, time: string];
  end?: [days: number, time: string];
  applyBy?: number;
  format: EventFormat;
  place: string;
  organizer: string;
  audience: EventAudience[];
  status: EventStatus;
  author: string;
  going: string[];
};

const plans: Plan[] = [
  {
    id: "ev-hackathon",
    kind: "hackathon",
    title: "Хакатон «ИИ в образовании»",
    summary: "48 часов, команды по 3–5 человек: прототип ИИ-агента для школы или вуза.",
    body: "Команды студентов и преподавателей за два дня собирают прототип ИИ-агента для реальной задачи учителя или студента.\n\n**Программа**\n\n- Пятница, 10:00 — открытие и постановка задач\n- Суббота — работа команд, консультации наставников\n- Воскресенье, 15:00 — защита прототипов\n\nПризы: гранты на пилот в школах-партнёрах и места в бизнес-инкубаторе.",
    start: [12, "10:00"],
    end: [14, "18:00"],
    applyBy: 7,
    format: "offline",
    place: "Алматы, кампус Proto U, корпус B",
    organizer: "Кафедра информатики Proto U",
    audience: ["student", "faculty"],
    status: "published",
    author: "u-asel",
    going: ["u-s1", "u-s2", "u-s4", "u-s9", "u-asel"],
  },
  {
    id: "ev-seminar",
    kind: "seminar",
    title: "Семинар: как проверять работы, написанные с ИИ",
    summary: "Шкала использования ИИ, разговор со студентом и что делать с похожестью.",
    body: "Разбираем три настоящих случая из курсов Proto U и договариваемся о единых правилах проверки.\n\n- Шкала использования ИИ: что разрешать в каком задании\n- Журнал письма и отчёт о похожести: сигнал для разговора, а не приговор\n- Как построить разговор со студентом",
    start: [4, "15:00"],
    end: [4, "17:00"],
    format: "offline",
    place: "Аудитория 214",
    organizer: "Центр академической честности",
    audience: ["faculty"],
    status: "published",
    author: "u-erzhan",
    going: ["u-erzhan", "u-marat"],
  },
  {
    id: "ev-workshop",
    kind: "workshop",
    title: "Мастер-класс: первый прототип с ИИ-агентом за вечер",
    summary: "От идеи до опубликованной страницы за два часа, без опыта программирования.",
    body: "Возьмите ноутбук и идею. Вместе поставим задачу агенту, проверим результат и опубликуем прототип.",
    start: [9, "18:30"],
    end: [9, "20:30"],
    format: "online",
    place: "Zoom, ссылка придёт после регистрации",
    organizer: "Студенческий ИТ-клуб",
    audience: ["student"],
    status: "published",
    author: "u-marat",
    going: ["u-s3", "u-s5", "u-s6", "u-s10", "u-s11"],
  },
  {
    id: "ev-conference",
    kind: "conference",
    title: "Конференция «Цифровая педагогика 2026»",
    summary: "Доклады преподавателей о курсах с ИИ, секция для методистов и сотрудников.",
    body: "Приём тезисов до срока подачи заявки. Лучшие доклады войдут в сборник материалов конференции.\n\n**Секции**\n\n1. ИИ в преподавании\n2. Оценивание и академическая честность\n3. Цифровые сервисы университета",
    start: [25, "09:30"],
    end: [26, "17:00"],
    applyBy: 15,
    format: "hybrid",
    place: "Астана, конгресс-зал и онлайн",
    organizer: "Методический совет Proto U",
    audience: ["faculty", "staff"],
    status: "published",
    author: "u-admin",
    going: ["u-asel", "u-admin"],
  },
  {
    id: "ev-cup",
    kind: "competition",
    title: "Конкурс студенческих стартапов Proto Startup Cup",
    summary: "Питч за 3 минуты перед жюри из предпринимателей и инвесторов.",
    body: "Участвуют команды с работающим прототипом. Финалисты получают наставника и место в бизнес-инкубаторе.",
    start: [40, "11:00"],
    end: [40, "16:00"],
    applyBy: 20,
    format: "offline",
    place: "Алматы, бизнес-инкубатор Proto U",
    organizer: "Бизнес-инкубатор Proto U",
    audience: ["student"],
    status: "published",
    author: "u-admin",
    going: ["u-s9", "u-s12"],
  },
  {
    id: "ev-staff",
    kind: "seminar",
    title: "Обучение сотрудников: электронный журнал и расписание",
    summary: "Для сотрудников деканатов и офиса регистратора.",
    body: "Покажем, как вести журнал, отмечать посещаемость по QR и выгружать ведомости.",
    start: [6, "11:00"],
    end: [6, "12:30"],
    format: "online",
    place: "Microsoft Teams",
    organizer: "Офис регистратора",
    audience: ["staff"],
    status: "published",
    author: "u-admin",
    going: [],
  },
  {
    id: "ev-lecture",
    kind: "lecture",
    title: "Открытая лекция: как устроены большие языковые модели",
    summary: "Токены, вероятности и почему модель уверенно ошибается.",
    body: "Запись лекции и слайды доступны у организатора.",
    start: [-10, "17:00"],
    end: [-10, "18:30"],
    format: "offline",
    place: "Большой зал Proto U",
    organizer: "Кафедра информатики Proto U",
    audience: ["student", "faculty", "staff"],
    status: "published",
    author: "u-asel",
    going: ["u-s1", "u-s2", "u-s3", "u-s7", "u-asel"],
  },
  {
    id: "ev-figma",
    kind: "workshop",
    title: "Мастер-класс по Figma для прототипов",
    summary: "Перенесён на следующий семестр.",
    body: "",
    start: [16, "16:00"],
    end: [16, "18:00"],
    format: "offline",
    place: "Аудитория 305",
    organizer: "Студенческий дизайн-клуб",
    audience: ["student"],
    status: "cancelled",
    author: "u-marat",
    going: ["u-s8"],
  },
  {
    id: "ev-suggested",
    kind: "hackathon",
    title: "Хакатон «Город будущего»",
    summary: "Студенческий хакатон по умным городским сервисам, нашёл в чате потока.",
    body: "Команды до 4 человек, призовой фонд и стажировки у партнёров.",
    start: [30, "10:00"],
    end: [31, "18:00"],
    applyBy: 18,
    format: "offline",
    place: "Астана",
    organizer: "Студенческий клуб робототехники",
    audience: ["student"],
    status: "pending",
    author: "u-s3",
    going: [],
  },
];

export async function seedEvents(db: Db, now: Date) {
  const today = toLocalParts(now.toISOString()).day;
  const day = (offset: number) =>
    new Date(Date.parse(`${today}T00:00:00Z`) + offset * 86_400_000).toISOString().slice(0, 10);
  const at = ([offset, time]: [number, string]) => fromLocalParts(day(offset), time);
  const created = new Date(now.getTime() - 20 * 86_400_000).toISOString();

  const statements: Statement[] = [];
  const add = (sql: string, ...params: SqlValue[]) => statements.push({ sql, params });
  for (const plan of plans) {
    add(
      `INSERT INTO events (id, kind, title, summary, body, starts_at, ends_at, apply_by, format, place,
         organizer, audience, url, status, author_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?)`,
      plan.id,
      plan.kind,
      plan.title,
      plan.summary,
      plan.body,
      at(plan.start),
      plan.end ? at(plan.end) : null,
      plan.applyBy === undefined ? null : fromLocalParts(day(plan.applyBy), "23:59"),
      plan.format,
      plan.place,
      plan.organizer,
      JSON.stringify(plan.audience),
      plan.status,
      plan.author,
      created,
      created,
    );
    for (const user of plan.going) {
      add(
        "INSERT INTO event_marks (event_id, user_id, created_at) VALUES (?, ?, ?)",
        plan.id,
        user,
        created,
      );
    }
  }
  await db.batch(statements);
}
