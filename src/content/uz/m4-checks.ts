import type { QuizItem } from "../types";

// Uzbek version of src/content/m4-checks.ts: one quick question for every step of the lesson.
export const m4Checks: Record<string, QuizItem[]> = {
  "m4-l1": [
    {
      q: "Ifodadan prototip nomini olib tashladingiz va maʼno yoʻqoldi. Bu nimani anglatadi?",
      options: [
        "Bu ilmiy hissa: u qisqaroq va aniqroq",
        "Bu hissa emas, mahsulot tavsifi",
        "Yana bitta nom qoʻshish kerak",
      ],
      correct: 1,
      why: "Hissa — prototipingizsiz ham foydali bilim. Agar nomsiz hech narsa qolmasa, siz mahsulotni tasvirlagansiz.",
    },
    {
      q: "Sintez jadvalida birorta ish ham xatolar xaritasining oʻtkazib yuborishlarga taʼsirini oʻlchamagan. Bu maqola uchun nima?",
      options: [
        "Bu ishlarni istisno qilish uchun sabab",
        "Mavzu hech kimga kerak emasligi belgisi",
        "RQingizni asoslaydigan boʻshliq",
      ],
      correct: 2,
      why: "Sintezdagi boʻsh ustun — adabiyot bilmaydigan narsa. Bu boʻshliqning oʻzi.",
    },
    {
      q: "Xatolar xaritasisiz Recall 90% dan 67% ga tushdi, anonimlashtirishsiz deyarli oʻzgarmadi. Qanday xulosa?",
      options: [
        "Asosiy hissani xatolar xaritasi beradi, anonimlashtirish sifatga deyarli xalaqit bermaydi",
        "Anonimlashtirishni olib tashlash kerak",
        "Ablyatsiya hech narsa koʻrsatmadi",
      ],
      correct: 0,
      why: "Ablyatsiya har bir blokning hissasini koʻrsatadi: xaritasiz pasayish va anonimlashtirishsiz deyarli nol farq.",
    },
    {
      q: "Maqolani qaysi boʻlimdan yozishni boshlash eng qulay?",
      options: ["Annotatsiya", "Introduction", "Methods"],
      correct: 2,
      why: "Methods aprobatsiya protokolida deyarli tayyor. Kirish va annotatsiya natijalar aniq boʻlgach, oxirida yoziladi.",
    },
    {
      q: "Jurnal roʻyxatda bor, lekin uning saytini qidiruv tizimi orqali topdingiz. Buning xavfi nimada?",
      options: [
        "Hech qanday, agar sayt jiddiy koʻrinsa",
        "Bu klon jurnal boʻlishi mumkin: Scopus yoki WoSdagi havola orqali oʻting",
        "Faqat qidiruv sekinligida",
      ],
      correct: 1,
      why: "Klonlar haqiqiy jurnallarning koʻrinishini koʻchiradi. Ishonchli yoʻl — indekslash roʻyxatining oʻzidagi havola.",
    },
  ],
};
