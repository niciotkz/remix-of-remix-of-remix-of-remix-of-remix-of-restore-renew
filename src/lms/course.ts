// Course facts the LMS needs on both sides: which lessons a track has and what they are worth.
// Language-independent, so the Russian content is the reference.
import { allLessons, grading, modules, studio } from "@/content";
import { tracks } from "@/content/tracks";
import { markableIds } from "@/lib/lesson-flow";
import { protoTaskMarks } from "@/lib/proto-marks";

// The course's code in the catalog, where it is the platform's own course.
export const protoCourseCode = "PROTO-101";

export const trackIds = ["full", "science", "startup", "faculty"] as const;
export type TrackId = (typeof trackIds)[number];

export const isTrackId = (value: string): value is TrackId =>
  (trackIds as readonly string[]).includes(value);

export function trackLessons(trackId: string) {
  const track = tracks.find((item) => item.id === trackId) ?? tracks[0];
  const moduleIds = new Set(track?.moduleIds ?? []);
  return allLessons.filter((lesson) => moduleIds.has(lesson.moduleId));
}

export const lessonById = (lessonId: string) => allLessons.find((lesson) => lesson.id === lessonId);
export const lessonIds = new Set(allLessons.map((lesson) => lesson.id));

// The course's grading table: points awarded for the assignment of a given lesson.
export const gradedPoints: Readonly<Record<string, number>> = Object.fromEntries(
  grading.flatMap(([, points, lessonLabel]) => {
    const num = Number(lessonLabel.match(/\d+/)?.[0]);
    const lesson = allLessons.find((item) => item.num === num);
    return lesson ? [[lesson.id, points]] : [];
  }),
);

export const maxCourseScore = Object.values(gradedPoints).reduce((sum, points) => sum + points, 0);

// The marks a student may set inside a lesson: the solved tasks of its page, the lines of its
// checklist and, from the time lessons were taken in stages, the stages closed with a button.
const lessonMarks = new Map(
  allLessons.map((lesson) => [
    lesson.id,
    new Set([...markableIds(lesson, "ru"), ...protoTaskMarks]),
  ]),
);
export const isLessonMark = (lessonId: string, stepId: string) =>
  lessonMarks.get(lessonId)?.has(stepId) ?? false;

const studioFields = new Map(
  Object.entries(studio).map(([id, steps]) => [
    id,
    new Set(steps.flatMap((step, i) => step.fields.map((field) => `${i + 1}.${field.id}`))),
  ]),
);
// A workshop field is addressed as "step.field", for example "2.leader".
export const isStudioField = (lessonId: string, fieldId: string) =>
  studioFields.get(lessonId)?.has(fieldId) ?? false;

export const checklistLength = (lessonId: string) => lessonById(lessonId)?.checklist?.length ?? 0;

export const moduleOf = (lessonId: string) =>
  modules.find((mod) => mod.lessons.some((lesson) => lesson.id === lessonId));
