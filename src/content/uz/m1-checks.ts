import type { QuizItem } from "../types";

// Uzbek version of src/content/m1-checks.ts: one quick question for every step of a lesson.
export const m1Checks: Record<string, QuizItem[]> = {
  "m1-l1": [
    {
      q: "Bulardan qaysi biri gʻoya emas, muammo sifatida yozilgan?",
      options: [
        "Maktab uchun chat-bot",
        "Sinf rahbari haftasiga 3 soat ota-onalarning javoblarini uchta chatdan yigʻadi",
        "Oʻqituvchilar uchun aqlli yordamchi",
      ],
      correct: 1,
      why: "Kim, vaziyat, yoʻqotish va raqam bor. Qolganlari — gʻoyalar: ular nimani tuzatishi noaniq.",
    },
    {
      q: "Muammo 12 dan 11 ball oldi, lekin «Maʼlumotlar» mezoni boʻyicha unda 0. Nima qilish kerak?",
      options: [
        "Olish: yigʻindi chegaradan yuqori",
        "1 qoʻyib, davom etish",
        "Voz kechish: maʼlumotlar boʻyicha nol har qanday yigʻindida ham chiqarib tashlaydi",
      ],
      correct: 2,
      why: "Misollarsiz loyihani tekshirib boʻlmaydi, shuning uchun maʼlumotlar boʻyicha nol — toʻxtatish mezoni.",
    },
    {
      q: "Qaysi savol xushmuomalalik emas, fakt beradi?",
      options: [
        "Ishlarni oxirgi marta tahlil qilish qancha vaqt oldi?",
        "Bunday servis bilan sizga qulay boʻlarmidi?",
        "Bu siz uchun katta muammomi?",
      ],
      correct: 0,
      why: "Oʻtmishdagi aniq holat haqidagi savol fakt beradi. Fikrlar va «boʻlarmidi» xushmuomala javoblar beradi.",
    },
    {
      q: "Suhbatdosh: «Odatda bu bir soatcha vaqt oladi», dedi. Buni qanday yozish kerak?",
      options: [
        "Oʻlchov sifatida: 60 daqiqa",
        "«Soʻzidan» olingan raqam sifatida yozib, oxirgi holatni aniqlashtirish",
        "Yozmaslik: bu noaniq",
      ],
      correct: 1,
      why: "Odamlar oʻz vaqtini baholashda adashadi. Raqam «soʻzidan» deb belgilanadi, 3-darsda esa oʻlchov bilan tekshiriladi.",
    },
    {
      q: "Uch kishidan ikkitasi yoʻqotishni oʻzi tasvirladi, raqamlarni va oʻz aylanma yechimlarini aytdi. Qanday qaror?",
      options: [
        "Voz kechamiz: hamma rozi boʻlmadi",
        "Qaror oʻrniga soʻrovnoma oʻtkazamiz",
        "Davom etamiz",
      ],
      correct: 2,
      why: "3 kishidan kamida 2 tasi muammoni oʻzi tasvirlashi, holatni eslashi, raqamlar va aylanma yoʻlni aytishi yetarli.",
    },
  ],
  "m1-l2": [
    {
      q: "Kartochkada: «oʻqituvchi haftasiga 8 soat yoʻqotadi», deb yozilgan. Nima yetishmaydi?",
      options: [
        "Raqam manbasi: intervyu, oʻlchov yoki baho",
        "Kelajakdagi mahsulot nomi",
        "Agent funksiyalari roʻyxati",
      ],
      correct: 0,
      why: "Kartochkadagi har bir raqamning manbasi bor. Agar bu sizning bahoingiz boʻlsa, shunday deb yoziladi.",
    },
    {
      q: "«Oʻqituvchilarga ishlarni tekshirish uchun SI-agent kerak» degan ifodaning nimasi notoʻgʻri?",
      options: [
        "Unda soʻzlar juda kam",
        "Bu yechim: unda yoʻqotish ham, raqamlar ham yoʻq",
        "Interfeys tili koʻrsatilmagan",
      ],
      correct: 1,
      why: "Problem Statement muammoni tasvirlaydi: kim, qachon, nima xalaqit beradi va oqibat. Unda yechim nomlanmaydi.",
    },
    {
      q: "Respondentlar Excelda xatolar jadvalini yuritadi. Bu analogmi?",
      options: [
        "Yoʻq: bu mahsulot emas",
        "Faqat jadval pullik boʻlsa",
        "Ha: bu muammoni hozir hal qilishning qoʻlda bajariladigan usuli",
      ],
      correct: 2,
      why: "Analog — muammoni hozir hal qilishning har qanday usuli. Sizni birinchi navbatda odatiy Excel bilan solishtirishadi.",
    },
    {
      q: "Analoglar matritsasi uchun mezonlarni qayerdan olish kerak?",
      options: [
        "Oʻz gʻoyangizdan: agentingiz nimani qila olishidan",
        "Intervyudan: odamlar muhim deb atagan narsalardan",
        "Analoglar reklamasidan",
      ],
      correct: 1,
      why: "Oʻz gʻoyangizga moslangan mezonlar sizni doimo eng yaxshi qilib koʻrsatadi. Respondentlar aytganini oling.",
    },
    {
      q: "Odamlar uchun muhim boʻlgan boʻshliqni topdingiz. Quvonishdan oldin qanday savol berish kerak?",
      options: [
        "Bu joy nega hali ham boʻsh?",
        "Mahsulotni qanday nomlash kerak?",
        "Reklama qancha turadi?",
      ],
      correct: 0,
      why: "Ehtimol, bozor kichik yoki vazifa koʻringanidan murakkabroq. Javob xavf sifatida yoziladi va aprobatsiyada tekshiriladi.",
    },
  ],
  "m1-l3": [
    {
      q: "Nega «dunyoda birinchi» yangilik sifatida yaramaydi?",
      options: [
        "Bu kamtarona eshitilmaydi",
        "Buni isbotlab boʻlmaydi: siz faqat topganingizni bilasiz",
        "Buni allaqachon hamma yozadi",
      ],
      correct: 1,
      why: "«Topilgan analoglar orasida» deb yozing: buni qidiruv protokoli va matritsa boʻyicha tekshirish mumkin.",
    },
    {
      q: "Siz loyihani ish beruvchining topshirigʻi boʻyicha qilyapsiz. Birinchi navbatda nimani tekshirish kerak?",
      options: [
        "Mehnat shartnomasini: huquqlar kimga tegishli",
        "Logotip rangini",
        "GitHubdagi kutubxonalar yulduzlari sonini",
      ],
      correct: 0,
      why: "Xizmat ishiga mulkiy huquqlar, agar shartnomada boshqacha koʻrsatilmagan boʻlsa, sukut boʻyicha ish beruvchiga tegishli.",
    },
    {
      q: "Intervyuda «40 daqiqacha» deb aytilgan boʻlsa, baselineni nega oʻlchash kerak?",
      options: [
        "Kerak emas: uchta intervyu yetarli",
        "Hisobot uzunroq boʻlishi uchun",
        "Soʻzdan olingan raqam — baho; oʻlchov uni aniqlashtiradi va tarqoqlikni koʻrsatadi",
      ],
      correct: 2,
      why: "Keysda oʻlchov 43 daqiqa va 35–51 tarqoqlikni berdi. Boshlangʻich nuqtasiz samarani isbotlab boʻlmaydi.",
    },
    {
      q: "Gipotezada «43 daqiqadan 26 daqiqagacha» maqsadi bor. Yana nima yetishmaydi?",
      options: [
        "Model nomi",
        "Rad etish mezoni: gipoteza notoʻgʻri boʻladigan chegara",
        "Barcha funksiyalar roʻyxati",
      ],
      correct: 1,
      why: "Oldindan yozilgan chegarasiz har qanday natijani muvaffaqiyat deb tushuntirish mumkin.",
    },
    {
      q: "Pasportga 1–2 sahifa ichida emas, alohida nima ilova qilinadi?",
      options: ["Problem Statement", "Gipoteza", "Intervyu konspektlari va qidiruv protokoli"],
      correct: 2,
      why: "Pasport 1–2 sahifani egallaydi, konspektlar va protokol esa ilova sifatida beriladi.",
    },
  ],
};
