import type { Lesson } from "../types";

export const lesson3: Lesson = {
  id: "m1-l3",
  num: 3,
  title: "Yangilik, huquqlar va gipoteza",
  hours: 2,
  goal: "Tekshiriladigan yangilikni hamda bazaviy qiymat va rad etish mezoniga ega gipotezani ifodalash.",
  outcome:
    "Yangilik haqidagi bayonot, gipoteza, metrikalar jadvali — tayyor Muammo pasporti (10 ball).",
  theory: [
    {
      h: "Bu dars nima uchun: dalilni chiroyli soʻzlardan qanday ajratish",
      figure: {
        kind: "bars",
        title: "Psixologiya boʻyicha 100 ta tadqiqot takrorlandi",
        caption:
          "Open Science Collaboration, Science, 2015. Statistik ahamiyatli natijaga ega ishlar ulushi.",
        groups: [
          {
            label: "Ahamiyatli natija",
            bars: [
              { label: "Asl ishlarda", value: 97 },
              { label: "Takrorlarda", value: 36, accent: true },
            ],
          },
        ],
      },
      p: [
        "Sizda allaqachon muammo va analoglar xaritasi bor. Endi uchta savolga javob berish kerak: siz aslida nimangiz bilan farq qilasiz, natija kimga tegishli va yechim ishlaganini qanday bilasiz. Oldindan yozib qoʻyilgan raqamlarsiz deyarli har qanday natijani muvaffaqiyat deb atash mumkin.",
        "Bu faqat startaplarning muammosi emas. Open Science Collaboration loyihasida (Science jurnali, 2015) psixologiya boʻyicha 100 ta tadqiqot takrorlandi: asl ishlarda statistik ahamiyatli natija 97% hollarda boʻlgan, takrorlarda esa atigi 36% hollarda. Sabablar turlicha, lekin xulosa umumiy: bitta taʼsirli natija hali dalil emas.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "«Biz noyobmiz»",
            "Farqni koʻrsatib yoki tekshirib boʻlmaydi",
            "Yangilikning uchta tekshiruvi",
          ],
          [
            "Huquqlar oxirida esga olinadi",
            "Himoya yoki shartnoma oldidan kod yoki maʼlumotlardan foydalanib boʻlmasligi maʼlum boʻladi",
            "Huquqlar haqida 3 qator",
          ],
          [
            "Boshlangʻich nuqta yoʻq",
            "«Tezroq boʻldi», lekin avval qanday boʻlgani nomaʼlum",
            "Baseline oʻlchovi",
          ],
          [
            "Birini boshqasi hisobiga yaxshiladik",
            "Raqam oʻsadi, sifat esa tushadi",
            "Asosiy va himoya metrikalari",
          ],
          [
            "Xulosa natijaga moslashtirildi",
            "Eksperimentdan keyin gipoteza qaytadan ifodalanadi",
            "Oldindan yozib qoʻyilgan rad etish mezoni",
          ],
        ],
      },
      rule: "Eksperimentdan oldin yozilgan raqam undan keyin tushuntirilgan raqamdan halolroq.",
      example:
        "Wells Fargo: xodimlarga qatʼiy sotuv rejalari qoʻyilgan va ular mijozlarning roziligisiz yashirincha hisob ochishni boshlashgan. 2016-yilda AQSh regulyatorlari bankni 185 mln dollar jarimaga tortdi. Gap ruxsatsiz ochilgan boʻlishi mumkin boʻlgan 2 milliondan ortiq hisob va karta haqida edi; 5 300 ga yaqin xodim ishdan boʻshatildi. Sotuv koʻrsatkichi oʻsdi, mijozlar esa jabr koʻrdi: faqat bitta raqam muhim boʻlganda shunday boʻladi.",
    },
    {
      h: "Yangilik, huquqlar, baseline va gipoteza nima",
      figure: {
        kind: "formula",
        title: "Dalil nimalardan tarkib topadi",
        parts: [
          { label: "Yangilik", value: "Nimangiz bilan farq qilasiz" },
          { label: "Huquqlar", value: "Nimadan foydalanish mumkin" },
          { label: "Baseline", value: "Hozir qanday" },
          { label: "Gipoteza", value: "Nima va nega oʻzgaradi" },
          { label: "Rad etish mezoni", value: "Qachon xatoni tan olamiz" },
          { label: "Muammo pasporti", value: "Hammasi bitta hujjatda" },
        ],
      },
      p: [
        "Bu darsda bir nechta yangi tushuncha paydo boʻladi. Ularning barchasi bitta savolga javob beradi: yechimingiz nimasi bilandir farq qilishini va haqiqatan yordam berishini qanday isbotlash mumkin.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Oʻquv yangiligi",
            "Topilgan analoglardan asoslangan farq",
            "Odatiy usulni nega oʻzgartirish kerakligini koʻrsatadi",
          ],
          [
            "Natijaga boʻlgan huquqlar",
            "Kod va maʼlumotlar kimga tegishli va nimadan foydalanish mumkin",
            "Nashr va shartnomadan oldin xavflarni bartaraf etadi",
          ],
          ["Metrika", "Oʻlchash mumkin boʻlgan koʻrsatkich", "«Yaxshiroq»ni raqamga aylantiradi"],
          ["Baseline", "Yechimingizgacha boʻlgan metrika qiymati", "Boshlangʻich nuqtani beradi"],
          [
            "Gipoteza",
            "Tekshiriladigan tasdiq: nima va nega oʻzgaradi",
            "Umidni eksperimentga aylantiradi",
          ],
          [
            "Rad etish mezoni",
            "Xato qilganingizni tan oladigan chegara",
            "Xulosani moslashtirishga yoʻl qoʻymaydi",
          ],
          [
            "Muammo pasporti",
            "Modulning 1–2 sahifalik yakuniy hujjati",
            "Dalillarni yigʻadi; 10 ball",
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
          {
            title: "Nimangiz bilan farq qilasiz",
            result: "Yangilik haqidagi bayonot",
            tag: "20 daq",
          },
          { title: "Natija kimga tegishli", result: "Huquqlar haqida 3 qator", tag: "5 daq" },
          { title: "Ish hozir qanday ketyapti", result: "Baseline oʻlchovi", tag: "15 daq" },
          { title: "Raqamlar va xato sharti", result: "Gipoteza va metrikalar", tag: "10 daq" },
          { title: "Hammasi bitta hujjatga", result: "Pasport qoralamasi", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda siz oq dogʻni tekshiriladigan vaʼdaga aylantirasiz va modulning yakuniy hujjatini yigʻasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          [
            "1",
            "Nimangiz bilan farq qilishingizni topib yozasiz",
            "20 daqiqa",
            "Yangilik haqidagi bayonot",
          ],
          [
            "2",
            "Natija kimga tegishli va nimadan foydalanish mumkinligini aniqlaysiz",
            "5 daqiqa",
            "Huquqlar haqida 3 qator",
          ],
          [
            "3",
            "Ish hozir qanday ketayotganini oʻlchashga tayyorlanasiz",
            "15 daqiqa",
            "Tayyorlangan baseline oʻlchovi",
          ],
          [
            "4",
            "Raqamlar va u notoʻgʻri boʻladigan shart bilan gipoteza yozasiz",
            "10 daqiqa",
            "Gipoteza va metrikalar jadvali",
          ],
          ["5", "Hammasini bitta hujjatga yigʻasiz", "10 daqiqa", "Muammo pasporti qoralamasi"],
        ],
      },
      rule: "Uyda oʻlchov oʻtkazasiz, raqamlarni aniqlashtirasiz va Pasportni topshirasiz: 10 ball, 2-hafta.",
    },
    {
      h: "1-qadam. Nima yangilik hisoblanishini tushuning",
      figure: {
        kind: "venn",
        title: "Yangilik — uchta tekshiruvdan oʻtgan joyda",
        center: "Yangilik",
        items: [
          { title: "Farq", text: "Matritsadan qaysi analoglar buni qilmasligi koʻrinadi" },
          { title: "Ahamiyat", text: "Kamida 2 ta respondent buni muhim deb atagan" },
          {
            title: "Tekshiriluvchanlik",
            text: "M3 aprobatsiyasida buni oʻlchash yoki koʻrsatish mumkin",
          },
        ],
      },
      p: [
        "Nima uchun: «noyob» va «innovatsion» soʻzlari hech narsani isbotlamaydi. Yangilik insonga odatiy usulni nega oʻzgartirish kerakligini tushuntiradi.",
        "Bu jahon kashfiyoti emas, balki analoglardan asoslangan va tekshiriladigan farq. U 3 ta tekshiruvdan oʻtishi kerak:",
      ],
      list: [
        "Farq: matritsangizdan qaysi analoglar buni qilmasligi koʻrinadi.",
        "Ahamiyat: kamida 2 ta respondent buni muhim deb atagan.",
        "Tekshiriluvchanlik: M3 aprobatsiyasida buni oʻlchash yoki koʻrsatish mumkin.",
      ],
      table: {
        head: ["Bu yangilik emas", "Nega"],
        rows: [
          ["«Neyrotarmoqdan foydalanamiz»", "Bu vosita va undan deyarli hamma foydalanadi"],
          ["«Qulay interfeys»", "Aynan nima va qanchalik qulayroq ekani noaniq"],
          ["«Dunyoda birinchi»", "Isbotlab boʻlmaydi: siz faqat topganingizni bilasiz"],
          ["«Analoglardan aniqroq»", "Raqamlar va taqqoslash bazasisiz bu shunchaki soʻzlar"],
        ],
      },
    },
    {
      h: "1-qadam. Yangilik turini tanlang",
      figure: {
        kind: "contrast",
        title: "Baland soʻzlar oʻrniga — yangilik turi",
        bad: "Kuchli eshitiladi",
        good: "Keysdagi yangilik turi",
        rows: [
          [
            "«Neyrotarmoqdan foydalanamiz»",
            "Yangi usul: tanqidchi-agent xato sababini qayta tekshiradi",
          ],
          ["«Dunyoda birinchi»", "Yangi cheklov: model ismlar va sinflarni olmaydi"],
          ["«Analoglardan aniqroq»", "Yangi sifat: oʻtkazib yuborishlar kamroq, oʻlchov kerak"],
          [
            "«Hammasi bittada»",
            "Yangi kombinatsiya: qadamma-qadam tahlil + xatolar xaritasi + anonimlashtirish",
          ],
        ],
      },
      p: [
        "Nima uchun: tur farq aynan nimadan iboratligini koʻrsatadi va uni qanday tekshirishni maslahat beradi. Yangi kombinatsiya yangi sifatdan boshqacha tekshiriladi.",
        "Odatda 1–2 tur yetarli. Kuchliroq eshitiladiganlarini emas, oq dogʻingizdan kelib chiqadiganlarini tanlang.",
      ],
      table: {
        head: ["Tur", "Farq nimada", "Misol"],
        rows: [
          [
            "Yangi soha",
            "Maʼlum usul u yoʻq boʻlgan sohada",
            "Mulohazalarni qadamma-qadam tahlil qilish — fizika va kimyo masalalari uchun",
          ],
          [
            "Yangi kombinatsiya",
            "Analoglarda yoʻq bogʻlanma",
            "Mulohazani qadamma-qadam tahlil qilish + xatolar xaritasi + anonimlashtirish",
          ],
          [
            "Yangi segment",
            "Qamrab olinmagan guruh: til, mintaqa, hajm",
            "Metodisti yoʻq maktablar uchun rus va qozoq tillaridagi yechimlar",
          ],
          [
            "Yangi usul",
            "Boshqacha ishlov berish usuli",
            "Agent xatoni topadi, tanqidchi-agent uning sababini qayta tekshiradi",
          ],
          [
            "Yangi sifat",
            "Oʻlchanadigan mezon boʻyicha sezilarli darajada yaxshiroq",
            "Xuddi shu vaqtda kamroq oʻtkazib yuborish; oʻlchov kerak",
          ],
          [
            "Yangi cheklov",
            "Analoglar ishlay olmaydigan joyda ishlaydi",
            "Model oʻquvchilar ismlari va sinflarini olmaydi",
          ],
        ],
      },
    },
    {
      h: "1-qadam. Yangilik haqidagi bayonotni yozing",
      figure: {
        kind: "formula",
        title: "Yangilik haqidagi bayonot formulasi",
        parts: [
          { label: "Kimdan farq qilamiz", value: "Qoʻlda tahlil va SI-chatlar" },
          { label: "Bizning yechim", value: "Sababni xatolar xaritasi boʻyicha, ismlarsiz topadi" },
          { label: "Bu nima beradi", value: "Tahlil kamroq vaqt oladi" },
          { label: "Nima bilan tasdiqlanadi", value: "Matritsa, protokol, M3 oʻlchovi" },
        ],
      },
      p: [
        "Nima uchun: bayonot farqni samara va dalillar bilan bogʻlashga majbur qiladi. Agar bogʻlab boʻlmasa, hozircha yangilik yoʻq.",
        "Hozircha yangilik faqat eʼlon qilingan. Dalil uch qismdan tarkib topadi va oxirgisi faqat M3 modulida paydo boʻladi.",
      ],
      list: [
        "Qidiruv protokoli halol qidirganingizni koʻrsatadi.",
        "Matritsa topilgan analoglardan farqni koʻrsatadi.",
        "Aprobatsiyadagi oʻlchov farq samara berishini koʻrsatadi.",
      ],
      rule: "«Dunyoning hech bir joyida» emas, «topilgan analoglar orasida» deb yozing.",
      example:
        "«Qoʻlda tahlil va umumiy SI-chatlardan farqli oʻlaroq, bizning yechim xato sababini tipik xatolar xaritasi boʻyicha aniqlaydi va modelga faqat ismlar va sinflarsiz anonimlashtirilgan matnni uzatadi, bu oʻquvchilar maʼlumotlarini oshkor qilmasdan tahlil vaqtini qisqartirish imkonini beradi; bu 6 ta analog matritsasi va qidiruv protokoli bilan tasdiqlanadi hamda aprobatsiyadagi oʻlchov bilan tekshiriladi».",
    },
    {
      h: "2-qadam. Huquqlar masalasini hal qiling",
      figure: {
        kind: "contrast",
        title: "Huquqlar: nima xavfli va nima qilish kerak",
        bad: "Xavf",
        good: "Hozir nima qilish kerak",
        rows: [
          ["Qoidalar va promptlar ochiq repozitoriyda", "Nou-xauni yopiq repozitoriyda saqlang"],
          ["Yopiq mahsulotda GPL-kutubxona", "Litsenziyalari bilan komponentlar roʻyxati"],
          [
            "Ixtiro haqida ariza berishdan oldin aytib qoʻydingiz",
            "Avval maslahat, keyin taqdimot",
          ],
          ["Kim nima qilgani koʻrinmaydi", "Git tarixi va SI bilan ishlash jurnali"],
        ],
      },
      p: [
        "Nima uchun: kod, maʼlumotlar va SI bilan ishlash natijasi sizga tegishli boʻlmasligi yoki shartlarga ega boʻlishi mumkin. Bunday cheklovlarni nashrdan keyin yoki shartnoma oldidan emas, hozir aniqlash arzonroq.",
        "Huquqlar masalasini himoyada yoki birinchi shartnoma oldidan emas, hozir hal qilish osonroq. Quyida — 2026-yil noyabr holatiga Qozogʻiston normalari: «Mualliflik huquqi va turdosh huquqlar toʻgʻrisida»gi, «Sunʼiy intellekt toʻgʻrisida»gi qonunlar va Patent qonuni. Bu yoʻl-yoʻriq, yuridik maslahat emas.",
      ],
      table: {
        head: ["Nima", "Bu qanday ishlaydi", "Nima qilish kerak"],
        rows: [
          [
            "Gʻoya va usul",
            "Mualliflik huquqi ularga tatbiq etilmaydi (mualliflik huquqi toʻgʻrisidagi qonun, 6-modda)",
            "Gʻoyani emas, amalga oshirish, maʼlumotlar va tajribani himoya qiling",
          ],
          [
            "Dastur va maʼlumotlar bazasi",
            "Huquq yaratilgan paytdan boshlab paydo boʻladi, roʻyxatdan oʻtkazish shart emas (oʻsha yerda, 7, 9-moddalar). Maʼlumotlarni davlat reyestriga ixtiyoriy ravishda kiritish mumkin",
            "Git tarixini saqlang: u kodni kim va qachon yaratganini koʻrsatadi",
          ],
          [
            "SI bilan ishlash natijasi",
            "Faqat insonning ijodiy hissasi boʻlgandagina muhofaza qilinadi; ijodiy promptlar ham muhofaza qilinadi (SI toʻgʻrisidagi qonun, 23-modda). Amaliyot endigina shakllanmoqda",
            "Jurnal yuriting: nimani siz hal qildingiz, nimani agent yaratdi, nimani tekshirib, oʻzgartirdingiz",
          ],
          [
            "Xizmat ishi",
            "Agar bu xizmat vazifalari yoki ish beruvchining topshirigʻi boʻlsa, shartnomada boshqacha koʻrsatilmagan boʻlsa, mulkiy huquqlar unga tegishli (mualliflik huquqi toʻgʻrisidagi qonun, 14-modda)",
            "Mehnat shartnomasini tekshiring, zarur boʻlsa, yozma kelishib oling",
          ],
          [
            "Patent",
            "Dasturlar va algoritmlar oʻz-oʻzicha ixtiro hisoblanmaydi. Ommaviy oshkor qilingandan keyin ixtiroga ariza berish uchun 6 oy bor (Patent qonuni, 6-modda)",
            "Patent haqida oʻylayapsizmi — avval maslahat, keyin taqdimot",
          ],
          [
            "Nou-xau",
            "Sir boʻlib qolguncha muhofaza qilinadi",
            "Qiymatingiz mujassam boʻlgan qoidalar, promptlar va maʼlumotlarni ochiq repozitoriyga joylamang",
          ],
          [
            "Begona komponentlar",
            "MIT va Apache-2.0 bildirishnomalar saqlanganda deyarli hammasiga ruxsat beradi; GPL va AGPL kodingizni ochishni talab qilishi mumkin. Maʼlumotlar va APIning oʻz shartlari bor",
            "Kutubxonalar, maʼlumotlar va servislarni ularning litsenziyalari va shartlari bilan birga yozib chiqing",
          ],
        ],
      },
      rule: "Pasportda 3 qator yetarli: huquqlar kimga tegishli, qaysi begona komponentlardan qanday shartlarda foydalanasiz, qanday maʼlumotlarni olasiz va ulardan foydalanish mumkinmi.",
    },
    {
      h: "3-qadam. Hozirgi holatni oʻlchang (baseline)",
      figure: {
        kind: "equation",
        title: "Keysdagi baseline",
        caption: "2 oʻqituvchi × 3 toʻplam; tarqoqlik 35–51 daqiqa.",
        ops: ["÷", "≈"],
        items: [
          { value: "257 daq", label: "6 ta oʻlchov yigʻindisi" },
          { value: "6", label: "oʻlchov" },
          { value: "43 daq", label: "toʻplamga oʻrtacha" },
        ],
      },
      p: [
        "Nima uchun: boshlangʻich nuqtasiz yaxshiroq boʻlganini aytib boʻlmaydi. Metrika — oʻlchash mumkin boʻlgan koʻrsatkich, masalan, ishlar toʻplamiga ketgan daqiqalar.",
        "Baseline — yechimingizgacha boʻlgan metrika qiymati. Usiz samarani isbotlab boʻlmaydi. Intervyudagi raqamlar bunga yaramaydi: bu soʻzdan olingan baho, uni oʻlchov bilan tekshirish kerak.",
      ],
      list: [
        "Sintetik yoki anonimlashtirilgan maʼlumotlarda 3 ta bir xil topshiriq tayyorlang. Sifatni oʻlchash uchun xatolarni oldindan joylashtiring va kalit tuzing.",
        "Kamida 2 kishidan topshiriqlarni odatiy usulda bajarishni soʻrang. Hammada sharoit bir xil, yordam berish mumkin emas.",
        "Har bir topshiriqqa ketgan vaqtni qayd eting va natijani kalit bilan solishtiring.",
        "Barcha qiymatlar, oʻrtacha, tarqoqlik (min–max) va ishtirokchilar sonini yozing.",
      ],
      rule: "2 kishi dalil emas, moʻljal beradi. Tanlanma hajmini koʻrsating. M3 aprobatsiyasida ishtirokchilar 10–20 nafar boʻladi.",
      example:
        "2 oʻqituvchi × 3 toʻplam = 6 ta oʻlchov: 38, 42, 47, 35, 44, 51 daqiqa. Oʻrtacha 43 daqiqa, tarqoqlik 35–51. Ishlarga mulohazalarda 30 ta xato joylashtirilgan, 4 holatda (13%) sabab topilmagan. Intervyuda 40 daqiqa atrofida deyilgan edi: oʻlchov bahoni aniqlashtirdi va tarqoqlikni koʻrsatdi.",
    },
    {
      h: "4-qadam. Gipoteza yozing: 5 ta majburiy qism",
      figure: {
        kind: "formula",
        title: "Gipotezaning 5 qismi",
        parts: [
          { label: "Yechim va adresat", value: "Matematika oʻqituvchilari uchun agent" },
          { label: "Metrika", value: "Ishlar toʻplamiga ketadigan vaqt" },
          { label: "Baza va maqsad", value: "43 → 26 daqiqa" },
          { label: "Mexanizm", value: "Agent xatolarni oldindan belgilab qoʻyadi" },
          { label: "Rad etish mezoni", value: "> 34 daqiqa yoki > 13% oʻtkazib yuborish" },
        ],
      },
      p: [
        "Nima uchun: gipoteza umidni tekshiruvga aylantiradi. Faylasuf Karl Popper ilmiy tasdiqning belgisi uni rad etish imkoniyati deb hisoblagan: shuning uchun gipotezada siz xatoni tan oladigan shart bor.",
        "Gipoteza — rad etish mumkin boʻlgan tasdiq. Bu yerda yechimni endi nomlaymiz: Problem Statement muammoni tasvirlagan, gipoteza esa uni hal qilish usulingizni tasvirlaydi. «Agent vaqtni tejaydi» — gipoteza emas: unda na baza, na maqsad, na xatoni tan oladigan shart bor.",
      ],
      table: {
        head: ["Qism", "Savol", "Oʻquv keysida"],
        rows: [
          [
            "Yechim va adresat",
            "Nima va kim uchun?",
            "Matematika oʻqituvchilari uchun yechimlarni tahlil qiluvchi agent",
          ],
          ["Metrika", "Nima oʻzgaradi?", "Bitta ishlar toʻplamini tahlil qilish vaqti"],
          [
            "Baza va maqsad",
            "Qaysi qiymatdan qaysi qiymatga?",
            "43 daqiqadan 26 daqiqagacha, oʻtkazib yuborishlar 13% dan oshmaydi",
          ],
          [
            "Mexanizm",
            "Bu nega ishlaydi?",
            "Agent qadamni, xato sababini va keyingi topshiriqni oldindan belgilaydi, oʻqituvchi faqat shuni tekshiradi",
          ],
          [
            "Rad etish mezoni",
            "Xato qilganingizni nima koʻrsatadi?",
            "Vaqt 34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp",
          ],
        ],
      },
      example:
        "«Biz ishonamizki, matematika oʻqituvchilari uchun yechimlarni tahlil qiluvchi agent ishlar toʻplamini tahlil qilishni 43 daqiqadan 26 daqiqagacha qisqartiradi, bunda oʻtkazib yuborishlar ulushi 13% dan oshmaydi, chunki u qadamni, xato sababini va keyingi topshiriqni oldindan belgilaydi va oʻqituvchiga faqat shuni tekshirish qoladi. Agar oʻrtacha vaqt 34 daqiqadan koʻp boʻlib qolsa yoki oʻtkazib yuborishlar 13% dan oshsa, gipoteza notoʻgʻri».",
    },
    {
      h: "4-qadam. Metrikalarni tanlang: bitta asosiy va himoya metrikalari",
      figure: {
        kind: "cards",
        title: "Bitta asosiy metrika va himoya metrikalari",
        items: [
          { title: "Asosiy: vaqt", text: "Loyiha shu uchun qilinadi", note: "43 → ≤ 26 daq" },
          {
            title: "Himoya: sifat",
            text: "Yomonlashmasligi kerak",
            note: "Oʻtkazib yuborish ≤ 13%",
          },
          {
            title: "Himoya: xavfsizlik",
            text: "Yomonlashmasligi kerak",
            note: "Soʻrovlarda 0 ta ism va sinf",
          },
        ],
      },
      p: [
        "Nima uchun: odamlar va tizimlar oʻlchanadigan narsani yaxshilaydi. Himoya metrikalari muvaffaqiyatni sifat yoki xavfsizlik evaziga sotib olishga yoʻl qoʻymaydi.",
        "Bitta raqamni boshqasi hisobiga yaxshilash oson: vaqt qisqardi, oʻtkazib yuborishlar esa koʻpaydi. Shuning uchun loyiha shu uchun qilinadigan bitta asosiy metrikani va yomonlashmasligi kerak boʻlgan 1–2 ta himoya metrikasini tanlang. Qabul qilinish va narxni, agar ular loyihangiz uchun muhim boʻlsa, qoʻshing.",
      ],
      table: {
        head: ["Tur", "Keysdagi metrika", "Baza", "Maqsad", "Qanday oʻlchash"],
        rows: [
          [
            "Samaradorlik (asosiy)",
            "Ishlar toʻplamiga ketadigan vaqt",
            "43 daq (35–51)",
            "≤ 26 daq",
            "Sintetik ishlarda taymer",
          ],
          [
            "Sifat (himoya)",
            "Oʻtkazib yuborilgan xato sabablari",
            "13% (30 tadan 4 tasi)",
            "≤ 13%",
            "Joylashtirilgan xatolar kaliti bilan solishtirish",
          ],
          [
            "Xavfsizlik (himoya)",
            "Modelga soʻrovlardagi ismlar va sinflar",
            "—",
            "0 holat",
            "Soʻrovlar jurnalini tanlab tekshirish",
          ],
          [
            "Qabul qilinish",
            "Yordamchidan eslatmasiz yana foydalangan ishtirokchilar ulushi",
            "—",
            "≥ 60%",
            "Aprobatsiyadan keyingi foydalanish jurnali",
          ],
          [
            "Narx",
            "Toʻplamni tahlil qilish narxi",
            "≈ 3 600 ₸",
            "≤ 2 300 ₸",
            "Daqiqalar × soatiga 5 000 ₸ stavka + API uchun hisob",
          ],
        ],
      },
    },
    {
      h: "4-qadam. Maqsad va rad etish mezonini hisoblang",
      figure: {
        kind: "outcomes",
        title: "Aprobatsiya nimani koʻrsatadi",
        caption:
          "Maqsad: 43 − 17 = 26 daqiqa (agent 28 daqiqalik qidiruvning 60% ini olib qoʻyadi). 34 daqiqa chegarasi: 20% dan kam tejash oʻzini oqlamaydi.",
        items: [
          {
            title: "Gipoteza tasdiqlandi",
            text: "≤ 26 daqiqa va oʻtkazib yuborish ≤ 13%",
            tone: "go",
          },
          { title: "Qisman samara", text: "27–34 daqiqa: farqni tushuntiring", tone: "change" },
          {
            title: "Gipoteza rad etildi",
            text: "> 34 daqiqa yoki oʻtkazib yuborish > 13%: bu halol natija",
            tone: "stop",
          },
        ],
      },
      p: [
        "Nima uchun: havodan olingan maqsad hech narsani tekshirmaydi, eksperimentdan keyin oʻylab topilgan chegara esa har qanday natijani oqlaydi.",
        "Maqsad havodan olinmaydi, mexanizmdan hisoblanadi. Keysda xatoli qadam va uning sababini qidirishga 43 daqiqadan 28 daqiqasi ketadi. Agar agent bu qismning taxminan 60% ini, yaʼni 17 daqiqani olib qoʻysa, 26 daqiqa qoladi.",
        "Rad etish mezoni — undan oʻtganda yechimni joriy etishga arzimaydigan chegara. Uni eksperimentdan oldin yozing va sanasini qayd eting, masalan, Gitdagi kommit bilan: eksperimentdan keyin har qanday natijani muvaffaqiyat deb tushuntirish oson. Keysda 20% dan kam tejash natijani qayta tekshirishni oqlamaydi, shuning uchun chegara — 34 daqiqa.",
      ],
      table: {
        head: ["Aprobatsiya natijasi", "Xulosa"],
        rows: [
          ["≤ 26 daqiqa va oʻtkazib yuborish ≤ 13%", "Gipoteza tasdiqlandi"],
          [
            "27–34 daqiqa va oʻtkazib yuborish ≤ 13%",
            "Qisman samara: maqsadga erishilmadi, lekin gipoteza rad etilmadi. Farqni tushuntiring",
          ],
          [
            "> 34 daqiqa yoki oʻtkazib yuborish > 13%",
            "Gipoteza rad etildi. Bu halol natija: uni va sabablarini tasvirlang",
          ],
        ],
      },
    },
    {
      h: "5-qadam. Muammo pasporti: nimani topshiramiz",
      figure: {
        kind: "equation",
        title: "Muammo pasporti: 10 ball",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "3", label: "Muammo va dalillar" },
          { value: "3", label: "Analoglar" },
          { value: "2", label: "Yangilik va huquqlar" },
          { value: "2", label: "Gipoteza va metrikalar" },
          { value: "10", label: "ball, 2-hafta" },
        ],
      },
      p: [
        "Nima uchun: Pasport dalillarni bitta hujjatga yigʻadi. U boʻyicha oʻqituvchi 10 ball qoʻyadi, siz esa uning asosida M2 modulida agent qurasiz va M3 modulida gipotezani tekshirasiz.",
        "Uchala darsdagi hamma narsa yigʻilgan 1–2 sahifa. Intervyu konspektlari va qidiruv protokoli alohida ilova qilinadi. Topshirish — 2-hafta.",
      ],
      table: {
        head: ["Boʻlim", "Ichida nima bor", "Ballar"],
        rows: [
          [
            "Muammo va dalillar",
            "Problem Statement, kartochka, iqtiboslar bilan kamida 3 ta intervyu, ildiz sabab",
            "3",
          ],
          [
            "Analoglar",
            "3 turdagi kamida 5 ta analog matritsasi, qidiruv protokoli, iqtiboslar bilan oq dogʻ",
            "3",
          ],
          [
            "Yangilik va huquqlar",
            "Yangilik haqidagi bayonot, 3 ta tekshiruv, huquqlar haqida 3 qator",
            "2",
          ],
          [
            "Gipoteza va metrikalar",
            "Gipoteza, oʻlchangan baseline, hisoblangan maqsad, rad etish mezoni, metrikalar jadvali",
            "2",
          ],
        ],
      },
    },
    {
      h: "5-qadam. Misol: oʻquv keysining pasporti",
      figure: {
        kind: "stages",
        title: "Pasport qayerga boradi",
        here: "Siz shu yerdasiz",
        current: 2,
        items: [
          { title: "1-dars", text: "Muammo va intervyu" },
          { title: "2-dars", text: "Analoglar va oq dogʻ" },
          { title: "3-dars", text: "Yangilik va gipoteza" },
          { title: "M2", text: "Agent quramiz" },
          { title: "M3", text: "Gipotezani tekshiramiz" },
        ],
      },
      p: [
        "Natija qisqacha shunday koʻrinadi. Sizning Pasportingizda kartochka, matritsa va metrikalar jadvallari toʻliq keltiriladi.",
      ],
      table: {
        head: ["Boʻlim", "Mazmuni"],
        rows: [
          [
            "Muammo",
            "Matematika oʻqituvchisi yozma yechimlarni tahlil qilganda har bir oʻquvchining mulohazasi qayerda buzilganini qoʻlda qidiradi, 10 ta ishdan iborat toʻplamga taxminan 40 daqiqa sarflaydi va taxminan 10 holatdan 1 tasida xato sababini oʻtkazib yuboradi",
          ],
          [
            "Dalillar",
            "3 ta intervyu. Yoʻqotishlar: bitta oʻqituvchiga haftasiga 8 soat. Sabablar: xatolar xaritasi yozilmagan, avtotekshiruv mulohazani emas, javobni koʻradi",
          ],
          [
            "Analoglar",
            "4 turdagi 6 ta analog, qidiruv protokoli ilovada. Oq dogʻ: oʻquvchilar ismlarini tashqariga uzatmasdan, xatolar xaritasi boʻyicha xato sabablarini tez tahlil qilish",
          ],
          [
            "Yangilik",
            "Yangi kombinatsiya va yangi cheklov: mulohazani qadamma-qadam tahlil qilish + xatolar xaritasi + anonimlashtirish",
          ],
          [
            "Huquqlar",
            "Huquqlar muallifda, xizmat topshirigʻi yoʻq. Kutubxonalar MIT va Apache-2.0 litsenziyalari ostida, model API orqali, shartlar tekshirilgan. Maʼlumotlar sintetik",
          ],
          [
            "Gipoteza",
            "43 daqiqadan 26 daqiqagacha, oʻtkazib yuborishlar 13% dan oshmaydi. Agar vaqt 34 daqiqadan koʻp yoki oʻtkazib yuborishlar 13% dan koʻp boʻlsa, notoʻgʻri",
          ],
          [
            "Metrikalar",
            "Asosiy: vaqt. Himoya: oʻtkazib yuborishlar; soʻrovlardagi ismlar va sinflar. Baza: 6 ta oʻlchov, 2 ishtirokchi",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Yangilik (oʻquv)", "Analoglardan asoslangan va tekshiriladigan farq"],
    ["IM obyektlari", "Dastur, MB, ixtiro, foydali model, nou-xau; gʻoya muhofaza qilinmaydi"],
    [
      "Xizmat asari",
      "Ish beruvchining vazifalari yoki topshirigʻi boʻyicha yaratilgan; shartnomada boshqacha koʻrsatilmagan boʻlsa, mulkiy huquqlar unga tegishli",
    ],
    ["Gipoteza", "Adresat, harakat, samara, oʻlchash usuli va u notoʻgʻri boʻladigan shart"],
    ["Baseline", "Joriy etishgacha oʻlchov orqali olingan metrika qiymati"],
    ["Asosiy metrika", "Loyiha shu uchun qilinadigan koʻrsatkich"],
    ["Himoya metrikasi", "Asosiysi uchun yomonlashmasligi kerak boʻlgan koʻrsatkich"],
    ["Rad etish mezoni", "Gipoteza rad etiladigan, oldindan yozib qoʻyilgan chegara"],
    [
      "Muammo pasporti",
      "1–2 sahifalik hujjat: muammo, dalillar, analoglar, yangilik, huquqlar, gipoteza, metrikalar",
    ],
  ],
  templates: [
    {
      name: "Yangilik haqidagi bayonot",
      body: "[Analoglar]dan farqli oʻlaroq, bizning yechim [farq], bu [samara] imkonini beradi va bu [taqqoslash, test, aprobatsiya] bilan tasdiqlanadi",
    },
    {
      name: "Gipoteza",
      body: "Biz ishonamizki, [foydalanuvchilar] uchun [agent] [metrika]ni [baza]dan [maqsad]gacha oʻzgartiradi, chunki [mexanizm]. Agar [rad etish mezoni] boʻlsa, gipoteza notoʻgʻri",
    },
    {
      name: "Metrikalar jadvali",
      body: "Tur | Metrika | Baza (n, oʻrtacha, tarqoqlik) | Maqsad | Rad etish mezoni | Qanday va qachon oʻlchash",
    },
    {
      name: "Muammo pasporti",
      body: "1. Muammo: [Problem Statement] + kartochka\n2. Dalillar: [N ta intervyu, iqtiboslar, ildiz sabab]\n3. Analoglar: [matritsa, oq dogʻ]; qidiruv protokoli ilovada\n4. Yangilik: [bayonot, tur, qanday tekshiramiz]\n5. Huquqlar: [kimga tegishli, begona komponentlar, maʼlumotlar manbalari]\n6. Gipoteza: [ifoda + rad etish mezoni, yozilgan sana]\n7. Metrikalar: [jadval]",
    },
    {
      name: "Prompt: gipotezani tekshirish",
      body: "Mana mening gipotezam: [gipoteza]. Baza shunday oʻlchangan: [usul, n].\nZaif joylarni top: bunday samarani yana nima tushuntirishi mumkin, qaysi metrikani boshqasi hisobiga yaxshilash mumkin, maqsad realmi, rad etish mezoni juda yumshoq emasmi. Maqtama, faqat muammolarni va ularni qanday tuzatishni sanab ber.",
    },
  ],
  practice: {
    title: "Yangilik, gipoteza va Pasport qoralamasi",
    minutes: 60,
    steps: [
      "1-qadam. Oq dogʻ boʻyicha 1–2 ta yangilik turini tanlang va ularni tekshiring: farq, ahamiyat, tekshiriluvchanlik. (10 daq)",
      "1-qadam. Shablon boʻyicha yangilik haqidagi bayonotni yozing. «Yaxshiroq» va «noyob» soʻzlarini aniq farq va tekshirish usuli bilan almashtiring. (10 daq)",
      "2-qadam. Huquqlar haqida 3 qator yozing: ular kimga tegishli, qaysi begona komponentlarni qanday shartlarda olasiz, qanday maʼlumotlardan foydalanasiz. (5 daq)",
      "3-qadam. Baseline oʻlchovini tayyorlang: 3 ta topshiriq, kalit, taymer, ishtirokchilar. Yoʻriqnomani tekshirish uchun bitta topshiriqni oʻzingiz bajaring. (15 daq)",
      "4-qadam. Maqsad va rad etish mezoni bilan gipoteza yozing, metrikalar jadvalini toʻldiring: 1 ta asosiy va 1–2 ta himoya metrikasi. Oʻlchov boʻlmaguncha raqamlarni dastlabki deb belgilang. (10 daq)",
      "5-qadam. Shablon boʻyicha Pasport qoralamasini yigʻing va gipotezani shablonlardagi prompt bilan tekshiring. (10 daq)",
    ],
    deliverable:
      "Muammo pasporti qoralamasi: kartochka, matritsa, yangilik, huquqlar, gipoteza, metrikalar.",
  },
  homework: [
    "3-qadam. Kamida 2 ishtirokchi bilan baseline oʻlchovini oʻtkazing va barcha qiymatlarni yozing.",
    "4-qadam. Oʻlchov natijalari boʻyicha maqsad va rad etish mezonini aniqlashtiring va yozilgan sanani qayd eting.",
    "5-qadam. Chek-varaqdan oʻting va Muammo pasportini topshiring. Topshirish — 2-hafta.",
  ],
  checklist: [
    "Yangilik haqidagi bayonot 3 ta tekshiruvdan oʻtadi va butun dunyo haqida emas, topilgan analoglar haqida gapiradi.",
    "Natijaga boʻlgan huquqlar, begona komponentlar va maʼlumotlar manbalari koʻrsatilgan.",
    "Baseline intervyudan olinmagan, oʻlchangan: qiymatlar, oʻrtacha, tarqoqlik va ishtirokchilar soni bor.",
    "Maqsad mexanizmdan hisoblangan.",
    "Rad etish mezoni raqam bilan yozilgan va yozuvning sanasi bor.",
    "1 ta asosiy va 1–2 ta himoya metrikasi tanlangan.",
    "Pasport 1–2 sahifa, konspektlar va protokol alohida ilova qilingan.",
  ],
  mistakes: [
    "Yangilik = «bizda SI bor». SI — vosita, analoglardan farq emas.",
    "Baselinesiz maqsad: «50% ga qisqartiramiz», lekin nimadan — nomaʼlum.",
    "Baselineni oʻlchov oʻrniga intervyudan olish.",
    "Rad etish mezonini eksperimentdan keyin oʻylab topish.",
    "Faqat asosiy metrikani qoldirish: uni sifat hisobiga yaxshilash oson.",
    "Huquqlarni faqat himoya oldidan eslash.",
  ],
  quiz: [
    {
      q: "Mualliflik huquqi bilan nima muhofaza qilinadi?",
      options: [
        "Yechimlarni tahlil qilish servisi gʻoyasi",
        "Xato sababini aniqlash usuli",
        "Dasturning manba kodi",
      ],
      correct: 2,
      why: "Dastur — mualliflik huquqi obyekti. Gʻoya va usullarga u tatbiq etilmaydi.",
    },
    {
      q: "Yangilikning qaysi ifodasi uchta tekshiruvdan oʻtadi?",
      options: [
        "Topilgan 6 ta analogdan birortasi ham xato sababini oʻquvchilar ismlarini tashqariga uzatmasdan xatolar xaritasi boʻyicha aniqlamaydi; oʻlchov bilan tekshiramiz",
        "Bizning servis — eng yangi neyrotarmoqlarga asoslangan va hammadan yaxshi ishlaydigan dunyodagi birinchi aqlli tekshiruvchi",
        "Bizning yechim eng zamonaviy neyrotarmoqdan foydalanadi, shuning uchun u barcha maʼlum analoglardan sezilarli darajada aniqroq va qulayroq",
      ],
      correct: 0,
      why: "Topilgan analoglardan farq va tekshirish usuli bor. «Dunyoda birinchi» va «eng zamonaviy neyrotarmoq»ni tekshirib boʻlmaydi.",
    },
    {
      q: "Intervyuda: «Tahlilga bir soat ketadi», deyishdi. Buni baseline sifatida olish mumkinmi?",
      options: [
        "Ha, agar uchalasi ham shunday desa",
        "Yoʻq: bu soʻzdan olingan baho, oʻlchov kerak",
        "Ha, agar kichik tomonga yaxlitlansa",
      ],
      correct: 1,
      why: "Odamlar oʻz vaqtini baholashda koʻpincha adashadi. Baseline bir xil topshiriqlarda oʻlchov orqali olinadi.",
    },
    {
      q: "Rad etish mezoni qachon yoziladi?",
      options: [
        "Aprobatsiyadan keyin, maʼlumotlar koʻringanda",
        "Himoyada, agar bu haqda soʻrashsa",
        "Eksperimentdan oldin",
      ],
      correct: 2,
      why: "Aks holda xulosani maʼlumotlarga moslashtirish vasvasasi paydo boʻladi.",
    },
    {
      q: "Vaqt 40% ga qisqardi, lekin oʻtkazib yuborishlar ikki baravar koʻpaydi. Natijani qanday baholash kerak?",
      options: [
        "Gipoteza tasdiqlandi: asosiy metrikaga erishildi",
        "Gipoteza rad etildi: himoya metrikasi yomonlashdi",
        "Oʻtkazib yuborishlar metrikasini hisobotdan olib tashlash",
      ],
      correct: 1,
      why: "Himoya metrikasi aynan shuning uchun kerak: tez, lekin koʻproq xatoli tekshiruv — muvaffaqiyat emas. Maʼlumotlarni yashirish mumkin emas.",
    },
    {
      q: "Siz ish beruvchining topshirigʻi boʻyicha dastur yozyapsiz. Mulkiy huquqlar sukut boʻyicha kimga tegishli?",
      options: [
        "Shartnomada boshqacha koʻrsatilmagan boʻlsa, ish beruvchiga",
        "Sizga, muallif sifatida",
        "SI-agent ishlab chiquvchisiga",
      ],
      correct: 0,
      why: "Mualliflik huquqi toʻgʻrisidagi qonunning 14-moddasi shunday belgilaydi. Shaxsiy nomulkiy huquqlar muallifda qoladi.",
    },
    {
      q: "Agent bilan birga yozilgan kodga qoʻshgan hissangizni koʻrsatishga nima yordam beradi?",
      options: [
        "Familiyangiz bilan atalgan repozitoriy nomi",
        "READMEdagi «SIsiz yozilgan» belgisi",
        "Jurnal: nimani siz hal qildingiz, nimani agent yaratdi, nimani oʻzgartirdingiz",
      ],
      correct: 2,
      why: "SI toʻgʻrisidagi qonunning 23-moddasiga koʻra, natija faqat insonning ijodiy hissasi boʻlgandagina muhofaza qilinadi va bu hissani koʻrsata bilish kerak. Yolgʻon belgi halol oshkor qilish qoidasini buzadi.",
    },
  ],
};
