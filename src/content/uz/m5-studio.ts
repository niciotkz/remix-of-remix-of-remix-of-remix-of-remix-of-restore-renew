import type { StudioStep } from "../types";

// Uzbek version of src/content/m5-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m5Studio: Record<string, StudioStep[]> = {
  "m5-l1": [
    {
      example: [
        ["Foydalanuvchi", "Matematika oʻqituvchisi: vaqtni tejaydimi, jadvalga ishonish mumkinmi"],
        ["Xaridor", "Xususiy maktab direktori: obuna oʻzini oqlaydimi"],
        ["Taʼsir qiluvchi", "Direktor oʻrinbosari: oʻquvchilar maʼlumotlari sizib chiqmaydimi"],
      ],
      fields: [
        {
          id: "roles",
          label: "Foydalanuvchi, xaridor, taʼsir qiluvchi",
          hint: "Ular loyihangizda kim va har biri uchun nima muhim",
        },
      ],
    },
    {
      example: [
        ["Tanlov", "1–3 ta matematika oʻqituvchisi bor xususiy maktablar va oʻquv markazlari"],
        ["Nega", "Ogʻriq oʻtkir, byudjet bor, tanish oʻqituvchilar orqali kirish mumkin"],
        ["Keyinroq", "Maktablar tarmoqlari: uzoq xaridlar va oʻz IT xizmatlari"],
      ],
      fields: [
        {
          id: "segment",
          label: "Birinchi segment va nega",
          hint: "Ogʻriq, byudjet, kirish — uchalasi ham «ha»mi?",
        },
      ],
    },
    {
      example: [
        ["Qiymat", "15 daqiqa × 52 ta toʻplam = 13 soat × 5 000 ₸ = oyiga 65 000 ₸ foyda"],
        ["Model", "Toʻplamlar limiti bilan oyiga 25 000 ₸ lik obuna"],
        [
          "Canvas",
          "Muammo va yechim M1 va M3 bilan tasdiqlangan; kanallar va daromadlar — gipotezalar",
        ],
      ],
      fields: [
        {
          id: "value",
          label: "Qiymat taklifi",
          hint: "[Muammo]si bor [segment] uchun mahsulot [analog]dan farqli oʻlaroq [raqamlardagi foyda] beradi",
        },
        {
          id: "pricing",
          label: "Toʻlov modeli",
          hint: "Obuna, foydalanish uchun, litsenziya; marjani qanday himoya qilasiz",
        },
        {
          id: "canvas",
          label: "Lean Canvas",
          hint: "9 ta blok; maʼlumotlar tasdiqlagan narsalarni belgilang",
        },
      ],
    },
    {
      example: [
        ["TAM", "8 000 maktab × 25 000 ₸ × 12 = 2,4 mlrd ₸"],
        ["SAM", "Olmaota va Astanadagi 1 500 ta xususiy maktab = 450 mln ₸"],
        ["SOM", "1–3 yilda 75 ta maktab = 22,5 mln ₸: venchur emas, kichik biznes"],
      ],
      fields: [
        {
          id: "market",
          label: "Pastdan yuqoriga TAM / SAM / SOM",
          hint: "Mijozlar × narx × chastota, har bir raqamning manbasi bor",
        },
      ],
    },
    {
      example: [
        ["1-savol", "Hozir ishlarni qanday tekshirasiz va bu maktabga qanchaga tushadi?"],
        [
          "2-savol",
          "Oʻqituvchilar uchun oxirgi marta qaysi servisni va qaysi byudjetdan sotib olgansiz?",
        ],
        ["3-savol", "Kim hal qilgan va xaridni kim toʻxtatishi mumkin edi?"],
      ],
      fields: [
        {
          id: "buyer-questions",
          label: "Xaridorga savollar",
          hint: "Kelajak haqida emas, oʻtgan xaridlar, byudjet va jarayon haqida",
        },
      ],
    },
  ],
  "m5-l2": [
    {
      example: [
        ["Soʻrovlar", "52 ta toʻplam × 0,08 $ × 500 ₸ = 2 080 ₸"],
        ["Boshqalar", "Hosting va qoʻllab-quvvatlash 920 ₸"],
        ["COGS", "Bir mijozga oyiga 3 000 ₸"],
      ],
      fields: [
        {
          id: "cogs",
          label: "Bitta vazifa va mijoz COGSi",
          hint: "Manbasi va sanasi bilan soʻrov narxi, hosting, qoʻllab-quvvatlash",
        },
      ],
    },
    {
      example: [
        ["Marja", "(25 000 − 3 000) / 25 000 = 88%"],
        ["LTV / CAC", "264 000 / 60 000 = 4,4"],
        ["Faol mijoz", "500 ta toʻplam: marja 16%, limit kerak"],
      ],
      fields: [
        {
          id: "unit-economics",
          label: "Marja, CAC, LTV",
          hint: "Formulalar va farazlar: hayot muddati va CAC qayerdan",
        },
        {
          id: "heavy-user",
          label: "Eng faol mijoz",
          hint: "Uning marjasi qancha va qanday limit kiritasiz",
        },
      ],
    },
    {
      example: [
        ["Hozir", "Pilot: 1 ta maktab, pullik"],
        ["Keyingi pogʻona", "Bir oydan keyin obunani uzaytirish"],
        ["Himoya", "Xatolar xaritalari kutubxonasi va jamoadagi oʻqituvchi"],
      ],
      fields: [
        {
          id: "traction",
          label: "Talab pogʻonasi va keyingi qadam",
          hint: "Odamlar nima deganini emas, nima qilganini",
        },
        {
          id: "moat",
          label: "Koʻchirishdan himoya",
          hint: "Maʼlumotlar, soha qoidalari, integratsiyalar, jamoa — prompt emas",
        },
      ],
    },
    {
      example: [
        [
          "Muammo",
          "Oʻqituvchi toʻplamga 43 daqiqa sarflaydi va sabablarning 13% ini oʻtkazib yuboradi",
        ],
        ["Traction", "Aprobatsiya: 43 → 28 daqiqa; 3 ta niyat xati"],
        ["Soʻrov", "90 kunga 600 000 ₸: pilotlar va birinchi maktablarni jalb qilish"],
      ],
      fields: [
        {
          id: "pitch",
          label: "Slaydlar boʻyicha pitch-dek",
          hint: "10–12 ta slayd: muammo, yechim, farq, bozor, model, traction, raqobatchilar, jamoa, reja, soʻrov",
        },
        {
          id: "team",
          label: "Jamoadagi kelishuvlar",
          hint: "Ulushlar, rollar, vesting, hamkor ketsa nima boʻladi",
        },
      ],
    },
    {
      example: [
        ["1-oʻtkazish", "4 daqiqa 10 soniya, soʻrov unutildi"],
        ["Tinglovchining savoli", "«Agar maktab uzaytirmasa-chi?»"],
        ["2-oʻtkazish", "2 daqiqa 55 soniya, soʻrov oxirgi slaydda"],
      ],
      fields: [
        {
          id: "rehearsal",
          label: "Mashq va fikr-mulohazalar",
          hint: "Vaqt, tinglovchilar nimani eslab qolgani, noqulay savollar va javoblar",
        },
      ],
    },
  ],
  "m5-l3": [
    {
      example: [
        ["Roʻyxatdan oʻtish", "ИП — maktab pilot uchun toʻlaganda"],
        ["Maqom", "Hozircha kerak emas: daromad hali IT-mahsulotdan emas"],
        ["Dastur", "Akselerator: murabbiylar va maktablarga chiqish kerak"],
      ],
      fields: [
        {
          id: "decisions",
          label: "Uchta qarordan qaysilari hozir kerak",
          hint: "Roʻyxatdan oʻtish, maqom, dastur — va har birining triggeri",
        },
      ],
    },
    {
      example: [
        ["Usul", "Xususiy maktablar uchun obunali startap"],
        ["TRL", "6: prototip oʻqituvchilar bilan aprobatsiyadan oʻtgan"],
        ["Tasdiq", "Aprobatsiya hisoboti va M4 modulidagi maqola"],
      ],
      fields: [
        {
          id: "path",
          label: "Tijoratlashtirish usuli",
          hint: "Litsenziya, huquqlarni berish, startap yoki oʻz ishlab chiqarishi — va nega",
        },
        {
          id: "trl",
          label: "TRL va u nima bilan tasdiqlangan",
          hint: "Faqat mezonlari toʻliq bajarilgan daraja",
        },
      ],
    },
    {
      example: [
        ["Eng kuchli", "Dolzarblik va salohiyat: 9 dan 6"],
        ["Eng zaif", "Hammoliyalashtirish 1, moliyaviy reja 3"],
        ["Xulosa", "Birinchi 30 kun — hamkor, niyat xatlari va smeta"],
      ],
      fields: [
        {
          id: "criteria",
          label: "8 ta mezon boʻyicha oʻz-oʻzini baholash",
          hint: "1–9 baho va har biri nima bilan tasdiqlangani",
        },
      ],
    },
    {
      example: [
        ["Kod", "Muallif, Git tarixi va agent jurnali"],
        ["Kutubxonalar", "MIT litsenziyalari, litsenziyalar jadvali"],
        ["Maktabning xatolar xaritasi", "Mijoz, pilot shartnomasi boʻyicha, faqat uning uchun"],
      ],
      fields: [
        {
          id: "rights",
          label: "Huquqlar reyestri",
          hint: "Material | egasi | asos | cheklovlar | dalil",
        },
        {
          id: "office",
          label: "Tijoratlashtirish markazining javoblari",
          hint: "Huquqlar kimda, muhofaza kerakmi, qaysi TRLni tasdiqlashadi",
        },
      ],
    },
    {
      example: [
        ["Dastur", "Astana Hub akseleratori: talablar havola va sana bilan yozib chiqilgan"],
        ["Ariza pasporti", "Tahlil vaqti hamma joyda 43 → 28 daqiqa, bitta manba — M3 hisoboti"],
        ["Reja", "1–30: 3 ta xat; 31–60: pullik pilot; 61–90: 3 ta obuna"],
      ],
      fields: [
        {
          id: "program",
          label: "Dastur va uning talablari",
          hint: "Har bir talab → rasmiy sahifa → sana → hujjat",
        },
        {
          id: "plan-90",
          label: "90 kunlik reja",
          hint: "Har bir davr uchun maqsad, metrika, byudjet va toʻxtash mezoni",
        },
      ],
    },
  ],
};
