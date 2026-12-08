import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m1-l1",
  num: 1,
  title: "Kasbiy muammo va CustDev",
  hours: 2,
  goal: "Mutaxassisning real, takrorlanadigan muammosini topish va uni intervyular bilan tasdiqlash.",
  outcome:
    "3 ta muammo skriningi jadvali, 3 ta intervyu ssenariysi va konspektlari, 5 ta «nima uchun» zanjiri, JTBD ifodasi va yozib qoʻyilgan qaror: davom etish, ifodani oʻzgartirish yoki voz kechish.",
  theory: [
    {
      h: "Bu dars nima uchun: loyihalar nega bekorga ketadi",
      figure: {
        kind: "bars",
        title: "Loyihalar nima uchun yopiladi",
        caption:
          "Manbalar: BLS (AQSh) va CB Insights. Bitta kompaniya bir nechta sabab koʻrsatishi mumkin edi.",
        groups: [
          {
            label: "Qancha tashkilot yopiladi",
            bars: [
              { label: "Birinchi yilda", value: 20 },
              { label: "5 yilda", value: 50, accent: true },
              { label: "10 yildan keyin ishlayotganlar", value: 35 },
            ],
          },
          {
            label: "Koʻrsatilgan yopilish sabablari",
            bars: [
              { label: "Pul tugadi (odatda yakuniy bosqich)", value: 70 },
              { label: "Mahsulot bozorga yaxshi mos kelmadi", value: 43, accent: true },
              { label: "Bozorda talab yoʻq", value: 42, accent: true },
              { label: "Bozorga chiqish vaqti omadsiz", value: 29 },
              { label: "Foydasiz unit-iqtisodiyot", value: 19 },
            ],
          },
        ],
      },
      p: [
        "Yangi loyihalarning aksariyati yopiladi va koʻpincha gap yomon kodda emas. Jamoa oylab mahsulot quradi, bozorga chiqadi va odamlarga u foydalanish yoki pul toʻlash darajasida kerak emasligini aniqlaydi. Buni no market need — bozor ehtiyojining yoʻqligi deb atashadi.",
        "CB Insights tadqiqotlarida bitta kompaniya bir nechta sabab koʻrsatishi mumkin edi, shuning uchun foizlar yigʻindisi 100% dan oshadi.",
      ],
      table: {
        head: ["Koʻrsatkich", "Raqam", "Manba va nimani bilish muhim"],
        rows: [
          [
            "Birinchi yilda yopiladi",
            "Taxminan 20%",
            "BLS, AQSh: xodimlari bor barcha yangi tashkilotlar, faqat startaplar emas",
          ],
          ["5 yilda yopiladi", "Taxminan 50%", "BLS, AQSh: xuddi shu maʼlumotlar"],
          [
            "10 yildan keyin ishlaydi",
            "Taxminan 35%",
            "BLS: 2013-yilda ochilgan tashkilotlarning 34,7% i 2023-yilda ishlayotgan edi",
          ],
          [
            "Sabab: bozorda talab yoʻq",
            "42%",
            "CB Insights, yopilgan startaplarning 101 ta tahlili; bu tanlanmada 1-raqamli sabab",
          ],
          [
            "Sabab: mahsulot bozorga yaxshi mos kelmadi",
            "43%",
            "CB Insights, 2026: venchur pulga ega 431 ta yopilgan kompaniya; eng koʻp tilga olingan asosiy sabab",
          ],
          [
            "Sabab: pul tugadi",
            "70%",
            "Xuddi shu tanlanma: odatda bu asosiy sabab emas, yakuniy bosqich",
          ],
          ["Sabab: bozorga chiqish vaqti omadsiz", "29%", "Xuddi shu tanlanma"],
          ["Sabab: foydasiz unit-iqtisodiyot", "19%", "Xuddi shu tanlanma"],
        ],
      },
      rule: "Koʻpincha «startaplarning 90% i halok boʻladi» deb iqtibos keltirishadi, ammo bu raqamning bitta ishonchli manbasi yoʻq. Oʻz hujjatlaringizda doim manba, mamlakat va tanlanmani koʻrsating.",
      example:
        "Quibi — telefon uchun qisqa videolar servisi. U 1,75 mlrd dollar jalb qildi, 2020-yil aprelida ishga tushdi va oʻsha yilning oktyabrida yopilishini eʼlon qildi. Birinchi oyda 2,6 mln oʻrnatish boʻldi, iyulga kelib esa pul toʻlaydigan obunachilar taxminan 72 ming edi (Sensor Tower bahosi). Sabablar bir nechta edi, ammo odamlar pul toʻlashni xohlamagan mahsulotni pul qutqara olmadi.",
    },
    {
      h: "CustDev nima",
      figure: {
        kind: "stages",
        title: "Stiv Blank boʻyicha CustDevning 4 bosqichi",
        here: "Siz shu yerdasiz",
        current: 0,
        items: [
          { title: "Mijozni izlash", text: "Odamlarda muammo bormi?" },
          { title: "Mijozni tekshirish", text: "Foydalanishadimi yoki pul toʻlashadimi?" },
          { title: "Jalb qilish", text: "Keng bozorga qanday chiqish mumkin?" },
          { title: "Kompaniya", text: "Tashkilotga qanday oʻsib chiqish mumkin?" },
        ],
      },
      p: [
        "CustDev (customer development, mijozlarni rivojlantirish) — ishlab chiqishga vaqt va pul sarflashdan oldin muammo va talabni real odamlarda tekshirish. Bu yondashuvni tadbirkor Stiv Blank The Four Steps to the Epiphany (2005) kitobida tasvirlagan. Uning asosiy maslahati — ofisdan chiqib, odamlar bilan gaplashish.",
        "Blank toʻrt bosqichni ajratgan. Bu darsda siz birinchisida ishlaysiz.",
      ],
      list: [
        "Mijozni izlash (customer discovery): odamlarda bu muammo bormi?",
        "Mijozni tekshirish (customer validation): ular yechimdan foydalanishga yoki uning uchun pul toʻlashga tayyormi?",
        "Mijozlarni jalb qilish (customer creation): keng bozorga qanday chiqish mumkin?",
        "Kompaniya qurish (company building): loyihadan tashkilotga qanday oʻsib chiqish mumkin?",
      ],
      table: {
        head: ["Savol", "Odatiy yoʻl", "CustDev"],
        rows: [
          ["Nimadan boshlaymiz", "Gʻoya va funksiyalardan", "Odamlar va ularning muammosidan"],
          [
            "Haqiqatni qachon bilamiz",
            "Ishga tushirgandan keyin, pul sarflanganda",
            "Ishlab chiqishdan oldin, oʻzgartirish arzon paytda",
          ],
          [
            "Nimani tasdiq deb hisoblaymiz",
            "Maqtov va bashoratlarni",
            "Yaqindagi holatlar, raqamlar va muammoni hal qilishga urinishlarni",
          ],
          ["Xato nimaga tushadi", "Oylab mehnatga", "Bir nechta suhbatga"],
        ],
      },
      rule: "CustDev mahsulot muvaffaqiyat qozonishini isbotlamaydi. U nima hech kimga kerak emasligini arzon koʻrsatadi.",
    },
    {
      h: "Nimadan boshlash kerak: bu darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Raqamli 3 ta muammo", result: "3 ta yozuv", tag: "Mashgʻulot" },
          { title: "Baholash va tanlash", result: "Yetakchi muammo", tag: "Mashgʻulot" },
          { title: "Savollar va taklifnomalar", result: "Ssenariy", tag: "Mashgʻulot" },
          { title: "20 daqiqadan 3 ta intervyu", result: "3 ta konspekt", tag: "Uyda", home: true },
          { title: "Sabab va qaror", result: "5 ta «nima uchun», JTBD", tag: "Uyda", home: true },
        ],
      },
      p: [
        "Bu darsda siz hali hech narsa qurmaysiz. Siz odamlarda loyiha qilishga arziydigan haqiqiy muammo bor-yoʻqligini tekshirasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Qachon", "Nima chiqadi"],
        rows: [
          [
            "1",
            "3 ta muammo topasiz va ularni raqamlar bilan yozasiz",
            "Mashgʻulotda",
            "Formula boʻyicha 3 ta yozuv",
          ],
          [
            "2",
            "Ularni baholab, bittasini tanlaysiz",
            "Mashgʻulotda",
            "Skrining jadvali va yetakchi muammo",
          ],
          [
            "3",
            "Savollar tayyorlaysiz va odamlarni intervyuga chaqirasiz",
            "Mashgʻulotda",
            "Ssenariy va yuborilgan taklifnomalar",
          ],
          ["4", "20 daqiqadan 3 ta intervyu oʻtkazasiz", "Uyda", "3 ta konspekt"],
          [
            "5",
            "Sababni topasiz va keyin nima qilishni hal qilasiz",
            "Uyda",
            "5 ta «nima uchun» zanjiri, JTBD va qaror",
          ],
        ],
      },
      rule: "Agent haqida oʻylashdan oldin barcha qadamlarni bosib oʻting. Hozir vazifangiz — gʻoyani himoya qilish emas, muammo haqidagi haqiqatni bilish.",
    },
    {
      h: "1-qadam. Gʻoyani emas, muammoni yozing",
      figure: {
        kind: "formula",
        title: "Oʻqituvchi misolida muammo formulasi",
        parts: [
          { label: "Kim", value: "Matematika oʻqituvchisi" },
          { label: "Vaziyat", value: "Yechimlarni qoʻlda tahlil qiladi" },
          { label: "Nimani yoʻqotadi", value: "Vaqtni" },
          { label: "Qancha", value: "10 ta ishga 40 daqiqa" },
          { label: "Qanchalik tez-tez", value: "Haftasiga 12 ta toʻplam" },
        ],
      },
      p: [
        "Nima uchun: gʻoyani tekshirib boʻlmaydi, raqamli muammoni esa tekshirish mumkin. Raqamlarsiz siz yaxshiroq boʻlgan-boʻlmaganini bilmaysiz.",
        "Loyiha texnologiyadan emas, aniq bir insonning yoʻqotishidan boshlanadi. «Oʻqituvchilar uchun agent» — bu gʻoya: u kimga kerak, nimani tuzatadi va natijani qanday tekshirish noaniq. Muammo uni oʻlchash mumkin boʻladigan qilib yoziladi.",
      ],
      table: {
        head: ["Gʻoya", "Muammo"],
        rows: [
          [
            "Oʻqituvchilar uchun agent",
            "Matematika oʻqituvchisi oʻquvchilarning yozma yechimlarini qoʻlda tahlil qiladi: 10 ta ishdan iborat toʻplamga 40 daqiqa, haftasiga 12 ta toʻplam",
          ],
          [
            "Maktab uchun chat-bot",
            "Sinf rahbari ota-onalarning javoblarini uchta chatdan qoʻlda yigʻadi: haftasiga 3 soat, javoblarning bir qismi yoʻqoladi",
          ],
          [
            "HR uchun SI",
            "Rekruter vakansiyaga kelgan 100 ta arizani qoʻlda koʻrib chiqadi: har bir vakansiyaga 4 soat, kuchli nomzodlar oqimda yoʻqoladi",
          ],
        ],
      },
      rule: "Muammoni formula boʻyicha yozing: kim → qanday vaziyatda → nimani yoʻqotadi → qancha → qanchalik tez-tez.",
      example:
        "Matematika oʻqituvchisi (kim) oʻquvchilarning yozma yechimlarini qoʻlda tahlil qiladi (qanday vaziyatda) va vaqt yoʻqotadi (nimani yoʻqotadi): 10 ta ishdan iborat toʻplamga 40 daqiqa (qancha), haftasiga 12 ta toʻplam (qanchalik tez-tez).",
    },
    {
      h: "1-qadam. 3 ta muammoni qayerdan olish kerak",
      figure: {
        kind: "cards",
        title: "Muammolar yashiringan toʻrt joy",
        items: [
          {
            title: "Oʻz ishingiz",
            text: "Oʻtgan hafta nimani qoʻlda qildingiz",
            note: "Oʻz Excelingiz — yoʻqotish belgisi",
          },
          { title: "Mutaxassis", text: "Nima eng koʻp vaqt oldi", note: "Koʻrsatishni soʻrang" },
          {
            title: "Kuzatish",
            text: "Ishlayotgan inson yonida bir soat",
            note: "Odatiy yoʻqotishlar koʻrinadi",
          },
          {
            title: "Chatlar va vakansiyalar",
            text: "«Qoʻlda», «yana», eʼlonlardagi takrorlar",
            note: "Pul toʻlanadigan ish",
          },
        ],
      },
      p: [
        "Nima uchun: birinchi gʻoya koʻpincha faqat sizniki boʻlgani uchun eng yaxshisi boʻlib tuyuladi.",
        "Aynan 3 ta kerak: bitta variant bilan solishtirishga hech narsa yoʻq va siz birinchi gʻoyani himoya qilasiz.",
      ],
      table: {
        head: ["Manba", "Nima qilish kerak"],
        rows: [
          [
            "Oʻz ishingiz",
            "Oʻtgan haftani eslang: nimani qoʻlda qildingiz, fayllar orasida koʻchirdingiz, boshqalardan keyin qayta tekshirdingiz?",
          ],
          [
            "Tanish mutaxassis",
            "Soʻrang: «Oʻtgan hafta nima eng koʻp vaqt oldi? Bu qanday koʻrinishini koʻrsating»",
          ],
          [
            "Kuzatish",
            "Bir soat yonida oʻtiring. Odamlar yoʻqotishlarga koʻnikib qoladi va ular haqida gapirmay qoʻyadi",
          ],
          [
            "Sohaviy chatlar",
            "«Qoʻlda», «yana», «qanday qilasizlar», «shablon bormi?» soʻzlari boʻyicha qidiring",
          ],
          [
            "Vakansiyalar",
            "Oʻnlab eʼlonlarda takrorlanadigan vazifa — pul toʻlanadigan muntazam ish",
          ],
        ],
      },
      rule: "Aylanma yechimlarni qidiring: oʻz Exceli, makros, shu vazifaga qoʻyilgan stajyor. Inson allaqachon vaqt yoki pul bilan toʻlayapti, demak yoʻqotish haqiqiy.",
    },
    {
      h: "2-qadam. Har bir muammoni baholang",
      figure: {
        kind: "formula",
        title: "Skrining: 6 ta mezon, har biri 0–2 ball",
        caption: "12 dan 9 ball va «Maʼlumotlar» hamda «Xavfsizlik» boʻyicha nolsiz boʻlsa oʻtadi.",
        parts: [
          { label: "Takrorlanish", value: "0–2" },
          { label: "Narx", value: "0–2" },
          { label: "Tuzilma", value: "0–2" },
          { label: "Maʼlumotlar", value: "0–2, 0 emas" },
          { label: "Tekshiriluvchanlik", value: "0–2" },
          { label: "Xavfsizlik", value: "0–2, 0 emas" },
        ],
      },
      p: [
        "Nima uchun: hatto haqiqiy muammo ham oʻquv loyihasi uchun mos kelmasligi mumkin: u juda kam uchraydi, u boʻyicha maʼlumot yoʻq yoki xato xavfli. Skrining bunday variantlarni intervyuga vaqt sarflashingizdan oldin saralab tashlaydi.",
        "Har bir muammoga 6 ta mezon boʻyicha 0 dan 2 gacha ball qoʻying va qoʻshing. Shunday qilib siz gʻoyaga xayrixohlik boʻyicha emas, belgilar boʻyicha tanlaysiz.",
      ],
      table: {
        head: ["Mezon", "0", "1", "2"],
        rows: [
          [
            "Takrorlanish",
            "Oyiga bir martadan kam",
            "Oyiga 1–3 marta",
            "Har hafta va undan koʻproq",
          ],
          [
            "Narx",
            "Hisoblab boʻlmaydi",
            "Haftasiga 2 soatgacha yoki mayda xatolar",
            "Haftasiga 2 soatdan koʻp yoki pul yo sifatga tushadigan xatolar",
          ],
          [
            "Tuzilma",
            "Kirish va natija har safar har xil",
            "Kirish tushunarli, natija fikrga bogʻliq",
            "Kirish tushunarli, natijani tekshirish mumkin",
          ],
          [
            "Maʼlumotlar",
            "Misollar yoʻq, ularni taqlid qilib boʻlmaydi",
            "Faqat sintetik misollar yaratish mumkin",
            "Anonimlashtirilgan real misollarni olish mumkin",
          ],
          [
            "Tekshiriluvchanlik",
            "«Yaxshiroq boʻldi» nimani anglatishi noaniq",
            "Faqat bilvosita baho bor",
            "Toʻgʻridan-toʻgʻri metrika bor, uni hozirning oʻzida olish mumkin",
          ],
          [
            "Xavfsizlik",
            "Xato qaytarib boʻlmaydi: sogʻliq, huquqlar, katta pul",
            "Xato qimmat, lekin qarorni inson qabul qiladi",
            "Xato koʻzga tashlanadi va oson tuzatiladi",
          ],
        ],
      },
      rule: "Muammo 12 dan 9 ball toʻplasa va «Maʼlumotlar» hamda «Xavfsizlik» boʻyicha noli boʻlmasa oʻtadi. Ulardan istalgani boʻyicha nol — har qanday yigʻindida rad etish: misollarsiz loyihani tekshirib boʻlmaydi, oʻquv agenti esa xato qaytarib boʻlmaydigan joyda ishlamasligi kerak.",
    },
    {
      h: "2-qadam. Misol: oʻqituvchi muammoni qanday tanladi",
      figure: {
        kind: "scores",
        title: "Oʻqituvchining uchta muammosi skriningi",
        max: 12,
        mark: 9,
        markLabel: "Chegara: 12 dan 9, maʼlumotlar va xavfsizlik boʻyicha nolsiz",
        items: [
          { name: "Yozma yechimlarni tahlil qilish", score: 10, verdict: "Olamiz", pass: true },
          { name: "Chorak hisoboti", score: 7, verdict: "Kam: 9 dan kerak" },
          {
            name: "Yakuniy bahoni bashorat qilish",
            score: 3,
            verdict: "Rad: maʼlumotlar va xavfsizlik boʻyicha nol",
          },
        ],
      },
      p: [
        "Oʻqituvchi 3 ta muammoni yozib chiqdi va har birini baholadi. Yechimlarni tahlil qilishda maʼlumotlar va xavfsizlik uchun 1 balldan: haqiqiy ishlarda bolalarning maʼlumotlari bor, shuning uchun sintetik maʼlumotlardan foydalanamiz, xato esa qimmat, lekin qaror oʻqituvchida qoladi.",
      ],
      table: {
        head: [
          "Mezon",
          "Yozma yechimlarni tahlil qilish",
          "Chorak hisoboti",
          "Yakuniy bahoni bashorat qilish",
        ],
        rows: [
          ["Takrorlanish", "2", "0", "1"],
          ["Narx", "2", "1", "2"],
          ["Tuzilma", "2", "2", "0"],
          ["Maʼlumotlar", "1", "1", "0"],
          ["Tekshiriluvchanlik", "2", "1", "0"],
          ["Xavfsizlik", "1", "2", "0"],
          [
            "Jami",
            "10 — olamiz",
            "7 — kam, 9 dan kerak",
            "3 — rad: maʼlumotlar va xavfsizlik boʻyicha nol",
          ],
        ],
      },
      rule: "Agar hech kim 9 ball toʻplamagan boʻlsa, chegarani pasaytirmang, yangi nomzodlarni qidiring. Agar ikkitasi oʻtgan boʻlsa, yoʻqotish narxi yuqoriroq boʻlganini oling.",
    },
    {
      h: "3-qadam. Gʻoya haqida emas, oʻtmish haqida soʻrang",
      figure: {
        kind: "contrast",
        title: "Gʻoya haqidagi savol va oʻtmish haqidagi savol",
        bad: "Xushmuomala javoblar beradi",
        good: "Faktlar beradi",
        rows: [
          ["«SI-agentdan foydalanarmidingiz?»", "«Oxirgi marta ishlarni qanday tahlil qildingiz?»"],
          ["«Bu odatda uzoq davom etadimi?»", "«Oxirgi tahlil qancha vaqt oldi?»"],
          ["«Qancha toʻlagan boʻlardingiz?»", "«Nimani sinab koʻrdingiz va u qanchaga tushdi?»"],
        ],
      },
      p: [
        "Nima uchun: odamlar kelajakdagi xatti-harakatini yomon bashorat qiladi, lekin oʻtgan hafta nima qilganini yaxshi eslaydi. Shuning uchun oʻtmish fakt beradi, vaʼdalar esa yoʻq.",
        "Intervyuning asosiy xavfi — xushmuomalalik. Gʻoyangizni aytib bersangiz, sizni maqtashadi va bu hech narsani anglatmaydi. The Mom Test (Rob Fitspatrik) kitobi savollarni shunday berishni oʻrgatadiki, hatto sizni ham, gʻoyangizni ham yaxshi koʻradigan onangiz ham haqiqatni aytsin.",
      ],
      list: [
        "Oʻz gʻoyangiz haqida emas, suhbatdoshning hayoti haqida gapiring.",
        "Fikrlar va kelajak haqida emas, oʻtmishdagi aniq holatlar haqida soʻrang.",
        "Gapirishdan koʻra koʻproq tinglang.",
      ],
      table: {
        head: ["Yomon", "Nimasi notoʻgʻri", "Yaxshi"],
        rows: [
          [
            "«Yechimlarni tahlil qilish uchun SI-agentdan foydalanarmidingiz?»",
            "Gʻoyani sotadi, javob xushmuomala boʻladi",
            "«Oxirgi marta ishlarni qanday tahlil qilganingizni aytib bering»",
          ],
          [
            "«Ishlarni tahlil qilish odatda koʻp vaqt oladimi?»",
            "Javobga yoʻnaltiradi va «odatda» haqida soʻraydi",
            "«Oxirgi tahlil qancha vaqt oldi?»",
          ],
          [
            "«Buning uchun qancha toʻlagan boʻlardingiz?»",
            "Faraziy kelajak",
            "«Nimani sinab koʻrdingiz? U qanchaga tushdi?»",
          ],
          [
            "«Bu katta muammomi?»",
            "«Ha» deyish oson, fakt esa yoʻq",
            "«Oxirgi marta oʻquvchining xatosini oʻtkazib yuborganingizda nima boʻldi?»",
          ],
        ],
      },
      rule: "Har bir savolni tekshiring: u oʻtmish haqida, unda «-ardingiz» kabi shart mayli yoʻq va gʻoyangiz tilga olinmagan.",
    },
    {
      h: "3-qadam. 20 daqiqalik ssenariy tuzing",
      figure: {
        kind: "timeline",
        title: "Intervyuning 20 daqiqasi",
        unit: "daq",
        items: [
          { from: 0, to: 2, label: "Tanishuv" },
          { from: 2, to: 10, label: "Oxirgi holat" },
          { from: 10, to: 15, label: "Narx" },
          { from: 15, to: 18, label: "Hal qilishga urinishlar" },
          { from: 18, to: 20, label: "Yakunlash" },
        ],
      },
      p: [
        "Nima uchun: ssenariysiz suhbat gʻoyangizga ogʻib ketadi. Tartib muhim: avval aniq holat, keyin narx, keyin muammoni hal qilishga urinishlar.",
        "Faqat ularning rahbarlarini emas, bu ishni oʻzi bajaradiganlarni chaqiring. Kurs uchun 3 ta intervyu kerak. Muammoga ishonch hosil qilish uchun 5–7 tasi kerak: ketma-ket ikki suhbat yangi narsa bermaganda toʻxtang. Jadvaldan oʻzingizning 7 ta savolingizni tuzing.",
      ],
      table: {
        head: ["Daqiqalar", "Maqsad", "Nima deyish kerak"],
        rows: [
          [
            "0–2",
            "Tanishuv",
            "«[Rol] [vazifa]ni qanday bajarishini oʻrganyapman. Hech narsa sotmayman. Ism va kompaniya nomisiz iqtiboslarni yozib olsam boʻladimi?»",
          ],
          [
            "2–10",
            "Oxirgi holat",
            "«Buni oxirgi marta qilganingiz haqida aytib bering. Nimadan boshlandi? Qanday qadamlar boʻldi? Qayerda tiqilib qoldingiz?»",
          ],
          [
            "10–15",
            "Narx",
            "«Bu qancha vaqt oldi? Qanchalik tez-tez boʻladi? Xato qilinsa nima boʻladi? Bunda yana kim ishtirok etadi?»",
          ],
          [
            "15–18",
            "Hal qilishga urinishlar",
            "«Nimani sinab koʻrdingiz? Nega tashlab qoʻydingiz? Hozir buning uchun pul toʻlaysizmi?»",
          ],
          [
            "18–20",
            "Yakunlash",
            "«Nima haqida soʻramadim, lekin soʻrash kerak edi? Yana kim bilan gaplashsam boʻladi? Shaxsiy va tijorat maʼlumotlarisiz misolni koʻrsam boʻladimi?»",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Intervyu oʻtkazing va faktlarni yozib oling",
      figure: {
        kind: "contrast",
        title: "Intervyu konspektiga nima tushadi",
        bad: "Taxmin",
        good: "Fakt",
        rows: [
          ["«Oʻqituvchilarga bu noqulay»", "«Toʻplamga deyarli bir soat sarflayman» — soʻzidan"],
          ["Belgisiz raqam", "Taymer boʻyicha vaqt — oʻlchov"],
          ["Oʻz soʻzlaringiz bilan qayta hikoya", "Soʻzma-soʻz iqtibos, qoʻshtirnoqda"],
          ["Ismi yozilgan oʻquvchi ishi", "Anonimlashtirilgan misol"],
        ],
      },
      p: [
        "Nima uchun: xotira eshitganingizni tez orada eshitmoqchi boʻlganingiz bilan almashtiradi. Yozuv faktlarni taxminlardan ajratadi va keyingi darslarning hujjatlari unga tayanadi.",
        "«Intervyu konspekti» shablonini shu qoidalar boʻyicha toʻldiring. Agar suhbatdosh fikrlarga ketib qolsa, bahslashmang: jadvalda uni aniq holatga qanday qaytarish koʻrsatilgan.",
      ],
      list: [
        "Iqtiboslar — soʻzma-soʻz va qoʻshtirnoqda, xulosalar — alohida qatorda. Ularni aralashtirsangiz, bir haftadan keyin faktni oʻz taxminingizdan ajrata olmaysiz.",
        "Raqamlarni belgilang: «soʻzidan» yoki «oʻlchov». Odamlar oʻz vaqtini baholashda koʻpincha adashadi, shuning uchun 3-darsda bahoni oʻlchov bilan tekshirasiz.",
        "Konspektni suhbatdan darhol keyin, tafsilotlarni eslab turganingizda toʻldiring.",
        "Ismlar, rekvizitlar va shaxsiy maʼlumotli hujjatlarni olmang. Misol kerak boʻlsa — anonimlashtirilganini soʻrang.",
      ],
      table: {
        head: ["Suhbatdosh aytadi", "Siz javob berasiz"],
        rows: [
          ["«Ajoyib gʻoya!»", "«Rahmat. Buni oxirgi marta qanday hal qilgansiz?»"],
          [
            "«Odatda men…», «doim», «hech qachon»",
            "«Oxirgi holatni eslang. Bu qachon boʻlgan edi?»",
          ],
          [
            "«Albatta sotib olgan boʻlardim»",
            "«Buni hal qilish uchun nima qildingiz? Buning uchun pul toʻlaganmisiz?»",
          ],
          [
            "«Falon funksiya kerak»",
            "«U sizga nima uchun kerak? Hozir usiz qanday ish koʻryapsiz?»",
          ],
        ],
      },
    },
    {
      h: "5-qadam. Sababni toping: 5 ta «nima uchun»",
      figure: {
        kind: "chain",
        title: "Shikoyatdan sababgacha",
        start: "Alomat: tahlil 40 daqiqa davom etadi",
        end: "Sabab",
        items: [
          "Har bir yechim qadamma-qadam qoʻlda oʻqiladi",
          "Avtotekshiruv faqat notoʻgʻri javobni koʻradi",
          "Xatoning sababi muhim, kalit esa uni farqlamaydi",
          "Tipik xatolar xaritasi hech qayerda yozilmagan",
          "Unga hech kim javobgar emas",
        ],
      },
      p: [
        "Nima uchun: alomatni davolasangiz, agent notoʻgʻri narsani avtomatlashtiradi. Sabab aynan nimani oʻzgartirish kerakligini koʻrsatadi va baʼzan SI umuman kerak emasligi maʼlum boʻladi.",
        "Shikoyat — bu alomat. Taʼsir koʻrsatish mumkin boʻlgan sababga yetguncha «nima uchun?» deb soʻrang. Beshta — moʻljal: baʼzan uchtasi yetadi. Har bir javobni fakt bilan tasdiqlang. Sabablar bir nechta boʻlsa, alohida zanjirlar yuriting.",
      ],
      table: {
        head: ["Savol", "Javob", "Qayerdan maʼlum"],
        rows: [
          [
            "Nima uchun tahlil 40 daqiqa davom etadi?",
            "Har bir yechim etalon yonida qadamma-qadam qoʻlda oʻqiladi",
            "1, 2, 3-intervyular",
          ],
          [
            "Nima uchun qoʻlda?",
            "Oʻquvchi oʻz usulida yechadi, avtotekshiruv esa faqat notoʻgʻri javobni belgilaydi va mulohaza qayerda buzilganini koʻrsatmaydi",
            "2-intervyu, misol koʻrsatishdi",
          ],
          [
            "Nima uchun notoʻgʻri javoblarni shunchaki belgilab boʻlmaydi?",
            "Faqat javob emas, xatoning sababi muhim; kalit boʻyicha tekshiruv ularni farqlamaydi",
            "1, 3-intervyular",
          ],
          [
            "Nima uchun faqat zaif ishlarni tahlil qilib boʻlmaydi?",
            "Tipik xatolar xaritasi hech qayerda yozilmagan, u tajribali metodistning boshida",
            "3-intervyu",
          ],
          ["Nima uchun xarita yozilmagan?", "Unga hech kim javobgar emas", "3-intervyu"],
        ],
      },
      rule: "«Xodim eʼtiborsiz» bilan tugaydigan zanjir tugallanmagan. Jarayon bunga nega yoʻl qoʻyishini soʻrang.",
      example:
        "Bu zanjirda ikkita ildiz sabab bor: tipik xatolar xaritasi yozilmagan va mulohazani qadamma-qadam tahlil qiladigan vosita yoʻq. Birinchisi SIsiz ham hal boʻladi. Bunday topilmalar — tadqiqotning odatiy va qimmatli qismi.",
    },
    {
      h: "5-qadam. Inson qanday ishni bajarmoqchi ekanini yozing (JTBD)",
      figure: {
        kind: "formula",
        title: "Keysdagi oʻqituvchining JTBD si",
        caption: "Bu iborada yechim yoʻq: na agent, na SI — faqat vaziyat, harakat va natija.",
        parts: [
          { label: "Qachonki", value: "Yozma yechimlarni olganimda" },
          {
            label: "Men xohlayman",
            value: "Mulohaza qayerda va nima uchun buzilganini darhol koʻrishni",
          },
          { label: "Toki", value: "Oʻsha kuniyoq keyingi qadamni berish uchun" },
        ],
      },
      p: [
        "Nima uchun: odamlarga vosita emas, natija kerak. Ish ifodasi sizni mahsulot funksiyalarida emas, insonning maqsadida ushlab turadi.",
        "JTBD (jobs to be done, «bajarilishi kerak boʻlgan ish») — inson aslida nimaga erishmoqchi ekanligi haqidagi bitta ibora. Unda sizning yechimingiz yoʻq. Ibora shablon boʻyicha tuziladi: «Qachonki [vaziyat], men [harakat]ni xohlayman, toki [natija]».",
      ],
      example:
        "Keysdagi JTBD — «Yozma yechimlarni olganimda, har bir oʻquvchida mulohaza qayerda va nima uchun buzilganini darhol koʻrishni xohlayman, toki oʻsha kuniyoq unga keyingi qadamni berib, tushunmovchilikni oʻtkazib yubormayin».",
    },
    {
      h: "5-qadam. Keyin nima qilishni hal qiling",
      figure: {
        kind: "outcomes",
        title: "Uchta mumkin boʻlgan qaror",
        items: [
          {
            title: "Davom etamiz",
            text: "3 tadan 2 tasi muammoni oʻzi, yaqindagi holat va raqamlar bilan tasvirlab berdi",
            tone: "go",
          },
          {
            title: "Ifodani oʻzgartiramiz",
            text: "Yoʻqotish haqiqiy, lekin boshqa qadam, rol yoki sabab ogʻriydi",
            tone: "change",
          },
          {
            title: "Voz kechamiz",
            text: "Na holat, na raqam: «noqulay, lekin chidasa boʻladi»",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: tadqiqot rejani oʻzgartira olsagina qimmatli. Oldindan tasvirlangan shartlar xulosani sevimli gʻoyaga moslashtirishga yoʻl qoʻymaydi.",
      ],
      table: {
        head: ["Qaror", "Nimani eshitdingiz"],
        rows: [
          [
            "Davom etamiz",
            "Kamida 3 tadan 2 tasi muammoni oʻzi tasvirlab berdi, yaqindagi holatni esladi, raqamlarni aytdi va hozir uni qanday aylanib oʻtishini hikoya qildi",
          ],
          [
            "Ifodani oʻzgartiramiz",
            "Yoʻqotish haqiqiy, lekin boshqacha: boshqa qadam, boshqa rol yoki boshqa sabab ogʻriydi",
          ],
          [
            "Voz kechamiz",
            "Yaqindagi holat yoʻq, raqamlar yoʻq, hech kim biror narsani oʻzgartirishga urinmagan: «ha, noqulay, lekin chidasa boʻladi»",
          ],
        ],
      },
      rule: "3 ta intervyu talabni isbotlamaydi. Ular muammo oʻylab topilmaganini tekshiradi. Voz kechish — yaxshi natija: siz kursni keraksiz mahsulotga sarflamaysiz.",
    },
    {
      h: "Yana nima kerak boʻlishi mumkin",
      p: [
        "1-darsda bu usullar majburiy emas. Agar intervyular aniq manzara bermasa, ularni qoʻllang.",
      ],
      table: {
        head: ["Usul", "Qachon", "Nima olasiz"],
        rows: [
          [
            "Kuzatish",
            "Jarayonni soʻz bilan tasvirlash qiyin",
            "Haqiqiy qadamlar va gapirilmaydigan yoʻqotishlar",
          ],
          [
            "As-is jarayon xaritasi",
            "2–3 ta intervyudan keyin",
            "Qadamlar, uzatishlar, kutishlar va xatolar: vaqt aynan qayerda yoʻqolishi koʻrinadi",
          ],
          [
            "Soʻrovnoma",
            "Faqat intervyudan keyin",
            "Koʻlam: bunga qancha odam duch keladi. Soʻrovnoma sabablarni ochib bermaydi",
          ],
        ],
      },
      rule: "SI-chat ssenariyingizdagi faraziy savollarni topishi mumkin, lekin tirik odamlarning oʻrnini bosmaydi: «sintetik respondent» javoblari intervyu hisoblanmaydi. Respondentlarning iqtiboslari va hujjatlarini chatga faqat anonimlashtirgandan keyin qoʻying.",
    },
  ],
  terms: [
    ["CustDev", "Ishlab chiqishdan oldin muammo va ehtiyojni real odamlarda tekshirish"],
    ["Kasbiy muammo", "Aniq bir mutaxassisda takrorlanadigan vaqt, pul yoki sifat yoʻqotishi"],
    [
      "The Mom Test",
      "Oʻz gʻoyangiz haqida emas, insonning oʻtmishdagi xatti-harakati haqida soʻrang",
    ],
    [
      "Aylanma yechim",
      "Tayyor vosita oʻrniga oʻz Exceli, makros yoki stajyor; haqiqiy yoʻqotish belgisi",
    ],
    [
      "Stop-mezon",
      "«Maʼlumotlar» yoki «Xavfsizlik» mezoni boʻyicha nol nomzodni har qanday ball yigʻindisida chiqarib tashlaydi",
    ],
    [
      "As-is jarayon xaritasi",
      "Ish hozir qanday bajariladi: qadamlar, uzatishlar, kutishlar, xatolar",
    ],
    [
      "5 ta «nima uchun»",
      "Taʼsir koʻrsatish mumkin boʻlgan sababgacha ketma-ket beriladigan «nima uchun?» savollari",
    ],
    ["JTBD", "Inson yechimni «yollaydigan» «ish»"],
    ["No market need", "Ehtiyojning yoʻqligi — startaplar yopilishining keng tarqalgan sababi"],
  ],
  templates: [
    { name: "JTBD", body: "Qachonki [vaziyat], men [harakat]ni xohlayman, toki [natija]" },
    {
      name: "Intervyuga taklifnoma",
      body: "Assalomu alaykum, [ism]! [Rol] [vazifa]ni qanday bajarishini oʻrganyapman. Hech narsa sotmayman: menga sizning tajribangiz kerak. Shu hafta 20 daqiqa vaqtingiz topiladimi? Savollar faqat hozir qanday ishlashingiz haqida. Ismlar va kompaniya nomini yozib olmayman.",
    },
    {
      name: "Intervyu konspekti",
      body: "Respondent: [rol, tajriba, ismsiz]\nSana: [sana]\nOxirgi holat: [qachon, nima boʻldi]\nQadamlar: [qanday qildi]\nVaqt: [raqam, soʻzidan]\nTakrorlanish: [haftasiga necha marta]\nXato narxi: [nima boʻladi]\nNimani sinab koʻrishgan: [vositalar, nega tashlab qoʻyishgan]\nIqtiboslar: [kamida 2 ta, soʻzma-soʻz]\nMening xulosam: [faktlardan alohida]",
    },
    {
      name: "Prompt: intervyu savollarini tekshirish",
      body: "Sen The Mom Testni biladigan tadqiqotchisan. Intervyu uchun savollarimni tekshir. Har biri uchun u oʻtmishdagi tajriba haqida soʻrayaptimi va unda yoʻnaltirish, faraz yoki yechimni tilga olish yoʻqligini koʻrsat. Yomon savollarni qayta yoz.\nSavollar: [roʻyxat]",
    },
  ],
  practice: {
    title: "Muammolar skriningi va intervyuga tayyorgarlik",
    minutes: 60,
    steps: [
      "1-qadam. Formula boʻyicha 3 ta muammoni yozing: kim → qanday vaziyatda → nimani yoʻqotadi → qancha → qanchalik tez-tez. Aniq raqam boʻlmasa, oʻz bahoingizni qoʻying va uni belgilang. (10 daq)",
      "2-qadam. Har bir muammoni 6 ta mezon boʻyicha baholang, yigʻindini hisoblang, stop-mezonni qoʻllang va 9 balldan yuqori yetakchini tanlang. (15 daq)",
      "3-qadam. 7 ta savoldan iborat ssenariy tuzing. Har birini tekshiring: u oʻtmish haqida, unda shart mayli yoʻq va gʻoyangiz tilga olinmagan. (15 daq)",
      "3-qadam. Sherigingiz bilan 8 daqiqalik sinov intervyusini oʻtkazing: u yomon savollarni va gʻoyangiz haqida gapirgan paytlaringizni belgilaydi. Ssenariyni tuzating. Sherik boʻlmasa — savollarni shablonlardagi prompt bilan tekshiring. (15 daq)",
      "3-qadam. Bu ishni oʻzi bajaradigan kamida 5 kishiga taklifnoma yuboring: hamma javob bermaydi, 3 ta uchrashuv esa kerak. (5 daq)",
    ],
    deliverable: "Skrining jadvali, intervyu ssenariysi va yuborilgan taklifnomalar.",
  },
  homework: [
    "4-qadam. 2-darsgacha 20 daqiqadan 3 ta intervyu oʻtkazing: muammo kartochkasi ularga tayanadi. Konspektni har bir suhbatdan darhol keyin toʻldiring.",
    "5-qadam. Eng koʻp uchraydigan shikoyat uchun 5 ta «nima uchun» zanjirini tuzing va har bir qadamni fakt bilan tasdiqlang.",
    "5-qadam. Foydalanuvchining ishini JTBD formatida yozing.",
    "5-qadam. Qaror qabul qiling: davom etamiz, ifodani oʻzgartiramiz yoki voz kechamiz. Uni iqtiboslar bilan asoslang.",
  ],
  checklist: [
    "3 ta muammoning har biri formula boʻyicha yozilgan va raqamga ega.",
    "Yetakchida 9 dan ortiq ball bor va «Maʼlumotlar» hamda «Xavfsizlik» mezonlari boʻyicha nol yoʻq.",
    "Ssenariy savollarida shart mayli va «agent» hamda «SI» soʻzlari yoʻq.",
    "Intervyular bu ishni oʻzi bajaradiganlar bilan oʻtkazilgan.",
    "Har bir konspektda oxirgi holat, vaqt, xato narxi va kamida 2 ta soʻzma-soʻz iqtibos bor.",
    "5 ta «nima uchun» zanjiri insonda emas, jarayondagi sabab bilan tugaydi.",
    "Qaror yozilgan va intervyulardagi faktlarga tayanadi.",
  ],
  mistakes: [
    "Texnologiyadan boshlash: «GPT da agent qilmoqchiman». Avval yoʻqotishni formula boʻyicha yozing.",
    "Suhbat boshida gʻoya haqida gapirish. Shundan keyin siz faktlarni emas, xushmuomalalikni eshitasiz.",
    "Maqtov va «sotib olgan boʻlardim»ni tasdiq deb hisoblash. Tasdiq — yaqindagi holat, raqamlar va muammoni hal qilishga urinishlar.",
    "Faqat doʻstlar yoki faqat rahbarlardan soʻrash. Bu ishni oʻzi bajaradiganlarni qidiring.",
    "Maʼlumot olib boʻlmaydigan muammoni olish. Uni na testlarda, na aprobatsiyada tekshirib boʻladi.",
  ],
  quiz: [
    {
      q: "Qaysi savol Mom Testga mos keladi?",
      options: [
        "Ishlarni qoʻlda tahlil qilishni katta muammo deb hisoblaysizmi?",
        "Ishlarni siz uchun tahlil qiladigan servisni sotib olarmidingiz?",
        "Oxirgi marta ishlarni qanday tahlil qildingiz va bu qancha vaqt oldi?",
      ],
      correct: 2,
      why: "Oʻtmishdagi aniq holat haqidagi savol fakt beradi. Qolgan variantlar fikrlar va vaʼdalarni yigʻadi.",
    },
    {
      q: "Suhbatdosh aytadi: «Ajoyib gʻoya, albatta foydalangan boʻlardim». Nima qilish kerak?",
      options: [
        "Bu vazifani hal qilish uchun nima qilganini va buning uchun pul toʻlaganmi, soʻrash",
        "Javobni talab tasdigʻi sifatida yozib qoʻyish",
        "Qiziqishni mustahkamlash uchun gʻoya haqida batafsilroq gapirish",
      ],
      correct: 0,
      why: "Maqtov va vaʼda — maʼlumot emas. Inson allaqachon nima qilganiga qayting.",
    },
    {
      q: "Muammo 12 dan 10 ball toʻpladi, lekin «Xavfsizlik» mezoni boʻyicha 0. Qanday yoʻl tutish kerak?",
      options: [
        "Uni olish: yigʻindi chegaradan yuqori",
        "Voz kechish: bu stop-mezon",
        "Olish va bahoni 1 ga tuzatish",
      ],
      correct: 1,
      why: "Xavfsizlik boʻyicha nol xato qaytarib boʻlmasligini bildiradi. Yuqori yigʻindi buni qoplamaydi.",
    },
    {
      q: "3 ta intervyudan keyin hamma bu «noqulay» ekaniga rozi, lekin hech kim yaqindagi holatni eslamadi va hech narsani oʻzgartirishga urinmagan. Qanday qaror?",
      options: [
        "Bu muammodan voz kechish yoki boshqa yoʻqotishni qidirish",
        "Davom etish: uchalasi ham rozi boʻldi",
        "Soʻrovnoma oʻtkazib, natijani raqam bilan tasdiqlash",
      ],
      correct: 0,
      why: "Holat, raqamlar va hal qilishga urinishlar yoʻq — demak, yoʻqotish unchalik muhim emas. Soʻrovnoma buni tuzatmaydi.",
    },
    {
      q: "5 ta «nima uchun» zanjiri «xodim eʼtiborsiz» javobi bilan tugadi. Keyin nima?",
      options: [
        "Buni ildiz sabab sifatida yozib qoʻyish",
        "Toʻxtash: beshta savol allaqachon berildi",
        "Jarayon nega bunday xatoga yoʻl qoʻyishini soʻrash",
      ],
      correct: 2,
      why: "Insondagi sabab kamdan-kam tuzatiladi. Jarayonda xatoning sodir boʻlishiga va sezilmay qolishiga nima imkon berishini qidiring.",
    },
    {
      q: "Soʻrovnoma qachon oʻrinli?",
      options: [
        "Intervyudan oldin, nima haqida soʻrashni tushunish uchun",
        "Intervyudan keyin, koʻlamni baholash uchun",
        "Intervyu oʻrniga, chunki javoblar koʻproq boʻladi",
      ],
      correct: 1,
      why: "Soʻrovnoma muammoga qancha odam duch kelishini koʻrsatadi, lekin sabablarni ochib bermaydi. Uning savollari intervyulardan paydo boʻladi.",
    },
  ],
};
