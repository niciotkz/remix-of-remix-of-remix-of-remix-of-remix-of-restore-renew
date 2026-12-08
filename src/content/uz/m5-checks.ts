import type { QuizItem } from "../types";

// Uzbek version of src/content/m5-checks.ts: one quick question for every step of a lesson.
export const m5Checks: Record<string, QuizItem[]> = {
  "m5-l1": [
    {
      q: "Oʻqituvchilar prototipdan hayratda. Bu maktab uni sotib olishini anglatadimi?",
      options: [
        "Ha: foydalanuvchiga yoqsa, sotib olishadi",
        "Yoʻq: direktor toʻlaydi va uning oʻz savoli bor — oʻzini oqlaydimi",
        "Ha, agar oʻqituvchilar uchtadan koʻp boʻlsa",
      ],
      correct: 1,
      why: "Foydalanuvchi va xaridor — turli odamlar. Xaridorni qulaylik emas, oʻzini oqlash va xavflar qiziqtiradi.",
    },
    {
      q: "Maktablar tarmoqlarining byudjeti katta, lekin xaridlar bir yil davom etadi. Kimdan boshlash kerak?",
      options: [
        "Tarmoqlardan: u yerda pul koʻproq",
        "Hammadan birdaniga, imkoniyatni boy bermaslik uchun",
        "Xususiy maktablardan: ogʻriq bor, byudjet bor va ularga yetib borish oson",
      ],
      correct: 2,
      why: "Birinchi segment birdaniga uchta belgi boʻyicha tanlanadi. Kirishsiz katta byudjet — pulsiz uzoq sotuvlar degani.",
    },
    {
      q: "Foyda oyiga 65 000 ₸, narx 25 000 ₸. Hali hech kim toʻlamagan boʻlsa, Canvasdagi «Daromadlar» blokini qanday belgilash kerak?",
      options: [
        "Tasdiqlangan deb: axir hisob bor",
        "Gipoteza deb: uni faqat toʻlov yoki niyat xati tasdiqlaydi",
        "Birinchi sotuvlargacha blokni olib tashlash",
      ],
      correct: 1,
      why: "Foyda hisobi narx uchun asos, lekin toʻlashlarining isboti emas. Canvas hali nima gipoteza ekanini halol koʻrsatadi.",
    },
    {
      q: "Taʼlimdagi SI bozori — 10 mlrd $. «Bizga 1% i yetadi». Nima notoʻgʻri?",
      options: [
        "Bu hisob emas: mijozlar soni, narx va chastota aytilmagan",
        "1% — juda kamtarona",
        "Bozorni tengeda olish kerak",
      ],
      correct: 0,
      why: "Katta raqamdan foizni istalgan raqamga moslashtirish mumkin. Pastdan yuqoriga hisobni tekshirish mumkin.",
    },
    {
      q: "Xaridorga qaysi savol byudjet haqida haqiqatni beradi?",
      options: [
        "Bunday servis uchun qancha toʻlagan boʻlardingiz?",
        "Oxirgi marta qaysi oʻxshash vositani va qaysi byudjetdan sotib olgansiz?",
        "Sizga prototipimiz yoqadimi?",
      ],
      correct: 1,
      why: "Oʻtgan xaridlar real byudjet va jarayonni koʻrsatadi. Kelajak haqidagi vaʼdalar hech narsaga arzimaydi.",
    },
  ],
  "m5-l2": [
    {
      q: "Toʻplam modelga 0,08 $ lik soʻrovlarni talab qiladi. Bu narxni qayerdan olish kerak?",
      options: [
        "Provayderning bugungi narxnomasidan, sanasi bilan",
        "Oʻtgan yilgi maqoladan",
        "Modellar tez orada arzonlashadi deb taxmin qilish",
      ],
      correct: 0,
      why: "Modellar narxi oʻzgaradi. Bugungi narxnoma boʻyicha sanasi bilan qilingan hisobni tekshirish va yangilash mumkin.",
    },
    {
      q: "Oʻrtacha marja 88%, 500 ta toʻplamli mijozda esa — 16%. Bu nimani anglatadi?",
      options: [
        "Hech narsani: oʻrtachasi muhim",
        "Limitlarsiz faol mijozlar foydani yeb qoʻyadi",
        "Hamma uchun narxni 5 baravar oshirish kerak",
      ],
      correct: 1,
      why: "SI-mahsulotda xarajatlar mijozning ishi bilan oʻsadi. Tarifdagi limitlar marjani himoya qiladi.",
    },
    {
      q: "30 kishi kontaktini qoldirdi, 1 ta maktab pilot uchun toʻladi. Qaysi biri kuchliroq?",
      options: ["30 ta kontakt", "Bir xil", "Pullik pilot"],
      correct: 2,
      why: "Odamlar nima qilgani va nima uchun toʻlagani hisobga olinadi. Toʻlov — kutish roʻyxatidan bir pogʻona yuqori signal.",
    },
    {
      q: "Pitch tinglovchisi oxirida nimani eshitishi kerak?",
      options: [
        "Eʼtibor uchun minnatdorchilik",
        "Soʻrov: qancha va nima uchun kerak",
        "Barcha funksiyalar roʻyxati",
      ],
      correct: 1,
      why: "Soʻrovsiz pitch hech narsa bilan tugamaydi: tinglovchi qanday yordam bera olishini bilmaydi.",
    },
    {
      q: "Mashqda tinglovchilar faqat dizaynni eslab qolishdi. Nima qilish kerak?",
      options: [
        "Urgʻularni oʻzgartirish: muammo, raqamlar va soʻrov balandroq yangrashi kerak",
        "Hech narsa: asosiysi, yoqdi",
        "Yana slaydlar qoʻshish",
      ],
      correct: 0,
      why: "Pitch ovoz chiqarib tekshiriladi: agar asosiysi eslab qolinmagan boʻlsa, asosiysi zaif yangragan.",
    },
  ],
  "m5-l3": [
    {
      q: "Birinchi maktab pilot uchun toʻlashga tayyor. Hozir nima kerak?",
      options: [
        "Astana Hub ishtirokchisi maqomi",
        "Shartnoma tuzish uchun ИП yoki ТОО sifatida roʻyxatdan oʻtish",
        "Hech narsa, pulni kartaga olish mumkin",
      ],
      correct: 1,
      why: "Pullik pilot — roʻyxatdan oʻtish triggeri. Maqom va dasturlar — alohida qarorlar.",
    },
    {
      q: "Prototip faqat sizning sintetik maʼlumotlaringizda ishlaydi. Qaysi TRLni halol koʻrsatish mumkin?",
      options: [
        "Mezonlari toʻliq bajarilgan darajadan yuqori emas",
        "TRL 7: axir prototip ishlaydi",
        "Tanlovdan oʻtish uchun TRL 9",
      ],
      correct: 0,
      why: "Daraja faqat uning mezonlari toʻliq bajarilgandagina erishilgan hisoblanadi. Oshirib koʻrsatish ekspertizada koʻrinadi.",
    },
    {
      q: "Oʻz-oʻzini baholashdagi eng past baho — «Hammoliyalashtirish: 1». Bundan nima kelib chiqadi?",
      options: [
        "Bu mezonni yashirish",
        "Hech narsa: bu muhim boʻlmagan mezon",
        "90 kunlik rejani hamkor va niyat xatlarini izlashdan boshlash",
      ],
      correct: 2,
      why: "Zaif mezonlar keyin nima qilish kerakligini koʻrsatadi. Reja eng zaif joyni birinchi yopadi.",
    },
    {
      q: "Siz MIT litsenziyali kutubxonadan foydalanasiz. Huquqlar reyestriga nimani yozish kerak?",
      options: [
        "Hech narsa: u bepul",
        "Egasini, asos sifatida MIT litsenziyasini va eslatmani saqlash talabini",
        "Kod endi sizniki ekanini",
      ],
      correct: 1,
      why: "Asos boʻlsa, begona narsadan foydalanish mumkin. Reyestr uni hamkorga va dasturga koʻrsatadi.",
    },
    {
      q: "30 kundan keyin bitta ham niyat xati yoʻq. Rejaga koʻra nima qilish kerak?",
      options: [
        "Avvalgidek davom etish: balki omad kulib boqar",
        "Darhol davlat grantiga topshirish",
        "Toʻxtash mezoni ishladi: segmentni qayta koʻrib chiqish",
      ],
      correct: 2,
      why: "Ishlamaydigan narsaga oylarni sarflamaslik uchun toʻxtash mezoni oldindan yoziladi.",
    },
  ],
};
