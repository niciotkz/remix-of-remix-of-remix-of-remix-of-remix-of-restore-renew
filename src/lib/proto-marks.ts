// Marks of the practice in a Proto AI course lesson (the lesson page in the Engineering format,
// src/components/lms/proto-lesson.tsx). Every lesson has two writing tasks; a solved one is the mark
// `task:1` or `task:2` in the lesson's steps. This file stays tiny: the server reads it to accept
// the marks (src/lms/course.ts), so it must not import the task text.
export const PROTO_TASKS = 2;

export const protoTaskMark = (index: number) => `task:${index + 1}`;

export const protoTaskMarks: readonly string[] = Array.from({ length: PROTO_TASKS }, (_, i) =>
  protoTaskMark(i),
);
