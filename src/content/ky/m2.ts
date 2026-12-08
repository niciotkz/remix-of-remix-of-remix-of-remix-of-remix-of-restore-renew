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

// Module 2 in Kyrgyz: lessons, module page and presentation.
export const m2: Module = {
  id: "m2",
  deck: m2Deck,
  code: "М2",
  title: "AI жана AI Agent Literacy, Deployment & Presentation",
  subtitle: "9 этап: LLMден текшерилген прототипке, жарыялоого жана коргоого чейин",
  hours: 18,
  result:
    "PASSPORT.md, AGENTS.md жана журнал, иштеген MVP, верификация отчету, жарыяланган прототип жана жыйынтыктоочу пакет",
  intro: [
    "Бул жерде М1 модулундагы көйгөй иштеген прототипке айланат. Программалоону билүү шарт эмес: кодду иштеп чыгуу агенти жазат, ал эми сиз тапшырма коёсуз, натыйжаны текшересиз жана ага жооп бересиз. Ошондуктан тартип мындай: ЖИ кантип түзүлгөн, анын тобокелдиктери кандай, агент менен кантип иштөө керек, прототипти кантип чогултуу, текшерүү жана көрсөтүү керек. Модулда курстун 100 баллынын 75и бар: агент менен иштөө журналы, MVP, верификация отчету, жыйынтыктоочу прототип жана коргоо.",
    "Окуу кейси ошол эле: ЖИ-агент окуучулардын чыгарылыштарын талдайт, эми биз аны курабыз. Кейстеги сандар жана баалар шарттуу. Ар бир этапта сиз так ушуну өз долбооруңуз үчүн жасайсыз.",
  ],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9],
};
