import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m4-l1",
  num: 15,
  title: "Prototipdan ilmiy maqolaga",
  hours: 2,
  goal: "Muhandislik natijasini ilmiy hissaga aylantirish va maqolani IMRaD boʻyicha loyihalash.",
  outcome:
    "RQ, qidiruv protokoli va adabiyotlar sintezi jadvali, ablyatsiya rejasi, IMRaD skeleti, tanlangan nashr maydoni.",
  theory: [
    {
      h: "Bu dars nima uchun: nega ishlaydigan prototip hali maqola emas",
      figure: {
        kind: "stages",
        title: "Loyiha yoʻlida qayerdasiz",
        here: "Siz shu yerdasiz",
        current: 3,
        items: [
          { title: "Muammo", text: "M1: pasport va gipoteza" },
          { title: "Prototip", text: "M2: ishlaydi va nashr qilingan" },
          { title: "Aprobatsiya", text: "M3: odamlar uchun foyda" },
          { title: "Maqola", text: "M4: boshqalar uchun yangi bilim" },
        ],
      },
      p: [
        "Prototip undan foydalanadiganlarga foydali. Maqola esa uni hech qachon koʻrmaydiganlarga foydali: u takrorlash va tayanish mumkin boʻlgan tekshiriladigan bilimni yetkazadi. Shuning uchun taqrizchini «nima qildingiz» emas, «endi nima maʼlum va nega bunga ishonish mumkin» degan savol qiziqtiradi.",
        "Maqola uchun deyarli hamma narsa bor: muammo pasporti, sanasi bor aprobatsiya protokoli, maʼlumotlar jadvali va hisobot. Dars bulardan qoʻlyozmani qanday yigʻish va uni qayerga topshirishni tanlash haqida.",
      ],
      table: {
        head: ["Muhandislik natijasi", "Ilmiy hissa"],
        rows: [
          [
            "Biz oʻqituvchilar uchun yordamchi yaratdik",
            "Tipik xatolarning aniq xaritasi boʻyicha tahlil modelga umumiy soʻrovga nisbatan oʻtkazib yuborilgan sabablar ulushini kamaytiradi",
          ],
          [
            "Prototip ishni tezlashtiradi",
            "Tahlil vaqti oʻtkazib yuborishlar koʻpaymasdan qisqaradi, lekin oʻqituvchilar baribir yechimlarni qayta oʻqiydi",
          ],
          [
            "Foydalanuvchilarga yoqdi",
            "Mutaxassislarning matnni avtomatik belgilashga ishonmasligining 3 ta sababi aniqlandi",
          ],
        ],
      },
      rule: "Hissa — bu mahsulot tavsifi emas, balki yangi tekshiriladigan bilim.",
      example:
        "2015-yilda 270 nafar tadqiqotchi nashr qilingan 100 ta psixologik eksperimentni takrorlashga urindi. Ahamiyatli natijaga taxminan 36% holatda erishildi (Open Science Collaboration, Science). Oʻshandan beri jurnallar aynan shu dars bagʻishlangan narsani talab qiladi: oldindan berilgan savol, takrorlanadigan usullar va xulosaning halol chegaralari.",
    },
    {
      h: "Hissa, RQ, sintez, ablyatsiya va IMRaD nima",
      figure: {
        kind: "formula",
        title: "Maqola nimalardan yigʻiladi",
        parts: [
          { label: "Boʻshliq", value: "Nima maʼlum emas" },
          { label: "RQ", value: "Solishtirishli savol" },
          { label: "Usullar", value: "Takrorlash mumkin" },
          { label: "Natijalar", value: "Faqat faktlar" },
          { label: "Hissa", value: "Uchtadan koʻp emas" },
        ],
      },
      p: [
        "Darsning yangi soʻzlari bitta savolga javob beradi: prototip ustidagi ishni boshqa tadqiqotchi tekshira oladigan bilimga qanday aylantirish mumkin.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          ["Boʻshliq", "Adabiyotda nima yetishmaydi", "Maqola nima uchun kerakligini asoslaydi"],
          ["RQ", "Solishtirishli tadqiqot savoli", "Maʼlumotlar nimaga javob berishini belgilaydi"],
          [
            "Sintez",
            "Ishlarni fikr boʻyicha solishtirish",
            "Qayta hikoya qilmasdan boʻshliqni koʻrsatadi",
          ],
          [
            "Takrorlanuvchanlik",
            "Ishni takrorlash mumkin boʻlgan tavsif",
            "Usiz natijaga ishonishmaydi",
          ],
          [
            "Ablyatsiya",
            "Komponentni oʻchirib, uning hissasini koʻramiz",
            "Samara qayerdan kelishini isbotlaydi",
          ],
          [
            "Validlikka tahdidlar",
            "Natijani nima buzgan boʻlishi mumkin",
            "Xulosaning halol chegaralari",
          ],
          [
            "IMRaD",
            "Introduction, Methods, Results, and Discussion",
            "Maqolaning standart tuzilmasi",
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
          { title: "Hissa va RQ", result: "Boʻshliq, savol, maqola turi", tag: "10 daq" },
          { title: "Adabiyot", result: "5 ta manba va sintez", tag: "25 daq" },
          { title: "Usullar va ablyatsiya", result: "Ablyatsiya rejasi", tag: "5 daq" },
          { title: "IMRaD skeleti", result: "Har boʻlimga 3–5 ta tezis", tag: "15 daq" },
          { title: "Nashr maydoni", result: "2 ta tekshirilgan jurnal", tag: "5 daq" },
        ],
      },
      p: ["Bu darsda maqolani loyihalaysiz, uni esa uyda yozib tugatasiz. Butun yoʻl — 5 qadam."],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima olasiz"],
        rows: [
          [
            "1",
            "Hissa, boʻshliq va RQni ifodalaysiz, maqola turini tanlaysiz",
            "10 daqiqa",
            "Shablon boʻyicha RQ",
          ],
          [
            "2",
            "Protokol boʻyicha adabiyot qidirasiz va sintez jadvalini toʻldirasiz",
            "25 daqiqa",
            "5 ta manba va sintez",
          ],
          [
            "3",
            "Ablyatsiyani rejalashtirasiz va validlikka tahdidlarni aytasiz",
            "5 daqiqa",
            "Ablyatsiya rejasi",
          ],
          ["4", "Kurs artefaktlaridan IMRaD skeletini yigʻasiz", "15 daqiqa", "Maqola skeleti"],
          ["5", "Nashr maydonini tanlaysiz va tekshirasiz", "5 daqiqa", "2 ta nashr maydoni"],
        ],
      },
      rule: "Avval savol va usullar, keyin matn. Aniq RQsiz chiroyli kirishni taqrizchi birinchi boʻlib rad etadi.",
    },
    {
      h: "1-qadam. Mahsulotni emas, hissani ifodalang",
      figure: {
        kind: "contrast",
        title: "Mahsulot va hissa",
        bad: "Mahsulot tavsifi",
        good: "Ilmiy hissa",
        rows: [
          ["Biz ilova yaratdik", "Aniq xatolar xaritasi oʻtkazib yuborishlarni kamaytiradi"],
          ["Prototip ishni tezlashtiradi", "Oʻtkazib yuborishlar oshmasdan vaqt kamroq"],
          ["Oʻqituvchilarga yoqdi", "Belgilashga ishonmaslikning 3 ta sababi"],
        ],
      },
      p: [
        "Nima uchun: taqrizchi hissani birinchi oʻqiydi. Agar u yerda ilova tavsifi boʻlsa, maqola tadqiqot emas, reklama boʻlib koʻrinadi.",
        "Hissa «endi avval maʼlum boʻlmagan nima maʼlum» degan savolga javob beradi. Yaxshi hissa prototipingizni hech qachon koʻrmaydiganlar uchun ham foydali. Uchtadan koʻp boʻlmagan hissani ifodalang.",
      ],
      rule: "Tekshiruv: ifodadan prototip nomini olib tashlang. Agar maʼno qolsa, bu hissa. Agar yoʻqolsa, bu mahsulot tavsifi.",
    },
    {
      h: "1-qadam. Boʻshliqni toping va RQ bering",
      figure: {
        kind: "formula",
        title: "Keys misolida RQ shabloni",
        parts: [
          { label: "Aralashuv", value: "Aniq xatolar xaritasi" },
          { label: "Metrika", value: "Oʻtkazib yuborilgan sabablar ulushi" },
          { label: "Kim", value: "Matematika oʻqituvchilari" },
          { label: "Sharoit", value: "Rus tilidagi yechimlar" },
          { label: "Baza", value: "Modelga umumiy soʻrov" },
        ],
      },
      p: [
        "Nima uchun: savol nimani oʻlchashingizni va nimani tasdiqlay olishingizni belgilaydi. Juda keng savolni 12 ishtirokchining maʼlumotlari bilan yopib boʻlmaydi.",
      ],
      list: [
        "Boʻshliq — adabiyotda nima yetishmaydi. Uni yangi maqolalarning Discussion boʻlimlari va cheklovlaridan qidiring: mualliflar oʻzlari nima oʻrganilmay qolganini yozadi.",
        "RQ — tadqiqot savoli: aniq, solishtirishli, maʼlumotlaringiz javob bera oladigan.",
        "Hissa — maqola beradigan yangilik. Uchtadan koʻp emas.",
      ],
      table: {
        head: ["Yomon RQ", "Nimasi notoʻgʻri", "Yaxshiroq"],
        rows: [
          [
            "SIdan taʼlimda foydalanish mumkinmi?",
            "Juda keng, javob aniq",
            "Tipik xatolarning aniq xaritasi rus tilidagi matematika yechimlarini tahlil qilishda modelga umumiy soʻrovga nisbatan oʻtkazib yuborilgan sabablar ulushini qanchalik oʻzgartiradi?",
          ],
          [
            "Qaysi model yaxshiroq?",
            "Nima uchun va qaysi metrika boʻyicha yaxshiroq?",
            "Matnni anonimlashtirish yechimlarni tahlil qilishda Precision va Recallga qanday taʼsir qiladi?",
          ],
        ],
      },
      rule: "HARKing — gipotezani natijaga moslashtirish — mumkin emas. M3 modulidagi sanasi bor protokol savol va mezonlar maʼlumotlardan oldin paydo boʻlganini koʻrsatadi.",
    },
    {
      h: "1-qadam. Maqola turini tanlang",
      figure: {
        kind: "cards",
        title: "Qanday maqola yozish mumkin",
        items: [
          {
            title: "Pilot tadqiqot",
            text: "Kichik tanlanmada birinchi tekshiruv",
            note: "Asosiy variantingiz",
          },
          { title: "Keys", text: "Bitta joriy etishning tahlili", note: "Kontekst muhim" },
          {
            title: "Metodik maqola",
            text: "Yondashuv va birinchi tekshiruv",
            note: "Pedagogika, gumanitar fanlar",
          },
          { title: "Sharh", text: "Ishlarni tizimlashtirish", note: "Oʻz maʼlumotlari kam" },
        ],
      },
      p: [
        "Nima uchun: maqola turi undan nima kutilishini belgilaydi. Pilot tadqiqot samarani isbotlashi shart emas, lekin keyin nimani tekshirishga arzishini halol koʻrsatishi shart.",
      ],
      table: {
        head: ["Tur", "Nima haqida", "Qachon mos keladi"],
        rows: [
          [
            "Pilot tadqiqot",
            "Kichik tanlanmada birinchi tekshiruv",
            "10–20 kishida aprobatsiya: asosiy variantingiz",
          ],
          ["Keys", "Bitta joriy etishning batafsil tahlili", "Bitta jamoa, kontekst muhim"],
          [
            "Metodik maqola",
            "Yondashuv tavsifi va birinchi tekshiruv",
            "Yangi ish usuli, koʻpincha pedagogika va gumanitar fanlarda",
          ],
          [
            "Sharh",
            "Mavzu boʻyicha ishlarni tizimlashtirish",
            "Oʻz maʼlumotlari kam, adabiyot esa koʻp",
          ],
        ],
      },
      rule: "Ishni u qanday boʻlsa, shunday nomlang. 12 ishtirokchi — bu pilot tadqiqot, samaradorlik isboti emas.",
    },
    {
      h: "2-qadam. Adabiyotni protokol boʻyicha qidiring",
      figure: {
        kind: "funnel",
        title: "Keysdagi qidiruv protokoli",
        items: [
          { value: 120, label: "Soʻrovlar boʻyicha topildi" },
          { value: 34, label: "Nomi boʻyicha mos keldi" },
          { value: 12, label: "Annotatsiyasi boʻyicha mos keldi" },
          { value: 10, label: "Toʻliq oʻqildi" },
        ],
      },
      p: [
        "Nima uchun: protokol taqrizchiga siz faqat qulay ishlarni tanlamaganingizni koʻrsatadi. U sizga qidiruvni bir oydan keyin oʻzingiz takrorlash imkonini ham beradi.",
        "Qidiruv protokolini M1 modulidagidek yuriting: qayerda, qanday soʻrovlar bilan, qachon va nima topdingiz. Google Scholar, Semantic Scholar va OpenAlexda, rus tilidagi ishlarni esa eLibrary va CyberLeninkada qidiring. Tanlash mezonlarini oldindan yozing: masalan, yaqin materialdagi soʻnggi 5 yillik empirik ishlar.",
      ],
      rule: "Har bir manbani shaxsan oching va oʻqing. SI havolalarni oʻylab topadi va maqolalarga boshqalarning xulosalarini nisbat beradi.",
    },
    {
      h: "2-qadam. Qayta hikoya qilmang, sintez qiling",
      figure: {
        kind: "matrix",
        title: "A, B va C ishlari nimani oʻlchagan va nima yetishmaydi",
        head: ["Manba", "Vaqt", "Sifat", "Jarayondagi odamlar", "Xatolar xaritasi"],
        rows: [
          { name: "A maqola", cells: ["+", "−", "+", "−"] },
          { name: "B maqola", cells: ["−", "+", "−", "−"] },
          { name: "C maqola", cells: ["−", "−", "+", "?"] },
        ],
        legend:
          "+ oʻrganilgan · − yoʻq · ? noaniq. Manbalar oʻylab topilgan. Boʻsh «Xatolar xaritasi» ustuni — bu boʻshliqning oʻzi.",
      },
      p: [
        "Nima uchun: qayta hikoya maqolalar boʻyicha boradi: «A buni qildi, B buni qildi». Sintez fikr boʻyicha boradi: nima maʼlum, ishlar nimada farq qiladi, nimani hech kim tekshirmagan. Buning uchun jadval kerak.",
      ],
      table: {
        head: ["Manba", "Usul", "Natija", "Cheklov", "RQ bilan bogʻliqlik"],
        rows: [
          [
            "A maqola",
            "Eksperiment, 40 oʻqituvchi",
            "Vaqt 30% ga kam",
            "Ingliz tilidagi matnlar, oʻtkazib yuborishlar oʻlchanmagan",
            "Sifat haqida maʼlumot yoʻq",
          ],
          [
            "B maqola",
            "Toʻplamda modellarni solishtirish",
            "Recall 85% gacha",
            "Odamlar ishtirokisiz",
            "Real ish bilan bogʻliqlik yoʻq",
          ],
          [
            "C maqola",
            "Intervyu, 15 oʻqituvchi",
            "Maslahatlarga ishonchsizlik",
            "Oʻlchovlarsiz",
            "Ehtimoliy uzilishni tushuntiradi",
          ],
        ],
      },
      example:
        "A va B ishlar modellar tekshiruvni tezlashtirishini va koʻp xatolarni topishini koʻrsatadi, lekin ular yo vaqtni, yo sifatni oʻlchaydi va aniq bir maktabning xatolar xaritasini hisobga olmaydi. Aniq xarita oʻqituvchi ishida oʻtkazib yuborishlarga qanday taʼsir qilishi oʻrganilmagan.",
    },
    {
      h: "3-qadam. Natijani takrorlanadigan qiling",
      figure: {
        kind: "formula",
        title: "Eksperimentni takrorlashlari uchun nimani yozish kerak",
        parts: [
          { label: "Model", value: "Nomi va versiyasi" },
          { label: "Sana", value: "Qachon ishga tushirilgan" },
          { label: "Prompt", value: "Toʻliq matn" },
          { label: "Maʼlumotlar", value: "Sintetik toʻplam" },
          { label: "Solishtirish", value: "Baseline" },
        ],
      },
      p: [
        "Nima uchun: modellar doimo yangilanadi. Nomi, versiyasi va sanasisiz eksperimentingizni yarim yildan keyin hatto oʻzingiz ham takrorlay olmaysiz.",
      ],
      table: {
        head: ["Tushuncha", "Nimani anglatadi", "Oʻquv keysida"],
        rows: [
          [
            "Takrorlanuvchanlik",
            "Maʼlumotlar, jarayon va solishtirish takrorlash mumkin boʻladigan tarzda tasvirlangan",
            "Protokol, sintetik ishlar, prompt, model nomi va versiyasi, sana",
          ],
          ["Baseline", "Solishtirish nuqtasi", "Qoʻlda tahlil va modelga umumiy soʻrov"],
          [
            "Ablyatsiya",
            "Komponentni oʻchirib, uning hissasini koʻramiz",
            "Xatolar xaritasisiz prototip",
          ],
          [
            "Kodlash kitobi",
            "Intervyularni kodlash qoidalari",
            "«Ishonchsizlik» mavzusi: taʼrif, misol, qachon qoʻllanmaydi",
          ],
        ],
      },
      rule: "Modellar doimo yangilanadi. Nomi, versiyasi va sanasisiz eksperimentni takrorlab boʻlmaydi.",
    },
    {
      h: "3-qadam. Ablyatsiyani rejalashtiring",
      figure: {
        kind: "bars",
        title: "Keysdagi ablyatsiya: oltin toʻplamda Recall, %",
        groups: [
          {
            label: "Konfiguratsiya",
            bars: [
              { label: "Toʻliq tizim", value: 90, accent: true },
              { label: "Xatolar xaritasisiz", value: 67, accent: true },
              { label: "Anonimlashtirishsiz", value: 93 },
            ],
          },
        ],
      },
      p: [
        "Nima uchun: agar bir nechta blokdan iborat tizim ishlasa, samarani qaysi biri berayotgani noaniq. Bloklarni bittadan oʻchirib, bir xil oltin toʻplamni ishga tushiring.",
      ],
      table: {
        head: ["Konfiguratsiya", "Recall", "Precision", "Xulosa"],
        rows: [
          ["Toʻliq tizim", "90%", "84%", "Solishtirish nuqtasi"],
          ["Xatolar xaritasisiz", "67%", "61%", "Asosiy hissani xatolar xaritasi beradi"],
          [
            "Anonimlashtirishsiz",
            "93%",
            "85%",
            "Anonimlashtirish sifatni deyarli pasaytirmaydi, lekin maʼlumotlarni himoya qiladi",
          ],
        ],
      },
      rule: "Bittadan komponentni va har safar bir xil toʻplamda oʻchiring. Aks holda farqni qaysi blok berganini aytib boʻlmaydi.",
    },
    {
      h: "3-qadam. Validlikka tahdidlarni birinchi boʻlib oʻzingiz ayting",
      figure: {
        kind: "cards",
        title: "Keysdagi validlikka toʻrtta tahdid",
        items: [
          { title: "Ichki", text: "Oʻrganish samarasi", note: "Tartibni almashlab turish" },
          { title: "Tashqi", text: "12 oʻqituvchi, sintetika", note: "Shu guruh uchun xulosa" },
          { title: "Konstrukt", text: "Vaqt ≠ sifat", note: "Himoya metrikasi" },
          { title: "Statistik", text: "Kichik tanlanma", note: "Test va ehtiyotkorlik" },
        ],
      },
      p: [
        "Nima uchun: validlikka tahdidlar — natijani nima buzgan boʻlishi mumkinligi. Agar ularni birinchi boʻlib aytsangiz, taqrizchiga ularni siz uchun topish qiyinroq boʻladi. Koʻp narsani M3 modulida allaqachon koʻrib chiqqansiz.",
      ],
      table: {
        head: ["Tur", "Savol", "Oʻquv keysida", "Nima qilingan"],
        rows: [
          [
            "Ichki",
            "Samarani aynan prototip keltirib chiqardimi?",
            "Oʻrganish samarasi",
            "Tartibni almashlab turish",
          ],
          [
            "Tashqi",
            "Buni boshqalarga koʻchirish mumkinmi?",
            "12 oʻqituvchi, sintetik ishlar",
            "Xulosa shu guruh bilan cheklangan",
          ],
          [
            "Konstrukt",
            "Biz oʻlchamoqchi boʻlgan narsani oʻlchayapmizmi?",
            "Vaqt sifatga teng emas",
            "Oʻtkazib yuborishlar uchun himoya metrikasi",
          ],
          [
            "Statistik",
            "Xulosa uchun maʼlumotlar yetarlimi?",
            "Kichik tanlanma",
            "Statistik test, ehtiyotkor ifodalar",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Kurs artefaktlaridan IMRaD skeletini yigʻing",
      figure: {
        kind: "route",
        title: "Yozish uchun qulay tartib",
        items: [
          { title: "Methods", result: "Nima qilindi", tag: "M3 protokoli" },
          { title: "Results", result: "Faqat faktlar", tag: "M3 hisoboti" },
          { title: "Discussion", result: "Maʼno va chegaralar", tag: "Tahlil, sintez" },
          { title: "Introduction", result: "Boʻshliq va RQ", tag: "M1 pasporti" },
          { title: "Annotatsiya", result: "Hammasi 200 soʻzda", tag: "Oxirida" },
        ],
      },
      p: [
        "Nima uchun: Introduction, Methods, Results, and Discussion — empirik maqolaning standart tuzilmasi. Tartib boʻyicha emas, mana bunday yozish qulay: Methods → Results → Discussion → Introduction → annotatsiya.",
      ],
      table: {
        head: ["Boʻlim", "Qaysi savolga javob beradi", "Kursdan nimani olish kerak"],
        rows: [
          [
            "Introduction",
            "Bu nega muhim, qanday boʻshliq, qanday RQ?",
            "Muammo pasporti, sintez jadvali",
          ],
          [
            "Methods",
            "Nima qilindi va buni takrorlash mumkinmi?",
            "Aprobatsiya protokoli, prototip sxemasi",
          ],
          ["Results", "Nima chiqdi? Faqat faktlar", "Jadvallar va metrikalar, intervyu mavzulari"],
          [
            "Discussion",
            "Bu nimani anglatadi va xulosaning chegaralari qayerda?",
            "Tahlil, cheklovlar, adabiyot bilan solishtirish",
          ],
        ],
      },
      rule: "Maʼlumotlardan kengroq boʻlmagan xulosa: avval faktlar, keyin talqin.",
    },
    {
      h: "4-qadam. SIdan halol foydalaning",
      figure: {
        kind: "contrast",
        title: "Maqola ustidagi ishda SI",
        bad: "Mumkin emas",
        good: "Mumkin",
        rows: [
          ["SIni muallif deb koʻrsatish", "Mantiqdagi zaif joylarni qidirish"],
          ["Matnni tekshirmasdan qoʻyish", "Oʻz matningiz uslubini yaxshilash"],
          ["Havolalarni ochmasdan olish", "Qidiruv soʻrovlarini taklif qilish"],
          ["Maʼlumotlarni «yaxshilash»", "Siz tekshiradigan hisob-kitoblarda yordam berish"],
        ],
      },
      p: [
        "Nima uchun: COPE va koʻpchilik nashriyotlarning pozitsiyasi: SI muallif boʻla olmaydi, chunki u ish uchun javob bermaydi, undan foydalanishni esa oshkor qilish kerak. Jurnal qoidalarini topshirishdan oldin oʻqing: ular turlicha.",
      ],
      table: {
        head: ["Mumkin", "Mumkin emas"],
        rows: [
          ["Mantiq va tuzilmadagi zaif joylarni topish", "SIni muallif deb koʻrsatish"],
          [
            "Matningiz uslubini yaxshilash va tarjima qilish, keyin tekshirish",
            "Yaratilgan matnni tekshirmasdan va oshkor qilmasdan qoʻyish",
          ],
          [
            "Qidiruv soʻrovlarini taklif qilish",
            "Havolalar va iqtiboslarni manbani ochmasdan olish",
          ],
          [
            "Siz qayta tekshiradigan hisob-kitoblarda yordam berish",
            "Maʼlumotlarni oʻylab topish yoki «yaxshilash»",
          ],
        ],
      },
      rule: "Maqola oxirida — SIdan foydalanish haqida bayonot: qaysi vosita, nima uchun va matn uchun masʼuliyatni siz zimmangizga olishingiz.",
    },
    {
      h: "5-qadam. Nashr maydonini tanlang va tekshiring",
      figure: {
        kind: "outcomes",
        title: "Birinchi maqolani qayerga topshirish kerak",
        items: [
          {
            title: "Tekshirilgan jurnal",
            text: "Scopus, WoS yoki Qozogʻiston roʻyxatida bor",
            tone: "go",
          },
          {
            title: "Konferensiya, universitet toʻplami",
            text: "Qayta aloqa va birinchi tajriba",
            tone: "change",
          },
          { title: "«3 kunda» taklifi", text: "Yirtqich jurnal belgisi", tone: "stop" },
        ],
      },
      p: [
        "Nima uchun: yirtqich jurnalga toʻlov — yoʻqotilgan pul va rezyumedagi dogʻ. Tekshiruv 10 daqiqa oladi.",
        "Yirtqich jurnal belgilari: haqiqiy taqrizsiz pullik nashr, bir necha kunda nashr qilishga vaʼda, pochtaga ommaviy takliflar, «hamma narsa haqida» mavzu, aniq kontaktlar va tahririyat hayʼati yoʻqligi. Alohida xavf — klon jurnallar: haqiqiy jurnalni koʻchirib olgan saytlar.",
      ],
      table: {
        head: ["Nimani tekshirish kerak", "Qayerda", "Qanday"],
        rows: [
          [
            "Indekslanish",
            "Scopus Sources, Web of Science Master Journal List",
            "Jurnalni ISSN boʻyicha topish va roʻyxatdagi havola orqali uning saytiga oʻtish",
          ],
          [
            "Qozogʻistonda tan olinishi",
            "Fan va oliy taʼlim sohasidagi vakolatli organ nashrlari roʻyxati",
            "Amaldagi roʻyxatni va universitetingiz talablarini aniqlash",
          ],
          ["Ochiq kirish", "DOAJ", "Jurnal katalogda bor, toʻlov ochiq koʻrsatilgan"],
          [
            "Ishonchlilik",
            "Think. Check. Submit. chek-listi",
            "Topshirishdan oldin savollarga javob berish",
          ],
        ],
      },
      rule: "Birinchi nashr Scopusda boʻlishi shart emas. Konferensiya yoki universitet toʻplami qayta aloqa va tajriba beradi.",
      example:
        "2017-yilda tadqiqotchilar 360 ta jurnalga oʻylab topilgan olima «Anna O. Szust»ning tahririyat hayʼatiga kirish arizasini yuborishdi. Uni 48 ta jurnal qabul qildi, koʻpchiligi yirtqich jurnallar roʻyxatidan edi (Nature, 2017). Yirtqich jurnal maqolalarni u yoqda tursin, hatto muharrirlarini ham tekshirmaydi.",
    },
    {
      h: "5-qadam. Maqolani topshiring va taqrizchilarga javob bering",
      figure: {
        kind: "chain",
        title: "Topshirilgandan keyin qoʻlyozmaning yoʻli",
        start: "Topshirish",
        end: "Nashr",
        items: ["Ilova xati", "Taqriz", "Response letter va tuzatishlar", "Muharrir qarori"],
      },
      p: [
        "Nima uchun: taqriz — hukm emas, tuzatishlar roʻyxati. Deyarli har bir maqola qayta ishlashga qaytariladi va har bir izohga xushmuomala, aniq javob qadrlanadi.",
      ],
      list: [
        "Ilova xati: nimani tadqiq qildingiz, nima yangilik, nega aynan shu jurnal.",
        "CRediT — mualliflarning 14 ta rolidan iborat standart: masalan, konseptuallashtirish, metodologiya, matn yozish. SI rol olmaydi.",
        "Ochiq fan: maqola, maʼlumotlar va kod bir-biriga havola qiladi va versiyalanadi. Zenodo doimiy DOI identifikatorini beradi.",
        "Response letter — taqrizchining har bir izohiga tuzatishni koʻrsatgan holda javob. Rozi boʻlmasangiz, sababini xushmuomalalik bilan tushuntiring.",
      ],
    },
    {
      h: "5-qadam. Nashrdan oldin natijani muhofaza qilish",
      figure: {
        kind: "stages",
        title: "Natija mahsulotga aylansa, tartib",
        here: "Hozir hal qiling",
        current: 0,
        items: [
          { title: "Muhofaza", text: "Ariza yoki nou-xau" },
          { title: "Nashr", text: "Ommaviy oshkor qilish" },
          { title: "Tijoratlashtirish", text: "M5: mahsulot va grantlar" },
        ],
      },
      p: [
        "Nima uchun: maqola — bu ommaviy oshkor qilish. Agar natijani tijoratlashtirishni rejalashtirsangiz, avval muhofaza masalasini hal qiling, keyin nashr qiling.",
        "Ommaviy oshkor qilingandan keyin ixtiroga ariza berish uchun 6 oy qoladi (Qozogʻiston Respublikasining Patent qonuni, 6-modda). Dasturlar va algoritmlarning oʻzi ixtiro hisoblanmaydi, shuning uchun buni universitetning tijoratlashtirish markazi bilan oldindan muhokama qiling. Nashrlar va muhofaza hujjatlari birgalikda ishlaydi: ikkalasi ham texnologiyaning tayyorlik darajasini tasdiqlaydi.",
      ],
      rule: "Tartib: muhofaza → nashr → tijoratlashtirish. Qozogʻistondagi mezonlar va shartlar 18-darsda (M5) koʻrib chiqiladi.",
    },
  ],
  terms: [
    ["Ilmiy hissa", "Yangi tekshiriladigan bilim"],
    ["Boʻshliq", "Mavjud adabiyotda nima yetishmaydi"],
    ["RQ", "Tadqiqot savoli"],
    ["HARKing", "Natijalardan keyin tuzilgan gipoteza — mumkin emas"],
    ["Pilot tadqiqot", "Kichik tanlanmada birinchi tekshiruv"],
    [
      "Adabiyotlar sintezi",
      "Ishlarni bittalab qayta hikoya qilish emas, fikr boʻyicha solishtirish",
    ],
    ["Takrorlanuvchanlik", "Boshqa odam ishni takrorlay oladigan tavsif"],
    ["Ablyatsiya", "Komponent hissasini uni oʻchirib tekshirish"],
    ["Validlikka tahdidlar", "Natijani nima buzgan boʻlishi mumkin"],
    ["Kodlash kitobi", "Intervyularni kodlash qoidalari"],
    ["IMRaD", "Introduction, Methods, Results, and Discussion"],
    ["Yirtqich jurnal", "Haqiqiy taqrizsiz pullik nashr"],
    ["Klon jurnal", "Haqiqiy jurnalni koʻchirib olgan sayt"],
    ["Response letter", "Taqrizchining har bir izohiga tuzatishni koʻrsatgan holda javob"],
    ["CRediT", "Mualliflar rollari"],
    ["COPE", "Nashr etikasi qoʻmitasi"],
  ],
  templates: [
    {
      name: "RQni ifodalash",
      body: "[Aralashuv] [baza]ga nisbatan [sharoit]da [kim] uchun [metrika]ni qanday oʻzgartiradi?",
    },
    { name: "Sintez jadvali", body: "Manba | Usul | Natija | Cheklov | RQ bilan bogʻliqlik" },
    {
      name: "Adabiyot qidiruvi protokoli",
      body: "Sana | Baza (Google Scholar, Semantic Scholar, OpenAlex, eLibrary, CyberLeninka) | Soʻrov | Topildi | Nomi boʻyicha tanlandi | Annotatsiya boʻyicha | Oʻqildi\nTanlash mezonlari: [ishlar turi, yillar, til, material]",
    },
    {
      name: "IMRaD skeleti",
      body: "Introduction: [ahamiyati; nima maʼlum; boʻshliq; RQ va hissa]\nMethods: [ishtirokchilar; materiallar; sxema; prototip, model va versiya; metrikalar; etika]\nResults: [jadvallar; asosiy natija; muvaffaqiyatsizliklar; intervyu mavzulari]\nDiscussion: [RQga javob; adabiyot bilan solishtirish; validlikka tahdidlar; keyin nima]\nOxirida: [SI haqida bayonot; maʼlumotlarning ochiqligi; mualliflar rollari]",
    },
    {
      name: "SIdan foydalanish haqida bayonot",
      body: "Ishni tayyorlashda [maqsad] uchun [vosita, versiya]dan foydalanilgan. Muallif natijani tekshirgan, tuzatishlar kiritgan va nashr mazmuni uchun toʻliq javobgar.",
    },
    {
      name: "Response letter",
      body: "Taqrizchi izohi: [iqtibos]\nNima qilindi: [tuzatish yoki nega oʻzgartirilmagani haqida asos]\nQayerda: [boʻlim, sahifa]",
    },
    {
      name: "Prompt: qattiqqoʻl taqrizchi",
      body: "Sen jurnalning qattiqqoʻl taqrizchisisan. Mana maqola skeleti: [matn] va sintez jadvali: [jadval].\nXulosa qayerda maʼlumotlardan kengroq ekanini, boʻshliq qayerda asoslanmaganini va validlikka qaysi tahdidlar aytilmaganini top. Faqat shu matnga tayan va manbalarni oʻylab topma. Maqtama, faqat muammolarni sanab oʻt.",
    },
  ],
  practice: {
    title: "Maqola skeleti",
    minutes: 60,
    steps: [
      "1-qadam. Shablon boʻyicha hissa, boʻshliq va 1 ta RQni ifodalang. (10 daq)",
      "2-qadam. Birinchi 5 ta manbani toping (Google Scholar, Semantic Scholar), qidiruv protokolini yuriting. (15 daq)",
      "2-qadam. Ular uchun sintez jadvalini toʻldiring: manba | usul | natija | cheklov | RQ bilan bogʻliqlik. (10 daq)",
      "3-qadam. Ablyatsiyani rejalashtiring: qaysi komponentni oʻchirasiz va nimani solishtirasiz. (5 daq)",
      "4-qadam. Har bir boʻlimga 3–5 tadan tezis bilan IMRaD skeletini yozing. (15 daq)",
      "5-qadam. 2 ta nashr maydonini tanlang, ularni Scopus yoki Web of Science boʻyicha va yirtqichlik belgilariga tekshiring. (5 daq)",
    ],
    deliverable:
      "RQ + qidiruv protokoli + boshlangan sintez jadvali + ablyatsiya rejasi + IMRaD skeleti + nashr maydoni tanlovi.",
  },
  homework: [
    "2-qadam. Manbalarni 10 taga yetkazing, har birini shaxsan oching va sintez jadvalini tugating.",
    "3-qadam. Oltin toʻplamda ablyatsiyani oʻtkazing va natijani jadval qilib yozing.",
    "4-qadam. Methods boʻlimining qoralamasini yozing: uning katta qismi aprobatsiya protokolida allaqachon bor.",
  ],
  checklist: [
    "Hissa mahsulot tavsifi sifatida emas, yangi bilim sifatida ifodalangan.",
    "RQda solishtirish bor va maʼlumotlaringiz unga javob bera oladi.",
    "Kamida 10 ta manba va har biri shaxsan ochilgan.",
    "Sintez jadvali maqolalarni qayta hikoya qilmaydi, boʻshliqni koʻrsatadi.",
    "Foydalanilgan modelning nomi, versiyasi va sanasi koʻrsatilgan.",
    "Validlikka tahdidlar aytilgan va xulosa maʼlumotlardan kengroq emas.",
    "Nashr maydoni roʻyxatlar va chek-list boʻyicha tekshirilgan, SI haqidagi bayonot tayyorlangan.",
    "Nashrdan oldin natijani muhofaza qilish kerakmi, hal qilingan.",
  ],
  mistakes: [
    "Hissa oʻrniga mahsulotni tasvirlash: «biz ilova yaratdik».",
    "Sintez oʻrniga maqolalarni bittalab qayta hikoya qilish.",
    "SIdan olingan havolalarni ochmasdan olish.",
    "Savolni olingan natijaga moslashtirib, uni dastlabki savol sifatida koʻrsatish.",
    "12 kishidagi pilot tadqiqotni samaradorlik isboti deb atash.",
    "Model versiyasini koʻrsatmaslik: eksperiment takrorlab boʻlmaydigan boʻlib qoladi.",
    "Jurnalni roʻyxatlar boʻyicha tekshirmasdan pul toʻlash. Saytga Scopusdagi havola orqali oʻtgan maʼqul: klonlar haqiqiy jurnallarga oʻxshaydi.",
  ],
  quiz: [
    {
      q: "Ablyatsiya nima uchun kerak?",
      options: [
        "Modelni tezlashtirish uchun",
        "Maqolani qisqartirish uchun",
        "Aniq bir komponentning hissasini koʻrsatish uchun",
      ],
      correct: 2,
      why: "Komponentni oʻchirish samarani aynan u berishini koʻrsatadi.",
    },
    {
      q: "Bulardan qaysi biri ilmiy hissa?",
      options: [
        "Aniq qoidalar umumiy soʻrovga nisbatan oʻtkazib yuborishlar ulushini kamaytiradi",
        "Biz oʻqituvchilar uchun qulay ilova yaratdik",
        "Prototip nashr qilingan va havola orqali ishlaydi",
      ],
      correct: 0,
      why: "Hissa — yangi tekshiriladigan bilim. Qolganlari mahsulotni tasvirlaydi.",
    },
    {
      q: "Qaysi tadqiqot savoli yaxshiroq?",
      options: [
        "SIdan yurisprudensiyada foydalanish mumkinmi?",
        "Matnni anonimlashtirish yechimlarni tahlil qilishda Recallga qanday taʼsir qiladi?",
        "Hozir qaysi model eng yaxshi?",
      ],
      correct: 1,
      why: "Savol aniq, metrikasi tushunarli va maʼlumotlar unga javob bera oladi.",
    },
    {
      q: "Gipoteza natijalardan keyin ifodalangan va dastlabki gipoteza sifatida koʻrsatilgan. Bu nima deb ataladi?",
      options: ["Ablyatsiya", "Takrorlanuvchanlik", "HARKing"],
      correct: 2,
      why: "Bu mumkin boʻlmagan moslashtirish. Sanasi bor protokol undan sizni ham, oʻquvchini ham himoya qiladi.",
    },
    {
      q: "Natija nega shunday chiqqanini tushuntirish IMRaDning qaysi boʻlimiga kiradi?",
      options: ["Methods", "Discussion", "Results"],
      correct: 1,
      why: "Resultsda faqat faktlar. Talqin va cheklovlar — Discussionda.",
    },
    {
      q: "SIni maqola hammuallifi sifatida koʻrsatish mumkinmi?",
      options: [
        "Yoʻq: u ish uchun javob bermaydi, undan foydalanishni esa oshkor qilish kerak",
        "Ha, agar u matnning yarmidan koʻpini yozgan boʻlsa",
        "Ha, agar jurnal bu haqda soʻramasa",
      ],
      correct: 0,
      why: "Bu COPE va koʻpchilik nashriyotlarning pozitsiyasi. Masʼuliyat mualliflarda qoladi.",
    },
    {
      q: "Pochtaga taklif keldi: 3 kunda nashr, toʻlov darhol. Nima qilish kerak?",
      options: [
        "Taklif amal qilayotganda toʻlash",
        "SIdan jurnal ishonchlimi deb soʻrash va topshirish",
        "Buni yirtqichlik belgisi deb hisoblash va jurnalni roʻyxatlar boʻyicha tekshirish",
      ],
      correct: 2,
      why: "Haqiqiy taqriz 3 kunda oʻtmaydi, jurnal esa klon boʻlib chiqishi mumkin edi.",
    },
    {
      q: "Siz patent olmoqchisiz va maqolani topshirishga allaqachon tayyorsiz. Avval nima qilish kerak?",
      options: [
        "Muhofaza masalasini hal qilish: nashrdan keyin ariza uchun 6 oy qoladi",
        "Nashr qilish: patentni istalgan vaqtda olish mumkin",
        "Natijalarni taqrizchilardan yashirish",
      ],
      correct: 0,
      why: "Maqola — ommaviy oshkor qilish. Ariza berish uchun imtiyozli muddat 6 oy bilan cheklangan.",
    },
  ],
};
