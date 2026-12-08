import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m1-l2",
  num: 2,
  title: "Muammoni ifodalash va analoglarni tahlil qilish",
  hours: 2,
  goal: "Muammoni yechimsiz ifodalash va analoglar orasida «oq dogʻ»ni topish.",
  outcome:
    "Muammo kartochkasi, Problem Statement, HMW, 5–10 ta analog matritsasi, qidiruv protokoli va 1–2 ta oq dogʻ.",
  theory: [
    {
      h: "Bu dars nima uchun: notoʻgʻri muammoni hal qilmaslik",
      figure: {
        kind: "contrast",
        title: "Tuzoqlar va ulardan nima himoya qiladi",
        bad: "Loyiha qanday adashadi",
        good: "Bu darsda nima qilamiz",
        rows: [
          ["«Oʻqituvchilarga noqulay»", "Raqamli kartochka"],
          ["Ifodada allaqachon «agent»", "Yechimsiz Problem Statement"],
          ["«Analoglar yoʻq»", "Analoglarning 4 turi va qidiruv protokoli"],
          ["Boshqa usullarga yutqazamiz", "Analoglar matritsasi"],
          ["Farq hech kimga muhim emas", "Oq dogʻning uchta sharti"],
        ],
      },
      p: [
        "Intervyudan keyin sizda iqtiboslar va raqamlar bor, lekin hali aniq ifoda va nima bilan raqobatlashayotganingizni tushunish yoʻq. Bu bosqichni oʻtkazib yuborsangiz, loyiha osongina notoʻgʻri yoʻlga kirib ketadi: jamoa boshqa vazifani hal qiladi yoki raqobatchilar yoʻq deb ishonadi.",
      ],
      table: {
        head: ["Nima notoʻgʻri ketadi", "Bu qanday koʻrinadi", "Bu darsda nima himoya qiladi"],
        rows: [
          [
            "Muammo noaniq tasvirlangan",
            "«Oʻqituvchilarga noqulay»: nimani yaxshilash va qanday tekshirish noaniq",
            "Raqamli kartochka va Problem Statement",
          ],
          [
            "Yechim oldindan tanlangan",
            "Ifodada allaqachon «agent» yoki «ilova» soʻzlari bor",
            "Yechimsiz Problem Statement va HMW",
          ],
          [
            "Raqobatchilar goʻyo yoʻq",
            "«Analoglar yoʻq», holbuki odamlar hozir ham qandaydir uddalayapti",
            "Analoglarning 4 turi va qidiruv protokoli",
          ],
          [
            "Mahsulot boshqa usullarga yutqazadi",
            "CB Insights tahlilida (101 ta startap) 19% i sabab sifatida kuchliroq raqobatchilarni koʻrsatgan",
            "Analoglar matritsasi",
          ],
          [
            "Yangilik hech kimga kerak emas",
            "Mahsulot farq qiladi, lekin odamlar uchun bu farq muhim emas",
            "Oq dogʻning uchta sharti",
          ],
        ],
      },
      rule: "Asosiy raqobatchi koʻpincha boshqa startap emas, balki insonning bugun qanday uddalayotganidir: qoʻlda, Excelda yoki hech qanday.",
      example:
        "Juicero 400 dollarlik Wi-Fi sharbat siqgich va meva-sabzavotli paketlar sotib, taxminan 120 mln dollar jalb qildi. 2017-yil aprelida Bloomberg jurnalistlari paketlarni shunchaki qoʻl bilan siqish mumkinligini koʻrsatdi. Toʻrt oydan keyin kompaniya yopilishini eʼlon qildi. Asosiy analog xaridorning oʻz qoʻllari boʻlib chiqdi.",
    },
    {
      h: "Muammoni ifodalash va analoglarni tahlil qilish nima",
      figure: {
        kind: "formula",
        title: "Biri ikkinchisidan qanday oʻsib chiqadi",
        parts: [
          { label: "Kartochka", value: "Intervyu topilmalari" },
          { label: "Problem Statement", value: "Bitta iborada muammo" },
          { label: "HMW", value: "«Qanday qilib…» savoli" },
          { label: "Analoglar", value: "Hozirgi barcha usullar" },
          { label: "Matritsa", value: "Mezonlar boʻyicha taqqoslash" },
          { label: "Oq dogʻ", value: "Yangilik asosi" },
        ],
      },
      p: [
        "Muammoni ifodalash — kim, qachon va nimani yoʻqotishining aniq tavsifi. Analoglarni tahlil qilish — odamlar bu muammoni hozir hal qilayotgan barcha usullarni taqqoslash. Birgalikda ular ikki savolga javob beradi: aynan nima ogʻriyapti va yechimingiz nimasi bilan yaxshiroq boʻlishi mumkin.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "Muammo kartochkasi",
            "Barcha intervyu topilmalari bir sahifada",
            "Nima isbotlangan, nima hozircha taxmin ekani koʻrinadi",
          ],
          [
            "Problem Statement",
            "Bitta iborada, yechimsiz muammo",
            "Yechimni oldindan tanlashga yoʻl qoʻymaydi",
          ],
          [
            "HMW",
            "Bir nechta javobi bor «Qanday qilib…» savoli",
            "Birinchi gʻoya oʻrniga variantlarni ochadi",
          ],
          [
            "Analog",
            "Muammoni hozir uddalashning har qanday usuli, hatto qoʻlda",
            "Sizni nima bilan solishtirishlarini koʻrsatadi",
          ],
          [
            "Analoglar matritsasi",
            "Jadval: qatorlarda analoglar, ustunlarda odamlar uchun muhim mezonlar",
            "Variantlarni reklama emas, faktlar boʻyicha solishtiradi",
          ],
          [
            "Oq dogʻ",
            "Analoglar qilmaydigan yoki yomon qiladigan muhim narsa",
            "Loyihangiz yangiligining asosi",
          ],
        ],
      },
    },
    {
      h: "Nimadan boshlash kerak: bu darsning 5 qadami",
      figure: {
        kind: "route",
        title: "Dars yoʻnalishi: 70 daqiqa",
        items: [
          { title: "Topilmalar bir sahifada", result: "Muammo kartochkasi", tag: "15 daq" },
          { title: "Bitta ibora va savol", result: "Problem Statement, HMW", tag: "10 daq" },
          { title: "Usullarni qidirish", result: "Qidiruv protokoli", tag: "20 daq" },
          { title: "Taqqoslash", result: "Analoglar matritsasi", tag: "15 daq" },
          { title: "Nima yetishmaydi", result: "1–2 ta oq dogʻ", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda siz intervyuning xom topilmalarini aniq ifodaga va nima bilan raqobatlashayotganingiz xaritasiga aylantirasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          ["1", "Intervyu topilmalarini bir sahifaga yigʻasiz", "15 daqiqa", "Muammo kartochkasi"],
          [
            "2",
            "Muammoni bitta iborada yozib, uni savolga aylantirasiz",
            "10 daqiqa",
            "Problem Statement va HMW",
          ],
          [
            "3",
            "Muammoni hozir hal qilishning barcha usullarini qidirasiz",
            "20 daqiqa",
            "Qidiruv protokoli",
          ],
          [
            "4",
            "Bu usullarni muhim mezonlar boʻyicha taqqoslaysiz",
            "15 daqiqa",
            "Analoglar matritsasi",
          ],
          [
            "5",
            "Odamlarga nima yetishmasligini topasiz",
            "10 daqiqa",
            "Iqtiboslar bilan 1–2 ta oq dogʻ",
          ],
        ],
      },
      rule: "1-darsdagi 3 ta intervyu konspektidan boshlang. Uyda ifodani respondentga koʻrsating va 2 ta analogni bitta misolda solishtiring.",
    },
    {
      h: "1-qadam. Topilmalarni muammo kartochkasiga yigʻing",
      figure: {
        kind: "equation",
        title: "Bitta oʻqituvchi uchun muammo narxi",
        caption: "Takrorlanish × bir holatga vaqt × odamlar soni; pulda — soatlar × soat narxi.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "40 daq", label: "toʻplamga" },
          { value: "12", label: "haftasiga toʻplam" },
          { value: "8 soat", label: "haftasiga" },
          { value: "5 000 ₸", label: "soat narxi" },
          { value: "40 000 ₸", label: "haftalik yoʻqotish" },
        ],
      },
      p: [
        "Nima uchun: intervyudan keyin sizda sochilgan iqtiboslar va raqamlar bor. Kartochka nima allaqachon isbotlangan, nima hozircha taxmin ekanini koʻrsatadi va keyingi barcha qadamlar unga tayanadi.",
        "Kartochka intervyu topilmalarini bir sahifaga yigʻadi. Undagi har bir raqamning manbasi boʻlishi kerak: intervyu, oʻlchov yoki hujjat. Agar raqam sizning bahoingiz boʻlsa, shunday deb yozing.",
      ],
      table: {
        head: ["Maydon", "Oʻquv keysi"],
        rows: [
          [
            "Kim azob chekadi",
            "7–9-sinflar matematika oʻqituvchisi, oʻquvchilarning yozma yechimlarini tahlil qiladi",
          ],
          [
            "Vaziyat",
            "Oʻquvchilar yozma yechimlarni topshirganda, oʻqituvchi mulohaza qaysi qadamda buzilganini topishi, sababini tushunishi va keyingi topshiriqni tanlashi kerak",
          ],
          [
            "Hozir qanday",
            "Yechimni etalon va tipik xatolar jadvali yonida oʻqiydi, murakkab holatlarni tajribali metodistga koʻrsatadi",
          ],
          [
            "Yoʻqotishlar",
            "40 daqiqa × 12 toʻplam = haftasiga 8 soat (soʻzidan, 3 ta intervyu). Taxminan 10 ta toʻplamdan 1 tasida qayta tahlil qilinganda oʻtkazib yuborilgan xato sababi topiladi (soʻzidan, 1 va 3-intervyular)",
          ],
          [
            "Ildiz sabab",
            "Tipik xatolar xaritasi hech qayerda yozilmagan; avtotekshiruv mulohazani emas, javobni koʻradi",
          ],
          [
            "Dalillar",
            "3 ta intervyu, jarayonning 2 ta misoli. «Avtotekshiruv xoch qoʻyadi, men baribir yechimni koʻz bilan oʻqiyman» (2-intervyu)",
          ],
          [
            "Muvaffaqiyat: edi → boʻldi",
            "Toʻplamga 40 daqiqa → sezilarli darajada kam, oʻtkazib yuborishlar hozirgidan koʻp emas. Aniq raqamlar gipotezada paydo boʻladi (3-dars)",
          ],
        ],
      },
      rule: "Yoʻqotishlarni shunday hisoblang: takrorlanish × bir holatga vaqt × odamlar soni. Pulda — soatlar × soat narxi. Keysda: 8 soat × 5 000 ₸ = bitta oʻqituvchiga haftasiga 40 000 ₸.",
    },
    {
      h: "2-qadam. Muammoni bitta iborada yozing (Problem Statement)",
      figure: {
        kind: "formula",
        title: "Problem Statement qismlarga boʻlib",
        parts: [
          { label: "Kim", value: "Matematika oʻqituvchisi" },
          { label: "Qachon", value: "Yozma yechimlarni tahlil qilganda" },
          { label: "Nima xalaqit beradi", value: "Mulohaza qayerda buzilganini qoʻlda qidiradi" },
          { label: "Oqibat", value: "10 ta ishga 40 daqiqa va 10 tadan 1 ta oʻtkazib yuborish" },
        ],
      },
      p: [
        "Nima uchun: ibora asosiysini tanlashga majbur qiladi. Agar muammo bitta gapga sigʻmasa, siz hali aynan nimani hal qilayotganingizni tushunmaysiz.",
        "Bitta gapda muammo: kim → qachon → nima xalaqit beradi → oqibat. Unda yechim boʻlmasligi kerak: u paydo boʻlishi bilan siz variantlarni solishtirishni toʻxtatasiz va oʻzingiznikini oldindan tanlaysiz. Ifodani tekshiring:",
      ],
      list: [
        "Yechim soʻzlari yoʻq: SI, agent, bot, ilova, platforma, avtomatlashtirish.",
        "Tekshirish mumkin boʻlgan raqam bor.",
        "Respondent uni oʻqib: «Ha, bu men haqimda», deydi.",
      ],
      table: {
        head: ["Yomon", "Nimasi notoʻgʻri"],
        rows: [
          ["«Ishlarni tekshirish uchun SI-agent kerak»", "Bu yechim, yoʻqotish yoʻq"],
          [
            "«Oʻqituvchilarda qulay tizim yoʻq»",
            "Niqobdagi yechim: tizimning yoʻqligi hali yoʻqotish emas",
          ],
          [
            "«Oʻqituvchilar tekshirishga koʻp vaqt sarflaydi»",
            "Vaziyat va raqamlar yoʻq, tekshirib boʻlmaydi",
          ],
        ],
      },
      example:
        "Matematika oʻqituvchisi yozma yechimlarni tahlil qilganda har bir oʻquvchining mulohazasi qayerda buzilganini qoʻlda qidiradi, 10 ta ishdan iborat toʻplamga taxminan 40 daqiqa sarflaydi va taxminan 10 holatdan 1 tasida xato sababini oʻtkazib yuboradi.",
    },
    {
      h: "2-qadam. Muammoni savolga aylantiring (HMW)",
      figure: {
        kind: "outcomes",
        title: "Qaysi HMW savoli mos keladi",
        items: [
          {
            title: "Juda tor",
            text: "«Wordga tekshirish tugmasini qanday qoʻshish mumkin?» — yechim allaqachon tanlangan",
            tone: "stop",
          },
          {
            title: "Juda keng",
            text: "«Oʻqituvchilar ishini qanday yaxshilash mumkin?» — natijani tekshirib boʻlmaydi",
            tone: "stop",
          },
          {
            title: "Mos keladi",
            text: "«Xato sabablarini koʻproq oʻtkazib yubormasdan tahlil vaqtini qanday qisqartirish mumkin?»",
            tone: "go",
          },
        ],
      },
      p: [
        "Nima uchun: muammo nima yomonligini tasvirlaydi, savol esa qanday yaxshilash yoʻllarini ochadi. How Might We («Qanday qilib biz…») usulini 1970-yillarda Procter & Gambleda Min Basadur qoʻllay boshlagan, keyinroq uni IDEO dizayn kompaniyasi tarqatgan.",
        "«Qanday qilib biz…» muammoni bir nechta javobi bor savolga aylantiradi. Bu xayolga kelgan birinchi gʻoyadan himoya. 3–5 ta variant yozing va bittasini tanlang.",
      ],
      table: {
        head: ["Ifoda", "Baho"],
        rows: [
          [
            "Wordga tekshirish tugmasini qanday qoʻshish mumkin?",
            "Juda tor: yechim allaqachon tanlangan",
          ],
          [
            "Oʻqituvchilar ishini qanday yaxshilash mumkin?",
            "Juda keng: natijani tekshirib boʻlmaydi",
          ],
          [
            "Oʻtkazib yuborilgan xato sabablari sonini oshirmasdan ishlarni tahlil qilish vaqtini qanday qisqartirish mumkin?",
            "Mos keladi: maqsad va cheklov bor, javoblar bir nechta",
          ],
        ],
      },
    },
    {
      h: "3-qadam. Nima analog hisoblanishini tushuning",
      figure: {
        kind: "cards",
        title: "Analoglarning 4 turi",
        items: [
          {
            title: "Toʻgʻridan-toʻgʻri",
            text: "Aynan shu vazifa uchun mahsulot",
            note: "Xorijiy SI-tyutor",
          },
          {
            title: "Bilvosita",
            text: "Moslashtirilgan umumiy vosita",
            note: "Avtotekshiruv, SI-chat",
          },
          {
            title: "Qoʻlda",
            text: "Oʻz jarayoningiz yoki birovning mehnati",
            note: "Excel, hamkasb-metodist",
          },
          {
            title: "Harakatsizlik",
            text: "Hech narsani oʻzgartirmay, yoʻqotishlarni qabul qilish",
            note: "Faqat javobga qarash",
          },
        ],
      },
      p: [
        "Nima uchun: analog — bu faqat oʻxshash mahsulot emas, muammoni hozir hal qilishning har qanday usuli. Agar oʻzingizni faqat servislar bilan solishtirsangiz, asosiy raqibni — odatni sezmay qolasiz.",
        "Foydalanuvchi sizni bozor bilan emas, bugun nima qilayotgani bilan solishtiradi. Koʻpincha asosiy raqobatchi — odatiy Excel yoki hech narsani oʻzgartirmaslik qarori. Shuning uchun matritsada 4 turdan kamida 3 turdagi analog boʻlishi kerak.",
      ],
      table: {
        head: ["Tur", "Bu nima", "Oʻquv keysida"],
        rows: [
          [
            "Toʻgʻridan-toʻgʻri",
            "Aynan shu vazifa uchun mahsulot",
            "Matematika boʻyicha xorijiy SI-tyutor",
          ],
          [
            "Bilvosita",
            "Moslashtirilgan umumiy vosita",
            "Testlarni kalit boʻyicha avtotekshirish, umumiy SI-chat",
          ],
          [
            "Qoʻlda",
            "Oʻz jarayoningiz yoki birovning mehnati",
            "Excelda tipik xatolar jadvali, hamkasb-metodist",
          ],
          [
            "Harakatsizlik",
            "Hech narsani oʻzgartirmay, yoʻqotishlarni qabul qilish",
            "Faqat javobga qarash, yechim jarayonini oʻqimaslik",
          ],
        ],
      },
    },
    {
      h: "3-qadam. Analoglarni turli manbalardan toping",
      figure: {
        kind: "cards",
        title: "Analoglar manbalarining besh turi",
        items: [
          {
            title: "Mahsulotlar",
            text: "Qidiruv tizimlari, Product Hunt, G2",
            note: "Nima sotilmoqda",
          },
          { title: "Kod va modellar", text: "GitHub, Hugging Face", note: "Nimani yigʻish mumkin" },
          {
            title: "Patentlar",
            text: "PATENTSCOPE, Espacenet, NIIS",
            note: "Nima allaqachon himoyalangan",
          },
          { title: "Maqolalar", text: "Google Scholar", note: "Nima tekshirilgan" },
          {
            title: "Odamlar",
            text: "Respondentlar va sohaviy chatlar",
            note: "Amalda nimadan foydalanishadi",
          },
        ],
      },
      p: [
        "Nima uchun: bitta qidiruv tizimi birinchi navbatda yaxshi targʻib qilinganini koʻrsatadi. Patentlar, maqolalar va odamlar bilan suhbatlar birinchi sahifada yoʻq narsani topadi.",
        "Rus, qozoq va ingliz tillarida kamida 5 ta soʻrov tuzing: vazifa boʻyicha («oʻquvchi yechimidagi xatolarni tahlil qilish»), rol boʻyicha («matematika oʻqituvchisi vositalari»), toifa boʻyicha («AI math tutor error diagnosis»). Keyin manbalarning turli turlarini tekshiring.",
      ],
      table: {
        head: ["Nimani qidiramiz", "Qayerda"],
        rows: [
          ["Mahsulotlar", "Qidiruv tizimlari, Product Hunt, G2, Capterra"],
          ["Kod va modellar", "GitHub, Hugging Face"],
          [
            "Patentlar",
            "WIPO PATENTSCOPE, Espacenet, Google Patents, NIIS davlat reyestrlari (Qozogʻiston)",
          ],
          ["Maqolalar", "Google Scholar"],
          [
            "Haqiqatda foydalaniladigan narsalar",
            "Respondentlar va sohaviy chatlar: «Nimadan foydalangansiz va nega tashlab qoʻygansiz?»",
          ],
        ],
      },
      rule: "Kamida 3 turdagi manbani tekshirganingizda va ketma-ket 3 ta soʻrov yangi variant bermaganda toʻxtang.",
    },
    {
      h: "3-qadam. Qidiruv protokolini yuriting",
      figure: {
        kind: "funnel",
        title: "Oʻquv keysining qidiruv protokoli",
        caption:
          "Protokol boʻyicha 4 ta manba; saytlar va hujjatlar tekshirilgandan keyin matritsaga 6 ta analog kirdi.",
        items: [
          { value: 36, label: "4 ta soʻrov boʻyicha topildi" },
          { value: 9, label: "vazifaga mos keldi" },
          { value: 6, label: "matritsaga kirdi" },
        ],
      },
      p: [
        "Nima uchun: yozuvsiz hech kim, shu jumladan siz ham, haqiqatan qidirganingizni tekshira olmaydi.",
        "«Analoglar yoʻq» deyarli har doim «yomon qidirilgan» degani, shuning uchun protokolsiz bunday xulosa qabul qilinmaydi. Protokol qayerda va qanday qidirganingizni koʻrsatadi, toki boshqa odam qidiruvni takrorlay olsin. Uni darhol yuriting: keyin uni tiklab boʻlmaydi.",
      ],
      table: {
        head: ["Sana", "Manba", "Soʻrov", "Topildi", "Mos keldi", "Xulosa"],
        rows: [
          [
            "12.11",
            "Google",
            "oʻquvchi yechimidagi xatolarni tahlil qilish",
            "10",
            "2",
            "Trenajyorlar va javoblarni avtotekshirish, mulohaza tahlili yoʻq",
          ],
          [
            "12.11",
            "G2",
            "math error diagnosis software",
            "15",
            "3",
            "Toʻgʻridan-toʻgʻri analoglar, interfeys ingliz tilida",
          ],
          [
            "12.11",
            "Google Patents",
            "student reasoning error detection",
            "8",
            "1",
            "Yaqin usul, rus va qozoq tillari koʻrsatilmagan",
          ],
          [
            "12.11",
            "1–3-intervyular",
            "«Nimadan foydalangansiz?»",
            "3",
            "3",
            "Excelda xatolar jadvali, hamkasb-metodist, umumiy SI-chat",
          ],
        ],
      },
      rule: "Analogni uning sayti yoki hujjatlarini ochmaguningizcha matritsaga kiritmang: SI ham mahsulotni, ham funksiyani oʻylab topishi mumkin.",
    },
    {
      h: "4-qadam. Analoglarni matritsada solishtiring",
      figure: {
        kind: "matrix",
        title: "Oʻquv keysining analoglar matritsasi",
        legend:
          "+ yaxshi · ± qisman · − yomon · ? tekshirib boʻlmadi. Xato sababini koʻradigan va maxfiylikni saqlaydigan tezkor usullar yoʻq.",
        head: ["Analog", "Tezlik", "Xato sababi", "Rus va qozoq", "Xatolar xaritasi", "Maxfiylik"],
        rows: [
          { name: "Excel va oʻqish", cells: ["−", "+", "+", "±", "+"] },
          { name: "Hamkasb-metodist", cells: ["−", "+", "+", "+", "+"] },
          { name: "Kalit boʻyicha avtotekshiruv", cells: ["+", "−", "+", "−", "+"] },
          { name: "Xorijiy SI-tyutor", cells: ["+", "+", "?", "±", "±"] },
          { name: "Umumiy SI-chat", cells: ["±", "±", "+", "−", "−"] },
          { name: "Faqat javob", cells: ["+", "−", "+", "−", "+"] },
        ],
      },
      p: [
        "Nima uchun: nomlar roʻyxati hech narsani tushuntirmaydi. Jadval barcha usullarni teng sharoitga qoʻyadi va kim nimada kuchli ekanini koʻrsatadi.",
      ],
      list: [
        "5–10 ta qator — analoglar, 4–7 ta ustun — mezonlar.",
        "Mezonlarni intervyulardan oling: odamlar muhim deb aytgan narsalar. Ularni oʻz gʻoyangizga moslab tanlamang.",
        "Baholar: «+» yaxshi, «±» qisman, «−» yomon, «?» tekshirib boʻlmadi. Har bir bahoning manbasi bor: oʻzimiz tekshirdik, hujjatlar, sharh.",
        "Eng kuchli 2 ta analogni bir xil sintetik misolda sinab koʻring: shunda ularni reklama boʻyicha emas, amalda solishtirasiz.",
      ],
      table: {
        head: ["Analog", "Tezlik", "Xato sababi", "Rus va qozoq", "Xatolar xaritasi", "Maxfiylik"],
        rows: [
          ["Excelda xatolar jadvali va oʻqish", "−", "+", "+", "±", "+"],
          ["Hamkasb-metodist", "−", "+", "+", "+", "+"],
          ["Kalit boʻyicha avtotekshiruv", "+", "−", "+", "−", "+"],
          ["Xorijiy SI-tyutor", "+", "+", "?", "±", "±"],
          ["Umumiy SI-chat", "±", "±", "+", "−", "−"],
          ["Faqat javobga qarash", "+", "−", "+", "−", "+"],
        ],
      },
    },
    {
      h: "5-qadam. «Oq dogʻ»ni toping: uchta shart",
      figure: {
        kind: "venn",
        title: "Oq dogʻ — uchta shart kesishgan joyda",
        center: "Oq dogʻ",
        items: [
          { title: "Hammada zaif", text: "Birorta ham analog buni yopmaydi" },
          { title: "Odamlarga muhim", text: "Kamida 2 ta respondent oʻzi aytgan, iqtiboslar bor" },
          { title: "Kuchingiz yetadi", text: "Kurs davomida qilish va tekshirish mumkin" },
        ],
      },
      p: [
        "Nima uchun: oq dogʻ loyihangiz mavjud narsalardan nimasi bilan foydaliroq boʻlishi mumkinligini koʻrsatadi. Keyin yangilik haqidagi bayonot unga quriladi.",
        "Oq dogʻ — analoglar qilmaydigan yoki yomon qiladigan narsa. Bu bitta mezon yoki ularning birikmasi boʻlishi mumkin. Har bir boʻshliq imkoniyat emas, shuning uchun uchta shartni tekshiring:",
      ],
      list: [
        "Hammada zaif: birorta ham analog buni yopmaydi.",
        "Odamlarga muhim: kamida 2 ta respondent bu haqda oʻzi aytgan, iqtiboslar bor.",
        "Kuchingiz yetadi: buni kurs davomida qilish va tekshirish mumkin.",
      ],
      rule: "Noqulay savol bering: nega bu joy hali ham boʻsh? Balki bozor kichik, vazifa koʻringanidan murakkabroq yoki bu hech kimga kerak emas. Javobni xavf sifatida yozing va uni aprobatsiyada tekshiring.",
      example:
        "Yuqoridagi matritsada tezkor usullar yo xato sababini koʻrmaydi, yo xatolar xaritasini hisobga olmaydi va ishni tashqi servisga yuboradi, bularning hammasini hisobga oladiganlari esa sekin. Iqtiboslar: «Ishni chatga qoʻyib boʻlmaydi, unda bolaning ismi va sinfi bor» (2-intervyu); «Darslik bitta, xatolar esa har bir sinfda oʻziga xos» (3-intervyu).",
    },
  ],
  terms: [
    ["Problem Statement", "Kim → qachon → nima xalaqit beradi → oqibat, yechimsiz"],
    [
      "Muammo kartochkasi",
      "Kim azob chekadi, vaziyat, hozir qanday, raqamlardagi yoʻqotishlar, sabab, dalillar, muvaffaqiyat",
    ],
    ["HMW", "How Might We — bir nechta yechimga yoʻl qoʻyadigan «Qanday qilib biz…» savoli"],
    [
      "Analog",
      "Muammoni hozir hal qilishning har qanday usuli, jumladan qoʻl mehnati va harakatsizlik",
    ],
    [
      "Analoglar matritsasi",
      "5–10 ta analog × intervyudan olingan 4–7 ta mezon, har bir bahoning manbasi bor",
    ],
    [
      "«Oq dogʻ»",
      "Analoglar qilmaydigan yoki yomon qiladigan va odamlarga muhim narsa; yangilik asosi",
    ],
    ["Qidiruv protokoli", "Qayerda, qanday soʻrovlar bilan, qachon qidirilgan va nima topilgan"],
  ],
  templates: [
    {
      name: "Muammo kartochkasi",
      body: "Kim azob chekadi: [rol]\nVaziyat: [shart] boʻlganda, [vazifa]ni bajarishi kerak\nHozir qanday: [qadamlar, vositalar]\nYoʻqotishlar: [raqamlar va har birining manbasi]\nIldiz sabab: [5 ta «nima uchun»dan]\nDalillar: [N ta intervyu, iqtiboslar]\nMuvaffaqiyat: edi [qiymat] → boʻldi [qiymat]",
    },
    {
      name: "Problem Statement",
      body: "[Kim] [vaziyat]da [hozir qanday qiladi], [raqam: vaqt, pul, sifat] yoʻqotadi va shu sababli [oqibat].",
    },
    { name: "Qidiruv protokoli", body: "Sana | Manba | Soʻrov | Topildi | Mos keldi | Xulosa" },
    {
      name: "Analoglar matritsasi",
      body: "Analog | Turi | 1-mezon | 2-mezon | 3-mezon | 4-mezon | 5-mezon | Baholar manbasi\nBaholar: + yaxshi, ± qisman, − yomon, ? tekshirib boʻlmadi",
    },
    {
      name: "Prompt: analoglarni qidirish",
      body: "Muammo: [Problem Statement].\nRus, qozoq va ingliz tillarida 15 ta qidiruv soʻrovini taklif qil: vazifa, rol va mahsulot toifasi boʻyicha. Keyin qaysi toʻgʻridan-toʻgʻri, bilvosita va qoʻlda bajariladigan yechim usullarini tekshirish kerakligini maslahat ber. Mavjudligiga ishonmasang, mahsulotni atama. Har bir variantni oʻzim tekshiraman.",
    },
  ],
  practice: {
    title: "Kartochka, matritsa, protokol",
    minutes: 70,
    steps: [
      "1-qadam. Muammo kartochkasini intervyulardagi raqamlar va iqtiboslar bilan toʻldiring. Har bir raqam yonida manbani koʻrsating. (15 daq)",
      "2-qadam. Problem Statement yozing va uni 3 ta band boʻyicha tekshiring. HMW ning 3 ta variantini yozing va bittasini tanlang. (10 daq)",
      "3-qadam. 5 ta soʻrov tuzing, kamida 3 turdagi manbada qidiring va darhol protokol yuriting. (20 daq)",
      "4-qadam. Matritsa tuzing: kamida 3 turdagi 5 ta analog va intervyudan olingan 5 ta mezon. Baholar manbasini koʻrsating. (15 daq)",
      "5-qadam. 1–2 ta oq dogʻni ajrating, 3 ta shartni tekshiring, iqtiboslar bilan tasdiqlang va bu joy nega boʻshligiga javob bering. (10 daq)",
    ],
    deliverable:
      "Muammo kartochkasi, Problem Statement, HMW, analoglar matritsasi va qidiruv protokoli.",
  },
  homework: [
    "4-qadam. Eng kuchli 2 ta analogni bitta sintetik misolda sinab koʻring va matritsadagi baholarni aniqlashtiring.",
    "2-qadam. Problem Statementni respondentlardan biriga koʻrsating. Agar u oʻz vaziyatini tanimasa, ifodani tuzating.",
  ],
  checklist: [
    "Kartochkadagi har bir raqamning manbasi koʻrsatilgan, baholar belgilangan.",
    "Problem Statementda yechim yoʻq va tekshiriladigan raqam bor.",
    "HMW bittadan ortiq yechimga yoʻl qoʻyadi.",
    "Matritsada kamida 5 ta analog va 3 ta tur, ular orasida qoʻl usuli yoki harakatsizlik bor.",
    "Mezonlar intervyulardan olingan, har bir bahoning manbasi bor.",
    "Protokolda sana, manba, soʻrov va xulosa koʻrsatilgan; kamida 3 turdagi manba tekshirilgan.",
    "Oq dogʻ 3 ta shartdan oʻtadi va kamida 2 ta iqtibos bilan tasdiqlangan.",
  ],
  mistakes: [
    "«Analoglar yoʻq» deb yozish. Odatda bu faqat servislar boʻyicha yoki bitta soʻrov bilan qidirilganini bildiradi.",
    "Faqat SI-servislar bilan solishtirish. Qoʻl mehnati va harakatsizlikni qoʻshing.",
    "Mezonlarni oʻz gʻoyangizga moslab tanlash. Ularni intervyulardan oling.",
    "Yoʻqotishlarni raqamlar va manbalarsiz koʻrsatish.",
    "SI bergan analoglar roʻyxatiga tekshirmasdan ishonish: u ham mahsulotni, ham funksiyani oʻylab topishi mumkin.",
  ],
  quiz: [
    {
      q: "Bulardan qaysi biri toʻgʻri Problem Statement?",
      options: [
        "Rekruterlarga rezyumelarni oʻzi saralab, ish soatlarini tejaydigan SI-agent kerak",
        "Rekruter rezyumelarni dastlabki saralashga kuniga 2 soat sarflaydi va kuchli nomzodlarni oʻtkazib yuboradi",
        "Rekruterlarda qulay tanlov tizimi yoʻq, shu sababli yollash sifati pasayadi",
      ],
      correct: 1,
      why: "Kim, vaziyat, yoʻqotish va oqibat bor, yechim esa yoʻq. «Tizim yoʻq» — niqobdagi yechim.",
    },
    {
      q: "Qaysi HMW ifodasi eng mos keladi?",
      options: [
        "SI-agentni xodimlarni tanlash tizimiga qanday joylashtirish mumkin?",
        "Rekruterlar ishini qanday yaxshiroq va samaraliroq qilish mumkin?",
        "Kuchli nomzodlarni yoʻqotmasdan dastlabki tanlov vaqtini qanday qisqartirish mumkin?",
      ],
      correct: 2,
      why: "Maqsad va cheklov bor, javoblar esa bir nechta boʻlishi mumkin. Agentli variant yechimni allaqachon tanlagan, «yaxshiroq va samaraliroq»ni esa tekshirib boʻlmaydi.",
    },
    {
      q: "Respondentlar hech qanday servisdan foydalanmaydi va hammasini qoʻlda tahlil qiladi. Matritsaga nimani kiritish kerak?",
      options: [
        "Qoʻlda tahlil qilish va topilgan boshqa usullarni",
        "Hech narsa: servislar boʻlmasa, analoglar ham yoʻq",
        "Faqat ular foydalanmaydigan xorijiy servislarni",
      ],
      correct: 0,
      why: "Qoʻl mehnati ham analog va foydalanuvchi sizni birinchi navbatda u bilan solishtiradi.",
    },
    {
      q: "Siz Googleda bitta soʻrovni tekshirdingiz va hech narsa topmadingiz. «Analoglar yoʻq» deb yozish mumkinmi?",
      options: [
        "Ha, agar qidiruv sanasi koʻrsatilsa",
        "Yoʻq: turli soʻrovlar, manba turlari va protokol kerak",
        "Ha, agar respondentlardan hech biri analog aytmagan boʻlsa",
      ],
      correct: 1,
      why: "Bitta soʻrov hech narsani isbotlamaydi. Xulosa faqat qidiruvni protokol boʻyicha takrorlash mumkin boʻlsa qabul qilinadi.",
    },
    {
      q: "Barcha analoglar bitta mezon boʻyicha zaif, lekin birorta ham respondent bu haqda gapirmagan. Bu oq dogʻmi?",
      options: [
        "Hozircha yoʻq: odamlar uchun muhimligi tasdiqlanmagan",
        "Ha: barcha analoglarda bu mezon zaif",
        "Ha, agar bu mezonni amalga oshirish oson boʻlsa",
      ],
      correct: 0,
      why: "Boʻshliq faqat odamlar uchun muhim boʻlsagina imkoniyatga aylanadi. Respondentlarga qayting va bu xalaqit bergan holatlar haqida soʻrang.",
    },
    {
      q: "SI-chat funksiyalari tavsifi bilan 10 ta analog berdi. Keyin nima?",
      options: [
        "Roʻyxatni matritsaga koʻchirish: shunday tezroq",
        "Faqat ishonarli eshitiladiganlarini qoldirish",
        "Har birining saytini ochib, funksiyalarini tekshirish va protokolga yozish",
      ],
      correct: 2,
      why: "Model ham mahsulotni, ham funksiyani oʻylab topishi mumkin. Matritsaga faqat siz tekshirgan narsa kiradi.",
    },
  ],
};
