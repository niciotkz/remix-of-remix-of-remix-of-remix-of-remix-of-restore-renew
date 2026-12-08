// The course-wide pieces in Uzbek (Latin script): learning tracks, safety rules and the grading table.
import type { GradingRow, Track } from "../types";

export const uzTracks: readonly Track[] = [
  {
    id: "full",
    title: "Toʻliq kurs",
    short: "Barcha 5 modul",
    audience: "Butun yoʻlni bosib oʻtmoqchi boʻlganlar uchun: muammodan maqola va startapgacha",
    description:
      "Barcha 18 dars: muammo, SI-agent bilan prototip, aprobatsiya, ilmiy maqola va tijoratlashtirish.",
    moduleIds: ["m1", "m2", "m3", "m4", "m5"],
    focus: {},
  },
  {
    id: "science",
    title: "Ilmiy trek",
    short: "Prototip → aprobatsiya → maqola",
    audience: "Magistrantlar, doktorantlar va nashr tayyorlayotgan barcha uchun",
    description:
      "1–4-modullar: SI-agent bilan prototip, halol aprobatsiya va uning natijalari boʻyicha ilmiy maqola qoʻlyozmasi.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {},
  },
  {
    id: "startup",
    title: "Startap-trek",
    short: "Prototip → bozor → pitch",
    audience: "Prototipni mahsulotga aylantirmoqchi boʻlganlar uchun",
    description:
      "1–3 va 5-modullar: prototip, aprobatsiya, biznes-model, unit-iqtisodiyot, pitch va ishga tushirish rejasi.",
    moduleIds: ["m1", "m2", "m3", "m5"],
    focus: {},
  },
  {
    id: "faculty",
    title: "Oʻqituvchilar treki",
    short: "Oʻqituvchilar uchun",
    audience: "OTM oʻqituvchilari va xodimlari uchun",
    description:
      "1–4-modullar oʻqitish vazifalari orqali: oʻquv jarayonidagi muammo, oʻz kursingiz uchun prototip, talabalarda aprobatsiya va nashr.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {
      m1: "Muammoni oʻz oʻquv jarayoningizdan qidiring: ishlarni tekshirish, fikr-mulohaza, materiallar tayyorlash.",
      m2: "Prototipni oʻz kursingiz yoki kafedrangiz uchun yigʻing. Talabalar maʼlumotlari — faqat anonimlashtirilgan holda.",
      m3: "Aprobatsiyani oʻz talabalaringiz yoki hamkasblaringizda ularning roziligi bilan oʻtkazing va avvalgi holat bilan solishtiring.",
      m4: "Natijani pedagogik tadqiqot sifatida eʼlon qiling: tartib, tanlanma, etika.",
    },
  },
];

export const uzSafetyRules = [
  "Ilovada ham, agent bilan chatda ham faqat anonimlashtirilgan yoki sintetik maʼlumotlar.",
  "Kalitlar, parollar va ulanish satrlari — faqat muhit oʻzgaruvchilarida.",
  "Agentga faqat kerakli repozitoriyga kirish huquqi beriladi (minimal huquqlar).",
  "SI natijasi siz uni tekshirmaguningizcha «tekshirilmagan» hisoblanadi.",
  "Qaytarib boʻlmaydigan amallar — faqat inson tasdigʻi bilan.",
  "Agent bilan ishlash jurnalini yuriting va SIdan foydalanganingizni halol oshkor qiling.",
];

export const uzGrading: readonly GradingRow[] = [
  ["Muammo pasporti, analoglar, gipoteza", 10, "3-dars"],
  ["Loyiha konteksti va agent bilan ishlash jurnali", 10, "8-dars"],
  ["MVP va oraliq himoya", 15, "9-dars"],
  ["Verifikatsiya va testlash hisoboti", 15, "10-dars"],
  ["Yakuniy prototip", 25, "11-dars"],
  ["Himoya va arxitekturani tushunish", 10, "12-dars"],
  ["Aprobatsiya va yangilikni tasdiqlash", 15, "14-dars"],
];
