import type { Module } from "../types";
import { m1Deck } from "./m1-deck";
import { lesson1 } from "./m1-l1";
import { lesson2 } from "./m1-l2";
import { lesson3 } from "./m1-l3";

// Module 1 in Uzbek (Latin script): lessons, module page and presentation.
export const m1: Module = {
  id: "m1",
  deck: m1Deck,
  code: "M1",
  title: "Problem Discovery & Innovation",
  subtitle: "Muammo → analoglar → yangilik → gipoteza",
  hours: 6,
  result:
    "Muammo pasporti, analoglar matritsasi, yangilik haqidagi bayonot, metrikalarga ega gipoteza",
  intro: [
    "Modul bitta savolga javob beradi: loyihangizni umuman qurishga arziydimi. Uchta darsda siz dalillar yigʻasiz — tirik odamlar bilan suhbatlardan raqamli gipotezagacha. Natija — 1–2 sahifalik Muammo pasporti: 10 ball, 2-haftada topshiriladi. Keyingi hamma narsa unga tayanadi: M2 modulida shu muammo uchun agent qurasiz, M3 modulida esa bu gipotezani odamlarda tekshirasiz.",
    "Barcha darslar boʻylab bitta oʻquv keysi oʻtadi: matematika oʻqituvchisi uchun SI-agent. U shunchaki topshiriqlar yaratmaydi, balki oʻquvchi mulohazasidagi xatolarni aniqlaydi, tushunmaslik sababini belgilaydi va taʼlimning keyingi qadamini tanlaydi. Keysdagi raqamlar va baholar shartli. U tayyor natija qanday koʻrinishini koʻrsatadi, siz esa oʻz loyihangiz ustida ishlaysiz.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
