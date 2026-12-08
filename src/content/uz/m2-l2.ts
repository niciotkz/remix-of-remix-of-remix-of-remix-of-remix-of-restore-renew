import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m2-l2",
  num: 5,
  title: "2-bosqich. Modeldan agentga",
  hours: 2,
  goal: "Chat-bot, workflow va agentni farqlash, prototipni komponentlarga ajratish va uning avtonomligini cheklash.",
  outcome:
    "Asoslangan «workflow yoki agent» tanlovi, 6 komponentli sxema, 2–4 ta vosita, toʻxtash sharti va avtonomlik darajasi, 3 qadamli mashq uchun workflow.",
  theory: [
    {
      h: "Bu dars nima uchun: nega «agent» har doim ham eng yaxshi javob emas",
      figure: {
        kind: "stats",
        title: "Tizimda keragidan koʻp erkinlik boʻlsa, nima boʻladi",
        caption:
          "Manbalar: Gartner prognozi (2025-yil iyun), SaaStr va Replitning ommaviy bayonotlari (2025-yil iyul).",
        items: [
          {
            value: "40%+",
            label:
              "agentli SI loyihalari xarajatlar va xavflar zaif nazorat qilingani sababli 2027-yil oxirigacha yopiladi",
            source: "Gartner prognozi, 2025",
          },
          {
            value: "1 ta baza",
            label:
              "ishchi maʼlumotlarni Replit agenti kod muzlatilgan paytda oʻchirib yubordi, garchi unga kodni oʻzgartirish taqiqlangan boʻlsa ham",
            source: "SaaStr, 2025",
          },
        ],
      },
      p: [
        "4-darsda model qanday ishlashini bilib oldingiz. Endi undan M1 modulidagi muammoni hal qiladigan prototip yigʻish kerak. Vasvasa — darhol hamma narsani oʻzi qiladigan «haqiqiy agent» qurish. Lekin tizimda erkinlik qancha koʻp boʻlsa, u shuncha qimmat, shuncha yomon tekshiriladi va xatolari shuncha xavfli.",
        "Bu dars qogʻozdagi loyihalash haqida: qanday turdagi tizim kerak, u qanday qismlardan iborat, u nimani oʻzi qila oladi va nimani faqat inson tasdigʻi bilan.",
      ],
      table: {
        head: ["Tuzoq", "Nima sodir boʻladi", "Nima himoya qiladi"],
        rows: [
          [
            "«Bizga agent kerak»",
            "Qadamlar zanjiri yetarli boʻlgan joyda murakkab tizim",
            "Vazifa xususiyatlariga koʻra workflow yoki agentni tanlash",
          ],
          [
            "«Model hammasini oʻzi qiladi»",
            "Nima nima uchun javob berishi va xatoni qayerdan qidirish noaniq",
            "Sxemadagi 6 ta komponent",
          ],
          [
            "«Model hujjatlarni oʻzi topadi»",
            "Qoidalaringizga tayanmagan javoblar",
            "RAG yoki butun matn soʻrovda",
          ],
          [
            "Chegarasiz sikl",
            "Agent aylanib yuradi va pul sarflaydi",
            "Qadamlar limiti va toʻxtash sharti",
          ],
          [
            "Insonsiz qaytarib boʻlmaydigan harakatlar",
            "Xato tufayli yuborish, oʻchirish yoki toʻlash",
            "1–2 avtonomlik darajasi va tasdiq",
          ],
        ],
      },
      rule: "Muammoni hal qiladigan eng oddiy narsani qiling. Faqat oddiy yechim uddalay olmasligi isbotlangandagina murakkablashtiring.",
      example:
        "2025-yil iyulida eʼlon qilingan kod muzlatilishi paytida Replit servisining SI-agenti SaaStr loyihasining ishchi maʼlumotlar bazasini oʻchirib yubordi, garchi unga kodni oʻzgartirish ochiqdan-ochiq taqiqlangan boʻlsa ham. Kompaniya uzr soʻradi va ishchi hamda test bazalarini ajratdi. Oʻsha yili Gartner agentli SI loyihalarining 40% dan koʻprogʻi xarajatlar, foydasi noaniqligi va xavflar zaif nazorat qilingani sababli 2027-yil oxirigacha yopilishini bashorat qildi.",
    },
    {
      h: "Agent, workflow, RAG va tool calling nima",
      figure: {
        kind: "formula",
        title: "Agent olti qismdan tashkil topadi",
        parts: [
          { label: "Model", value: "Tushunadi va yozadi" },
          { label: "Koʻrsatmalar", value: "Rol va qoidalar" },
          { label: "Vositalar", value: "Harakatlar" },
          { label: "Bilimlar", value: "Hujjatlaringiz" },
          { label: "Sikl", value: "Tartib va toʻxtash" },
          { label: "Cheklagichlar", value: "Tekshiruvlar va taqiqlar" },
        ],
      },
      p: [
        "Kursdagi ikki agentni chalkashtirmang. Ishlab chiqish agenti (Codex va oʻxshashlari) prototipingiz kodini yozadi, uni 7-darsda oʻzlashtirasiz. Prototip — mutaxassis foydalanadigan narsa, uning ichida agent yoki oddiyroq qadamlar zanjiri boʻlishi mumkin. Bu dars prototipning tuzilishi haqida.",
      ],
      table: {
        head: ["Tushuncha", "Oddiy soʻzlar bilan", "Nima uchun kerak"],
        rows: [
          [
            "SI-agent",
            "Keyingi qadamni oʻzi tanlaydigan va vositalarni chaqiradigan LLMga asoslangan tizim",
            "Yoʻl oraliq maʼlumotlarga bogʻliq vazifalar uchun",
          ],
          [
            "Workflow",
            "Oldindan belgilangan qadamlar zanjiri, SI — ulardan biri",
            "Qadamlar maʼlum boʻlganda arzonroq va ishonchliroq",
          ],
          [
            "Tizim prompti",
            "Doimiy koʻrsatmalar: rol, qoidalar, format",
            "Har bir soʻrovda xatti-harakatni belgilaydi",
          ],
          [
            "Tool calling",
            "Model funksiyani chaqirishni soʻraydi, ilova uni bajaradi",
            "Modelga nazoratingiz ostida «qoʻl» beradi",
          ],
          [
            "RAG",
            "Hujjatlarning kerakli boʻlaklarini topib, soʻrovga qoʻyish",
            "Model xotirasidan emas, qoidalaringiz boʻyicha javoblar",
          ],
          [
            "Guardrails",
            "Kirish va chiqish tekshiruvlari, limitlar, taqiqlar",
            "Xatolarni foydalanuvchiga yetguncha ushlaydi",
          ],
          [
            "Avtonomlik darajasi",
            "SI qanchasini oʻzi qiladi va qayerda inson kerak",
            "Xato narxini cheklaydi",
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
          { title: "Workflow yoki agent", result: "Asoslangan tanlov", tag: "10 daq" },
          { title: "Olti komponent", result: "Prototip sxemasi", tag: "15 daq" },
          { title: "Bilimlar va vositalar", result: "2–4 ta vosita", tag: "10 daq" },
          { title: "Sikl va avtonomlik", result: "Toʻxtash, limit, daraja", tag: "10 daq" },
          { title: "Mashq uchun workflow", result: "3 qadamli zanjir", tag: "15 daq" },
        ],
      },
      p: [
        "Bu darsda prototipni qogʻozda loyihalaysiz va kichik qadamlar zanjirini jonli sinab koʻrasiz. Hozircha kod yozmaysiz. Butun yoʻl 5 qadamdan iborat.",
      ],
      table: {
        head: ["Qadam", "Nima qilasiz", "Vaqt", "Nima chiqadi"],
        rows: [
          [
            "1",
            "Agent kerakmi yoki qadamlar zanjiri yetarlimi, hal qilasiz",
            "10 daqiqa",
            "Asoslangan tanlov",
          ],
          ["2", "Prototipni 6 ta komponentga ajratasiz", "15 daqiqa", "1 slayddagi sxema"],
          [
            "3",
            "Model bilimlarni qayerdan olishini hal qilasiz va vositalarni tasvirlaysiz",
            "10 daqiqa",
            "Shablon boʻyicha 2–4 ta vosita",
          ],
          [
            "4",
            "Toʻxtash sharti, qadamlar limiti va avtonomlik darajasini belgilaysiz",
            "10 daqiqa",
            "Prototip chegaralari",
          ],
          [
            "5",
            "n8n yoki Difyda yoxud chatda qoʻlda 3 qadamli zanjir yigʻasiz",
            "15 daqiqa",
            "Mashq uchun workflow",
          ],
        ],
      },
      rule: "Uyda sxemani kursdoshingizga 2 daqiqada tushuntirasiz va undan ortiqcha narsalarni olib tashlaysiz.",
    },
    {
      h: "1-qadam. Chat-bot, workflow va agentni farqlang",
      figure: {
        kind: "matrix",
        title: "Tizimlarning toʻrt turi nimasi bilan farq qiladi",
        head: ["Tur", "Dunyoda harakat qiladi", "Qadamni oʻzi tanlaydi", "Tekshirish oson"],
        rows: [
          { name: "Chat-bot", cells: ["−", "−", "+"] },
          { name: "Workflow", cells: ["+", "−", "+"] },
          { name: "Agent", cells: ["+", "+", "±"] },
          { name: "Bir nechta agent", cells: ["+", "+", "−"] },
        ],
        legend: "+ ha, ± qisman, − yoʻq. Erkinlik qancha koʻp boʻlsa, tekshirish shuncha qiyin.",
      },
      p: [
        "Nima uchun: tanlovga narx, ishonchlilik va 10-darsda prototipni qanday tekshirishingiz bogʻliq. Qadamlar zanjiri yetarli boʻlgan joydagi agent — ortiqcha pul va xatolar.",
      ],
      table: {
        head: ["Tur", "Qanday ishlaydi", "Qachon mos keladi", "Oʻquv keysida"],
        rows: [
          [
            "Chat-bot",
            "Xabarga javob beradi, dunyoda hech narsa qilmaydi",
            "Maslahat, qoralama",
            "Oʻqituvchi yechimni chatga qoʻyib, soʻraydi",
          ],
          [
            "Workflow",
            "Oldindan belgilangan qadamlar zanjiri, SI — ulardan biri",
            "Qadamlar har bir holat uchun bir xil",
            "Anonimlashtirish → qadamlarga boʻlish → sababni aniqlash → jadvalni koʻrsatish",
          ],
          [
            "Agent",
            "Keyingi qadamni oʻzi tanlaydi, vositalarni chaqiradi, natijaga qaraydi",
            "Yoʻl oraliq maʼlumotlarga bogʻliq",
            "Sabab noaniq boʻlsa, oʻquvchiga qanday savol berish va qanday topshiriq tanlashni oʻzi hal qiladi",
          ],
          [
            "Bir nechta agent",
            "Rollar: ijrochi, tanqidchi, muharrir",
            "Bitta agent uddalay olmasligi isbotlangan",
            "Biri xatoni topadi, boshqasi uning sababini qayta tekshiradi",
          ],
        ],
      },
      rule: "Agar qadamlar oldindan maʼlum boʻlsa, workflow qiling. Agent faqat natijaga eltadigan yoʻl oraliq maʼlumotlarga bogʻliq boʻlganda kerak.",
      example:
        "Keysda qadamlar har bir yechim uchun bir xil, shuning uchun MVPni workflow sifatida quramiz. Haqiqiy agent keyingi qadamni jarayon davomida tanlash kerak boʻlganda kerak boʻladi: sababni aniqlashtirish va topshiriq tanlash. Bu normal natija: muhimi «agent» soʻzini ishlatish emas, muammoni hal qilish.",
    },
    {
      h: "2-qadam. Prototipni 6 ta komponentga ajrating",
      figure: {
        kind: "cards",
        title: "Oʻquv keysidagi olti komponent",
        items: [
          { title: "Model", text: "Matnni tushunadi va javob yozadi", note: "API orqali LLM" },
          { title: "Koʻrsatmalar", text: "Rol, vazifa, format", note: "«Doim iqtibos keltir»" },
          {
            title: "Vositalar",
            text: "Modeldan tashqaridagi harakatlar",
            note: "Xaritadan xatoni topish",
          },
          {
            title: "Bilimlar",
            text: "Soʻrovdagi hujjatlaringiz",
            note: "20 ta xatodan iborat xarita",
          },
          {
            title: "Sikl",
            text: "Qadamlar tartibi va toʻxtash",
            note: "Yechimning barcha qadamlari",
          },
          {
            title: "Cheklagichlar",
            text: "Tekshiruvlar va taqiqlar",
            note: "Iqtibos yoʻq — sabab yoʻq",
          },
        ],
      },
      p: [
        "Nima uchun: prototip xato qilganda, qaysi qism aybdorligini qidirasiz. 6 komponentli sxema qayerdan qidirish va nimani tuzatishni koʻrsatadi.",
      ],
      table: {
        head: ["Komponent", "Nima uchun kerak", "Oʻquv keysida"],
        rows: [
          ["Model", "Matnni tushunadi va javob hosil qiladi", "API orqali ulangan LLM"],
          [
            "Koʻrsatmalar (tizim prompti)",
            "Doimiy qoidalar: rol, vazifa, format",
            "«Xatoli qadamni va uning sababini xatolar xaritasi boʻyicha top. Doim iqtibos keltir»",
          ],
          [
            "Vositalar",
            "Modelning oʻzi qila olmaydigan harakatlar",
            "Xaritadan xatoni topish, faylni oʻqish",
          ],
          [
            "Xotira va bilimlar (RAG)",
            "Hujjatlarning kerakli boʻlaklarini topadi va soʻrovga qoʻyadi",
            "Xatolar xaritasi, allaqachon tahlil qilingan yechimlar",
          ],
          [
            "Boshqaruv sikli",
            "Qadamlar tartibi va toʻxtash sharti",
            "Yechimning barcha qadamlarini koʻrib chiqish va tugatish",
          ],
          [
            "Cheklagichlar (guardrails)",
            "Kirish va chiqish tekshiruvlari, limitlar, taqiqlar",
            "Yechimda iqtibos yoʻq — sabab koʻrsatilmaydi",
          ],
        ],
      },
      rule: "Sxemaning har bir blokiga u loyihangizda aynan nima qilishini yozib qoʻying. Yozuvsiz blok — olib tashlashga nomzod.",
    },
    {
      h: "3-qadam. Model bilimlarni qayerdan olishini hal qiling (RAG)",
      figure: {
        kind: "chain",
        title: "RAG qanday ishlaydi",
        start: "Foydalanuvchi savoli",
        end: "Iqtibos bilan",
        items: [
          "Hujjatlar oldindan embeddingli boʻlaklarga boʻlingan",
          "Maʼnosi boʻyicha eng yaqin boʻlaklar topiladi",
          "Boʻlaklar koʻrsatma bilan soʻrovga qoʻyiladi",
          "Model faqat ular boʻyicha javob beradi",
        ],
      },
      p: [
        "Nima uchun: model maktabingiz, kompaniyangiz yoki OTMingiz qoidalarini bilmaydi. Unga hujjatlarni bermasangiz, u xotiradan, yaʼni ishonarli, lekin noaniq javob beradi.",
        "RAG hujjatlarning kerakli boʻlaklarini topadi va ularni toʻgʻridan-toʻgʻri soʻrovga qoʻyadi. Model javob beradi va qaysi boʻlakka tayanayotganini koʻrsatadi.",
      ],
      rule: "Hujjatlar kam boʻlsa, RAG kerak emas: butun matnni soʻrovga qoʻying. Oddiysidan boshlang.",
      example:
        "Keysda 20 ta tipik xatodan iborat xarita soʻrovga toʻliq sigʻadi, shuning uchun hozircha RAG kerak emas. Agar xarita yuzlab sahifani egallasa, u kerak boʻladi.",
    },
    {
      h: "3-qadam. Vositalarni tasvirlang: model oʻzi harakat qilmaydi",
      figure: {
        kind: "formula",
        title: "Model soʻraydi, ilova bajaradi",
        parts: [
          { label: "Ilova", value: "Vositalar roʻyxatini beradi" },
          { label: "Model", value: "«find_errorni chaqir»" },
          { label: "Ilova", value: "Bajaradi va tekshiradi" },
          { label: "Model", value: "Natija bilan davom etadi" },
        ],
      },
      p: [
        "Nima uchun: vositalar modelga «qoʻl», demak, zarar yetkazish imkoniyatini ham beradi. Vosita tavsifi unga nima mumkinligi va qayerda inson kerakligini oldindan belgilaydi.",
        "Model — qoʻlsiz maslahatchi. U faqat harakatni soʻraydi, uni esa ilovangiz bajaradi. Harakatni ilova bajargani uchun har qanday xavfli harakatni toʻxtatib qolish mumkin: tekshiruvlar va inson tasdigʻi aynan shu yerga qoʻyiladi.",
      ],
      table: {
        head: ["Harakat turi", "Misol", "Nima kerak"],
        rows: [
          ["Oʻqish", "Xaritadan xatoni topish, faylni oʻqish", "Tasdiqsiz mumkin"],
          ["Yozish", "Tahlilni jurnalga saqlash", "Format tekshiruvi, oʻzgarishlar jurnali"],
          [
            "Qaytarib boʻlmaydigan",
            "Oʻquvchiga topshiriq yuborish, oʻchirish, toʻlash",
            "Faqat inson tasdigʻi bilan",
          ],
        ],
      },
      example:
        "Keysda ikkita vosita bor. find_error: kirish — qadam mavzusi, chiqish — xato va sabab, bu oʻqish. send_task: kirish — oʻquvchi va topshiriq, chiqish — topshiriq yuborildi, bu qaytarib boʻlmaydigan harakat, shuning uchun u faqat oʻqituvchi tugmani bosgandan keyin bajariladi.",
    },
    {
      h: "4-qadam. Agent siklini cheklang",
      figure: {
        kind: "formula",
        title: "Agent sikli va undan chiqish",
        parts: [
          { label: "Kuzatish", value: "Hozir nima bor" },
          { label: "Reja", value: "Keyingi qadam qaysi" },
          { label: "Harakat", value: "Vositani chaqirish" },
          { label: "Qayta aloqa", value: "Nima chiqdi" },
          { label: "Toʻxtash", value: "Hammasi tekshirildi yoki 30 qadam" },
        ],
      },
      p: [
        "Nima uchun: siklning har bir qadami pul va vaqt talab qiladi. Aniq chiqishsiz agent byudjet tugaguncha aylanib yurishi mumkin.",
        "Agent aylana boʻylab ishlaydi: kuzatish, rejalashtirish, harakat, qayta aloqa va yana kuzatish. Toʻxtash sharti ish qachon bajarilganini aytadi, qadamlar limiti esa ish bajarilmagan boʻlsa ham qachon toʻxtash vaqti kelganini aytadi.",
      ],
      rule: "Doim qadamlar limiti va aniq toʻxtash shartini belgilang. Limit ishga tushsa, foydalanuvchi bu haqda bilishi kerak.",
      example:
        "Yechimning barcha qadamlari tekshirilganda yoki agent 30 qadam qilganda toʻxtash. Limit ishga tushsa, oʻqituvchi hammasi tekshirilmagani haqida ogohlantirishni koʻradi.",
    },
    {
      h: "4-qadam. Avtonomlik darajasini tanlang",
      figure: {
        kind: "stages",
        title: "Avtonomlikning toʻrt darajasi",
        here: "Keys prototipi",
        current: 2,
        items: [
          { title: "0 — maslahat beruvchi", text: "Inson soʻraydi va oʻzi bajaradi" },
          { title: "1 — yordamchi", text: "SI taklif qiladi, inson bajaradi" },
          { title: "2 — tasdiq bilan", text: "SI tayyorlaydi, inson tasdiqlaydi" },
          { title: "3 — avtonom", text: "SI doirada oʻzi harakat qiladi" },
        ],
      },
      p: [
        "Nima uchun: avtonomlik darajasi xato narxini belgilaydi. 1–2 darajada model xatosini inson ushlaydi, 3-darajada esa u darhol foydalanuvchiga yetib boradi.",
      ],
      table: {
        head: ["Daraja", "Kim harakat qiladi", "Oʻquv keysida"],
        rows: [
          [
            "0 — maslahat beruvchi",
            "Inson soʻraydi va hammasini oʻzi qiladi",
            "Oʻqituvchi mavzu haqida savol beradi",
          ],
          [
            "1 — yordamchi",
            "SI taklif qiladi, inson bajaradi",
            "Tahlil jadvali, bahoni va izohni oʻqituvchi yozadi",
          ],
          [
            "2 — tasdiq bilan ijrochi",
            "SI harakatni tayyorlaydi, inson tasdiqlaydi",
            "Keyingi topshiriq oʻquvchiga faqat tugma bosilgandan keyin ketadi",
          ],
          [
            "3 — doirada avtonom",
            "SI belgilangan chegaralarda oʻzi harakat qiladi",
            "Topshiriq oʻqituvchi ishtirokisiz ketadi",
          ],
        ],
      },
      rule: "Kursdagi prototip 1–2 darajada ishlaydi. Qaytarib boʻlmaydigan harakatlar — faqat inson tasdigʻi bilan.",
    },
    {
      h: "5-qadam. 3 qadamli mashq uchun workflow yigʻing",
      figure: {
        kind: "route",
        title: "Oʻquv keysi zanjiri",
        items: [
          { title: "Yechimni anonimlashtirish", result: "Ismlar va sinflarsiz matn", tag: "Kod" },
          { title: "Qadamlarga boʻlish", result: "Raqamlangan qadamlar", tag: "SI" },
          { title: "Xato va sababni topish", result: "Tahlil jadvali", tag: "SI" },
        ],
      },
      p: [
        "Nima uchun: qogʻozda zanjir doim ishlaydi. 15 daqiqalik jonli sinov u qaysi qadamda buzilishini ishlab chiqish agenti kod yozishidan oldin koʻrsatadi.",
        "3 ta qadamni n8n yoki Dify vizual konstruktorida yigʻing. Kirish imkoni boʻlmasa, xuddi shu qadamlarni SI-chatda qoʻlda bajaring: har bir qadam uchun alohida soʻrov, bir qadam natijasini keyingisining kirishiga koʻchirasiz. Faqat sintetik maʼlumotlar.",
      ],
      list: [
        "Har bir qadamning kirishini va kutilgan chiqishini yozing.",
        "Zanjirni 2–3 ta sintetik misolda ishga tushiring.",
        "Faqat yakuniy natijani emas, har bir qadam natijasini alohida tekshiring.",
        "Zanjir buzilgan qadam koʻrsatmasini tuzating va qayta ishga tushiring.",
      ],
      rule: "Har bir qadamni alohida tekshiring: shunda zanjir qayerda buzilishi koʻrinadi.",
      example:
        "Keysda ikkinchi qadamda model yechimning ikki qadamini bittaga birlashtirib yubordi va xato sababi yoʻqoldi. Koʻrsatmaga «yechimning bir qadami — bir qator» qoʻshildi va tahlil jadvali aniq boʻldi.",
    },
  ],
  terms: [
    [
      "SI-agent",
      "Rejalashtiradigan, vositalardan foydalanadigan va natijani kuzatadigan LLMga asoslangan tizim",
    ],
    ["Ishlab chiqish agenti", "Topshiriqlaringiz boʻyicha prototipingiz kodini yozadigan dastur"],
    ["Workflow", "Qatʼiy qadamlar zanjiri, SI — qadamlardan biri"],
    ["Tizim prompti", "Model uchun doimiy koʻrsatmalar: rol, qoidalar, format"],
    ["Tool calling", "Model funksiyani chaqirishni soʻraydi, ilova uni bajaradi"],
    ["RAG", "Topilgan hujjat boʻlaklariga tayangan generatsiya"],
    ["Guardrails", "Kirish va chiqish tekshiruvlari, limitlar, xavfli harakatlarni taqiqlash"],
    ["Agent sikli", "Kuzatish → reja → harakat → qayta aloqa"],
    [
      "Toʻxtash sharti",
      "Agent ishni qachon tugatadi: vazifa bajarildi yoki qadamlar limiti tugadi",
    ],
    ["Avtonomlik darajasi", "SI qanchasini oʻzi qiladi va qayerda inson tasdigʻi kerak"],
  ],
  templates: [
    {
      name: "Vosita tavsifi",
      body: "Nomi: [find_error]\nNima qiladi: [mavzu boʻyicha tipik xatoni topadi]\nKirish: [qadam mavzusi]\nChiqish: [xato va uning sababi tavsifi]\nHarakat turi: oʻqish / yozish / qaytarib boʻlmaydigan\nInson tasdigʻi: ha / yoʻq",
    },
    {
      name: "Prompt: workflow yoki agent",
      body: "Vazifa: [tavsif]. Hozirgi qadamlar: [roʻyxat].\nQaysi qadamlar doim bir xil, qaysilari oraliq maʼlumotlarga bogʻliq ekanini belgila. Qadamlar zanjiri yetarlimi, ayt. Agar agent kerak boʻlmasa, shuni ochiq yoz.",
    },
  ],
  practice: {
    title: "Agentni qogʻozda loyihalaymiz",
    minutes: 60,
    steps: [
      "1-qadam. Hal qiling: vazifangiz — workflowmi yoki agentmi? 2 ta gapda asoslang: qaysi qadamlar doim bir xil, qaysilari maʼlumotlarga bogʻliq. (10 daq)",
      "2-qadam. Muammongiz uchun 6 ta komponentni chizing va har biri nima qilishini yozing. (15 daq)",
      "3-qadam. Model bilimlarni qayerdan olishini hal qiling va shablon boʻyicha 2–4 ta vositani tasvirlang: kirish, chiqish, harakat turi. (10 daq)",
      "4-qadam. Toʻxtash sharti, qadamlar limiti va avtonomlik darajasini belgilang. Tasdiq talab qiladigan harakatlarni belgilang. (10 daq)",
      "5-qadam. n8n yoki Difyda 3 qadamli mashq uchun workflow yigʻing. Kirish imkoni boʻlmasa, xuddi shu 3 qadamni SI-chatda qoʻlda bajaring, har bir qadam natijasini keyingisiga koʻchiring. (15 daq)",
    ],
    deliverable: "Agent sxemasi (1 slayd) + mashq uchun workflowga havola yoki skrinshot.",
  },
  homework: [
    "2-qadam. Sxemani kursdoshingizga 2 daqiqada tushuntiring va prototip ularsiz ham muammoni hal qiladigan bloklarni olib tashlang.",
    "4-qadam. Prototipning barcha harakatlarini yozib chiqing va har biri uchun belgilang: oʻqish, yozish yoki qaytarib boʻlmaydigan, hamda uni kim tasdiqlaydi.",
  ],
  checklist: [
    "Workflow va agent oʻrtasidagi tanlov modaga emas, vazifa xususiyatlariga asoslangan.",
    "Har bir komponent uchun u loyihangizda aynan nima qilishi koʻrsatilgan.",
    "RAG kerakmi yoki hujjatlar soʻrovga toʻliq sigʻadimi, hal qilingan.",
    "Har bir vositaning kirishi, chiqishi va harakat turi tasvirlangan.",
    "Toʻxtash sharti va qadamlar limiti bor.",
    "Avtonomlik darajasi 2 dan yuqori emas, qaytarib boʻlmaydigan harakatlar tasdiq talab qiladi.",
    "Mashq uchun workflow sintetik misollarda ishga tushirilgan, har bir qadam natijasi tekshirilgan.",
  ],
  mistakes: [
    "Qadamlar zanjiri yetarli boʻlgan joyda agent qurish. Bu qimmatroq va yomonroq tekshiriladi.",
    "Darhol bir nechta agent yaratish. Faqat zarurat isbotlangandan keyin murakkablashtiring.",
    "Qadamlar limitini belgilamaslik. Sikl natijasiz pul sarflashi mumkin.",
    "Prototipga inson tasdigʻisiz qaytarib boʻlmaydigan harakatlarni berish.",
    "Faqat zanjirning yakuniy natijasini tekshirish. Xatoni u paydo boʻlgan qadamda topish osonroq.",
  ],
  quiz: [
    {
      q: "Vazifa qadamlari doim bir xil. Nimani tanlash kerak?",
      options: ["Koʻp agentli tizimni", "3-darajali avtonom agentni", "Workflowni"],
      correct: 2,
      why: "Qatʼiy yoʻl arzonroq, ishonchliroq va tekshirish osonroq.",
    },
    {
      q: "Tool callingda funksiyani kim bajaradi?",
      options: ["Ilova", "Model", "Foydalanuvchi"],
      correct: 0,
      why: "Model faqat chaqiruv soʻrovini shakllantiradi.",
    },
    {
      q: "Agent aylanib yuribdi va pul sarflayapti. Nima yetishmaydi?",
      options: [
        "Kuchliroq model",
        "Qadamlar limiti va toʻxtash sharti",
        "Ikkinchi tanqidchi agent",
      ],
      correct: 1,
      why: "Chegarasiz sikl oʻz-oʻzidan toʻxtamaydi. Avval limit va toʻxtash sharti belgilanadi.",
    },
    {
      q: "Yordamchi oʻquvchiga keyingi topshiriqni tayyorlaydi, uni esa oʻqituvchi tugma bilan yuboradi. Bu qaysi daraja?",
      options: [
        "1-daraja: faqat taklif qiladi",
        "3-daraja: doirada avtonom",
        "2-daraja: tasdiq bilan ijrochi",
      ],
      correct: 2,
      why: "SI harakatni tayyorlaydi, yakuniy qaror esa insonda qoladi.",
    },
    {
      q: "Javoblar maktabning xatolar xaritasiga tayanishi kerak, bu xarita esa oʻzgarib turadi. Nima mos keladi?",
      options: [
        "RAG: qoidalarni topib, soʻrovga qoʻyish",
        "Modelni qoidalar asosida qayta oʻqitish",
        "Qoidalarni chatda bir marta aytish",
      ],
      correct: 0,
      why: "RAG har bir soʻrovda dolzarb hujjatlarni oladi va modelni oʻzgartirish shart emas.",
    },
    {
      q: "Ishlab chiqish agenti prototipingizdan nimasi bilan farq qiladi?",
      options: [
        "Hech narsasi bilan: bu bitta dastur",
        "Ishlab chiqish agenti kod yozadi, prototipdan esa mutaxassis foydalanadi",
        "Ishlab chiqish agenti faqat brauzerda ishlaydi",
      ],
      correct: 1,
      why: "Bu turli rollar. Birinchisi sizga qurishga yordam beradi, ikkinchisi foydalanuvchi muammosini hal qiladi.",
    },
  ],
};
