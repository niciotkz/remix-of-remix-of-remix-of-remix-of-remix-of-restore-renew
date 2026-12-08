import type { DeckSlide } from "../types";

const PLAN = "13-dars";
const ANALYSIS = "14-dars";

export const m3Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M3 · Modulning qisqacha mazmuni",
    title: "Prototip real odamlarga yordam beradimi",
    lead: "Testlar tizim ishlashini koʻrsatdi. Aprobatsiya kursning asosiy savoliga javob beradi: odamlar uchun foyda bormi. Ikki dars, 15 ball va oʻsha keys: 12 oʻqituvchi, «43 daqiqadan 26 daqiqaga» gipotezasi.",
    route: [
      {
        label: PLAN,
        title: "Aprobatsiya dizayni",
        text: "Ishonish mumkin boʻlishi uchun eksperimentni qanday qurish kerak?",
      },
      { label: ANALYSIS, title: "Halol tahlil", text: "Maʼlumotlar aslida nimani koʻrsatdi?" },
      { label: "Yakun", title: "15 ball", text: "Aprobatsiya hisoboti va yangilikni tekshirish" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "13-dars · Nazariya",
    title: "Protokol maʼlumotlardan keyin emas, oldin yoziladi",
    hook: {
      value: "1924",
      text: "yilda Xotorn zavodida tajribalar boshlandi: ishchilar kuzatilayotganini bilgani uchun unumdorlik deyarli har qanday oʻzgarishdan oshgan",
      source: "Western Electric, AQSh, 1924–1932",
    },
    ideas: [
      {
        term: "Aprobatsiya ≠ testlash",
        text: "Testlar tizim ishlashini tekshiradi. Aprobatsiya esa u odamlarga yordam berishini tekshiradi.",
      },
      {
        term: "Sxema va almashlab turish",
        text: "10–20 kishi uchun — «oldin / keyin», bunda yarmi prototipdan boshlaydi. Shunda oʻrganish samarasi bitta usul foydasiga ishlamaydi.",
      },
      {
        term: "Protokol va pilot",
        text: "Gipoteza, ishtirokchilar, topshiriqlar, metrikalar va rozilik bitta odamda sinab koʻrilgach, birinchi ishtirokchidan oldin sana bilan qayd etiladi.",
      },
    ],
    next: "Amaliyotda aprobatsiyangiz protokolini yozasiz va uni pilot bilan tekshirasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "13-dars · Amaliyot va misol",
    title: "Protokol yozing va uni bitta odamda tekshiring",
    result: "Aprobatsiya protokoli, rozilik shakli va pilot qaydlari",
    steps: [
      {
        title: "Gipotezani koʻchiring",
        text: "Muammo pasportidan soʻzma-soʻz koʻchiring va sxemani tanlang.",
      },
      {
        title: "Ishtirokchilar va topshiriqlarni tayyorlang",
        text: "Tanlash mezonlari, teng qiymatli toʻplamlar, nimani va nima bilan oʻlchash.",
      },
      {
        title: "Rozilik va pilot",
        text: "5 bandli shakl, 1 kishida sinov, sana bilan qayd etish.",
      },
    ],
    example: {
      text: "Keysda pilot oʻqituvchi xato sababini yozish kerakmi-yoʻqmi tushunmaganini va taymerni toʻxtatishni unutganini koʻrsatdi. Yoʻriqnomaga misol qoʻshildi, vaqtni endi ikkinchi odam yozadi.",
      wrong: "«Yordamchi sizga yoqdimi?»",
      right: "«Qayerda jadvalga ishonmadingiz va nimani qayta tekshirdingiz?»",
    },
    next: "14-dars: aprobatsiyani oʻtkazish va maʼlumotlarni halol oʻqish.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "14-dars · Nazariya",
    title: "Hukmni umid emas, qoida chiqaradi",
    hook: {
      value: "2018",
      text: "yilda professor Brayan Vansink Kornelldan ketdi: uning laboratoriyasi «qiziqarli» natija chiqquncha tahlil variantlarini saralagan, maqolalari esa birin-ketin qaytarib olingan",
      source: "Cornell University, AQSh",
    },
    ideas: [
      {
        term: "Tarqoqlik bilan oʻrtacha",
        text: "43 → 28 daqiqa, tarqoqlik 24–38, 12 tadan 11 tasi tezroq. Yolgʻiz oʻrtacha muvaffaqiyatsizliklarni yashiradi.",
      },
      {
        term: "Mezon boʻyicha hukm",
        text: "Maqsad 26, chegara 34, natija 28 — qisman samara. Himoya metrikalari asosiysi bilan teng tekshiriladi.",
      },
      {
        term: "Maʼlumotlardan kengroq boʻlmagan xulosa",
        text: "«Isbotlandi» emas, «tendensiya kuzatildi (n = 12)». Cheklovlar halol aytiladi.",
      },
    ],
    next: "Amaliyotda maʼlumotlaringizni aprobatsiya hisobotiga aylantirasiz.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "14-dars · Amaliyot va misol",
    title: "Maʼlumotlarni halol hisobotga aylantiring",
    result: "Hisob-kitobli jadval, hukm, intervyu mavzulari va 2–4 sahifalik hisobot",
    steps: [
      {
        title: "Jadval va hisob-kitoblar",
        text: "Barcha ishtirokchilar kodlar ostida, oʻrtacha, tarqoqlik, foizdagi oʻzgarish.",
      },
      {
        title: "Hukm va intervyular",
        text: "Rad etish mezoni bilan solishtirish, mavzular va muvaffaqiyatsiz holatlar.",
      },
      {
        title: "Yangilik va hisobot",
        text: "Bayonot qismlarga boʻlib, ehtiyotkor xulosa, cheklovlar.",
      },
    ],
    example: {
      text: "Keysda I5 yordamchi bilan sekinroq ishladi va jadvalga ishonmadi. U maʼlumotlarda qoldirildi: aynan u nega 26 daqiqaga yetib borilmaganini tushuntiradi.",
      wrong: "«Yordamchi ishni 35% ga tezlashtirishi isbotlandi»",
      right: "«Vaqtning 35% ga qisqarishi tendensiyasi kuzatildi (n = 12)»",
    },
    next: "Asosiy raqamlarni himoya uchun «Dalillar» slaydiga oʻtkazing.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Yakun",
    eyebrow: "Modul yakuni",
    title: "Foyda odamlarda tekshirildi: kurs 100 ballga yigʻildi",
    lead: "Aprobatsiya hisoboti oxirgi 15 ballni keltiradi. U 13-darsdagi protokol va 14-darsdagi tahlilga tayanadi, uning raqamlari esa «Dalillar» slaydiga va M4 modulidagi maqolaga oʻtadi.",
    parts: [
      { title: "Muammo va gipoteza", points: 10, text: "M1: Muammo pasporti, analoglar, gipoteza" },
      {
        title: "Prototip va himoya",
        points: 75,
        text: "M2: jurnal, MVP, tekshiruv, prototip, himoya",
      },
      { title: "Aprobatsiya va yangilik", points: 15, text: "M3: protokol, halol tahlil, hisobot" },
    ],
    next: "M4 modulida natijalarni ilmiy nashrga aylantirasiz.",
    robot: "trophy",
  },
];
