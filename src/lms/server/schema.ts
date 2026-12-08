// The LMS schema. Plain SQLite: the same statements run on Cloudflare D1 in production and on
// Node's built-in SQLite locally. Migrations only ever append; never edit an applied one.

export const migrations: readonly (readonly string[])[] = [
  [
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('student', 'faculty', 'admin')),
      title TEXT NOT NULL DEFAULT '',
      track_id TEXT NOT NULL DEFAULT 'full',
      locale TEXT NOT NULL DEFAULT 'ru',
      hue INTEGER NOT NULL DEFAULT 220,
      xp INTEGER NOT NULL DEFAULT 0,
      blocked INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      last_seen_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)`,
    `CREATE TABLE IF NOT EXISTS groups (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      teacher_id TEXT NOT NULL REFERENCES users(id),
      track_id TEXT NOT NULL DEFAULT 'full',
      created_at TEXT NOT NULL,
      archived INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS memberships (
      group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      joined_at TEXT NOT NULL,
      PRIMARY KEY (group_id, user_id)
    )`,
    `CREATE INDEX IF NOT EXISTS memberships_user ON memberships(user_id)`,
    `CREATE TABLE IF NOT EXISTS lesson_progress (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      completed_at TEXT NOT NULL,
      PRIMARY KEY (user_id, lesson_id)
    )`,
    `CREATE TABLE IF NOT EXISTS quiz_results (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      best INTEGER NOT NULL,
      total INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, lesson_id)
    )`,
    `CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('draft', 'submitted', 'returned', 'accepted')),
      body TEXT NOT NULL DEFAULT '',
      links TEXT NOT NULL DEFAULT '[]',
      file_name TEXT,
      file_type TEXT,
      file_data TEXT,
      attempt INTEGER NOT NULL DEFAULT 0,
      score INTEGER,
      max_score INTEGER,
      feedback TEXT,
      checklist TEXT NOT NULL DEFAULT '[]',
      reviewer_id TEXT REFERENCES users(id),
      submitted_at TEXT,
      reviewed_at TEXT,
      updated_at TEXT NOT NULL,
      UNIQUE (user_id, lesson_id)
    )`,
    `CREATE INDEX IF NOT EXISTS submissions_status ON submissions(status, submitted_at)`,
    `CREATE TABLE IF NOT EXISTS submission_events (
      id TEXT PRIMARY KEY,
      submission_id TEXT NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
      actor_id TEXT NOT NULL REFERENCES users(id),
      kind TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS class_sessions (
      id TEXT PRIMARY KEY,
      group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      starts_at TEXT NOT NULL,
      due_at TEXT,
      status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'open', 'closed')),
      late_after_min INTEGER NOT NULL DEFAULT 10,
      secret TEXT NOT NULL,
      opened_at TEXT,
      closed_at TEXT,
      created_by TEXT NOT NULL REFERENCES users(id)
    )`,
    `CREATE INDEX IF NOT EXISTS class_sessions_group ON class_sessions(group_id, starts_at)`,
    `CREATE TABLE IF NOT EXISTS attendance (
      session_id TEXT NOT NULL REFERENCES class_sessions(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL CHECK (status IN ('present', 'late', 'excused', 'absent')),
      method TEXT NOT NULL CHECK (method IN ('qr', 'code', 'manual', 'auto')),
      device TEXT,
      marked_at TEXT NOT NULL,
      PRIMARY KEY (session_id, user_id)
    )`,
    `CREATE TABLE IF NOT EXISTS attendance_flags (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES class_sessions(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reason TEXT NOT NULL,
      at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS notes (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      body TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, lesson_id)
    )`,
    `CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY,
      lesson_id TEXT NOT NULL,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL,
      deleted INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE INDEX IF NOT EXISTS comments_lesson ON comments(lesson_id, created_at)`,
    `CREATE TABLE IF NOT EXISTS announcements (
      id TEXT PRIMARY KEY,
      group_id TEXT REFERENCES groups(id) ON DELETE CASCADE,
      author_id TEXT NOT NULL REFERENCES users(id),
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      params TEXT NOT NULL DEFAULT '{}',
      link TEXT,
      created_at TEXT NOT NULL,
      read_at TEXT
    )`,
    `CREATE INDEX IF NOT EXISTS notifications_user ON notifications(user_id, created_at)`,
    `CREATE TABLE IF NOT EXISTS xp_events (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reason TEXT NOT NULL,
      ref TEXT NOT NULL,
      amount INTEGER NOT NULL,
      day TEXT NOT NULL,
      at TEXT NOT NULL,
      PRIMARY KEY (user_id, reason, ref)
    )`,
    `CREATE INDEX IF NOT EXISTS xp_events_day ON xp_events(user_id, day)`,
    `CREATE TABLE IF NOT EXISTS achievements (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      key TEXT NOT NULL,
      awarded_at TEXT NOT NULL,
      PRIMARY KEY (user_id, key)
    )`,
    `CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      score INTEGER NOT NULL,
      attendance INTEGER NOT NULL,
      issued_at TEXT NOT NULL,
      UNIQUE (user_id, track_id)
    )`,
    `CREATE TABLE IF NOT EXISTS audit_log (
      id TEXT PRIMARY KEY,
      actor_id TEXT,
      action TEXT NOT NULL,
      target TEXT NOT NULL DEFAULT '',
      meta TEXT NOT NULL DEFAULT '{}',
      at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS login_attempts (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      window_start TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`,
  ],
  // Campus: many courses built by faculty, their gradebooks, the integrity record of student work,
  // the AI assistant's log and saved documents.
  [
    `CREATE TABLE IF NOT EXISTS org_units (
      id TEXT PRIMARY KEY,
      parent_id TEXT REFERENCES org_units(id) ON DELETE CASCADE,
      kind TEXT NOT NULL CHECK (kind IN ('faculty', 'department', 'program')),
      name TEXT NOT NULL,
      code TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    )`,
    `ALTER TABLE users ADD COLUMN unit_id TEXT`,
    `CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      unit_id TEXT REFERENCES org_units(id) ON DELETE SET NULL,
      owner_id TEXT NOT NULL REFERENCES users(id),
      credits INTEGER NOT NULL DEFAULT 5,
      term TEXT NOT NULL DEFAULT '',
      language TEXT NOT NULL DEFAULT 'ru',
      level TEXT NOT NULL DEFAULT 'bachelor',
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
      kind TEXT NOT NULL DEFAULT 'native' CHECK (kind IN ('native', 'proto')),
      hue INTEGER NOT NULL DEFAULT 220,
      join_code TEXT NOT NULL UNIQUE,
      ai_level INTEGER NOT NULL DEFAULT 2,
      outcomes TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS course_staff (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      role TEXT NOT NULL DEFAULT 'teacher' CHECK (role IN ('owner', 'teacher', 'assistant')),
      PRIMARY KEY (course_id, user_id)
    )`,
    `CREATE TABLE IF NOT EXISTS course_groups (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
      PRIMARY KEY (course_id, group_id)
    )`,
    `CREATE TABLE IF NOT EXISTS enrollments (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      enrolled_at TEXT NOT NULL,
      PRIMARY KEY (course_id, user_id)
    )`,
    `CREATE INDEX IF NOT EXISTS enrollments_user ON enrollments(user_id)`,
    `CREATE TABLE IF NOT EXISTS course_modules (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      position INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      week_from INTEGER,
      week_to INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS course_items (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      module_id TEXT NOT NULL REFERENCES course_modules(id) ON DELETE CASCADE,
      position INTEGER NOT NULL DEFAULT 0,
      kind TEXT NOT NULL CHECK (kind IN ('lesson', 'assignment', 'quiz', 'link')),
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      data TEXT NOT NULL DEFAULT '{}',
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS course_items_course ON course_items(course_id, module_id, position)`,
    `CREATE TABLE IF NOT EXISTS item_progress (
      item_id TEXT NOT NULL REFERENCES course_items(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      completed_at TEXT NOT NULL,
      PRIMARY KEY (item_id, user_id)
    )`,
    `CREATE TABLE IF NOT EXISTS works (
      id TEXT PRIMARY KEY,
      item_id TEXT NOT NULL REFERENCES course_items(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'returned', 'graded')),
      body TEXT NOT NULL DEFAULT '',
      links TEXT NOT NULL DEFAULT '[]',
      file_name TEXT,
      file_type TEXT,
      file_data TEXT,
      attempt INTEGER NOT NULL DEFAULT 0,
      score REAL,
      max_score INTEGER,
      criteria TEXT NOT NULL DEFAULT '[]',
      feedback TEXT,
      grader_id TEXT REFERENCES users(id),
      ai_draft TEXT,
      disclosure TEXT,
      pledge INTEGER NOT NULL DEFAULT 0,
      process TEXT NOT NULL DEFAULT '{}',
      similarity REAL,
      similarity_report TEXT,
      checked_at TEXT,
      submitted_at TEXT,
      graded_at TEXT,
      updated_at TEXT NOT NULL,
      UNIQUE (item_id, user_id)
    )`,
    `CREATE INDEX IF NOT EXISTS works_course ON works(course_id, status)`,
    `CREATE TABLE IF NOT EXISTS work_events (
      id TEXT PRIMARY KEY,
      work_id TEXT NOT NULL REFERENCES works(id) ON DELETE CASCADE,
      actor_id TEXT NOT NULL REFERENCES users(id),
      kind TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS fingerprints (
      hash INTEGER NOT NULL,
      source TEXT NOT NULL,
      pos INTEGER NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS fingerprints_hash ON fingerprints(hash)`,
    `CREATE INDEX IF NOT EXISTS fingerprints_source ON fingerprints(source)`,
    `CREATE TABLE IF NOT EXISTS grade_columns (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      period TEXT NOT NULL CHECK (period IN ('rk1', 'rk2', 'exam')),
      weight REAL NOT NULL DEFAULT 1,
      max INTEGER NOT NULL DEFAULT 100,
      item_id TEXT REFERENCES course_items(id) ON DELETE CASCADE,
      position INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS grade_cells (
      column_id TEXT NOT NULL REFERENCES grade_columns(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      value REAL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (column_id, user_id)
    )`,
    `ALTER TABLE class_sessions ADD COLUMN course_id TEXT REFERENCES courses(id) ON DELETE CASCADE`,
    `ALTER TABLE class_sessions ADD COLUMN topic TEXT NOT NULL DEFAULT ''`,
    `CREATE TABLE IF NOT EXISTS ai_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT,
      item_id TEXT,
      tool TEXT NOT NULL,
      input TEXT NOT NULL DEFAULT '',
      output TEXT NOT NULL DEFAULT '',
      mode TEXT NOT NULL CHECK (mode IN ('ai', 'offline')),
      at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS ai_logs_user ON ai_logs(user_id, at)`,
    `CREATE TABLE IF NOT EXISTS documents (
      id TEXT PRIMARY KEY,
      owner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT REFERENCES courses(id) ON DELETE SET NULL,
      kind TEXT NOT NULL CHECK (kind IN ('syllabus', 'grant', 'article', 'application', 'feedback', 'note')),
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      meta TEXT NOT NULL DEFAULT '{}',
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS documents_owner ON documents(owner_id, updated_at)`,
    `CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      owner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT REFERENCES courses(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      problem TEXT NOT NULL DEFAULT '',
      solution TEXT NOT NULL DEFAULT '',
      audience TEXT NOT NULL DEFAULT '',
      stage TEXT NOT NULL DEFAULT 'idea',
      novelty REAL,
      novelty_report TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
  ],
  [
    `CREATE TABLE IF NOT EXISTS lesson_steps (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      step_id TEXT NOT NULL,
      done_at TEXT NOT NULL,
      PRIMARY KEY (user_id, lesson_id, step_id)
    )`,
  ],
  [
    `CREATE TABLE IF NOT EXISTS lesson_answers (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      field_id TEXT NOT NULL,
      body TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, lesson_id, field_id)
    )`,
  ],
  // Sign-in with an outside account (Google): one row per account, pointing at our user.
  [
    `CREATE TABLE IF NOT EXISTS oauth_accounts (
      provider TEXT NOT NULL,
      subject TEXT NOT NULL,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      email TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (provider, subject)
    )`,
    `CREATE INDEX IF NOT EXISTS oauth_accounts_user ON oauth_accounts(user_id)`,
  ],
  // A project links to its code: the teacher opens the repository from the group's project list.
  [`ALTER TABLE projects ADD COLUMN repo_url TEXT NOT NULL DEFAULT ''`],
  // The РК2 hand-in: the five links of a student's project (src/lms/handin.ts), one row per student.
  [
    `CREATE TABLE IF NOT EXISTS handins (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      github TEXT NOT NULL DEFAULT '',
      deploy TEXT NOT NULL DEFAULT '',
      slides TEXT NOT NULL DEFAULT '',
      video TEXT NOT NULL DEFAULT '',
      report TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    )`,
  ],
  // РК2 files: JSON with the storage key, name, size, type and (for the video) its duration.
  // The slides, video and report links of migration 8 are no longer used: these files replace them.
  [
    `ALTER TABLE handins ADD COLUMN code_file TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE handins ADD COLUMN slides_file TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE handins ADD COLUMN video_file TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE handins ADD COLUMN report_file TEXT NOT NULL DEFAULT ''`,
  ],
  // Events: hackathons, conferences, seminars and the like for students, faculty and staff
  // (docs/research/2026-11-events.md). Students suggest, faculty and admins publish.
  [
    `CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      starts_at TEXT NOT NULL,
      ends_at TEXT,
      apply_by TEXT,
      format TEXT NOT NULL,
      place TEXT NOT NULL DEFAULT '',
      organizer TEXT NOT NULL DEFAULT '',
      audience TEXT NOT NULL DEFAULT '[]',
      url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL CHECK (status IN ('pending', 'published', 'rejected', 'cancelled')),
      author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      reviewer_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      review_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS events_status_start ON events(status, starts_at)`,
    `CREATE INDEX IF NOT EXISTS events_author ON events(author_id)`,
    `CREATE TABLE IF NOT EXISTS event_marks (
      event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      PRIMARY KEY (event_id, user_id)
    )`,
    `CREATE INDEX IF NOT EXISTS event_marks_user ON event_marks(user_id)`,
  ],
];
