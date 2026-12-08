import type { Module } from "../types";
import { m5Deck } from "./m5-deck";
import { lesson1 } from "./m5-l1";
import { lesson2 } from "./m5-l2";
import { lesson3 } from "./m5-l3";

// Module 5 in Uzbek: lessons, module page and presentation.
export const m5: Module = {
  id: "m5",
  code: "M5",
  title: "Venture Building, Launch & Acceleration",
  subtitle:
    "Startap yoʻnalishi: bozor, model, iqtisodiyot, pitch, tijoratlashtirish, ishga tushirish va 90 kunlik reja",
  hours: 6,
  result:
    "Lean Canvas, yunit-iqtisodiyot, pitch-dek, tijoratlashtirish mezonlari boʻyicha baho, ishga tushirish pasporti va 90 kunlik reja",
  deck: m5Deck,
  intro: [
    "Bu startap yoʻnalishi: tekshirilgan prototipni pul toʻlanadigan ishga qanday aylantirish. Xaridor kim, bundan qancha pul ishlash mumkin, amalda talab bormi, huquqlar kimga tegishli va bularning barchasini Qozogʻiston qoidalari boʻyicha qanday rasmiylashtirishni tushunib olasiz.",
    "Keys oʻsha: yechimlarni tahlil qiluvchi agent. Raqamlar va narxlar shartli, sizniki esa intervyular va rasmiy statistikaga tayanishi kerak. Har bir loyiha kompaniyaga aylanishi shart emas va «bozor yoʻq» degan halol xulosa ham qimmatli.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
