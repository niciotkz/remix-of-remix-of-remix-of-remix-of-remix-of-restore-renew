import type { Module } from "../types";
import { m5Deck } from "./m5-deck";
import { lesson1 } from "./m5-l1";
import { lesson2 } from "./m5-l2";
import { lesson3 } from "./m5-l3";

// Module 5 in English: lessons, module page and presentation.
export const m5: Module = {
  id: "m5",
  code: "M5",
  title: "Venture Building, Launch & Acceleration",
  subtitle:
    "Startup track: market, model, economics, pitch, commercialisation, launch and a 90-day plan",
  hours: 6,
  result:
    "Lean Canvas, unit economics, a pitch deck, an assessment against commercialisation criteria, a launch passport and a 90-day plan",
  deck: m5Deck,
  intro: [
    "This is the startup track: how to turn a tested prototype into a business people pay for. You will work out who the buyer is, how much can be earned, whether there is real demand, who owns the rights and how to put it all on a proper footing under Kazakhstan’s rules.",
    "The case is the same: the solution-review agent. Its numbers and prices are illustrative, while yours must rest on interviews and official statistics. Not every project needs to become a company, and an honest conclusion that “there is no market” is valuable too.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
