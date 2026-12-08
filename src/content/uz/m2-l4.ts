import type { Lesson } from "../types";

export const lesson4: Lesson = {
  id: "m2-l4",
  num: 7,
  title: "4-bosqich. Ish joyi: Codex va Git",
  hours: 2,
  goal: "Ishlab chiqish agenti va Gitni sugʻurta sifatida sozlash, diffni oʻqish, xatolarni ortga qaytarish va prototipni havola orqali eʼlon qilishni oʻrganish.",
  outcome: "GitHubdagi repozitoriy, agentdan birinchi PR, havola orqali deploy, PASSPORT.md.",
  theory: [
    {
      h: "Bu dars nima uchun: nega sugʻurtasiz agentga kodni ishonib boʻlmaydi",
      figure: {
        kind: "stats",
        title: "Sugʻurta tekshirilmaganda",
        caption:
          "Manbalar: GitLab hodisasining ommaviy tahlili (2017-yil yanvar), SECning Knight Capital haqidagi hisoboti (2013).",
        items: [
          {
            value: "≈ 6 soat",
            label:
              "foydalanuvchi maʼlumotlari yoʻqoldi: GitLab ishchi bazani xato bilan oʻchirib yubordi",
            source: "GitLab, 2017",
          },
          {
            value: "5 tadan 0",
            label: "GitLab zaxira nusxa usullari kerakli tarzda ishladi",
            source: "GitLab, 2017",
          },
          {
            value: "≈ 440 mln $",
            label: "zarar: yangilanish barcha serverlarga chiqarilmagach, 45 daqiqada",
            source: "Knight Capital, 2012",
          },
        ],
      },
      p: [
        "Bu darsdan boshlab prototipingiz kodini ishlab chiqish agenti yozadi. U tez ishlaydi va baʼzan xato qiladi: ortiqcha fayllarni oʻzgartiradi, keraklisini oʻchiradi, ishonch bilan «hammasi tayyor» deydi. Dasturlash shart emas, lekin har bir oʻzgarishni koʻrish va istalganini bekor qilish imkonini beradigan sugʻurta kerak.",
        "Bunday sugʻurta — Git. Dars oxirida sizda repozitoriy, agentdan birinchi PR, bekor qilingan xato va ommaviy havoladagi prototip boʻladi.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "«Agent oʻzi biladi»",
            "Oʻzgarishlar siz koʻrmasdan loyihaga tushadi",
            "Tarmoq va pull request",
          ],
          [
            "Bir iboralik topshiriq",
            "Agent boshqa narsani yoki keragidan koʻpini qiladi",
            "5 blokli topshiriq",
          ],
          [
            "«Hammasi tayyor»ga soʻzsiz ishonish",
            "Buzilgan ssenariyni foydalanuvchilar payqaydi",
            "Diffni oʻqish va qoʻlda tekshirish",
          ],
          ["Ortga yoʻl yoʻq", "Xato yangi xatolar bilan tuzatiladi", "Revert"],
          ["Faqat menda ishlaydi", "Prototipni koʻrsatib boʻlmaydi", "Havola orqali deploy"],
        ],
      },
      rule: "Agent doim tarmoqda ishlaydi, siz esa merge oldidan doim diffni koʻrasiz.",
      example:
        "2017-yil yanvarida GitLab muhandisi servisning ishchi maʼlumotlar bazasini xato bilan oʻchirib yubordi. Zaxira nusxa olishning beshta usulidan birortasi ham kerakli tarzda ishlamadi va kompaniya foydalanuvchilarning taxminan 6 soatlik maʼlumotlarini yoʻqotdi. 2012-yilda Knight Capital yangilanishni barcha serverlarga chiqarmadi va 45 daqiqada xato bitimlar taxminan 440 mln dollar zarar keltirdi. Tekshirilmagan sugʻurta sugʻurtalamaydi.",
    },
    {
      h: "Ishlab chiqish agenti, tarmoq, pull request va deploy nima",
      figure: {
        kind: "formula",
        title: "Oʻzgarishning topshiriqdan havolagacha yoʻli",
        parts: [
          { label: "Topshiriq", value: "5 ta blok" },
          { label: "Tarmoq", value: "Nusxa, asl nusxa butun" },
          { label: "Kommitlar", value: "Xabarli suratlar" },
          { label: "Pull request", value: "Taklif" },
          { label: "Diff va merge", value: "Siz tekshirdingiz va qabul qildingiz" },
          { label: "Deploy", value: "Havoladagi sayt" },
        ],
      },
      p: [
        "Gitni hujjat bilan ishlash orqali tushunish eng oson: versiyalar, qoralamalar, taqriz rejimi va «tuzatishlarni qabul qilish» tugmasi.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Ishlab chiqish agenti",
            "Loyihani oʻqiydigan, kod yozadigan va buyruqlarni ishga tushiradigan dastur",
            "Siz uchun kod yozadi",
          ],
          ["Repozitoriy", "Butun tarixi bilan loyiha papkasi", "Hech narsa yoʻqolmaydi"],
          ["Tarmoq", "Alohida ish chizigʻi", "Agent ishchi versiyaga tegmaydi"],
          [
            "Pull request",
            "Tarmoqdagi oʻzgarishlarni qabul qilish taklifi",
            "Agent ishini tekshiradigan joy",
          ],
          ["Diff", "Nima qoʻshilgan va nima oʻchirilgan", "Aynan nima oʻzgargani koʻrinadi"],
          [
            "Revert",
            "Qabul qilingan oʻzgarishni yangi kommit bilan bekor qilish",
            "Bir daqiqada ortga yoʻl",
          ],
          [
            "Deploy",
            "Prototipni havola orqali eʼlon qilish",
            "Prototipni odamlarga koʻrsatish mumkin",
          ],
          [
            "PASSPORT.md",
            "Repozitoriydagi loyiha pasporti",
            "Loyiha qanday qilinganini tasvirlaydi",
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
          { title: "Agent va repozitoriy", result: "GitHubdagi repozitoriy", tag: "15 daq" },
          { title: "Tarmoq → PR → merge", result: "Birinchi PR", tag: "15 daq" },
          {
            title: "Shablon boʻyicha topshiriq",
            result: "Agentdan kiritish shakli",
            tag: "15 daq",
          },
          { title: "Diff va revert", result: "Izoh va ortga qaytarish", tag: "15 daq" },
          { title: "Havola va pasport", result: "Deploy va PASSPORT.md", tag: "15 daq" },
        ],
      },
      p: [
        "Dars «takrorlayman → oʻzim qilaman» tarzida tuzilgan: avval yoʻlni oʻqituvchi bilan birga, keyin oʻzingiz bosib oʻtasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          [
            "1",
            "Repozitoriy yaratasiz va ishlab chiqish agentini ulaysiz",
            "15 daqiqa",
            "GitHubdagi repozitoriy",
          ],
          [
            "2",
            "Oʻqituvchidan keyin takrorlaysiz: tarmoq, PR, merge",
            "15 daqiqa",
            "«Hello, project» sahifasi",
          ],
          ["3", "Agentga 5 blokli topshiriq berasiz", "15 daqiqa", "Tarmoqdagi kiritish shakli"],
          [
            "4",
            "Diffni oʻqiysiz, izoh qoldirasiz, buzasiz va ortga qaytarasiz",
            "15 daqiqa",
            "Qabul qilingan PR va revert",
          ],
          [
            "5",
            "Deployni ulaysiz va PASSPORT.mdni toʻldirasiz",
            "15 daqiqa",
            "Havola va loyiha pasporti",
          ],
        ],
      },
      rule: "Uyda butun yoʻlni yangi kichik vazifada yana bir bor bosib oʻtasiz.",
    },
    {
      h: "1-qadam. Ishlab chiqish agentini ulang",
      figure: {
        kind: "stages",
        title: "Uchta ish rejimi: xavfsizdan xavfligacha",
        here: "Shu yerdan boshlang",
        current: 0,
        items: [
          { title: "Savollar", text: "Loyihani oʻqiydi, hech narsani oʻzgartirmaydi" },
          { title: "Tarmoqdagi oʻzgarishlar", text: "Kod yozadi, siz tekshirasiz" },
          { title: "Buyruqlar", text: "Yigʻish va testlarni ishga tushiradi" },
        ],
      },
      p: [
        "Nima uchun: ishlab chiqish agenti — loyihadagi qoʻllaringiz. U qanday ishlashini qancha yaxshi tushunsangiz, topshiriqlar shuncha aniq va qayta ishlash shuncha kam boʻladi.",
        "Bu loyiha fayllarini oʻzi oʻqiydigan, kod yozadigan, buyruqlarni ishga tushiradigan va natijani koʻrsatadigan dastur. Dasturlash shart emas, lekin vazifa qoʻyish va natijani tekshirishni bilish kerak. Variantlar: Codex (ilova, terminal yoki chatgpt.com/codex bulutli versiyasi), Claude Code, Cursor. Kirish imkoniyati va tariflar oʻzgarib turadi: ularni darsdan oldin tekshiring.",
        "Odatda ishlashning ikki usuli bor: loyiha boʻyicha oʻzgarishlarsiz savollar va oʻzgarishlar kiritish. Ishonchingiz komil boʻlmasa, savollardan boshlang.",
      ],
      rule: "Agent loyihani tushunganiga ishonchingiz yoʻqmi — savollardan boshlang. Ular hech narsani oʻzgartirmaydi.",
      example:
        "Keysda agentdan birinchi navbatda soʻraldi: «Loyiha tuzilishini va yechimni kiritish shakli qayerda boʻlishini tasvirlab ber». Javob agent repozitoriyni koʻrayotganini va vazifani tushunganini koʻrsatdi va shundan keyingina unga oʻzgarishlar topshirildi.",
    },
    {
      h: "2-qadam. Gitni sugʻurta sifatida oʻzlashtiring",
      figure: {
        kind: "chain",
        title: "Oʻzgarish loyihaga qanday tushadi",
        start: "Agentga topshiriq",
        end: "Asosiy tarmoqda",
        items: [
          "Tarmoq: nusxa, asl nusxaga tegilmagan",
          "Kommitlar: xabarli suratlar",
          "Pull request: oʻzgarishlar taklifi",
          "Merge: siz tekshirdingiz va qabul qildingiz",
        ],
      },
      p: [
        "Nima uchun: Git agentning har bir oʻzgarishini koʻrishga va istalgan versiyaga qaytishga imkon beradi. Usiz agentning bitta xatosi butun loyihaga tushishi mumkin.",
        "Git loyihaning butun tarixini saqlaydi va istalgan versiyaga qaytishga imkon beradi. Uni hujjat bilan ishlash orqali tushunish eng qulay.",
      ],
      table: {
        head: ["Atama", "Bu nima", "Hujjat bilan ishlashdagidek"],
        rows: [
          [
            "Repozitoriy",
            "Butun tarixi bilan loyiha papkasi",
            "Hujjat va uning barcha versiyalari solingan papka",
          ],
          [
            "Kommit",
            "Xabar bilan saqlangan oʻzgarishlar surati",
            "Nima oʻzgargani belgilangan versiya",
          ],
          ["Tarmoq", "Alohida ish chizigʻi", "Qoralama nusxasi: asl nusxaga tegilmagan"],
          [
            "Pull request (PR)",
            "Tarmoqdagi oʻzgarishlarni qabul qilish taklifi",
            "Muharrirga yuborilgan tuzatishlar",
          ],
          ["Diff", "Nima qoʻshilgan va nima oʻchirilgan", "Worddagi taqriz rejimi"],
          ["Merge", "Oʻzgarishlarni qabul qilish", "Barcha tuzatishlarni qabul qilish"],
          [
            "Revert",
            "Qabul qilingan oʻzgarishni yangi kommit bilan bekor qilish",
            "Tarixni saqlagan holda oldingi matnni qaytarish",
          ],
        ],
      },
      rule: "Agent doim tarmoqda ishlaydi, siz merge oldidan doim diffni koʻrasiz.",
    },
    {
      h: "3-qadam. Topshiriqni shablon boʻyicha qoʻying",
      figure: {
        kind: "formula",
        title: "Agentga besh blokli topshiriq",
        parts: [
          { label: "Maqsad", value: "Nima paydo boʻlishi kerak" },
          { label: "Kontekst", value: "Qayerda va nima uchun" },
          { label: "Cheklovlar", value: "Nimaga tegmaslik" },
          { label: "Natija qiyofasi", value: "Qanday koʻrinadi" },
          { label: "Qabul qilish", value: "Qanday tekshiraman" },
        ],
      },
      p: [
        "Nima uchun: agent aynan oʻzi tushunganini qiladi. Noaniq topshiriq noaniq natija va oʻnlab fayllarda ortiqcha oʻzgarishlar beradi.",
        "5 blokli topshiriq agent aks holda oʻzi oʻylab topadigan savollarga javob beradi: nima qilish kerak, qayerda, nimaga tegmaslik, u qanday koʻrinishi kerak va siz qanday tekshirasiz. Topshiriqlar haqida batafsil — 8-darsda.",
      ],
      rule: "Bitta topshiriq — bitta oʻzgarish. Katta vazifani bir nechta kichik vazifaga boʻling.",
      example:
        "Keysda: «Maqsad: oʻqituvchi yechim matnini qoʻyadigan shakl. Kontekst: prototipning bosh sahifasi, keyin bu matn tahlilga ketadi. Cheklovlar: boshqa sahifalar va uslublarni oʻzgartirma. Natija qiyofasi: 10 qatorlik maydon va „Tahlil qilish“ tugmasi. Qabul qilish: matnni qoʻyaman, tugmani bosaman va uni pastda koʻraman. Oxirida nimani oʻzgartirganingni va qanday tekshirishni yoz».",
    },
    {
      h: "4-qadam. Dasturchi boʻlmasangiz ham diffni oʻqing",
      figure: {
        kind: "outcomes",
        title: "Pull request bilan nima qilish kerak",
        items: [
          {
            title: "Qabul qilish",
            text: "Faqat kerakli fayllar oʻzgargan, ssenariy ishlaydi",
            tone: "go",
          },
          { title: "Izoh", text: "Ortiqcha fayllar yoki tushunarsiz oʻzgarishlar", tone: "change" },
          {
            title: "Rad etish",
            text: "Kalitlar, haqiqiy maʼlumotlar, katta oʻchirishlar",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: diff — agent bu haqda nima yozganini emas, aslida nima qilganini koʻrish mumkin boʻlgan yagona joy.",
      ],
      list: [
        "Fayllar roʻyxatini solishtiring: faqat siz soʻragan narsa oʻzgarganmi?",
        "Qizil — oʻchirilgan, yashil — qoʻshilgan. Katta oʻchirishlar xavotirga soladi.",
        "Kalitlar, parollar va haqiqiy maʼlumotlarni qidiring.",
        "Agentdan soʻrang: «Bu diffni oddiy soʻzlar bilan tushuntir. Nima buzilishi mumkin edi?»",
        "Natijani oching va ssenariyni qoʻlda bosib oʻting. Agentning soʻzlari — tekshiruv emas.",
      ],
      rule: "Agentning soʻzlari — tekshiruv emas. Natijani oching va ssenariyni qoʻlda bosib oʻting.",
    },
    {
      h: "4-qadam. Buzing va ortga qaytaring: revert",
      figure: {
        kind: "chain",
        title: "Xatoni ortga qaytarish",
        start: "Merge shaklni buzdi",
        end: "Ishlaydi",
        items: [
          "Tarixda kommitni topish",
          "Revert: yangi kommit oʻzgarishlarni bekor qiladi",
          "Ssenariyni yana bosib oʻtish",
        ],
      },
      p: [
        "Nima uchun: sugʻurta avariyadan oldin tekshiriladi. Agar oʻquv misolida hech boʻlmaganda bir marta xatoni ortga qaytargan boʻlsangiz, haqiqiy vaziyatda bu vahimali kechani emas, bir daqiqani oladi.",
        "Revert tarixni oʻchirmaydi, balki tanlangan kommitni bekor qiladigan yangi kommit qoʻshadi. Shuning uchun xato ham, uning tuzatilishi ham koʻrinadi.",
      ],
      rule: "Kichik kommitlar aniq ortga qaytariladi. Ulkan kommitni faqat butunlay bekor qilish mumkin.",
      example:
        "Keysda agent shakl bilan birga tugmalar uslubini ham oʻzgartirdi va shakl yuborilmay qoldi. Kommit tarixdan topildi, revert qilindi, ssenariy yana ishladi, topshiriq esa «uslublarni oʻzgartirma» cheklovi bilan qayta yozildi.",
    },
    {
      h: "5-qadam. Prototipni havola orqali eʼlon qiling",
      figure: {
        kind: "formula",
        title: "Avtomatik deploy qanday ishlaydi",
        parts: [
          { label: "Merge", value: "Oʻzgarish qabul qilindi" },
          { label: "Yigʻish", value: "Servis loyihani yigʻadi" },
          { label: "Sirlar", value: "Servis sozlamalaridan" },
          { label: "Havola", value: "Sayt yangilandi" },
        ],
      },
      p: [
        "Nima uchun: faqat kompyuteringizda ishlaydigan prototipni na foydalanuvchilarga, na himoyada koʻrsatib boʻlmaydi.",
        "Deploy — saytni havola orqali eʼlon qilish. Vercel va oʻxshash servislar buni har bir mergedan keyin avtomatik bajaradi. Sirlar kodda emas, servis sozlamalarida muhit oʻzgaruvchilari sifatida beriladi.",
      ],
      example:
        "Deploy sozlanganini tekshirish: sahifadagi matnni oʻzgartiring, git push qiling va havolani oching. Sayt oʻzi yangilanadi. Vercel va Neon kabi bulutli bazalar xorijda ishlaydi: sintetik oʻquv maʼlumotlari uchun bu normal, haqiqiy shaxsiy maʼlumotlar esa — faqat Qozogʻistondagi serverda (11-dars).",
    },
    {
      h: "5-qadam. PASSPORT.mdni toʻldiring",
      figure: {
        kind: "cards",
        title: "Oʻquv keysidagi PASSPORT.mdning olti boʻlimi",
        items: [
          { title: "SI", text: "Model, provayder, nima uchun kerak", note: "API orqali LLM" },
          {
            title: "Agent ishi",
            text: "Ishlab chiqish agentiga nimani topshiramiz",
            note: "Prototip kodi",
          },
          {
            title: "Tekshiruv",
            text: "Natijani qanday tekshiramiz",
            note: "Diff va ssenariy qoʻlda",
          },
          { title: "Xavflar", text: "3 ta asosiysi va choralar", note: "Xavflar xaritasidan" },
          { title: "Maʼlumotlar", text: "Qanday va qayerdan", note: "Faqat sintetik" },
          { title: "Jurnal", text: "Agent bilan ish qayerda yozilgan", note: "Jurnalga havola" },
        ],
      },
      p: [
        "Nima uchun: PASSPORT.md himoyada va 12-darsda beriladigan savollarga javob beradi: ichida qanday SI bor, kim nima qilgan va bu qanday tekshirilgan.",
        "Bu repozitoriydagi loyiha pasporti: qanday SI ishlatiladi, agent nima qiladi, natija qanday tekshiriladi, qanday xavflar bor, jurnal qayerda. Uni M1 modulidagi Muammo pasporti bilan chalkashtirmang: u loyiha nega kerakligini isbotlaydi, bu esa u qanday qilinganini tasvirlaydi.",
      ],
    },
  ],
  terms: [
    ["Kommit", "Xabar bilan saqlangan oʻzgarishlar surati"],
    ["Repozitoriy", "Oʻzgarishlarning butun tarixi bilan loyiha papkasi"],
    [
      "Ishlab chiqish agenti",
      "Topshiriqlaringiz boʻyicha loyihani oʻqiydigan, kod yozadigan va buyruqlarni ishga tushiradigan dastur",
    ],
    ["Tarmoq", "Alohida oʻzgarishlar chizigʻi"],
    ["Pull request", "Tarmoqdagi oʻzgarishlarni qabul qilish taklifi"],
    ["Diff", "Nima qoʻshilgan va oʻchirilgan"],
    ["Merge / Revert", "Oʻzgarishni qabul qilish / bekor qilish"],
    ["Deploy", "Prototipni havola orqali eʼlon qilish"],
    ["PASSPORT.md", "Loyiha pasporti: SI, agent ishi, tekshiruv, xavflar, jurnal"],
  ],
  templates: [
    {
      name: "Agentga topshiriq",
      body: "Maqsad: [nima paydo boʻlishi kerak]\nKontekst: [bu loyihaning qayerida va nima uchun]\nCheklovlar: [nimaga tegmaslik]\nNatija qiyofasi: [u qanday koʻrinishi kerak]\nQabul qilish: [qanday tekshiraman]\nOxirida nimani oʻzgartirganingni va buni qanday tekshirishimni yoz.",
    },
    {
      name: "PASSPORT.md",
      body: "SI: [model, provayder, nima uchun kerak]\nAgent ishi: [qaysi ishlab chiqish agenti, unga nimani topshiramiz]\nTekshiruv: [natijani qanday tekshiramiz]\nXavflar: [3 ta asosiy xavf va choralar]\nMaʼlumotlar: [qanday maʼlumotlar va qayerdan]\nJurnal: [delegatsiya jurnaliga havola]",
    },
    {
      name: "Prompt: diffni tushuntir",
      body: "Bu diffni dasturlashni bilmaydigan odam uchun oddiy soʻzlar bilan tushuntir: nima oʻzgardi, nima uchun va nima buzilishi mumkin edi. Vazifaga aloqasi yoʻq hamma narsani alohida koʻrsat: [vazifa].",
    },
    {
      name: "Prompt: deployga tayyorlash",
      body: "Loyihani GitHub orqali Vercelga deploy qilishga tayyorla. Ilova mantigʻini oʻzgartirma.\n- Loyiha npm run build buyrugʻi bilan yigʻilishini tekshir.\n- Barcha sirlarni (model API kaliti, bazaga ulanish satri) muhit oʻzgaruvchilaridan ol. Haqiqiy qiymatlarsiz .env.example yarat va .envni .gitignorega qoʻsh.\n- Oʻquv bazasi uchun bulutli PostgreSQLdan foydalan, ulanish — DATABASE_URL oʻzgaruvchisi orqali.\n- READMEda loyihani GitHubga qanday yuklash, repozitoriyni Vercelga import qilish, muhit oʻzgaruvchilarini qoʻshish va havolani olishni yoz.\nOxirida nimani va nima uchun oʻzgartirganingni sanab ber.",
    },
  ],
  practice: {
    title: "Takrorlayman → oʻzim qilaman → pasport",
    minutes: 75,
    steps: [
      "1-qadam. GitHubda repozitoriy yarating va ishlab chiqish agentini ulang. Unga loyiha haqida birinchi savolni bering. (15 daq)",
      "2-qadam. Oʻqituvchidan keyin takrorlang: agent tarmoqda «Hello, project» sahifasini yaratadi → PR → merge. (15 daq)",
      "3-qadam. Oʻzingiz: agentga shablon boʻyicha (5 ta blok) topshiriq bering — kiritish shaklini qoʻshish. (15 daq)",
      "4-qadam. Diffni 5 ta band boʻyicha oʻqing, 1 ta izoh qoldiring, qabul qiling. (10 daq)",
      "4-qadam. Ataylab biror narsani buzing va revert qiling. (5 daq)",
      "5-qadam. Deployni ulang va ommaviy havola oling. (10 daq)",
      "5-qadam. PASSPORT.mdni toʻldiring. (5 daq)",
    ],
    deliverable:
      "Repozitoriyga havola (≥ 3 ta atomar kommit, 1 ta PR, 1 ta revert) + deployga havola + PASSPORT.md.",
  },
  homework: [
    "4-qadam. Agentga shablon boʻyicha yana bitta kichik vazifa bering va butun yoʻlni bosib oʻting: tarmoq → PR → diff → merge → havola orqali tekshirish.",
  ],
  checklist: [
    "Asosiy tarmoq faqat PR orqali oʻzgaradi.",
    "Tarixda kamida 3 ta kommit bor va har birining tushunarli xabari bor.",
    "Kamida bitta revert bor.",
    "Sayt inkognito rejimida ommaviy havola orqali ochiladi.",
    "Repozitoriyda kalitlar va haqiqiy maʼlumotlar yoʻq.",
    "PASSPORT.md barcha boʻlimlar boʻyicha toʻldirilgan.",
  ],
  mistakes: [
    "Agentga asosiy tarmoqni toʻgʻridan-toʻgʻri oʻzgartirishga ruxsat berish. Unda tayanadigan sugʻurta qolmaydi.",
    "Diffni oʻqimasdan PRni qabul qilish.",
    "Hammasini bitta ulkan kommitga solish: uni tekshirib ham, qismlab ortga qaytarib ham boʻlmaydi.",
    "Natijani ochmasdan «hammasi tayyor» xabariga ishonish.",
    "Kalitni kodga yoki agent bilan chatga qoʻyish.",
  ],
  quiz: [
    {
      q: "Agent oʻzgarishlarni taklif qildi. Birinchi navbatda nima qilish kerak?",
      options: ["Darhol merge qilish", "Tarmoqni oʻchirish", "Diffni oʻqish"],
      correct: 2,
      why: "Diff — aslida nima oʻzgarganini tushunishning yagona usuli.",
    },
    {
      q: "Mergedan keyin prototip buzildi. Nima qilish kerak?",
      options: [
        "Revert qilish: qabul qilingan oʻzgarishni bekor qilish",
        "Repozitoriyni oʻchirib, qaytadan boshlash",
        "Agentdan hammasini qayta yozishni soʻrash",
      ],
      correct: 0,
      why: "Revert ishchi versiyani qaytaradi va tarixni saqlaydi.",
    },
    {
      q: "Agent qaysi tarmoqda ishlashi kerak?",
      options: [
        "Asosiysida: shunday tezroq",
        "Alohida tarmoqda",
        "Tarmoqlarsiz, ish stolidagi nusxada",
      ],
      correct: 1,
      why: "Tarmoq asosiy versiyani buzmaydi, uning oʻzgarishlarini esa qabul qilishdan oldin tekshirish mumkin.",
    },
    {
      q: "Siz shaklni oʻzgartirishni soʻragandingiz, diff esa yana 12 ta faylni koʻrsatmoqda. Nima qilish kerak?",
      options: [
        "Qabul qilish: agent yaxshiroq biladi",
        "Bu nima uchun kerakligini soʻrash va ortiqchasini olib tashlashni soʻrash",
        "Bu fayllarni asosiy tarmoqda qoʻlda oʻchirish",
      ],
      correct: 1,
      why: "Ortiqcha oʻzgarishlar — tez-tez uchraydigan nosozlik. Har biri vazifa bilan izohlanishi kerak.",
    },
    {
      q: "Eʼlon qilingan sayt uchun kalitni qayerga qoʻyish kerak?",
      options: [
        "Servis sozlamalariga muhit oʻzgaruvchisi sifatida",
        "README fayliga",
        "Sahifa kodiga",
      ],
      correct: 0,
      why: "Shunda kalit na repozitoriyga, na sayt tashrif buyuruvchilariga tushadi.",
    },
    {
      q: "PASSPORT.md Muammo pasportidan nimasi bilan farq qiladi?",
      options: [
        "Bu bitta hujjat",
        "PASSPORT.md faqat agent uchun kerak",
        "PASSPORT.md loyiha qanday qilinganini tasvirlaydi, Muammo pasporti esa u nega kerakligini",
      ],
      correct: 2,
      why: "Muammo pasporti — M1 modulining yakuni, PASSPORT.md esa repozitoriyda yashaydi va loyiha bilan birga yangilanadi.",
    },
  ],
};
