// Kumis universiteti: «Aldanib qolmang» qoʻllanmasi, oʻzbekcha (lotin yozuvi). Ids, order and quiz
// answers follow src/content/kumis.ts (src/test/kumis.test.ts). The setting stays Kazakhstan:
// tenge, police 102, eGov.
import type { KumisContent } from "../kumis";
import { kazpostImages } from "../kumis-images";

export const kumisUz: KumisContent = {
  audiences: { seniors: "Pensionerlar", homemakers: "Uy bekalari", everyone: "Barcha fuqarolar" },
  rules: [
    "SMS-koddagi raqamni hech kimga aytmang",
    "Shoshiltirib, qoʻrqitishsa — goʻshakni qoʻying",
    "Rasmiy raqamga oʻzingiz qayta qoʻngʻiroq qiling",
    "Pulni kuryerlarga va notanish odamlarga bermang",
    "Pul oʻtkazishdan oldin yaqinlaringiz bilan maslahatlashing",
  ],
  scams: [
    {
      id: "bank-call",
      title: "«Bankdan qoʻngʻiroq»",
      short:
        "Goʻyo bankning xavfsizlik xizmatidan qoʻngʻiroq qilib, SMS-kodni aytishni soʻrashadi.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "Firibgar oʻzini bank xodimi deb tanishtiradi, «kartangizdan pul yechib olishga urinishmoqda» deydi va SMS-kodni, karta raqamini aytishni yoki pulni «xavfsiz hisobga» oʻtkazishni soʻraydi.",
      phrases: [
        "Bankning xavfsizlik xizmati, kartangiz boʻyicha shubhali operatsiya bor",
        "Oʻtkazmani bekor qilish uchun kodni ayting",
        "Pulni himoyalangan hisobga oʻtkazing",
      ],
      signs: [
        "SMS-kod yoki CVV (orqa tomondagi 3 ta raqam) soʻrashadi",
        "Shoshiltirishadi va qoʻrqitishadi",
        "Hech kimga aytmaslikni soʻrashadi",
      ],
      protect: [
        "Bank HECH QACHON SMS-kodni soʻramaydi",
        "Goʻshakni qoʻying va kartaning orqasidagi raqamga oʻzingiz qoʻngʻiroq qiling",
        "Qoʻngʻiroq qilgan odamning iltimosi bilan ilova oʻrnatmang",
      ],
      ifHappened: [
        "Darhol bankka qoʻngʻiroq qilib, kartani bloklang",
        "Politsiyaga qoʻngʻiroq qiling — 102",
        "Qoʻngʻiroq qilingan raqamni saqlab qoʻying",
      ],
      author: "Saule",
    },
    {
      id: "relative",
      title: "«Qarindoshingiz qiyin ahvolda»",
      short: "Kechasi qoʻngʻiroq: «Oyi, avariyaga tushdim, pul kerak».",
      audience: ["seniors"],
      how: "Ovoz oʻgʻlingiz yoki nevarangiznikiga oʻxshaydi (baʼzan neyrotarmoq yordamida soxtalashtiriladi). Keyin goʻshakni «tergovchi» oladi va «ishni yopish» uchun pul talab qiladi. Pulni olish uchun kuryer keladi.",
      phrases: [
        "Oyi, men qiyin ahvoldaman, savol bermang",
        "Men tergovchiman, oʻgʻlingiz odamni urib yubordi",
        "Pulni haydovchiga bering, u hozir keladi",
      ],
      signs: [
        "Kechasi yoki erta tongda qoʻngʻiroq qilishadi",
        "Naqd pulni kuryer orqali soʻrashadi",
        "Yaqinlarga qoʻngʻiroq qilishni taqiqlashadi",
      ],
      protect: [
        "Goʻshakni qoʻying va qarindoshingizga oʻzingiz qoʻngʻiroq qiling",
        "Oilangiz bilan «maxfiy soʻz» kelishib oling",
        "Pulni hech qachon notanish odamlarga bermang",
      ],
      ifHappened: [
        "Darhol 102 ga qoʻngʻiroq qiling",
        "Kuryerning qiyofasini va mashina raqamini eslab qoling",
        "Yaqinlaringizga aytib bering",
      ],
    },
    {
      id: "social",
      title: "«Ijtimoiy xizmat, pensiya, toʻlovlar»",
      short: "Pensiyaga ustama, kompensatsiya yoki pensiya kartasini tekshirishni vaʼda qilishadi.",
      audience: ["seniors"],
      how: "«Ijtimoiy himoya xodimlari» yoki «pensiya jamgʻarmasidan» deb qoʻngʻiroq qilishadi yoki uyga kelishadi. Pensiyani qayta hisoblashni taklif qilishadi, ammo buning uchun karta maʼlumotlari yoki «rasmiylashtirish uchun kichik toʻlov» kerak deyishadi.",
      phrases: [
        "Sizga 30 000 tenge kompensatsiya tegishli",
        "Rasmiylashtirish uchun davlat bojini toʻlash kerak",
        "Pul tushishi uchun karta maʼlumotlarini ayting",
      ],
      signs: [
        "Olish uchun avval toʻlash kerak",
        "Ogohlantirmasdan kelishadi",
        "Guvohnomasini koʻrsatishmaydi",
      ],
      protect: [
        "Barcha toʻlovlar Aholiga xizmat koʻrsatish markazida (ЦОН) shaxsan yoki eGov orqali rasmiylashtiriladi",
        "Notanish odamlarni uyga kiritmang",
        "1414 aloqa markaziga oʻzingiz qoʻngʻiroq qilib tekshiring",
      ],
      ifHappened: ["102 ga qoʻngʻiroq qiling", "Bankka xabar bering", "Qoʻshnilarni ogohlantiring"],
    },
    {
      id: "online-shop",
      title: "Soxta internet-doʻkonlar",
      short: "Instagram, Telegram yoki nusxa-saytlardagi juda arzon tovarlar.",
      audience: ["homemakers", "everyone"],
      how: "Chiroyli suratlar va 70–90% chegirmali sahifa yaratishadi. Xususiy shaxsning kartasiga toʻliq oldindan toʻlov soʻrashadi. Toʻlovdan keyin sotuvchi gʻoyib boʻladi.",
      phrases: [
        "Atigi 2 dona qoldi, aksiya kechgacha",
        "Faqat 100% oldindan toʻlov",
        "Menejerning kartasiga oʻtkazing",
      ],
      signs: [
        "Narxi bozordagidan ancha past",
        "Sahifa yaqinda ochilgan, izohlar yopiq",
        "Toʻlov faqat kartaga oʻtkazma orqali",
      ],
      protect: [
        "Ishonchli savdo maydonchalaridan xarid qiling",
        "Tovarni olganda toʻlang",
        "Doʻkon haqidagi sharhlarni qidiruv orqali toping",
      ],
      ifHappened: [
        "Bankka murojaat qiling — baʼzan oʻtkazmani eʼtiroz qilish mumkin",
        "Politsiyaga ariza bering",
        "Ijtimoiy tarmoqda sahifa ustidan shikoyat qiling",
      ],
      author: "Zibagul",
    },
    {
      id: "messenger",
      title: "WhatsApp va Telegramni buzish",
      short: "«Doʻst» yozadi: «Ertagacha qarz berib tur» yoki «Qizimga ovoz ber».",
      audience: ["homemakers", "seniors", "everyone"],
      how: "Tanishingizning akkaunti buzilgan. Firibgar qarz soʻraydi yoki akkauntingizni oʻgʻirlaydigan «ovoz berish» havolasini yuboradi. Shuningdek, «sizga adashib yuborilgan» SMS-kodni soʻraydi.",
      phrases: [
        "Shoshilinch 5 000 qarz berib tur, ertaga qaytaraman",
        "Iltimos, jiyanimga ovoz berib yubor",
        "Senga tasodifan kod yuborib qoʻydim, qaytarib yubor",
      ],
      signs: ["Gʻayrioddiy yozish uslubi", "Pulni shoshilinch soʻrash", "Havolalar va kodlar"],
      protect: [
        "Pul oʻtkazishdan oldin doʻstingizga qoʻngʻiroq qilib, ovozini eshiting",
        "Kodlarni hech qachon hech kimga yubormang",
        "WhatsAppda ikki bosqichli tekshiruvni yoqing",
      ],
      ifHappened: [
        "Akkauntni telefon raqami orqali tiklang",
        "Barcha kontaktlaringizni ogohlantiring",
        "Parollarni almashtiring",
      ],
    },
    {
      id: "investment",
      title: "«Oson daromad» va investitsiyalar",
      short: "Oyiga 30% daromad, kripto, layklar uchun «uydan ishlash»ni vaʼda qilishadi.",
      audience: ["homemakers", "everyone"],
      how: "Ishonishingiz uchun avval ozroq pul ishlab olishga imkon berishadi. Keyin katta summa kiritishni yoki «pulni yechish uchun soliq toʻlash»ni soʻrashadi. Pul gʻoyib boʻladi.",
      phrases: [
        "Xatarsiz kafolatlangan daromad",
        "Uydan ishlash: pul uchun layk bosing",
        "Pulni yechish uchun komissiya toʻlang",
      ],
      signs: [
        "Yuqori daromad kafolati",
        "Doʻstlaringizni jalb qilish kerak",
        "Pulni yechish uchun toʻlash kerak",
      ],
      protect: [
        "Kafolatlangan yuqori daromad boʻlmaydi",
        "Kompaniyaning litsenziyasini Moliya bozorini tartibga solish va rivojlantirish agentligi saytida tekshiring",
        "«Investitsiya» uchun kredit olmang",
      ],
      ifHappened: [
        "Oʻtkazmalarni darhol toʻxtating",
        "Yozishmalarning skrinshotlarini yigʻing",
        "Politsiyaga murojaat qiling — 102",
      ],
    },
    {
      id: "door",
      title: "Eshik oldidagi firibgarlar",
      short: "«Gazchilar», «hisoblagichlarni tekshirish», «moʻjizaviy asboblar» sotuvchilari.",
      audience: ["seniors", "homemakers"],
      how: "Gaz xizmati, elektr tarmoqlari xodimlari yoki shifokorlar qiyofasida kelishadi. Keraksiz filtrlar, BFQ (biologik faol qoʻshimchalar), «davolovchi» asboblarni qimmatga sotishadi yoki biri chalgʻitib turganda oʻgʻirlashadi.",
      phrases: [
        "Gazni rejali tekshirish, almashtirish majburiy",
        "Sogʻliqni bepul tekshirish",
        "Pensionerlar uchun faqat bugun chegirma",
      ],
      signs: [
        "Boshqaruv kompaniyasidan ogohlantirish boʻlmagan",
        "Toʻlovni joyida talab qilishadi",
        "Ikki kishi kelib, biri chalgʻitadi",
      ],
      protect: [
        "Notanish odamlarga eshikni ochmang",
        "Xizmatga qoʻngʻiroq qilib aniqlang",
        "Ostonada hech narsa sotib olmang",
      ],
      ifHappened: [
        "102 ga qoʻngʻiroq qiling",
        "Uydagi narsalar joyidaligini tekshiring",
        "Xariddan voz kechish haqida yozing — tovarni qaytarishga haqqingiz bor",
      ],
    },
    {
      id: "loan",
      title: "Sizning nomingizga kredit",
      short:
        "Shaxsiy guvohnoma maʼlumotlarini bilib olib, sizning nomingizga mikroqarz rasmiylashtirishadi.",
      audience: ["everyone", "seniors"],
      how: "Shaxsiy guvohnomaning suratini «yetkazib berish uchun», «yutuq uchun» yoki «ish uchun» soʻrashadi. Keyin sizning nomingizga onlayn kreditlar rasmiylashtirishadi.",
      phrases: [
        "Siz sovgʻa yutib oldingiz, shaxsiy guvohnomangiz suratini yuboring",
        "Ishga joylashish uchun shaxsiy guvohnoma bilan selfi kerak",
      ],
      signs: [
        "Hujjatlar suratini messenjerda soʻrashadi",
        "Shaxsiy guvohnoma bilan selfi soʻrashadi",
      ],
      protect: [
        "Hujjatlaringiz suratini notanish odamlarga yubormang",
        "Kredit tarixingizni muntazam tekshirib turing",
        "eGov parolingizni va ERI (elektron raqamli imzo)ni hech kimga bermang",
      ],
      ifHappened: [
        "Bankka yoki mikromoliya tashkilotiga va politsiyaga murojaat qiling",
        "Kredit tarixingizni soʻrab oling",
        "Firibgarlik haqida ariza bering",
      ],
    },
    {
      id: "post",
      title: "«Qazpochta»: posilka toʻlovni kutmoqda",
      short:
        "SMS yoki xabar: «Posilkangiz ushlab qolindi, yetkazib berishni havola orqali toʻlang».",
      audience: ["seniors", "homemakers", "everyone"],
      how: "Firibgarlar «Qazpochta» yoki kuryerlik xizmati nomidan SMS va WhatsApp yoki Telegram xabarlarini tarqatishadi: posilka goʻyo notoʻgʻri manzil yoki toʻlanmagan boj tufayli ushlab qolingan. Havola haqiqiysiga oʻxshash soxta saytga olib boradi va u yerda karta maʼlumotlari hamda SMS-kodni kiritish soʻraladi. Shundan keyin kartadan pul yechib olinadi.",
      phrases: [
        "Posilkangiz omborda ushlab qolindi, manzilni havola orqali aniqlang",
        "Yetkazib berish uchun 150 tenge toʻlang, aks holda posilka joʻnatuvchiga qaytariladi",
        "Olish uchun karta maʼlumotlari va tasdiqlash kodini kiriting",
      ],
      signs: [
        "Siz hech narsa buyurtma qilmagansiz, «posilka» esa bor",
        "Rasmiy post.kz emas, gʻalati saytga havola",
        "Kichik summa uchun karta maʼlumotlari va SMS-kod soʻrashadi",
        "Muddat bilan qoʻrqitishadi: «bugun oxirgi kun»",
      ],
      protect: [
        "Posilka haqidagi SMSdagi havolalarga oʻtmang",
        "Trek-raqamni faqat rasmiy saytda yoki pochta ilovasida tekshiring",
        "Pochta boʻlimiga rasmiy raqam orqali oʻzingiz qoʻngʻiroq qiling",
        "Xabarlardagi saytlarga SMS-kodni hech qachon kiritmang",
      ],
      ifHappened: [
        "Darhol bankka qoʻngʻiroq qilib, kartani bloklang",
        "Politsiyaga xabar bering — 102",
        "SMS va havolani dalil sifatida saqlang",
        "Yaqinlaringiz va tanishlaringizni ogohlantiring",
      ],
      ...kazpostImages,
      author: "Gulyum",
    },
    {
      id: "medicine",
      title: "Telefondagi «shifokor» va «bepul tibbiy koʻrik»",
      short:
        "«Poliklinikadan» deb qoʻngʻiroq qilib, yomon tahlillar bilan qoʻrqitishadi va BFQlarni qimmatga sotishadi.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "«Poliklinikadan», «laboratoriyadan» yoki «sogʻliqni saqlash jamgʻarmasidan» deb qoʻngʻiroq qilishadi: tahlillaringiz «yomon», shoshilinch ravishda bepul koʻrikka yozilish kerak, deyishadi. «Qabulda» — uyda yoki ijaraga olingan ofisda — «tashxis» yozilgan qogʻozlarni koʻrsatib, kasallik bilan qoʻrqitishadi va BFQ, «davolovchi» asboblar yoki davolash kursini qimmatga sotib, karta maʼlumotlarini yozib olishadi.",
      phrases: [
        "Tahlillaringiz yomon, sogʻligʻingizni shoshilinch tekshirish kerak",
        "Koʻrik bepul, lekin materiallar va kurs uchun toʻlang",
        "Sizga sogʻliqni saqlash jamgʻarmasidan bepul davolanish tegishli",
        "Bu dori emas, biologik qoʻshimcha, lekin hammaga yordam beradi",
      ],
      signs: [
        "«Yomon tahlillar» haqida birinchi marta va yozilmasdan qoʻngʻiroq qilishadi",
        "Koʻrikni uyda yoki tasodifiy ofisda oʻtkazishadi",
        "Toʻlovni darhol, «faqat bugun» talab qilishadi",
        "Litsenziya, chek va tovar hujjatlari yoʻq",
      ],
      protect: [
        "Oʻz poliklinikangizga oʻzingiz murojaat qiling — kartadagi yoki rasmiy saytdagi raqam orqali",
        "«Dorilar» va asboblarni qoʻldan va telefon orqali sotib olmang",
        "Chek va hujjatlarni talab qiling, klinikaning litsenziyasini tekshiring",
        "Sotib olishdan oldin «preparat»ni shifokor yoki farmatsevtga koʻrsating",
      ],
      ifHappened: [
        "Sotib olingan «dorilarni» ichmang",
        "Chek, qadoq va sotuvchi bilan yozishmalarni saqlang",
        "Politsiyaga qoʻngʻiroq qiling — 102",
        "Nima sotib olib, nima ichganingizni shifokoringizga ayting",
      ],
      author: "Janna",
    },
    {
      id: "yandex",
      title: "«Yandex»: obuna, kompensatsiya, «qoʻllab-quvvatlash»",
      short:
        "«Yandexdan» deb qoʻngʻiroq qilishadi: obunani bekor qilish, toʻlovni rasmiylashtirish yoki kirishni tasdiqlash uchun.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "«Yandexdan» xabar yoki qoʻngʻiroq: «Yandex Plus obunasi bugun yechib olinadi», «buyurtma uchun sizga kompensatsiya tegishli», «akkauntingiz buzildi, kirishni tasdiqlang». Havola nusxa-saytga olib boradi va u yerda karta maʼlumotlari va SMS-kod soʻraladi. Xuddi shu usulda Yandex Taxi yoki Yetkazib berish xizmatida soxta buyurtmalar qilib, komissiya evaziga «qaytarishni rasmiylashtirishadi».",
      phrases: [
        "Yandex Plus: obunani bekor qiling, aks holda pul yechiladi",
        "Buyurtma uchun sizga kompensatsiya tegishli, kartani kiriting",
        "Yandex akkauntingiz buzildi, kodni ayting",
        "Yandex qoʻllab-quvvatlash xizmatiga shu raqam orqali qayta qoʻngʻiroq qiling",
      ],
      signs: [
        "Yandexga oʻxshash, lekin manzili boshqa saytga havola",
        "SMS-kod yoki kartaning orqasidagi uchta raqamni soʻrashadi",
        "Pul «yechishni bekor qilish» yoki «qaytarish» uchun kerak",
        "Servis raqamidan emas, oddiy mobil raqamdan qoʻngʻiroq qilishadi",
      ],
      protect: [
        "Obunani havola orqali emas, faqat Yandex ilovasida tekshiring va bekor qiling",
        "Xabarlardagi saytlarga SMS-kodni hech qachon kiritmang",
        "Qoʻllab-quvvatlash raqamini xatdan emas, ilovadan qidiring",
        "«Mutaxassis yordam berishi uchun» ilova oʻrnatmang",
      ],
      ifHappened: [
        "Kartani bloklang va bankka qoʻngʻiroq qiling",
        "Yandex akkauntingiz parolini almashtiring va barcha qurilmalardan chiqing",
        "Politsiyaga qoʻngʻiroq qiling — 102",
        "Xat, havola va qoʻngʻiroq qilgan raqamni saqlang",
      ],
      author: "Svetlana",
    },
    {
      id: "phone-number",
      title: "Telefon raqami bilan firibgarlik",
      short:
        "«Raqamingiz oʻchiriladi», «raqamni boshqa operatorga oʻtkazing», «kim qoʻngʻiroq qilganini biling».",
      audience: ["everyone", "seniors"],
      how: "«Operatordan» qoʻngʻiroq yoki SMS: raqam «bugun oʻchiriladi», «shartnoma muddati tugadi», «maʼlumotlarni havola orqali tasdiqlash kerak» yoki «raqamni boshqa operatorga oʻtkazish kerak». SMS-kodni aytishni soʻrashadi — shu tarzda raqamni, u bilan birga esa bank va messenjerlarga kirishni oʻgʻirlashadi. Boshqa sxemalar: pullik «oʻtkazib yuborilgan qoʻngʻiroq», 100 tengega «kim qoʻngʻiroq qilganini bil», notanish raqamlardan ommaviy qoʻngʻiroqlar.",
      phrases: [
        "Raqamingiz bugun oʻchiriladi, maʼlumotlaringizni tasdiqlang",
        "Raqamni oʻtkazish uchun SMS-kodni ayting",
        "Siz qoʻngʻiroqni oʻtkazib yubordingiz — kim qoʻngʻiroq qilganini 100 tengega biling",
        "Operator: shartnomani yangilash kerak, havolaga oʻting",
      ],
      signs: [
        "«Operator» oʻzi qoʻngʻiroq qilib, SMS-kodni soʻraydi",
        "Operator saytiga oʻxshash, lekin manzili boshqa saytga havola",
        "Darhol qoʻngʻiroqni uzadigan notanish raqam",
        "Pullik obuna roziligingizsiz ulangan",
      ],
      protect: [
        "Operator hech qachon SMS-kodni soʻramaydi",
        "Raqamning holatini operator ilovasida yoki ofisida tekshiring",
        "Notanish raqamlarga qayta qoʻngʻiroq qilmang va «kim qoʻngʻiroq qilganini bilish» uchun qisqa kodlarni termang",
        "Shaxsiy kabinetda pullik xizmatlarga taqiq qoʻying",
        "«Operatordan» kelgan SMSdagi havolalarga oʻtmang",
      ],
      ifHappened: [
        "Operatorga oʻzingiz qoʻngʻiroq qilib, raqamni oʻtkazishni va pullik obunalarni bekor qiling",
        "Kartani bloklang va raqam egallab olingan boʻlishi mumkinligini bankka xabar qiling",
        "Bank va messenjerlarga kirishni boshqa telefondan tiklang",
        "Politsiyaga qoʻngʻiroq qiling — 102 va SMSni saqlang",
      ],
      author: "Galina",
    },
    {
      id: "vacancies",
      title: "Soxta vakansiyalar va eʼlonlar",
      short:
        "«Uydan ishlash», «qadoqlash», «kuryer» — rasmiylashtirish yoki oʻqitish uchun toʻlov bilan.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Chatlar va eʼlonlar taxtalarida yengil ish va yuqori maoshli vakansiya joylashtirishadi. «Ish beruvchi» «rasmiylashtirish», «oʻqitish», «materiallar», «forma» yoki «rezyume» uchun toʻlashni soʻraydi va pul oʻtkazilgandan keyin gʻoyib boʻladi. Ikkinchi variant: oldindan toʻlovli «sinov topshirigʻi» yoki kuryer sumkasini pullik «ijaraga olish». Uy-joy ijarasi va tovar sotish eʼlonlarida «bron» uchun oldindan toʻlov soʻrashadi.",
      phrases: [
        "Oʻqitish uchun 2 000 tenge toʻlang — va darhol ishni boshlaysiz",
        "Sinov topshirigʻi pullik, pulni maosh bilan qaytaramiz",
        "Kvartirani bron qiling: garov pulini oʻtkazing, manzilni yuboramiz",
        "Kuryer sumkasini ijaraga olish 3 000 tenge, ishlab boʻlgandan keyin qaytaramiz",
      ],
      signs: [
        "Ishni boshlashdan oldin toʻlashni soʻrashadi",
        "Suhbat faqat messenjerda, manzil va hujjatlarsiz",
        "«Telefonda ishlash» uchun bozordagidan yuqori maosh",
        "Kompaniyani qidiruv orqali topib boʻlmaydi, BIN va ofisi yoʻq",
      ],
      protect: [
        "Ishni boshlash uchun hech qachon pul toʻlamang",
        "Kompaniyani tekshiring: BIN, sayt, sharhlar, ofis manzili",
        "Shaxsiy guvohnoma suratini va eGovga kirishni notanish odamlarga bermang",
        "Uy-joy va tovarlarni faqat koʻrib chiqib, shartnoma tuzgandan keyin bron qiling",
      ],
      ifHappened: [
        "Oʻtkazmalarni darhol toʻxtating",
        "Vakansiya, yozishmalar va cheklarning skrinshotlarini yigʻing",
        "Politsiyaga qoʻngʻiroq qiling — 102",
        "Eʼlon ustidan uni topgan saytingizda shikoyat qiling",
      ],
      author: "Irina",
    },
    {
      id: "social-media",
      title: "Ijtimoiy tarmoqlardagi firibgarlik",
      short:
        "Doʻstlarning buzilgan sahifalari, soxta oʻyinlar va pul oʻtkazishni soʻraydigan «blogerlar».",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Firibgarlar tanishingizning Instagram, WhatsApp, Telegram yoki «Odnoklassniki»dagi sahifasini buzib, uning nomidan qarz soʻrashadi. Yana bir sxema — soxta sovrinli oʻyinlar: «Siz telefon yutib oldingiz, yetkazib berishni toʻlang». Shuningdek, mashhur odamlar va doʻkonlarning soxta sahifalarini ochishadi, «ovoz berish» yoki «suratni koʻrish» havolalari esa akkauntingizni oʻgʻirlaydi.",
      phrases: [
        "Salom! Ertagacha shoshilinch 5 000 tenge qarz berib tur, keyin tushuntiraman",
        "Tabriklaymiz! Siz iPhone yutib oldingiz — faqat yetkazib berishni toʻlang",
        "Iltimos, havola orqali jiyanimga ovoz berib yubor",
        "Hozir senga keladigan kodni yubor — raqamni adashib terdim",
      ],
      signs: [
        "Tanishingiz gʻayrioddiy yozadi va darhol pul soʻraydi",
        "Siz qatnashmagan sovrinli oʻyin",
        "Havola ijtimoiy tarmoqqa kirish sahifasiga olib boradi",
        "SMS-kod yoki parol soʻrashadi",
      ],
      protect: [
        "Pul oʻtkazishdan oldin doʻstingizga telefon orqali qoʻngʻiroq qiling",
        "Barcha ijtimoiy tarmoqlarda ikki bosqichli tekshiruvni yoqing",
        "Xabarlardagi havolalar orqali ochilgan saytlarga parol kiritmang",
        "SMS-kodlarni hech kimga aytmang",
      ],
      ifHappened: [
        "Parolni almashtiring va barcha qurilmalardan chiqing",
        "Sahifangiz buzilganini doʻstlaringizga ogohlantiring",
        "Ijtimoiy tarmoqda firibgarning sahifasi ustidan shikoyat qiling",
        "Politsiyaga qoʻngʻiroq qiling — 102",
      ],
      author: "Tamara",
    },
  ],
  quiz: [
    {
      q: "«Bank» qoʻngʻiroq qilib, SMS-kodni aytishni soʻrayapti. Nima qilish kerak?",
      options: [
        "Pulni saqlab qolish uchun aytib berish",
        "Goʻshakni qoʻyib, bankka oʻzim qoʻngʻiroq qilish",
      ],
      correct: 1,
    },
    {
      q: "Nevarangiz yangi raqamdan yozyapti: «Shoshilinch pul kerak». Nima qilasiz?",
      options: ["Nevaramga eski raqamiga qoʻngʻiroq qilaman", "Darhol pul oʻtkazaman"],
      correct: 0,
    },
    {
      q: "Doʻkon telefonni 5 baravar arzon sotmoqda, faqat oldindan toʻlov bilan. Bu…",
      options: ["Omad, olish kerak", "Katta ehtimol bilan firibgarlar"],
      correct: 1,
    },
    {
      q: "Doʻstingiz «sizga adashib yuborilgan» kodni qayta yuborishni soʻrayapti. Nima qilasiz?",
      options: ["Kodlarni hech qachon yubormayman", "Yuboraman — axir u doʻst"],
      correct: 0,
    },
    {
      q: "Oyiga 30% xatarsiz daromad vaʼda qilishmoqda. Bu…",
      options: ["Yaxshi investitsiya", "Firibgarlik belgisi"],
      correct: 1,
    },
  ],
  firstSteps: [
    "Darhol bankka qoʻngʻiroq qilib, kartani bloklang (raqam kartaning orqasida).",
    "Politsiyaga — 102 yoki yagona 112 raqamiga qoʻngʻiroq qiling.",
    "Telefon raqamini, yozishmalarni va oʻtkazmalar cheklarini saqlang.",
    "Yaqinlaringizga aytib bering — uyaladigan joyi yoʻq, har kimni aldash mumkin.",
  ],
  incidents: {
    money: "Pul oʻtkazdim",
    card: "Karta yoki kodni aytib qoʻydim",
    account: "Akkauntga kira olmayapman",
    link: "Havola yoki faylni ochdim",
  },
  recovery: {
    money: [
      "Kartadagi raqam yoki rasmiy ilova orqali darhol bankka qoʻngʻiroq qiling. Firibgarlik oʻtkazmasi haqida xabar bering va uni toʻxtatish yoki qaytarish mumkinligini tekshirishni soʻrang. Qaytarilishi kafolatlanmagan.",
      "«Blokdan chiqarish» yoki «qaytarish» uchun boshqa pul oʻtkazmang. Chek, summa, vaqt va oluvchining rekvizitlarini saqlang.",
    ],
    card: [
      "Kartani rasmiy ilovada yoki kartadagi raqam orqali bank yordamida darhol bloklang. Qanday maʼlumotlar yoki kodlar berilganini ayting.",
      "Bank bilan kartani qayta chiqarishni muhokama qiling va operatsiyalarni tekshiring. Siz bajarmagan operatsiyalarni bank orqali eʼtiroz qiling.",
    ],
    account: [
      "Boshqa, xavfsiz qurilmadan rasmiy sayt yoki ilova orqali kirishni tiklang. Avval akkauntga bogʻlangan pochtani himoya qiling.",
      "Parolni almashtiring, begona seanslarni tugating va ikki bosqichli tekshiruvni yoqing. Sizning nomingizdan kelgan xabarlar firibgarlik boʻlishi mumkinligi haqida kontaktlaringizni ogohlantiring.",
    ],
    link: [
      "Sahifani yoping va unda hech narsa kiritmang. Agar havolani shunchaki ochgan boʻlsangiz, bu hali buzilganingizni bildirmaydi.",
      "Agar shubhali ilova oʻrnatgan boʻlsangiz, qurilmani tarmoqdan uzing. Bank maʼlumotlarini kiritgan boʻlsangiz, xavfsiz qurilmadan bankka murojaat qiling va telefonni ishonchli mutaxassisga koʻrsating.",
    ],
  },
  recoveryCommon: [
    "Yozishmalar, skrinshotlar, havolalar va joʻnatuvchining raqamlarini saqlang. Asl nusxalarni oʻchirmang va shaxsiy maʼlumotlarni eʼlon qilmang.",
    "Politsiyaga murojaat qiling: 102. Hayotingiz yoki xavfsizligingizga tahdid boʻlsa — 112. Ariza bering va u qanday roʻyxatga olinishini aniqlang.",
  ],
};
