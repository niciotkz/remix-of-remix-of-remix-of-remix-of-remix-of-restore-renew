// Shapes that travel between the LMS server and the pages.

export type Role = "student" | "faculty" | "admin";
export type SubmissionStatus = "draft" | "submitted" | "returned" | "accepted";
export type AttendanceStatus = "present" | "late" | "excused" | "absent";
export type SessionStatus = "planned" | "open" | "closed";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  trackId: string;
  locale: string;
  hue: number;
  xp: number;
};

export type LmsStatus = {
  backend: "server" | "offline";
  demo: boolean;
  needsSetup: boolean;
  user: SessionUser | null;
  unread: number;
  // The Google client id when sign-in with Google is on, otherwise null.
  google: string | null;
};

export type QuizRecord = { best: number; total: number; at: string };

export type LearnState = {
  completed: Record<string, string>;
  quiz: Record<string, QuizRecord>;
  steps: Record<string, string[]>;
  submissions: Record<string, SubmissionStatus>;
  attendance: Record<string, AttendanceStatus>;
};

// What a student earned with an action: the page celebrates it.
export type Award = { xp: number; achievements: string[]; levelUp: number | null };

export type GroupSummary = {
  id: string;
  name: string;
  code: string;
  trackId: string;
  teacherId: string;
  teacherName: string;
  members: number;
};

export type Member = {
  id: string;
  name: string;
  email: string;
  role: Role;
  hue: number;
  xp: number;
  title: string;
};

export type ClassSession = {
  id: string;
  groupId: string;
  groupName: string;
  lessonId: string;
  startsAt: string;
  dueAt: string | null;
  status: SessionStatus;
  lateAfterMin: number;
  openedAt: string | null;
  closedAt: string | null;
  // Set for a class of a campus course, which has a topic instead of a Proto AI lesson.
  courseId?: string | null;
  topic?: string;
};

export type SubmissionView = {
  id: string;
  userId: string;
  userName: string;
  userHue: number;
  lessonId: string;
  status: SubmissionStatus;
  body: string;
  links: string[];
  fileName: string | null;
  fileType: string | null;
  hasFile: boolean;
  attempt: number;
  score: number | null;
  maxScore: number | null;
  feedback: string | null;
  checklist: boolean[];
  reviewerName: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
  updatedAt: string;
  dueAt: string | null;
  events: { kind: string; note: string; at: string; actorName: string }[];
};

export type EventKind =
  | "hackathon"
  | "conference"
  | "seminar"
  | "workshop"
  | "competition"
  | "school"
  | "lecture"
  | "other";
export type EventFormat = "offline" | "online" | "hybrid";
export type EventAudience = "student" | "faculty" | "staff";
export type EventStatus = "pending" | "published" | "rejected" | "cancelled";

// A hackathon, conference, seminar and the like (docs/research/2026-11-events.md).
export type EventItem = {
  id: string;
  kind: EventKind;
  title: string;
  summary: string;
  startsAt: string;
  endsAt: string | null;
  applyBy: string | null;
  format: EventFormat;
  place: string;
  organizer: string;
  audience: EventAudience[];
  url: string;
  status: EventStatus;
  // How many people marked "I'm going", and whether the viewer did.
  going: number;
  mine: boolean;
  own: boolean;
};

export type EventDetail = EventItem & {
  body: string;
  authorName: string | null;
  reviewNote: string;
  createdAt: string;
  updatedAt: string;
  canEdit: boolean;
  canReview: boolean;
  canCancel: boolean;
  canRemove: boolean;
  // Only the author and admins see who is going.
  attendees: { id: string; name: string; hue: number; role: Role }[] | null;
};

export type NotificationItem = {
  id: string;
  kind: string;
  params: Record<string, string | number>;
  link: string | null;
  createdAt: string;
  readAt: string | null;
};

export type CommentItem = {
  id: string;
  userId: string;
  userName: string;
  userHue: number;
  userRole: Role;
  body: string;
  createdAt: string;
};

export type Announcement = {
  id: string;
  groupId: string | null;
  groupName: string | null;
  authorName: string;
  title: string;
  body: string;
  createdAt: string;
};
