import type { StudioStep } from "../types";

// Uzbek version of src/content/m1-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m1Studio: Record<string, StudioStep[]> = {
  "m1-l1": [
    {
      example: [
        [
          "1-muammo",
          "Matematika oʻqituvchisi oʻquvchilarning yozma yechimlarini qoʻlda tahlil qiladi: 10 ta ishdan iborat toʻplamga 40 daqiqa, haftasiga 12 ta toʻplam.",
        ],
        [
          "2-muammo",
          "Oʻqituvchi choraklik oʻzlashtirish hisobotini yigʻadi: chorakda bir marta bir necha soat.",
        ],
        [
          "3-muammo",
          "Oʻqituvchi oʻquvchining yakuniy bahosini oldindan aytishga urinadi: raqam yoʻq, soʻzdan olingan baho.",
        ],
      ],
      fields: [
        {
          id: "problem-1",
          label: "1-muammo",
          hint: "Kim → qanday vaziyatda → nimani yoʻqotadi → qancha → qanchalik tez-tez",
        },
        {
          id: "problem-2",
          label: "2-muammo",
          hint: "Xuddi shu formula boʻyicha. Aniq raqam yoʻq boʻlsa — baho qoʻying va uni belgilang",
        },
        { id: "problem-3", label: "3-muammo", hint: "Uchinchi variant solishtirish uchun kerak" },
      ],
    },
    {
      example: [
        [
          "Yechimlarni tahlil qilish",
          "Takrorlanish 2, narx 2, tuzilma 2, maʼlumotlar 1, tekshiriluvchanlik 2, xavfsizlik 1. Jami 12 dan 10: olamiz.",
        ],
        ["Choraklik hisobot", "Jami 12 dan 7: kam, chegara 9."],
        [
          "Baho bashorati",
          "Jami 12 dan 3 va maʼlumotlar hamda xavfsizlik boʻyicha nollar: voz kechamiz.",
        ],
      ],
      fields: [
        {
          id: "scores",
          label: "Uchta muammoning baholari",
          hint: "Har biri uchun: 0 dan 2 gacha 6 ta baho va yigʻindi",
        },
        {
          id: "leader",
          label: "Qaysi muammoni olasiz va nega",
          hint: "9 balldan boshlab va maʼlumotlar hamda xavfsizlik boʻyicha nolsiz",
        },
      ],
    },
    {
      example: [
        [
          "Holat haqida savol",
          "«Ishlarni oxirgi marta tahlil qilganingiz haqida aytib bering. Nimadan boshlandi? Qayerda qiynaldingiz?»",
        ],
        [
          "Narx haqida savol",
          "«Oxirgi tahlil qancha vaqt oldi? Xatoni oʻtkazib yuborsangiz nima boʻladi?»",
        ],
        ["Urinishlar haqida savol", "«Nimalarni sinab koʻrgansiz? Nega tashlab qoʻydingiz?»"],
        [
          "Kimni taklif qildik",
          "Ishlarni oʻzi tekshiradigan 7–9-sinflarning 5 nafar matematika oʻqituvchisi.",
        ],
      ],
      fields: [
        {
          id: "questions",
          label: "Sizning 7 ta savolingiz",
          hint: "Oʻtmish haqida, «boʻlarmidi» kabi shartli shakllarsiz va «SI», «agent» soʻzlarisiz",
        },
        {
          id: "invited",
          label: "Intervyuga kimni taklif qildingiz",
          hint: "Bu ishni oʻzi bajaradigan kamida 5 kishi. Ismlarsiz: rol va tajriba",
        },
      ],
    },
    {
      example: [
        ["Respondent", "Matematika oʻqituvchisi, 12 yillik staj, 7–9-sinflar."],
        [
          "Oxirgi holat",
          "Payshanba kuni 8 «B» sinfning nazorat ishini tahlil qildi: 10 ta ish, taxminan 40 daqiqa (soʻzidan).",
        ],
        ["Iqtibos", "«Avtotekshiruv xoch qoʻyadi, men baribir yechimni koʻz bilan oʻqiyman»."],
        ["Mening xulosam", "Vaqt mulohaza buzilgan qadamni qidirishga ketadi."],
      ],
      fields: [
        {
          id: "interview-1",
          label: "1-intervyu konspekti",
          hint: "Rol, oxirgi holat, vaqt, xato narxi, nimalarni sinab koʻrishgan, 2 ta iqtibos, sizning xulosangiz",
        },
        {
          id: "interview-2",
          label: "2-intervyu konspekti",
          hint: "Xuddi shu shablon boʻyicha. Iqtiboslar soʻzma-soʻz",
        },
        {
          id: "interview-3",
          label: "3-intervyu konspekti",
          hint: "Raqamlarni belgilang: «soʻzidan» yoki «oʻlchov»",
        },
      ],
    },
    {
      example: [
        [
          "5 ta «nima uchun»",
          "Tahlil uzoq → qoʻlda oʻqiladi → avtotekshiruv mulohazani emas, javobni koʻradi → tipik xatolar xaritasi hech qayerda yozilmagan → unga hech kim javob bermaydi.",
        ],
        [
          "JTBD",
          "«Yozma yechimlarni olganimda, mulohaza qayerda va nima uchun buzilganini darhol koʻrishni xohlayman, toki oʻsha kuniyoq oʻquvchiga keyingi qadamni bera olay».",
        ],
        [
          "Qaror",
          "Davom etamiz: uchala respondent ham yoʻqotishni oʻzi tasvirladi, raqamlarni va oʻz aylanma yechimlarini aytdi.",
        ],
      ],
      fields: [
        {
          id: "why",
          label: "Sizning «nima uchun» zanjiringiz",
          hint: "Shikoyatdan jarayondagi sababgacha. Har bir qadam yonida — buni qayerdan bilasiz",
        },
        {
          id: "jtbd",
          label: "Sizning JTBD",
          hint: "Qachonki [vaziyat], men [harakat]ni xohlayman, toki [natija]",
        },
        {
          id: "decision",
          label: "Sizning qaroringiz",
          hint: "Davom etamiz, ifodani oʻzgartiramiz yoki voz kechamiz. Iqtiboslar bilan asoslang",
        },
      ],
    },
  ],
  "m1-l2": [
    {
      example: [
        [
          "Kim va vaziyat",
          "7–9-sinflar matematika oʻqituvchisi oʻquvchining mulohazasi qaysi qadamda buzilganini qidiradi.",
        ],
        ["Yoʻqotishlar", "40 daqiqa × 12 toʻplam = haftasiga 8 soat (soʻzidan, 3 ta intervyu)."],
        [
          "Ildiz sabab",
          "Tipik xatolar xaritasi yozilmagan; avtotekshiruv mulohazani emas, javobni koʻradi.",
        ],
      ],
      fields: [
        {
          id: "card",
          label: "Sizning muammo kartochkangiz",
          hint: "Kim azob chekadi, vaziyat, hozir qanday, manbalari bilan yoʻqotishlar, sabab, dalillar, muvaffaqiyat",
        },
      ],
    },
    {
      example: [
        [
          "Problem Statement",
          "Matematika oʻqituvchisi yozma yechimlarni tahlil qilganda mulohaza qayerda buzilganini qoʻlda qidiradi, 10 ta ishdan iborat toʻplamga taxminan 40 daqiqa sarflaydi va 10 holatdan 1 tasida xato sababini oʻtkazib yuboradi.",
        ],
        [
          "HMW",
          "Oʻtkazib yuborilgan xato sabablari sonini oshirmasdan ishlarni tahlil qilish vaqtini qanday qisqartirish mumkin?",
        ],
      ],
      fields: [
        {
          id: "statement",
          label: "Sizning Problem Statement",
          hint: "Kim → qachon → nima xalaqit beradi → oqibat. Yechim soʻzlarisiz va raqam bilan",
        },
        {
          id: "hmw",
          label: "Sizning HMW",
          hint: "«Qanday qilib biz…»ning 3 ta variantini yozing va tanlanganini belgilang",
        },
      ],
    },
    {
      example: [
        ["Toʻgʻridan-toʻgʻri", "Matematika boʻyicha xorijiy SI-tyutor."],
        ["Bilvosita", "Testlarni kalit boʻyicha avtotekshirish, umumiy SI-chat."],
        ["Qoʻlda", "Excelda tipik xatolar jadvali, hamkasb-metodist."],
        ["Harakatsizlik", "Faqat javobga qarash, yechim jarayonini oʻqimaslik."],
      ],
      fields: [
        {
          id: "analogs",
          label: "Sizning analoglaringiz",
          hint: "3 turdagi kamida 5 ta analog. Har biri uchun: turi va qayerdan topdingiz",
        },
        {
          id: "protocol",
          label: "Qidiruv protokoli",
          hint: "Sana | Manba | Soʻrov | Topildi | Mos keldi | Xulosa",
        },
      ],
    },
    {
      example: [
        [
          "Mezonlar",
          "Tezlik, xato sababi, rus va qozoq tillari, xatolar xaritasi, maxfiylik: bularning hammasi intervyuda aytilgan.",
        ],
        [
          "Nima koʻrinadi",
          "Avtotekshiruv tez, lekin sababni koʻrmaydi. Metodist sababni koʻradi, lekin sekin.",
        ],
      ],
      fields: [
        {
          id: "matrix",
          label: "Sizning analoglar matritsangiz",
          hint: "Qatorlar — analoglar, ustunlar — intervyudagi mezonlar. Baholar: +, ±, −, ? va har birining manbasi",
        },
      ],
    },
    {
      example: [
        [
          "Oq dogʻ",
          "Oʻquvchilar ismlarini tashqariga uzatmasdan, xatolar xaritasi boʻyicha xato sabablarini tez tahlil qilish.",
        ],
        [
          "Iqtiboslar",
          "«Ishni chatga qoʻyib boʻlmaydi, unda bolaning ismi va sinfi bor»; «Darslik bitta, xatolar esa har bir sinfda oʻziga xos».",
        ],
      ],
      fields: [
        {
          id: "gap",
          label: "Sizning oq dogʻingiz",
          hint: "Hammada zaif, odamlarga muhim, kuchingiz yetadi. 2 ta iqtibos bilan tasdiqlang",
        },
        {
          id: "gap-risk",
          label: "Bu joy nega hali ham boʻsh",
          hint: "Javobni xavf sifatida yozing: uni aprobatsiya tekshiradi",
        },
      ],
    },
  ],
  "m1-l3": [
    {
      example: [
        ["Yangilik turi", "Yangi kombinatsiya va yangi cheklov."],
        [
          "Bayonot",
          "Qoʻlda tahlil va umumiy SI-chatlardan farqli oʻlaroq, yechim xato sababini tipik xatolar xaritasi boʻyicha aniqlaydi va modelga faqat anonimlashtirilgan matnni uzatadi.",
        ],
      ],
      fields: [
        {
          id: "novelty",
          label: "Sizning yangilik haqidagi bayonotingiz",
          hint: "[Analoglar]dan farqli oʻlaroq, bizning yechim [farq], bu [samara] imkonini beradi va bu [nima] bilan tasdiqlanadi",
        },
      ],
    },
    {
      example: [
        ["Kimga tegishli", "Huquqlar muallifda, xizmat topshirigʻi yoʻq."],
        [
          "Begona komponentlar",
          "Kutubxonalar MIT va Apache-2.0 litsenziyalari ostida, model API orqali, shartlar tekshirilgan.",
        ],
        ["Maʼlumotlar", "Oʻquvchilar maʼlumotlarisiz sintetik ishlar."],
      ],
      fields: [
        {
          id: "rights",
          label: "Huquqlar haqidagi 3 qatoringiz",
          hint: "Natija kimga tegishli; qaysi begona komponentlar va qanday shartlarda; qanday maʼlumotlar va ulardan foydalanish mumkinmi",
        },
      ],
    },
    {
      example: [
        [
          "Qanday oʻlchandi",
          "2 oʻqituvchi × 3 toʻplam = xatolar joylashtirilgan sintetik ishlarda 6 ta oʻlchov.",
        ],
        [
          "Natija",
          "38, 42, 47, 35, 44, 51 daqiqa. Oʻrtacha 43, tarqoqlik 35–51. 30 holatdan 4 tasida (13%) sabab topilmagan.",
        ],
      ],
      fields: [
        {
          id: "baseline-plan",
          label: "Oʻlchov rejasi",
          hint: "3 ta bir xil topshiriq, kalit, kamida 2 ishtirokchi, nimani va nima bilan oʻlchaysiz",
        },
        {
          id: "baseline",
          label: "Oʻlchov natijasi",
          hint: "Barcha qiymatlar, oʻrtacha, tarqoqlik va ishtirokchilar soni",
        },
      ],
    },
    {
      example: [
        [
          "Gipoteza",
          "Agent toʻplam tahlilini 43 daqiqadan 26 daqiqagacha qisqartiradi, oʻtkazib yuborishlar 13% dan oshmaydi, chunki u qadamni, xato sababini va keyingi topshiriqni oldindan belgilaydi.",
        ],
        [
          "Rad etish mezoni",
          "Agar vaqt 34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp boʻlsa, gipoteza notoʻgʻri.",
        ],
        [
          "Metrikalar",
          "Asosiy: toʻplamga ketadigan vaqt. Himoya: oʻtkazib yuborishlar; modelga soʻrovlardagi ismlar va sinflar.",
        ],
      ],
      fields: [
        {
          id: "hypothesis",
          label: "Sizning gipotezangiz",
          hint: "Biz ishonamizki, [kim] uchun [yechim] [metrika]ni [baza]dan [maqsad]gacha oʻzgartiradi, chunki [mexanizm]. Agar [chegara] boʻlsa, notoʻgʻri",
        },
        {
          id: "metrics",
          label: "Sizning metrikalaringiz",
          hint: "Bitta asosiy va 1–2 ta himoya: baza, maqsad, qanday oʻlchash",
        },
      ],
    },
    {
      example: [
        [
          "Keys pasporti",
          "Muammo, 3 ta intervyu, 6 ta analog va oq dogʻ, yangilik va huquqlar, 43 → 26 daqiqa gipotezasi va metrikalar: hammasi 1–2 sahifada.",
        ],
      ],
      fields: [
        {
          id: "passport",
          label: "Topshirishdan oldin nimani tugatish kerak",
          hint: "Chek-varaqdan oʻting va Pasportingizda nima yetishmasligini yozing",
        },
      ],
    },
  ],
};
