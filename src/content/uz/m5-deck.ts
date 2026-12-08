import type { DeckSlide } from "../types";

const MARKET = "16-dars";
const ECONOMY = "17-dars";
const LAUNCH = "18-dars";

export const m5Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M5 · Modulning qisqacha mazmuni",
    title: "Tekshirilgan prototipdan pul toʻlanadigan ishgacha",
    lead: "Startap yoʻnalishi: xaridor kim, qancha pul ishlash mumkin, amalda talab bormi, huquqlar kimga tegishli va 90 kun davomida nima qilish kerak. Uchta dars va oʻsha keys: xususiy maktablar uchun obuna.",
    route: [
      { label: MARKET, title: "Mijoz va bozor", text: "Kim toʻlaydi va bunday mijozlar qancha?" },
      {
        label: ECONOMY,
        title: "Iqtisodiyot va pitch",
        text: "Har bir mijozdan pul ishlayapmizmi?",
      },
      {
        label: LAUNCH,
        title: "Tijoratlashtirish va reja",
        text: "Qozogʻiston qoidalari boʻyicha bozorga qanday chiqish kerak?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "16-dars · Nazariya",
    title: "Foydalanuvchi emas, boshqa odam toʻlaydi",
    hook: {
      value: "35%",
      text: "yopilgan startaplar sabab sifatida ularning mahsuloti bozorga kerak emasligini aytgan",
      source: "CB Insights, 111 ta startap, 2021",
    },
    ideas: [
      {
        term: "Foydalanuvchi ≠ xaridor",
        text: "Oʻqituvchi foydalanadi, direktor toʻlaydi. Ikkalasidan ham intervyu oling.",
      },
      { term: "Puldagi qiymat", text: "Oyiga 65 000 ₸ foyda va 25 000 ₸ narx: mijozga foydali." },
      {
        term: "Pastdan yuqoriga bozor",
        text: "«Milliardlarning 1% i» emas, manbalari bilan mijozlar × narx × chastota.",
      },
    ],
    next: "Amaliyotda Lean Canvasni toʻldirasiz va loyihangiz bozorini hisoblaysiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "16-dars · Amaliyot va misol",
    title: "Lean Canvas yigʻing va bozorni hisoblang",
    result: "Belgilari bor Lean Canvas, manbalari bilan TAM/SAM/SOM va xaridorga savollar",
    steps: [
      {
        title: "Rollar va segment",
        text: "Foydalanuvchi, xaridor, taʼsir qiluvchi; uchta belgi boʻyicha birinchi segment.",
      },
      {
        title: "Canvas",
        text: "9 ta blok; M1 va M3 maʼlumotlari tasdiqlagan narsalarni belgilang.",
      },
      {
        title: "Bozor va intervyu",
        text: "Pastdan yuqoriga hisob va xaridorlar bilan 3 ta intervyu.",
      },
    ],
    example: {
      text: "Keysda SOM — 75 ta maktab, yiliga 22,5 mln ₸. Bu venchur emas, kichik biznes va bunday halol xulosa qanday pul izlash kerakligini koʻrsatadi.",
      wrong: "«Bunday servis uchun qancha toʻlagan boʻlardingiz?»",
      right: "«Oxirgi marta qaysi oʻxshash vositani va qaysi byudjetdan sotib olgansiz?»",
    },
    next: "17-dars: bitta mijoz iqtisodiyotini hisoblash va pitch yigʻish.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "17-dars · Nazariya",
    title: "Modelga har bir soʻrov pul turadi",
    hook: {
      value: "20 $",
      text: "oyiga 10 $ lik obunada dasturchining SI-yordamchisi har bir foydalanuvchida oʻrtacha shuncha yoʻqotgan",
      source: "The Wall Street Journal GitHub Copilot haqida, 2023",
    },
    ideas: [
      {
        term: "Yunit-iqtisodiyot",
        text: "COGS 3 000 ₸, marja 88%, LTV / CAC = 4,4 — lekin eng faol mijozni tekshiring.",
      },
      {
        term: "Talab zinapoyasi",
        text: "Intervyu → kutish roʻyxati → LOI → pilot → takroriy toʻlov. Ishlar hisobga olinadi.",
      },
      { term: "3 daqiqalik pitch", text: "Kurs materiallaridan 10–12 ta slayd, oxirida — soʻrov." },
    ],
    next: "Amaliyotda mahsulotingiz iqtisodiyotini hisoblaysiz va pitchni mashq qilasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "17-dars · Amaliyot va misol",
    title: "Iqtisodiyotni hisoblang va 3 daqiqada chiqish qiling",
    result: "Yunit-iqtisodiyot jadvali, talab pogʻonasi va 10–12 ta slaydli pitch-dek",
    steps: [
      {
        title: "COGS va marja",
        text: "Sanasi bilan soʻrov narxi, oddiy va eng faol mijoz marjasi.",
      },
      { title: "Talab va himoya", text: "Zinapoyadagi pogʻona va koʻchirish qiyin boʻlgan narsa." },
      { title: "Pitch", text: "10–12 ta slayd, 3 daqiqa, oxirida soʻrov." },
    ],
    example: {
      text: "Keysda oyiga 500 ta toʻplamli mijoz 88% oʻrniga 16% marja qoldiradi. Shuning uchun obunada toʻplamlar limiti bor.",
      wrong: "«Bizning himoyamiz — eng yaxshi prompt»",
      right: "«Bizning himoyamiz — xatolar xaritalari kutubxonasi va jamoadagi oʻqituvchi»",
    },
    next: "18-dars: huquqlar, qoʻllab-quvvatlash dasturlari va 90 kunlik reja.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "18-dars · Nazariya",
    title: "Bozorga yoʻl mezonlar boʻyicha tekshiriladi",
    hook: {
      value: "TRL 6",
      text: "2026–2028-yillar tanlovida tijoratlashtirish uchun davlat granti olishning minimal tayyorlik darajasi",
      source: "Fan fondi, Qozogʻiston",
    },
    ideas: [
      {
        term: "Tijoratlashtirish usuli",
        text: "Litsenziya, huquqlarni berish, startap yoki oʻz ishlab chiqarishi (№ 103-VIII qonun).",
      },
      {
        term: "Ekspertizaning 8 ta mezoni",
        text: "1 dan 9 gacha baholar loyihaning zaif joylarini koʻrsatadi.",
      },
      {
        term: "Toʻxtash sharti bor reja",
        text: "90 kun, har bir davrning metrikasi, byudjeti va toʻxtash mezoni bor.",
      },
    ],
    next: "Amaliyotda loyihangizning ishga tushirish pasportini yigʻasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "18-dars · Amaliyot va misol",
    title: "Ishga tushirish pasportini yigʻing",
    result:
      "Mezonlar boʻyicha oʻz-oʻzini baholash, huquqlar reyestri, ariza pasporti va 90 kunlik reja",
    steps: [
      { title: "Yoʻl va TRL", text: "Tijoratlashtirish usuli va halol tasdiqlangan daraja." },
      { title: "Mezonlar va huquqlar", text: "Tasdiqli 8 ta baho va huquqlar reyestri." },
      { title: "Dastur va reja", text: "Havolali talablar va toʻxtash mezonlari bilan 90 kun." },
    ],
    example: {
      text: "Keysda eng zaif joy — hammoliyalashtirish va moliyaviy reja. Shuning uchun birinchi 30 kun katta grantga ariza emas, hamkor, niyat xatlari va smetaga sarflanadi.",
      wrong: "«Darhol 250 mln ₸ gacha davlat grantiga topshiramiz»",
      right: "«Tijoratlashtirish markazi va pullik pilotdan boshlaymiz»",
    },
    next: "Kurs yakunlandi: oldinda pilot, birinchi mijozlar va keyingi TRL darajasi.",
    robot: "trophy",
  },
];
