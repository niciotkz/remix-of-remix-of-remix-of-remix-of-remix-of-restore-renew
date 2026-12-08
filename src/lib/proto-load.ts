// Loads the practice of the Proto AI lessons (src/content/proto-tasks.ts and its translations) and
// the lessons' own presentations (src/content/proto-slides.ts and its translations) in one
// language. The lesson page renders in the browser only, so nothing here is imported on the server
// and the Worker carries none of this text.
import type { ProtoSlides } from "@/content/proto-slides";
import type { ProtoTasks } from "@/content/proto-tasks";
import type { ContentLocale } from "@/lib/locale";

type Loaders<T> = Readonly<Partial<Record<ContentLocale, () => Promise<T>>>>;

const tasks: Loaders<ProtoTasks> = import.meta.env.SSR
  ? {}
  : {
      ru: () => import("@/content/proto-tasks").then((module) => module.protoTasks),
      kk: () => import("@/content/kk/proto-tasks").then((module) => module.protoTasks),
      en: () => import("@/content/en/proto-tasks").then((module) => module.protoTasks),
      uz: () => import("@/content/uz/proto-tasks").then((module) => module.protoTasks),
      ky: () => import("@/content/ky/proto-tasks").then((module) => module.protoTasks),
    };

const slides: Loaders<ProtoSlides> = import.meta.env.SSR
  ? {}
  : {
      ru: () => import("@/content/proto-slides").then((module) => module.protoSlides),
      kk: () => import("@/content/kk/proto-slides").then((module) => module.protoSlides),
      en: () => import("@/content/en/proto-slides").then((module) => module.protoSlides),
      uz: () => import("@/content/uz/proto-slides").then((module) => module.protoSlides),
      ky: () => import("@/content/ky/proto-slides").then((module) => module.protoSlides),
    };

export function loadProtoTasks(locale: ContentLocale): Promise<ProtoTasks> {
  const load = tasks[locale];
  return load ? load() : Promise.resolve({});
}

export function loadProtoSlides(locale: ContentLocale): Promise<ProtoSlides> {
  const load = slides[locale];
  return load ? load() : Promise.resolve({});
}
