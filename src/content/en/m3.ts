import type { Module } from "../types";
import { m3Deck } from "./m3-deck";
import { lesson1 } from "./m3-l1";
import { lesson2 } from "./m3-l2";

// Module 3 in English: lessons, module page and presentation.
export const m3: Module = {
  id: "m3",
  code: "M3",
  title: "Validation (pilot testing)",
  subtitle: "Usefulness on real people and a test of the novelty",
  hours: 4,
  result: "A pilot report with a test of the novelty statement",
  deck: m3Deck,
  intro: [
    "The tests in lesson 10 showed that the system works. Now the course’s main question: does it help real people in real conditions? You test the hypothesis from M1 on 10–20 participants and report the result honestly, whatever it turns out to be. The outcome is a pilot report: 15 points, week 14.",
    "The running case is the same: the solution-review agent and the hypothesis “from 43 to 26 minutes”. All numbers in the case are illustrative. It shows both successes and failures, because real data will contain both.",
  ],
  lessons: [lesson1, lesson2],
};
