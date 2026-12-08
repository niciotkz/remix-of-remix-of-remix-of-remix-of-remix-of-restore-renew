import type { StudioStep } from "../types";

// Uzbek version of src/content/m4-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m4Studio: Record<string, StudioStep[]> = {
  "m4-l1": [
    {
      example: [
        [
          "Hissa",
          "Tipik xatolarning aniq xaritasi boʻyicha tahlil modelga umumiy soʻrovga nisbatan oʻtkazib yuborilgan sabablar ulushini kamaytiradi",
        ],
        [
          "RQ",
          "Aniq xatolar xaritasi rus tilidagi matematika yechimlarini tahlil qilishda modelga umumiy soʻrovga nisbatan oʻtkazib yuborilgan sabablar ulushini qanchalik oʻzgartiradi?",
        ],
        ["Maqola turi", "Pilot tadqiqot: 12 oʻqituvchi, sintetik ishlar"],
      ],
      fields: [
        {
          id: "contribution",
          label: "Hissa (uchtadan koʻp emas)",
          hint: "Endi nima maʼlum; prototip nomisiz tekshiring",
        },
        {
          id: "rq",
          label: "Tadqiqot savoli",
          hint: "[Aralashuv] [baza]ga nisbatan [sharoit]da [kim] uchun [metrika]ni qanday oʻzgartiradi?",
        },
        {
          id: "paper-type",
          label: "Maqola turi",
          hint: "Pilot, keys, metodik yoki sharh — va nega",
        },
      ],
    },
    {
      example: [
        [
          "Protokol",
          "Google Scholar va CyberLeninka: 120 ta topildi → nomi boʻyicha 34 ta → annotatsiyasi boʻyicha 12 ta → 10 tasi oʻqildi",
        ],
        ["Sintez", "A vaqtni oʻlchagan, B — odamlarsiz sifatni, C — oʻlchovlarsiz ishonchsizlikni"],
        [
          "Boʻshliq",
          "Aniq xatolar xaritasining oʻqituvchi ishidagi oʻtkazib yuborishlarga taʼsiri oʻrganilmagan",
        ],
      ],
      fields: [
        {
          id: "search",
          label: "Qidiruv protokoli",
          hint: "Bazalar, soʻrovlar, sanalar, nechtasi topildi va tanlandi",
        },
        {
          id: "synthesis",
          label: "Sintez jadvali: birinchi 5 ta manba",
          hint: "Manba | usul | natija | cheklov | RQ bilan bogʻliqlik",
        },
        {
          id: "gap",
          label: "Bitta iborada boʻshliq",
          hint: "Jadvalingizdagi ishlar nimani oʻrganmagan",
        },
      ],
    },
    {
      example: [
        [
          "Takrorlanuvchanlik",
          "Model va versiya, ishga tushirish sanasi, toʻliq prompt, 20 ta ishdan iborat sintetik toʻplam",
        ],
        ["Ablyatsiya", "Xatolar xaritasisiz: Recall 90% → 67%; anonimlashtirishsiz: 93%"],
        ["Tahdidlar", "Oʻrganish samarasi, 12 oʻqituvchi, vaqt ≠ sifat, kichik tanlanma"],
      ],
      fields: [
        {
          id: "reproduce",
          label: "Takrorlanuvchanlik uchun nimani yozasiz",
          hint: "Model, versiya, sana, prompt, maʼlumotlar, baseline",
        },
        {
          id: "ablation",
          label: "Ablyatsiya rejasi",
          hint: "Qaysi komponentni, qaysi toʻplamda oʻchirasiz, nimani solishtirasiz",
        },
        {
          id: "validity",
          label: "Validlikka tahdidlar",
          hint: "Ichki, tashqi, konstrukt, statistik — va nima qilingan",
        },
      ],
    },
    {
      example: [
        [
          "Methods",
          "Almashlab turiladigan oldin / keyin sxemasi, 12 oʻqituvchi, 2 ta toʻplam, prototip va versiyasi koʻrsatilgan model",
        ],
        ["Results", "43 → 28 daqiqa (n = 12), oʻtkazib yuborishlar 13% → 10%, intervyu mavzulari"],
        ["Discussion", "Qisman samara; uzilishni ishonchsizlik tushuntiradi; tanlanma kichik"],
      ],
      fields: [
        {
          id: "imrad",
          label: "IMRaD skeleti",
          hint: "Introduction, Methods, Results, Discussion uchun 3–5 tadan tezis",
        },
        {
          id: "ai-statement",
          label: "SIdan foydalanish haqida bayonot",
          hint: "Vosita, versiya, nima uchun, muallif masʼuliyati",
        },
      ],
    },
    {
      example: [
        [
          "1-nashr maydoni",
          "Qozogʻiston nashrlari roʻyxatidagi jurnal, ISSN boʻyicha topilgan, sayti roʻyxatdagi havola orqali ochilgan",
        ],
        ["2-nashr maydoni", "Universitetning talabalar konferensiyasi: birinchi qayta aloqa"],
        [
          "Muhofaza",
          "Patent rejalashtirilmagan: agent — dastur, tijoratlashtirish markazi bilan hal qilingan",
        ],
      ],
      fields: [
        {
          id: "venues",
          label: "2 ta nashr maydoni va qanday tekshirdingiz",
          hint: "Scopus, WoS, Qozogʻiston roʻyxati, DOAJ, yirtqichlik belgilari",
        },
        {
          id: "protection",
          label: "Nashrdan oldin muhofaza",
          hint: "Kerakmi va tijoratlashtirish markazi bilan nima hal qildingiz",
        },
      ],
    },
  ],
};
