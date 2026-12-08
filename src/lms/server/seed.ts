// Demo world for a first look at the platform: people, groups, a term of classes and work to review.
// Everyone here is fictional. All demo accounts share one password, written down only here and in
// the README; the login page also has one-click demo buttons.
import { gradedPoints, lessonById, trackLessons } from "../course";
import { XP, localDay } from "../gamification";
import { hashPassword, randomToken } from "./crypto";
import { settleAwards, type Ctx } from "./core";
import type { Db, SqlValue, Statement } from "./db";
import { seedCampus } from "./seed-campus";
import { seedEvents } from "./seed-events";

export const DEMO_PASSWORD = "proto-demo-2026";

const people = {
  admin: {
    name: "Гульнара Сагиндыкова",
    title: "Администратор платформы",
    email: "admin@demo.test",
  },
  asel: {
    name: "Асель Жаксылыкова",
    title: "Доцент кафедры педагогики и психологии",
    email: "asel@demo.test",
  },
  erzhan: {
    name: "Ержан Сейткали",
    title: "Старший преподаватель кафедры информационных систем",
    email: "erzhan@demo.test",
  },
  marat: {
    name: "Марат Абенов",
    title: "Профессор кафедры гражданского права",
    email: "marat@demo.test",
  },
};

const studentNames = [
  "Айгерим Садыкова",
  "Данияр Ахметов",
  "Мадина Касымова",
  "Нурлан Бекенов",
  "Алия Жумабаева",
  "Тимур Ким",
  "Дана Ермекова",
  "Арман Оспанов",
  "Сабина Мусина",
  "Ерлан Абдрахманов",
  "Камила Исаева",
  "Руслан Тлеубаев",
  "Жанна Омарова",
  "Бекзат Сарсенов",
];

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sampleWork: Record<string, string> = {
  "m1-l3":
    "Паспорт проблемы (демо-работа): юристы тратят до 40 минут на сверку типового договора. Аналоги не учитывают наши шаблоны. Гипотеза: помощник сократит время до 25 минут без пропуска отклонений.",
  "m2-l5":
    "PASSPORT.md и AGENTS.md (демо-работа): контекст проекта, правила для агента и журнал из 12 записей.",
  "m2-l6":
    "MVP (демо-работа): помощник сравнивает договор с шаблоном и показывает отклонения с цитатами.",
  "m2-l7": "Отчёт о проверке (демо-работа): 30 тестовых договоров, 4 пропуска, план исправления.",
  "m2-l8": "Итоговый прототип (демо-работа): ссылка на опубликованную версию и README.",
  "m2-l9": "Защита (демо-работа): питч на 5 минут, ответы на вопросы о данных и рисках.",
  "m3-l2":
    "Отчёт об апробации (демо-работа): 6 участников, время сверки снизилось с 41 до 27 минут.",
};

export async function seedDemo(db: Db, now: Date) {
  const rand = random(20261107);
  const hash = await hashPassword(DEMO_PASSWORD);
  const iso = now.toISOString();
  const statements: Statement[] = [];
  const add = (sql: string, ...params: SqlValue[]) => statements.push({ sql, params });
  const at = (date: Date) => date.toISOString();
  const xp = new Map<string, number>();
  const gain = (userId: string, reason: string, ref: string, amount: number, when: Date) => {
    add(
      "INSERT OR IGNORE INTO xp_events (user_id, reason, ref, amount, day, at) VALUES (?, ?, ?, ?, ?, ?)",
      userId,
      reason,
      ref,
      amount,
      localDay(when),
      at(when),
    );
    xp.set(userId, (xp.get(userId) ?? 0) + amount);
  };

  const user = (
    id: string,
    person: { name: string; title: string; email: string },
    role: string,
    track: string,
  ) =>
    add(
      `INSERT INTO users (id, email, name, password_hash, role, title, track_id, hue, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      id,
      person.email,
      person.name,
      hash,
      role,
      person.title,
      track,
      Math.floor(rand() * 360),
      at(new Date(now.getTime() - 40 * 86_400_000)),
    );
  user("u-admin", people.admin, "admin", "full");
  user("u-asel", people.asel, "faculty", "faculty");
  user("u-erzhan", people.erzhan, "faculty", "faculty");
  user("u-marat", people.marat, "faculty", "faculty");
  const students = studentNames.map((name, i) => {
    const id = `u-s${i + 1}`;
    const track = i < 8 ? "science" : "startup";
    user(
      id,
      {
        name,
        title: i < 8 ? "Магистрант, 1 курс" : "Студент, 3 курс",
        email: `student${i + 1}@demo.test`,
      },
      "student",
      track,
    );
    return { id, skill: 0.55 + rand() * 0.45, group: i < 8 ? "g-science" : "g-startup" };
  });

  const groups = [
    {
      id: "g-science",
      name: "ПИ-23 · Научный трек",
      code: "SCI23K",
      teacher: "u-asel",
      track: "science",
      past: 8,
      nextSoon: true,
    },
    {
      id: "g-startup",
      name: "БИ-22 · Стартап-трек",
      code: "STR22B",
      teacher: "u-erzhan",
      track: "startup",
      past: 7,
      nextSoon: true,
    },
    // Asel teaches two groups, so the faculty pilot meets tomorrow at 15:00 instead.
    {
      id: "g-faculty",
      name: "ППС · Пилотная группа",
      code: "PPS01A",
      teacher: "u-asel",
      track: "faculty",
      past: 5,
      nextSoon: false,
    },
  ];
  for (const group of groups) {
    add(
      "INSERT INTO groups (id, name, code, teacher_id, track_id, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      group.id,
      group.name,
      group.code,
      group.teacher,
      group.track,
      at(new Date(now.getTime() - 35 * 86_400_000)),
    );
  }
  const members: Record<string, { id: string; skill: number }[]> = {
    "g-science": students.filter((student) => student.group === "g-science"),
    "g-startup": students.filter((student) => student.group === "g-startup"),
    "g-faculty": [
      { id: "u-erzhan", skill: 0.85 },
      { id: "u-marat", skill: 0.7 },
    ],
  };
  for (const [groupId, list] of Object.entries(members)) {
    for (const member of list) {
      add(
        "INSERT INTO memberships (group_id, user_id, joined_at) VALUES (?, ?, ?)",
        groupId,
        member.id,
        at(new Date(now.getTime() - 34 * 86_400_000)),
      );
    }
  }

  // A term twice a week at 10:00; the next class of most groups starts in half an hour, ready to open.
  for (const group of groups) {
    const lessons = trackLessons(group.track);
    lessons.forEach((lesson, i) => {
      // Classes at 10:00 local time every three or four days; the next one in half an hour.
      const offsetDays = Math.round((i - group.past) * 3.5);
      const tenAm = new Date(now);
      tenAm.setUTCHours(5, 0, 0, 0);
      const next = group.nextSoon
        ? new Date(now.getTime() + 30 * 60_000)
        : new Date(tenAm.getTime() + 86_400_000 + 5 * 3_600_000);
      const startsAt =
        i === group.past ? next : new Date(tenAm.getTime() + offsetDays * 86_400_000);
      const dueAt = new Date(startsAt.getTime() + 7 * 86_400_000);
      const sessionId = `cs-${group.id}-${i + 1}`;
      const closed = i < group.past;
      add(
        `INSERT INTO class_sessions (id, group_id, lesson_id, starts_at, due_at, status, secret, opened_at, closed_at, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        sessionId,
        group.id,
        lesson.id,
        at(startsAt),
        at(dueAt),
        closed ? "closed" : "planned",
        randomToken(24),
        closed ? at(startsAt) : null,
        closed ? at(new Date(startsAt.getTime() + 80 * 60_000)) : null,
        group.teacher,
      );
      if (!closed) return;

      for (const member of members[group.id] ?? []) {
        const roll = rand();
        const status =
          roll < member.skill * 0.95
            ? "present"
            : roll < member.skill * 0.95 + 0.08
              ? "late"
              : "absent";
        const markedAt = new Date(
          startsAt.getTime() + (status === "late" ? 14 : 2 + rand() * 6) * 60_000,
        );
        add(
          `INSERT INTO attendance (session_id, user_id, status, method, device, marked_at) VALUES (?, ?, ?, ?, ?, ?)`,
          sessionId,
          member.id,
          status,
          status === "absent" ? "auto" : "qr",
          status === "absent" ? null : `demo-device-${member.id}`,
          at(markedAt),
        );
        if (status !== "absent")
          gain(
            member.id,
            "attendance",
            sessionId,
            status === "present" ? XP.present : XP.late,
            markedAt,
          );

        // Studying follows the class, more or less diligently.
        if (rand() > member.skill + 0.2) continue;
        const doneAt = new Date(startsAt.getTime() + (3 + rand() * 40) * 3_600_000);
        if (doneAt > now) continue;
        add(
          "INSERT INTO lesson_progress (user_id, lesson_id, completed_at) VALUES (?, ?, ?)",
          member.id,
          lesson.id,
          at(doneAt),
        );
        gain(member.id, "lesson", lesson.id, XP.lesson, doneAt);

        const total = lessonById(lesson.id)?.quiz.length ?? 5;
        const best = Math.max(
          1,
          Math.min(total, Math.round(total * (0.45 + member.skill * 0.55 + (rand() - 0.5) * 0.3))),
        );
        add(
          "INSERT INTO quiz_results (user_id, lesson_id, best, total, attempts, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
          member.id,
          lesson.id,
          best,
          total,
          1 + Math.floor(rand() * 2),
          at(doneAt),
        );
        gain(member.id, `quiz:${best}`, lesson.id, best * XP.quizPoint, doneAt);
        if (best === total) gain(member.id, "quiz-perfect", lesson.id, XP.quizPerfect, doneAt);

        const points = gradedPoints[lesson.id];
        if (points === undefined || group.id === "g-faculty") continue;
        const submittedAt = new Date(doneAt.getTime() + (2 + rand() * 30) * 3_600_000);
        if (submittedAt > now) continue;
        const recent = i >= group.past - 2;
        const state = recent ? (rand() < 0.75 ? "submitted" : "returned") : "accepted";
        const score =
          state === "accepted" ? Math.round(points * (0.55 + member.skill * 0.45)) : null;
        const subId = `sub-${member.id}-${lesson.id}`;
        add(
          `INSERT INTO submissions (id, user_id, lesson_id, status, body, links, attempt, score, max_score, feedback, checklist,
           reviewer_id, submitted_at, reviewed_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`,
          subId,
          member.id,
          lesson.id,
          state,
          sampleWork[lesson.id] ?? "Демо-работа по практике урока.",
          JSON.stringify(["https://github.com/example/demo-project"]),
          score,
          points,
          state === "submitted"
            ? null
            : state === "accepted"
              ? "Хорошая работа: выводы опираются на данные."
              : "Добавьте цитаты из источников и пересчитайте метрику.",
          JSON.stringify(
            state === "accepted"
              ? Array(lessonById(lesson.id)?.checklist?.length ?? 0).fill(true)
              : [],
          ),
          state === "submitted" ? null : group.teacher,
          at(submittedAt),
          state === "submitted" ? null : at(new Date(submittedAt.getTime() + 20 * 3_600_000)),
          at(submittedAt),
        );
        add(
          "INSERT INTO submission_events (id, submission_id, actor_id, kind, note, at) VALUES (?, ?, ?, 'submitted', '', ?)",
          `${subId}-e1`,
          subId,
          member.id,
          at(submittedAt),
        );
        gain(member.id, "submit", lesson.id, XP.submit, submittedAt);
        if (state === "accepted" && score !== null) {
          gain(
            member.id,
            "accepted",
            lesson.id,
            XP.accepted + score,
            new Date(submittedAt.getTime() + 20 * 3_600_000),
          );
        }
      }
    });
  }

  // Everyday practice between classes keeps streaks alive, longer for the more diligent.
  for (const student of students) {
    const days = Math.floor(student.skill * 7);
    for (let d = 0; d < days; d++) {
      const when = new Date(now.getTime() - d * 86_400_000 - 2 * 3_600_000);
      gain(student.id, "practice", localDay(when), 5, when);
    }
  }

  add(
    "INSERT INTO announcements (id, group_id, author_id, title, body, created_at) VALUES (?, NULL, ?, ?, ?, ?)",
    "an-welcome",
    "u-admin",
    "Добро пожаловать в Proto AI",
    "Это демо-версия платформы: все люди и работы вымышлены. Войдите под любой ролью и посмотрите курс глазами студента, ППС или администратора.",
    at(new Date(now.getTime() - 3 * 86_400_000)),
  );
  add(
    "INSERT INTO announcements (id, group_id, author_id, title, body, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    "an-science",
    "g-science",
    "u-asel",
    "Следующее занятие: этап 6, архитектура и MVP",
    "Принесите ноутбук и откройте свой репозиторий. В начале занятия отметьтесь по QR-коду на экране.",
    at(new Date(now.getTime() - 26 * 3_600_000)),
  );
  const comments: [string, string, string][] = [
    [
      "u-s1",
      "m2-l1",
      "Симулятор очень помог: увидела, как одна развилка токенов меняет весь ответ.",
    ],
    [
      "u-s4",
      "m2-l1",
      "А почему при температуре 0 ответ всегда один и тот же, а при 2 распадается?",
    ],
    [
      "u-asel",
      "m2-l1",
      "При T = 0 модель всегда берёт самый вероятный токен. Высокая температура уравнивает вероятности, и маловероятные токены начинают выпадать.",
    ],
    [
      "u-s2",
      "m1-l1",
      "Провёл 3 интервью по Mom Test: оказалось, что проблема не в сроках, а в согласованиях.",
    ],
  ];
  comments.forEach(([userId, lessonId, body], i) =>
    add(
      "INSERT INTO comments (id, lesson_id, user_id, body, created_at) VALUES (?, ?, ?, ?, ?)",
      `cm-${i + 1}`,
      lessonId,
      userId,
      body,
      at(new Date(now.getTime() - (30 - i * 6) * 3_600_000)),
    ),
  );

  await db.batch(statements);
  for (const [userId, amount] of xp)
    await db.run("UPDATE users SET xp = ? WHERE id = ?", amount, userId);

  const ctx: Ctx = {
    db,
    now,
    iso,
    user: null,
    demo: true,
    origin: "",
    lanOrigin: null,
    deviceId: "seed",
    sessionHash: null,
    setSession() {},
  };
  for (const student of [...students, { id: "u-erzhan" }, { id: "u-marat" }]) {
    await settleAwards(ctx, student.id, xp.get(student.id) ?? 0);
  }
  await seedCampus(db, now, hash, rand);
  await seedEvents(db, now);
}

// Every table, children before parents, so the demo can be wiped without tripping foreign keys.
export const DEMO_TABLES = [
  "event_marks",
  "events",
  "oauth_accounts",
  "lesson_steps",
  "lesson_answers",
  "handins",
  "fingerprints",
  "ai_logs",
  "documents",
  "projects",
  "grade_cells",
  "grade_columns",
  "work_events",
  "works",
  "item_progress",
  "login_attempts",
  "audit_log",
  "certificates",
  "achievements",
  "xp_events",
  "notifications",
  "announcements",
  "comments",
  "notes",
  "attendance_flags",
  "attendance",
  "submission_events",
  "submissions",
  "class_sessions",
  "course_items",
  "course_modules",
  "enrollments",
  "course_groups",
  "course_staff",
  "courses",
  "org_units",
  "quiz_results",
  "lesson_progress",
  "memberships",
  "groups",
  "sessions",
  "settings",
  "users",
] as const;

// Wipes the demo and seeds it again around `now`, so the next class is half an hour away once more.
export async function resetDemo(db: Db, now: Date) {
  await db.batch(DEMO_TABLES.map((table) => ({ sql: `DELETE FROM ${table}`, params: [] })));
  await seedDemo(db, now);
}
