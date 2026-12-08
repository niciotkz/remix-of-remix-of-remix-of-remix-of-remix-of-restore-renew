import { createFileRoute } from "@tanstack/react-router";
import { RoadmapWorkspace } from "@/components/roadmap/workspace";

export const Route = createFileRoute("/roadmap")({
  staticData: { chrome: "bare" },
  head: () => ({
    meta: [
      { title: "Roadmap — от прототипа до продакшена за 3 года | Proto AI" },
      {
        name: "description",
        content:
          "Персональная проектная траектория после Proto AI: шесть семестров, Python, ML, маркетинг, этика и дисциплины вуза вокруг вашего прототипа.",
      },
      { property: "og:title", content: "Proto AI Roadmap — один продукт, три года развития" },
      {
        property: "og:description",
        content:
          "Опишите прототип и получите план на шесть семестров: каждая дисциплина добавляет практический результат в ваш продукт.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RoadmapWorkspace,
});
