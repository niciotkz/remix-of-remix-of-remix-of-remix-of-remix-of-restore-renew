import type { Module } from "../types";
import { m3Deck } from "./m3-deck";
import { lesson1 } from "./m3-l1";
import { lesson2 } from "./m3-l2";

// Module 3 in Uzbek: lessons, module page and presentation.
export const m3: Module = {
  id: "m3",
  code: "M3",
  title: "Validation (aprobatsiya)",
  subtitle: "Real odamlardagi foyda va yangilikni tekshirish",
  hours: 4,
  result: "Yangilik haqidagi bayonot tekshirilgan aprobatsiya hisoboti",
  deck: m3Deck,
  intro: [
    "10-darsdagi testlar tizim ishlashini koʻrsatdi. Endi kursning asosiy savoli: u real sharoitda real odamlarga yordam beradimi? Siz M1 modulidagi gipotezani 10–20 ishtirokchida tekshirasiz va natija qanday boʻlishidan qatʼi nazar, uni halol bayon qilasiz. Yakuni — aprobatsiya hisoboti: 15 ball, 14-hafta.",
    "Oʻquv keysi oʻsha: yechimlarni tahlil qiluvchi agent va «43 daqiqadan 26 daqiqaga» gipotezasi. Keysdagi barcha raqamlar shartli. U muvaffaqiyatlarni ham, muvaffaqiyatsizliklarni ham koʻrsatadi, chunki haqiqiy maʼlumotlarda ikkalasi ham boʻladi.",
  ],
  lessons: [lesson1, lesson2],
};
