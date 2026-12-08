import type { Module } from "../types";
import { m4Deck } from "./m4-deck";
import { lesson1 } from "./m4-l1";

// Module 4 in Uzbek: lessons, module page and presentation.
export const m4: Module = {
  id: "m4",
  code: "M4",
  title: "Research & Publication",
  subtitle: "Ilmiy yoʻnalish: natijalar boʻyicha maqola",
  hours: 2,
  result: "Qoʻlyozma tuzilmasi, adabiyot qidiruvi protokoli, topshirish rejasi",
  deck: m4Deck,
  intro: [
    "Ishlaydigan prototip hali fan emas. Bu darsda maqolani loyihalaysiz: u qanday hissa qoʻshadi, qaysi savolga javob beradi, natija qanday usullar bilan olingan va uni qayerda nashr qilish kerak. Noldan yozishga toʻgʻri kelmaydi: Muammo pasporti, protokol va aprobatsiya hisoboti — boʻlimlarning tayyor qoralamalari.",
    "Keys oʻsha: yechimlarni tahlil qiluvchi agent. Undagi raqamlar shartli, misollardagi manbalar esa oʻylab topilgan va harflar bilan belgilangan: haqiqiy adabiyotni oʻzingiz topasiz va ochasiz.",
  ],
  lessons: [lesson1],
};
