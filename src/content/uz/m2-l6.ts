import type { Lesson } from "../types";

export const lesson6: Lesson = {
  id: "m2-l6",
  num: 9,
  title: "6-bosqich. Arxitektura va MVP",
  hours: 2,
  goal: "Yangilik mexanizmi koʻrinib turadigan arxitekturani loyihalash va MVPni yigʻish.",
  outcome:
    "Arxitektura sxemasi, narx hisobi, ishlaydigan boshidan oxirigacha ssenariy, README. Oraliq himoya — 11-hafta (15 ball).",
  theory: [
    {
      h: "Bu dars nima uchun: nega MVP — rejalashtirilgan hamma narsaning qisqartirilgan versiyasi emas",
      figure: {
        kind: "stats",
        title: "Hammasini birdaniga ishga tushirish va bitta ssenariyni tekshirish",
        caption:
          "Manbalar: HealthCare.gov ishga tushirilishi haqidagi ichki hisobotlar (2013), Dropbox asoschisining video-MVP haqidagi hikoyasi.",
        items: [
          {
            value: "≈ 6",
            label:
              "kishi birdaniga toʻliq ishga tushirilgan portalda birinchi kuni sugʻurta rasmiylashtira oldi",
            source: "HealthCare.gov, 2013",
          },
          {
            value: "5 000 → 75 000",
            label:
              "bitta ssenariy haqidagi 3 daqiqalik videodan keyin kutish roʻyxati bir kechada oʻsdi",
            source: "Dropbox, 2007",
          },
        ],
      },
      p: [
        "Sizda beklog, AGENTS.md va delegatsiyaning birinchi tajribasi bor. Endi hamma narsa nima uchun boshlangan boʻlsa, oʻshani yigʻish vaqti keldi: M1 modulidagi gipotezani tekshirish mumkin boʻlgan prototip. Buning uchun yangilik koʻrinib turadigan sxema, narx hisobi va boshidan oxirigacha ishlaydigan bitta ssenariy kerak.",
        "Oraliq himoya — 11-hafta, 15 ball. Unda funksiyalar soni emas, ishlaydigan foydalanuvchi yoʻli va sxemadagi yangilik mexanizmi koʻrsatiladi.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "Yangilik faqat soʻzda",
            "Sxemada uni amalga oshiradigan blok yoʻq",
            "Sxemadagi yangilik mexanizmi",
          ],
          [
            "Hammasi modelga ishonib topshirilgan",
            "Qimmat, sekin va oldindan aytib boʻlmaydigan",
            "Iloji boricha hamma joyda kod",
          ],
          [
            "Darhol murakkab pattern",
            "Zanjir yetarli boʻlgan joyda agentlar",
            "Oddiydan murakkabga patternlar",
          ],
          [
            "API uchun hisob kutilmaganda keladi",
            "Byudjet aprobatsiyada tugaydi",
            "Narx hisobi va limitlar",
          ],
          [
            "Koʻp funksiya, birortasi oxiriga yetmagan",
            "Himoyada koʻrsatadigan narsa yoʻq",
            "Bitta boshidan oxirigacha ssenariy",
          ],
        ],
      },
      rule: "Avval oʻrinbosar bilan kirishdan natijagacha boʻlgan yoʻl, keyin haqiqiy model, keyin qolgan hamma narsa.",
      example:
        "2013-yilda AQShning HealthCare.gov tibbiy sugʻurta portali birdaniga toʻliq ishga tushirildi va ichki hisobotlarga koʻra, birinchi kuni u orqali taxminan 6 kishi sugʻurta rasmiylashtira oldi. Dropbox esa 2007-yilda mahsulot oʻrniga boshidan oxirigacha ssenariyning uch daqiqalik videosini koʻrsatdi va kutish roʻyxati bir kechada 5 000 dan 75 000 kishiga oʻsdi: gipoteza hamma narsa qurilishidan oldin tekshirildi.",
    },
    {
      h: "Yangilik mexanizmi, arxitektura, MVP va boshidan oxirigacha ssenariy nima",
      figure: {
        kind: "formula",
        title: "Ilovaning uch qatlami va model",
        parts: [
          { label: "Brauzer", value: "Koʻrsatadi" },
          { label: "Server", value: "Hal qiladi va modelni chaqiradi" },
          { label: "Model", value: "Maʼno bilan ishlaydi" },
          { label: "Baza", value: "Saqlaydi" },
        ],
      },
      p: [
        "Arxitektura maʼlumotlar bilan kirishdan natijagacha nima sodir boʻlishi va nima uchun kim javob berishi haqidagi savolga javob beradi: kod, model yoki inson.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Yangilik mexanizmi",
            "M1 modulidagi yangilik haqidagi bayonotni amalga oshiradigan sxema bloki",
            "Yangilikni koʻrsatish va tekshirish mumkin",
          ],
          [
            "Arxitektura sxemasi",
            "Kirishdan natijagacha 5–8 ta blok",
            "Qayerda kod, qayerda model, qayerda inson ekani koʻrinadi",
          ],
          [
            "Frontend, backend, baza",
            "Brauzer nimani koʻradi, server nimani hal qiladi, nima saqlanadi",
            "Xavfsizlik chegaralari",
          ],
          [
            "Pattern",
            "Namunaviy tuzilish: zanjir, RAG, agent, tanqidchi",
            "Velosiped ixtiro qilmaslik va ortiqcha murakkablashtirmaslik",
          ],
          [
            "Rate limit",
            "Davr ichidagi soʻrovlar va tokenlar cheklovi",
            "Prototip aprobatsiyada toʻxtab qolmaydi",
          ],
          ["MVP", "Gipotezani tekshirish uchun minimal mahsulot", "Asosiysini tez tekshirish"],
          [
            "Oʻrinbosar (stub)",
            "Model oʻrniga vaqtinchalik javob",
            "Avval butun zanjirni tekshirish",
          ],
          [
            "Vayrfreym",
            "Ranglar va shriftlarsiz ekran sxemasi",
            "Koddan oldin ortiqcha qadamlarni topish",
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
          { title: "Sxema va yangilik", result: "Qatlamlar boʻyicha 5–8 ta blok", tag: "15 daq" },
          { title: "Pattern", result: "Nega oddiyrogʻi emas", tag: "5 daq" },
          { title: "Narx", result: "1 ta vazifa va oyiga 1 000 ta", tag: "10 daq" },
          { title: "Ekranlar", result: "3–5 ta vayrfreym", tag: "10 daq" },
          {
            title: "Boshidan oxirigacha ssenariy",
            result: "Oʻrinbosarli MVP va README",
            tag: "25 daq",
          },
        ],
      },
      p: [
        "Bu darsda prototipni toʻliq loyihalaysiz va foydalanuvchining birinchi ishlaydigan yoʻlini yigʻasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          [
            "1",
            "Qatlamlar boʻyicha sxema chizasiz va yangilik mexanizmini ajratib koʻrsatasiz",
            "15 daqiqa",
            "Arxitektura sxemasi",
          ],
          ["2", "Mos keladigan eng oddiy patternni tanlaysiz", "5 daqiqa", "Asoslangan pattern"],
          ["3", "Vazifa va bir oylik ish narxini hisoblaysiz", "10 daqiqa", "Narx hisobi"],
          [
            "4",
            "Ssenariy ekranlarini chizasiz va ularni brif boʻyicha tekshirasiz",
            "10 daqiqa",
            "3–5 ta ekran vayrfreymlari",
          ],
          [
            "5",
            "Agentga oʻrinbosarli boshidan oxirigacha ssenariyni topshirasiz va README yozasiz",
            "25 daqiqa",
            "Havola orqali ishlaydigan yoʻl",
          ],
        ],
      },
      rule: "Uyda oʻrinbosarni model bilan almashtirasiz, MVPni eʼlon qilasiz va 11-haftadagi oraliq himoyaga tayyorlanasiz.",
    },
    {
      h: "1-qadam. Yangilik mexanizmini sxemada koʻrsating",
      figure: {
        kind: "venn",
        title: "Yangilik mexanizmi — uchta shart uchrashgan joyda",
        center: "Yangilik mexanizmi",
        items: [
          { title: "M1 modulida eʼlon qilingan", text: "Xatolar xaritasi va anonimlashtirish" },
          { title: "Sxemada bor", text: "Koʻrsatish mumkin boʻlgan alohida blok" },
          { title: "Tekshiriladi", text: "Test blok ishlashini koʻrsatadi" },
        ],
      },
      p: [
        "Nima uchun: himoyada prototipning qayerida sizni analoglardan farqlaydigan narsa borligini soʻrashadi. Javob ibora emas, sxemadagi blok boʻlishi kerak.",
        "Sxemada M1 modulidagi yangilik haqidagi bayonotni amalga oshiradigan aniq blok boʻlishi kerak. Keysda xatolar xaritasi va anonimlashtirish eʼlon qilingan, shuning uchun sxemada ular alohida bloklar.",
      ],
      rule: "Agar yangilik mexanizmini sxemada barmoq bilan koʻrsatib boʻlmasa, prototipda yangilik yoʻq.",
    },
    {
      h: "1-qadam. 5–8 ta blokli sxema chizing",
      figure: {
        kind: "chain",
        title: "Oʻquv keysida yechimning yoʻli",
        start: "Yechim matni",
        end: "Jurnal",
        items: [
          "Anonimlashtirish — kod, yangilik",
          "Qadamlarga ajratish — kod",
          "Xatolar xaritasi boʻyicha diagnostika — model, yangilik",
          "Chiqishni tekshirish — kod",
          "Interfeys — oʻqituvchi hal qiladi",
        ],
      },
      p: [
        "Nima uchun: sxema model qayerda haqiqatan kerakligini koʻrsatadi. Kod bajaradigan har bir blok arzonroq, tezroq va oldindan aytib boʻladigan.",
        "Sxema maʼlumotlar bilan kirishdan natijagacha nima sodir boʻlishini tushuntiradi. Oddiy kod bilan qilish mumkin boʻlgan hamma narsani kod bilan qiling: u oldindan aytib boʻladigan, bepul va tekshirish osonroq. Modelni maʼno bilan ishlash uchun qoldiring.",
      ],
      table: {
        head: ["Keysdagi blok", "Nima qiladi", "Kim bajaradi"],
        rows: [
          ["1. Kirish", "Yechim matnini qabul qiladi", "Kod"],
          [
            "2. Anonimlashtirish (yangilik)",
            "Ismlar, sinf va maktabni belgilar bilan almashtiradi",
            "Kod",
          ],
          ["3. Ajratish", "Yechimni qadamlarga boʻladi", "Kod"],
          [
            "4. Xatolar xaritasi boʻyicha diagnostika (yangilik)",
            "Xato sababini aniqlaydi va keyingi qadamni tanlaydi",
            "Model",
          ],
          ["5. Chiqishni tekshirish", "Yechimdan iqtibos bormi, format toʻgʻrimi", "Kod"],
          ["6. Interfeys", "Jadvalni koʻrsatadi, qarorni oʻqituvchi qabul qiladi", "Kod va inson"],
          ["7. Jurnal", "Nima tekshirilgani va qancha turganini yozadi", "Kod"],
        ],
      },
    },
    {
      h: "1-qadam. Qatlamlarni ajrating: interfeys, server, baza",
      figure: {
        kind: "cards",
        title: "Har bir qatlamga nima mumkin emas",
        items: [
          {
            title: "Brauzer",
            text: "Ekranlar va shakllar",
            note: "Kalitlar va huquq tekshiruvlari yoʻq",
          },
          {
            title: "Server",
            text: "Mantiq va modelni chaqirish",
            note: "Brauzerdan kelgan maʼlumotlarga ishonmaslik",
          },
          {
            title: "Baza",
            text: "Foydalanuvchilar, yozuvlar, jurnal",
            note: "Test bazasida haqiqiy shaxsiy maʼlumotlar yoʻq",
          },
          {
            title: "Kirish va rollar",
            text: "Siz kimsiz va sizga nima mumkin",
            note: "Oʻz kriptografiyangizni yozmaslik",
          },
        ],
      },
      p: [
        "Nima uchun: agent istalgan qatlam kodini yozadi, lekin chegaralarni siz belgilamagan boʻlsangiz, kalit brauzerda, huquqlar tekshiruvi esa uni chetlab oʻtish oson boʻlgan joyda boʻlib qoladi.",
        "Odamlar foydalanadigan prototip uch qatlamdan iborat. Agent istalgan qatlam kodini yozadi, lekin ular orasidagi chegaralarni siz belgilaysiz: brauzer nimani koʻradi, server nimani hal qiladi va baza nimani saqlaydi.",
      ],
      table: {
        head: ["Qatlam", "Nima qiladi", "MVP uchun odatiy tanlov", "Nima mumkin emas"],
        rows: [
          [
            "Interfeys (frontend)",
            "Ekranlar, shakllar, yuklanish va xato holatlari",
            "Tayyor komponentli React (Next.js, TanStack Start), Tailwind CSS",
            "Kalitlarni saqlash va huquqlarni tekshirish",
          ],
          [
            "Server (backend, API)",
            "Mantiq, kalit bilan modelni chaqirish, huquqlarni tekshirish",
            "Freymvorkning server funksiyalari, Node.js yoki Python (FastAPI)",
            "Brauzerdan kelgan maʼlumotlarga tekshirmasdan ishonish",
          ],
          [
            "Maʼlumotlar bazasi",
            "Foydalanuvchilar, yozuvlar, jurnal",
            "PostgreSQL; oʻquv prototipi uchun — SQLite",
            "Test bazasida haqiqiy shaxsiy maʼlumotlarni saqlash",
          ],
          [
            "Kirish va rollar",
            "Siz kimsiz va sizga nima mumkin",
            "Tayyor kirish provayderi yoki sinovdan oʻtgan kutubxona",
            "Oʻz kriptografiyangizni yozish",
          ],
        ],
      },
      rule: "Brauzerga ishonib boʻlmaydi: «mumkin yoki mumkin emas»ni hal qiladigan hamma narsa serverda tekshiriladi.",
      example:
        "Keysda bitta soʻrovning yoʻli: oʻqituvchi oʻquvchi yechimini qoʻyadi → Qozogʻistondagi server huquqlarni tekshiradi va yozuvni saqlaydi → modelga oʻquvchi ismisiz faqat yechim matni ketadi → tahlil bazada saqlanadi va ekranda paydo boʻladi.",
    },
    {
      h: "2-qadam. Eng oddiy patternni tanlang",
      figure: {
        kind: "stages",
        title: "Oddiydan murakkabga patternlar",
        here: "Keys",
        current: 1,
        items: [
          { title: "Bitta soʻrov", text: "Vazifa bir qadamda hal qilinadi" },
          { title: "Qadamlar zanjiri", text: "Qadamlar oldindan maʼlum" },
          { title: "RAG", text: "Hujjatlaringizga tayanish" },
          { title: "Agent", text: "Yoʻl maʼlumotlarga bogʻliq" },
          { title: "Agent + tanqidchi", text: "Ikkinchi chaqiruv birinchisini tekshiradi" },
          { title: "Bir nechta agent", text: "Oddiysi uddalay olmadi" },
        ],
      },
      p: [
        "Nima uchun: oʻngga har bir qadam narx, kechikish va yangi xatolarni qoʻshadi. Murakkablik taassurot bilan emas, test natijasi bilan oʻzini oqlashi kerak.",
      ],
      table: {
        head: ["Pattern", "Qachon olish kerak"],
        rows: [
          ["Bitta soʻrov", "Vazifa bir qadamda hal qilinadi"],
          ["Qadamlar zanjiri", "Qadamlar oldindan maʼlum. Undan boshlang"],
          ["RAG", "Javob hujjatlaringizga tayanishi kerak"],
          ["Vositali agent", "Yoʻl oraliq maʼlumotlarga bogʻliq"],
          [
            "Agent + tanqidchi",
            "Xato qimmat: ikkinchi chaqiruv birinchisini tekshiradi. Qimmatroq, lekin xatolar kamroq",
          ],
          ["Bir nechta agent", "Oddiy variantlar uddalay olmasligi isbotlangan"],
        ],
      },
      rule: "Faqat test oddiyroq variant ishlamasligini koʻrsatgandagina murakkablashtiring.",
      example:
        "Keysda qadamlar zanjiri tanlangan: qadamlar har bir yechim uchun bir xil, 20 ta xatodan iborat xarita esa soʻrovga sigʻadi. Tanqidni ikkinchi chaqiruv sifatida faqat 10-dars testlari oʻtkazib yuborishlar 13% dan koʻpligini koʻrsatsa qoʻshishadi.",
    },
    {
      h: "3-qadam. Narxni hisoblang va limitlarni belgilang",
      figure: {
        kind: "equation",
        title: "Oʻquv keysi narxi",
        caption: "Shartli narxlar: kirish 1 mln token uchun 1 $, chiqish 1 mln uchun 4 $.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "0,004 $", label: "bitta chaqiruv" },
          { value: "20", label: "toʻplamga chaqiruv" },
          { value: "0,08 $", label: "10 ta ishdan iborat toʻplam" },
          { value: "1 000", label: "oyiga toʻplam" },
          { value: "80 $", label: "oyiga" },
        ],
      },
      p: [
        "Nima uchun: narxi oldindan nomaʼlum prototipni aprobatsiyada odamlarga berib boʻlmaydi. Ishga tushirishdan oldingi hisob byudjetga sigʻishingizni koʻrsatadi.",
        "Vazifa narxi ≈ ((kirish tokenlari × narx) + (chiqish tokenlari × narx)) × chaqiruvlar soni. Narxlarni provayder sahifasida koʻring: ular tez-tez oʻzgaradi va turli modellar oʻnlab marta farq qiladi.",
        "Rate limit — davr ichidagi soʻrovlar va tokenlar cheklovi. Prompt caching, agar soʻrov boshi bir xil boʻlsa, takrorlarni arzonlashtiradi. Chegaralarni oldindan belgilang: qancha sarflash va qancha kutish mumkin.",
      ],
      example:
        "Shartli narxlar: kirish 1 mln token uchun 1 $, chiqish 1 mln uchun 4 $. Bitta chaqiruvga: 2 000 ta kirish va 500 ta chiqish tokeni = 0,002 $ + 0,002 $ = 0,004 $. 10 ta yechimdan iborat toʻplam, har bir yechimga 2 tadan chaqiruv (tahlil va keyingi qadam) = 0,08 $. Oyiga 1 000 ta toʻplam = 80 $.",
    },
    {
      h: "4-qadam. Ssenariy ekranlarini chizing",
      figure: {
        kind: "cards",
        title: "Har bir ekranning toʻrt holati",
        items: [
          { title: "Yuklanish", text: "Tahlil ketmoqda", note: "«Yechimni tahlil qilyapmiz…»" },
          { title: "Boʻsh", text: "Hali maʼlumot yoʻq", note: "«Yechim matnini qoʻying»" },
          {
            title: "Xato",
            text: "Nima boʻldi va nima qilish kerak",
            note: "«Fayl 1 MB dan katta, qisqartiring»",
          },
          { title: "Muvaffaqiyat", text: "Natija", note: "Iqtiboslar bilan tahlil jadvali" },
        ],
      },
      p: [
        "Nima uchun: oʻqituvchi tushunarsiz ekranni oʻrganib oʻtirmaydi. Vayrfreymlar ortiqcha qadamlarni agent ularni dasturlashidan oldin koʻrsatadi.",
        "UX — insonning natijaga yoʻli: necha qadam, qayerda ikkilanadi, xato boʻlganda nimani koʻradi. UI — ekranlar qanday koʻrinishi. Avval ssenariy va vayrfreymlar, keyin ranglar va shriftlar: chiroyli ekran ortiqcha qadamlardan qutqarmaydi.",
      ],
      list: [
        "Bitta ekran — bitta asosiy vazifa va bitta asosiy tugma.",
        "Tizim doim oʻz holatini koʻrsatadi: yuklanish, boʻsh, xato, muvaffaqiyat (Nilsen evristikalari).",
        "Xato «Error 500» emas, nima boʻlgani va uni qanday tuzatishni aytadi.",
        "Avval telefon: ekran 375 px kenglikda gorizontal aylantirishsiz ishlaydi.",
        "Fan belgilari odamlar oʻrganganidek koʻrinadi: formulalar «x^2/3» emas, KaTeX orqali.",
        "WCAG 2.2 boʻyicha foydalanish imkoniyati: matn kontrasti kamida 4,5:1, maydonlarda yorliqlar, klaviatura bilan ishlash.",
        "Dizayn-tizim: bir xil tugmalar, chekinishlar va ranglar; agentga «chiroyli qil» emas, komponentlarga havola.",
      ],
      example:
        "Besh foydalanuvchi bilan test: «yechimni tahlil qiling» vazifasini bering, jim turing va inson qayerda qiynalganini yozing. Yakob Nilsen bahosiga koʻra, besh kishi interfeys muammolarining katta qismini topadi.",
    },
    {
      h: "5-qadam. Bitta boshidan oxirigacha ssenariy yigʻing",
      figure: {
        kind: "route",
        title: "Oʻrinbosardan himoyagacha",
        items: [
          { title: "Oʻrinbosarli ssenariy", result: "Kirishdan jadvalgacha yoʻl", tag: "Dars" },
          { title: "Oʻrinbosar → model", result: "Haqiqiy tahlil", tag: "Uyda", home: true },
          { title: "Eʼlon qilish va README", result: "Havoladagi MVP", tag: "Uyda", home: true },
          { title: "Oraliq himoya", result: "15 ball", tag: "11-hafta", home: true },
        ],
      },
      p: [
        "Nima uchun: oxirigacha ishlaydigan bitta ssenariy gipotezani tekshiradi. Boshlangan oʻnta funksiya hech narsani tekshirmaydi.",
        "MVP — rejalashtirilgan hamma narsaning qisqartirilgan versiyasi emas, gipotezani tekshirish uchun minimal mahsulot. Avval model oʻrniga oʻrinbosar bilan kirishdan natijagacha yoʻlni yigʻing, keyin modelni ulang. Shunda butun zanjir ishlashini tez koʻrasiz.",
      ],
      table: {
        head: ["Keys MVPsida", "Hozir emas"],
        rows: [
          ["Yechimni .txt formatida yuklash", "Daftar fotosuratlari va skanlar"],
          ["20 ta tipik xato boʻyicha tahlil", "Xatolar xaritasi muharriri"],
          [
            "Iqtiboslar bilan tahlil jadvali",
            "Topshiriqlarni toʻgʻridan-toʻgʻri oʻquvchiga yuborish",
          ],
          ["Tekshiruvlar jurnali", "Shaxsiy kabinetlar va rollar"],
        ],
      },
    },
    {
      h: "5-qadam. Maʼlumotlar modelini koddan oldin tasvirlang",
      figure: {
        kind: "formula",
        title: "Oʻquv keysining mohiyatlari",
        parts: [
          { label: "Foydalanuvchi", value: "Oʻqituvchi" },
          { label: "Yechim", value: "Anonimlashtirilgan matn" },
          { label: "Tahlil", value: "Qadam, iqtibos, sabab" },
          { label: "Tipik xato", value: "Xaritadan" },
        ],
      },
      p: [
        "Nima uchun: agent jadvallarni tez yozadi, lekin qanday maʼlumotlar kerakligini va ular orasida shaxsiylari qayerdaligini faqat siz hal qila olasiz.",
        "Agentga bazani topshirishdan oldin mohiyatlar, maydonlar va bogʻlanishlarni tasvirlang: «yechim», «tipik xato», «tahlil», «foydalanuvchi». Agent jadvallarni tez yozadi, lekin umuman qanday maʼlumotlar kerakligini va ular orasida shaxsiylari qayerdaligini hal qilish — sizning ishingiz.",
      ],
      table: {
        head: ["Qaror", "Nima uchun"],
        rows: [
          [
            "Sukut boʻyicha relyatsion baza (PostgreSQL)",
            "Bogʻlanishlar, tranzaksiyalar, yetuk vositalar va xosting",
          ],
          [
            "Har bir jadvalda birlamchi kalit, bogʻlanishlar — tashqi kalitlar orqali",
            "Dublikatlar va «yetim» yozuvlar yoʻq",
          ],
          [
            "Sxema faqat migratsiyalar bilan oʻzgaradi",
            "Har bir oʻzgarish takrorlanadi va ortga qaytariladi",
          ],
          [
            "Qidiruv va bogʻlanish maydonlarida indekslar",
            "Maʼlumotlar oʻsishi bilan soʻrovlar sekinlashmaydi",
          ],
          [
            "Minimal huquqli alohida baza foydalanuvchisi",
            "Ilova kaliti sizib chiqsa ham, hammasini oʻchirib boʻlmaydi",
          ],
          [
            "Jadval boʻyicha zaxira nusxalar va tiklashni tekshirish",
            "Hech qachon tiklanmagan nusxa ishlamasligi mumkin",
          ],
        ],
      },
      rule: "Ishlab chiqishda va promptlarda — faqat sintetik yoki anonimlashtirilgan maʼlumotlar. Shaxsiy maʼlumotlar faqat prodakshnda, Qozogʻiston hududidagi bazada paydo boʻladi.",
    },
    {
      h: "5-qadam. README yozing va himoyaga tayyorlaning",
      figure: {
        kind: "formula",
        title: "READMEning beshta boʻlimi",
        parts: [
          { label: "Vazifasi", value: "Nima va kim uchun" },
          { label: "Ishga tushirish", value: "Qanday ochish" },
          { label: "Misol", value: "Nima kiritish" },
          { label: "Cheklovlar", value: "Nima qila olmaydi" },
          { label: "SI", value: "Qayerda va qanday ishlatiladi" },
        ],
      },
      p: [
        "Nima uchun: READMEni oʻqituvchi, ekspertlar va bir oydan keyin oʻzingiz oʻqiysiz. Agar u boʻyicha loyihani ishga tushirib boʻlmasa, ular uchun loyiha yoʻq.",
        "README begona odamga bu qanday loyiha ekanini va uni qanday ishga tushirishni tushuntiradi: vazifasi, ishga tushirish, misol, cheklovlar, SIdan foydalanish.",
        "Oraliq himoyada (11-hafta) yangilik mexanizmi koʻrsatilgan sxemani, jonli boshidan oxirigacha ssenariyni, narx hisobini va READMEni koʻrsating.",
      ],
    },
  ],
  terms: [
    ["Yangilik mexanizmi", "Yangilik haqidagi bayonotni amalga oshiradigan prototip bloki"],
    ["Arxitektura sxemasi", "Prototip bloklari va maʼlumotlarning kirishdan natijagacha yoʻli"],
    ["Agent + tanqidchi", "Modelning ikkinchi chaqiruvi birinchisini tekshiradi"],
    ["Rate limit", "Soʻrovlar va tokenlar sonining cheklovi"],
    ["Prompt caching", "Soʻrov boshidan qayta foydalanish"],
    ["MVP", "Gipotezani tekshirish uchun bitta boshidan oxirigacha ssenariy"],
    ["Oʻrinbosar (stub)", "Tizim qismini qatʼiy javob bilan vaqtincha almashtirish"],
    ["README", "Loyihani qanday tushunish, ishga tushirish va tekshirish"],
    ["Frontend", "Ilovaning brauzerdagi qismi: ekranlar va shakllar"],
    ["Backend", "Server qismi: mantiq, kalitlar, bazaga kirish"],
    ["API", "Interfeys serverga murojaat qiladigan qoidalar"],
    ["UX", "Foydalanuvchining natijaga yoʻli"],
    ["UI", "Ekranlarning tashqi koʻrinishi va elementlari"],
    ["Vayrfreym", "Bezaksiz sxematik ekran maketi"],
    ["Dizayn-tizim", "Tayyor komponentlar va bezash qoidalari toʻplami"],
    ["Migratsiya", "Maʼlumotlar bazasi sxemasining yozib qoʻyilgan oʻzgarishi"],
  ],
  templates: [
    {
      name: "Narx hisobi",
      body: "Chaqiruvga kirish: [N] token × [1 mln uchun narx]\nChaqiruvga chiqish: [N] token × [1 mln uchun narx]\nVazifaga chaqiruvlar: [N]\nVazifa narxi: [summa]\nOyiga vazifalar: [N]\nOyiga narx: [summa]\nNarxlar manbasi va sana: [havola, sana]",
    },
    {
      name: "README",
      body: "Vazifasi: [qanday muammoni va kim uchun hal qiladi]\nIshga tushirish: [havola yoki qadamlar]\nMisol: [kirish → natija]\nCheklovlar: [nima qila olmaydi, qayerda xato qiladi]\nSIdan foydalanish: [model, agent nima qilgan, inson nimani tekshirgan]\nMualliflar: [kim]",
    },
    {
      name: "Prompt: arxitektura tanqidi",
      body: "Mana prototip sxemasi: [bloklar]. Muammo: [Problem Statement]. Yangilik: [bayonot].\nOlib tashlash yoki oddiy kod bilan almashtirish mumkin boʻlgan bloklarni top. Maʼlumotlar qayerda yoʻqolishini, model xato qilganda nima boʻlishini va yangilik mexanizmi koʻrinadimi, koʻrsat. Maqtama, faqat muammolarni sanab ber.",
    },
    {
      name: "Agent uchun interfeys brifi",
      body: "Foydalanuvchi: [kim]\nEkranning asosiy vazifasi: [bitta harakat]\nSsenariy: [1-qadam → 2-qadam → natija]\nHolatlar: yuklanish, boʻsh, xato, muvaffaqiyat\nTelefon: 375 px kenglik, gorizontal aylantirishsiz\nFoydalanish imkoniyati: kontrast, maydon yorliqlari, klaviatura bilan ishlash\nKomponentlar: [dizayn-tizim yoki kutubxona]\nQilmaslik: [nima ortiqcha]",
    },
    {
      name: "Maʼlumotlar modeli",
      body: "Mohiyat | Maydonlar va turlar | Birlamchi kalit | Bogʻlanishlar | Shaxsiy maʼlumotlar bormi | Qayerda saqlanadi\n[yechim] | [id, matn, sana] | [id] | [foydalanuvchi] | [yoʻq] | [PostgreSQL, Qozogʻiston]",
    },
    {
      name: "Prompt: baza sxemasi va maʼlumotlarni himoya qilish",
      body: "Prototip uchun PostgreSQL sxemasini yarat: jadvallar [maʼlumotlar modelidagi mohiyatlar]. Qolgan mantiqqa tegma.\n- Parollarni faqat xesh sifatida saqla (Argon2id yoki bcrypt), hech qachon ochiq holda emas.\n- Bazaga ulanish satrini koddan emas, DATABASE_URL muhit oʻzgaruvchisidan ol.\n- Tashqi modelga soʻrovda foydalanuvchilarning ismlari va IDlarisiz faqat vazifa matnini uzat.\nSxemaga izohlarda qaysi maydonlar shaxsiy maʼlumot ekanini belgila. Oxirida parol qaysi faylda xeshlanishini va modelga soʻrov qayerda shakllanishini koʻrsat.",
    },
  ],
  practice: {
    title: "Sxemadan MVPgacha",
    minutes: 65,
    steps: [
      "1-qadam. «Interfeys — server — baza» qatlamlari boʻyicha 5–8 ta blokli sxema chizing, yangilik mexanizmini rang bilan ajrating va har bir blokka yozing: kod yoki model. (15 daq)",
      "2-qadam. Pattern tanlang va nega oddiyrogʻi emasligini asoslang. (5 daq)",
      "3-qadam. Bitta vazifa va oyiga 1 000 ta vazifa narxini hisoblang. (10 daq)",
      "4-qadam. Ssenariyning 3–5 ta ekrani vayrfreymlarini chizing va ularni interfeys brifi boʻyicha tekshiring: holatlar, telefon, foydalanish imkoniyati. (10 daq)",
      "5-qadam. Agentga model oʻrniga oʻrinbosar bilan boshidan oxirigacha ssenariyni topshiring va uni havola orqali tekshiring. (20 daq)",
      "5-qadam. README qoralamasini yozing. (5 daq)",
    ],
    deliverable:
      "Sxema + narx hisobi + oʻrinbosarli boshidan oxirigacha ssenariy + README qoralamasi.",
  },
  homework: [
    "5-qadam. Oʻrinbosarni haqiqiy model bilan almashtiring va ssenariyning sintetik maʼlumotlarda ishlashiga erishing.",
    "5-qadam. MVPni havola orqali eʼlon qiling, READMEni yakunlang va 11-haftadagi oraliq himoyaga namoyishni tayyorlang.",
    "5-qadam. Shablon boʻyicha maʼlumotlar modelini tasvirlang: mohiyatlar, kalitlar, bogʻlanishlar, shaxsiy maʼlumotlar qayerda va ular qayerda saqlanadi.",
  ],
  checklist: [
    "Yangilik mexanizmi sxemada alohida blok sifatida koʻrinadi.",
    "Har bir blokda bu kodmi yoki model, koʻrsatilgan.",
    "Tanlangan pattern asoslangan: nega oddiyrogʻi emas.",
    "Narx hisobida narxlar manbasi va sana koʻrsatilgan.",
    "Boshidan oxirigacha ssenariy ommaviy havola orqali kirishdan natijagacha oʻtadi.",
    "READMEda cheklovlar va SIdan foydalanish haqida boʻlim bor.",
    "Qatlamlar ajratilgan: kalitlar va huquqlar tekshiruvi — faqat serverda.",
    "Asosiy ekran 375 px kenglikda va interfeys brifi boʻyicha tekshirilgan.",
    "Kodda parol qayerda xeshlanishini va modelga soʻrov qayerda shakllanishini oʻzingiz topdingiz.",
  ],
  mistakes: [
    "Koʻp agentli tizimdan boshlash. Avval oddiy zanjir.",
    "10 ta funksiyali va birortasi ham oxiriga yetkazilmagan MVP qilish.",
    "Narxni hisoblamaslik. Muvaffaqiyatli prototip qoʻl mehnatidan qimmatroq boʻlib chiqishi mumkin.",
    "Oddiy kod ishonchli bajaradigan narsani modelga berish.",
    "Yangilik mexanizmi yoʻq sxema chizish.",
    "Huquqlarni faqat interfeysda tekshirish: yashirilgan tugma maʼlumotlarni himoya qilmaydi.",
    "Baza sxemasini migratsiyalarsiz, qoʻlda oʻzgartirish.",
  ],
  quiz: [
    {
      q: "Qaysi patterndan boshlash kerak?",
      options: ["Bir nechta agent", "Agent + tanqidchi", "Qadamlar zanjiri"],
      correct: 2,
      why: "Eng oddiy ishlaydigan arxitektura — asos. Faqat zarurat isbotlangandagina murakkablashtiring.",
    },
    {
      q: "Soʻrov: mln uchun 1 $ dan 2 000 ta kirish tokeni, mln uchun 4 $ dan 500 ta chiqish tokeni. Narxi qancha?",
      options: ["0,004 $", "0,04 $", "0,0004 $"],
      correct: 0,
      why: "0,002 $ + 0,002 $ = chaqiruv uchun 0,004 $.",
    },
    {
      q: "Toʻplam — bu modelning 20 ta chaqiruvi, bitta chaqiruv 0,004 $ turadi. 1 000 ta toʻplam qancha turadi?",
      options: ["8 $", "80 $", "800 $"],
      correct: 1,
      why: "0,004 $ × 20 = toʻplam uchun 0,08 $, × 1 000 = 80 $.",
    },
    {
      q: "Yangilik mexanizmini sxemada koʻrsatib boʻlmaydi. Bu nimani anglatadi?",
      options: [
        "Prototipda hozircha yangilik yoʻq",
        "Sxema juda oddiy",
        "Yangilik himoyada namoyon boʻladi",
      ],
      correct: 0,
      why: "Yangilik aniq blok bilan amalga oshirilishi kerak, aks holda u bayonotligicha qoladi.",
    },
    {
      q: "Qaysi MVP toʻgʻri?",
      options: [
        "10 ta funksiya, birortasi oxiriga yetkazilmagan",
        "Gipotezani tekshiradigan bitta boshidan oxirigacha ssenariy",
        "Natijasiz chiroyli interfeys",
      ],
      correct: 1,
      why: "MVPning maqsadi — butun gʻoyani koʻrsatish emas, gipotezani tekshirish.",
    },
    {
      q: "Nimani model emas, oddiy kodga topshirgan maʼqul?",
      options: [
        "Oʻquvchi mulohazasini tipik xato bilan solishtirish",
        "Xato sababini tushuntirish",
        "Anonimlashtirishda ismlarni belgilar bilan almashtirish",
      ],
      correct: 2,
      why: "Kod oldindan aytib boʻladigan va bepul. Model maʼno muhim boʻlgan joyda kerak.",
    },
    {
      q: "Foydalanuvchi birovning ishini ocha olishini qayerda tekshirish kerak?",
      options: [
        "Interfeysda: tugmani yashirish",
        "Har bir soʻrovda serverda",
        "Hech qayerda, agar havola uzun boʻlsa",
      ],
      correct: 1,
      why: "Serverga soʻrovni interfeysni chetlab yuborish mumkin, shuning uchun huquqlarni server tekshiradi.",
    },
    {
      q: "Nima UI emas, UXga tegishli?",
      options: ["Tugma rangi", "Natijagacha necha qadam", "Sarlavha shrifti"],
      correct: 1,
      why: "UX — natijaga yoʻl, UI — tashqi koʻrinish.",
    },
    {
      q: "Baza har kecha zaxiralanadi, lekin undan tiklash hech qachon tekshirilmagan. Bu nimani anglatadi?",
      options: [
        "Maʼlumotlar ishonchli himoyalangan",
        "Nusxa ishlashi nomaʼlum: tiklashni tekshiring",
        "HTTPS boʻlsa, nusxalar kerak emas",
      ],
      correct: 1,
      why: "Nusxa faqat undan tiklash mumkin boʻlgandagina qimmatli.",
    },
  ],
};
