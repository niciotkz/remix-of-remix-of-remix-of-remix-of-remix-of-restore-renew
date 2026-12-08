import type { DeckSlide } from "../types";

export const m1Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M1 · Modulning qisqacha mazmuni",
    title: "Jonli muammodan tekshiriladigan gipotezagacha",
    lead: "Loyihalar koʻpincha kod tufayli emas, balki mavjud boʻlmagan muammoni hal qilgani uchun barbod boʻladi. Modul jonli muammodan raqamli gipotezagacha olib boradi: uchta dars, har birida nazariya, amaliyot va matematika oʻqituvchisi keysidagi misol.",
    route: [
      { label: "1-dars", title: "Muammo va CustDev", text: "Muammo haqiqatan bormi?" },
      {
        label: "2-dars",
        title: "Ifoda va analoglar",
        text: "Uni qanday tasvirlash kerak va hozir qanday hal qilinmoqda?",
      },
      {
        label: "3-dars",
        title: "Yangilik, huquqlar va gipoteza",
        text: "Nimangiz bilan farq qilasiz va buni qanday tekshirish mumkin?",
      },
      { label: "Yakun", title: "Muammo pasporti", text: "10 ball, 2-haftada topshiriladi" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m1-l1",
    nav: "1-dars",
    eyebrow: "1-dars · Nazariya",
    title: "Nega loyihalar besamar ketadi va bunga qarshi nima qilish kerak",
    hook: {
      value: "42%",
      text: "yopilgan startaplar sabab sifatida talab yoʻqligini koʻrsatgan: mahsulot qurilgan, lekin odamlarga u kerak boʻlmay chiqqan",
      source: "CB Insights, 101 ta tahlil",
    },
    ideas: [
      {
        term: "CustDev",
        text: "Ishlab chiqishdan oldin muammoni real odamlarda tekshirish. Yondashuvni Stiv Blank tasvirlagan: avval ofisdan chiqib, bu ishni oʻzi bajaradiganlar bilan gaplashish.",
      },
      {
        term: "Gʻoya emas, muammo",
        text: "«Oʻqituvchilar uchun agent» — gʻoya. Muammo uni oʻlchash mumkin boʻladigan qilib yoziladi: kim → qanday vaziyatda → nimani yoʻqotadi → qancha → qanchalik tez-tez.",
      },
      {
        term: "The Mom Test",
        text: "Odamlar xushmuomala: gʻoya haqida «zoʻr» deyishadi. Shuning uchun fikr va kelajak haqida emas, oʻtmishdagi aniq holatlar haqida soʻrang.",
      },
      {
        term: "5 ta «nima uchun»",
        text: "Shikoyat — bu alomat. Taʼsir qila oladigan sababga yetguningizcha «nima uchun?» deb soʻrang.",
      },
    ],
    next: "Amaliyotda 3 ta muammo topasiz, bittasini tanlaysiz va uni 3 ta intervyuda tasdiqlaysiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l1",
    nav: "1-dars",
    eyebrow: "1-dars · Amaliyot va misol",
    title: "Muammoni toping va uni intervyu bilan tasdiqlang",
    result:
      "3 ta intervyu konspekti, 5 ta «nima uchun» zanjiri, JTBD va davom etish-etmaslik haqida qaror",
    steps: [
      {
        title: "Raqamlar bilan 3 ta muammo yozing",
        text: "Bitta variant bilan solishtiradigan narsa yoʻq. Aniq raqam boʻlmasa, baho qoʻying va uni belgilab qoʻying.",
      },
      {
        title: "Ularni baholang va bittasini tanlang",
        text: "6 ta mezon, har biri 0–2 ball. 12 dan 9 balldan boshlab va maʼlumotlar hamda xavfsizlik boʻyicha nolsiz oʻtadi.",
      },
      {
        title: "20 daqiqadan 3 ta intervyu oʻtkazing",
        text: "Bu ishni oʻzi bajaradiganlar bilan. Iqtiboslarni soʻzma-soʻz yozing, konspektni darhol toʻldiring.",
      },
      {
        title: "Sababni toping va qaror qabul qiling",
        text: "5 ta «nima uchun», JTBD va xulosa: davom etish, ifodani oʻzgartirish yoki voz kechish.",
      },
    ],
    example: {
      text: "Matematika oʻqituvchisi 3 ta muammoni yozib chiqdi. Yozma yechimlarni tahlil qilish 12 dan 10 ball oldi: 10 ta ishdan iborat toʻplamga 40 daqiqa ketadi, bunday toʻplamlar haftasiga 12 ta.",
      wrong: "«Yechimlarni tahlil qilish uchun SI-agentdan foydalanarmidingiz?»",
      right: "«Ishlarni oxirgi marta qanday tahlil qilganingizni aytib bering»",
    },
    next: "2-dars: muammoni bitta iborada tasvirlang va nima bilan raqobatlashayotganingizni bilib oling.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l2",
    nav: "2-dars",
    eyebrow: "2-dars · Nazariya",
    title: "Muammoni aniq tasvirlang va nima bilan raqobatlashayotganingizni bilib oling",
    hook: {
      value: "≈120 mln $",
      text: "Juicero 400 $ lik sharbat siqgich uchun jalb qilgan. Uning paketlarini qoʻl bilan siqish mumkinligi maʼlum boʻldi va kompaniya yopildi",
      source: "Bloomberg, 2017",
    },
    ideas: [
      {
        term: "Problem Statement",
        text: "Bitta iborada muammo: kim → qachon → nima xalaqit beradi → oqibat. Unda yechim yoʻq: «SI», «agent» yoki «ilova» kabi soʻzlar boʻlmaydi.",
      },
      {
        term: "HMW",
        text: "«Qanday qilib biz…» savoli muammoni bir nechta javobi bor vazifaga aylantiradi va xayolga kelgan birinchi gʻoyadan himoya qiladi.",
      },
      {
        term: "Analog",
        text: "Muammoni hozir hal qilishning har qanday usuli: tayyor mahsulot, moslashtirilgan vosita, qoʻl mehnati va hatto harakatsizlik. Asosiy raqobatchi — odat.",
      },
      {
        term: "Oq dogʻ",
        text: "Analoglar qilmaydigan yoki yomon qiladigan narsa. U hammada zaif boʻlsa, odamlarga muhim boʻlsa va kuchingiz yetsa, hisobga olinadi.",
      },
    ],
    next: "Amaliyotda muammo kartochkasini yigʻasiz, analoglarni topasiz va ularni matritsada solishtirasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l2",
    nav: "2-dars",
    eyebrow: "2-dars · Amaliyot va misol",
    title: "Kartochkani yigʻing, analoglarni solishtiring, oq dogʻni toping",
    result: "Muammo kartochkasi, Problem Statement, HMW, analoglar matritsasi va 1–2 ta oq dogʻ",
    steps: [
      {
        title: "Muammo kartochkasini yigʻing",
        text: "Barcha intervyu topilmalari bir sahifada. Har bir raqamning manbasi koʻrsatilgan.",
      },
      {
        title: "Problem Statement va HMW yozing",
        text: "Tekshiruv: yechim soʻzlari yoʻq, raqam bor, respondent oʻz vaziyatini taniydi.",
      },
      {
        title: "3 turdagi kamida 5 ta analog toping",
        text: "Turli manbalardan qidiring va darhol protokol yuriting. Usiz «analoglar yoʻq» qabul qilinmaydi.",
      },
      {
        title: "Ularni matritsada solishtiring",
        text: "Mezonlarni intervyulardan oling. 1–2 ta oq dogʻni ajrating va ularni iqtiboslar bilan tasdiqlang.",
      },
    ],
    example: {
      text: "Keysda 4 turdagi 6 ta analog bor: Exceldagi xatolar jadvalidan SI-tyutorgacha. Tezkor usullar xato sababini koʻrmaydi, aniqlari esa sekin. Oq dogʻ: sababni tez topish va oʻquvchilar ismlarini tashqariga uzatmaslik.",
      wrong: "«Ishlarni tekshirish uchun SI-agent kerak»",
      right:
        "«Oʻqituvchi toʻplamga taxminan 40 daqiqa sarflaydi va 10 holatdan 1 tasida xato sababini oʻtkazib yuboradi»",
    },
    next: "3-dars: oq dogʻni yangilik va raqamli gipotezaga aylantiring.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l3",
    nav: "3-dars",
    eyebrow: "3-dars · Nazariya",
    title: "Yechimingiz ishlashini qanday isbotlash mumkin",
    hook: {
      value: "36%",
      text: "takroriy tadqiqotlar ahamiyatli natija bergan, asl ishlarda esa u 97% hollarda boʻlgan. Bitta yorqin natija hali dalil emas",
      source: "Science, 2015: psixologiya boʻyicha 100 ta ish",
    },
    ideas: [
      {
        term: "Yangilik",
        text: "Topilgan analoglardan asoslangan va tekshirish mumkin boʻlgan farq. «Dunyoda birinchi» va «neyrotarmoqdan foydalanamiz» yangilik hisoblanmaydi.",
      },
      {
        term: "Huquqlar",
        text: "Natija kimga tegishli ekanini va begona kod, modellar va maʼlumotlarni qanday shartlarda olayotganingizni oldindan aniqlang.",
      },
      {
        term: "Baseline",
        text: "Yechimingizgacha boʻlgan, oʻlchov orqali olingan metrika qiymati. Intervyudagi raqamlar — faqat soʻzdan olingan baho.",
      },
      {
        term: "Gipoteza",
        text: "Rad etish mumkin boʻlgan tasdiq: yechim, metrika, baza va maqsad, mexanizm hamda eksperimentdan oldin yozilgan rad etish mezoni.",
      },
    ],
    next: "Amaliyotda yangilikni yozasiz, baselineni oʻlchaysiz va Muammo pasportini yigʻasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l3",
    nav: "3-dars",
    eyebrow: "3-dars · Amaliyot va misol",
    title: "Yangilikni yozing, baselineni oʻlchang, Pasportni yigʻing",
    result: "Yangilik haqidagi bayonot, gipoteza, metrikalar jadvali va tayyor Muammo pasporti",
    steps: [
      {
        title: "Yangilik haqidagi bayonotni yozing",
        text: "Shablon boʻyicha: «[Analoglar]dan farqli oʻlaroq, bizning yechim [farq], bu [samara] imkonini beradi».",
      },
      {
        title: "Huquqlar haqida 3 qator yozing",
        text: "Natija kimga tegishli, qanday begona komponentlar va qanday maʼlumotlardan foydalanasiz.",
      },
      {
        title: "Baselineni oʻlchang",
        text: "3 ta bir xil topshiriq, kamida 2 ishtirokchi. Barcha qiymatlar, oʻrtacha va tarqoqlikni yozing.",
      },
      {
        title: "Gipoteza yozing va Pasportni yigʻing",
        text: "Bitta asosiy va 1–2 ta himoya metrikasi. Rad etish mezoni raqam bilan va sanasi bilan yozilgan.",
      },
    ],
    example: {
      text: "Keysdagi oʻlchov: 2 oʻqituvchi, 6 ta oʻlchov, toʻplamga oʻrtacha 43 daqiqa. Xato va uning sababini qidirishga 28 daqiqa ketadi. Agar agent bu qismning taxminan 60% ini olib qoʻysa, 26 daqiqa qoladi.",
      wrong: "«Agent vaqtni tejaydi»",
      right:
        "«Tahlilni 43 daqiqadan 26 daqiqagacha qisqartiradi, oʻtkazib yuborishlar 13% dan oshmaydi. Agar 34 daqiqadan koʻp chiqsa, gipoteza notoʻgʻri»",
    },
    next: "Modul yakuni: 10 ballik Muammo pasporti.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Yakun",
    eyebrow: "Modul yakuni",
    title: "Muammo pasporti: 10 ball",
    lead: "1–2 sahifalik hujjat uchta darsdagi hamma narsani yigʻadi: isbotlangan muammo, analoglar, yangilik va raqamli gipoteza. 2-haftada topshiriladi.",
    parts: [
      {
        title: "Muammo va dalillar",
        points: 3,
        text: "Problem Statement, kartochka, kamida 3 ta intervyu",
      },
      { title: "Analoglar", points: 3, text: "Matritsa, qidiruv protokoli, oq dogʻ" },
      {
        title: "Yangilik va huquqlar",
        points: 2,
        text: "Yangilik haqidagi bayonot, huquqlar haqida 3 qator",
      },
      { title: "Gipoteza va metrikalar", points: 2, text: "Baseline, maqsad, rad etish mezoni" },
    ],
    next: "M2 modulida shu muammo uchun agent qurasiz, M3 modulida esa gipotezani odamlarda tekshirasiz.",
    robot: "trophy",
  },
];
