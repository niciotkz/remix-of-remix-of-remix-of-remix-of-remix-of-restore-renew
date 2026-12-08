import type { StudioStep } from "../types";

// Uzbek version of src/content/m3-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m3Studio: Record<string, StudioStep[]> = {
  "m3-l1": [
    {
      example: [
        [
          "Gipoteza",
          "Yordamchi bilan oʻqituvchi 10 ta ishdan iborat toʻplamni 43 daqiqa oʻrniga 26 daqiqada tahlil qiladi, oʻtkazib yuborishlar 13% dan oshmaydi",
        ],
        ["Rad etish mezoni", "Vaqt 34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp"],
        [
          "Sxema",
          "Almashlab turiladigan oldin / keyin: 12 kishi, har biri oʻzi bilan solishtiriladi",
        ],
      ],
      fields: [
        {
          id: "trial-hypothesis",
          label: "Gipoteza va rad etish mezoni",
          hint: "Muammo pasportidan soʻzma-soʻz",
        },
        {
          id: "trial-design",
          label: "Aprobatsiya sxemasi",
          hint: "Qaysi biri va nega ishtirokchilaringiz soniga mos keladi",
        },
      ],
    },
    {
      example: [
        [
          "Mezonlar",
          "5–9-sinflarning matematika oʻqituvchilari, tajribasi kamida 1 yil, ishlab chiqishda qatnashmagan",
        ],
        [
          "Qayerdan qidirildi",
          "Tanishlar guruhidan emas, direktor oʻrinbosarlari orqali uchta maktabdan",
        ],
        [
          "Yigʻish",
          "15 kishi taklif qilindi, 13 tasi rozi boʻldi, 12 tasi kelib tugatdi. Rad javoblari sabablari bilan yozilgan",
        ],
      ],
      fields: [
        {
          id: "trial-criteria",
          label: "Tanlash mezonlari",
          hint: "Kim mos keladi va kim yoʻq, takliflardan oldin yozilgan",
        },
        {
          id: "trial-recruit",
          label: "Qayerdan qidirish va nechta kishini chaqirish",
          hint: "Qidiruv kanali va taxminan 20% zaxira",
        },
        {
          id: "trial-school",
          label: "Agar aprobatsiya maktabda boʻlsa: kelishuvlar",
          hint: "Universitet, direktor, oʻqituvchilar, ota-onalar — kim va qaysi hujjat bilan",
        },
      ],
    },
    {
      example: [
        [
          "Topshiriqlar",
          "10 tadan sintetik yechimdan iborat 2 ta toʻplam, har birida bir xil turdagi 5 ta joylashtirilgan xato",
        ],
        ["Yoʻriqnoma", "Bitta, yozma. Topshiriq paytida tadqiqotchi yordam bermaydi"],
        [
          "Oʻlchovlar",
          "Taymer boʻyicha vaqt, kalit boʻyicha oʻtkazib yuborishlar, 1–5 baho, 5 daqiqalik intervyu",
        ],
      ],
      fields: [
        {
          id: "trial-tasks",
          label: "Topshiriqlar va ular nimasi bilan teng qiymatli",
          hint: "Hajm, murakkablik, xatolar soni; real maʼlumotlarsiz",
        },
        {
          id: "trial-metrics",
          label: "Nimani, nima bilan va qachon oʻlchaysiz",
          hint: "Muammo pasportidagi asosiy va himoya metrikalari",
        },
        {
          id: "trial-classes",
          label: "Agar ishtirokchilar oʻquvchilar boʻlsa: sinflar",
          hint: "Parallel, qaysi biri nazorat sinfi, kirish testi, muddat",
        },
      ],
    },
    {
      example: [
        ["Maqsad", "Biz sizni emas, prototipni tekshiryapmiz"],
        [
          "Maʼlumotlar",
          "Vaqt va javoblarni I1–I12 kodlari ostida yozamiz, yechimlar oʻylab topilgan",
        ],
        ["Ixtiyoriylik", "Istalgan vaqtda tushuntirishsiz chiqib ketish mumkin"],
      ],
      fields: [
        {
          id: "trial-consent",
          label: "Rozilik shakli",
          hint: "Maqsad, topshiriq va vaqt, ixtiyoriylik, maʼlumotlar, aloqa",
        },
        {
          id: "trial-codes",
          label: "F.I.Sh. oʻrniga kodlar",
          hint: "Kodlarni qanday berasiz va «kod — ism» roʻyxati qayerda saqlanadi",
        },
      ],
    },
    {
      example: [
        [
          "Pilot",
          "Bitta oʻqituvchi xato sababini yozish kerakmi-yoʻqmi tushunmadi va taymerni toʻxtatishni unutdi",
        ],
        ["Tuzatishlar", "Yoʻriqnomaga misol qoʻshildi, vaqtni ikkinchi odam yozadi"],
        ["Qayd etish", "Protokol birinchi ishtirokchidan oldin repozitoriyga kommit qilindi"],
      ],
      fields: [
        {
          id: "trial-pilot",
          label: "Pilot nimani koʻrsatdi",
          hint: "Nima tushunarsiz yoki noqulay boʻldi va qanday tuzatdingiz",
        },
        {
          id: "trial-exclusion",
          label: "Istisno qilish qoidalari",
          hint: "Ishtirokchi maʼlumotlari qachon hisobga olinmaydi",
        },
        {
          id: "trial-fixed",
          label: "Qayd etish sanasi va usuli",
          hint: "Masalan, birinchi ishtirokchidan oldin Gitdagi kommit",
        },
      ],
    },
  ],
  "m3-l2": [
    {
      example: [
        [
          "Jadval",
          "I1–I12 kodlari ostida 12 qator: tartib, yordamchisiz va yordamchi bilan vaqt, oʻtkazib yuborishlar, baho",
        ],
        ["Noqulay holat", "I5 yordamchi bilan sekinroq: 35 → 38 daqiqa. Jadvalda qoldi"],
        ["Istisno qilinganlar", "Yoʻq: istisno qilish qoidasi bir marta ham ishlamadi"],
      ],
      fields: [
        {
          id: "data-table",
          label: "Maʼlumotlar jadvalingiz",
          hint: "Nechta ishtirokchi, qaysi ustunlar, faylga havola",
        },
        {
          id: "data-excluded",
          label: "Istisno qilinganlar va sabablar",
          hint: "Faqat protokoldagi qoida boʻyicha; agar yoʻq boʻlsa — shunday deb yozing",
        },
      ],
    },
    {
      example: [
        ["Oʻrtacha", "Yordamchisiz 43 daqiqa (35–53), yordamchi bilan 28 (24–38)"],
        ["Oʻzgarish", "(43 − 28) / 43 = 35%"],
        ["Yaxshilandi", "12 ishtirokchidan 11 tasi"],
      ],
      fields: [
        {
          id: "data-means",
          label: "Oʻrtacha va tarqoqlik",
          hint: "Oldin va keyin, minimum va maksimum bilan",
        },
        {
          id: "data-change",
          label: "Oʻzgarish va yaxshilanganlar soni",
          hint: "Foiz va nechta ishtirokchidan nechtasi",
        },
      ],
    },
    {
      example: [
        [
          "Asosiy metrika",
          "28 daqiqa: 26 daqiqalik maqsadga erishilmadi, 34 daqiqalik chegaradan oshilmadi",
        ],
        ["Himoya metrikalari", "13% chegarada oʻtkazib yuborishlar 10%, soʻrovlarda 0 ta ism"],
        ["Hukm", "Qisman samara"],
      ],
      fields: [
        {
          id: "data-verdict",
          label: "Rad etish mezoni boʻyicha hukm",
          hint: "Tasdiqlandi, qisman samara yoki rad etildi — va nega",
        },
        {
          id: "data-guards",
          label: "Himoya metrikalari",
          hint: "Meʼyorda qolishi kerak boʻlgan narsa yomonlashmadimi",
        },
      ],
    },
    {
      example: [
        [
          "Mavzular",
          "Iqtiboslar tekshiruvni tezlashtiradi — 12 tadan 9 tasi; soxta xavotirlar — 5 tasi; jadvalga ishonch yoʻq — 3 tasi",
        ],
        ["Muvaffaqiyatsizlik", "I5: «Men jadvalga ishonmadim va hammasini qaytadan tekshirdim»"],
        [
          "Tushuntirish",
          "Maqsaddan uzilishga ishonchsizlik sabab: oʻqituvchilar baribir yechimlarni qayta oʻqiydi",
        ],
      ],
      fields: [
        {
          id: "data-themes",
          label: "Intervyu mavzulari",
          hint: "Mavzu, nechta odamda uchraydi, bitta iqtibos",
        },
        {
          id: "data-failures",
          label: "Muvaffaqiyatsiz holatlar",
          hint: "Kim, nima boʻldi, bu nimani tushuntiradi",
        },
      ],
    },
    {
      example: [
        [
          "Yangilik",
          "Xatolar xaritasi boʻyicha sabab va anonimlik tasdiqlandi, tezlashish — qisman",
        ],
        ["Xulosa", "Vaqtning 43 daqiqadan 28 daqiqaga qisqarishi tendensiyasi kuzatildi (n = 12)"],
        [
          "Keyingi qadam",
          "Yechimning qaysi qadamlari va nega tekshirilganini koʻrsatish, keyin oʻlchovni takrorlash",
        ],
      ],
      fields: [
        {
          id: "data-novelty",
          label: "Yangilik haqidagi bayonot qismlarga boʻlib",
          hint: "Har bir qism: qanday tekshirildi va nima chiqdi",
        },
        {
          id: "data-conclusion",
          label: "Ehtiyotkor xulosa",
          hint: "Maʼlumotlardan kengroq emas, tanlanma hajmi bilan",
        },
        {
          id: "data-limits",
          label: "Cheklovlar va keyingi qadam",
          hint: "Tanlanma, tanlash, qisqalik, maʼlumotlar; nimani oʻzgartirasiz",
        },
      ],
    },
  ],
};
