import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m3-l1",
  num: 13,
  title: "Aprobatsiya dizayni",
  hours: 2,
  goal: "Birinchi ishga tushirishdan oldin halol eksperimentni rejalashtirish.",
  outcome: "Aprobatsiya protokoli va xabardor qilingan rozilik shakli.",
  theory: [
    {
      h: "Bu dars nima uchun: nega yaxshi testlar hali foydani isbotlamaydi",
      figure: {
        kind: "stages",
        title: "Loyiha yoʻlida qayerdasiz",
        here: "Siz shu yerdasiz",
        current: 2,
        items: [
          { title: "Muammo pasporti", text: "M1: gipoteza va rad etish mezoni" },
          { title: "Testlar", text: "10-dars: tizim ishlaydi" },
          { title: "Aprobatsiya", text: "M3: odamlarga yordam beradimi" },
          { title: "Himoya va maqola", text: "M4: nima isbotlandi" },
        ],
      },
      p: [
        "10-darsda agent oltin toʻplamda xatolarni topishini tekshirdingiz. Lekin ish toʻplamga emas, odamlarga kerak. Tizim hamma narsani topishi mumkin, oʻqituvchilar esa unga ishonmay, har bir yechimni qaytadan tekshirib chiqishi mumkin. Unda testlar yashil boʻlsa ham, foyda yoʻq.",
        "Aprobatsiya bu savolga 10–20 ta tirik ishtirokchida javob beradi. Dars uni birinchi ishga tushirishdan oldin qanday rejalashtirish haqida — natijaga ishonish mumkin boʻlishi uchun, hatto u siz kutgandek boʻlmasa ham.",
      ],
      table: {
        head: ["Nimani solishtiramiz", "Testlash", "Aprobatsiya"],
        rows: [
          ["Savol", "Tizim ishlaydimi?", "U odamlarga foyda keltiradimi?"],
          ["Kim qatnashadi", "Siz va ishlab chiqish agenti", "Maqsadli guruhdan 10–20 kishi"],
          ["Material", "Kalitli oltin toʻplam", "Ishga yaqin sharoitdagi real topshiriqlar"],
          [
            "Keysdagi natija",
            "Toʻplamda Recall 90%",
            "Oʻqituvchilar ishlar toʻplamiga kamroq vaqt sarflaydi",
          ],
        ],
      },
      rule: "Yaxshi testlar foydani isbotlamaydi. Foydani faqat oldindan rejalashtirilgan odamlardagi tekshiruv isbotlaydi.",
      example:
        "1924–1932-yillarda AQShdagi Xotorn zavodida yoritish ishga qanday taʼsir qilishini oʻrganishgan. Unumdorlik deyarli har qanday oʻzgarishdan, hatto yorugʻlik xiralashtirilganda ham oshgan: ishchilar ularni kuzatayotganlarini bilishgan. Oʻshandan beri «Xotorn samarasi» eslatib turadi: puxta rejasiz siz prototipni emas, eksperimentning oʻzini oʻlchaysiz.",
    },
    {
      h: "Aprobatsiya, protokol va pilot nima",
      figure: {
        kind: "formula",
        title: "Protokol nimalardan iborat",
        parts: [
          { label: "Gipoteza", value: "43 → 26 daqiqa" },
          { label: "Sxema", value: "Oldin / keyin, almashlab" },
          { label: "Ishtirokchilar", value: "12 ta oʻqituvchi" },
          { label: "Topshiriqlar", value: "2 ta teng qiymatli toʻplam" },
          { label: "Rozilik", value: "5 ta band" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: natija tasodiflar va sizning umidlaringizga emas, prototipga bogʻliq boʻlishi uchun eksperimentni qanday qurish kerak.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          ["Aprobatsiya", "Foydani real odamlarda tekshirish", "Kursning asosiy savoliga javob"],
          [
            "Aprobatsiya sxemasi",
            "«Usiz» va «u bilan» solishtirish qanday tuzilgan",
            "Solishtiradigan narsa boʻlishi uchun",
          ],
          [
            "Tartibni almashlab turish",
            "Yarmi prototipdan boshlaydi, yarmi usiz",
            "Oʻrganish samarasini yoʻqotadi",
          ],
          [
            "Buzilish",
            "Prototipdan tashqari natijani oʻzgartiradigan narsa",
            "Nimadan himoyalanishni bilish",
          ],
          [
            "Istisno qilish qoidalari",
            "Ishtirokchi maʼlumotlari qachon hisobga olinmaydi",
            "Noqulay ishtirokchini keyinroq olib tashlab boʻlmaydi",
          ],
          [
            "Xabardor qilingan rozilik",
            "Odam nimaga rozi boʻlayotganini tushunadi",
            "Etika va shaxsga doir maʼlumotlar toʻgʻrisidagi qonun",
          ],
          [
            "Pilot",
            "1 kishida sinov tariqasida oʻtkazish",
            "Ishtirokchilardan oldin protokoldagi kamchiliklarni topish",
          ],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi",
        items: [
          { title: "Gipoteza va sxema", result: "Asoslangan sxema", tag: "10 daq" },
          { title: "Ishtirokchilar", result: "Mezonlar va roʻyxat", tag: "10 daq" },
          { title: "Topshiriqlar va oʻlchovlar", result: "Toʻplamlar va jadval", tag: "25 daq" },
          { title: "Rozilik", result: "5 bandli shakl", tag: "5 daq" },
          { title: "Pilot va qayd etish", result: "Sanasi bor protokol", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda protokol yozasiz va uni bitta odamda tekshirasiz. Aprobatsiyaning oʻzi darsdan keyin, 14-darsgacha oʻtkaziladi. Butun yoʻl — 5 qadam.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "M1 modulidagi gipotezani koʻchirasiz va sxema tanlaysiz",
            "10 daqiqa",
            "Asoslangan sxema",
          ],
          [
            "2",
            "Kimni va nechta kishini taklif qilishni aniqlaysiz",
            "10 daqiqa",
            "Tanlash mezonlari va roʻyxat",
          ],
          [
            "3",
            "Teng qiymatli topshiriqlar tayyorlaysiz va nimani oʻlchashni hal qilasiz",
            "25 daqiqa",
            "Toʻplamlar, yoʻriqnoma, jadval",
          ],
          ["4", "Rozilik shaklini yozasiz", "5 daqiqa", "5 bandli shakl"],
          ["5", "Pilot oʻtkazasiz va protokolni qayd etasiz", "10 daqiqa", "Sanasi bor protokol"],
        ],
      },
      rule: "Protokol maʼlumotlardan oldin yoziladi. Birinchi ishtirokchidan keyin hal qilingan hamma narsa — allaqachon natijaga moslashtirish.",
    },
    {
      h: "1-qadam. M1 modulidagi gipotezani oʻzgarishsiz koʻchiring",
      figure: {
        kind: "formula",
        title: "Keysda nimani tekshiramiz",
        parts: [
          { label: "Hozir", value: "Toʻplamga 43 daq" },
          { label: "Maqsad", value: "Yordamchi bilan 26 daq" },
          { label: "Himoya", value: "Oʻtkazib yuborish ≤ 13%" },
          { label: "Rad etish", value: "34 daqiqadan koʻp" },
        ],
      },
      p: [
        "Nima uchun: aprobatsiya hech narsani qaytadan oʻylab topmaydi. U Muammo pasportida yozganingizni tekshiradi: gipoteza, asosiy va himoya metrikalari, rad etish mezoni.",
        "Ularni qulaylik uchun oʻzgartirib boʻlmaydi: aynan shuning uchun ular oldindan yozib qoʻyilgan. Agar gipoteza sizga muvaffaqiyatsiz tuyulsa, bu hisobot uchun xulosa, tekshiruvdan oldin uni qayta yozish uchun sabab emas.",
      ],
      table: {
        head: ["Nimani koʻchiramiz", "Keysda"],
        rows: [
          [
            "Gipoteza",
            "Yordamchi bilan oʻqituvchi 10 ta ishdan iborat toʻplamni 43 daqiqa oʻrniga 26 daqiqada tahlil qiladi",
          ],
          ["Asosiy metrika", "Toʻplamga ketadigan vaqt, daqiqa"],
          [
            "Himoya metrikalari",
            "Oʻtkazib yuborilgan xato sabablari 13% dan oshmaydi; soʻrovlarda 0 ta ism va sinf",
          ],
          ["Rad etish mezoni", "Vaqt 34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp"],
        ],
      },
      rule: "Gipoteza va rad etish mezonini soʻzma-soʻz koʻchiring. Har qanday tuzatish — bu boshqa gipoteza.",
    },
    {
      h: "1-qadam. Aprobatsiya sxemasini tanlang",
      figure: {
        kind: "matrix",
        title: "10–20 kishi uchun qaysi sxema mos keladi",
        head: ["Sxema", "Odam kam", "Sabab haqida xulosa", "Real sharoit"],
        rows: [
          { name: "Oldin / keyin, almashlab", cells: ["+", "±", "±"] },
          { name: "Ikki guruh", cells: ["−", "+", "±"] },
          { name: "Parallel solishtirish", cells: ["+", "±", "−"] },
          { name: "Kuzatuv piloti", cells: ["+", "−", "+"] },
        ],
        legend: "+ mos keladi, ± qisman, − mos kelmaydi",
      },
      p: [
        "Nima uchun: sxema nima bilan solishtirishingizni hal qiladi. Solishtirishsiz «28 daqiqa» hech narsani anglatmaydi: balki oʻqituvchilar baribir shuncha vaqt ishlagan boʻlardi.",
      ],
      table: {
        head: ["Sxema", "Qanday tuzilgan", "Kuchli tomoni", "Zaif tomoni"],
        rows: [
          [
            "Oldin / keyin",
            "Oʻsha odamlar prototipsiz va u bilan ishlaydi",
            "Har kim oʻzi bilan solishtiriladi, 10–20 kishi yetarli",
            "Oʻrganish samarasi: ikkinchi marta prototipsiz ham tezroq",
          ],
          [
            "Ikki guruh",
            "Nazorat va eksperimental guruh, tasodifiy taqsimlanadi",
            "Sabab haqida eng ishonarli xulosa",
            "Koʻproq odam kerak: 10–20 kishida guruhda kam odam boʻladi",
          ],
          [
            "Parallel solishtirish",
            "Bitta vazifa ikki usulda, natijalarni ekspert solishtiradi",
            "Tez, sifatni baholash uchun qulay",
            "Oddiy ishda nima boʻlishini yomon koʻrsatadi",
          ],
          [
            "Kuzatuv piloti",
            "Harakatlar jurnali bilan real foydalanish",
            "Haqiqiy sharoit, xulq-atvor koʻrinadi",
            "Solishtirish yoʻq: sababni isbotlash qiyin",
          ],
        ],
      },
      rule: "10–20 ishtirokchi uchun odatda tartibni almashlab turadigan «oldin / keyin» sxemasi mos keladi: yarmi prototipdan boshlaydi, yarmi usiz.",
      example:
        "Keysda 12 ta oʻqituvchi va 2 ta teng qiymatli sintetik ishlar toʻplami bor. Har biri bitta toʻplamni yordamchi bilan, boshqasini usiz tahlil qiladi. Qaysi toʻplam va qaysi usul birinchi kelishi almashlab turiladi.",
    },
    {
      h: "2-qadam. Maqsadli guruhdan ishtirokchilarni yigʻing",
      figure: {
        kind: "funnel",
        title: "Zaxira bilan taklif qilinadi",
        items: [
          { value: 15, label: "Taklif qilindi" },
          { value: 13, label: "Rozi boʻldi" },
          { value: 12, label: "Keldi va tugatdi" },
        ],
      },
      p: [
        "Nima uchun: xulosa faqat u tekshirilgan odamlar uchun toʻgʻri. Agar doʻstlaringiz va ishqibozlar kelsa, prototip doʻstlaringizga yoqishini bilib olasiz.",
        "Bu ishni oʻzlari bajaradigan 10–20 kishi kerak. Tanlash mezonlari takliflardan oldin, rad javoblari esa jarayonda yoziladi: ular cheklovlar boʻlimiga kiradi.",
      ],
      list: [
        "Tanlash mezonlarini oldindan yozing: masalan, matematikadan dars berish tajribasi kamida 1 yil.",
        "Taxminan 20% zaxira bilan taklif qiling: kimdir kelmaydi.",
        "Prototipni qurishga yordam berganlarni olmang: ular javobni allaqachon biladi.",
        "Kim rad etganini va nega rad etganini yozib boring.",
      ],
      rule: "Ishtirokchilar boʻlajak foydalanuvchilarga qanchalik oʻxshasa, xulosa shunchalik qimmatli. Ularni oʻz messenjer guruhingizdan emas, maqsadli guruh ishlaydigan joydan qidiring.",
      example:
        "Keysda uchta maktabdan 15 ta matematika oʻqituvchisi taklif qilindi, 13 tasi rozi boʻldi, 12 tasi kelib, ikkala topshiriqni ham tugatdi. Rad javoblari yozib qoʻyilgan: ikki kishida vaqt yoʻq edi, bittasi kasal boʻlib qoldi.",
    },
    {
      h: "2-qadam. Davlat maktabida aprobatsiya: kim bilan kelishish kerak",
      figure: {
        kind: "route",
        title: "Maktabda kelishuvlar tartibi",
        items: [
          { title: "Universitet", result: "Yoʻllanma xati", tag: "Rahbar" },
          {
            title: "Maktab direktori",
            result: "Rozilik va muddatlar",
            tag: "Oʻrinbosar olib boradi",
          },
          { title: "Oʻqituvchilar", result: "Ixtiyoriy rozilik", tag: "Har kim oʻzi" },
          { title: "Ota-onalar", result: "Yozma rozilik", tag: "Oʻquvchilar uchun" },
          { title: "Oʻquvchilar", result: "Tushunarli tushuntirish", tag: "Rad etish mumkin" },
        ],
      },
      p: [
        "Nima uchun: davlat maktabiga shunchaki prototip bilan kirib boʻlmaydi. Oʻquv jarayoni uchun direktor, bolalar uchun ota-onalar javob beradi, har bir oʻqituvchining esa buzib boʻlmaydigan rejasi bor. Boshlashdan oldingi kelishuvlar maktabni ham, natijangizni ham asraydi.",
        "Qisqa aprobatsiya odatda universitet xati asosida direktor bilan kelishiladi. Eksperimental maydoncha rasmiy maqomi bir-ikki mashgʻulot uchun emas, eksperiment rejimidagi uzoq dasturlar uchun kerak. Universitetingiz va taʼlim boshqarmasidagi tartibni oldindan aniqlang.",
      ],
      table: {
        head: ["Kim", "Nima kerak", "Hujjat"],
        rows: [
          [
            "Universitet",
            "Bu oʻquv tadqiqoti ekanini tasdiqlash",
            "Rahbar imzolagan yoʻllanma xati",
          ],
          [
            "Direktor",
            "Ruxsat berish, jadvalga xalal bermasdan sinflar va vaqtni tanlash",
            "Direktor roziligi yoki maktab rejasidagi yozuv",
          ],
          [
            "Oʻqituvchilar",
            "Qatnashishga rozi boʻlish va ularni emas, prototipni baholashlarini tushunish",
            "Oʻqituvchi rozilik shakli",
          ],
          [
            "Ota-onalar",
            "Bolaning qatnashishiga va uning anonimlashtirilgan maʼlumotlarini qayta ishlashga ruxsat berish",
            "Qonuniy vakilning yozma roziligi",
          ],
          [
            "Oʻquvchilar",
            "Nima boʻlayotganini tushunish va rad etish mumkinligini bilish",
            "Darsda qisqa tushuntirish",
          ],
        ],
      },
      rule: "Shaxsga doir maʼlumotlar odamning yoki uning qonuniy vakilining roziligi bilan qayta ishlanadi (Qozogʻiston Respublikasining «Shaxsga doir maʼlumotlar va ularni himoya qilish toʻgʻrisida»gi Qonuni). 18 yoshgacha boʻlgan oʻquvchi uchun rozilikni ota-onalar beradi va uni istalgan vaqtda qaytarib olish mumkin.",
      example:
        "Keysda ishtirokchilar — oʻqituvchilar, shuning uchun universitet xati, direktor roziligi va 12 ta oʻqituvchining roziligi yetarli boʻldi. Agar agent topshiriqlarni toʻgʻridan-toʻgʻri oʻquvchilarga bersa, har bir sinf ota-onalarining roziligi ham kerak boʻlardi.",
    },
    {
      h: "3-qadam. Topshiriqlarni teng qiymatli qiling va natijani buzilishlardan himoya qiling",
      figure: {
        kind: "contrast",
        title: "Natijani nima buzadi va qanday himoyalanish kerak",
        bad: "Buzilish",
        good: "Himoya",
        rows: [
          ["Ikkinchi marta oʻz-oʻzidan tezroq", "Tartibni almashlab turish"],
          ["Bir toʻplam boshqasidan qiyinroq", "Bir xil hajm va xatolar soni"],
          ["Yangi boʻlgani uchun yoqadi", "Fikrni emas, xulq-atvorni oʻlchash"],
          ["Tadqiqotchi maslahat beradi", "Bitta yozma yoʻriqnoma"],
        ],
      },
      p: [
        "Nima uchun: buzilish — prototipdan tashqari natijani oʻzgartiradigan hamma narsa. U raqamlarda koʻrinmaydi, shuning uchun undan oldindan, protokolda himoyalanishadi.",
      ],
      table: {
        head: ["Buzilish", "Nima sodir boʻladi", "Qanday himoyalanish kerak"],
        rows: [
          [
            "Oʻrganish samarasi",
            "Ikkinchi marta prototipdan qatʼi nazar tezroq",
            "Tartibni almashlab turish, teng qiymatli topshiriqlardan foydalanish",
          ],
          [
            "Yangilik samarasi",
            "Yangi boʻlgani uchun yoqadi",
            "Faqat fikrni emas, xulq-atvorni oʻlchash; odamlar qaytib kelishini kuzatish",
          ],
          [
            "Kuzatuvchi samarasi",
            "Kuzatuv ostida odamlar koʻproq harakat qiladi",
            "Ikkala variantda bir xil sharoit",
          ],
          [
            "Tanlovdagi siljish",
            "Tanishlar va ishqibozlar keldi",
            "Tanlash mezonlarini oldindan yozish va rad javoblarini qayd etish",
          ],
          [
            "Tadqiqotchi taʼsiri",
            "Maslahatlar, ishoralar, prototipga xayrixohlik",
            "Bitta yozma yoʻriqnoma, topshiriq paytida yordam bermaslik",
          ],
          [
            "Teng qiymatli boʻlmagan topshiriqlar",
            "Bir toʻplam boshqasidan qiyinroq",
            "Bir xil hajm va xatolar soni, almashlab turish",
          ],
        ],
      },
      example:
        "Keysda ikkala toʻplamda ham bir xil turdagi mulohaza xatolaridan 5 tasi joylashtirilgan 10 tadan sintetik yechim bor: koʻchirish, ishora, ildizlar, kasrlar, amallar tartibi. Yoʻriqnoma bitta, yozma; topshiriq paytida tadqiqotchi jim turadi.",
    },
    {
      h: "3-qadam. Agar ishtirokchilar oʻquvchilar boʻlsa: sinflarni tanlang va tenglashtiring",
      figure: {
        kind: "cards",
        title: "Bir juft sinfni qanday tanlash kerak",
        items: [
          {
            title: "Bitta parallel",
            text: "7-A va 7-B, bitta dastur",
            note: "Mavzular va soatlar mos",
          },
          {
            title: "Bitta oʻqituvchi",
            text: "Yoki tajribasi oʻxshash oʻqituvchilar",
            note: "Aks holda oʻqituvchilarni solishtirasiz",
          },
          {
            title: "Kirish testi",
            text: "Boshlashdan oldin qisqa test",
            note: "Sinflar yaqin boʻlishi kerak",
          },
          {
            title: "Hech kimni mahrum qilmaslik",
            text: "Nazorat sinfi prototipni keyin oladi",
            note: "Bu etik",
          },
        ],
      },
      p: [
        "Nima uchun: agar prototipdan oʻquvchilar foydalansa, endi odam oʻzi bilan emas, sinflar solishtiriladi. Maktabda bolalarni tasodifiy aralashtirib boʻlmaydi, shuning uchun tayyor sinflar olinadi va ular boshlashdan oldin oʻxshash ekani tekshiriladi.",
        "Eksperimental sinf prototip bilan ishlaydi, nazorat sinfi odatdagidek oʻqiydi. Ikkalasi ham bir xil kirish va yakuniy testni yozadi. Qaysi sinf eksperimental boʻlishini «kuchli» sinfni tanlab emas, qurʼa tashlab hal qilgan maʼqul.",
      ],
      table: {
        head: ["Nimani tenglashtirish kerak", "Qanday", "Tenglashtirilmasa nima boʻladi"],
        rows: [
          [
            "Sinf darajasi",
            "Boshlashdan oldin mavzu boʻyicha kirish testi",
            "Yutuqni prototip emas, kuchli sinf beradi",
          ],
          [
            "Oʻqituvchilar",
            "Ikkala sinfda bitta oʻqituvchi",
            "Oʻqituvchilarni solishtirib qolasiz",
          ],
          [
            "Mavzular va vaqt",
            "Bir xil mavzular, soatlar va uy vazifalari",
            "Bir sinf shunchaki koʻproq shugʻullangan",
          ],
          [
            "Test",
            "Bir xil topshiriqlar va mezonlar, sinfni bilmasdan tekshirish",
            "Tekshiruvchi beixtiyor bir tomonga yon bosadi",
          ],
          [
            "Muddat",
            "2–4 hafta, oʻrtasida taʼtil va olimpiadalarsiz",
            "Natijani tashqi voqea yutib yuboradi",
          ],
        ],
      },
      example:
        "Keysning oʻquvchilar uchun varianti: 7-A (25 kishi) chiziqli tenglamalar boʻyicha agent maslahatlari bilan ishlaydi, 7-B (24 kishi) odatdagidek oʻqiydi. Oʻqituvchi bitta, kirish testi: 54% va 52% — sinflar yaqin. 2 haftadan keyin ikkalasi ham bir xil yakuniy testni yozadi.",
    },
    {
      h: "3-qadam. Nimani va nima bilan oʻlchashni hal qiling",
      figure: {
        kind: "timeline",
        title: "Bitta ishtirokchining mashgʻuloti",
        unit: "daq",
        items: [
          { from: 0, to: 5, label: "Rozilik va yoʻriqnoma" },
          { from: 5, to: 50, label: "1-toʻplam" },
          { from: 50, to: 55, label: "Tanaffus" },
          { from: 55, to: 100, label: "2-toʻplam" },
          { from: 100, to: 110, label: "Soʻrovnoma va intervyu" },
        ],
      },
      p: [
        "Nima uchun: raqamlar ham, soʻzlar ham kerak. Metrikalar nima boʻlganini koʻrsatadi, qisqa intervyu esa nega shunday boʻlganini tushuntiradi. Metrikalarni Muammo pasportidagi jadvaldan oling.",
      ],
      table: {
        head: ["Nimani oʻlchash kerak", "Nima bilan", "Qachon"],
        rows: [
          [
            "Vaqt (asosiy metrika)",
            "Taymer, boshlanish va tugash jadvalga yoziladi",
            "Har bir topshiriq",
          ],
          [
            "Sifat (himoya metrikasi)",
            "Natijani joylashtirilgan xatolar kaliti bilan solishtirish",
            "Har bir topshiriqdan keyin",
          ],
          ["Qulaylik bahosi 1–5", "Soʻrovnomadagi bitta savol", "Ikkala topshiriqdan keyin"],
          [
            "Sabablar",
            "Hozirgina nima boʻlgani haqida 5 daqiqalik intervyu",
            "Topshiriqlardan keyin darhol",
          ],
          ["Qaytib kelish", "Foydalanish jurnali", "Bir haftadan keyin"],
        ],
      },
      rule: "Kelajak haqida emas, odam hozirgina nima qilgani haqida soʻrang. «Qayerda jadvalga ishonmadingiz?» degan savol «Bundan foydalanasizmi?» degan savoldan yaxshiroq.",
    },
    {
      h: "4-qadam. Xabardor qilingan rozilikni oling",
      figure: {
        kind: "cards",
        title: "Rozilik shaklining beshta bandi",
        items: [
          { title: "Maqsad", text: "Odamni emas, prototipni tekshiramiz", note: "Baho yoʻq" },
          {
            title: "Topshiriq",
            text: "Nima qilish kerak va qancha vaqt",
            note: "Taxminan 110 daqiqa",
          },
          {
            title: "Ixtiyoriylik",
            text: "Istalgan vaqtda chiqib ketish mumkin",
            note: "Tushuntirishsiz",
          },
          {
            title: "Maʼlumotlar",
            text: "Nimani yozamiz va qanday anonimlashtiramiz",
            note: "I1, I2… kodlari",
          },
          {
            title: "Aloqa",
            text: "Savollar bilan kimga murojaat qilish kerak",
            note: "Ism va aloqa",
          },
        ],
      },
      p: [
        "Nima uchun: ishtirokchi nimaga rozi boʻlayotganini tushunishi kerak. Bu tadqiqot etikasi va shaxsga doir maʼlumotlar toʻgʻrisidagi qonunning talabi, shuningdek halol javoblar sharti: baholanishdan qoʻrqqan odam boshqacha ishlaydi.",
        "Agar loyiha universitet orqali oʻtsa, etika komissiyasining roziligi kerakmi-yoʻqmi, oldindan bilib oling.",
      ],
      rule: "Faqat sintetik yoki qonuniy anonimlashtirilgan materiallar. Ishtirokchilarni I1, I2 kabi kodlar bilan belgilang, moslik jadvalini esa alohida saqlang yoki umuman saqlamang.",
      example:
        "Keysda oʻqituvchilar oʻylab topilgan yechimlarni tahlil qiladi, jadvalga esa faqat kodlar tushadi. «Biz sizni emas, prototipni tekshiryapmiz» degan ibora birinchi turadi: usiz oʻqituvchilarning bir qismi odatdagidek ishlash oʻrniga oʻzini koʻrsatishga urinardi.",
    },
    {
      h: "4-qadam. F.I.Sh.siz oʻquvchilar maʼlumotlari",
      figure: {
        kind: "chain",
        title: "Oʻquvchi maʼlumotlarining yoʻli",
        start: "Sinf roʻyxati oʻqituvchida",
        end: "Hisobotdan keyin jadval oʻchiriladi",
        items: [
          "Oʻqituvchi kodlar beradi: 7A-01, 7A-02…",
          "Oʻquvchi ishni faqat kod bilan imzolaydi",
          "Jadvalga va SIga — kod, ball, sinf",
          "«Kod — ism» roʻyxati maktabda qoladi",
        ],
      },
      p: [
        "Nima uchun: tadqiqotchiga 7A-14 kimligini bilish shart emas, faqat uning natijasi qanday oʻzgargani kerak. Qancha kam shaxsiy maʼlumot saqlasangiz, shuncha kam yoʻqotishingiz yoki oshkor qilishingiz mumkin.",
      ],
      list: [
        "Elektron jurnaldan maʼlumotlarni yuklab olmang: u yerda F.I.Sh., baholar va kontaktlar bor.",
        "Ismlar yozilgan daftarlarni suratga olmang. Skan kerak boʻlsa, suratga olishdan oldin ismni yoping.",
        "«Kod — ism» roʻyxatini siz emas, maktabdagi oʻqituvchi saqlaydi.",
        "Modelga va hisobotga faqat kod, sinf va ballar ketadi. Hech qanday surat, ovoz yoki sogʻliq haqida maʼlumot yoʻq.",
        "Ota-onasining roziligi boʻlmagan oʻquvchi hamma bilan birga oʻqiydi, lekin uning ishi maʼlumotlarga kirmaydi.",
      ],
      rule: "Agar jadvalda aniq bir bolani — ismi, maʼlumotlarning kamyob birikmasi yoki surati orqali — tanib olish mumkin boʻlsa, u anonimlashtirilmagan. Tahlildan oldin tuzating.",
    },
    {
      h: "5-qadam. Pilot oʻtkazing va protokolni qayd eting",
      figure: {
        kind: "chain",
        title: "Keysda pilot nimani koʻrsatdi",
        start: "1 ta oʻqituvchida pilot",
        end: "Protokol qayd etildi",
        items: [
          "Xato sababini yozish kerakmi, tushunarsiz",
          "Yoʻriqnomaga misol qoʻshildi",
          "Taymerni toʻxtatish unutildi",
          "Vaqtni ikkinchi odam yozadi",
        ],
      },
      p: [
        "Nima uchun: pilot — 1 kishida sinov tariqasida oʻtkazish. Odatda u yoʻriqnoma tushunarsizligini, topshiriq juda uzunligini yoki taymer noqulayligini koʻrsatadi. Buni beshinchi emas, birinchi odamda bilib olgan yaxshi. Pilot maʼlumotlari natijalarga kirmaydi.",
        "Istisno qilish qoidalari ham shu yerda yoziladi: ishtirokchi maʼlumotlari qachon hisobga olinmaydi. Masalan, agar u aloqa uzilgani sababli topshiriqni tugatmagan boʻlsa.",
      ],
      rule: "Protokolni birinchi haqiqiy ishtirokchidan oldin sana bilan, masalan Gitdagi kommit bilan qayd eting. Shundan keyin gipoteza va rad etish mezoni oʻzgarmaydi.",
    },
  ],
  terms: [
    ["Aprobatsiya", "Foyda haqidagi gipotezani real odamlarda tekshirish"],
    ["Nazorat guruhi", "Prototipsiz ishlaydigan ishtirokchilar"],
    ["Tartibni almashlab turish", "Ishtirokchilarning yarmi prototipdan boshlaydi, yarmi usiz"],
    ["Oʻrganish samarasi", "Ikkinchi marta prototipdan qatʼi nazar tezroq chiqadi"],
    ["Yangilik samarasi", "Yangi narsa odamlarga shunchaki yangi boʻlgani uchun yoqadi"],
    ["Xotorn samarasi", "Odamlar kuzatilayotganini bilganda boshqacha ishlaydi"],
    [
      "Tanlovdagi siljish",
      "Ishtirokchilar maqsadli guruhga oʻxshamaydi, masalan ular sizning tanishlaringiz",
    ],
    ["Aprobatsiya protokoli", "Ishga tushirishdan oldingi eksperiment rejasi"],
    [
      "Istisno qilish qoidalari",
      "Ishtirokchi maʼlumotlari hisobga olinmaydigan, oldindan yozilgan shartlar",
    ],
    ["Pilot", "Protokolni tekshirish uchun 1 kishida sinov tariqasida oʻtkazish"],
    ["Xabardor qilingan rozilik", "Ixtiyoriylik, chiqib ketish huquqi, anonimlashtirish"],
    ["Qonuniy vakil", "Ota-ona yoki vasiy; 18 yoshgacha boʻlgan oʻquvchi uchun rozilik beradi"],
    ["Nazorat sinfi", "Oʻsha paralleldagi, prototipsiz oʻqiydigan sinf"],
    [
      "Kirish testi",
      "Sinflar oʻxshash ekaniga ishonch hosil qilish uchun boshlashdan oldingi test",
    ],
  ],
  templates: [
    {
      name: "Aprobatsiya protokoli",
      body: "Gipoteza va rad etish mezoni: [Muammo pasportidan oʻzgarishsiz]\nSxema: [qaysi va nega]\nIshtirokchilar: [nechta, tanlash mezonlari, qayerdan qidirildi]\nTopshiriqlar: [qaysilar, nimasi bilan teng qiymatli]\nTartib: [kim nimadan boshlaydi]\nMetrikalar: [nimani, nima bilan, qachon oʻlchaymiz]\nIstisno qilish qoidalari: [maʼlumotlar qachon hisobga olinmaydi]\nEtika: [rozilik, anonimlashtirish, saqlash]\nQayd etilgan sana: [sana, kommit]",
    },
    {
      name: "Rozilik shakli",
      body: "1. Maqsad: biz sizni emas, [nomi] prototipini tekshiryapmiz.\n2. Nima qilish kerak: [topshiriqlar], taxminan [N] daqiqa.\n3. Qatnashish ixtiyoriy: istalgan vaqtda sabab koʻrsatmasdan va oqibatlarsiz rad etishingiz yoki chiqib ketishingiz mumkin.\n4. Maʼlumotlar: [vaqt, javoblar, iqtiboslar]ni yozamiz. Materiallar oʻylab topilgan, natijalar anonimlashtiriladi va faqat umumiy koʻrinishda eʼlon qilinadi.\n5. Aloqa: [kim va qanday].\nRozilik: [sana, imzo yoki belgi]",
    },
    {
      name: "Maʼlumotlar jadvali",
      body: "Ishtirokchi kodi | Tartib | Usiz vaqt | U bilan vaqt | Usiz oʻtkazib yuborishlar | U bilan oʻtkazib yuborishlar | Baho 1–5 | Izohlar",
    },
    {
      name: "Maktab uchun paket",
      body: "1. Universitet xati: kimsiz, mavzu, muddatlar, maktabdan nima talab qilinadi, rahbarning kontakti.\n2. Direktor roziligi: sinflar, sanalar, darslar, oʻqituvchilardan kim qatnashadi.\n3. Oʻqituvchi roziligi: maqsad, topshiriq, vaqt, ixtiyoriylik.\n4. Ota-onalar roziligi: bola nima qiladi, F.I.Sh.siz qanday maʼlumotlarni yozamiz, rad etish va rozilikni qaytarib olish huquqi, kontakt.\n5. Oʻquvchilar kodlari: «kod — ism» roʻyxati maktabdagi oʻqituvchida saqlanadi.",
    },
    {
      name: "Ota-onalar roziligi",
      body: "Hurmatli ota-onalar! [universitet] talabasi [nomi] oʻquv yordamchisini [sinf]da [sana]dan [sana]gacha sinovdan oʻtkazmoqda.\nBola nima qiladi: [topshiriqlar], oddiy darslarda, qoʻshimcha yuklamasiz.\nMaʼlumotlar: faqat kod, sinf va test ballari. F.I.Sh., suratlar va jurnaldagi baholarni olmaymiz.\nQatnashish ixtiyoriy: istalgan vaqtda rad etishingiz yoki roziligingizni qaytarib olishingiz mumkin, bu baholarga taʼsir qilmaydi.\nAloqa: [ism, telefon yoki pochta].\n[ ] Roziman   [ ] Rozi emasman   Imzo, sana: ____",
    },
    {
      name: "Qisqa intervyu (5 daqiqa)",
      body: "1. Bu safar prototip qayerda yordam berganini koʻrsating.\n2. U qayerda xalaqit berdi yoki siz unga qayerda ishonmadingiz?\n3. Nimani qoʻlda qayta tekshirdingiz va nega?\n4. Odatdagidan nimani boshqacha qildingiz?",
    },
    {
      name: "Prompt: protokolning zaif joylari",
      body: "Mana aprobatsiya protokoli: [protokol].\nNatijani nima buzishi mumkinligini top: oʻrganish samarasi, ishtirokchilarni tanlash, maslahatlar, topshiriqlarning teng qiymatli emasligi. Aniq tuzatishlarni taklif qil. Maqtama, faqat muammolarni sanab oʻt.",
    },
  ],
  practice: {
    title: "Protokol",
    minutes: 60,
    steps: [
      "1-qadam. Gipoteza va rad etish mezonini Pasportdan oʻzgarishsiz koʻchiring. Sxemani tanlang va nega mos kelishini tushuntiring. (10 daq)",
      "2-qadam. 10–20 ta ishtirokchini aniqlang: tanlash mezonlari, qayerdan qidirish, zaxira. (10 daq)",
      "3-qadam. 2–3 ta teng qiymatli real topshiriq va yozma yoʻriqnoma tayyorlang. (15 daq)",
      "3-qadam. Nimani va qanday oʻlchashingizni tasvirlang (vaqt, xatolar, 1–5 baho) va maʼlumotlar jadvalini tayyorlang. (10 daq)",
      "4-qadam. 5 bandli rozilik shaklini yozing. (5 daq)",
      "5-qadam. 1 kishida pilot oʻtkazing va protokolni tuzating. (10 daq)",
    ],
    deliverable: "Aprobatsiya protokoli + rozilik shakli + pilot boʻyicha qaydlar.",
  },
  homework: [
    "5-qadam. Protokolni birinchi ishtirokchidan oldin sana bilan qayd eting.",
    "5-qadam. 14-darsgacha aprobatsiyani oʻtkazing va maʼlumotlarni yigʻing: butun tahlil ularga quriladi.",
  ],
  checklist: [
    "Gipoteza va rad etish mezoni Muammo pasporti bilan mos keladi.",
    "Sxema tanlovi asoslangan, topshiriqlar tartibi almashlab turiladi.",
    "Tanlash mezonlari va istisno qilish qoidalari oldindan yozilgan.",
    "Topshiriqlar teng qiymatli va real maʼlumotlarni oʻz ichiga olmaydi.",
    "Har bir metrika uchun u nima bilan va qachon oʻlchanishi koʻrsatilgan.",
    "Rozilik shaklida 5 ta bandning hammasi bor.",
    "Pilot oʻtkazilgan, protokol sana bilan qayd etilgan.",
    "Agar aprobatsiya maktabda boʻlsa: direktor roziligi, ota-onalar roziligi va F.I.Sh. oʻrniga kodlar bor.",
  ],
  mistakes: [
    "Maʼlumotlar qayerga ketayotgani koʻrinib qolganda gipoteza yoki rad etish mezonini oʻzgartirish.",
    "Faqat doʻstlar va guruhdoshlarni chaqirish: ular sizga yordam berishni xohlaydi.",
    "Hammaga avval eski usulni, keyin prototipni berish: shunda oʻrganish samarasini ham oʻlchaysiz.",
    "Topshiriq paytida ishtirokchiga maslahat berish.",
    "Pilotni tashlab ketib, yoʻriqnoma tushunarsizligini beshinchi ishtirokchida bilib olish.",
    "Xulq-atvorni oʻlchash oʻrniga «Sizga yoqdimi?» deb soʻrash.",
  ],
  quiz: [
    {
      q: "Ishtirokchilarni guruhlarga qanday taqsimlash kerak?",
      options: [
        "Kuchlilarni — eksperimental guruhga",
        "Ishtirokchilarning xohishiga koʻra",
        "Tasodifiy",
      ],
      correct: 2,
      why: "Tasodifiy taqsimlash tizimli siljishni kamaytiradi.",
    },
    {
      q: "Aprobatsiya testlashdan nimasi bilan farq qiladi?",
      options: [
        "Aprobatsiya odamlar uchun foydani, testlash esa tizim ishini tekshiradi",
        "Bu bir xil narsa, faqat misollar soni boshqacha",
        "Aprobatsiya faqat startaplar uchun kerak",
      ],
      correct: 0,
      why: "Tizim barcha testlardan oʻtib ham, odamlarga ishda yordam bermasligi mumkin.",
    },
    {
      q: "Hamma avval prototipsiz, keyin u bilan ishlaydi. Vaqt qisqardi. Natijani nima buzgan boʻlishi mumkin?",
      options: [
        "Modelga soʻrov narxi",
        "Oʻrganish samarasi: ikkinchi marta prototipsiz ham tezroq",
        "Protokol faylining hajmi",
      ],
      correct: 1,
      why: "Yutuqning bir qismi shunchaki tajriba boʻlishi mumkin. Shuning uchun tartib almashlab turiladi.",
    },
    {
      q: "Ishtirokchilarning yarmi prototipdan boshlaydi, yarmi usiz. Nima uchun?",
      options: [
        "Aprobatsiyani tezroq oʻtkazish uchun",
        "Ishtirokchilarga qiziqarliroq boʻlishi uchun",
        "Oʻrganish samarasi faqat bitta usul foydasiga ishlamasligi uchun",
      ],
      correct: 2,
      why: "Almashlab turish ikkinchi urinish afzalligini ikkala usul uchun tenglashtiradi.",
    },
    {
      q: "Boshlashdan oldin ishtirokchiga nimani albatta aytish kerak?",
      options: [
        "Prototip aʼlo ekanini va sizga qoʻllab-quvvatlash muhimligini",
        "Qatnashish ixtiyoriy ekanini va istalgan vaqtda chiqib ketish mumkinligini",
        "Natija uning obroʻsiga taʼsir qilishini",
      ],
      correct: 1,
      why: "Ixtiyoriylik va chiqib ketish huquqi — xabardor qilingan rozilikning asosi.",
    },
    {
      q: "Bitta odamda pilot nima uchun kerak?",
      options: [
        "Asosiy ishga tushirishdan oldin protokol muammolarini topish va tuzatish uchun",
        "Hisobot uchun birinchi maʼlumotlarni olish uchun",
        "Ishtirokchilar boʻlmasa, aprobatsiya oʻrnini bosish uchun",
      ],
      correct: 0,
      why: "Pilot protokolni tekshiradi, shuning uchun uning maʼlumotlari natijalarga kirmaydi.",
    },
    {
      q: "Aprobatsiya paytida maqsadga erishib boʻlmasligi maʼlum boʻldi. Rad etish mezonini oʻzgartirish mumkinmi?",
      options: [
        "Ha, agar buni hisobotda tushuntirsangiz",
        "Yoʻq: u oldindan yozilgan, kuzatuv esa xulosalarga kiradi",
        "Ha, hech kim bilmaguncha",
      ],
      correct: 1,
      why: "Mezon aynan maʼlumotlardan oldin belgilangani bilan qimmatli. Uni oʻzgartirish tekshiruvni qadrsizlantiradi.",
    },
  ],
};
