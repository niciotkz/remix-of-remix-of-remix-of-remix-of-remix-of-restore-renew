import type { Module } from "../types";
import { m4Deck } from "./m4-deck";
import { lesson1 } from "./m4-l1";

// Module 4 in English: lessons, module page and presentation.
export const m4: Module = {
  id: "m4",
  code: "M4",
  title: "Research & Publication",
  subtitle: "Research track: an article on the results",
  hours: 2,
  result: "Manuscript structure, a literature search protocol, a submission plan",
  deck: m4Deck,
  intro: [
    "A working prototype isn’t yet science. In this lesson you design an article: what contribution it makes, which question it answers, by what methods the result was obtained and where to publish it. You won’t have to write from scratch: the Problem Passport, the protocol and the pilot report are already drafts of its sections.",
    "The case is the same: the solution-review agent. Its numbers are illustrative, and the sources in the examples are fictional and labelled with letters: you will find and open the real literature yourself.",
  ],
  lessons: [lesson1],
};
