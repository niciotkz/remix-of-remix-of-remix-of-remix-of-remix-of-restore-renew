import type { DeckSlide } from "../types";

const IDEA = "Contribution and methods";
const PAPER = "Article and submission";

export const m4Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M4 · Module summary",
    title: "From a prototype to a research article",
    lead: "The pilot showed that the prototype helps people. An article turns this into knowledge for those who will never see the prototype. One lesson and the same case: a manuscript assembled from the passport, the protocol and the report.",
    route: [
      {
        label: IDEA,
        title: "Contribution, literature, methods",
        text: "What is new, and why can it be trusted?",
      },
      {
        label: PAPER,
        title: "IMRaD and the venue",
        text: "How do you write it and where do you submit it?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m4-l1",
    nav: IDEA,
    eyebrow: "Lesson 15 · Theory",
    title: "A contribution is knowledge, not a product",
    hook: {
      value: "36%",
      text: "of 100 repeated psychology experiments produced a significant result again",
      source: "Open Science Collaboration, Science, 2015",
    },
    ideas: [
      {
        term: "Gap → RQ → contribution",
        text: "What the literature doesn’t know, which comparative question closes it, and what the article adds.",
      },
      {
        term: "Synthesis, not retelling",
        text: "A table organised by idea: what the studies measured and which column is empty. Every source opened personally.",
      },
      {
        term: "Reproducibility and ablation",
        text: "Model, version, date and prompt are recorded. Components are switched off one at a time on the same set.",
      },
    ],
    next: "In the practice you’ll assemble the skeleton of your article and choose where to submit it.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m4-l1",
    nav: PAPER,
    eyebrow: "Lesson 15 · Practice and example",
    title: "Assemble the article skeleton and check the venue",
    result:
      "RQ, search protocol, synthesis table, ablation plan, IMRaD skeleton and 2 checked venues",
    steps: [
      {
        title: "Contribution and literature",
        text: "An RQ by the template, 5 sources by the protocol, a synthesis table.",
      },
      {
        title: "Methods and skeleton",
        text: "An ablation plan, threats to validity, 3–5 points per IMRaD section.",
      },
      {
        title: "Venue and protection",
        text: "Checks against Scopus, WoS and Kazakhstan’s list; protection before publication.",
      },
    ],
    example: {
      text: "In the case the ablation showed that without the error map Recall falls from 90% to 67%. That is the article’s main contribution, not “we built an assistant”.",
      wrong: "“We built a convenient app for teachers”",
      right:
        "“An explicit error map lowers the share of missed causes compared with a generic request”",
    },
    next: "In M5 the result becomes a product and a grant application.",
    robot: "tablet",
  },
];
