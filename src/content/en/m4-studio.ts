import type { StudioStep } from "../types";

// English version of src/content/m4-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m4Studio: Record<string, StudioStep[]> = {
  "m4-l1": [
    {
      example: [
        [
          "Contribution",
          "Reviewing against an explicit map of typical errors lowers the share of missed causes compared with a generic request to a model",
        ],
        [
          "RQ",
          "How much does an explicit error map change the share of missed causes when reviewing maths solutions in Russian, compared with a generic request to a model?",
        ],
        ["Article type", "A pilot study: 12 teachers, synthetic works"],
      ],
      fields: [
        {
          id: "contribution",
          label: "Contribution (no more than three)",
          hint: "What is known now; test it without the prototype’s name",
        },
        {
          id: "rq",
          label: "Research question",
          hint: "How does [intervention] change [metric] for [whom] under [conditions] compared with [baseline]?",
        },
        {
          id: "paper-type",
          label: "Article type",
          hint: "Pilot study, case study, methodological or review — and why",
        },
      ],
    },
    {
      example: [
        [
          "Protocol",
          "Google Scholar and CyberLeninka: 120 found → 34 by title → 12 by abstract → 10 read",
        ],
        ["Synthesis", "A measured time, B quality without people, C distrust without measurements"],
        ["Gap", "How an explicit error map affects misses in a teacher’s work hasn’t been studied"],
      ],
      fields: [
        {
          id: "search",
          label: "Search protocol",
          hint: "Databases, queries, dates, how many found and selected",
        },
        {
          id: "synthesis",
          label: "Synthesis table: the first 5 sources",
          hint: "Source | method | result | limitation | link to the RQ",
        },
        {
          id: "gap",
          label: "The gap in one sentence",
          hint: "What the studies in your table didn’t examine",
        },
      ],
    },
    {
      example: [
        [
          "Reproducibility",
          "Model and version, run date, the full prompt, a synthetic set of 20 works",
        ],
        ["Ablation", "Without the error map: Recall 90% → 67%; without de-identification: 93%"],
        ["Threats", "Learning effect, 12 teachers, time ≠ quality, a small sample"],
      ],
      fields: [
        {
          id: "reproduce",
          label: "What you will record for reproducibility",
          hint: "Model, version, date, prompt, data, baseline",
        },
        {
          id: "ablation",
          label: "Ablation plan",
          hint: "Which component you will switch off, on which set, what you will compare",
        },
        {
          id: "validity",
          label: "Threats to validity",
          hint: "Internal, external, construct, statistical — and what was done",
        },
      ],
    },
    {
      example: [
        [
          "Methods",
          "Before/after design with counterbalancing, 12 teachers, 2 sets, the prototype and the model with its version",
        ],
        ["Results", "43 → 28 minutes (n = 12), misses 13% → 10%, interview themes"],
        ["Discussion", "A partial effect; distrust explains the gap; the sample is small"],
      ],
      fields: [
        {
          id: "imrad",
          label: "IMRaD skeleton",
          hint: "3–5 points each for Introduction, Methods, Results, Discussion",
        },
        {
          id: "ai-statement",
          label: "AI-use statement",
          hint: "Tool, version, purpose, the author’s responsibility",
        },
      ],
    },
    {
      example: [
        [
          "Venue 1",
          "A journal on Kazakhstan’s list of publications, found by ISSN, its site opened through the link in the list",
        ],
        ["Venue 2", "A university student conference: first feedback"],
        [
          "Protection",
          "No patent planned: the agent is a program; agreed with the commercialisation office",
        ],
      ],
      fields: [
        {
          id: "venues",
          label: "2 venues and how you checked them",
          hint: "Scopus, WoS, Kazakhstan’s list, DOAJ, signs of predatory practice",
        },
        {
          id: "protection",
          label: "Protection before publication",
          hint: "Whether it’s needed and what you decided with the commercialisation office",
        },
      ],
    },
  ],
};
