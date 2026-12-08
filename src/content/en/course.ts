// The course-wide pieces in English: learning tracks, safety rules and the grading table.
import type { GradingRow, Track } from "../types";

export const enTracks: readonly Track[] = [
  {
    id: "full",
    title: "Full course",
    short: "All 5 modules",
    audience: "For those who want to go all the way: from a problem to an article and a start-up",
    description:
      "All 18 lessons: the problem, a prototype with an AI agent, pilot testing, a research article and commercialisation.",
    moduleIds: ["m1", "m2", "m3", "m4", "m5"],
    focus: {},
  },
  {
    id: "science",
    title: "Research track",
    short: "Prototype → pilot testing → article",
    audience: "For master’s and doctoral students and anyone preparing a publication",
    description:
      "Modules 1–4: a prototype with an AI agent, honest pilot testing and the manuscript of a research article based on its results.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {},
  },
  {
    id: "startup",
    title: "Start-up track",
    short: "Prototype → market → pitch",
    audience: "For those who want to turn a prototype into a product",
    description:
      "Modules 1–3 and 5: a prototype, pilot testing, a business model, unit economics, a pitch and a launch plan.",
    moduleIds: ["m1", "m2", "m3", "m5"],
    focus: {},
  },
  {
    id: "faculty",
    title: "Faculty track",
    short: "For teachers",
    audience: "For university teachers and staff",
    description:
      "Modules 1–4 through the tasks of teaching: a problem from the teaching process, a prototype for your own course, pilot testing with students and a publication.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {
      m1: "Look for a problem in your own teaching: marking work, feedback, preparing materials.",
      m2: "Build the prototype for your own course or department. Student data must be anonymised only.",
      m3: "Run the pilot with your own students or colleagues, with their consent, and compare it with how things were before.",
      m4: "Publish the result as a pedagogical study: procedure, sample, ethics.",
    },
  },
];

export const enSafetyRules = [
  "Only anonymised or synthetic data — both in the app and in the chat with the agent.",
  "Keys, passwords and connection strings live only in environment variables.",
  "The agent gets access only to the repository it needs (least privilege).",
  "An AI result is “unverified” until you have checked it.",
  "Irreversible actions only with a human’s confirmation.",
  "Keep a log of your work with the agent and disclose your use of AI honestly.",
];

export const enGrading: readonly GradingRow[] = [
  ["Problem Passport, analogues, hypothesis", 10, "Lesson 3"],
  ["Project context and agent work log", 10, "Lesson 8"],
  ["MVP and interim defence", 15, "Lesson 9"],
  ["Verification and testing report", 15, "Lesson 10"],
  ["Final prototype", 25, "Lesson 11"],
  ["Defence and understanding of the architecture", 10, "Lesson 12"],
  ["Pilot testing and proof of novelty", 15, "Lesson 14"],
];
