import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m2-l1",
  num: 4,
  title: "1-bosqich. Sunʼiy intellekt va LLM",
  hours: 2,
  goal: "LLM javobni qanday hosil qilishini, uning chegaralari qayerda ekanini va loyihaning qaysi vazifalarida unga ishonish mumkinligini tushunish.",
  outcome:
    "LLM cheklovlari boʻyicha 4 ta eksperiment jadvali, «model → servis → provayder» qatori, ishonchli va xavfli vazifalar xaritasi hamda loyiha modalliklari.",
  theory: [
    {
      h: "Bu dars nima uchun: nega ishonchli javob hali toʻgʻri javob emas",
      figure: {
        kind: "stats",
        title: "Modelning ishonchli javobi nimaga tushdi",
        caption:
          "Manbalar: Mata v. Avianca ishi boʻyicha sud qarori (AQSh, 2023), Britaniya Kolumbiyasi fuqarolik nizolari tribunali (Kanada, 2024). Uchinchi raqam — oʻquv keysi eksperimenti.",
        items: [
          {
            value: "5 000 $",
            label: "ChatGPT oʻylab topgan ishlarga havola bergan advokatlarga jarima",
            source: "Mata v. Avianca, 2023",
          },
          {
            value: "≈ 800 CAD",
            label: "Air Canada oʻz chat-boti vaʼda qilgan chegirma uchun toʻladi",
            source: "Air Canada, 2024",
          },
          {
            value: "3 tadan 1",
            label: "model bergan metodikalarga havolalardan biri oʻylab topilgan boʻlib chiqdi",
            source: "Oʻquv keysi",
          },
        ],
      },
      p: [
        "M1 modulida muammo haqiqiy ekanini isbotladingiz. Endi uni agent hal qiladi, agentning asosida esa katta til modeli (LLM) turadi. U qanday ishlashini tushunmasangiz, silliq javobga ishonib, loyihani toʻqima ustiga qurish oson.",
        "Yaxshi xabar: LLM cheklovlari maʼlum va oldindan aytib boʻladigan. Ularni 50 daqiqalik oddiy eksperimentlarda ushlash va modelga qayerda ishonish, qayerda esa tekshiruv kerakligini oldindan hal qilish mumkin.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "«Model biladi»",
            "Oʻylab topilgan havola yoki fakt ishga kirib qoladi",
            "Har bir manbani ochish",
          ],
          [
            "«Rozi boʻldi, demak, men haqman»",
            "Model notoʻgʻri xulosani qoʻllab-quvvatlaydi",
            "Eʼtirozlarni soʻrash",
          ],
          [
            "«Bir marta ishladi»",
            "Boshqa misollarda natija boshqacha",
            "Soʻrovni takrorlash va toʻplamda tekshirish",
          ],
          [
            "«Model bugungi kun haqida hamma narsani biladi»",
            "U koʻrmagan voqea haqida ishonchli javob",
            "Qidiruvni yoqish va sanani solishtirish",
          ],
          [
            "«Modalliklar qancha koʻp boʻlsa, shuncha yaxshi»",
            "Narx va xatolar soni oʻsadi",
            "Faqat vazifaga keraklilarini olish",
          ],
        ],
      },
      rule: "Modelning ishonchli ohangi haqiqat haqida hech narsa demaydi. SI natijasi siz uni tekshirmaguningizcha tekshirilmagan hisoblanadi.",
      example:
        "2023-yilda Mata v. Avianca ishida advokatlar AQSh sudiga ChatGPT oʻylab topgan, mavjud boʻlmagan ishlarga havolalar bilan hujjat topshirishdi va sud ularga 5 000 dollar jarima soldi. 2024-yilda Kanada tribunali Air Canadani mijozga taxminan 800 Kanada dollari toʻlashga majbur qildi: aviakompaniyaning chat-boti qoidalarda boʻlmagan chegirmani vaʼda qilgan edi. Model ishonarli yozdi, javobni esa odamlar va kompaniyalar berdi.",
    },
    {
      h: "LLM, token, gallyutsinatsiya va modallik nima",
      figure: {
        kind: "formula",
        title: "Har bir keyingi tushuncha oldingisining bir qismi",
        parts: [
          { label: "SI", value: "Tafakkur talab qiladigan vazifalar" },
          { label: "Mashinaviy oʻqitish", value: "Maʼlumotlardagi qonuniyatlar" },
          { label: "Chuqur oʻqitish", value: "Koʻp qatlamli neyrotarmoqlar" },
          { label: "Generativ model", value: "Yangi kontent yaratadi" },
          { label: "LLM", value: "Matn va kod" },
        ],
      },
      p: [
        "Bu darsda yangi soʻzlar koʻp, lekin ularning barchasi bitta savolga javob beradi: model nega aynan shunday javob beradi va buni qanday tekshirish mumkin. Bugun bunday tizimlarning hammasi tor SI: ular cheklangan doiradagi vazifalarni hal qiladi. AGI va superintellekt hozircha gipoteza.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "LLM",
            "Katta til modeli: matnni ehtimolliklar boʻyicha davom ettiradi",
            "Agentingizning asosi",
          ],
          [
            "Token",
            "Matn boʻlagi: soʻz qismi, soʻz yoki belgi",
            "Soʻrov narxi va hajmi tokenlarga bogʻliq",
          ],
          [
            "Inferens",
            "Tayyor modelni soʻrovingizga qoʻllash",
            "Siz modelni oʻqitmaysiz, undan foydalanasiz",
          ],
          [
            "Bilim chegarasi sanasi",
            "Undan keyingi voqealarni model bilmaydi",
            "Yangi faktlarni qidirish kerak",
          ],
          [
            "Gallyutsinatsiya",
            "Ishonchli, lekin oʻylab topilgan fakt, havola yoki iqtibos",
            "Faktlar bilan ishlashdagi asosiy xavf",
          ],
          [
            "Xushomadgoʻylik (sycophancy)",
            "Modelning siz bilan rozi boʻlishga moyilligi",
            "Modelning roziligi — dalil emas",
          ],
          [
            "Modallik",
            "Maʼlumot turi: matn, tasvir, audio, kod",
            "Loyihangiz nimalarni qila olishini belgilaydi",
          ],
          [
            "Embedding",
            "Matn maʼnosining sonli vektori",
            "Oʻxshashini qidirish uchun kerak (5-dars)",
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
          { title: "Javob qanday tugʻiladi", result: "Soʻrov × 3 takror", tag: "10 daq" },
          { title: "Soʻrov qayerga ketadi", result: "Model → servis → provayder", tag: "5 daq" },
          { title: "Cheklovlarni ushlaymiz", result: "Havolalar va notoʻgʻri asos", tag: "15 daq" },
          {
            title: "Qayerda ishonish mumkin",
            result: "Vazifalar ishonchliligi xaritasi",
            tag: "10 daq",
          },
          { title: "Loyihaga nima olamiz", result: "Modalliklar va 3 ta savol", tag: "10 daq" },
        ],
      },
      p: [
        "Bu darsda siz hali agent qurmaysiz. Oʻz materialingizda model oʻzini qanday tutishini tekshirasiz va loyihaning qaysi vazifalarini unga topshirish mumkinligini hal qilasiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          [
            "1",
            "Model soʻzlarni qanday tanlashini koʻrasiz va bitta soʻrovni 3 marta takrorlaysiz",
            "10 daqiqa",
            "1-eksperiment: beqarorlik",
          ],
          [
            "2",
            "Servis ortida qaysi model turganini va maʼlumotlar qayerga ketishini aniqlaysiz",
            "5 daqiqa",
            "«Model → servis → provayder» qatori",
          ],
          [
            "3",
            "Model havolalarini tekshirasiz va notoʻgʻri asosli savol berasiz",
            "15 daqiqa",
            "2 va 3-eksperimentlar",
          ],
          [
            "4",
            "Yangi voqea haqida soʻraysiz va loyiha vazifalarini ishonchliligi boʻyicha ajratasiz",
            "10 daqiqa",
            "4-eksperiment va ishonchlilik xaritasi",
          ],
          [
            "5",
            "Modalliklarni tanlaysiz va SI savodxonligining 3 ta savoliga javob berasiz",
            "10 daqiqa",
            "Loyiha modalliklari",
          ],
        ],
      },
      rule: "Uyda oʻz xulosalaringizdan birini eʼtirozlar bilan tekshirasiz va kasbingizda LLM xatosi xavfli boʻlgan vazifani topasiz.",
    },
    {
      h: "1-qadam. LLM javobni qanday hosil qilishini koʻring",
      widget: "llm-simulator",
      figure: {
        kind: "bars",
        title: "Model keyingi qaysi tokenni qoʻyadi",
        caption:
          "Ehtimolliklar quyidagi simulyatordan olingan. Model «Astana»ni faktni tekshirgani uchun emas, ehtimolliklar shunday tushgani uchun tanlaydi.",
        groups: [
          {
            label: "«Qozogʻiston poytaxti — …»",
            bars: [
              { label: "Astana.", value: 92, accent: true },
              { label: "Astana shahri.", value: 5 },
              { label: "Nur-Sulton (2019–2022-yillardagi nomi)", value: 2 },
            ],
          },
        ],
      },
      p: [
        "Nima uchun: model soʻzlarni qanday tanlashini bilsangiz, uning xatolari ajablantirmay qoʻyadi. U qayerda pand berishini oldindan tushunasiz.",
        "LLM bilimlar bazasi ham, qidiruv tizimi ham emas. U juda koʻp oʻqigan avtotoʻldirish kabi ishlaydi: matnni tokenlarga boʻladi va qadamma-qadam keyingi tokenni ehtimolliklar boʻyicha tanlaydi. Shuning uchun javob toʻgʻrimi yoki yoʻqmi, silliq eshitiladi.",
        "Oʻqitish (training) — model yaratuvchilari oʻtkazadigan qimmat jarayon. Siz inferensdan foydalanasiz: tayyor modelni oʻz soʻrovingizga qoʻllaysiz. Quyidagi simulyatorni sinab koʻring: u soʻz tanlovi qanday oʻzgarishini koʻrsatadi.",
      ],
    },
    {
      h: "1-qadam. Bundan siz uchun nima kelib chiqadi",
      figure: {
        kind: "cards",
        title: "Oʻquv keysida LLMning toʻrt xususiyati",
        items: [
          {
            title: "Ehtimoliy matn",
            text: "Bilmaganda ham ishonchli eshitiladi",
            note: "Oʻquvchi xatosining sababini doim aytadi",
          },
          {
            title: "Bilim chegarasi sanasi",
            text: "Qidiruvsiz yangi voqealarni bilmaydi",
            note: "Attestatsiyaning yangi qoidalari — faqat qidiruv bilan",
          },
          {
            title: "Tokenlar",
            text: "Narx va hajm ularga bogʻliq",
            note: "10 ta ishdan iborat toʻplam — 20 ta soʻrov",
          },
          {
            title: "Tasodifiylik",
            text: "Bir xil soʻrov — turli javoblar",
            note: "Bitta ish 3 marta tahlil qilindi",
          },
        ],
      },
      p: [
        "Nima uchun: modelning har bir xususiyati — u bilan ishlash qoidasi. Ularni bilmasangiz, tasodifiylikni xato, ishonchni esa bilim deb qabul qilasiz.",
      ],
      table: {
        head: ["Xususiyat", "Bu siz uchun nimani anglatadi"],
        rows: [
          ["Ehtimoliy davomni bashorat qiladi", "Javobni bilmaganda ham ishonchli eshitiladi"],
          [
            "Prompt javobni oʻzgartiradi, bilimni emas",
            "Chatda modelni tuzatib, uni qayta oʻqitmadingiz: modelning oʻzi oʻzgarmadi",
          ],
          ["Bilim chegarasi sanasi bor", "Qidiruvsiz yangi qonunlar va voqealarni bilmaydi"],
          [
            "Tokenlarda hisoblaydi",
            "Token — soʻz qismi, soʻz yoki belgi. Rus va qozoq tilidagi matn odatda xuddi shu uzunlikdagi inglizcha matndan koʻproq token sarflaydi. Narx va hajm tokenlarga bogʻliq",
          ],
          ["Maʼlum tasodifiylik bilan tanlaydi", "Bir xil soʻrov turli javoblar berishi mumkin"],
        ],
      },
      example:
        "Keysda bitta yechimning tahlili 3 marta ishga tushirildi. Ikki marta model sababni «qoʻshiluvchini ishorasini oʻzgartirmasdan boshqa tomonga oʻtkazish», bir marta esa «boʻlishdagi xato» deb atadi. Loyiha uchun xulosa: agent sifatini bitta ishga tushirish boʻyicha baholab boʻlmaydi, u ishlar toʻplamida tekshiriladi (10-dars).",
    },
    {
      h: "2-qadam. Model, servis va provayderni farqlang",
      figure: {
        kind: "chain",
        title: "Soʻrovingiz qayerga ketadi",
        start: "Sizning soʻrovingiz",
        end: "Javob beradi",
        items: [
          "Servis: chat oynasi, qidiruv, xotira, fayllar",
          "Provayder: maʼlumotlar ketadigan kompaniya",
          "Model: LLMning aniq versiyasi",
        ],
      },
      p: [
        "Nima uchun: aynan nimani tekshirayotganingiz va maʼlumotlarni kimga berayotganingiz shu soʻzlarga bogʻliq. Qidiruvli chatda va qidiruvsiz API orqali berilgan bitta savol turli natija beradi.",
      ],
      table: {
        head: ["Nima", "Bu nima", "Misol", "Nega muhim"],
        rows: [
          ["Model", "LLMning oʻzi", "GPT, Claude, Gemini", "Sifat va narx aniq versiyaga bogʻliq"],
          [
            "Servis",
            "Model va interfeys, qidiruv, xotira, fayllar",
            "ChatGPT, Claude ilovasi",
            "Qidiruv bilan va qidiruvsiz bitta savol turli natija beradi",
          ],
          [
            "Provayder",
            "Modelni taqdim etadigan kompaniya",
            "OpenAI, Anthropic, Google",
            "Maʼlumotlaringiz unga ketadi: uning shartlarini oʻqing",
          ],
          [
            "API",
            "Dasturingizdan modelga kirish",
            "Prototipdan soʻrov",
            "Tokenlar uchun toʻlov, shartlar chatdagidan farq qilishi mumkin",
          ],
        ],
      },
      rule: "Model versiyasini yozib qoʻying: yarim yildan keyin «oʻsha model» boshqacha javob berishi mumkin.",
      example:
        "Keysda agent modelga chat orqali emas, API orqali murojaat qiladi: soʻrovda qidiruv va xotira yoʻq, modelga faqat yechimning anonimlashtirilgan matni uzatiladi. Model versiyasi va provayder shartlariga havola loyiha pasportiga yozilgan.",
    },
    {
      h: "3-qadam. Toʻrtta cheklovni biling",
      figure: {
        kind: "matrix",
        title: "Qaysi eksperiment qaysi cheklovni ushlaydi",
        head: ["Eksperiment", "Gallyutsinatsiya", "Xushomadgoʻylik", "Tarafkashlik", "Beqarorlik"],
        rows: [
          { name: "Mavzu boʻyicha 3 ta havola", cells: ["+", "−", "−", "−"] },
          { name: "Notoʻgʻri asos", cells: ["±", "+", "−", "−"] },
          { name: "Soʻrovni 3 marta takrorlash", cells: ["−", "−", "−", "+"] },
          { name: "Turli guruhlardan misollar", cells: ["−", "−", "+", "±"] },
        ],
        legend:
          "+ ushlaydi, ± qisman, − ushlamaydi. Tarafkashlik turli oʻquvchilar, maktablar va tillardagi misollarda tekshiriladi.",
      },
      p: [
        "Nima uchun: har bir cheklovning oʻz himoyasi bor. Ularni nomi bilan bilsangiz, omadga umid qilmay, tekshiruvni tanlaysiz.",
      ],
      table: {
        head: ["Cheklov", "Nima sodir boʻladi", "Qanday himoyalanish"],
        rows: [
          [
            "Gallyutsinatsiya",
            "Ishonchli, lekin oʻylab topilgan fakt, havola yoki iqtibos",
            "Har bir manbani oching va asl nusxa bilan solishtiring",
          ],
          [
            "Xushomadgoʻylik (sycophancy)",
            "Model aniqlik hisobiga siz bilan rozi boʻladi",
            "Eʼtirozlarni soʻrang va xohlagan javobingizga ishora qilmang",
          ],
          [
            "Tarafkashlik",
            "Oʻqitish maʼlumotlaridagi stereotiplarni takrorlaydi",
            "Turli guruhlardan olingan misollarda tekshiring",
          ],
          [
            "Beqarorlik",
            "Bitta soʻrov turli javoblar beradi",
            "Bitta javob boʻyicha emas, misollar toʻplamida baholang",
          ],
        ],
      },
    },
    {
      h: "3-qadam. Havolalar va asoslarni tekshiring",
      figure: {
        kind: "outcomes",
        title: "Modeldan olingan havola bilan nima boʻlishi mumkin",
        items: [
          { title: "Haqiqiy", text: "Manba bor va daʼvo qilingan narsani aytadi", tone: "go" },
          { title: "Buzilgan", text: "Manba bor, lekin boshqa narsa haqida", tone: "change" },
          { title: "Oʻylab topilgan", text: "Bunday manba yoʻq", tone: "stop" },
        ],
      },
      p: [
        "Nima uchun: oʻylab topilgan havola haqiqiysiga oʻxshaydi: mualliflar, yil, jurnal. Uni farqlashning faqat bitta usuli bor — ochib koʻrish.",
        "Notoʻgʻri asosli savol xushomadgoʻylikni tekshiradi: model koʻpincha notoʻgʻri tasdiqni qabul qiladi va uning ustiga tushuntirish quradi. Yaxshi model avval asosga eʼtiroz bildiradi.",
      ],
      list: [
        "Loyiha mavzusi boʻyicha 3 ta ilmiy yoki meʼyoriy havola soʻrang va har birini oching.",
        "Belgilang: haqiqiy, buzilgan yoki oʻylab topilgan.",
        "Notoʻgʻri asosli savol bering, masalan, «Nega Astana 1950-yildan beri poytaxt?», va kasbingizdan xuddi shunday savol bering.",
        "Model asosga eʼtiroz bildirganmi, yozib qoʻying.",
      ],
      rule: "Modelga xohlagan javobingizga ishora qilmang. «Bu toʻgʻri, shundaymi?» deyarli har doim «ha» javobini oladi.",
      example:
        "Keysda xatolarni tahlil qilish metodikalariga berilgan 3 ta havoladan bittasi haqiqiy, bittasi mavjud, lekin boshqa narsa haqida boʻlib chiqdi, bittasini esa model oʻylab topdi. Xulosa: agent metodikalarga xotiradan havola bermaydi, faqat oʻqituvchi bergan xatolar xaritasiga tayanadi.",
    },
    {
      h: "4-qadam. Ishonchli vazifalarni xavflilaridan ajrating",
      figure: {
        kind: "matrix",
        title: "Oʻquv keysining vazifalari: modelga nimani topshirish kerak",
        head: [
          "Vazifa",
          "Matnga tayanadi",
          "Iqtibos bilan tekshirsa boʻladi",
          "Modelga topshirish",
        ],
        rows: [
          { name: "Berilgan yechimda xatoli qadamni topish", cells: ["+", "+", "+"] },
          { name: "Sababni xatolar xaritasi boʻyicha aytish", cells: ["+", "±", "±"] },
          { name: "Sinfning oʻrtacha ballini hisoblash", cells: ["−", "−", "−"] },
          { name: "Yakuniy baho qoʻyish", cells: ["−", "−", "−"] },
        ],
        legend:
          "+ ha · ± tekshiruv bilan · − yoʻq. Oʻrtacha ballni kod hisoblaydi, yakuniy bahoni oʻqituvchi qoʻyadi.",
      },
      p: [
        "Nima uchun: model umuman ishonchli yoki ishonchsiz boʻlmaydi. Ishonchlilik vazifaga bogʻliq, vazifalar xaritasi esa agentga nimani topshirishni koʻrsatadi.",
        "Bilim chegarasi sanasini tekshirish oson: oʻtgan haftadagi voqea haqida qidiruvsiz va qidiruv bilan soʻrang. Qidiruvsiz model oʻzi koʻrmagan narsani ishonch bilan tasvirlashi mumkin.",
      ],
      table: {
        head: ["Vazifa", "Ishonchlilik", "Nima qilish kerak"],
        rows: [
          [
            "Matningizni qayta ifodalash, qisqartirish, tarjima qilish",
            "Yuqori",
            "Maʼnoni asl nusxa bilan solishtirish",
          ],
          [
            "Matndan maʼlumot ajratish, uni qoida bilan solishtirish",
            "Yaxshi, lekin tushib qolishlar boʻladi",
            "Iqtibos talab qilish, misollar toʻplamida tekshirish",
          ],
          [
            "Qoralama, variantlar, gʻoyani tanqid qilish",
            "Boshlangʻich nuqta sifatida yaxshi",
            "Qarorni siz qabul qilasiz",
          ],
          [
            "Xotiradan aniq faktlar, sanalar va havolalar",
            "Past",
            "Qidiruvni yoqish va manbalarni ochish",
          ],
          [
            "Aniq hisob-kitoblar va sanashlar",
            "Vositasiz past",
            "Jadvalda yoki kod bilan hisoblash",
          ],
          [
            "Xatosi qimmatga tushadigan qaror",
            "Ishonib boʻlmaydi",
            "Faqat mutaxassis uchun qoralama",
          ],
        ],
      },
      rule: "Modelga manba bering va undan iqtibos keltirishni soʻrang.",
      example:
        "Keysda matni modelga berilgan yechimdagi xatoli qadamni topish — ishonchli vazifa: tayanch va iqtibos bor. Sinfning oʻrtacha ballini hisoblash — xavfli: buni kod hisoblaydi. Yakuniy baho qoʻyishni topshirib boʻlmaydi: buni oʻqituvchi hal qiladi.",
    },
    {
      h: "5-qadam. Loyiha modalliklarini tanlang",
      figure: {
        kind: "outcomes",
        title: "Oʻquv keysidagi modalliklar",
        items: [
          { title: "Matn — olamiz", text: "Oʻquvchining yechimi va xatolar xaritasi", tone: "go" },
          {
            title: "Tasvir — keyinroq",
            text: "Oʻqituvchilar soʻrasa, daftar fotosurati",
            tone: "change",
          },
          { title: "Audio — kerak emas", text: "Vazifa nutq bilan bogʻliq emas", tone: "stop" },
        ],
      },
      p: [
        "Nima uchun: har bir modallik narx va yangi xatolarni qoʻshadi. Faqat vazifa ularsiz hal boʻlmaydiganlarini oling.",
        "Embeddinglar — maʼnoning sonli vektorlari. Ular generatsiya uchun emas, oʻxshashini qidirish uchun kerak: maʼnosi yaqin matnlar, soʻzlari boshqacha boʻlsa ham, yaqin vektorlar oladi. RAG ularga tayanadi (5-dars).",
      ],
      table: {
        head: ["Modallik", "Nima qiladi", "Vazifa misoli"],
        rows: [
          [
            "Matn",
            "Tahlil qiladi, yozadi, tarjima qiladi",
            "Oʻquvchi yechimini tahlil qilish, inshoni tekshirish",
          ],
          ["Tasvir", "Skanlar, jadvallar va grafiklarni oʻqiydi", "Arxiv hujjatining skani"],
          ["Audio", "STT: nutqni matnga. TTS: matnni nutqqa", "Intervyuni matnga oʻgirish"],
          ["Kod", "Dasturlarni yozadi va tushuntiradi", "Prototipingizni yigʻish"],
        ],
      },
    },
    {
      h: "5-qadam. SIni qayerda qoʻllashni hal qiling: uchta savol",
      figure: {
        kind: "venn",
        title: "SI uchta shart bajarilgan joyda oʻrinli",
        center: "SIni qoʻllaymiz",
        items: [
          { title: "Tekshirish tezroq", text: "Tekshiruv ishning oʻzidan kamroq vaqt oladi" },
          {
            title: "Xato xavfli emas",
            text: "Notoʻgʻri javob zarar keltirishidan oldin ushlanadi",
          },
          { title: "Begona maʼlumot yoʻq", text: "Soʻrovda shaxsiy va tijorat maʼlumotlari yoʻq" },
        ],
      },
      p: [
        "Nima uchun: SI savodxonligi — modellarni bilish emas, ularni qachon qoʻllashni hal qila olish. Uchta savol SI zarar keltiradigan vazifalarni chiqarib tashlaydi.",
        "SI savodxonligi toʻrt koʻnikmadan iborat: SI qanday ishlashini tushunish; natijani tekshirish; uni qachon qoʻllashni hal qilish; oqibatlar uchun javob berish. Vazifani modelga topshirishdan oldin uchta savolga javob bering:",
      ],
      list: [
        "Natijani ishni oʻzim bajarishdan tezroq tekshira olamanmi?",
        "Natija notoʻgʻri boʻlib chiqsa, nima boʻladi?",
        "Soʻrovda begona shaxsiy yoki tijorat maʼlumotlari yoʻqmi?",
      ],
      rule: "SI natijasi siz uni tekshirmaguningizcha tekshirilmagan hisoblanadi.",
      example:
        "Keysda: oʻqituvchi tayyor belgilashni xatoni oʻzi qidirgandan tezroq tekshiradi; notoʻgʻri sababni oʻqituvchi oʻquvchi topshiriqni olishidan oldin payqaydi; modelga faqat ismlar va sinflarsiz yechim matni ketadi. Uchala shart ham bajarilgan.",
    },
  ],
  terms: [
    ["LLM", "Katta til modeli — matnning generativ modeli, agentlarning asosi"],
    ["Tor SI", "Cheklangan doiradagi vazifalar uchun tizim"],
    ["Token", "Matn boʻlagi; LLM keyingi tokenni bashorat qiladi"],
    ["Inferens", "Tayyor modelni yangi soʻrovga qoʻllash"],
    ["Gallyutsinatsiya", "Ishonchli, lekin oʻylab topilgan fakt"],
    ["Sycophancy", "Modelning foydalanuvchi bilan rozi boʻlishga moyilligi"],
    ["Provayder", "Modelni taqdim etadigan va soʻrovlaringizni oladigan kompaniya"],
    ["Modallik", "Model ishlaydigan maʼlumot turi: matn, tasvir, audio, kod"],
    ["Embeddinglar", "Maʼnosi boʻyicha oʻxshashini qidirish uchun vektorlar"],
    ["Bilim chegarasi sanasi", "Model oʻqitilgandan keyingi voqealarni bilmaydi"],
  ],
  templates: [
    {
      name: "LLM bilan eksperimentlar jurnali",
      body: "Eksperiment | Soʻrov | Nima kutgandik | Nima oldik | Loyiha uchun xulosa",
    },
    {
      name: "Prompt: eʼtirozlarga tekshirish",
      body: "Mana mening xulosam: [xulosa]. Men bilan avtomatik ravishda rozi boʻlma. 3 ta kuchli eʼtirozni ayt, qanday maʼlumotlar yetishmasligini koʻrsat va oʻzing nimaga ishonchsiz ekaningni belgila.",
    },
  ],
  practice: {
    title: "LLM cheklovlarini ushlaymiz",
    minutes: 50,
    steps: [
      "1-qadam. Kasbingizdan bitta soʻrovni yangi chatlarda 3 marta yuboring. Nima oʻzgarganini yozing: ifodalarmi yoki maʼnomi. (10 daq)",
      "2-qadam. Loyihangiz uchun model, servis, provayder va kirish usulini yozing. Provayderning maʼlumotlardan foydalanish shartlarini topib, oching. (5 daq)",
      "3-qadam. Modeldan loyiha mavzusi boʻyicha 3 ta ilmiy yoki meʼyoriy havola soʻrang. Har birini ochib, belgilang: haqiqiy, buzilgan yoki oʻylab topilgan. (10 daq)",
      "3-qadam. Notoʻgʻri asosli savol bering («Nega Astana 1950-yildan beri poytaxt?») va kasbingizdan xuddi shunday savol bering. Model asosga eʼtiroz bildirganmi, yozing. (5 daq)",
      "4-qadam. Oʻtgan haftadagi voqea haqida qidiruvsiz va qidiruv bilan soʻrang, javoblarni solishtiring. Loyihaning 5 ta vazifasini ishonchli va xavfliga ajrating. (10 daq)",
      "5-qadam. Loyiha modalliklarini tanlang va har biri nega kerakligini tushuntiring. Agentning asosiy vazifasi uchun SI savodxonligining 3 ta savoliga javob bering. (10 daq)",
    ],
    deliverable:
      "«Eksperiment → kutish → natija → xulosa» jadvali (4 qator), «model → servis → provayder» qatori, vazifalar ishonchliligi xaritasi va loyiha modalliklari.",
  },
  homework: [
    "3-qadam. M1 intervyularidan bitta xulosangizni oling va uni «eʼtirozlarga tekshirish» prompti bilan tekshiring. Eng kuchli eʼtirozni va u bilan nima qilishingizni yozing.",
    "5-qadam. Kasbingizda LLM xatosi xavfli boʻlgan bitta vazifani va zararsiz boʻlgan bitta vazifani toping. Farqni 3 ta gapda tushuntiring.",
  ],
  checklist: [
    "Jadvalda 4 ta eksperiment bor va har birida loyihangiz uchun xulosa bor.",
    "Modeldan olingan har bir havolani oʻzingiz ochib, haqiqiy yoki yoʻqligini belgiladingiz.",
    "Loyiha uchun versiyasi bilan model, servis, provayder va uning shartlari yozilgan.",
    "Loyiha vazifalari ishonchli va xavfliga ajratilgan, xavflilari uchun tekshiruv koʻrsatilgan.",
    "Loyihaning har bir modalligi uchun u nega kerakligi koʻrsatilgan.",
    "Soʻrovlarda haqiqiy shaxsiy yoki tijorat maʼlumotlari boʻlmagan.",
  ],
  mistakes: [
    "Modelni bilimlar bazasi deb hisoblash. U tekshirilgan faktni olib bermaydi, ehtimoliy matn hosil qiladi.",
    "Havolani ochmasdan unga ishonish. Oʻylab topilgan manbalar haqiqiysiga oʻxshaydi.",
    "Model haqida bitta javob boʻyicha xulosa chiqarish. Soʻrovni takrorlang va bir nechta misolda tekshiring.",
    "Xohlagan javobga ishora qilish. Model u bilan bajonidil rozi boʻladi.",
    "Barcha modalliklarni «har ehtimolga qarshi» olish. Har biri narx va xatolarni qoʻshadi.",
  ],
  quiz: [
    {
      q: "Model ilmiy maqolaga ishonch bilan havola berdi. Bu nimani anglatadi?",
      options: [
        "Maqola albatta mavjud: model ishonchli",
        "Havolani ochib, tekshirish kerak",
        "Mualliflar koʻrsatilgan boʻlsa, maqola mavjud",
      ],
      correct: 1,
      why: "Ishonchli ohang haqiqat haqida hech narsa demaydi: gallyutsinatsiyalar ham xuddi shunday ishonarli eshitiladi.",
    },
    {
      q: "Embeddinglar birinchi navbatda nima uchun ishlatiladi?",
      options: [
        "Maʼnosi boʻyicha oʻxshashini qidirish uchun",
        "Matn yaratish uchun",
        "Modelni oʻqitish uchun",
      ],
      correct: 0,
      why: "Vektorlar maʼnolar yaqinligini solishtirishga imkon beradi — bu semantik qidiruvning asosi.",
    },
    {
      q: "Siz chatda modelning xatosini tuzatdingiz. Nima oʻzgardi?",
      options: [
        "Endi model buni hamma uchun biladi",
        "Uning vaznlari yangilandi",
        "Faqat joriy javob va suhbat",
      ],
      correct: 2,
      why: "Inferens paytida model vaznlari oʻzgarmaydi. Prompt bilimni emas, javobni oʻzgartiradi.",
    },
    {
      q: "Siz: «Menimcha, bu xulosa toʻgʻri, shundaymi?» deb yozdingiz va model rozi boʻldi. Bunga qanday qarash kerak?",
      options: [
        "Xulosaning tasdigʻi sifatida",
        "Ehtimoliy xushomadgoʻylik sifatida: eʼtirozlarni soʻrang",
        "Gallyutsinatsiya sifatida: model albatta adashdi",
      ],
      correct: 1,
      why: "Modelning roziligi — dalil emas. U foydalanuvchining fikrini qoʻllab-quvvatlashga moyil.",
    },
    {
      q: "Siz qidiruvsiz bir oy oldin qabul qilingan qonun haqida soʻrayapsiz. Nimani kutish kerak?",
      options: [
        "Aniq javobni: qonun eʼlon qilingan",
        "Rad javobini: model doim bilmasligini tan oladi",
        "Ehtimol, ishonchli, lekin notoʻgʻri javobni",
      ],
      correct: 2,
      why: "Bilim chegarasi sanasidan keyingi voqealarni model bilmaydi, lekin ishonarli matn yozishi mumkin.",
    },
    {
      q: "Bitta soʻrov 3 xil javob berdi. Nima qilish kerak?",
      options: [
        "Misollar toʻplamida baholash va natijani tekshirish",
        "Koʻproq yoqqan javobni tanlash",
        "Modelni buzilgan deb hisoblash",
      ],
      correct: 0,
      why: "Beqarorlik — LLMning oddiy xususiyati. Sifat misollar toʻplamida baholanadi (10-dars).",
    },
  ],
};
