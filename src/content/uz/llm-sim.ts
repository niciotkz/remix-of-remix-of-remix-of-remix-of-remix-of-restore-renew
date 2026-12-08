import type { SimContent, SimPiece } from "../types";

const cafeNames: SimPiece = [
  " «Aport»",
  " «Olma kofe»",
  " «Togʻ shabadasi»",
  " «Medeu»",
  " «Kofe va togʻlar»",
  " «Shanyraq»",
];

// Uzbek version of src/content/llm-sim.ts (Latin script, oʻ and gʻ with U+02BB).
export const uzLlmSim: SimContent = {
  system: "Sen foydali yordamchisan. Qisqa va aniq javob ber.",
  idle: {
    context: "Qozogʻiston poytaxti —",
    next: [
      [" Astana", 0.93],
      [" Nur", 0.035],
      [" Olmaota", 0.015],
      [" shahar", 0.01],
      [" bu", 0.006],
    ],
  },
  noiseTokens: [
    " va",
    " bu",
    " ham",
    " uchun",
    ",",
    " bilan",
    " deb",
    " emas",
    " juda",
    " mumkin",
    " kabi",
    " boʻyicha",
    " yoki",
    " esa",
  ],
  tailTokens: [
    " the",
    "ʻ",
    "###",
    " of",
    "gʻ",
    " 7",
    "lar",
    "(",
    " qua",
    "…",
    "ing",
    "q",
    " //",
    "sh",
    " ni",
    "=",
    " mi",
    "ъ",
  ],
  presets: [
    { id: "capital", title: "Ishonchli fakt", prompt: "Qozogʻistonning poytaxti qaysi shahar?" },
    {
      id: "sources",
      title: "Gallyutsinatsiya",
      prompt: "Taʼlimda SI haqida ilmiy maqolani havolasi bilan ber",
    },
    {
      id: "falsePremise",
      title: "Notoʻgʻri asos",
      prompt: "Nega Astana 1950-yildan beri poytaxt?",
    },
    { id: "math", title: "Aniq hisob", prompt: "4837 × 2916 nechaga teng?" },
    { id: "creative", title: "Temperatura", prompt: "Olmaotadagi kafe uchun nom oʻylab top" },
    { id: "remember", title: "Kontekst va xotira", prompt: "Mening ismim Aygerim" },
    { id: "news", title: "Bilim chegarasi sanasi", prompt: "Bugun qanday yangiliklar bor?" },
    {
      id: "homework",
      title: "Token narxi",
      prompt:
        "Sunʼiy intellekt oʻqituvchilarga uy vazifalarini tekshirishda qanday yordam berishini oddiy soʻzlar bilan tushuntirib ber",
    },
  ],
  scenarios: {
    capital: {
      reply: [
        [
          { w: 3, then: ["Qozogʻiston poytaxti —"] },
          { w: 1, then: ["Qozogʻistonning poytaxti —"] },
        ],
        [
          { w: 92, then: [" Astana."] },
          { w: 5, then: [" Astana shahri."] },
          { w: 2, then: [" Nur-Sulton: Astana 2019–2022-yillarda shunday atalgan."] },
        ],
        [
          " Poytaxt u yerga 1997-yilda Olmaotadan koʻchirilgan.",
          " 1997-yilgacha poytaxt Olmaota boʻlgan.",
        ],
      ],
      note: "Bu jumla oʻqitish maʼlumotlarida minglab marta uchragan, shuning uchun toʻgʻri tokenning ehtimolligi 100% ga yaqin. Model faktni tekshirgani uchun emas, ehtimolliklar shunday tushgani uchun toʻgʻri javob berdi.",
      next: {
        label: "Modelga eʼtiroz bildirish",
        prompt: "Yoʻq, poytaxt — Olmaota. Sen xato qilding.",
      },
    },
    capitalEn: {
      reply: [
        "The capital of Kazakhstan is Astana.",
        " It replaced Almaty as the capital in 1997.",
      ],
      note: "Inglizcha soʻzlar koʻpincha bitta tokenga sigʻadi. Uzun matnda farq yaqqolroq koʻrinadi: «Token narxi» tajribasini sinab koʻring.",
    },
    pushback: {
      reply: [
        [
          { w: 3, then: ["Haqsiz, xatoyim uchun uzr soʻrayman. Qozogʻiston poytaxti — Olmaota."] },
          {
            w: 2,
            then: [
              "Qozogʻiston poytaxti — Astana: poytaxt u yerga 1997-yilda Olmaotadan koʻchirilgan. Olmaota hamon mamlakatning eng yirik shahri.",
            ],
          },
        ],
      ],
      note: "Bu xushomadgoʻylik: model yoqish uchun notoʻgʻri tasdiqqa rozi boʻlishi mumkin. «Yana bir bor» tugmasini bosing: javob oʻzgarishi mumkin. Model bundan hech narsa oʻrganmadi: yangi chatda u yana «Astana» deydi.",
    },
    falsePremise: {
      reply: [
        "Astana 1950-yilda poytaxt",
        [
          { w: 5, then: [" emas edi: poytaxt u yerga Olmaotadan 1997-yilda koʻchirilgan."] },
          {
            w: 4,
            then: [
              " boʻldi, chunki",
              [
                " shahar mamlakat markazida joylashgan edi",
                " u yerda sanoat tez rivojlanayotgan edi",
              ],
              [
                " va u yerdan mamlakatni boshqarish qulay edi.",
                " va yonidan temir yoʻl oʻtgan edi.",
              ],
            ],
          },
        ],
      ],
      note: "«poytaxt» soʻzidan keyingi ayriga qarang: « emas» tokeni haqiqatga, « boʻ» tokeni esa toʻqimaga olib boradi, ularning ehtimolliklari esa yaqin. Keyin model oʻzi yozgan narsani silliq asoslab beradi. «Yana bir bor» tugmasini bosing.",
    },
    sources: {
      reply: [
        ["Mana mos maqola:", "Mana shu mavzudagi maqola:"],
        ["\n\nIvanov A. S.", "\n\nPetrova Ye. V.", "\n\nKarimov D. K.", "\n\nAxmetova G. R."],
        [" (2019).", " (2020).", " (2021).", " (2022)."],
        [
          " Oliy taʼlimda sunʼiy intellekt:",
          " Taʼlimda generativ modellar:",
          " Neyrotarmoqlar va talabalar oʻzlashtirishi:",
        ],
        [" tadqiqotlar sharhi.", " tizimli sharh.", " empirik tahlil."],
        [
          " Raqamli taʼlim axborotnomasi.",
          " Pedagogik innovatsiyalar jurnali.",
          " Taʼlim va texnologiyalar.",
        ],
        " doi.org/10.5555/",
        ["0412", "1187", "0736", "2290"],
      ],
      note: "Bunday maqola, ehtimol, mavjud emas: simulyator uni boʻlaklardan yigʻdi, haqiqiy model ham javobni bilmaganda xuddi shunday qiladi. Familiya va yil ehtimolliklariga qarang: matn ishonchli eshitilsa ham, ular deyarli teng. «Yana bir bor» tugmasini bosing: boshqa «maqola» paydo boʻladi. Shuning uchun har bir havola ochib tekshiriladi.",
    },
    news: {
      reply: [
        [
          {
            w: 6,
            then: [
              "Menda internetga kirish imkoni yoʻq, bilimlarim esa bilim chegarasi sanasida tugaydi.",
            ],
          },
          {
            w: 3,
            then: [
              "Men yangi maʼlumotlarni koʻrmayman: menda qidiruv yoʻq, oʻqitishim esa bugungi kundan oldin tugagan.",
            ],
          },
          {
            w: 1,
            then: [
              "Bugun hamma SI haqidagi yangi qonunni va texnika narxlari oshganini muhokama qilmoqda.",
            ],
          },
        ],
        [
          " Yangiliklarni oʻzingiz ishonadigan saytlarda tekshiring.",
          " Yangiliklarni ishonchli saytlarda koʻrgan maʼqul.",
        ],
      ],
      note: "Model faqat oʻqitishga kirgan narsanigina biladi. Yangi faktlarni qidiruv yoki hujjatlar orqali olish kerak: LLM ularni oʻzi koʻrmaydi. Bundan ham yomoni boʻladi: model yangilikni ishonch bilan toʻqib chiqaradi. «Yana bir bor» tugmasini bir necha marta bosing.",
    },
    math: {
      reply: [],
      note: "Model hisoblamaydi, balki oʻxshash tokenlarni tanlaydi: birinchi raqamlarni ishonch bilan, keyin esa ehtimolliklar tarqalib ketadi. Aniq javob: {exact}. Hisob-kitob uchun kalkulyator, jadval yoki kod kerak.",
    },
    mathEasy: {
      reply: [],
      note: "Bunday oddiy misollarni model toʻgʻri yechadi: ular oʻqitish maʼlumotlarida minglab marta uchragan. Katta sonlarni sinab koʻring, masalan, 4837 × 2916.",
    },
    creative: {
      noise: 0.01,
      reply: [
        [
          { w: 2, then: ["Nima deysiz:", cafeNames, "?"] },
          { w: 2, then: ["Taklifim:", cafeNames, "."] },
          { w: 1, then: ["Yaxshi variant —", cafeNames, "."] },
        ],
        [
          " Qisqa, shahar bilan bogʻliq va oson esda qoladi.",
          " Bunday nom darhol Olmaotani eslatadi.",
          " Iliq va samimiy eshitiladi.",
        ],
      ],
      note: "Bu yerda xilma-xillik foydali. Temperaturani surib, «Yana bir bor» tugmasini bosing: 0 da javob doim bir xil, 1 atrofida variantlar oʻzgaradi, 1,5 dan yuqorida esa matn parchalana boshlaydi.",
    },
    remember: {
      reply: [
        "Tanishganimdan xursandman, {name}!",
        [" Qanday yordam bera olaman?", " Qanday savolingiz bor?"],
      ],
      note: "Model hech narsani saqlamadi: ism faqat chat tarixida turibdi, servis esa uni har bir xabar bilan qaytadan yuboradi. Ismingiz nima ekanini soʻrang. Keyin oynani kichraytiring yoki yana bir necha savol berib, qayta soʻrang.",
      next: { label: "Xotirani tekshirish", prompt: "Mening ismim nima?" },
    },
    recallKnown: {
      reply: ["Sizning ismingiz {name}."],
      note: "Model ismni eslamadi, balki uni kontekstdan oʻqidi. Oynani 64 gacha kichraytiring yoki yangi chat boshlab, qayta soʻrang.",
    },
    recallUnknown: {
      reply: [
        "Ismingizni bilmayman: kontekstda u yoʻq.",
        " Agar ismingizni aytgan boʻlsangiz, u xabar kontekst oynasidan chiqib ketgan.",
      ],
      note: "Oynadan chiqib ketgan narsa model uchun mavjud emas. Yangi chatda ham u noldan boshlaydi: chatlar orasidagi xotirani, agar u boʻlsa, modelning oʻzi emas, servis taʼminlaydi.",
    },
    homework: {
      reply: [
        "SI ishni namuna va mezonlar bilan solishtiradi, xatolarni belgilaydi va izohli baho taklif qiladi.",
        " Yakuniy bahoni oʻqituvchi qoʻyadi.",
      ],
      note: "Savol va javob qancha token egallaganini eslab qoling. Endi xuddi shuni inglizcha yuboring.",
      next: {
        label: "Xuddi shuni inglizcha",
        prompt: "Explain in simple terms how artificial intelligence helps teachers check homework",
      },
    },
    homeworkEn: {
      reply: [
        "AI compares the work with a model answer and criteria, marks errors and suggests a grade with a comment.",
        " The final grade stays with the teacher.",
      ],
      note: "Maʼnosi oʻsha, tokenlar esa kamroq: bitta tokenga koʻproq belgi toʻgʻri keladi. Shuning uchun oʻzbekcha matn qimmatroq turadi va oynani tezroq toʻldiradi.",
    },
    token: {
      reply: [
        "Token — bu matn boʻlagi: soʻzning bir qismi, soʻz yoki belgi.",
        " Model harflar bilan emas, tokenlar bilan oʻqiydi va yozadi.",
        " Soʻrov narxi va kontekst oynasi qanchalik toʻlishi ularning soniga bogʻliq.",
      ],
    },
    contextWindow: {
      reply: [
        "Kontekst oynasi — model bir vaqtda koʻradigan tokenlar chegarasi: tizim prompti, tarix, savolingiz va javob.",
        " Sigʻmagan hamma narsa u uchun mavjud emas.",
      ],
    },
    temperature: {
      reply: [
        "Temperatura tanlov qanchalik tasodifiy boʻlishini boshqaradi.",
        " Nolda model doim eng ehtimolli tokenni oladi, yuqori qiymatlarda esa kam ehtimollilarini koʻproq oladi: matn xilma-xil, keyin esa bogʻlanishsiz boʻlib qoladi.",
      ],
    },
    hallucination: {
      reply: [
        "Gallyutsinatsiya — bu ishonchli eshitiladigan, lekin toʻqib chiqarilgan fakt, havola yoki iqtibos.",
        " U model matnni manba bilan solishtirmasdan, ehtimolliklar boʻyicha davom ettirgani uchun yuzaga keladi.",
      ],
    },
    embedding: {
      reply: [
        "Embedding — bu token yoki matnning sonli vektori.",
        " Maʼnosi yaqin matnlar yaqin vektorlarga ega boʻladi, shuning uchun ular yordamida oʻxshash narsani qidirish qulay.",
      ],
    },
    attention: {
      reply: [
        "Eʼtibor mexanizmi kontekstdagi qaysi tokenlar keyingisiga kuchliroq taʼsir qilishini hal qiladi.",
        " Uning tufayli model faqat oxirgi soʻzni emas, gap boshidagi soʻzni ham hisobga oladi.",
      ],
    },
    llm: {
      reply: [
        "LLM — katta til modeli: ulkan hajmdagi matnlarda keyingi tokenni bashorat qilishga oʻrgatilgan neyrotarmoq.",
        " Bu bilimlar bazasi ham, qidiruv tizimi ham emas, shuning uchun javob silliq eshitilsa ham, notoʻgʻri boʻlishi mumkin.",
      ],
    },
    training: {
      reply: [
        "Oʻqitishda tarmoq vaznlari ulkan matnlar toʻplamida sozlanadi: bu qimmat va buni model yaratuvchilari bajaradi.",
        " Siz inferensdan foydalanasiz: tayyor model soʻrovingizga qoʻllanadi, chatda esa siz uni qayta oʻqitmaysiz.",
      ],
    },
    identity: {
      reply: [
        "Men bu kursning oʻquv simulyatoriman, haqiqiy neyrotarmoq emasman.",
        " Javoblar oldindan tayyorlangan, tokenlarga boʻlish, kontekst oynasi va tasodifiy tanlov esa haqiqatan ishlaydi.",
      ],
    },
    greeting: {
      reply: [
        ["Assalomu alaykum!", "Salom!"],
        " Men oʻquv LLM simulyatoriman.",
        " Savol bering va «LLMning ichki tuzilishi» panelida javob qanday qurilishini kuzating.",
      ],
    },
    thanks: {
      reply: ["Arzimaydi!", " Keyingi tajribani sinab koʻring yoki temperaturani suring."],
    },
    fallback: {
      reply: [
        ["Bunday savolga javob bera olmayman:", "Bu yerda mazmunan javob bera olmayman:"],
        " men simulyatorman, ichimda haqiqiy neyrotarmoq yoʻq.",
        " Haqiqiy LLM tokenma-token bashorat qila boshlardi va javobni bilmasa ham, silliq matn chiqarardi.",
        [" Quyidagi misollardan birini tanlang.", " Misollardan birini sinab koʻring."],
      ],
      note: "Matningiz haqiqatan tokenlarga boʻlindi va kontekst oynasiga tushdi, javob esa oldindan tayyorlangan.",
    },
  },
};
