import type { Syllabus } from "../types";

// Uzbek version of src/content/syllabus.ts: the programme document in the author's wording.
// Weeks, hours and points stay as in the Russian text (src/test/syllabus.test.ts checks them).
export const uzSyllabus: Syllabus = {
  eyebrow: "Sillabus",
  title: "AI Agent Development",
  subtitle: "Kasbiy muammodan innovatsion prototipgacha",
  note: "Sillabus kursning asosiy qismini tavsiflaydi: 1–4-modullar, 72 akademik soat. Ilmiy trek, startap-trek va ishga tushirish moduli (5–7-modullar) oʻz mezonlari bilan modul sahifalarida tavsiflangan; ular bilan birga dastur 98 soatni tashkil etadi. Har bir modulga oid chuqurlashtirish darslari soatlar hisobiga kirmaydi: ularning roʻyxati kurs dasturi sahifasida va har bir modulning «Chuqurlashtirish» boʻlimida berilgan.",
  highlights: [
    { value: "16", label: "hafta" },
    { value: "72", label: "akademik soat" },
    { value: "24 + 48 soat", label: "auditoriyada va mustaqil" },
    { value: "60 / 100", label: "sinovdan oʻtish uchun ball" },
  ],
  general: {
    title: "1. Umumiy maʼlumotlar",
    head: ["Parametr", "Tavsif"],
    rows: [
      ["Dastur nomi", "AI Agent Development: kasbiy muammodan innovatsion prototipgacha"],
      [
        "Format",
        "Amaliyotga yoʻnaltirilgan loyiha kursi; amaliy maʼruzalar, vorkshoplar, konsultatsiyalar, himoya",
      ],
      [
        "Hajm (tavsiya etiladi)",
        "16 hafta, 72 akademik soat: 24 soat auditoriyada (amaliy mashgʻulotlar), 48 soat loyiha va mustaqil ish",
      ],
      [
        "Auditoriya",
        "Har qanday mutaxassislik talabalari (pedagogika, iqtisodiyot va moliya, huquqshunoslik, qishloq xoʻjaligi, muhandislik va boshqalar)",
      ],
      [
        "Kirish talablari",
        "Bazaviy raqamli savodxonlik. Dasturlash tajribasi talab qilinmaydi: kodni SI-agent yaratadi, talaba esa vazifani qoʻyish, natijani tekshirish va yechimni tushunish uchun javob beradi",
      ],
      [
        "Asosiy vosita",
        "Codex (dasturiy taʼminot ishlab chiqish uchun SI-agent). Vosita ikkinchi darajali: dastur natijasi — talabaning oʻz prototipi",
      ],
      [
        "Dastur tamoyili",
        "Bitta talaba — bitta kasbiy muammo — bitta SI-agent — bitta ishlaydigan prototip",
      ],
      [
        "Yakuniy natija",
        "Yangiligi asoslangan amaldagi prototip, test hisoboti, ommaviy namoyish, portfoliodagi yozuv",
      ],
    ],
  },
  goal: {
    title: "2. Maqsad va vazifalar",
    goalLabel: "Maqsad",
    goal: "talabalarni SI-agent yordamida oʻz kasbiy sohasida innovatsion yechimlar yaratishga oʻrgatish. Dastur Codex bilan ishlashni oʻrgatish bilan cheklanmaydi: vosita ishlab chiqish vositasi boʻlib xizmat qiladi, asosiy natija esa talabaning real kasbiy muammoni hal qiladigan va yangilikka ega oʻz prototipidir.",
    tasksLabel: "Vazifalar",
    tasks: [
      "SI-agentlarning imkoniyatlari va cheklovlari haqida tushuncha shakllantirish;",
      "SI yordamida hal qilish mumkin boʻlgan kasbiy muammolarni aniqlash va ifodalashni oʻrgatish;",
      "agent bilan ishlab chiqishning toʻliq siklini oʻzlashtirish: vazifa qoʻyish, kontekst, topshirish, tekshirish, tuzatish;",
      "ishlaydigan ilovalar, algoritmlar va vositalar yaratishni oʻrgatish;",
      "verifikatsiya madaniyatini shakllantirish: kod, faktlar, mantiq, xavfsizlik va sifatni tekshirish;",
      "yangilikni asoslash, analoglar bilan solishtirish va gipotezani keyslarda tekshirishni oʻrgatish;",
      "prototipni nashr etish va uni ishonarli namoyish qilishni oʻrgatish.",
    ],
  },
  concept: {
    title: "3. Dastur konsepsiyasi",
    stages: [
      {
        name: "Kasbiy muammo",
        text: "Oʻz mutaxassisligidagi SI yordamida hal qilish mumkin boʻlgan aniq muammoni belgilaydi",
      },
      {
        name: "SI-agentni oʻzlashtirish",
        text: "Codexga vazifa qoʻyish, loyiha konteksti bilan ishlash, ishlab chiqishni topshirish, kodni tekshirish va xatolarni tuzatishni oʻrganadi",
      },
      {
        name: "Yangilikka ega yechim",
        text: "Oddiy sayt yoki chat-bot emas, balki noyob ssenariy, mantiq yoki vazifani hal qilishning yangi usuliga ega prototip yaratadi",
      },
      {
        name: "Tekshirish va aprobatsiya",
        text: "Prototipni real yoki oʻquv keyslarida sinaydi, mavjud yondashuv bilan solishtiradi, uning qiymatini tasdiqlaydi",
      },
    ],
  },
  competencies: {
    title: "4. Kompetensiyalar va taʼlim natijalari",
    head: ["Kompetensiya", "Kursdan keyin talaba quyidagilarni uddalaydi"],
    rows: [
      [
        "Problem Discovery",
        "kasbiy muammolarni aniqlash, muammo egalaridan intervyu olish, mavjud yechimlarni tahlil qilish",
      ],
      [
        "AI va AI Agent Literacy",
        "SI-agent nimani yaxshi bajarishi va qayerda xato qilishini tushuntirish; xavflarni baholash (gallyutsinatsiyalar, zaifliklar, maʼlumotlar sizib chiqishi)",
      ],
      [
        "Agentic Development",
        "Codex uchun vazifalarni ifodalash, loyiha kontekstini berish, ishni bosqichlarga boʻlish va ularni agentga topshirish",
      ],
      [
        "Prototype Engineering",
        "agent yordamida ishlaydigan ilovalar, algoritmlar va vositalar yaratish",
      ],
      [
        "Verification & Testing",
        "kod, faktlar, mantiq, xavfsizlik va natija sifatini tekshirish; testlar yozish va nuqsonlarni qayd etish",
      ],
      [
        "Innovation & Validation",
        "yangilikni asoslash, analoglar bilan solishtirish, gipotezani ifodalash va tekshirish",
      ],
      [
        "Deployment & Presentation",
        "prototipni nashr etish va uning ishini maqsadli auditoriyaga namoyish qilish",
      ],
    ],
  },
  plan: {
    title: "5. Kalendar-tematik reja",
    note: "Har bir hafta majburiy artefakt bilan yakunlanadi, u loyiha repozitoriysida va agent bilan ishlash jurnalida qayd etiladi.",
    head: ["Hafta", "Mavzu va mazmun", "Kompetensiya", "Artefakt"],
    blocks: [
      {
        title: "1-blok. Kasbiy muammo",
        weeks: [
          {
            week: 1,
            topic:
              "Kirish. Muammoni izlash: mutaxassislar bilan intervyu, ish jarayonlarini tahlil qilish, «SI uchun yaroqli» mezonlari",
            competency: "Problem Discovery",
            artifact:
              "Muammo gʻoyalari (3–5) va muammo pasporti: kim aziyat chekadi, yoʻqotish nimada, uni qanday oʻlchash mumkin",
          },
          {
            week: 2,
            topic:
              "Mavjud yechimlar tahlili. Analoglar xaritasi, «oq dogʻ»ni izlash. Gipotezani ifodalash",
            competency: "Problem Discovery",
            artifact:
              "5+ analog sharhi; yangilik haqidagi bayonot va qidiruv protokoli; yechim gipotezasi; muammoni tanlash",
          },
        ],
      },
      {
        title: "2-blok. SI-agentni oʻzlashtirish",
        weeks: [
          {
            week: 3,
            topic:
              "SI va SI-agentlar: imkoniyatlar, cheklovlar va xavflar. Ish joyi (Codex, GitHub, Vercel) va oʻz muammongiz boʻyicha birinchi prototip",
            competency: "AI va AI Agent Literacy",
            artifact: "Nashr etilgan prototip va xavflar xaritasi bilan loyiha pasporti",
          },
          {
            week: 4,
            topic:
              "Codex bilan tanishuv: muhit, kirish huquqlari, fayllar va maʼlumotlar bilan xavfsiz ishlash",
            competency: "Agentic Development",
            artifact: "Sozlangan ish muhiti; agentni birinchi marta ishga tushirish",
          },
          {
            week: 5,
            topic:
              "Vazifa qoʻyish: topshiriq tuzilmasi, qabul qilish mezonlari, loyiha konteksti (AGENTS.md, arxitektura tavsifi)",
            competency: "Agentic Development",
            artifact: "Loyiha konteksti fayli; qabul qilish mezonlari bilan agentga 3 ta topshiriq",
          },
          {
            week: 6,
            topic:
              "Bosqichlarni topshirish: rejalashtirish, vazifalarga boʻlish, iteratsiyalar, orqaga qaytarish. Agent bilan muloqot jurnali",
            competency: "Agentic Development",
            artifact: "Ishlab chiqish rejasi; promptlar va qarorlar jurnali",
          },
        ],
      },
      {
        title: "3-blok. Yangilikka ega yechim",
        weeks: [
          {
            week: 7,
            topic:
              "Yechim mexanizmini loyihalash: yangilik nimada — algoritm, usullar uygʻunligi, ssenariy, moslashtirish",
            competency: "Innovation & Validation",
            artifact:
              "Yechim konsepsiyasi: yangilik haqidagi bayonotni amalga oshiradigan mexanizm",
          },
          {
            week: 8,
            topic:
              "Prototip arxitekturasi. Maʼlumotlar: manbalar, sifat, maxfiylik. Agent bilan birga stekni tanlash",
            competency: "Prototype Engineering",
            artifact: "Arxitektura sxemasi; maʼlumotlar toʻplami / bilimlar bazasi",
          },
          {
            week: 9,
            topic: "MVP ishlab chiqish: yechim mantigʻining yadrosi",
            competency: "Prototype Engineering",
            artifact: "Asosiy ssenariysi ishlaydigan MVP",
          },
          {
            week: 10,
            topic:
              "Agent kodini tekshirish: oʻqish, revyu, testlar, nosozliklarni tuzatish. Talaba har bir modulni tushuntiradi",
            competency: "Verification & Testing",
            artifact: "Testlar toʻplami; kod revyusi hisoboti",
          },
          {
            week: 11,
            topic:
              "Prototipni rivojlantirish: interfeys, xatolarni qayta ishlash, natijaning tushuntiriluvchanligi. MVPning oraliq himoyasi",
            competency: "Prototype Engineering",
            artifact: "Prototip v1; oraliq himoya",
          },
        ],
      },
      {
        title: "4-blok. Tekshirish va aprobatsiya",
        weeks: [
          {
            week: 12,
            topic:
              "Faktlar, mantiq va xavfsizlikni tekshirish: xatolarga testlar, chegaraviy holatlar, gallyutsinatsiyalar, zaifliklar",
            competency: "Verification & Testing",
            artifact: "Verifikatsiya hisoboti va tuzatilgan nuqsonlar roʻyxati",
          },
          {
            week: 13,
            topic:
              "Aprobatsiya dizayni: real yoki oʻquv keyslari, metrikalar, solishtirish uchun bazaviy yondashuv",
            competency: "Innovation & Validation",
            artifact: "Aprobatsiya protokoli",
          },
          {
            week: 14,
            topic:
              "Aprobatsiyani oʻtkazish va natijalarni tahlil qilish. Mavjud yondashuv bilan solishtirish",
            competency: "Innovation & Validation",
            artifact: "Solishtirish natijalari; gipotezaning tasdiqlanishi yoki rad etilishi",
          },
        ],
      },
      {
        title: "Yakunlash",
        weeks: [
          {
            week: 15,
            topic: "Prototipni nashr etish, hujjatlashtirish, namoyish va pitchga tayyorgarlik",
            competency: "Deployment & Presentation",
            artifact: "Nashr etilgan prototip; yoʻriqnoma; namoyish ssenariysi",
          },
          {
            week: 16,
            topic: "Yakuniy himoya va namoyish. Refleksiya, portfolio",
            competency: "Deployment & Presentation",
            artifact: "Himoya; yakuniy materiallar toʻplami",
          },
        ],
      },
    ],
  },
  examples: {
    title: "6. Mutaxassisliklar boʻyicha prototip misollari",
    note: "Turli yoʻnalish talabalari faqat nomini oʻzgartirib, bir xil loyihalar qilmasligi muhim. Yangilik yechim mexanizmining oʻziga joylanadi.",
    head: ["Mutaxassislik", "Prototip", "Yangilik"],
    rows: [
      [
        "Pedagogika",
        "Shunchaki topshiriqlar yaratmaydigan, balki oʻquvchi mulohazalaridagi xatolarni aniqlaydigan, tushunmaslik sababini belgilaydigan va oʻqitishning keyingi qadamini tanlaydigan SI-agent",
        "Xato turi va fikrlash dinamikasiga qarab moslashish",
      ],
      [
        "Iqtisodiyot va moliya",
        "Kichik biznesning moliyaviy modelini tahlil qiladigan, kassa uzilishlari sabablarini aniqlaydigan va bir nechta rivojlanish ssenariysini tekshiradigan agent",
        "Faqat prognoz emas, sabablarni tushuntirish va muqobil yechimlarni solishtirish",
      ],
      [
        "Huquqshunoslik",
        "Vaziyatni taqdim etilgan meʼyoriy hujjatlar bilan solishtiradigan, qarama-qarshiliklarni topadigan va huquqiy tahlil uchun qaysi faktlar yetishmasligini koʻrsatadigan agent",
        "Manbalarga havolalar bilan tekshiriladigan asoslash zanjiri",
      ],
      [
        "Qishloq xoʻjaligi",
        "Ob-havo maʼlumotlari, tuproq xususiyatlari va xoʻjalik sharoitlariga qarab sugʻorish variantlarini solishtiradigan va suv sarfi bilan hosildorlik oʻrtasidagi murosani tushuntiradigan agent",
        "Tanlovi asoslangan shaxsiylashtirilgan ssenariylar",
      ],
      [
        "Muhandislik va texnik mutaxassisliklar",
        "Oʻquv uskunasi datchiklari koʻrsatkichlarini tahlil qiladigan, anomaliyalarni aniqlaydigan va diagnostik tekshiruvlar ketma-ketligini taklif qiladigan agent",
        "Anomaliyani aniqlashdan tushuntiriladigan diagnostikaga oʻtish",
      ],
    ],
  },
  project: {
    title: "7. Yakuniy loyihaga talablar",
    lead: "Yakuniy prototip beshta talabga javob berishi kerak:",
    requirements: [
      { name: "Kasbiy ahamiyat", text: "mutaxassislikning aniq vazifasini hal qiladi." },
      {
        name: "Yangilik",
        text: "maʼlum yechimlardan farq qiladigan mexanizm yoki yondashuvni taklif qiladi.",
      },
      {
        name: "Ishga yaroqlilik",
        text: "faqat gʻoya yoki taqdimot emas, balki amaldagi prototip bor.",
      },
      { name: "Tekshiriluvchanlik", text: "test oʻtkazilgan va natijalar koʻrsatilgan." },
      {
        name: "Muallif hissasi",
        text: "talaba yechim arxitekturasini tushunadi, mantiqni tushuntira oladi va SI ishini mustaqil tekshira oladi.",
      },
    ],
    nuanceLabel: "Muhim jihat.",
    nuance:
      "Har bir talaba prototipi ilmiy ixtiro boʻlavermaydi. Yangilik amaliy boʻlishi mumkin: yangi ish algoritmi, usullar uygʻunligi, mahalliy kasbiy vazifaga moslashtirish yoki original foydalanuvchi ssenariysi. Uni mavjud yechimlar bilan solishtirish orqali tasdiqlash kerak.",
    deliverablesTitle: "Yakuniy paket tarkibi",
    deliverables: [
      "Muammo pasporti va analoglar sharhi",
      "Ishlaydigan, nashr etilgan prototip va kod repozitoriysi",
      "Loyiha konteksti fayli va SI-agent bilan ishlash jurnali",
      "Verifikatsiya va test hisoboti",
      "Aprobatsiya protokoli va mavjud yondashuv bilan solishtirish natijalari",
      "Taqdimot va namoyish (8–10 daqiqa), savollarga javoblar bilan",
    ],
  },
  grading: {
    title: "8. Baholash",
    head: ["Element", "Ball", "Qachon"],
    rows: [
      { item: "Muammo pasporti, analoglar sharhi, gipoteza", points: 10, when: "2-hafta" },
      {
        item: "Loyiha konteksti va agent bilan ishlash jurnali",
        points: 10,
        when: "5–6-haftalar, kurs oxirigacha yangilanib boradi",
      },
      { item: "MVP va oraliq himoya", points: 15, when: "11-hafta" },
      { item: "Verifikatsiya va test hisoboti", points: 15, when: "12-hafta" },
      { item: "Aprobatsiya va yangilikni tasdiqlash", points: 15, when: "14-hafta" },
      { item: "Yakuniy prototip (ishga yaroqlilik, sifat)", points: 25, when: "16-hafta" },
      {
        item: "Himoya va arxitekturani tushunish (ogʻzaki savollar)",
        points: 10,
        when: "16-hafta",
      },
    ],
    totalLabel: "Jami",
    criteriaTitle: "Yakuniy loyiha mezonlari",
    criteria: {
      head: ["Mezon", "Yuqori daraja", "Yetarli boʻlmagan daraja"],
      rows: [
        [
          "Kasbiy ahamiyat",
          "Muammo aniq, muammo egalari tomonidan tasdiqlangan, oʻlchanadigan samara bor",
          "Muammo mavhum yoki oʻylab topilgan",
        ],
        [
          "Yangilik",
          "Analoglardan farqi ifodalangan va solishtirish bilan tasdiqlangan",
          "Oʻz mexanizmiga ega boʻlmagan oddiy chat-bot yoki sayt",
        ],
        [
          "Ishga yaroqlilik",
          "Asosiy ssenariy barqaror ishlaydi va takrorlanadi",
          "Faqat maket yoki taqdimot",
        ],
        [
          "Tekshiriluvchanlik",
          "Testlar, metrikalar, keyslardagi natijalar, baza bilan solishtirish bor",
          "Test oʻtkazilmagan yoki hujjatlashtirilmagan",
        ],
        [
          "Muallif hissasi",
          "Talaba arxitekturani tushuntiradi, agent xatolarini topadi va tuzatadi",
          "Kod va mantiqni tushuntira olmaydi",
        ],
      ],
    },
    passRule:
      "Sinovdan oʻtish uchun kamida 60 ball toʻplash kerak, bunda yakuniy loyihaning beshta mezonining har biri boʻyicha minimal darajaga erishilishi lozim. Amaldagi prototipsiz himoya hisobga olinmaydi.",
  },
  policy: {
    title: "9. SIdan foydalanish siyosati va xavfsizlik",
    items: [
      "SI-agentdan foydalanishga ruxsat beriladi va u majburiy, lekin har bir qadam jurnalda qayd etiladi; talaba tushuntira olmaydigan natija hisobga olinmaydi.",
      "Agentning faktlari, kodi va xulosalarini tekshirish uchun talaba javobgar.",
      "Shaxsiy, maxfiy va tijorat jihatidan nozik maʼlumotlar loyihaga yuklanmaydi; aprobatsiya uchun anonimlashtirilgan yoki oʻquv maʼlumotlari ishlatiladi.",
      "Yuqori xavfli sohalardagi loyihalarda (huquq, tibbiyot, moliya, muhandislik xavfsizligi) prototip oʻquv prototipi sifatida taqdim etiladi va kasbiy qarorning oʻrnini bosmaydi.",
      "Manbalar, maʼlumotlar va analoglardan olingan yechimlar aniq koʻrsatiladi.",
    ],
  },
  resources: {
    title: "10. Resurslar va infratuzilma",
    items: [
      "Codex va ishlab chiqish muhitiga kirish (lokal yoki bulutda)",
      "Har bir loyiha uchun repozitoriy (versiyalarni boshqarish tizimi)",
      "Prototipni nashr etish platformasi (statik va server ilovalari uchun hosting)",
      "Shablonlar: muammo pasporti, loyiha konteksti fayli, promptlar jurnali, verifikatsiya hisoboti, aprobatsiya protokoli",
      "Konsultatsiyalar va muammolar ahamiyatini baholash uchun mutaxassisliklar boʻyicha professional mentorlar",
    ],
  },
  organization: {
    title: "11. Tashkil etish boʻyicha tavsiya",
    paragraphs: [
      "Dastur «bitta talaba — bitta kasbiy muammo — bitta SI-agent — bitta ishlaydigan prototip» tamoyili atrofida qurilgan. Shu tufayli Codex ishlab chiqish vositasi boʻlib qoladi, taʼlim natijasi esa kasbiy kompetensiya va talaba oʻz portfoliosiga kiritishi mumkin boʻlgan innovatsion loyiha boʻladi.",
      "Hajm, haftalar soni va ballarni tashkilotingiz formatiga (intensiv, semestr, modul) moslashtirish mumkin.",
    ],
  },
};
