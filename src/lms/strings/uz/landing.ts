import type { LandingStrings } from "../landing";

export const landing: LandingStrings = {
  eyebrow: "Proto AI · SI bilan loyihaviy taʼlim",
  heroStruck: "nazariyadan amaliyotga",
  heroTitle: ["Kasbiy muammodan innovatsion ", "prototipgacha", ""],
  notebook: {
    examples: "Yechimlar tahlili namunalari",
    work: "Sinf ishi",
    agent: "Oʻqituvchining SI-agenti",
    reading: "Mulohazani oʻqimoqda…",
    done: "Tahlil tayyor",
    error: "Xato",
    cause: "Sabab",
    next: "Keyingi qadam",
    draft: "Oʻqituvchi uchun qoralama: qarorni inson qabul qiladi.",
    caption:
      "Bu kursning uzluksiz oʻquv keysi, misol koʻrgazmalilik uchun koʻrsatilgan. Darslarda siz bunday agentni qadamma-qadam quriysiz, keyin esa oʻz kasbingiz uchun oʻzingiznikini.",
    cases: [
      {
        grade: "7-sinf",
        topic: "tenglama",
        task: "Tenglamani yeching:",
        error: "2-qadam: −7 ishorasi oʻzgartirilmasdan oʻngga oʻtkazilgan. 9 + 7 boʻlishi kerak.",
        cause:
          "Oʻquvchi 5x ni ishorasini oʻzgartirib oʻtkazgan, sonni esa yoʻq. Uning uchun hadni oʻtkazish — tenglamaning ikkala qismi ustidagi bitta amal emas, balki usul.",
        next: "2x − 5 = 7 ni ikkala qism ustidagi amalni yozib yechish: chapda ham, oʻngda ham +5. Keyin xuddi shu tenglamani hadni oʻtkazish bilan yechish.",
      },
      {
        grade: "8-sinf",
        topic: "ildizlar",
        task: "Tenglamani yeching:",
        error:
          "1-qadam: faqat musbat ildiz olingan. x − 1 = −3 va u bilan birga x = −2 yoʻqotilgan.",
        cause:
          "Oʻquvchi √9 = 3 ni «qaysi sonlarning kvadrati 9 ga teng» degan savol bilan adashtiradi. Shuning uchun ikkita javob bor joyda bittasini kutadi.",
        next: "x = −2 ni dastlabki tenglamaga qoʻyib, uning toʻgʻriligiga ishonch hosil qilish. Keyin (x + 2)² = 25 ni yechib, ikkala ildizni tekshirish.",
      },
      {
        grade: "9-sinf",
        topic: "progressiya",
        task: "Beshinchi hadni toping:",
        error: "2-qadam: 4 ta oʻrniga 5 ta qadam olingan. 2 + 4 · 3 = 14 boʻlishi kerak.",
        cause:
          "Hadning tartib raqami qadamlar soni deb olingan. Birinchi haddan beshinchigacha atigi 4 qadam bor: birinchisi allaqachon oʻz joyida.",
        next: "Dastlabki beshta hadni qatorga yozib, ular orasidagi qadamlarni sanash. Keyin oʻninchi hadni yozib chiqmasdan topib, formula bilan tekshirish.",
      },
    ],
  },
  proof: {
    given: "Berilgan:",
    givenText: "Kasbingizdagi jonli muammo",
    find: "Topish kerak:",
    findText: "Uni hal qiladigan va yangilikka ega oʻz prototipingiz",
    solution: "Yechim:",
    answer: "Javob:",
    answerText: "Prototip — mahsulot asosi",
    hours: (n) => `${n} soat`,
  },
  ctaHand: "Navbat sizda",
  skip: "Mazmunga oʻtish",
  motion: { pause: "Namoyishni toʻxtatish", play: "Namoyishni davom ettirish" },
  primary: "Oʻqishni boshlash",
  primaryAuthed: "Kabinetga oʻtish",
  secondary: "Dasturni koʻrish",
  demo: "Demoga kirish",
  stats: {
    modules: "modul",
    lessons: "dars",
    hours: "akademik soat",
    terms: "glossariydagi atama",
  },
  methodEyebrow: "Teskari usul",
  methodTitle: "Nazariyadan amaliyotga emas, jonli muammodan prototipga",
  methodText: "Har bir modul mahsulotingizning bir qismiga aylanadigan artefakt bilan yakunlanadi.",
  heroLead:
    "Proto AI oʻz kasbida jonli muammoni topishni va uni SI yordamida hal qilishni oʻrgatadi: bir kurs davomida talaba odamlarda sinalgan prototipgacha boradi. Keyingi kursda, Proto AI Engineering da, u SI muhandisligini oʻrganadi va shu prototipni ishlab chiqarishga yetkazadi.",
  heroNext: "keyin esa Proto AI Engineering da ishlab chiqarishgacha",
  methodTag: "I bosqich · Proto AI kursi",
  programs: {
    nav: "Kurslar",
    eyebrow: "Ikki kurs",
    title: "Avval prototip, keyin ishlab chiqarish",
    lead: "Hammaning boshlanishi bir xil: kasbdagi jonli muammo va uni hal qiladigan prototip. Ikkinchi kursda oʻsha prototip mahsulotga aylanadi: talaba SI muhandisligini oʻrganadi va uni oʻz prototipiga qoʻllaydi.",
    items: [
      {
        tag: "I bosqich · istalgan mutaxassislik",
        name: "Proto AI kursi",
        duration: "5 modul · 36 soat",
        title: "Kasbiy muammodan innovatsion prototipgacha",
        text: "Talaba oʻz kasbida muammo topadi, dasturlashni bilmasdan SI-agent bilan prototip yigʻadi, uni odamlarda sinab koʻradi va himoya, maqola yoki startapga tayyorlaydi.",
        points: [
          "Kodni agent yozadi, talaba vazifa qoʻyadi va natijani tekshiradi",
          "Real odamlarda aprobatsiya va yangilikni tekshirish",
          "Yakunda — himoya, maqola yoki startap",
        ],
        result: "Yangiligi isbotlangan prototip",
        cta: "Kurs dasturi",
      },
      {
        tag: "II bosqich · Proto AI kursidan keyin",
        name: "Proto AI Engineering",
        duration: "30 hafta · 10 kredit",
        title: "SI muhandisligi: prototipdan ishlab chiqarishgacha",
        text: "Talaba noldan SI muhandisiga aylanadi: Python, matematika, maʼlumotlar, mashinali oʻqitish, neyron tarmoqlar va LLM, LLM ilovalari, sifatni baholash va ishlab chiqarish. Har bir dars uning prototipi uchun qadam bilan yakunlanadi, toki prototip mahsulotga aylanmaguncha.",
        points: [
          "Har bir dars — prototipingiz uchun qadam",
          "Python kodi toʻgʻridan-toʻgʻri brauzerda ishga tushadi",
          "Imtihon — Production Readiness Review himoyasi",
        ],
        result: "Ishlab chiqarishga tayyor mahsulot",
        cta: "SI muhandisligi kursi",
      },
    ],
  },
  path: {
    nav: "Yoʻl",
    eyebrow: "Proto AI → Proto AI Engineering",
    title: "Bitta mahsulot: prototipdan ishlab chiqarishgacha",
    lead: "Proto AI kursida talaba oʻz kasbidagi muammoni topadi va odamlarda sinab koʻrilgan prototip yaratadi. Proto AI Engineering kursida u SI muhandisligini noldan — Python va matematikadan LLM va ishlab chiqarishgacha — oʻrganadi, har bir dars prototipga yangi qatlam qoʻshadi. Kurs oxirida bu ishlab chiqarishga tayyor mahsulot.",
    principles: [
      "Tarqoq mashqlar oʻrniga bitta mahsulot",
      "Har bir dars mahsulotingiz uchun qadam bilan yakunlanadi",
      "Imtihon — Production Readiness Review himoyasi",
    ],
    stages: [
      {
        mark: "I bosqich",
        span: "Proto AI · 36 soat",
        title: "Kasbiy muammodan innovatsion prototipgacha",
        text: "Talaba oʻz kasbida muammo topadi, SI-agent bilan prototip yigʻadi va uni odamlarda sinab koʻradi.",
        result: "Odamlarda sinalgan prototip",
        link: "Proto AI kursi",
      },
      {
        mark: "II bosqich",
        span: "Proto AI Engineering · 30 hafta",
        title: "SI muhandisligi: prototipdan ishlab chiqarishgacha",
        text: "Ikki semestr va toʻqqiz modul: Python, matematika, maʼlumotlar, mashinali oʻqitish, neyron tarmoqlar va LLM, LLM ilovalari, sifatni baholash va ishlab chiqarish. Har bir dars mahsulotingiz uchun qadam bilan yakunlanadi, bu qadamlarning bandlari esa Production Readiness Review nazorat roʻyxatini tashkil qiladi. Har bir semestrda ikkita oraliq nazorat va imtihon bor.",
        result: "Ishlab chiqarishga tayyor mahsulot va PRR himoyasi",
        link: "Proto AI Engineering kursi",
      },
    ],
    layers: "Qatlamlar",
    artifact: "Mahsulotda",
    steps: [
      {
        mark: "Proto AI",
        level: "Prototip",
        layers: ["Muammo va yangilik", "SI-agent va prototip", "Aprobatsiya", "Maqola", "Startap"],
        artifact: "Muammo pasporti va odamlarda sinalgan prototip",
      },
      {
        mark: "M1–2",
        level: "Kod",
        layers: ["Noldan Python", "Testlar va klasslar", "Loyiha va Git"],
        artifact: "Prototip loyihaga aylandi: paket, testlar, bogʻliqliklar va Git",
      },
      {
        mark: "M3–4",
        level: "Maʼlumotlar",
        layers: ["SI uchun matematika", "SQL va bazalar", "Maʼlumotlar tahlili"],
        artifact: "Mahsulot maʼlumotlari bazada, sinov metrikasi va statistikasi",
      },
      {
        mark: "M5–6",
        level: "Modellar",
        layers: ["Mashinali oʻqitish", "Neyron tarmoqlar", "LLM"],
        artifact: "Halol tekshirilgan model va LLM chaqiruvlari narxi",
      },
      {
        mark: "M7–8",
        level: "Sifat",
        layers: ["API va promptlar", "RAG va agentlar", "Baholash va hakam"],
        artifact: "Ishonchli model mijozi, RAG va agent, oltin toʻplam va hakam",
      },
      {
        mark: "M9",
        level: "Ishlab chiqarish",
        layers: ["Servis va joylashtirish", "Maʼlumotlar va xavfsizlik", "Ishga tushirish"],
        artifact: "SLO va monitoringli servis, maʼlumotlar xaritasi, tayyorlikni tekshirish",
      },
    ],
    note: "Oʻz prototipingiz boʻlmasa, Proto AI Engineering da kursning umumiy keysini — matematika oʻqituvchisining SI-agentini olishingiz mumkin. Darslardagi Python kodi toʻgʻridan-toʻgʻri brauzerda ishga tushadi.",
  },
  featuresEyebrow: "Platforma",
  featuresTitle: "Kursga kerak boʻlgan hamma narsa bir joyda",
  features: {
    tracks: [
      "Toʻrtta trek",
      "Ilmiy, startap, oʻqituvchilar treki va toʻliq kurs: har birining oʻz yoʻnalishi va oʻz sertifikati bor.",
    ],
    assignments: [
      "Tekshiriladigan topshiriqlar",
      "Ishlarni topshirish, dars nazorat roʻyxati, kurs jadvali boʻyicha ballar va tuzatishlar tarixi.",
    ],
    qr: [
      "QR orqali davomat",
      "Ekrandagi kod har 20 soniyada oʻzgaradi: faqat auditoriyadan turib belgilanish mumkin.",
    ],
    progress: [
      "Oʻsish va qiziqish",
      "Tajriba, darajalar, kunlar seriyalari, yutuqlar va guruh reytingi.",
    ],
    simulator: [
      "LLM simulyatori",
      "Chat va modelning ichki tuzilishi: tokenlar, oyna, ehtimolliklar va temperatura.",
    ],
    faculty: [
      "Oʻqituvchi kabineti",
      "Jadval, baholar jurnali, guruh tahlili va xavf zonasidagi talabalar.",
    ],
  },
  qrEyebrow: "Davomat",
  qrTitle: "3 soniyada belgilanish, qogʻoz jurnallarsiz",
  qrSteps: [
    [
      "Oʻqituvchi mashgʻulotni ochadi",
      "Proyektorda QR-kod paydo boʻladi, u har 20 soniyada yangilanadi.",
    ],
    ["Talaba telefon kamerasini qaratadi", "Havola oʻzi ochiladi, belgi bir teginishda qoʻyiladi."],
    [
      "Jurnal oʻzi toʻldiriladi",
      "Kechikishlar, qoldirishlar va birovning telefonidan belgilanishga urinishlar darhol koʻrinadi.",
    ],
  ],
  qrDemoChecked: "Belgilandi",
  tracksEyebrow: "Treklar",
  tracksTitle: "Oʻz yoʻnalishingizni tanlang",
  rolesEyebrow: "Kim uchun",
  rolesTitle: "Bitta platforma, uchta rol",
  roles: {
    student: [
      "Talabaga",
      "Darsdan darsga aniq yoʻl, topshiriqlar, fikr-mulohazalar, reyting va sertifikat.",
    ],
    faculty: [
      "Oʻqituvchiga",
      "Kursni tinglovchi sifatida oʻting va oʻz guruhlaringizni olib boring: mashgʻulotlar, tekshiruv, tahlil.",
    ],
    admin: [
      "Administratorga",
      "Foydalanuvchilar, rollar, roʻyxatdan oʻtish kodlari, statistika va harakatlar jurnali.",
    ],
  },
  ctaTitle: "Kasbingizdagi ogʻriqli muammodan boshlang",
  ctaText:
    "Birinchi dars ikki akademik soat davom etadi. Natija — keyingi qadamlar uchun asos boʻladigan muammo pasporti.",
  footer: "«SI-agent bilan loyiha» kursi · 5 modul · 36 soat · 5 tilda",
};
