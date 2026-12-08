import type { Module } from "../types";
import { m2Deck } from "./m2-deck";
import { lesson1 } from "./m2-l1";
import { lesson2 } from "./m2-l2";
import { lesson3 } from "./m2-l3";
import { lesson4 } from "./m2-l4";
import { lesson5 } from "./m2-l5";
import { lesson6 } from "./m2-l6";
import { lesson7 } from "./m2-l7";
import { lesson8 } from "./m2-l8";
import { lesson9 } from "./m2-l9";

// Module 2 in English: lessons, module page and presentation.
export const m2: Module = {
  id: "m2",
  deck: m2Deck,
  code: "M2",
  title: "AI and AI Agent Literacy, Deployment & Presentation",
  subtitle: "9 stages: from LLMs to a tested prototype, publication and defence",
  hours: 18,
  result:
    "PASSPORT.md, AGENTS.md and the log, a working MVP, a verification report, a published prototype and the final package",
  intro: [
    "Here the problem from M1 turns into a working prototype. You don’t need to know how to program: a coding agent writes the code, while you set the tasks, check the result and answer for it. Hence the order: how AI works, what its risks are, how to work with an agent, and how to build, test and show a prototype. The module carries 75 of the course’s 100 points: the agent work log, the MVP, the verification report, the final prototype and the defence.",
    "The running case is the same: an AI agent reviews students’ solutions, and now we build it. The numbers and prices in the case are illustrative. At each stage you do the same for your own project.",
  ],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9],
};
