import type { QuizItem } from "../types";

// Uzbek version of src/content/m3-checks.ts: one quick question for every step of a lesson.
export const m3Checks: Record<string, QuizItem[]> = {
  "m3-l1": [
    {
      q: "M1 modulidagi gipoteza endi juda dadil tuyulmoqda. Aprobatsiyadan oldin nima qilish kerak?",
      options: [
        "Aniq tasdiqlanishi uchun maqsadni yumshatish",
        "Gipoteza va rad etish mezonini oʻzgarishsiz koʻchirish, shubhani esa hisobotga yozish",
        "Tavakkal qilmaslik uchun rad etish mezonini olib tashlash",
      ],
      correct: 1,
      why: "Aprobatsiya oldindan yozilgan narsani tekshiradi. Qayta yozilgan gipoteza — bu boshqa gipoteza.",
    },
    {
      q: "Sizga 9 ta oʻqituvchi topish kerak. Ularni qayerdan qidirgan maʼqul?",
      options: [
        "Oʻz messenjer guruhingizdan: u yerda hamma yordam berishga tayyor",
        "Prototipni qurishga yordam berganlar orasidan",
        "Maqsadli guruh ishlaydigan maktablardan, yozib qoʻyilgan mezonlar boʻyicha",
      ],
      correct: 2,
      why: "Tanishlar va hammualliflar sizga yordam berishni xohlaydi yoki javobni allaqachon biladi. Xulosa faqat boʻlajak foydalanuvchilarga oʻxshagan odamlar uchun toʻgʻri.",
    },
    {
      q: "Yordamchi bilan ishlangan toʻplam usiz ishlangan toʻplamdan osonroq boʻlib chiqdi. Nima zarar koʻradi?",
      options: [
        "Hech narsa: asosiysi, vaqt qisqardi",
        "Xulosa: yutuqni prototip emas, oson toʻplam bergan boʻlishi mumkin",
        "Faqat qulaylik bahosi",
      ],
      correct: 1,
      why: "Topshiriqlar hajmi va xatolar soni boʻyicha teng qiymatli boʻlishi kerak, aks holda toʻplamlar orasidagi farqni oʻlchaysiz.",
    },
    {
      q: "Rozilik shaklining qaysi bandi ishtirokchiga uni baholashmayotganini aytadi?",
      options: ["Maqsad", "Aloqa", "Maʼlumotlar"],
      correct: 0,
      why: "«Biz sizni emas, prototipni tekshiryapmiz» — shunda odam oʻzini koʻrsatishga urinmay, odatdagidek ishlaydi.",
    },
    {
      q: "Bitta oʻqituvchidagi pilot oʻtdi, yoʻriqnoma tuzatildi. Uning maʼlumotlari bilan nima qilinadi?",
      options: [
        "Natijalarga qoʻshiladi: bu yana bitta ishtirokchi",
        "Ular bilan eng sekin ishtirokchining maʼlumotlari almashtiriladi",
        "Kiritilmaydi: pilot prototipni emas, protokolni tekshirgan",
      ],
      correct: 2,
      why: "Pilot boshqa yoʻriqnoma boʻyicha oʻtgan, shuning uchun uning maʼlumotlarini qolganlari bilan solishtirib boʻlmaydi.",
    },
  ],
  "m3-l2": [
    {
      q: "I5 yordamchi bilan sekinroq ishladi. Protokolda bunday holat uchun istisno qilish qoidasi yoʻq. Nima qilish kerak?",
      options: [
        "Jadvalda qoldirish va alohida tahlil qilish",
        "Oʻchirish: u oʻrtachani buzadi",
        "Uning vaqtini guruh oʻrtachasi bilan almashtirish",
      ],
      correct: 0,
      why: "Faqat protokoldagi qoida boʻyicha istisno qilish mumkin. Muvaffaqiyatsiz holat koʻpincha natijani eng yaxshi tushuntiradi.",
    },
    {
      q: "43 daqiqa edi, 28 daqiqa boʻldi. Oʻzgarish nechaga teng?",
      options: ["15%", "35%", "54%"],
      correct: 1,
      why: "(43 − 28) / 43 ≈ 35%. «Oldin» qiymatiga boʻlamiz.",
    },
    {
      q: "Maqsad 26 va chegara 34 boʻlganda vaqt 28 daqiqa boʻldi, lekin oʻtkazib yuborishlar 18% ga yetdi. Hukm qanday?",
      options: [
        "Qisman samara: vaqt maqsad va chegara orasida",
        "Tasdiqlandi: vaqt qisqardi",
        "Rad etildi: himoya metrikasi 13% chegarasidan yomon",
      ],
      correct: 2,
      why: "Himoya metrikalari asosiy metrika bilan teng tekshiriladi. Tezroq, lekin oʻtkazib yuborishlar bilan — bu foyda emas.",
    },
    {
      q: "12 tadan 9 tasi iqtiboslarni maqtaydi, 3 tasi jadvalga ishonmaydi. Hisobot uchun nima muhimroq?",
      options: [
        "Maqtov: u koʻproq",
        "Ikkala mavzu ham, ishonchsizlikni esa alohida tahlil qilish — u maqsaddan uzilishni tushuntiradi",
        "Faqat ishonchsizlik: maqtov hech narsani anglatmaydi",
      ],
      correct: 1,
      why: "Intervyular raqamlarni tushuntiradi. Ishonchsizlik nega 26 daqiqaga yetib borilmaganini va nimani tuzatish kerakligini koʻrsatadi.",
    },
    {
      q: "Yangilik haqidagi bayonotning ikki qismi tasdiqlandi, uchinchisi — qisman. Qanday yozish kerak?",
      options: [
        "«Yangilik tasdiqlandi»",
        "«Yangilik tasdiqlanmadi»",
        "Qaysi qismlar tasdiqlangani va qaysi biri qisman tasdiqlanganini aytish",
      ],
      correct: 2,
      why: "Bayonot qismlarga boʻlib tekshiriladi va xulosa tasdiqlangan narsadan kengroq boʻla olmaydi.",
    },
  ],
};
