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

// Module 2 in Uzbek: lessons, module page and presentation.
export const m2: Module = {
  id: "m2",
  deck: m2Deck,
  code: "M2",
  title: "AI va AI Agent Literacy, Deployment & Presentation",
  subtitle: "9 bosqich: LLMdan tekshirilgan prototip, nashr va himoyagacha",
  hours: 18,
  result:
    "PASSPORT.md, AGENTS.md va jurnal, ishlaydigan MVP, verifikatsiya hisoboti, nashr qilingan prototip va yakuniy paket",
  intro: [
    "Bu yerda M1 modulidagi muammo ishlaydigan prototipga aylanadi. Dasturlashni bilish shart emas: kodni ishlab chiqish agenti yozadi, siz esa vazifa qoʻyasiz, natijani tekshirasiz va unga javob berasiz. Shuning uchun tartib quyidagicha: SI qanday tuzilgan, uning xavflari qanday, agent bilan qanday ishlash kerak, prototipni qanday yigʻish, tekshirish va koʻrsatish kerak. Modulda kursning 100 balidan 75 tasi bor: agent bilan ishlash jurnali, MVP, verifikatsiya hisoboti, yakuniy prototip va himoya.",
    "Oʻquv keysi oʻsha: SI-agent oʻquvchilar yechimlarini tahlil qiladi, endi esa biz uni quramiz. Keysdagi raqamlar va narxlar shartli. Har bir bosqichda siz xuddi shuni oʻz loyihangiz uchun qilasiz.",
  ],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9],
};
