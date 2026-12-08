import type { Lesson } from "../types";

export const lesson8: Lesson = {
  id: "m2-l8",
  num: 11,
  title: "8-bosqich. Nashr qilish va hujjatlashtirish",
  hours: 2,
  goal: "Prototipni xavfsiz nashr qilish va hujjatlarini rasmiylashtirish.",
  outcome:
    "Ochiq havola, oʻtilgan chek-list, README va litsenziyalar jadvali: yakuniy prototip (25 ball).",
  theory: [
    {
      h: "Bu dars nima uchun: nega «mening kompyuterimda ishlaydi» hali reliz emas",
      figure: {
        kind: "stats",
        title: "Prototip ishlagan, omborni esa hech kim tekshirmagan",
        caption:
          "Manbalar: Tea ilovasidagi sizib chiqish haqidagi nashrlar (2025-yil iyul); xabar berish muddati Qozogʻistonning shaxsga doir maʼlumotlar toʻgʻrisidagi qonunida belgilangan.",
        items: [
          {
            value: "72 000",
            label: "ta tasvir ilovaning himoyalanmagan bulutli omboridan sizib chiqqan",
            source: "Tea, 2025",
          },
          {
            value: "13 000",
            label: "tasi — shaxsni tekshirish uchun yuborilgan selfi va hujjat suratlari",
            source: "Tea, 2025",
          },
          {
            value: "1 kun",
            label:
              "ish kuni ichida maʼlumotlar sizib chiqqani haqida vakolatli organga xabar berish kerak",
            source: "Qozogʻistonning shaxsga doir maʼlumotlar toʻgʻrisidagi qonuni",
          },
        ],
      },
      p: [
        "Prototip 10-darsda tekshirildi. Endi undan siz tanimaydigan odamlar siz koʻrmagan qurilmalarda foydalanadi. «Keyinroq» qilish mumkin boʻlgan hamma narsa majburiy boʻladi: kalitlar, maʼlumotlar, limitlar, litsenziyalar, hujjatlar.",
        "Dars natijasi — yakuniy prototip: 25 ball, kurs bahosining eng katta qismi. Tekshiruvchi hamma narsani havolalar orqali sizning yordamingizsiz ocha olishi kerak.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "Maʼlumotlar «bulutda qayerdadir»",
            "Shaxsga doir maʼlumotlar toʻgʻrisidagi qonun buziladi",
            "Sxema: maʼlumotlar Qozogʻistonda",
          ],
          [
            "Kalit brauzerda koʻrinadi",
            "Begonalar kalitdan sizning hisobingizga foydalanadi",
            "Modelga soʻrov serverdan yuboriladi",
          ],
          [
            "Agent yozgan boʻlsa, demak xavfsiz",
            "Boshqalarning maʼlumotlari havola orqali ochiladi",
            "OWASP Top 10 boʻyicha tekshiruv",
          ],
          [
            "Toʻgʻridan-toʻgʻri prodakshnga nashr qilish",
            "Foydalanuvchilar buzilgan versiyani koʻradi",
            "Staging va orqaga qaytarish",
          ],
          [
            "Hujjatlar keyinroq",
            "Tekshiruvchi na ishga tushira oladi, na baholay oladi",
            "README, litsenziyalar, yakuniy paket",
          ],
        ],
      },
      rule: "Siz kodni emas, masʼuliyatni nashr qilasiz: maʼlumotlar, pul va undan foydalanadigan odamlar uchun.",
      example:
        "2025-yil iyulida ayollar erkaklar haqida sharh almashadigan Tea ilovasi bulutli omborini himoyasiz qoldirdi. Taxminan 72 000 ta tasvir sizib chiqdi, jumladan foydalanuvchilar shaxsini tasdiqlash uchun yuborgan 13 000 ga yaqin selfi va hujjat suratlari. Prototip ishlagan, omborni esa hech kim tekshirmagan.",
    },
    {
      h: "Muhitlar, deploy, maʼlumotlarni mahalliylashtirish va yakuniy paket nima",
      figure: {
        kind: "formula",
        title: "Versiyaning foydalanuvchigacha yoʻli",
        parts: [
          { label: "CI tekshiruvlari", value: "Yigʻish, testlar, sirlar" },
          { label: "Staging", value: "Test havolasi" },
          { label: "Prodakshn", value: "Foydalanuvchilar koʻradi" },
          { label: "Monitoring", value: "Xatolar va xarajatlar" },
          { label: "Orqaga qaytarish", value: "Bir necha daqiqada" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: begona odam prototipingizdan xavfsiz foydalanishi uchun nima qilish kerak.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          ["Prodakshn", "Odamlar foydalanadigan versiya", "Bu yerdagi xatolarni hamma koʻradi"],
          [
            "Staging",
            "Yangi versiyani tekshirish uchun test nusxasi",
            "Buzilishlarni foydalanuvchilardan oldin ushlaydi",
          ],
          ["CI/CD", "Avtomatik tekshiruvlar va relizlar", "Odam biror qadamni unutib qoʻymaydi"],
          [
            "Health check",
            "«Ishlayapman» deb javob beradigan manzil",
            "Monitoring nosozlik haqida bilib oladi",
          ],
          [
            "Maʼlumotlarni mahalliylashtirish",
            "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari Qozogʻistonda saqlanadi",
            "Qonun talabi",
          ],
          [
            "OWASP Top 10",
            "Veb-ilovalarning eng keng tarqalgan zaifliklari roʻyxati",
            "Agent kodini tekshirish uchun chek-list",
          ],
          [
            "Litsenziyalar jadvali",
            "Barcha uchinchi tomon komponentlari va ulardan foydalanish shartlari",
            "Prototipni nashr qilish huquqi",
          ],
          ["Video-demo", "Ssenariyning 2 daqiqalik yozuvi", "Sayt ishlamay qolsa, zaxira namoyish"],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Qayerda va qanday nashr qilish", result: "Hosting pasporti", tag: "10 daq" },
          { title: "Kalitlar va zaifliklar", result: "Xavfsizlik auditi", tag: "15 daq" },
          { title: "Deploy va limitlar", result: "Xarajatlar limiti", tag: "5 daq" },
          { title: "Chek-list", result: "SI haqida ogohlantirish", tag: "10 daq" },
          { title: "Hujjatlar va demo", result: "README, litsenziyalar, video", tag: "30 daq" },
        ],
      },
      p: [
        "Bu darsda prototipni odamlar bilan uchrashuvga tayyorlaysiz va yakuniy paketni yigʻasiz. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "Har bir qism qayerda ishlashini va maʼlumotlar qayerda yashashini hal qilasiz",
            "10 daqiqa",
            "Hosting va xavfsizlik pasporti",
          ],
          ["2", "Kalitlar, Git tarixi va zaifliklarni tekshirasiz", "15 daqiqa", "Audit natijasi"],
          [
            "3",
            "Muhitlar, limitlar va nosozliklar rejasini sozlaysiz",
            "5 daqiqa",
            "Xarajatlar limiti",
          ],
          [
            "4",
            "Nashrdan oldingi chek-listdan oʻtasiz",
            "10 daqiqa",
            "Interfeysda SI haqida ogohlantirish",
          ],
          [
            "5",
            "README va litsenziyalar jadvalini yozasiz, demo yozib olasiz",
            "30 daqiqa",
            "Yakuniy paket",
          ],
        ],
      },
      rule: "Uyda kursdan tashqaridagi odam havola orqali ssenariydan sizning yordamingizsiz oʻtadi, siz esa u qoqilgan joylarni tuzatasiz.",
    },
    {
      h: "1-qadam. Nashr qilish usulini tanlang",
      figure: {
        kind: "matrix",
        title: "Nashr qilish usullari: nimaga imkon beradi",
        head: [
          "Usul",
          "Odamlar uchun havola",
          "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari",
        ],
        rows: [
          { name: "Bulutdagi veb-servis", cells: ["+", "−"] },
          { name: "Yoʻriqnomali repozitoriy", cells: ["−", "−"] },
          { name: "Konteyner", cells: ["±", "±"] },
          { name: "Universitet serveri", cells: ["+", "+"] },
          { name: "Qozogʻistondagi bulut", cells: ["+", "+"] },
          { name: "Video-demo", cells: ["−", "−"] },
        ],
        legend: "+ ha, ± qayerda ishga tushirilishiga bogʻliq, − yoʻq.",
      },
      p: [
        "Nima uchun: tanlangan usul narxni, yangilanishlar tezligini va shaxsga doir maʼlumotlarni saqlash mumkinligini belgilaydi.",
      ],
      table: {
        head: ["Usul", "Qachon mos keladi", "Nimani esda tutish kerak"],
        rows: [
          ["Bulutdagi veb-servis", "Odamlarga havola kerak", "Kalitlar faqat serverda"],
          [
            "Yoʻriqnomali repozitoriy",
            "Tekshiruvchi oʻzi ishga tushiradi",
            "Yoʻriqnomani toza kompyuterda tekshiring",
          ],
          [
            "Konteyner",
            "Muhitni aniq takrorlash kerak",
            "Sozlashni agentga topshiring va ishga tushishini tekshiring",
          ],
          [
            "Universitet serveri",
            "Maʼlumotlar muassasadan chiqmasligi kerak",
            "IT boʻlimi bilan oldindan kelishib oling",
          ],
          [
            "Qozogʻistondagi bulut",
            "Servis shaxsga doir maʼlumotlarni saqlaydi yoki .kz domenida ishlaydi",
            "Qozogʻistondagi maʼlumotlar markazi, shartnoma va zaxira nusxalar",
          ],
          ["Video-demo", "Minimum va zaxira variant", "Har qanday holatda yozib oling"],
        ],
      },
    },
    {
      h: "1-qadam. Maʼlumotlarni qayerda saqlashni hal qiling",
      figure: {
        kind: "outcomes",
        title: "Prototip maʼlumotlari qayerda yashashi mumkin",
        items: [
          {
            title: "Qozogʻistondagi maʼlumotlar markazi",
            text: "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari uchun mos",
            tone: "go",
          },
          {
            title: "Xorijiy platforma",
            text: "Faqat sintetik yoki anonimlashtirilgan maʼlumotlar",
            tone: "change",
          },
          {
            title: "Xorijiy modelga soʻrovdagi shaxsga doir maʼlumotlar",
            text: "Bu chet elga uzatish: anonimlashtiring",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: shaxsga doir maʼlumotlarni saqlash joyi — did masalasi emas, qonun talabi. Ishga tushirgandan keyin bazani koʻchirish uni boshidanoq toʻgʻri tanlashdan qiyinroq.",
        "Qozogʻiston Respublikasining «Shaxsga doir maʼlumotlar va ularni himoya qilish toʻgʻrisida»gi Qonuni 12-moddasining 2-bandiga koʻra, shaxsga doir maʼlumotlar Qozogʻiston hududida joylashgan bazada saqlanadi. Agar servis Qozogʻiston fuqarolarining F.I.Sh., IIN, telefon raqamlari yoki baholarini yigʻsa, uning bazasi qozogʻistonlik maʼlumotlar markazida ishlashi kerak.",
        "Xorijiy modelga yuborilgan soʻrovdagi shaxsga doir maʼlumotli matn — bu maʼlumotlarni chet elga uzatish. Keysdagi kabi soʻrovdan oldin maʼlumotlarni anonimlashtiring. Domen zonasi qoidalariga koʻra .kz yoki .қаз domenidagi sayt ham Qozogʻistondagi serverda ishlashi kerak.",
      ],
      table: {
        head: ["Qayerda joylashtirish", "Nima uchun mos"],
        rows: [
          [
            "Qozogʻistondagi bulut (masalan, QazCloud, PS Cloud)",
            "Shaxsga doir maʼlumotli servis, .kz domeni",
          ],
          ["Universitet serveri", "Oʻquv maʼlumotlari va ichki servislar"],
          [
            "Xorijiy nashr platformasi",
            "Shaxsga doir maʼlumotlarsiz demo: sintetik va ochiq materiallar",
          ],
        ],
      },
      rule: "Provayder tanlashda tekshiring: Qozogʻistondagi maʼlumotlar markazi, shartnoma va SLA, shifrlash, zaxira nusxalar va zaxira nusxalarning oʻzi qayerda saqlanishi.",
    },
    {
      h: "1-qadam. Yoʻlni tanlang: bulutdagi demo yoki Qozogʻistondagi real maʼlumotlar",
      figure: {
        kind: "matrix",
        title: "Talaba prototipini nashr qilishning uchta yoʻli",
        head: [
          "Yoʻl",
          "Demo uchun bepul",
          "Qulay jadvallar paneli",
          "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari",
        ],
        rows: [
          { name: "A. Cloudflare Workers + D1", cells: ["+", "±", "−"] },
          { name: "B. Supabase + interfeys hostingi", cells: ["+", "+", "−"] },
          { name: "C. Qozogʻistondagi server (Docker)", cells: ["−", "±", "+"] },
        ],
        legend:
          "+ ha, ± qisman, − yoʻq. A va B yoʻllari — sintetik maʼlumotlardagi demo uchun, C yoʻli — real foydalanuvchilar uchun.",
      },
      p: [
        "Nima uchun: talaba prototipni komissiyaga va birinchi foydalanuvchilarga tez koʻrsatishi, real odamlar oʻz maʼlumotlari bilan kelganda esa qonunga rioya qilishi kerak. Bular ikki xil bosqich va har birining oʻz yoʻli bor.",
        "Demo (sintetik yoki anonimlashtirilgan maʼlumotlar): A yoki B yoʻli. Ikkalasi ham boshlash uchun bepul, ikkalasini ham ishlab chiqish agenti bilan bir oqshomda sozlash mumkin. F.I.Sh., baholar, telefon raqamlari bor real foydalanuvchilar: C yoʻli, qozogʻistonlik maʼlumotlar markazidagi server.",
      ],
      table: {
        head: ["Yoʻl", "Bu nima", "Qachon tanlash kerak", "Nimani esda tutish kerak"],
        rows: [
          [
            "A. Cloudflare Workers + D1",
            "Sayt va server Worker sifatida ishlaydi, baza — D1 (bulutdagi SQLite). Buyruqlar Wrangler orqali",
            "Hammasi uchun bitta platforma kerak boʻlgan JS yoki TS loyiha",
            "Kalitlar faqat Wrangler sirlarida. Baza chet elda",
          ],
          [
            "B. Supabase",
            "Tayyor kirish (jumladan Google orqali) va jadvallar paneli bor PostgreSQL bazasi. Interfeys Vercel, Netlify yoki Cloudflare Pagesda; Lovable Supabaseni oʻzi ulaydi",
            "Brauzerda jadvallar, tayyor autentifikatsiya, fayllar ombori kerak",
            "Har bir jadval uchun RLSni yoqing. Bepul loyiha bir hafta harakatsiz qolsa, uxlab qoladi",
          ],
          [
            "C. Qozogʻistondagi server",
            "Ijaraga olingan Ubuntu server (PS Cloud, QazCloud va boshqalar) yoki universitet serveri; ilova va PostgreSQL Dockerda, HTTPS Caddy orqali",
            "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari yoki .kz domeni bor",
            "Pullik; yangilanishlar va zaxira nusxalar sizning zimmangizda",
          ],
        ],
      },
      rule: "Sintetik maʼlumotlarda A yoki B bilan boshlang. Tizimga birinchi real odam kirishidan oldin C ga oʻting.",
      example:
        "Proto AI platformasining oʻzi pilot uchun A yoʻli bilan nashr qilingan: Cloudflare Workers va D1 bazasi, Google orqali kirish. Real maʼlumotli universitet talabalari uchun uning kodi oʻzgarishsiz C yoʻli bilan ishlaydi — Qozogʻistondagi serverda, bitta fayldan iborat baza bilan.",
    },
    {
      h: "1-qadam. Sxemani chizing: interfeys chet elda, maʼlumotlar Qozogʻistonda",
      figure: {
        kind: "chain",
        title: "Keysda maʼlumotlar qayerdan oʻtadi",
        start: "Oʻqituvchi brauzeri",
        end: "Javob",
        items: [
          "Interfeys — xorijiy platforma, shaxsga doir maʼlumotlarsiz",
          "Server va PostgreSQL — Qozogʻiston, shaxsga doir maʼlumotlar faqat shu yerda",
          "SI modeli — faqat anonimlashtirilgan matn",
        ],
      },
      p: [
        "Nima uchun: sxema maʼlumotlar kesib oʻtadigan chegaralarni koʻrsatadi. Himoyada aynan u boʻyicha shaxsga doir maʼlumotlar qayerda yashashini soʻrashadi.",
        "Talaba loyihasi uchun keng tarqalgan variant: interfeys xorijiy platformada qoladi, server va shaxsga doir maʼlumotli baza esa Qozogʻistondagi serverda, masalan Dockerda ishlaydi. READMEda shunday sxemani chizing: har bir turdagi maʼlumot qayerda yashaydi va qaysi chegaralarni kesib oʻtadi.",
      ],
      table: {
        head: ["Qism", "Qayerda ishlaydi", "Qanday maʼlumotlar"],
        rows: [
          [
            "Interfeys (frontend)",
            "Vercel yoki boshqa nashr platformasi",
            "Shaxsga doir maʼlumotlarsiz: faqat sahifa kodi. API manzili muhit oʻzgaruvchisidan olinadi",
          ],
          [
            "Server (API) va PostgreSQL",
            "Qozogʻistondagi server, Docker va docker-compose",
            "Akkauntlar, oʻquvchilar ismlari, baholar. Sirlar serverdagi .env faylida",
          ],
          [
            "Ular orasidagi aloqa",
            "HTTPS, CORS faqat interfeys domeni uchun",
            "Foydalanuvchining sizning APIga soʻrovlari",
          ],
          [
            "SI modeli",
            "Xorijiy provayder",
            "Faqat topshiriq matni, ismlar va identifikatorlarsiz",
          ],
        ],
      },
      rule: "Modelga soʻrov serverdan ketadi, shuning uchun uni brauzerning Network yorligʻida koʻrib boʻlmaydi. Ikki joyni tekshiring: Networkda — brauzer faqat sizning API bilan gaplashishini; serverdagi modelga soʻrovlar jurnalida — matnda ismlar va identifikatorlar yoʻqligini.",
    },
    {
      h: "2-qadam. Kalitni faqat serverda saqlang",
      figure: {
        kind: "contrast",
        title: "Model kaliti qayerda yashaydi",
        bad: "Kalit brauzerda",
        good: "Kalit serverda",
        rows: [
          [
            "Sahifa kodini har qanday tashrifchi koʻradi",
            "Brauzer faqat sizning API bilan gaplashadi",
          ],
          ["Kalit Network yorligʻida koʻrinadi", "Modelga soʻrov serverdan ketadi"],
          ["Xarajatlar nazorat qilinmaydi", "Server huquqlar va limitlarni tekshiradi"],
        ],
      },
      p: [
        "Nima uchun: brauzerdagi kalitni F12 ni bosgan har kim bir daqiqada oladi. Shundan keyin undan sizning hisobingizga foydalanishadi.",
        "Brauzerda bajariladigan hamma narsani har qanday tashrifchi koʻra oladi. Shuning uchun kalitli modelga soʻrov sahifa kodidan emas, server qismi orqali oʻtishi kerak. Agentdan kalit qayerda ishlatilishini koʻrsatishni soʻrang va oʻzingiz tekshiring.",
      ],
    },
    {
      h: "2-qadam. Keng tarqalgan zaifliklarni tekshiring",
      figure: {
        kind: "cards",
        title: "Agent kodida birinchi navbatda nimani tekshirish kerak",
        items: [
          {
            title: "Buzilgan kirish nazorati",
            text: "Boshqalarning maʼlumotlari havola orqali",
            note: "Server huquqlarni tekshiradi",
          },
          {
            title: "Inyeksiyalar",
            text: "SQL va prompt-inyeksiyalar",
            note: "Parametrlar va maʼlumotlarni ajratish",
          },
          {
            title: "Koddagi sirlar",
            text: "Git tarixidagi kalitlar",
            note: "Tarixdan qidirish, kalitni bekor qilish",
          },
          {
            title: "Zaif bogʻliqliklar",
            text: "Uchinchi tomon kutubxonalaridagi teshiklar",
            note: "Bogʻliqliklar auditi",
          },
        ],
      },
      p: [
        "Nima uchun: agent ishlaydigan kod yozadi, lekin har doim ham xavfsiz emas. Nashr qilingan prototipdagi zaiflik siz oʻylagandan tezroq topiladi.",
        "Agent ishlaydigan kod yozadi, lekin har doim ham xavfsiz emas. Prototipni OWASP Top 10 roʻyxatidagi veb-ilovalarning eng keng tarqalgan zaifliklari boʻyicha tekshiring va agentdan har bir himoya qayerda amalga oshirilganini koʻrsatishni soʻrang.",
      ],
      table: {
        head: ["Zaiflik", "Qanday himoyalanish kerak"],
        rows: [
          [
            "Buzilgan kirish nazorati: boshqalarning maʼlumotlari havola orqali",
            "Har bir soʻrovda huquqlarni serverda tekshiring",
          ],
          [
            "Inyeksiyalar: SQL va prompt-inyeksiyalar",
            "Parametrlangan soʻrovlar; foydalanuvchi matni — model uchun buyruq emas, maʼlumot",
          ],
          ["Zaif kirish", "Tayyor kutubxona, parollarni xeshlash, urinishlarni cheklash"],
          ["Koddagi sirlar", "Muhit oʻzgaruvchilari va sirlar menejeri"],
          [
            "Zaif bogʻliqliklar",
            "Paketlarni muntazam yangilang va tekshiring (npm audit, Dependabot)",
          ],
          [
            "Hodisalar jurnali yoʻq",
            "Shaxsga doir maʼlumotlarsiz jurnal va xatolar haqida ogohlantirishlar",
          ],
        ],
      },
      rule: "Shaxsga doir maʼlumotlar sizib chiqsa, baza egasi buni aniqlagan paytdan boshlab bir ish kuni ichida vakolatli organga xabar berishi shart.",
    },
    {
      h: "3-qadam. Muhitlarni ajrating",
      figure: {
        kind: "stages",
        title: "Uchta muhit",
        here: "Foydalanuvchilar shuni koʻradi",
        current: 2,
        items: [
          { title: "Lokal", text: "Sizning kompyuteringiz" },
          { title: "Staging", text: "Tekshirish uchun test havolasi" },
          { title: "Prodakshn", text: "Ishchi versiya" },
        ],
      },
      p: [
        "Nima uchun: stagingda ushlangan xato hech kimga xalaqit bermaydi. Prodakshndagi xuddi shu xato esa birdaniga barcha foydalanuvchilarga xalaqit beradi.",
        "Lokal → test (staging) → prodakshn. Yangi versiya avval test muhitida tekshiriladi: nashr servislari odatda tarmoq uchun alohida havola yaratadi. Foydalanuvchilar faqat prodakshnni koʻradi.",
      ],
    },
    {
      h: "3-qadam. Deploy, monitoring va orqaga qaytarishni sozlang",
      figure: {
        kind: "cards",
        title: "Nashrdan keyingi toʻrtta himoya",
        items: [
          {
            title: "Alohida kalitlar",
            text: "Staging va prodakshnning oʻz kalitlari",
            note: "Umumiy kalitlar yoʻq",
          },
          {
            title: "Health check",
            text: "«Ishlayapman» manzili",
            note: "Monitoring nosozlik haqida bilib oladi",
          },
          {
            title: "Monitoring",
            text: "Xatolar, vaqt, xarajatlar",
            note: "Provayderda xarajatlar limiti",
          },
          { title: "Orqaga qaytarish", text: "Oldingi versiya", note: "Bitta tugma bilan" },
        ],
      },
      p: [
        "Nima uchun: nashrdan keyin siz har bir foydalanuvchining yonida oʻtirmaysiz. Buni siz uchun monitoring va orqaga qaytarish qiladi.",
        "Har bir oʻzgarish avtomatik tekshiruvlardan (CI) oʻtadi: yigʻish, testlar, sirlarni qidirish. Keyin u stagingga, shundan keyingina prodakshnga tushadi (CD). Baza migratsiyalari kod chiqarilishidan oldin qoʻllaniladi, ularni qanday orqaga qaytarish esa oldindan oʻylab qoʻyiladi.",
      ],
      list: [
        "Staging va prodakshnda muhit oʻzgaruvchilari har xil; muhitlarning umumiy kalitlari yoʻq.",
        "Health check — «ishlayapman» deb javob beradigan manzil: u orqali monitoring nosozlik haqida bilib oladi.",
        "Monitoring: xatolar, javob vaqti, modelga xarajatlar.",
        "Bir necha daqiqada orqaga qaytarish: oldingi versiya bitta buyruq yoki tugma bilan qaytadi.",
      ],
    },
    {
      h: "3-qadam. A yoʻli: Codex bilan Cloudflareda demo",
      figure: {
        kind: "route",
        title: "Repozitoriydan workers.dev havolasigacha",
        items: [
          { title: "Akkaunt va kirish", result: "wrangler login", tag: "Siz" },
          { title: "D1 bazasi", result: "Konfigdagi baza ID si", tag: "Siz + Codex" },
          { title: "Konfig va migratsiyalar", result: "wrangler.jsonc, jadvallar", tag: "Codex" },
          { title: "Sirlar", result: "Kalitlar Cloudflareda", tag: "Siz" },
          { title: "Deploy va tekshiruv", result: "Havola ochiladi", tag: "Siz + Codex" },
        ],
      },
      p: [
        "Nima uchun: agar loyiha JavaScript yoki TypeScriptda boʻlsa, bu prototipdan havolagacha eng qisqa yoʻl. Sayt, server va baza bitta akkauntda yashaydi, bepul tarif esa demo va pilot uchun yetarli.",
      ],
      list: [
        "1. cloudflare.com saytida roʻyxatdan oʻting. Loyiha terminalida: npx wrangler login — brauzerda kiring va Allow ni bosing. Buni agent emas, siz qilasiz.",
        "2. Bazani yarating: npx wrangler d1 create loyiha-nomi-db. Javobdan database_id ni nusxalab oling.",
        "3. Codexga dars shablonlaridagi «Cloudflareda demo» promptini bering. U baza bogʻlanishi bilan wrangler.jsonc ni qoʻshadi, sxemani migrations papkasiga koʻchiradi va Workers uchun yigʻishni sozlaydi.",
        "4. Migratsiyalarni qoʻllang: npx wrangler d1 migrations apply loyiha-nomi-db --remote.",
        "5. Sirlarni oʻzingiz kiriting: npx wrangler secret put OPENAI_API_KEY (yoki modelingiz kaliti). Qiymat terminalda teriladi va agent bilan chatga tushmaydi.",
        "6. Nashr qiling: npx wrangler deploy. Wrangler https://nom.sizning-subdomeningiz.workers.dev koʻrinishidagi manzilni chiqaradi. Birinchi deployda Cloudflare subdomen tanlashni soʻraydi.",
        "7. Havolani inkognito rejimida oching, asosiy ssenariydan oʻting va Network yorligʻini tekshiring: u yerda kalit boʻlmasligi kerak.",
      ],
      rule: "Agent konfiglar va buyruqlarni tayyorlaydi, akkauntga kirish, kalitlar va deployni tasdiqlash esa sizning ishingiz. Kalitni hech qachon agent bilan chatga qoʻymang: uni secret put buyrugʻi bilan kiriting.",
      example:
        "Agar brauzer sertifikat «hali amal qilmaydi» desa, kompyuter soatini tekshiring: yangi sertifikat bir necha daqiqada chiqariladi va soat orqada qolsa, brauzer uni kelajakdan kelgan deb hisoblaydi.",
    },
    {
      h: "3-qadam. B yoʻli: Codex bilan Supabaseda demo",
      figure: {
        kind: "route",
        title: "Baza va kirish Supabaseda, interfeys hostingda",
        items: [
          { title: "Supabase loyihasi", result: "URL va kalitlar", tag: "Siz" },
          { title: "Jadvallar va RLS", result: "SQL migratsiyalar", tag: "Codex" },
          { title: "Kirish", result: "Email yoki Google", tag: "Siz + Codex" },
          { title: "Interfeys", result: "Vercel yoki Pages", tag: "Codex" },
          { title: "Tekshiruv", result: "Boshqalarning maʼlumotlari yopiq", tag: "Siz" },
        ],
      },
      p: [
        "Nima uchun: «Exceldagi kabi» qulay paneli, tayyor Google orqali kirishi va fayllar ombori bor baza kerak boʻlganda. Lovable Supabaseni oʻzi ulaydi, oʻz loyihangizda esa buni prompt boʻyicha Codex qiladi.",
      ],
      list: [
        "1. supabase.com saytida loyiha yarating. Region — foydalanuvchilarga eng yaqini, masalan Frankfurt. Baza parolini parollar menejerida saqlang.",
        "2. Project Settings → API boʻlimidan Project URL va ochiq kalitni (anon yoki publishable) oling. Maxfiy kalit (service_role yoki secret) faqat server uchun, hech qachon sahifa kodida boʻlmaydi.",
        "3. Codexga «Supabaseda demo» promptini bering. U jadvallarni SQL migratsiyalar bilan tavsiflaydi, har bir jadval uchun Row Level Securityni yoqadi va qoidalar yozadi: foydalanuvchi faqat oʻz qatorlarini koʻradi.",
        "4. Sxemani qoʻllang: npx supabase login, npx supabase link --project-ref LOYIHA-ID, npx supabase db push. Yoki SQLni paneldagi SQL Editorga qoʻying.",
        "5. Kirish: Authentication → Providers → Google. Google mijoz ID si va sirini Supabase paneliga oʻzingiz kiriting.",
        "6. Interfeysni Vercel, Netlify yoki Cloudflare Pagesda nashr qiling: repozitoriyni ulang, URL va ochiq kalitni hosting muhit oʻzgaruvchilariga kiriting.",
        "7. Huquqlarni tekshiring: ikki xil akkaunt bilan kiring. Ikkinchisi birinchisining maʼlumotlarini na sahifada, na toʻgʻridan-toʻgʻri soʻrov orqali koʻrmasligi kerak.",
      ],
      rule: "Supabase ochiq kalitini hamma koʻradi, shuning uchun maʼlumotlarni kalit emas, RLS qoidalari himoya qiladi. RLSsiz jadval saytni ochgan har bir kishi uchun ochiq.",
      example:
        "Bepul Supabase loyihasi bir hafta harakatsiz qolsa, uxlab qoladi. Himoyadan oldin panelni oching va loyihani oldindan uygʻoting.",
    },
    {
      h: "3-qadam. C yoʻli: real maʼlumotlar uchun Qozogʻistondagi server",
      figure: {
        kind: "chain",
        title: "Qozogʻistondagi server: ijaradan HTTPSgacha",
        start: "Qozogʻistonda Ubuntu server ijarasi",
        end: "https://sizning-domeningiz.kz",
        items: [
          "SSH kalit bilan kirish, firewall: 22, 80, 443",
          "Docker: ilova + PostgreSQL",
          "Caddy HTTPSni oʻzi chiqaradi",
          "Zaxira nusxalar serverdan tashqarida",
        ],
      },
      p: [
        "Nima uchun: qonunga koʻra Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari Qozogʻiston hududidagi bazada saqlanadi. Prototipda real talabalar, oʻqituvchilar yoki mijozlar paydo boʻlishi bilan demo yoʻli tugaydi.",
        "Universitet serveri yoki mamlakatda maʼlumotlar markazi bor qozogʻistonlik provayderdan ijara mos keladi. Talaba loyihasi uchun odatda 2 yadro, 4 GB xotira va 40 GB disk yetarli.",
      ],
      list: [
        "1. Qozogʻistonda Ubuntu 24.04 serverini ijaraga oling. SSH kalit bilan kirish; parol bilan kirishni oʻchiring.",
        "2. .kz domenini sotib oling yoki universitet subdomenini oling. Domenning A yozuvini server IP siga yoʻnaltiring.",
        "3. Codexga «Qozogʻistondagi server» promptini bering. U Dockerfile, docker-compose.yml (ilova, PostgreSQL, Caddy), Caddyfile va buyruqlari bor README yozadi.",
        "4. Serverda oʻzingiz: Docker oʻrnating, loyihani nusxalang (git clone), parol va kalitlar bilan .env faylini yarating, docker compose up -d ni ishga tushiring.",
        "5. Caddy domen uchun HTTPS sertifikatini oʻzi oladi. Havolani inkognito rejimida tekshiring.",
        "6. Zaxira nusxalar: jadval boʻyicha har kuni pg_dump bu serverdan tashqaridagi omborga, u ham Qozogʻistonda. Oyiga bir marta tiklashni tekshirib koʻring.",
        "7. Yangilash: git pull va docker compose up -d --build. Yangilashdan oldin — yangi zaxira nusxa.",
      ],
      rule: "Agentga root parolini yoki prodakshn bazasiga kirishni bermang. Agent repozitoriyda fayllar va buyruqlar yozadi, siz esa ular nima qilishini oʻqib chiqib, serverda ishga tushirasiz.",
      example:
        "Universitet uchun Proto AI platformasi aynan shu yoʻl bilan kodni oʻzgartirmasdan ishlaydi: oʻsha Node.js yigʻmasi va Qozogʻistondagi serverda bitta fayldan iborat SQLite bazasi.",
    },
    {
      h: "3-qadam. Biror narsa notoʻgʻri ketsa, nima qilishni biling",
      figure: {
        kind: "chain",
        title: "Agar kalit sizib chiqsa",
        start: "Kalit sizib chiqdi",
        end: "Jurnalga yozing",
        items: [
          "Kalitni provayderda bekor qiling",
          "Yangisini chiqaring va oʻzgaruvchilarni yangilang",
          "Xarajatlar va soʻrovlar jurnalini tekshiring",
        ],
      },
      p: [
        "Nima uchun: nosozlik paytida oʻylashga vaqt yoʻq. Oldindan yozilgan reja vahimani harakatlar roʻyxatiga aylantiradi.",
      ],
      table: {
        head: ["Nima boʻldi", "Nima qilish kerak"],
        rows: [
          [
            "Kalit sizib chiqdi",
            "Kalitni bekor qiling, xarajatlarni tekshiring, yangisini chiqaring, hodisani yozib qoʻying",
          ],
          [
            "Yangi versiya buzildi",
            "Orqaga qaytaring, havolani tekshiring, keyin sababini qidiring",
          ],
          [
            "Xarajatlar keskin oshdi",
            "Modelga soʻrovlarni oʻchiring, sababini jurnaldan toping, limitni pasaytiring",
          ],
          [
            "Tizimga real maʼlumotlar tushib qoldi",
            "Servisni toʻxtating, maʼlumotlarni oʻchiring, oʻqituvchiga xabar bering, hodisani yozib qoʻying",
          ],
          [
            "Shaxsga doir maʼlumotlar sizib chiqdi",
            "Kirishni yoping, bir ish kuni ichida vakolatli organga xabar bering, jabrlanganlarni ogohlantiring, hodisani yozib qoʻying",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Nashrdan oldingi chek-listdan oʻting",
      figure: {
        kind: "venn",
        title: "Uchta shart bajarilganda nashr qilish mumkin",
        center: "Nashrga tayyor",
        items: [
          {
            title: "Sirlar",
            text: "Kalitlar va shaxsga doir maʼlumotlar butun tarixdan olib tashlangan",
          },
          { title: "Limitlar", text: "API xarajatlari cheklangan" },
          { title: "Halollik", text: "Foydalanuvchi SI javob berayotganini biladi" },
        ],
      },
      p: [
        "Nima uchun: chek-list muddat oldidagi shoshilinchda unutish oson boʻlgan narsani ushlaydi. Undagi har bir band — kimningdir real avariyasi.",
      ],
      table: {
        head: ["Band", "Nima uchun"],
        rows: [
          [
            "Kalitlar va shaxsga doir maʼlumotlar butun Git tarixidan olib tashlangan",
            "Faylni oʻchirish uni tarixdan oʻchirmaydi",
          ],
          ["API xarajatlari limitlari oʻrnatilgan", "Xato yoki hujum byudjetni yoqib yubormaydi"],
          ["Litsenziya koʻrsatilgan", "Usiz boshqalar kodingizdan foydalanish huquqiga ega emas"],
          [
            "Foydalanuvchi javoblarni SI yaratishi haqida ogohlantirilgan",
            "SI toʻgʻrisidagi qonun 21-moddasining talabi va ortiqcha ishonchdan himoya",
          ],
          ["Domen va HTTPS", "Maʼlumotlar shifrlangan holda uzatiladi"],
          [
            "Xatolar monitoringi va zaxira nusxalar",
            "Nosozlik haqida foydalanuvchidan oldin bilib olasiz",
          ],
        ],
      },
      rule: "Agar kalit tarixga tushgan boʻlsa, u bekor qilinadi va yangisi chiqariladi. Uni fayldan oʻchirish yordam bermaydi.",
      example:
        "Keysda tahlil jadvali ustida izoh bor: «Tahlilni SI xatolar xaritasi boʻyicha tayyorlagan. Oʻquvchiga topshiriq yuborishdan oldin sabablarni tekshiring.» Provayderdagi xarajatlar limiti — oyiga 100 $.",
    },
    {
      h: "5-qadam. README va litsenziyalar jadvalini yozing",
      figure: {
        kind: "formula",
        title: "Yakuniy prototip READMEsi boʻlimlari",
        parts: [
          { label: "Maqsad", value: "Nima va kim uchun" },
          { label: "Oʻrnatish va ishga tushirish", value: "Qadamma-qadam" },
          { label: "Misollar", value: "Nimani kiritish kerak" },
          { label: "Cheklovlar", value: "Nimani qila olmaydi" },
          { label: "Mualliflar va SI", value: "Kim va qanday" },
        ],
      },
      p: [
        "Nima uchun: litsenziyalarsiz prototipni nashr qilishga haqqingiz bor-yoʻqligini bilmaysiz. READMEsiz uni sizdan boshqa hech kim ishga tushira olmaydi.",
        "README: maqsad, oʻrnatish, ishga tushirish, misollar, cheklovlar, mualliflar, SIdan foydalanish. Litsenziyalar jadvali barcha uchinchi tomon komponentlarini sanab oʻtadi: kutubxonalar, modellar, maʼlumotlar va ulardan foydalanish shartlari.",
      ],
      table: {
        head: ["Komponent", "Litsenziya yoki shartlar", "Nimani talab qiladi"],
        rows: [
          ["React (kutubxona)", "MIT", "Mualliflik huquqi haqidagi eslatmani saqlash"],
          [
            "API orqali model",
            "Provayder shartlari",
            "Maʼlumotlar oʻqitish uchun ishlatilishini tekshirish",
          ],
          [
            "Yechimlar toʻplami",
            "Oʻzimizniki, sintetik",
            "Maʼlumotlar oʻylab topilganini koʻrsatish",
          ],
        ],
      },
    },
    {
      h: "5-qadam. Yakuniy paketni yigʻing",
      figure: {
        kind: "route",
        title: "Yakuniy paket: 25 ball",
        items: [
          { title: "Prototip va repozitoriy", result: "Havola orqali ochiladi", tag: "11-dars" },
          {
            title: "README, PASSPORT.md, AGENTS.md",
            result: "Loyiha qanday tuzilgan",
            tag: "7–9-darslar",
          },
          { title: "Delegatsiya jurnali", result: "Sizning hissangiz", tag: "8-dars" },
          { title: "Verifikatsiya hisoboti", result: "Sifat isboti", tag: "10-dars" },
          {
            title: "Litsenziyalar va video-demo",
            result: "Huquq va zaxira namoyish",
            tag: "11-dars",
          },
        ],
      },
      p: [
        "Nima uchun: yakuniy paket M2 modulida qilgan hamma ishingizni birlashtiradi. Tekshiruvchi oʻzi ocha olgan narsanigina baholaydi.",
        "Bu bosqich natijasi — nashr qilingan prototip va unga oid materiallar paketi. Tekshiruvchi hamma narsani havolalar orqali sizning yordamingizsiz ocha olishi kerak.",
      ],
      table: {
        head: ["Nima kiradi", "Qayerdan"],
        rows: [
          ["Havoladagi prototip va repozitoriy", "7- va 9-darslar"],
          ["README, PASSPORT.md, AGENTS.md", "7–9-darslar"],
          ["Delegatsiya jurnali", "8-dars"],
          ["Verifikatsiya hisoboti", "10-dars"],
          ["Litsenziyalar jadvali va video-demo", "Shu dars"],
        ],
      },
    },
  ],
  terms: [
    ["Staging", "Prodakshndan oldingi test muhiti"],
    ["Prodakshn", "Foydalanuvchilar koʻradigan versiya"],
    ["HTTPS", "Brauzer va sayt oʻrtasidagi himoyalangan ulanish"],
    ["Litsenziyalar jadvali", "Komponentlar va ulardan foydalanish shartlari"],
    ["Xarajatlar limiti", "Provayder panelida API xarajatlarining yuqori chegarasi"],
    ["Monitoring", "Xatolar va yangilanishlarni kuzatish, zaxira nusxalar"],
    [
      "Maʼlumotlarni mahalliylashtirish",
      "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlarini Qozogʻistonda joylashgan bazada saqlash",
    ],
    [
      "Transchegaraviy uzatish",
      "Shaxsga doir maʼlumotlarni mamlakatdan tashqariga uzatish, jumladan xorijiy modelga soʻrovda",
    ],
    ["OWASP Top 10", "Veb-ilovalarning eng keng tarqalgan zaifliklari roʻyxati"],
    ["CI/CD", "Har bir oʻzgarishni avtomatik tekshirish va chiqarish"],
    ["Wrangler", "Cloudflare buyruq qatori: kirish, D1 bazasi, sirlar va deploy"],
    ["Cloudflare D1", "Cloudflare bulutidagi, Workerga bogʻlangan SQLite bazasi"],
    ["Supabase", "Kirish, fayllar ombori va jadvallar paneli bor bulutli PostgreSQL"],
    [
      "RLS",
      "Row Level Security: har bir foydalanuvchi qaysi qatorlarni koʻrishini belgilaydigan bazadagi qoidalar",
    ],
    ["Caddy", "HTTPS sertifikatini oʻzi oladigan va yangilaydigan veb-server"],
    ["Health check", "Servis ishlayotganini bildiradigan manzil"],
    ["Orqaga qaytarish", "Oldingi ishchi versiyaga tez qaytish"],
  ],
  templates: [
    {
      name: "SI haqida ogohlantirish",
      body: "Javoblarni sunʼiy intellekt yaratadi va ularda xatolar boʻlishi mumkin. Natijadan foydalanishdan oldin uni tekshiring. Shaxsga doir yoki maxfiy maʼlumotlarni kiritmang.",
    },
    {
      name: "Litsenziyalar jadvali",
      body: "Komponent | Versiya | Litsenziya yoki shartlar | Nimani talab qiladi | Havola",
    },
    {
      name: "Prompt: nashrdan oldingi tekshiruv",
      body: "Loyihani nashrdan oldin tekshir: butun Git tarixidagi kalitlar, parollar va shaxsga doir maʼlumotlar; API kaliti qayerda ishlatiladi va u brauzerda koʻrinadimi; kiritish hajmiga limitlar; litsenziya va SI haqida ogohlantirish bormi. Nimani qayerda topganingni koʻrsat. Mening tasdiqimsiz hech narsani oʻzgartirma.",
    },
    {
      name: "Hosting va xavfsizlik pasporti",
      body: "Maʼlumotlar qayerda saqlanadi: [mamlakat, provayder, maʼlumotlar markazi]\nShaxsga doir maʼlumotlar bormi: [qanday]\nModelga soʻrovdan oldin anonimlashtirish: [qanday]\nZaxira nusxalar: [qayerda, qanchalik tez-tez, oxirgi tiklash tekshiruvi sanasi]\nSirlar: [faqat muhit oʻzgaruvchilarida — ha/yoʻq]\nBazaga kirish: [minimal huquqli alohida foydalanuvchi — ha/yoʻq]\nHTTPS: [ha/yoʻq]\nMonitoring va ogohlantirishlar: [nima kuzatiladi]\nSizib chiqqanda: [bir ish kuni ichida vakolatli organga kim xabar beradi]",
    },
    {
      name: "Prompt: xavfsizlik auditi",
      body: "Loyihani OWASP Top 10 boʻyicha tekshir: kirish huquqlari qayerda tekshiriladi, SQL-inyeksiyalar yoki satrlardan yigʻilgan soʻrovlar bormi, parollar qanday saqlanadi, sirlar qayerda, qaysi bogʻliqliklar zaif. Alohida koʻrsat: shaxsga doir maʼlumotlar qayerga ketadi va ular tashqi servislarga yuboriladimi. Fayllar va qatorlarni keltir, mening tasdiqimsiz hech narsani oʻzgartirma.",
    },
    {
      name: "Codex uchun prompt: Cloudflareda demo",
      body: 'Loyihani D1 bazasi bilan Cloudflare Workersda nashr qilishga tayyorla. Demo maʼlumotlari faqat sintetik.\n- wrangler.jsonc qoʻsh: loyiha nomi, compatibility_flags nodejs_compat, D1 bazasi bogʻlanishi: binding "DB", database_name [baza nomi], database_id [wrangler d1 create bergan ID].\n- Baza sxemasini wrangler d1 migrations uchun raqamlangan SQL fayllar sifatida migrations papkasiga koʻchir.\n- Yigʻishni server bazani env.DB dan, kalitlarni env dan oʻqiydigan qilib sozla, kodda qiymatlar boʻlmasin.\n- SI modeli kalitini faqat serverda ishlat, u sahifa kodida boʻlmasligi kerak.\n- READMEga «Deploy» boʻlimini qoʻsh: wrangler login, d1 create, d1 migrations apply --remote, secret put, deploy buyruqlari — tartib bilan.\nAkkauntimga kiradigan yoki loyihani nashr qiladigan buyruqlarni ishga tushirma: ularni menga koʻrsat, oʻzim bajaraman.',
    },
    {
      name: "Codex uchun prompt: Supabaseda demo",
      body: "Loyihani Supabasega ula. Demo maʼlumotlari faqat sintetik.\n- Jadvallarni supabase/migrations papkasidagi SQL migratsiyalar bilan tavsifla.\n- Har bir jadval uchun Row Level Securityni yoq va qoidalar yoz: foydalanuvchi faqat oʻz qatorlarini oʻqiydi va oʻzgartiradi, oʻqituvchi — oʻz guruhlari qatorlarini.\n- Sahifa kodida muhit oʻzgaruvchilaridan faqat Project URL va ochiq kalitni ishlat. Maxfiy kalit — faqat server funksiyalarida.\n- Kirish: Supabase Auth orqali email va Google.\n- READMEga qoʻsh: migratsiyalarni qanday qoʻllash (supabase link, db push), interfeys hostingida qaysi oʻzgaruvchilarni kiritish, RLSni ikki akkaunt bilan qanday tekshirish.\nHech narsani nashr qilma va kalitlarni oʻzing kiritma: buyruqlarni va men ularni kiritadigan joylarni koʻrsat.",
    },
    {
      name: "Codex uchun prompt: Qozogʻistondagi server",
      body: "Loyihani Qozogʻistondagi Ubuntu 24.04 serverida ishga tushirishga tayyorla. Unda Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari boʻladi.\n- Ilova uchun Dockerfile va docker-compose.yml: ilova, maʼlumotlar volumeʼi bilan PostgreSQL, HTTPS uchun Caddy.\n- [sizning-domeningiz.kz] domeni uchun avtomatik sertifikatli Caddyfile.\n- Barcha parol va kalitlar .env da; qiymatlarsiz .env.example qoʻsh, .env ni .gitignore ga kirit.\n- PostgreSQLni tashqariga ochma: faqat compose ichki tarmogʻi.\n- Zaxira nusxa skripti: nomida sana bor kundalik pg_dump, 30 kundan eski nusxalarni oʻchirish.\n- README: Docker oʻrnatish, birinchi ishga tushirish, yangilash (git pull, docker compose up -d --build), zaxira nusxadan tiklash.\nServerga ulanma va parollarni soʻrama: faqat repozitoriydagi fayllar va men oʻzim bajaradigan buyruqlar.",
    },
    {
      name: "Prompt: maʼlumotlar Qozogʻistonda qoladi",
      body: "Loyihani shaxsga doir maʼlumotlar faqat Qozogʻistonda saqlanadigan qilib ikki qismga ajrat. Ilova mantiqini oʻzgartirma.\n- Interfeys Vercelda qoladi va shaxsga doir maʼlumotlarni saqlamaydi.\n- Server (API) va PostgreSQLni Qozogʻistondagi Ubuntu serverida Docker va docker-compose orqali joylashtir.\n- Interfeys APIga HTTPS orqali murojaat qiladi; API manzilini API_URL muhit oʻzgaruvchisidan ol.\n- CORSda faqat interfeys domenidan kelgan soʻrovlarga ruxsat ber.\n- Barcha sirlarni (baza paroli, model API kaliti) serverdagi .env da saqla; .env ni .gitignore ga kirit.\n- Tashqi modelga faqat topshiriq matnini, oʻquvchilar ismlari va identifikatorlarisiz yubor va har bir bunday soʻrovni shaxsga doir maʼlumotlarsiz jurnalga yoz.\nREADME yoz: serverni qanday sozlash, HTTPSni ulash va interfeys bilan bogʻlash. Sxema chiz: har bir turdagi maʼlumot qayerda saqlanadi va qayerga yuboriladi.",
    },
  ],
  practice: {
    title: "Reliz",
    minutes: 70,
    steps: [
      "1-qadam. Hosting va xavfsizlik pasportini toʻldiring: maʼlumotlar qayerda saqlanadi, HTTPS, sirlar, zaxira nusxalar. (10 daq)",
      "2-qadam. Git tarixini sirlar boʻyicha tekshiring («key», «token», «password» soʻzlarini qidiring) va xavfsizlik auditi promptini ishga tushiring. Natijani oʻzingiz koʻrib chiqing. (15 daq)",
      "3-qadam. Model provayderi panelida xarajatlar limitini oʻrnating. (5 daq)",
      "4-qadam. Nashrdan oldingi chek-listdan oʻting va interfeysga SI haqida ogohlantirish qoʻshing. (10 daq)",
      "5-qadam. READMEni yangilang va litsenziyalar jadvalini tuzing. (20 daq)",
      "5-qadam. 2 daqiqalik video-demo yozib oling: bu sizning zaxira namoyishingiz. (10 daq)",
    ],
    deliverable: "Prototipga havola + README + litsenziyalar jadvali + video-demo.",
  },
  homework: [
    "5-qadam. Kursdan tashqaridagi odamdan havolani ochib, ssenariydan sizning yordamingizsiz oʻtishni soʻrang. U qoqilgan joylarni tuzating.",
    "1-qadam. Agar prototip Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari bilan ishlasa, qozogʻistonlik provayderni tanlang va odamlar uchun ishga tushirishdan oldin bazani u yerga koʻchiring.",
    "3-qadam. Demoni A (Cloudflare) yoki B (Supabase) yoʻli bilan nashr qiling: Codexga dars shablonlaridagi promptni bering, kirish buyruqlari, kalitlar va deployni esa oʻzingiz bajaring. Havolani topshiring va hosting pasportida maʼlumotlar qayerda saqlanishini yozib qoʻying.",
  ],
  checklist: [
    "Prototip inkognito rejimida ochiq havola orqali ochiladi.",
    "Kalit repozitoriyda, Git tarixida va sahifa kodida yoʻq.",
    "Xarajatlar limiti oʻrnatilgan, tasdiq bor.",
    "SI haqida ogohlantirish ish boshlanishidan oldin koʻrinadi.",
    "READMEda cheklovlar va SIdan foydalanish boʻlimi bor.",
    "Litsenziyalar jadvalida kutubxonalar, modellar va maʼlumotlar bor.",
    "Video-demo yozib olingan va ochiladi.",
    "Yakuniy paket yigʻilgan, barcha havolalar sizning yordamingizsiz ochiladi.",
    "Maʼlumotlar qayerda saqlanishi maʼlum: Qozogʻiston fuqarolarining shaxsga doir maʼlumotlari Qozogʻistonda joylashgan bazada.",
    "OWASP Top 10 boʻyicha audit oʻtkazilgan, jiddiy muammolar qolmagan.",
    "READMEdagi sxema boʻyicha javob bera olasiz: oʻquvchilar ismlari qayerda, interfeys platformasiga nima ketadi va modelga nima ketadi.",
    "Nashr yoʻli ongli ravishda tanlangan: sintetik maʼlumotlardagi demo uchun A yoki B, real foydalanuvchilar paydo boʻlganda C.",
  ],
  mistakes: [
    "Kalitni fayldan oʻchirib, muammoni hal boʻldi deb hisoblash. U tarixda qolgan.",
    "Modelni toʻgʻridan-toʻgʻri sahifa kodidan chaqirish: kalitni har qanday tashrifchi koʻradi.",
    "Xarajatlar limitisiz nashr qilish.",
    "Yangi versiyani relizdan oldin tekshirmaslik.",
    "Himoyadan oldin yozuvsiz, faqat jonli demoga tayanish.",
    "Qozogʻiston fuqarolarining shaxsga doir maʼlumotlarini xorijiy bulutda saqlash.",
    "Shaxsga doir maʼlumotlarni anonimlashtirmasdan xorijiy modelga yuborish.",
  ],
  quiz: [
    {
      q: "Kalit bir oy oldin kommitda boʻlgan, hozir esa oʻchirilgan. Bu xavfsizmi?",
      options: [
        "Ha",
        "Ha, agar repozitoriy yopiq boʻlsa",
        "Yoʻq: u tarixda qolgan; kalitni bekor qilib, yangisini chiqarish kerak",
      ],
      correct: 2,
      why: "Git tarixi hamma narsani saqlaydi, shuning uchun sizib chiqqan kalit bekor qilinadi.",
    },
    {
      q: "Kalitli modelga soʻrov qayerda bajarilishi kerak?",
      options: ["Brauzerdagi sahifa kodida", "Server qismida", "README faylida"],
      correct: 1,
      why: "Brauzerdagi kod tashrifchiga koʻrinadi, serverda esa kalit yashirin.",
    },
    {
      q: "Xarajatlar limiti nima uchun kerak?",
      options: [
        "Xato yoki hujum byudjetni yoqib yubormasligi uchun",
        "Model tezroq ishlashi uchun",
        "Javoblar aniqroq boʻlishi uchun",
      ],
      correct: 0,
      why: "Toʻxtamaydigan sikl yoki katta soʻrovlar oqimi pulni tez sarflaydi.",
    },
    {
      q: "Yangi versiyani birinchi navbatda qayerda tekshirish kerak?",
      options: ["Darhol prodakshnda", "Test muhitida (staging)", "Diffni oʻqishning oʻzi yetarli"],
      correct: 1,
      why: "Shunda xatoni foydalanuvchilar emas, siz koʻrasiz.",
    },
    {
      q: "Prototip foydalanuvchisiga ish boshlashdan oldin nima koʻrsatilishi kerak?",
      options: [
        "Javoblarni SI yaratishi va ularni tekshirish kerakligi haqida ogohlantirish",
        "Provayder nomi va soʻrov narxi",
        "Hech narsa: bu ichki tafsilot",
      ],
      correct: 0,
      why: "Buni SI toʻgʻrisidagi qonunning 21-moddasi talab qiladi, u ortiqcha ishonch xavfini ham kamaytiradi.",
    },
    {
      q: "Litsenziyalar jadvalida nima boʻlishi kerak?",
      options: [
        "Faqat sizning kodingiz",
        "Faqat pullik servislar",
        "Kutubxonalar, modellar va maʼlumotlar foydalanish shartlari bilan",
      ],
      correct: 2,
      why: "Loyiha foydalanadigan barcha uchinchi tomon komponentlari, jumladan bepullari ham muhim.",
    },
    {
      q: "Servis oʻquvchilarning F.I.Sh. va IIN larini yigʻadi. Qozogʻiston qonuniga koʻra baza qayerda saqlanishi kerak?",
      options: [
        "HTTPS bor har qanday bulutda",
        "Qozogʻiston Respublikasi hududida",
        "Faqat dasturchining kompyuterida",
      ],
      correct: 1,
      why: "Qozogʻiston Respublikasining «Shaxsga doir maʼlumotlar va ularni himoya qilish toʻgʻrisida»gi Qonuni 12-moddasining 2-bandi shaxsga doir maʼlumotlar bazasini Qozogʻistonda saqlashni talab qiladi.",
    },
    {
      q: "Siz mijozning F.I.Sh. yozilgan matnni API orqali xorijiy modelga yuborasiz. Bu nima?",
      options: [
        "Qonun tegishli boʻlmagan oddiy soʻrov",
        "Shaxsga doir maʼlumotlarni chet elga uzatish: soʻrovdan oldin anonimlashtiring",
        "Faqat tokenlar narxi masalasi",
      ],
      correct: 1,
      why: "Soʻrov maʼlumotlarni mamlakatdan tashqariga olib chiqadi. Modelni chaqirishdan oldin anonimlashtirish bu xavfni yoʻqotadi.",
    },
    {
      q: "SQL-inyeksiyadan qanday himoyalanish mumkin?",
      options: [
        "Parametrlangan soʻrovlar bilan",
        "Kiritish maydonini yashirish",
        "Satr uzunligini cheklash",
      ],
      correct: 0,
      why: "Parametrlar soʻrov matnidan alohida uzatiladi va uni oʻzgartira olmaydi.",
    },
  ],
};
