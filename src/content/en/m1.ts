import type { Module } from "../types";
import { m1Deck } from "./m1-deck";
import { lesson1 } from "./m1-l1";
import { lesson2 } from "./m1-l2";
import { lesson3 } from "./m1-l3";

// Module 1 in English: lessons, module page and presentation.
export const m1: Module = {
  id: "m1",
  deck: m1Deck,
  code: "M1",
  title: "Problem Discovery & Innovation",
  subtitle: "Problem → analogues → novelty → hypothesis",
  hours: 6,
  result: "Problem Passport, analogue matrix, novelty statement, hypothesis with metrics",
  intro: [
    "The module answers one question: is your project worth building at all. Over three lessons you gather evidence — from conversations with real people to a hypothesis with numbers. The result is a 1–2 page Problem Passport: 10 points, due in week 2. Everything after rests on it: in M2 you build an agent for this problem, and in M3 you test this hypothesis on people.",
    "One running case goes through all the lessons: an AI agent for a maths teacher that doesn’t just generate tasks but finds errors in a student’s reasoning, names the cause of the misunderstanding and picks the next learning step. The numbers and scores in the case are illustrative. It shows what a finished result looks like, while you work on your own project.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
