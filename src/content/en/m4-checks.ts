import type { QuizItem } from "../types";

// English version of src/content/m4-checks.ts: one quick question for every step of the lesson.
export const m4Checks: Record<string, QuizItem[]> = {
  "m4-l1": [
    {
      q: "You remove the prototype’s name from the statement, and the meaning disappears. What does that mean?",
      options: [
        "It is a scholarly contribution: shorter and more precise",
        "It is a product description, not a contribution",
        "You need to add another name",
      ],
      correct: 1,
      why: "A contribution is knowledge that is useful even without your prototype. If nothing is left without the name, you have described a product.",
    },
    {
      q: "In the synthesis table no study measured the error map’s effect on misses. What does this mean for the article?",
      options: [
        "A reason to exclude those studies",
        "A sign that nobody needs the topic",
        "The gap that justifies your RQ",
      ],
      correct: 2,
      why: "An empty column in the synthesis is what the literature doesn’t know. That is the gap.",
    },
    {
      q: "Without the error map Recall fell from 90% to 67%; without de-identification it barely changed. What is the conclusion?",
      options: [
        "The error map makes the main contribution, and de-identification barely affects quality",
        "De-identification should be removed",
        "The ablation showed nothing",
      ],
      correct: 0,
      why: "An ablation shows each block’s contribution: a drop without the map, and almost no difference without de-identification.",
    },
    {
      q: "Which section is easiest to start writing the article with?",
      options: ["Abstract", "Introduction", "Methods"],
      correct: 2,
      why: "Methods is almost ready in the pilot protocol. The introduction and abstract are written last, once the results are clear.",
    },
    {
      q: "The journal is on the list, but you found its website through a search engine. Why is that risky?",
      options: [
        "It isn’t, if the site looks respectable",
        "It may be a hijacked journal: follow the link from Scopus or WoS",
        "Only in that searching is slow",
      ],
      correct: 1,
      why: "Hijacked journals copy the look of real ones. The reliable route is the link from the indexing list itself.",
    },
  ],
};
