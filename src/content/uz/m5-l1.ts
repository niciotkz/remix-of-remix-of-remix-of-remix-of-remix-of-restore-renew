import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m5-l1",
  num: 16,
  title: "Mijoz, bozor, biznes-model",
  hours: 2,
  goal: "Kim toʻlashini, ular qanchaligini va nima uchun toʻlashini tushunish.",
  outcome: "Lean Canvas va TAM/SAM/SOMni pastdan yuqoriga hisoblash.",
  theory: [
    {
      h: "Bu dars nima uchun: nega yaxshi mahsulot oʻz-oʻzidan sotilmaydi",
      figure: {
        kind: "stages",
        title: "Loyiha yoʻlida qayerdasiz",
        here: "Siz shu yerdasiz",
        current: 2,
        items: [
          { title: "Prototip", text: "M2: ishlaydi" },
          { title: "Aprobatsiya", text: "M3: odamlarga yordam beradi" },
          { title: "Bozor", text: "M5: kim va qancha toʻlaydi" },
          { title: "Ishga tushirish", text: "M5: iqtisod, huquqlar, reja" },
        ],
      },
      p: [
        "Aprobatsiya prototip oʻqituvchiga yordam berishini isbotladi. Lekin koʻpincha undan foydalanadigan odam emas, boshqasi toʻlaydi va u faqat foyda narx va ovoragarchilikdan koʻp boʻlgandagina toʻlaydi. Dars shu odamni qanday topish, bunday odamlar qancha ekanini hisoblash va biznes-modelni bitta sahifaga yigʻish haqida.",
        "«Bozor kichik» degan halol xulosa ham natija: u qanday pul izlash kerakligini va umuman izlashga arziydimi, shuni koʻrsatadi.",
      ],
      table: {
        head: ["Turi", "Maqsad", "Qanday oʻsadi", "Oʻquv keysida"],
        rows: [
          [
            "Oʻquv loyihasi",
            "Gipotezani tekshirish va ishni himoya qilish",
            "Oʻsishi shart emas",
            "Kurs uchun prototip",
          ],
          [
            "Kichik biznes",
            "Maʼlum model boʻyicha barqaror daromad",
            "Odamlar soni bilan birga",
            "Xususiy maktablar uchun agentni sozlash",
          ],
          [
            "Startap",
            "Miqyoslash mumkin boʻlgan modelni topish",
            "Daromad xarajatlardan tezroq oʻsadi",
            "Maktablar uchun obuna",
          ],
        ],
      },
      rule: "Oʻquv loyihasi startapga aylanmasligi ham mumkin. Bu normal: avval toʻlaydigan odam bormi, tekshiring.",
      example:
        "CB Insights yopilgan 111 ta startapni tahlil qildi: 35% i sabab sifatida bozorga ularning mahsuloti kerak boʻlmay chiqqanini aytgan (2021). Bu pul yetishmasligidan keyin ikkinchi eng koʻp uchraydigan sabab. U pul sarflanishidan ancha oldin qogʻozda va suhbatlarda tekshiriladi.",
    },
    {
      h: "Xaridor, segment, TAM/SAM/SOM va Lean Canvas nima",
      figure: {
        kind: "formula",
        title: "Biznes-model nimalardan yigʻiladi",
        parts: [
          { label: "Xaridor", value: "Kim hal qiladi va toʻlaydi" },
          { label: "Segment", value: "Kimdan boshlash kerak" },
          { label: "Qiymat", value: "Puldagi foyda" },
          { label: "Bozor", value: "Mijozlar × narx × chastota" },
          { label: "Canvas", value: "Hammasi bitta sahifada" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: kim toʻlaydi, bunday mijozlar qancha va nega ularga toʻlash foydali.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Startap",
            "Miqyoslanadigan modelni izlayotgan vaqtinchalik tashkilot (Stiv Blank)",
            "Kichik biznesdan farqlash uchun",
          ],
          ["Xaridor", "Kim qaror qabul qiladi va toʻlaydi", "Foydalanuvchi koʻpincha toʻlamaydi"],
          [
            "Birinchi segment",
            "Ish boshlanadigan mijozlar guruhi",
            "Hammaga birdaniga sotib boʻlmaydi",
          ],
          ["Qiymat taklifi", "Mijoz uchun raqamlardagi foyda", "Narxni foyda bilan bogʻlash"],
          [
            "TAM / SAM / SOM",
            "Butun bozor / kirish mumkin boʻlgani / erishsa boʻladigani",
            "Imkoniyat hajmini tushunish",
          ],
          ["Lean Canvas", "Bitta sahifadagi biznes-model", "Gipotezalarni yaxlit koʻrish"],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Rollar", result: "Foydalanuvchi, xaridor, taʼsir qiluvchi", tag: "10 daq" },
          { title: "Birinchi segment", result: "Ogʻriq, byudjet, kirish", tag: "5 daq" },
          { title: "Lean Canvas", result: "Belgilari bilan 9 ta blok", tag: "20 daq" },
          { title: "Bozor", result: "Manbalari bilan TAM/SAM/SOM", tag: "15 daq" },
          { title: "Intervyu", result: "Xaridorga savollar", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda biznes-modelni yigʻasiz va xaridor bilan suhbatga tayyorlanasiz. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "Foydalanuvchi, xaridor va taʼsir qiluvchini ajratasiz",
            "10 daqiqa",
            "Rollar xaritasi",
          ],
          ["2", "Birinchi segmentni tanlaysiz", "5 daqiqa", "Asoslangan bitta segment"],
          [
            "3",
            "Qiymatni ifodalaysiz va Lean Canvasni toʻldirasiz",
            "20 daqiqa",
            "Belgilari bor Canvas",
          ],
          ["4", "Bozorni pastdan yuqoriga hisoblaysiz", "15 daqiqa", "Manbalari bilan TAM/SAM/SOM"],
          ["5", "Xaridorga savollar tayyorlaysiz", "10 daqiqa", "Intervyu ssenariysi"],
        ],
      },
      rule: "Modeldagi har bir raqam intervyu, statistika yoki toʻlov uni tasdiqlamaguncha — gipoteza.",
    },
    {
      h: "1-qadam. Foydalanuvchini xaridordan ajrating",
      figure: {
        kind: "cards",
        title: "Keysda mahsulot atrofidagi uchta rol",
        items: [
          {
            title: "Foydalanuvchi",
            text: "Vaqtni tejaydimi, qulaymi",
            note: "Matematika oʻqituvchisi",
          },
          { title: "Xaridor", text: "Oʻzini oqlaydimi", note: "Maktab direktori" },
          { title: "Taʼsir qiluvchi", text: "Xavflar yoʻqmi", note: "Direktor oʻrinbosari" },
        ],
      },
      p: [
        "Nima uchun: shifokor foydalanadi, klinika toʻlaydi. Talaba foydalanadi, universitet toʻlaydi. Bular turli savollari bor turli odamlar, shuning uchun ikkalasidan ham intervyu oling.",
      ],
      table: {
        head: ["Rol", "Nima muhim", "Nima soʻrash kerak", "Oʻquv keysida"],
        rows: [
          [
            "Foydalanuvchi",
            "Vaqtni tejaydimi, qulaymi",
            "«Buni oxirgi marta qanday qilgansiz?»",
            "Matematika oʻqituvchisi",
          ],
          [
            "Xaridor",
            "Oʻzini oqlaydimi",
            "«Oʻxshash vositani qanday sotib olgansiz? Kim hal qilgan, qaysi byudjetdan?»",
            "Maktab direktori",
          ],
          [
            "Taʼsir qiluvchi",
            "Xavflar yoʻqmi",
            "«Yangi servisni ulashdan oldin nimani tekshirasiz?»",
            "Direktor oʻrinbosari",
          ],
        ],
      },
      rule: "«Qancha toʻlagan boʻlardingiz?» deb soʻramang. Oʻxshash narsa uchun hozir qancha toʻlashlarini va qaror qanday qabul qilinganini soʻrang.",
    },
    {
      h: "2-qadam. Birinchi segmentni tanlang",
      figure: {
        kind: "matrix",
        title: "Keysdagi birinchi segment",
        head: ["Segment", "Oʻtkir ogʻriq", "Byudjet bor", "Yetib borish oson"],
        rows: [
          { name: "Maktab va litsey tarmoqlari", cells: ["+", "+", "−"] },
          { name: "1–3 oʻqituvchili xususiy maktablar va markazlar", cells: ["+", "+", "+"] },
          { name: "Xususiy repetitorlar", cells: ["±", "−", "+"] },
        ],
        legend: "+ ha · ± qisman · − yoʻq. Uchala belgi ham «ha» boʻlgan joydan boshlanadi.",
      },
      p: [
        "Nima uchun: hammadan birdaniga boshlab boʻlmaydi. Birinchi segmentni uchta belgi boʻyicha tanlang: ogʻriq oʻtkir, byudjet bor, odamlarga yetib borish mumkin.",
      ],
      table: {
        head: ["Segment", "Ogʻriq", "Byudjet", "Kirish", "Xulosa"],
        rows: [
          [
            "Maktab va litsey tarmoqlari",
            "Yuqori",
            "Katta",
            "Qiyin: uzoq xaridlar, oʻz IT xizmatlari",
            "Keyinroq",
          ],
          [
            "1–3 ta matematika oʻqituvchisi bor xususiy maktablar va oʻquv markazlari",
            "Yuqori",
            "Bor",
            "Oson: tanish oʻqituvchilar orqali",
            "Shu yerdan boshlash",
          ],
          ["Xususiy repetitorlar", "Oʻrtacha", "Kichik", "Oson", "Keyin mumkin"],
        ],
      },
    },
    {
      h: "3-qadam. Qiymatni pulda ifodalang",
      figure: {
        kind: "equation",
        title: "Xususiy maktab uchun oylik foyda",
        items: [
          { value: "15 daq", label: "toʻplamdagi tejash" },
          { value: "52", label: "oyiga toʻplam" },
          { value: "5 000 ₸", label: "oʻqituvchining bir soatlik ishi" },
          { value: "65 000 ₸", label: "oyiga foyda" },
        ],
        ops: ["×", "×", "="],
      },
      p: [
        "Nima uchun: qiymat funksiyalarda emas, mijoz uchun foydada ifodalanadi. Narx bu foydadan sezilarli darajada past boʻlishi kerak, aks holda sotib olishning maʼnosi yoʻq.",
      ],
      example:
        "Oʻqituvchi yechimlarni qoʻlda tahlil qiladigan xususiy maktablar uchun agent toʻplamni tahlil qilishni 43 daqiqadan 28 daqiqaga qisqartiradi va umumiy SI-chatlardan farqli oʻlaroq oʻquvchilar ismlarini tashqariga uzatmaydi. Foyda: 15 daqiqa × oyiga 52 ta toʻplam = 13 soat; 13 × 5 000 ₸ = oyiga 65 000 ₸. 25 000 ₸ narx mijozga foyda qoldiradi.",
      rule: "Qiymat taklifi formulasi: [muammo]si bor [segment] uchun [mahsulot] [analog]dan farqli oʻlaroq [raqamlardagi foyda] beradi.",
    },
    {
      h: "3-qadam. Pulni qanday olishni hal qiling",
      figure: {
        kind: "matrix",
        title: "SI-mahsulot uchun toʻlov modellari",
        head: ["Model", "Bashorat qilinadigan daromad", "Marjani himoya qiladi", "Tez sotuvlar"],
        rows: [
          { name: "Obuna", cells: ["+", "±", "+"] },
          { name: "Foydalanish uchun", cells: ["−", "+", "+"] },
          { name: "Tashkilot litsenziyasi", cells: ["+", "±", "−"] },
          { name: "Joriy etish", cells: ["±", "+", "−"] },
          { name: "Freemium", cells: ["−", "−", "+"] },
        ],
        legend: "+ ha · ± limitlar va shartnomaga bogʻliq · − yoʻq.",
      },
      p: [
        "Nima uchun: oddiy dasturda yangi mijoz deyarli hech narsaga tushmaydi, SI-mahsulotda esa modelga har bir soʻrov pul turadi. Toʻlov modeli bu soʻrovlar uchun kim toʻlashini hal qiladi.",
      ],
      table: {
        head: ["Model", "Qanday toʻlashadi", "Qachon mos keladi", "SI-mahsulot uchun xavf"],
        rows: [
          [
            "Obuna",
            "Har oy qatʼiy summa",
            "Vazifa muntazam",
            "Faol mijoz marjani yeb qoʻyadi: limitlar kerak",
          ],
          [
            "Foydalanish uchun",
            "Ishlar toʻplami yoki soʻrov uchun",
            "Vazifa muntazam emas",
            "Daromadni bashorat qilish qiyin",
          ],
          [
            "Tashkilot litsenziyasi",
            "Tashkilot hamma uchun toʻlaydi",
            "Xaridor — universitet yoki kompaniya",
            "Uzoq sotuvlar",
          ],
          [
            "Joriy etish",
            "Sozlash uchun bir martalik va qoʻllab-quvvatlash uchun",
            "Har bir mijoz oʻziga xos",
            "Yomon miqyoslanadi",
          ],
          [
            "Freemium",
            "Asosiysi bepul, qolgani pullik",
            "Foydalanuvchilar juda koʻp",
            "Modelga har bir bepul soʻrov pul turadi",
          ],
        ],
      },
    },
    {
      h: "3-qadam. Lean Canvasni toʻldiring va tasdiqlanganini belgilang",
      figure: {
        kind: "matrix",
        title: "Keysning Lean Canvasi: maʼlumotlar nimani tasdiqlagan",
        head: ["Blok", "Tasdiqlangan"],
        rows: [
          { name: "Muammo", cells: ["+"] },
          { name: "Segmentlar", cells: ["±"] },
          { name: "Qiymat taklifi", cells: ["+"] },
          { name: "Yechim", cells: ["+"] },
          { name: "Kanallar", cells: ["?"] },
          { name: "Daromadlar", cells: ["?"] },
          { name: "Xarajatlar", cells: ["±"] },
          { name: "Asosiy metrikalar", cells: ["±"] },
          { name: "Noyob ustunlik", cells: ["?"] },
        ],
        legend:
          "+ M1 va M3 maʼlumotlari · ± qisman · ? hozircha gipoteza. «?» belgili savollar xaridorlar bilan intervyuga ketadi.",
      },
      p: [
        "Nima uchun: bitta sahifadagi biznes-model. Bu gipotezalar toʻplami, shuning uchun M1 va M3 maʼlumotlari nimani tasdiqlaganini va nimani hali tasdiqlamaganini belgilang.",
      ],
      table: {
        head: ["Blok", "Savol", "Oʻquv keysida"],
        rows: [
          [
            "Muammo",
            "Qaysi 3 ta muammo asosiy?",
            "Tahlilga ketadigan vaqt, oʻtkazib yuborishlar, ishni chatga qoʻyib boʻlmaydi",
          ],
          [
            "Segmentlar",
            "Birinchi mijozlar kim?",
            "1–3 ta matematika oʻqituvchisi bor xususiy maktablar va oʻquv markazlari",
          ],
          [
            "Qiymat taklifi",
            "Nega aynan siz?",
            "Oʻquvchilar ismlarini tashqariga uzatmasdan xatolar xaritasi boʻyicha tahlil",
          ],
          [
            "Yechim",
            "Qaysi 3 ta funksiya asosiy?",
            "Anonimlashtirish, tahlil, iqtiboslar va keyingi qadam koʻrsatilgan jadval",
          ],
          [
            "Kanallar",
            "Mijozlarga qanday yetib borish mumkin?",
            "Tanish oʻqituvchilar, soha chatlari, konferensiyalar",
          ],
          ["Daromadlar", "Qanday va qancha toʻlashadi?", "Oyiga 25 000 ₸ lik obuna"],
          [
            "Xarajatlar",
            "Pul nimaga ketadi?",
            "Modelga soʻrovlar, hosting, mijozlarni jalb qilish",
          ],
          [
            "Asosiy metrikalar",
            "Oʻsayotganimizni qanday bilamiz?",
            "Faol maktablar, haftasiga toʻplamlar",
          ],
          [
            "Noyob ustunlik",
            "Nimani koʻchirish qiyin?",
            "Mavzular boʻyicha xatolar xaritalari kutubxonasi, oʻqituvchilar ishonchi",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Bozorni pastdan yuqoriga hisoblang",
      figure: {
        kind: "funnel",
        title: "Keysning maktablardagi bozori (har biri × 25 000 ₸ × 12)",
        items: [
          { value: 8000, label: "TAM: barcha maktablar — 2,4 mlrd ₸" },
          { value: 1500, label: "SAM: Olmaota va Astanadagi xususiylari — 450 mln ₸" },
          { value: 75, label: "SOM: 1–3 yilda — 22,5 mln ₸" },
        ],
      },
      p: [
        "Nima uchun: shunday hisoblang: mijozlar soni × narx × chastota. «10 mlrd $ lik bozorning 1% i» degan ibora hech narsani isbotlamaydi: shu yoʻl bilan istalgan raqamni olish mumkin.",
      ],
      table: {
        head: ["Daraja", "Bu nima", "Keysdagi hisob", "Yillik jami"],
        rows: [
          ["TAM", "Butun bozor", "8 000 maktab × 25 000 ₸ × 12 oy", "2,4 mlrd ₸"],
          [
            "SAM",
            "Sizga ochiq segment",
            "Olmaota va Astanadagi 1 500 ta xususiy maktab va oʻquv markazi × 25 000 ₸ × 12",
            "450 mln ₸",
          ],
          [
            "SOM",
            "1–3 yilda haqiqatan erishsa boʻladigan ulush",
            "75 maktab (SAMning 5% i) × 25 000 ₸ × 12",
            "22,5 mln ₸",
          ],
        ],
      },
      rule: "Har bir raqamning manbasi boʻlishi kerak: Milliy statistika byurosi, soha assotsiatsiyasi, intervyularingiz. Taxminlarni belgilab qoʻying.",
      example:
        "Yiliga 22,5 mln ₸ — bu venchur fondi uchun kompaniya emas, kichik biznes. Bunday xulosa foydali: u qanday pul izlash kerakligini va umuman izlashga arziydimi, shuni koʻrsatadi.",
    },
    {
      h: "5-qadam. Xaridor bilan intervyuga tayyorlaning",
      figure: {
        kind: "contrast",
        title: "Xaridorga savollar",
        bad: "Yomon savol",
        good: "Yaxshi savol",
        rows: [
          ["Qancha toʻlagan boʻlardingiz?", "Hozir oʻxshash narsa uchun qancha toʻlaysiz?"],
          ["Sizga obuna yoqarmidi?", "Oxirgi marta qaysi vositani sotib olgansiz?"],
          ["Foydalanasizmi?", "Kim hal qilgan va kim toʻsib qoʻyishi mumkin edi?"],
        ],
      },
      p: [
        "Nima uchun: xaridor xushmuomalalik bilan har qanday narsani vaʼda qiladi. Oʻtgan xaridlar va byudjetlar haqiqatni aytadi. Bu M1 modulidagi Mom Test qoidasining aynan oʻzi, faqat toʻlaydigan odam uchun.",
      ],
      list: [
        "Bu vazifani hozir qanday hal qilasiz va bu qanchaga tushadi?",
        "Oxirgi marta qaysi oʻxshash vositani sotib olgansiz?",
        "Kim qaror qabul qilgan va kim uni toʻsib qoʻyishi mumkin edi?",
        "Qaysi byudjetdan toʻlagansiz va xarid qancha vaqt olgan?",
        "Ulashdan oldin nimani tekshirgansiz?",
      ],
      rule: "Birinchi intervyularning maqsadi — sotish emas, bu yerda qanday sotib olishlarini tushunish. Bu tushunchasiz sotuv xarid bosqichida barbod boʻladi.",
    },
  ],
  terms: [
    [
      "Startap",
      "Takrorlanadigan va miqyoslanadigan biznes-modelni izlayotgan vaqtinchalik tashkilot",
    ],
    ["Xaridor", "Qaror qabul qiladigan va toʻlaydigan odam; foydalanuvchi boʻlmasligi mumkin"],
    ["TAM / SAM / SOM", "Butun bozor / kirish mumkin boʻlgani / erishsa boʻladigani"],
    ["Pastdan yuqoriga hisoblash", "Mijozlar soni × narx × chastota, manbalari bilan"],
    ["Qiymat taklifi", "Mahsulot kimga va qanday foyda beradi"],
    ["Lean Canvas", "Bitta sahifadagi biznes-model"],
    ["Freemium", "Asosiy versiya bepul, kengaytirilgani pullik"],
  ],
  templates: [
    {
      name: "Qiymat taklifi",
      body: "[Muammo]si bor [segment] uchun [mahsulot] [analog]dan farqli oʻlaroq [raqamlardagi foyda] beradi.",
    },
    {
      name: "Bozorni hisoblash",
      body: "TAM: [barcha mijozlar] × [narx] × [chastota] = [jami]\nSAM: [kirish mumkin boʻlgan mijozlar] × [narx] × [chastota] = [jami]\nSOM: [1–3 yildagi real ulush] × [narx] × [chastota] = [jami]\nHar bir raqamning manbasi: [havola yoki intervyu, sana]",
    },
    {
      name: "Xaridorga savollar",
      body: "1. Bu vazifani hozir qanday hal qilasiz va bu qanchaga tushadi?\n2. Oxirgi marta qaysi oʻxshash vositani sotib olgansiz?\n3. Kim qaror qabul qilgan va kim uni toʻsib qoʻyishi mumkin edi?\n4. Qaysi byudjetdan toʻlagansiz?\n5. Xarid qancha vaqt olgan?\n6. Ulashdan oldin nimani tekshirgansiz?\n7. Yana kim bilan gaplashishim kerak?",
    },
    {
      name: "Prompt: biznes-modelni tanqid qilish",
      body: "Mana Lean Canvas: [kanvas]. Mana intervyu maʼlumotlari: [anonimlashtirilgan maʼlumotlar].\nMaʼlumotlar tasdiqlamagan bloklarni belgila. Foydalanuvchi va xaridor qayerda aralashib ketganini, narx qayerda foyda bilan bogʻlanmaganini va qaysi raqamlarni tekshirish kerakligini top. Maʼlumot oʻylab topma. Maqtama, faqat muammolarni sanab oʻt.",
    },
  ],
  practice: {
    title: "Canvas va bozor",
    minutes: 60,
    steps: [
      "1-qadam. Foydalanuvchi, xaridor va taʼsir qiluvchini ajrating. Har biri uchun nima muhimligini yozing. (10 daq)",
      "2-qadam. Birinchi segmentni uchta belgi boʻyicha tanlang: ogʻriq, byudjet, kirish. (5 daq)",
      "3-qadam. M1 va M3 maʼlumotlariga tayanib Lean Canvasni toʻldiring. Tasdiqlanganini belgilang. (20 daq)",
      "4-qadam. TAM, SAM va SOMni raqamlar manbalari bilan pastdan yuqoriga hisoblang. (15 daq)",
      "5-qadam. Xaridorga byudjet va xarid jarayoni haqida savollar tayyorlang. (10 daq)",
    ],
    deliverable: "Lean Canvas + manbalari bilan bozor hisobi + xaridorga savollar.",
  },
  homework: [
    "5-qadam. Xaridorlar bilan byudjet va xarid jarayoni haqida 3 ta intervyu oʻtkazing.",
    "3-qadam. Canvasni yangilang: nima tasdiqlangani va nima tasdiqlanmaganini belgilang va bozorni qayta hisoblang.",
  ],
  checklist: [
    "Foydalanuvchi va xaridor alohida koʻrsatilgan.",
    "Bitta birinchi segment tanlangan va nega ekani tushunarli.",
    "Narx raqamlardagi foyda bilan bogʻlangan.",
    "Bozor pastdan yuqoriga hisoblangan, har bir raqamning manbasi bor.",
    "Canvasda maʼlumotlar tasdiqlagan narsalar belgilangan.",
    "Xaridorlar bilan 3 ta intervyu oʻtkazilgan.",
  ],
  mistakes: [
    "Bozorni «katta raqamning 1% i» deb hisoblash. Bu hisob emas, umid.",
    "Faqat foydalanuvchilardan soʻrash. Koʻpincha boshqa odam toʻlaydi.",
    "Barcha segmentlardan birdaniga boshlash.",
    "Narxni mijoz foydasi bilan bogʻlamasdan belgilash.",
    "Modelga har bir soʻrov qanchaga tushishini hisoblamasdan bepul kirish berish.",
  ],
  quiz: [
    {
      q: "Bozorni qanday toʻgʻri hisoblash kerak?",
      options: [
        "Global SI bozorining 1% i",
        "Press-relizdan raqam olish",
        "Mijozlar × narx × chastota",
      ],
      correct: 2,
      why: "Pastdan yuqoriga hisobni tekshirish mumkin va u halol.",
    },
    {
      q: "60 ta kompaniya oyiga 15 000 ₸ dan toʻlaydi. Yillik daromad qancha?",
      options: ["10,8 mln ₸", "162 mln ₸", "900 ming ₸"],
      correct: 0,
      why: "60 × 15 000 × 12 = 10 800 000 ₸. Hisob-kitoblarni tekshiring: ularda bir tartibga xato qilish oson.",
    },
    {
      q: "Talabalar servisdan foydalanadi, universitet esa toʻlaydi. Kim bilan intervyu oʻtkazish kerak?",
      options: [
        "Faqat talabalar bilan",
        "Talabalar bilan ham, universitetda qaror qabul qiladiganlar bilan ham",
        "Faqat rektor bilan",
      ],
      correct: 1,
      why: "Foydalanuvchi va xaridor mahsulotni turlicha baholaydi va ikkalasi ham sotuvga taʼsir qiladi.",
    },
    {
      q: "Xaridorga qaysi savol yaxshiroq?",
      options: [
        "Bunday servis uchun qancha toʻlagan boʻlardingiz?",
        "Sizga bunday obuna yoqarmidi?",
        "Oʻtgan safar oʻxshash vositani qanday sotib olgansiz?",
      ],
      correct: 2,
      why: "Oʻtgan xatti-harakat vaʼdalardan ishonchliroq. Bu M1 modulidagi Mom Test qoidasining oʻzi.",
    },
    {
      q: "Mijoz uchun foyda oyiga 65 000 ₸. Qanday narx oqilona?",
      options: [
        "Foydadan sezilarli past, masalan 25 000 ₸",
        "Foydaga teng: 65 000 ₸",
        "Foydadan yuqori: shunda mahsulot qimmatliroq",
      ],
      correct: 0,
      why: "Ovoragarchilik va oʻtish xavfini hisobga olganda mijozga toʻlash foydali boʻlishi kerak.",
    },
    {
      q: "SI-mahsulot uchun bepul tarif nimasi bilan xavfli?",
      options: [
        "Hech narsasi bilan: dasturlar bepul nusxalanadi",
        "Modelga har bir bepul soʻrov pul turadi",
        "U SI toʻgʻrisidagi qonun bilan taqiqlangan",
      ],
      correct: 1,
      why: "Oddiy dasturlardan farqli oʻlaroq, SI-mahsulotning har bir soʻrov uchun xarajati bor.",
    },
  ],
};
