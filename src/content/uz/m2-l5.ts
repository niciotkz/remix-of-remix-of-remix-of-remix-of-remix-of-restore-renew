import type { Lesson } from "../types";

export const lesson5: Lesson = {
  id: "m2-l5",
  num: 8,
  title: "5-bosqich. Kontekst, topshiriqlar, delegatsiya",
  hours: 2,
  goal: "Maqsadni boʻlaklarga ajratishni va agentga u taxmin qila olmaydigan kontekstni berishni oʻrganish.",
  outcome: "MoSCoW boʻyicha beklog, AGENTS.md, delegatsiya jurnali (10 ball, 5–6-haftalar).",
  theory: [
    {
      h: "Bu dars nima uchun: nega agent bilan usizdan koʻra sekinroq ishlash oson",
      figure: {
        kind: "bars",
        title: "SI vositalari bilan tajribali dasturchilar",
        caption: "METR, 2025: 16 dasturchi, oʻz loyihalaridagi 246 ta vazifa.",
        groups: [
          {
            label: "Ish tezligi",
            bars: [
              { label: "Kutilgan tezlashish", value: 24 },
              { label: "Ishdan keyin his qilingan tezlashish", value: 20 },
              { label: "Aslidagi sekinlashish", value: 19, accent: true },
            ],
          },
        ],
      },
      p: [
        "7-darsda agent birinchi kichik topshiriqni bajardi. Bundan keyin vazifalar koʻp boʻladi va asosiy koʻnikma dasturlash emas, vazifa qoʻyish boʻladi: nimani topshirish, qanday tartibda, qanday kontekst bilan va natijani qanday qabul qilish.",
        "Busiz agent vaqtni taxmin qilishga, siz esa qayta ishlashga sarflaysiz. Dars oxirida sizda beklog, AGENTS.md va delegatsiya jurnali boʻladi: bu 10 ball, 5–6-haftalarda topshiriladi.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "«Butun ilovani qil»",
            "Natijani qismlab tekshirib ham, ortga qaytarib ham boʻlmaydi",
            "Kichik vazifalar beklogi",
          ],
          [
            "«Hammasi muhim»",
            "Must shishib ketadi, gipotezani tekshirishga navbat yetmaydi",
            "MoSCoW",
          ],
          ["«Agent eslab qoladi»", "Uzun sessiyada qoidalar yoʻqoladi", "AGENTS.md"],
          ["«Tayyor»ga soʻzsiz ishonish", "Soxta tayyorlik", "Definition of Done va tekshiruv"],
          ["«Keyin yozaman»", "Hissangizning dalili yoʻq", "Vazifadan keyin darhol jurnal"],
        ],
      },
      rule: "Agentga javobgarlik emas, vazifa topshiriladi: hal qilasiz, tekshirasiz va qabul qilasiz siz.",
      example:
        "METR tadqiqotida (2025) tajribali dasturchilar oʻz loyihalaridagi vazifalarni SI vositalari bilan va ularsiz bajarishdi. Ishdan oldin ular 24% ga tezlashishni kutishgan, ishdan keyin 20% ga tezlashdik deb hisoblashgan, oʻlchov esa 19% ga sekinlashishni koʻrsatdi: vaqt tushuntirishga, kutishga va tekshirishga ketgan. Tezlik hissi — tezlik emas.",
    },
    {
      h: "Beklog, AGENTS.md, Definition of Done va delegatsiya jurnali nima",
      figure: {
        kind: "formula",
        title: "Delegatsiya sikli",
        parts: [
          { label: "Vazifa", value: "Beklogdan" },
          { label: "Reja", value: "Koddan oldin" },
          { label: "Amalga oshirish", value: "Tarmoqda" },
          { label: "Tekshiruv", value: "DoD boʻyicha" },
          { label: "Qayta aloqa", value: "Nimani tuzatish" },
          { label: "Versiya", value: "Kommit va jurnal" },
        ],
      },
      p: [
        "Kodni agent yozadi, javobgarlik esa sizda qoladi. Nima qilishni siz hal qilasiz, natijani tekshirasiz va qabul qilasiz. Bu ish juda tez ishlaydigan stajyorga rahbarlik qilishga oʻxshaydi: u tirishadi, kontekstni bilmaydi va baʼzan ishonch bilan xato qiladi.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Beklog",
            "Kichik tekshiriladigan vazifalarning tartiblangan roʻyxati",
            "Agent vazifalarni bittadan oladi",
          ],
          [
            "MoSCoW",
            "Must, Should, Could, Won’t",
            "Gipotezani nimasiz tekshirib boʻlmasligi koʻrinadi",
          ],
          [
            "Definition of Done",
            "Barcha vazifalar uchun umumiy tayyorlik mezoni",
            "«Tayyor» har doim bir xil maʼnoni anglatadi",
          ],
          [
            "Kontekst oynasi",
            "Model bir vaqtda qancha matnni hisobga oladi",
            "Agent nega unutishini tushuntiradi",
          ],
          [
            "AGENTS.md",
            "Agent uchun loyiha qoidalari fayli",
            "Qoidalar sessiyalar orasida yoʻqolmaydi",
          ],
          [
            "Few-shot",
            "Soʻrovdagi toʻgʻri javobning 1–2 ta misoli",
            "Model formatga aniqroq tushadi",
          ],
          ["Soxta tayyorlik", "«Tayyor», lekin natija ishlamaydi", "Eng koʻp uchraydigan nosozlik"],
          [
            "Delegatsiya jurnali",
            "Nima soʻralgan, nima olingan, nima tuzatilgan",
            "Hissangizni isbotlaydi; 10 ball",
          ],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: bu darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Maqsad → vazifalar", result: "10–15 ta vazifali beklog", tag: "15 daq" },
          { title: "Ustuvorliklar", result: "MoSCoW va DoD", tag: "5 daq" },
          { title: "Kontekst", result: "AGENTS.md", tag: "15 daq" },
          { title: "Birinchi Must vazifa", result: "Qabul qilingan PR", tag: "25 daq" },
          { title: "Jurnal", result: "Birinchi yozuv", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda siz agent uchun vazifa qoʻyuvchiga aylanasiz: maqsadni ajratasiz, kontekst berasiz va ishni qabul qilasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          ["1", "MVPni kichik tekshiriladigan vazifalarga ajratasiz", "15 daqiqa", "Beklog"],
          [
            "2",
            "Ustuvorliklarni belgilaysiz va tayyorlik mezonini yozasiz",
            "5 daqiqa",
            "MoSCoW va Definition of Done",
          ],
          ["3", "Agent uchun loyiha qoidalarini yozasiz", "15 daqiqa", "AGENTS.md"],
          [
            "4",
            "Birinchi Must vazifani delegatsiya siklidan oʻtkazasiz",
            "25 daqiqa",
            "Qabul qilingan PR",
          ],
          ["5", "Vazifani jurnalga yozasiz", "10 daqiqa", "Birinchi yozuvli jurnal"],
        ],
      },
      rule: "Uyda yana 2 ta Must vazifani bajarasiz va beklog, AGENTS.md va jurnalni topshirasiz: 10 ball, 5–6-haftalar.",
    },
    {
      h: "1-qadam. Maqsadni kichik vazifalarga ajrating",
      figure: {
        kind: "chain",
        title: "Maqsaddan agent uchun vazifagacha",
        start: "Prototip maqsadi",
        end: "Tekshirishga 10 daqiqa",
        items: ["Epiklar: yuklash, tahlil, jadval", "Vazifa: 1 MB gacha .txt yuklash sahifasi"],
      },
      p: [
        "Nima uchun: katta vazifani agent yomon bajaradi, siz esa uni tekshira olmaysiz. Kichigini 10 daqiqada tekshirish va qolganini yoʻqotmasdan ortga qaytarish mumkin.",
        "Maqsad → yirik qismlar (epiklar) → kichik tekshiriladigan vazifalar (beklog). Katta vazifani agent yomon bajaradi, siz esa uni tekshira olmaysiz.",
      ],
      table: {
        head: ["Yomon", "Yaxshi"],
        rows: [
          [
            "Yechimlarni tahlil qilish uchun ilova qil",
            "1 MB gacha .txt faylni yuklash sahifasini qoʻsh va uning matnini koʻrsat",
          ],
          [
            "Interfeysni yaxshila",
            "Tahlilni jadval koʻrinishida koʻrsat: qadam, iqtibos, sabab, keyingi qadam",
          ],
          ["SIni ula", "Modelga bitta yechim va bitta tipik xatoni yubor va javobni koʻrsat"],
        ],
      },
      rule: "Bitta vazifa = bitta PR = 10 daqiqada tekshiriladi.",
    },
    {
      h: "2-qadam. Ustuvorliklar va tayyorlik mezonini belgilang",
      figure: {
        kind: "equation",
        title: "Oʻquv keysi beklogi",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "5", label: "Must" },
          { value: "3", label: "Should" },
          { value: "2", label: "Could" },
          { value: "2", label: "Won’t" },
          { value: "12", label: "beklogdagi vazifa" },
        ],
      },
      p: [
        "Nima uchun: hamma narsaga vaqt yetmaydi. Ustuvorliklar asosiysini himoya qiladi: avval M1 modulidagi gipotezani usiz tekshirib boʻlmaydigan narsa.",
        "MoSCoW ustuvorliklarni belgilaydi. Definition of Done — barcha vazifalar uchun umumiy tayyorlik mezoni: masalan, ssenariy qoʻlda bosib oʻtilgan, kalitlar va haqiqiy maʼlumotlar yoʻq, jurnal yangilangan.",
      ],
      table: {
        head: ["Toifa", "Maʼnosi", "Oʻquv keysida"],
        rows: [
          [
            "Must",
            "Usiz gipotezani tekshirib boʻlmaydi",
            "Yuklash, xatolar xaritasi boʻyicha tahlil, sabablar jadvali",
          ],
          ["Should", "Muhim, lekin usiz ham boʻladi", "Jadvalni faylga eksport qilish"],
          ["Could", "Yoqimli qoʻshimcha", "Yechim matnida iqtibosni ajratib koʻrsatish"],
          [
            "Won’t (hozircha)",
            "Ongli ravishda qilmaymiz",
            "Foydalanuvchi rollari, boshqa tizimlar bilan integratsiya",
          ],
        ],
      },
      list: [
        "Ssenariy havola orqali qoʻlda bosib oʻtilgan.",
        "Faqat kerakli fayllar oʻzgargan.",
        "Kalitlar va haqiqiy maʼlumotlar yoʻq.",
        "Delegatsiya jurnali yangilangan.",
      ],
      rule: "Won’tni aniq yozing: shunda nimadan ongli ravishda voz kechganingiz koʻrinadi.",
    },
    {
      h: "3-qadam. Agentga kontekst bering: AGENTS.md",
      figure: {
        kind: "contrast",
        title: "Kontekstsiz va AGENTS.md bilan",
        bad: "Kontekstsiz",
        good: "AGENTS.md bilan",
        rows: [
          ["Agent stek va buyruqlarni taxmin qiladi", "Stek va buyruqlar yozilgan"],
          ["Keraksiz kutubxonalar qoʻshadi", "Qoidalarda taqiq"],
          ["Chatdagi qoidalar yoʻqoladi", "Qoidalar faylda, har safar oʻqiladi"],
          ["Har safar «tayyor» har xil maʼnoni anglatadi", "Definition of Done bir joyda"],
        ],
      },
      p: [
        "Nima uchun: agent faqat siz bergan narsani biladi. U taxmin qila olmaydigan kontekst — sifatning asosiy richagi.",
        "Agent faqat siz bergan va repozitoriyda turgan narsani biladi. Kontekst oynasi cheklangan: uzun sessiyada dastlabki tafsilotlar yoʻqoladi. Shuning uchun yangi vazifani yangi sessiyada boshlagan, doimiy qoidalarni esa faylda saqlagan maʼqul.",
        "AGENTS.md — loyiha ildizidagi qoidalar fayli. Codex va boshqa agentlar uni ishdan oldin oʻqiydi: stek, tuzilma, buyruqlar, taqiqlar, uslub.",
      ],
      rule: "Agar agentga biror narsani ikkinchi marta takrorlayotgan boʻlsangiz, uni AGENTS.mdga yozing.",
    },
    {
      h: "3-qadam. 6 blokli soʻrov yozing",
      figure: {
        kind: "formula",
        title: "Olti blokli soʻrov",
        parts: [
          { label: "Rol", value: "Kim sifatida ishlaydi" },
          { label: "Maqsad", value: "Nimani olish" },
          { label: "Kontekst", value: "Nimani bilish" },
          { label: "Cheklovlar", value: "Nima mumkin emas" },
          { label: "Format", value: "Qanday rasmiylashtirish" },
          { label: "Mezon", value: "Qachon tayyor" },
        ],
      },
      p: [
        "Nima uchun: bu soʻrov prototipingiz ichidagi model uchun kerak. Foydalanuvchi nimani koʻrishi unga bogʻliq.",
      ],
      table: {
        head: ["Blok", "Savol", "Oʻquv keysida"],
        rows: [
          [
            "Rol",
            "Model kim sifatida ishlaydi?",
            "Yechimni tahlil qilayotgan tajribali matematika oʻqituvchisi",
          ],
          [
            "Maqsad",
            "Nimani olish kerak?",
            "Xatoli qadamni, uning sababini va taʼlimning keyingi qadamini topish",
          ],
          ["Kontekst", "Nimani bilish kerak?", "Tipik xatolar xaritasi va yechim matni"],
          [
            "Cheklovlar",
            "Nima mumkin emas?",
            "Sabablarni oʻylab topmaslik, xatolar xaritasidan tashqari maslahat bermaslik",
          ],
          [
            "Natija formati",
            "Javobni qanday rasmiylashtirish kerak?",
            "Jadval: qadam, iqtibos, sabab, keyingi qadam",
          ],
          [
            "Tayyorlik mezoni",
            "Tayyor ekanini qanday bilish mumkin?",
            "Barcha qadamlar tekshirilgan, har bir xatoning iqtibosi bor",
          ],
        ],
      },
      example:
        "Kuchaytirgichlar: few-shot — toʻgʻri javobning 1–2 ta misoli toʻgʻridan-toʻgʻri soʻrovda; tuzilmali javob — natijani avtomatik tekshirish mumkin boʻlishi uchun jadval yoki JSON.",
    },
    {
      h: "3-qadam. Kengaytmalarni ehtiyotkorlik bilan ulang",
      figure: {
        kind: "outcomes",
        title: "Kengaytmani ulash kerakmi",
        items: [
          { title: "Ulash", text: "Vazifa uchun kerak, faqat oʻqish huquqi", tone: "go" },
          {
            title: "Oʻylab koʻrish",
            text: "Yozish yoki maʼlumotlarga kirish huquqini beradi",
            tone: "change",
          },
          {
            title: "Ulamaslik",
            text: "«Har ehtimolga qarshi» yoki nomaʼlum muallif",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: kengaytma agentga yangi maʼlumotlar va harakatlar, demak, 6-darsdagi yangi xavflarni ham beradi.",
        "Skills — agent koʻnikmalari; MCP — maʼlumotlar va harakatlarni ulash uchun ochiq protokol; plaginlar — tayyor kengaytmalar. Har bir kengaytma — yangi kirish huquqi, shuning uchun faqat keraklisini ulang.",
      ],
    },
    {
      h: "4-qadam. Delegatsiya siklidan oʻting",
      figure: {
        kind: "route",
        title: "Siklda kim nima qiladi",
        items: [
          { title: "Vazifa", result: "Beklogdan bitta vazifa", tag: "Siz" },
          { title: "Reja", result: "Koddan oldin nimani oʻzgartiradi", tag: "Agent" },
          { title: "Amalga oshirish", result: "Tarmoqdagi oʻzgarishlar", tag: "Agent" },
          { title: "Tekshiruv", result: "Definition of Done boʻyicha", tag: "Siz" },
          { title: "Versiya", result: "Merge va jurnalga yozuv", tag: "Siz" },
        ],
      },
      p: [
        "Nima uchun: sikl ishni soʻzga ishonib qabul qilishga yoʻl qoʻymaydi. Har bir aylana tekshiruv va yozuv bilan tugaydi, shuning uchun xatolar bir haftadan keyin emas, darhol ushlanadi.",
        "Agentdan avval rejani tasvirlab berishni soʻrang: qaysi fayllarni va qanday oʻzgartiradi. Rejadagi xatoni tuzatish koddagidan arzonroq. Keyin tarmoqda amalga oshirish, Definition of Done boʻyicha tekshiruv va qayta aloqa: nimani tuzatish kerak. Aylana versiya bilan tugaydi: merge va jurnalga yozuv.",
      ],
      rule: "Ishni agentning soʻzlariga koʻra emas, tayyorlik mezoniga koʻra qabul qiling.",
      example:
        "Keysda birinchi Must vazifa: «.txt fayl yuklashni qoʻshish». Agent 3 ta oʻzgarishdan iborat rejani tasvirlab berdi, reja qabul qilindi. Tekshiruv shakl istalgan hajmdagi faylni qabul qilishini koʻrsatdi. Qayta aloqa: «Hajmni 1 MB bilan chekla va tushunarli xatoni koʻrsat». Ikkinchi aylana tekshiruvdan oʻtdi, PR qabul qilindi, yozuv jurnalga tushdi.",
    },
    {
      h: "4-qadam. Delegatsiya nosozliklarini taniy biling",
      figure: {
        kind: "cards",
        title: "Beshta nosozlik va ularni qanday tanish mumkin",
        items: [
          {
            title: "Maqsaddan chetlashish",
            text: "Boshqa vazifani hal qiladi",
            note: "Mezonga qaytarish",
          },
          {
            title: "Soxta tayyorlik",
            text: "«Tayyor», lekin ishlamaydi",
            note: "Oʻzingiz tekshiring",
          },
          {
            title: "Kontekstni yoʻqotish",
            text: "Qarorlarni unutadi",
            note: "Yangi sessiya, AGENTS.md",
          },
          {
            title: "Ortiqcha bogʻliqliklar",
            text: "Keraksiz yangi kutubxonalar",
            note: "Taqiq va diff",
          },
          {
            title: "Tuzatishlar zanjiri",
            text: "Bitta tuzatish uch joyni buzadi",
            note: "Revert va kichikroq vazifa",
          },
        ],
      },
      p: [
        "Nima uchun: nosozliklar hammada takrorlanadi. Nosozlikni belgilaridan tanisangiz, agent bilan tortishishga bir soat emas, bir necha daqiqa sarflaysiz.",
      ],
      table: {
        head: ["Nosozlik", "Qanday koʻrinadi", "Nima qilish kerak"],
        rows: [
          [
            "Maqsaddan chetlashish",
            "Agent boshqa vazifani hal qiladi",
            "Tayyorlik mezoniga qaytarish, ortiqchasini ortga qaytarish",
          ],
          [
            "Soxta tayyorlik",
            "«Tayyor», lekin ishlamaydi",
            "Oʻzingiz tekshiring, tekshirish qadamlarini soʻrang",
          ],
          [
            "Kontekstni yoʻqotish",
            "Uzun sessiyada qarorlarni unutadi",
            "Yangi sessiya va AGENTS.mdga yozuv",
          ],
          [
            "Ortiqcha bogʻliqliklar",
            "Keraksiz kutubxonalar qoʻshdi",
            "AGENTS.mdda taqiq, diffni tekshirish",
          ],
          ["Tuzatishlar zanjiri", "Bitta tuzatish uch joyni buzadi", "Revert va kichikroq vazifa"],
        ],
      },
    },
    {
      h: "5-qadam. Delegatsiya jurnalini yuriting",
      figure: {
        kind: "formula",
        title: "Jurnalning bitta qatori",
        parts: [
          { label: "Sana", value: "12.03" },
          { label: "Nima soʻraldi", value: "Fayl yuklash" },
          { label: "Nima olindi", value: "Istalgan hajm" },
          { label: "Nima tuzatildi", value: "1 MB limit" },
          { label: "Qabul qilindi", value: "Ha" },
          { label: "Kommit", value: "a1b2c3" },
        ],
      },
      p: [
        "Nima uchun: bir oydan keyin nimani oʻzingiz hal qilganingizni, nimani agent qilganini eslay olmaysiz. Jurnal siz uchun eslab qoladi va himoyada mualliflikni isbotlaydi.",
        "Jurnal hissangizni koʻrsatadi: nimani siz hal qildingiz, nimani agent qildi, nimani tekshirdingiz va oʻzgartirdingiz. Bu 10 ball va mualliflik dalili: SI toʻgʻrisidagi qonunning 23-moddasiga koʻra, natija faqat insonning ijodiy hissasi boʻlgandagina muhofaza qilinadi.",
      ],
      rule: "Vazifadan keyin darhol yozing. Kechiktirib yozilgan jurnal tafsilotlarni va dalil qiymatini yoʻqotadi.",
      example:
        "12.03 | Fayl yuklashni qoʻshish | Shakl ishlaydi, lekin istalgan hajmni qabul qiladi | 1 MB limitni soʻradim | Ha | a1b2c3",
    },
  ],
  terms: [
    ["Beklog", "Kichik tekshiriladigan vazifalarning tartiblangan roʻyxati"],
    ["MoSCoW", "Must / Should / Could / Won’t"],
    ["Definition of Done", "Umumiy tayyorlik mezoni"],
    ["Kontekst oynasi", "Model bitta soʻrovda qancha tokenni hisobga oladi"],
    ["AGENTS.md", "Agent uchun loyiha qoidalari"],
    ["Few-shot", "Soʻrovdagi toʻgʻri javoblar misollari"],
    ["Soxta tayyorlik", "Agent hammasi tayyor deydi, natija esa ishlamaydi"],
    ["Delegatsiya jurnali", "Vazifalar yozuvi: nima soʻraldi, nima olindi, nima tuzatildi"],
    ["MCP", "Agentga maʼlumotlar va harakatlarni ulash protokoli"],
  ],
  templates: [
    {
      name: "AGENTS.md",
      body: "Maqsad: [prototip nima qiladi va kim uchun]\nStek: [texnologiyalar]\nTuzilma: [nima qayerda]\nBuyruqlar: [ishga tushirish, testlar]\nTaqiqlar: asosiy tarmoqda ishlamaslik; kelishmasdan kutubxona qoʻshmaslik; kalitlar va haqiqiy maʼlumotlarni saqlamaslik\nUslub: [interfeys tili, bezak]\nTayyorlik: [Definition of Done]\nHar bir vazifa oxirida nimani oʻzgartirganingni va buni qanday tekshirishni yoz.",
    },
    {
      name: "6 blokli soʻrov",
      body: "Rol, maqsad, kontekst, cheklovlar, natija formati, tayyorlik mezoni",
    },
    {
      name: "Delegatsiya sikli",
      body: "Vazifa → reja → amalga oshirish → tekshiruv → qayta aloqa → versiya",
    },
    {
      name: "Delegatsiya jurnali",
      body: "Sana | Nima soʻraldi | Nima olindi | Nima tuzatildi | Qabul qilindi (ha/yoʻq) | Kommit",
    },
  ],
  practice: {
    title: "Beklog va AGENTS.md",
    minutes: 70,
    steps: [
      "1-qadam. MVPni 10–15 ta kichik vazifaga ajrating, har birini 10 daqiqada tekshirish mumkin boʻlsin. (15 daq)",
      "2-qadam. MoSCoWni belgilang va 4–6 banddan iborat Definition of Done yozing. (5 daq)",
      "3-qadam. Shablon boʻyicha AGENTS.md yarating. (15 daq)",
      "4-qadam. Birinchi Must vazifani delegatsiya sikli orqali bajaring: vazifa → reja → amalga oshirish → tekshiruv. (25 daq)",
      "5-qadam. Uni delegatsiya jurnaliga yozing. (10 daq)",
    ],
    deliverable: "Beklog + AGENTS.md + birinchi yozuvli delegatsiya jurnali.",
  },
  homework: [
    "4-qadam. Yana 2 ta Must vazifani bajaring. Jurnalda kamida 3 ta yozuv boʻlishi kerak, ulardan kamida bittasi — nosozlik va tuzatish bilan.",
    "5-qadam. Beklog, AGENTS.md va jurnalni topshiring. Topshirish — 5–6-haftalar.",
  ],
  checklist: [
    "Beklogdagi har bir vazifani 10 daqiqada tekshirish mumkin.",
    "Mustda faqat usiz gipotezani tekshirib boʻlmaydigan narsa bor.",
    "Won’t aniq yozilgan.",
    "AGENTS.mdda taqiqlar, buyruqlar va tayyorlik mezoni bor.",
    "Jurnalda kommitli kamida 3 ta yozuv bor, bittasi — nosozlik va tuzatish bilan.",
  ],
  mistakes: [
    "Agentga «butun ilovani qil» vazifasini berish. Natijani na tekshirib, na qismlab ortga qaytarib boʻladi.",
    "Mustga hamma narsani yozish. Unda ustuvorliklar qolmaydi.",
    "Qoidalarni faqat boshda yoki chatda saqlash. Agent ularni yoʻqotadi.",
    "Ishni tayyorlik mezoniga koʻra emas, agentning soʻzlariga koʻra qabul qilish.",
    "Jurnalni keyinroq toʻldirish: tafsilotlar va dalil qiymati yoʻqoladi.",
  ],
  quiz: [
    {
      q: "Agent «hammasi tayyor» deb yozdi, lekin shakl yuborilmayapti. Bu…",
      options: ["Maqsaddan chetlashish", "Tuzatishlar zanjiri", "Soxta tayyorlik"],
      correct: 2,
      why: "Tayyorlik mezonini agentning soʻzlari emas, siz tekshirishingiz kerak.",
    },
    {
      q: "Qaysi vazifa agentga mos keladi?",
      options: [
        "Yechimlarni tahlil qilish uchun ilova qil",
        "1 MB gacha .txt faylni yuklash sahifasini qoʻsh va uning matnini koʻrsat",
        "Chiroyli boʻlishi uchun interfeysni yaxshila",
      ],
      correct: 1,
      why: "Vazifa kichik va uning natijasini bir necha daqiqada tekshirish mumkin.",
    },
    {
      q: "Uzun sessiyada agent arxitektura boʻyicha qaroringizni unutdi. Nima yordam beradi?",
      options: [
        "Qarorni AGENTS.mdga yozish va yangi sessiya boshlash",
        "Uni har bir xabarda takrorlash",
        "Qimmatroq modelga oʻtish",
      ],
      correct: 0,
      why: "Kontekst oynasi cheklangan, qoidalar faylini esa agent har safar ishlashda oʻqiydi.",
    },
    {
      q: "MoSCoWda Won’t nimani anglatadi?",
      options: [
        "Hech qachon kerak boʻlmaydigan narsa",
        "Sifatsiz vazifalar",
        "Hozir ongli ravishda qilinmaydigan narsa",
      ],
      correct: 2,
      why: "Aniq voz kechish MVPni kengayib ketishdan himoya qiladi. Keyinroq qarorni qayta koʻrib chiqish mumkin.",
    },
    {
      q: "Bitta xatoni tuzatish yana 3 joyni buzdi. Nima qilish kerak?",
      options: [
        "Agentdan oʻsha vazifada tuzatishni davom ettirishni soʻrash",
        "Revert qilish va kichikroq vazifa qoʻyish",
        "Qabul qilish va keyin hal qilish",
      ],
      correct: 1,
      why: "Tuzatishlar zanjiri ustidan yangi tuzatishlar bilan emas, ishchi versiyaga qaytish bilan davolanadi.",
    },
    {
      q: "Delegatsiya jurnali bahodan tashqari nima uchun kerak?",
      options: [
        "Hissangizni koʻrsatadi: nimani hal qildingiz va nimani tekshirdingiz",
        "Model ishini tezlashtiradi",
        "READMEni almashtiradi",
      ],
      correct: 0,
      why: "Himoyada nimani siz, nimani agent qilganini soʻrashadi. Jurnal ijodiy hissani ham tasdiqlaydi.",
    },
  ],
};
