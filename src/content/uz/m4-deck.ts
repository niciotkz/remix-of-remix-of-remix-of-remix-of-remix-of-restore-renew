import type { DeckSlide } from "../types";

const IDEA = "Hissa va usullar";
const PAPER = "Maqola va topshirish";

export const m4Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M4 · Modulning qisqacha mazmuni",
    title: "Prototipdan ilmiy maqolaga",
    lead: "Aprobatsiya prototip odamlarga yordam berishini koʻrsatdi. Maqola buni prototipni hech qachon koʻrmaydiganlar uchun bilimga aylantiradi. Bitta dars va oʻsha keys: pasport, protokol va hisobotdan qoʻlyozma yigʻiladi.",
    route: [
      {
        label: IDEA,
        title: "Hissa, adabiyot, usullar",
        text: "Nima yangilik va nega bunga ishonish mumkin?",
      },
      {
        label: PAPER,
        title: "IMRaD va nashr maydoni",
        text: "Qanday yozish va qayerga topshirish kerak?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m4-l1",
    nav: IDEA,
    eyebrow: "15-dars · Nazariya",
    title: "Hissa — mahsulot emas, bilim",
    hook: {
      value: "36%",
      text: "takrorlangan 100 ta psixologik eksperimentdan shunchasi yana ahamiyatli natija berdi",
      source: "Open Science Collaboration, Science, 2015",
    },
    ideas: [
      {
        term: "Boʻshliq → RQ → hissa",
        text: "Adabiyot nimani bilmaydi, buni qaysi solishtirishli savol yopadi va maqola qanday yangilik beradi.",
      },
      {
        term: "Qayta hikoya emas, sintez",
        text: "Fikr boʻyicha jadval: ishlar nimani oʻlchagan va qaysi ustun boʻsh. Har bir manba shaxsan ochilgan.",
      },
      {
        term: "Takrorlanuvchanlik va ablyatsiya",
        text: "Model, versiya, sana va prompt yozib qoʻyilgan. Komponentlar bir xil toʻplamda bittadan oʻchiriladi.",
      },
    ],
    next: "Amaliyotda maqolangiz skeletini yigʻasiz va uni qayerga topshirishni tanlaysiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m4-l1",
    nav: PAPER,
    eyebrow: "15-dars · Amaliyot va misol",
    title: "Maqola skeletini yigʻing va nashr maydonini tekshiring",
    result:
      "RQ, qidiruv protokoli, sintez jadvali, ablyatsiya rejasi, IMRaD skeleti va 2 ta tekshirilgan nashr maydoni",
    steps: [
      {
        title: "Hissa va adabiyot",
        text: "Shablon boʻyicha RQ, protokol boʻyicha 5 ta manba, sintez jadvali.",
      },
      {
        title: "Usullar va skelet",
        text: "Ablyatsiya rejasi, validlikka tahdidlar, har bir IMRaD boʻlimiga 3–5 tadan tezis.",
      },
      {
        title: "Nashr maydoni va muhofaza",
        text: "Scopus, WoS va Qozogʻiston roʻyxati boʻyicha tekshiruv; nashrdan oldin muhofaza.",
      },
    ],
    example: {
      text: "Keysda ablyatsiya shuni koʻrsatdi: xatolar xaritasisiz Recall 90% dan 67% ga tushadi. Maqolaning asosiy hissasi «biz yordamchi yaratdik» emas, aynan shu.",
      wrong: "«Biz oʻqituvchilar uchun qulay ilova yaratdik»",
      right:
        "«Aniq xatolar xaritasi umumiy soʻrovga nisbatan oʻtkazib yuborilgan sabablar ulushini kamaytiradi»",
    },
    next: "M5 modulida natija mahsulotga va grant arizasiga aylanadi.",
    robot: "tablet",
  },
];
