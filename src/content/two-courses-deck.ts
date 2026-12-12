import type { Locale } from "@/lib/locale";

// The landing presentation about the two courses: why there are two stages, what stage I
// (agentic development) gives, the selection, and stage II (three years, up to production).
export type TwoCoursesDeck = {
  button: string;
  ui: { back: string; prev: string; next: string; fullscreen: string; of: string };
  cover: { kicker: string; title: string; subtitle: string; lead: string; stage1: string; stage2: string };
  why: { kicker: string; title: string; lead: string; done: string; next: string; items: { title: string; text: string; impact?: string }[]; stats: { value: string; label: string }[]; shift: { before: string; after: string } };
  stage1: { kicker: string; title: string; lead: string; facts: string[]; points: string[] };
  topics1: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  topics2: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  skills: { kicker: string; title: string; items: string[]; groups: { title: string; items: string[] }[] };
  selection: { kicker: string; title: string; lead: string; steps: string[] };
  stage2: { kicker: string; title: string; lead: string; years: { year: string; text: string; focus: string; disciplines: { title: string; items: string[] } }[] };
  path: { kicker: string; title: string; steps: { label: string; text: string; note?: string }[] };
  certificate: { kicker: string; label: string; title: string; course: string; awarded: string; topicsTitle: string; note: string };
  end: { kicker: string; title: string; lead: string; primary: string; secondary: string };
};

const ru: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "На главную", prev: "Назад", next: "Далее", fullscreen: "Во весь экран", of: "из" },
  cover: {
    kicker: "Proto AI · два этапа",
    title: "От идеи до продакшена в два этапа",
    subtitle: "Новая модель интеграции ИИ в образовательный процесс",
    lead: "Сначала студент учится создавать продукты с ИИ-агентами. Затем лучшие проходят отбор и три года доводят свой продукт до продакшена.",
    stage1: "Этап I · агентная разработка",
    stage2: "Этап II · 3 года до продакшена",
  },
  why: {
    kicker: "План внедрения",
    title: "От обучения — к расписанию",
    lead: "В идеале студент делает прототип с 1-го курса и развивает его четыре года — до продакшена.",
    done: "Что уже сделано",
    stats: [{ value: "36 ч", label: "обучения" }, { value: "11", label: "групп физмата" }],
    shift: { before: "не знали ИИ-агентную разработку", after: "освоили её" },
    next: "Что дальше",
    items: [
      { title: "1-й семестр", text: "Студенты 4-го курса прошли обучение — 36 часов. К диплому у них есть прототипы. Обучение прошли 11 групп факультета физики и математики.", impact: "До курса 95% студентов не знали, что такое ИИ-агентная разработка. Сейчас 100% научились ей." },
      { title: "Со 2-го семестра", text: "Внедряем курс в расписание и в Платонус. Апробацию прототипов проведут на практике." },
      { title: "На очереди", text: "ППС, 1-й курс бакалавриата, докторанты, магистранты и сотрудники вуза." },
    ],
  },
  stage1: {
    kicker: "Этап I",
    title: "AI агентная разработка: от профессиональной проблемы до инновационного прототипа",
    lead: "Для студентов любой специальности: от проблемы в профессии до работающего прототипа.",
    facts: ["5 модулей", "36 часов", "любая специальность"],
    points: [
      "Найти живую проблему в своей профессии",
      "Поставить задачу ИИ-агенту и проверить его код",
      "Провести апробацию на реальных людях",
      "Защитить прототип с доказанной новизной",
    ],
  },
  topics1: {
    "kicker": "Основные темы · этап I",
    "title": "От проблемы к проверенному прототипу",
    "groups": [
      {
        "title": "Проблема и идея",
        "items": [
          "Потребности пользователей",
          "Поиск аналогов и новизна",
          "Техническое задание"
        ]
      },
      {
        "title": "ИИ и разработка",
        "items": [
          "LLM и промпты",
          "Работа с ИИ-агентом",
          "Проверка кода и прототип"
        ]
      },
      {
        "title": "Проверка и защита",
        "items": [
          "Апробация и обратная связь",
          "Стоимость, польза и риски",
          "Доказательства и защита"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Основные темы · этап II",
    "title": "Модули программы Proto AI Engineering",
    "groups": [
      {
        "title": "База",
        "items": [
          "Python и инженерная практика",
          "Математика для ИИ",
          "SQL и подготовка данных"
        ]
      },
      {
        "title": "Модели",
        "items": [
          "Машинное обучение",
          "Нейросети и LLM",
          "Промпты, RAG и инструменты"
        ]
      },
      {
        "title": "Надёжность",
        "items": [
          "Оценка качества моделей",
          "API, тесты и безопасность",
          "Мониторинг и продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория и позиционирование", "Каналы продвижения", "Аналитика и рост продукта"] },
      { title: "Наука", items: ["Гипотезы и эксперименты", "Научная статья и публикация", "Гранты и исследовательский проект"] },
      { title: "Стартап", items: ["Бизнес-модель и рынок", "Акселераторы и инвестиции", "Питч и запуск стартапа"] }
    ]
  },
  skills: {
    kicker: "Этап I · основные темы",
    title: "От кастдева до своего продукта",
    groups: [
      { title: "Проблема и CustDev", items: ["Кастдев-интервью · The Mom Test", "JTBD и 5 «почему»", "Потребности и проверка гипотез"] },
      { title: "Идея и проектирование", items: ["Аналоги, новизна и права", "Baseline и метрики успеха", "Техническое задание и MVP"] },
      { title: "ИИ и агентная разработка", items: ["LLM, промпты и контекст", "ИИ-агенты и делегирование", "Codex, Git и архитектура"] },
      { title: "Прототип и надёжность", items: ["Проверка кода и тестирование", "Безопасность и личные данные", "Публикация и документация"] },
      { title: "Бэкенд и деплой", items: ["Сервер, API и база данных", "Деплой на серверы в Казахстане", "Безопасность, доступы и бэкапы"] },
      { title: "Pitch Day и защита", items: ["Питч-дек и живая демонстрация", "Защита и вопросы комиссии", "Командная работа и роли"] },
    ],
    items: [
      "Работать с ИИ-агентами как с командой",
      "Превращать проблему в техническое задание",
      "Проверять результат, а не верить ему",
      "Собирать и показывать прототип",
      "Считать стоимость и пользу решения",
      "Защищать идею перед комиссией",
    ],
  },
  selection: {
    kicker: "Отбор",
    title: "Дальше идут самые мотивированные",
    lead: "На второй этап студенты попадают по отбору: по результатам первого этапа и своему прототипу.",
    steps: ["Прототип и апробация", "Защита проекта", "Решение комиссии"],
  },
  stage2: {
    kicker: "Этап II",
    title: "Proto AI Engineering: от прототипа до продакшена",
    lead: "Каждый год — три ряда: модули инженерии, одна из линий (маркетинг, наука или стартап) и вузовские дисциплины. 30 недель в двух семестрах: всё наслаивается на ваш прототип — не только теория, а живое применение знаний в своём продукте.",
    years: [
      { year: "1 год", text: "Python, инженерная практика, математика для ИИ и данные", focus: "Маркетинг: аудитория и позиционирование", disciplines: { title: "Вузовские дисциплины", items: ["Алгебра", "Физика", "Теория вероятностей", "Маркетинг"] } },
      { year: "2 год", text: "Машинное обучение, нейросети и LLM, приложения на LLM", focus: "Наука: эксперименты, статьи и гранты", disciplines: { title: "Вузовские дисциплины", items: ["Английский язык", "Философия", "Психология", "Педагогика"] } },
      { year: "3 год", text: "Оценка качества, продакшен и запуск продукта", focus: "Стартап: акселераторы, инвестиции и питч", disciplines: { title: "Вузовские дисциплины", items: ["Право и этика ИИ", "Экономика и финансы продукта", "Менеджмент", "Предпринимательство"] } },
    ],
  },
  path: {
    kicker: "Весь путь",
    title: "Один продукт от начала до конца",
    steps: [
      { label: "Этап I", text: "Прототип с ИИ-агентом" },
      { label: "Отбор", text: "Лучшие проекты" },
      { label: "Этап II", text: "3 года инженерии" },
      { label: "Продакшен", text: "Готовый продукт", note: "Наука · стартап · Астана Хаб" },
    ],
  },
  certificate: {
    kicker: "Этап I · сертификат",
    label: "Сертификат",
    title: "о прохождении курса",
    course: "ИИ-разработка: от профессиональной проблемы до инновационного прототипа",
    awarded: "Выдаётся после защиты прототипа на Pitch Day",
    topicsTitle: "Освоенные темы",
    note: "Proto AI · этап I · 5 модулей",
  },
  end: {
    kicker: "Ваш ход",
    title: "Начните с первого этапа",
    lead: "Найдите проблему в своей профессии — и соберите первый прототип уже на этом курсе.",
    primary: "Начать обучение",
    secondary: "Смотреть программу",
  },
};

const kk: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Басты бетке", prev: "Артқа", next: "Әрі қарай", fullscreen: "Толық экран", of: "/" },
  cover: {
    kicker: "Proto AI · екі кезең",
    title: "Идеядан продакшенге дейін екі кезеңде",
    subtitle: "ЖИ-ді білім беру үдерісіне интеграциялаудың жаңа моделі",
    lead: "Алдымен студент ЖИ-агенттермен өнім жасауды үйренеді. Содан кейін үздіктер іріктеуден өтіп, үш жыл бойы өз өнімін продакшенге дейін жеткізеді.",
    stage1: "I кезең · агенттік әзірлеу",
    stage2: "II кезең · продакшенге дейін 3 жыл",
  },
  why: {
    kicker: "Енгізу жоспары",
    title: "Оқытудан — сабақ кестесіне",
    lead: "Идеалда студент 1-курстан бастап прототип жасайды және оны төрт жыл бойы продакшенге дейін дамытады.",
    done: "Не істелді",
    stats: [{ value: "36 сағ", label: "оқыту" }, { value: "11", label: "физмат тобы" }],
    shift: { before: "ЖИ агенттік әзірлеуді білмеді", after: "меңгерді" },
    next: "Алда не бар",
    items: [
      { title: "1-семестр", text: "4-курс студенттері 36 сағаттық оқытудан өтті. Дипломдық жұмыстарына прототиптері бар. Физика және математика факультетінің 11 тобы оқытудан өтті.", impact: "Курсқа дейін студенттердің 95%-ы ЖИ агенттік әзірлеудің не екенін білмеді. Қазір 100%-ы оны меңгерді." },
      { title: "2-семестрден бастап", text: "Курсты сабақ кестесіне және Платонусқа енгіземіз. Прототиптерді практика кезінде апробациядан өткізеді." },
      { title: "Кезекте", text: "ПОҚ, бакалавриаттың 1-курсы, докторанттар, магистранттар және университет қызметкерлері." },
    ],
  },
  stage1: {
    kicker: "I кезең",
    title: "AI агенттік әзірлеу: кәсіби мәселеден инновациялық прототипке дейін",
    lead: "Кез келген мамандық студенттеріне: кәсіптегі мәселеден жұмыс істейтін прототипке дейін.",
    facts: ["5 модуль", "36 сағат", "кез келген мамандық"],
    points: [
      "Кәсібіңіздегі өзекті мәселені табу",
      "ЖИ-агентке тапсырма беріп, оның кодын тексеру",
      "Нақты адамдармен апробация жүргізу",
      "Жаңалығы дәлелденген прототипті қорғау",
    ],
  },
  topics1: {
    "kicker": "Негізгі тақырыптар · I кезең",
    "title": "Мәселеден тексерілген прототипке",
    "groups": [
      {
        "title": "Мәселе және идея",
        "items": [
          "Пайдаланушы қажеттіліктері",
          "Баламалар мен жаңалық",
          "Техникалық тапсырма"
        ]
      },
      {
        "title": "ЖИ және әзірлеу",
        "items": [
          "LLM және промпттар",
          "ЖИ-агентпен жұмыс",
          "Кодты тексеру және прототип"
        ]
      },
      {
        "title": "Тексеру және қорғау",
        "items": [
          "Апробация және кері байланыс",
          "Құн, пайда және тәуекелдер",
          "Дәлелдер және қорғау"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негізгі тақырыптар · II кезең",
    "title": "Proto AI Engineering бағдарламасының модульдері",
    "groups": [
      {
        "title": "Негіз",
        "items": [
          "Python және инженерлік тәжірибе",
          "ЖИ үшін математика",
          "SQL және деректерді дайындау"
        ]
      },
      {
        "title": "Модельдер",
        "items": [
          "Машиналық оқыту",
          "Нейрожелілер және LLM",
          "Промпттар, RAG және құралдар"
        ]
      },
      {
        "title": "Сенімділік",
        "items": [
          "Модель сапасын бағалау",
          "API, тесттер және қауіпсіздік",
          "Мониторинг және продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория және позициялау", "Ілгерілету арналары", "Аналитика және өнімнің өсуі"] },
      { title: "Ғылым", items: ["Гипотезалар мен эксперименттер", "Ғылыми мақала және жарияланым", "Гранттар және зерттеу жобасы"] },
      { title: "Стартап", items: ["Бизнес-модель және нарық", "Акселераторлар, инвестициялар", "Питч және стартапты іске қосу"] }
    ]
  },
  skills: {
    kicker: "I кезең · негізгі тақырыптар",
    title: "Кастдевтен өз өніміңізге дейін",
    groups: [
      { title: "Мәселе және CustDev", items: ["Кастдев-сұхбат · The Mom Test", "JTBD және 5 «неге»", "Қажеттіліктер мен гипотезалар"] },
      { title: "Идея және жобалау", items: ["Баламалар, жаңалық және құқықтар", "Baseline және табыс метрикалары", "Техникалық тапсырма және MVP"] },
      { title: "ЖИ және агенттік әзірлеу", items: ["LLM, промпттар және контекст", "ЖИ-агенттер және міндеттерді бөлу", "Codex, Git және архитектура"] },
      { title: "Прототип және сенімділік", items: ["Кодты тексеру және тестілеу", "Қауіпсіздік және жеке деректер", "Жариялау және құжаттама"] },
      { title: "Бэкенд және деплой", items: ["Сервер, API және дерекқор", "Қазақстан серверлеріне деплой", "Қауіпсіздік, рұқсаттар, көшірмелер"] },
      { title: "Pitch Day және қорғау", items: ["Питч-дек және тікелей көрсетілім", "Қорғау, комиссия сұрақтары", "Командалық жұмыс және рөлдер"] },
    ],
    items: [
      "ЖИ-агенттермен команда ретінде жұмыс істеу",
      "Мәселені техникалық тапсырмаға айналдыру",
      "Нәтижеге сенбей, оны тексеру",
      "Прототипті жинап, көрсету",
      "Шешімнің құны мен пайдасын есептеу",
      "Идеяны комиссия алдында қорғау",
    ],
  },
  selection: {
    kicker: "Іріктеу",
    title: "Әрі қарай ең ынталылары өтеді",
    lead: "Екінші кезеңге студенттер іріктеу арқылы түседі: бірінші кезеңнің нәтижелері мен өз прототипі бойынша.",
    steps: ["Прототип және апробация", "Жобаны қорғау", "Комиссия шешімі"],
  },
  stage2: {
    kicker: "II кезең",
    title: "Proto AI Engineering: прототиптен продакшенге дейін",
    lead: "Әр жыл — үш қатар: инженерия модульдері, бір бағыт (маркетинг, ғылым немесе стартап) және университет пәндері. Екі семестрде 30 апта: бәрі сіздің прототипіңізге кірігеді — тек теория емес, білімді өз өніміңізде нақты қолдану.",
    years: [
      { year: "1 жыл", text: "Python, инженерлік тәжірибе, ЖИ үшін математика және деректер", focus: "Маркетинг: аудитория және позициялау", disciplines: { title: "Университет пәндері", items: ["Алгебра", "Физика", "Ықтималдық теориясы", "Маркетинг"] } },
      { year: "2 жыл", text: "Машиналық оқыту, нейрожелілер мен LLM, LLM қосымшалары", focus: "Ғылым: эксперименттер, мақалалар, гранттар", disciplines: { title: "Университет пәндері", items: ["Ағылшын тілі", "Философия", "Психология", "Педагогика"] } },
      { year: "3 жыл", text: "Сапаны бағалау, продакшен және өнімді іске қосу", focus: "Стартап: акселераторлар, инвестициялар, питч", disciplines: { title: "Университет пәндері", items: ["ЖИ құқығы мен этикасы", "Өнім экономикасы мен қаржысы", "Менеджмент", "Кәсіпкерлік"] } },
    ],
  },
  path: {
    kicker: "Бүкіл жол",
    title: "Бір өнім басынан аяғына дейін",
    steps: [
      { label: "I кезең", text: "ЖИ-агентпен прототип" },
      { label: "Іріктеу", text: "Үздік жобалар" },
      { label: "II кезең", text: "3 жыл инженерия" },
      { label: "Продакшен", text: "Дайын өнім", note: "Ғылым · стартап · Astana Hub" },
    ],
  },
  certificate: {
    kicker: "I кезең · сертификат",
    label: "Сертификат",
    title: "курсты аяқтағаны туралы",
    course: "ЖИ-әзірлеу: кәсіби мәселеден инновациялық прототипке дейін",
    awarded: "Pitch Day-де прототипті қорғағаннан кейін беріледі",
    topicsTitle: "Меңгерілген тақырыптар",
    note: "Proto AI · I кезең · 5 модуль",
  },
  end: {
    kicker: "Кезек сізде",
    title: "Бірінші кезеңнен бастаңыз",
    lead: "Кәсібіңіздегі мәселені тауып, алғашқы прототипті осы курста-ақ жинаңыз.",
    primary: "Оқуды бастау",
    secondary: "Бағдарламаны көру",
  },
};

const en: TwoCoursesDeck = {
  button: "Presentation",
  ui: { back: "Home", prev: "Back", next: "Next", fullscreen: "Full screen", of: "of" },
  cover: {
    kicker: "Proto AI · two stages",
    title: "From idea to production in two stages",
    subtitle: "A new model for integrating AI into education",
    lead: "First, students learn to build products with AI agents. Then the best are selected and spend three years taking their product to production.",
    stage1: "Stage I · agentic development",
    stage2: "Stage II · 3 years to production",
  },
  why: {
    kicker: "Rollout plan",
    title: "From training to the timetable",
    lead: "Ideally, a student builds a prototype from year 1 and develops it for four years, all the way to production.",
    done: "What's done",
    stats: [{ value: "36 h", label: "of training" }, { value: "11", label: "physics & maths groups" }],
    shift: { before: "didn't know AI agentic development", after: "have learned it" },
    next: "What's next",
    items: [
      { title: "Semester 1", text: "4th-year students completed 36 hours of training. They have prototypes for their diploma projects. 11 groups from the Faculty of Physics and Mathematics completed the training.", impact: "Before the course, 95% of students did not know what AI agentic development was. Now 100% have learned it." },
      { title: "From semester 2", text: "We will add the course to the timetable and to Platonus. Students will pilot their prototypes during their practicum." },
      { title: "Next in line", text: "Faculty, 1st-year bachelor's students, doctoral students, master's students and university staff." },
    ],
  },
  stage1: {
    kicker: "Stage I",
    title: "AI agentic development: from a professional problem to an innovative prototype",
    lead: "For students of any major: from a problem in their profession to a working prototype.",
    facts: ["5 modules", "36 hours", "any major"],
    points: [
      "Find a real problem in your profession",
      "Brief an AI agent and check its code",
      "Run a pilot with real people",
      "Defend a prototype with proven novelty",
    ],
  },
  topics1: {
    "kicker": "Core topics · stage I",
    "title": "From a problem to a tested prototype",
    "groups": [
      {
        "title": "Problem and idea",
        "items": [
          "User needs",
          "Alternatives and novelty",
          "Technical specification"
        ]
      },
      {
        "title": "AI and development",
        "items": [
          "LLMs and prompts",
          "Working with an AI agent",
          "Code review and prototype"
        ]
      },
      {
        "title": "Testing and defence",
        "items": [
          "Pilot and feedback",
          "Cost, value and risks",
          "Evidence and project defence"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Core topics · stage II",
    "title": "Proto AI Engineering programme modules",
    "groups": [
      {
        "title": "Foundations",
        "items": [
          "Python and engineering practice",
          "Mathematics for AI",
          "SQL and data preparation"
        ]
      },
      {
        "title": "Models",
        "items": [
          "Machine learning",
          "Neural networks and LLMs",
          "Prompts, RAG and tools"
        ]
      },
      {
        "title": "Reliability",
        "items": [
          "Model quality evaluation",
          "APIs, tests and security",
          "Monitoring and production"
        ]
      },
      { title: "Marketing", items: ["Audience and positioning", "Promotion channels", "Analytics and product growth"] },
      { title: "Science", items: ["Hypotheses and experiments", "Research paper and publication", "Grants and research projects"] },
      { title: "Startup", items: ["Business model and market", "Accelerators and investment", "Pitch and startup launch"] }
    ]
  },
  skills: {
    kicker: "Stage I · core topics",
    title: "From customer discovery to a product",
    groups: [
      { title: "Problem and CustDev", items: ["Discovery interviews · The Mom Test", "JTBD and the 5 whys", "User needs and hypothesis testing"] },
      { title: "Idea and design", items: ["Alternatives, novelty and IP rights", "Baseline and success metrics", "Technical specification and MVP"] },
      { title: "AI and agentic development", items: ["LLMs, prompts and context", "AI agents and delegation", "Codex, Git and architecture"] },
      { title: "Prototype and reliability", items: ["Code review and testing", "Safety and personal data", "Deployment and documentation"] },
      { title: "Backend and deployment", items: ["Server, APIs and database", "Deployment to Kazakhstan servers", "Security, access and backups"] },
      { title: "Pitch Day and defence", items: ["Pitch deck and live demo", "Defence and panel questions", "Teamwork and project roles"] },
    ],
    items: [
      "Work with AI agents as a team",
      "Turn a problem into a specification",
      "Check results instead of trusting them",
      "Build and demo a prototype",
      "Weigh a solution's cost and value",
      "Defend an idea before a panel",
    ],
  },
  selection: {
    kicker: "Selection",
    title: "The most motivated go on",
    lead: "Students enter stage II by selection, based on their stage I results and their prototype.",
    steps: ["Prototype and pilot", "Project defence", "Panel decision"],
  },
  stage2: {
    kicker: "Stage II",
    title: "Proto AI Engineering: from prototype to production",
    lead: "Each year has three rows: engineering modules, one track (marketing, science or startup) and university subjects. 30 weeks in two semesters: everything builds onto your prototype — not just theory, but hands-on use of knowledge in your own product.",
    years: [
      { year: "Year 1", text: "Python, engineering practice, maths for AI and data", focus: "Marketing: audience and positioning", disciplines: { title: "University subjects", items: ["Algebra", "Physics", "Probability theory", "Marketing"] } },
      { year: "Year 2", text: "Machine learning, neural networks and LLMs, LLM applications", focus: "Science: experiments, papers and grants", disciplines: { title: "University subjects", items: ["English", "Philosophy", "Psychology", "Pedagogy"] } },
      { year: "Year 3", text: "Evaluating quality, production and product launch", focus: "Startup: accelerators, investment and pitch", disciplines: { title: "University subjects", items: ["AI law and ethics", "Product economics and finance", "Management", "Entrepreneurship"] } },
    ],
  },
  path: {
    kicker: "The whole path",
    title: "One product from start to finish",
    steps: [
      { label: "Stage I", text: "Prototype with an AI agent" },
      { label: "Selection", text: "The best projects" },
      { label: "Stage II", text: "3 years of engineering" },
      { label: "Production", text: "A finished product", note: "Science · startup · Astana Hub" },
    ],
  },
  certificate: {
    kicker: "Stage I · certificate",
    label: "Certificate",
    title: "of course completion",
    course: "AI development: from a professional problem to an innovative prototype",
    awarded: "Awarded after defending the prototype at Pitch Day",
    topicsTitle: "Topics mastered",
    note: "Proto AI · stage I · 5 modules",
  },
  end: {
    kicker: "Your move",
    title: "Start with stage I",
    lead: "Find a problem in your profession and build your first prototype in this very course.",
    primary: "Start learning",
    secondary: "See the programme",
  },
};

const uz: TwoCoursesDeck = {
  button: "Taqdimot",
  ui: { back: "Bosh sahifa", prev: "Orqaga", next: "Keyingi", fullscreen: "Toʻliq ekran", of: "/" },
  cover: {
    kicker: "Proto AI · ikki bosqich",
    title: "Gʻoyadan ishlab chiqarishgacha ikki bosqichda",
    subtitle: "SI ni taʼlim jarayoniga integratsiya qilishning yangi modeli",
    lead: "Avval talaba SI-agentlar bilan mahsulot yaratishni oʻrganadi. Soʻng eng yaxshilari saralashdan oʻtib, uch yil davomida oʻz mahsulotini ishlab chiqarishgacha yetkazadi.",
    stage1: "I bosqich · agentli ishlab chiqish",
    stage2: "II bosqich · ishlab chiqarishgacha 3 yil",
  },
  why: {
    kicker: "Joriy etish rejasi",
    title: "Oʻqitishdan — dars jadvaliga",
    lead: "Ideal holda talaba 1-kurstdan boshlab prototip yaratadi va uni toʻrt yil davomida ishlab chiqarishgacha yetkazadi.",
    done: "Nima qilindi",
    stats: [{ value: "36 soat", label: "oʻqitish" }, { value: "11", label: "fizmat guruhi" }],
    shift: { before: "SI agentli ishlab chiqishni bilmagan", after: "oʻrgandi" },
    next: "Bundan keyin nima",
    items: [
      { title: "1-semestr", text: "4-kurs talabalari 36 soatlik oʻqitishdan oʻtdi. Diplom ishlari uchun prototiplari bor. Fizika va matematika fakultetining 11 guruhi oʻqitishdan oʻtdi.", impact: "Kursdan oldin talabalarning 95% i SI agentli ishlab chiqish nima ekanini bilmagan. Hozir 100% i uni oʻrgangan." },
      { title: "2-semestrdan", text: "Kursni dars jadvaliga va Platonusga joriy etamiz. Prototiplarni amaliyot davomida aprobatsiyadan oʻtkazadilar." },
      { title: "Navbatda", text: "Oʻqituvchilar, bakalavriatning 1-kursi, doktorantlar, magistrantlar va universitet xodimlari." },
    ],
  },
  stage1: {
    kicker: "I bosqich",
    title: "AI agentli ishlab chiqish: kasbiy muammodan innovatsion prototipgacha",
    lead: "Har qanday mutaxassislik talabalari uchun: kasbdagi muammodan ishlaydigan prototipgacha.",
    facts: ["5 modul", "36 soat", "har qanday mutaxassislik"],
    points: [
      "Kasbingizdagi dolzarb muammoni topish",
      "SI-agentga vazifa berish va uning kodini tekshirish",
      "Haqiqiy odamlar bilan aprobatsiya oʻtkazish",
      "Yangiligi isbotlangan prototipni himoya qilish",
    ],
  },
  topics1: {
    "kicker": "Asosiy mavzular · I bosqich",
    "title": "Muammodan tekshirilgan prototipgacha",
    "groups": [
      {
        "title": "Muammo va gʻoya",
        "items": [
          "Foydalanuvchi ehtiyojlari",
          "Analoglar va yangilik",
          "Texnik topshiriq"
        ]
      },
      {
        "title": "SI va ishlab chiqish",
        "items": [
          "LLM va promptlar",
          "SI-agent bilan ishlash",
          "Kodni tekshirish va prototip"
        ]
      },
      {
        "title": "Tekshirish va himoya",
        "items": [
          "Aprobatsiya va fikr-mulohaza",
          "Narx, foyda va xavflar",
          "Dalillar va loyiha himoyasi"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Asosiy mavzular · II bosqich",
    "title": "Proto AI Engineering dasturining modullari",
    "groups": [
      {
        "title": "Asos",
        "items": [
          "Python va muhandislik amaliyoti",
          "SI uchun matematika",
          "SQL va maʼlumotlarni tayyorlash"
        ]
      },
      {
        "title": "Modellar",
        "items": [
          "Mashinali oʻqitish",
          "Neyron tarmoqlar va LLM",
          "Promptlar, RAG va vositalar"
        ]
      },
      {
        "title": "Ishonchlilik",
        "items": [
          "Model sifatini baholash",
          "API, testlar va xavfsizlik",
          "Monitoring va ishlab chiqarish"
        ]
      },
      { title: "Marketing", items: ["Auditoriya va pozitsiyalash", "Targʻibot kanallari", "Tahlil va mahsulot oʻsishi"] },
      { title: "Ilm-fan", items: ["Gipotezalar va tajribalar", "Ilmiy maqola va nashr", "Grantlar va tadqiqot loyihasi"] },
      { title: "Startap", items: ["Biznes-model va bozor", "Akseleratorlar va investitsiyalar", "Pitch va startapni ishga tushirish"] }
    ]
  },
  skills: {
    kicker: "I bosqich · asosiy mavzular",
    title: "Kastdevdan oʻz mahsulotingizgacha",
    groups: [
      { title: "Muammo va CustDev", items: ["Kastdev intervyusi · The Mom Test", "JTBD va 5 «nega»", "Ehtiyojlar va gipotezani tekshirish"] },
      { title: "Gʻoya va loyihalash", items: ["Analoglar, yangilik va huquqlar", "Baseline va muvaffaqiyat mezonlari", "Texnik topshiriq va MVP"] },
      { title: "SI va agentli ishlab chiqish", items: ["LLM, promptlar va kontekst", "SI-agentlar va vazifa taqsimoti", "Codex, Git va arxitektura"] },
      { title: "Prototip va ishonchlilik", items: ["Kodni tekshirish va testlash", "Xavfsizlik va shaxsiy maʼlumotlar", "Nashr qilish va hujjatlar"] },
      { title: "Bekend va deploy", items: ["Server, API va maʼlumotlar bazasi", "Qozogʻiston serverlariga deploy", "Xavfsizlik, ruxsatlar va zaxira"] },
      { title: "Pitch Day va himoya", items: ["Pitch-dek va jonli namoyish", "Himoya va komissiya savollari", "Jamoaviy ish va loyiha rollari"] },
    ],
    items: [
      "SI-agentlar bilan jamoa kabi ishlash",
      "Muammoni texnik topshiriqqa aylantirish",
      "Natijaga ishonmay, uni tekshirish",
      "Prototipni yigʻish va koʻrsatish",
      "Yechimning narxi va foydasini hisoblash",
      "Gʻoyani komissiya oldida himoya qilish",
    ],
  },
  selection: {
    kicker: "Saralash",
    title: "Eng gʻayratlilari davom etadi",
    lead: "Ikkinchi bosqichga talabalar saralash orqali kiradi: birinchi bosqich natijalari va oʻz prototipi boʻyicha.",
    steps: ["Prototip va aprobatsiya", "Loyiha himoyasi", "Komissiya qarori"],
  },
  stage2: {
    kicker: "II bosqich",
    title: "Proto AI Engineering: prototipdan ishlab chiqarishgacha",
    lead: "Har yil — uch qator: muhandislik modullari, bitta yoʻnalish (marketing, ilm-fan yoki startap) va universitet fanlari. Ikki semestrda 30 hafta: barchasi sizning prototipingizga qoʻshiladi — faqat nazariya emas, bilimni oʻz mahsulotingizda amalda qoʻllash.",
    years: [
      { year: "1-yil", text: "Python, muhandislik amaliyoti, SI uchun matematika va maʼlumotlar", focus: "Marketing: auditoriya va pozitsiyalash", disciplines: { title: "Universitet fanlari", items: ["Algebra", "Fizika", "Ehtimollik nazariyasi", "Marketing"] } },
      { year: "2-yil", text: "Mashinali oʻqitish, neyron tarmoqlar va LLM, LLM ilovalari", focus: "Ilm-fan: tajribalar, maqolalar va grantlar", disciplines: { title: "Universitet fanlari", items: ["Ingliz tili", "Falsafa", "Psixologiya", "Pedagogika"] } },
      { year: "3-yil", text: "Sifatni baholash, ishlab chiqarish va mahsulotni ishga tushirish", focus: "Startap: akseleratorlar, investitsiya va pitch", disciplines: { title: "Universitet fanlari", items: ["SI huquqi va etikasi", "Mahsulot iqtisodi va moliyasi", "Menejment", "Tadbirkorlik"] } },
    ],
  },
  path: {
    kicker: "Butun yoʻl",
    title: "Bitta mahsulot boshidan oxirigacha",
    steps: [
      { label: "I bosqich", text: "SI-agent bilan prototip" },
      { label: "Saralash", text: "Eng yaxshi loyihalar" },
      { label: "II bosqich", text: "3 yil muhandislik" },
      { label: "Ishlab chiqarish", text: "Tayyor mahsulot", note: "Fan · startap · Astana Hub" },
    ],
  },
  certificate: {
    kicker: "I bosqich · sertifikat",
    label: "Sertifikat",
    title: "kursni tamomlagani haqida",
    course: "SI bilan ishlab chiqish: kasbiy muammodan innovatsion prototipgacha",
    awarded: "Pitch Dayʼda prototip himoya qilingandan keyin beriladi",
    topicsTitle: "Oʻzlashtirilgan mavzular",
    note: "Proto AI · I bosqich · 5 modul",
  },
  end: {
    kicker: "Navbat sizda",
    title: "Birinchi bosqichdan boshlang",
    lead: "Kasbingizdagi muammoni toping va birinchi prototipni shu kursning oʻzida yigʻing.",
    primary: "Oʻqishni boshlash",
    secondary: "Dasturni koʻrish",
  },
};

const ky: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Башкы бет", prev: "Артка", next: "Кийинки", fullscreen: "Толук экран", of: "/" },
  cover: {
    kicker: "Proto AI · эки баскыч",
    title: "Идеядан продакшенге чейин эки баскычта",
    subtitle: "ЖИни билим берүү процессине интеграциялоонун жаңы модели",
    lead: "Адегенде студент ЖИ-агенттер менен продукт түзүүнү үйрөнөт. Андан кийин мыктылар тандоодон өтүп, үч жыл бою өз продуктусун продакшенге чейин жеткирет.",
    stage1: "I баскыч · агенттик иштеп чыгуу",
    stage2: "II баскыч · продакшенге чейин 3 жыл",
  },
  why: {
    kicker: "Ишке ашыруу планы",
    title: "Окутуудан — сабак кестесине",
    lead: "Идеалда студент 1-курстан тартып прототип түзөт жана аны төрт жыл бою продакшенге чейин өнүктүрөт.",
    done: "Эмне жасалды",
    stats: [{ value: "36 саат", label: "окутуу" }, { value: "11", label: "физмат тобу" }],
    shift: { before: "ЖИ агенттик иштеп чыгууну билген эмес", after: "үйрөндү" },
    next: "Алдыда эмне бар",
    items: [
      { title: "1-семестр", text: "4-курстун студенттери 36 сааттык окутуудан өттү — физика жана математика факультетинин 11 тобу. Дипломдук иштерине прототиптери бар.", impact: "Курска чейин студенттердин 95%ы ЖИ агенттик иштеп чыгууну билген эмес. Азыр 100%ы үйрөндү." },
      { title: "2-семестрден баштап", text: "Курсту сабак кестесине жана Платонуска киргизебиз. Прототиптерди практика учурунда апробациядан өткөрүшөт." },
      { title: "Кезекте", text: "Окутуучулар, бакалавриаттын 1-курсу, докторанттар, магистранттар жана университет кызматкерлери." },
    ],
  },
  stage1: {
    kicker: "I баскыч",
    title: "AI агенттик иштеп чыгуу: кесиптик көйгөйдөн инновациялык прототипке чейин",
    lead: "Каалаган адистиктин студенттери үчүн: кесиптеги көйгөйдөн иштеген прототипке чейин.",
    facts: ["5 модуль", "36 саат", "каалаган адистик"],
    points: [
      "Кесибиңиздеги актуалдуу көйгөйдү табуу",
      "ЖИ-агентке тапшырма берип, анын кодун текшерүү",
      "Чыныгы адамдар менен апробация өткөрүү",
      "Жаңылыгы далилденген прототипти коргоо",
    ],
  },
  topics1: {
    "kicker": "Негизги темалар · I баскыч",
    "title": "Көйгөйдөн текшерилген прототипке",
    "groups": [
      {
        "title": "Көйгөй жана идея",
        "items": [
          "Колдонуучунун муктаждыктары",
          "Аналогдор жана жаңылык",
          "Техникалык тапшырма"
        ]
      },
      {
        "title": "ЖИ жана иштеп чыгуу",
        "items": [
          "LLM жана промпттор",
          "ЖИ-агент менен иштөө",
          "Кодду текшерүү жана прототип"
        ]
      },
      {
        "title": "Текшерүү жана коргоо",
        "items": [
          "Апробация жана пикирлер",
          "Баа, пайда жана тобокелдиктер",
          "Далилдер жана долбоорду коргоо"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негизги темалар · II баскыч",
    "title": "Proto AI Engineering программасынын модулдары",
    "groups": [
      {
        "title": "Негиз",
        "items": [
          "Python жана инженердик практика",
          "ЖИ үчүн математика",
          "SQL жана маалыматты даярдоо"
        ]
      },
      {
        "title": "Моделдер",
        "items": [
          "Машиналык окутуу",
          "Нейрон тармактар жана LLM",
          "Промпттор, RAG жана куралдар"
        ]
      },
      {
        "title": "Ишенимдүүлүк",
        "items": [
          "Моделдин сапатын баалоо",
          "API, тесттер жана коопсуздук",
          "Мониторинг жана продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория жана позициялоо", "Илгерилетүү каналдары", "Аналитика жана продукттун өсүшү"] },
      { title: "Илим", items: ["Гипотезалар жана эксперименттер", "Илимий макала жана жарыялоо", "Гранттар жана изилдөө долбоору"] },
      { title: "Стартап", items: ["Бизнес-модель жана рынок", "Акселераторлор, инвестициялар", "Питч жана стартапты баштоо"] }
    ]
  },
  skills: {
    kicker: "I баскыч · негизги темалар",
    title: "Кастдевден өз продуктуңузга чейин",
    groups: [
      { title: "Көйгөй жана CustDev", items: ["Кастдев-маек · The Mom Test", "JTBD жана 5 «эмне үчүн»", "Муктаждыктар жана гипотезалар"] },
      { title: "Идея жана долбоорлоо", items: ["Аналогдор, жаңылык жана укуктар", "Baseline жана ийгилик метрикалары", "Техникалык тапшырма жана MVP"] },
      { title: "ЖИ жана агенттик иштеп чыгуу", items: ["LLM, промпттор жана контекст", "ЖИ-агенттер жана тапшырма бөлүшүү", "Codex, Git жана архитектура"] },
      { title: "Прототип жана ишенимдүүлүк", items: ["Кодду текшерүү жана тесттер", "Коопсуздук жана жеке маалымат", "Жарыялоо жана документтер"] },
      { title: "Бэкенд жана деплой", items: ["Сервер, API, маалымат базасы", "Казакстан серверлерине деплой", "Коопсуздук, уруксаттар, көчүрмөлөр"] },
      { title: "Pitch Day жана коргоо", items: ["Питч-дек жана жандуу көрсөтүү", "Коргоо, комиссиянын суроолору", "Командалык иш жана ролдор"] },
    ],
    items: [
      "ЖИ-агенттер менен команда катары иштөө",
      "Көйгөйдү техникалык тапшырмага айлантуу",
      "Натыйжага ишенбей, аны текшерүү",
      "Прототипти чогултуп, көрсөтүү",
      "Чечимдин баасын жана пайдасын эсептөө",
      "Идеяны комиссиянын алдында коргоо",
    ],
  },
  selection: {
    kicker: "Тандоо",
    title: "Андан ары эң шыктуулары өтөт",
    lead: "Экинчи баскычка студенттер тандоо аркылуу өтөт: биринчи баскычтын жыйынтыктары жана өз прототиби боюнча.",
    steps: ["Прототип жана апробация", "Долбоорду коргоо", "Комиссиянын чечими"],
  },
  stage2: {
    kicker: "II баскыч",
    title: "Proto AI Engineering: прототиптен продакшенге чейин",
    lead: "Ар жыл — үч катар: инженерия модулдары, бир багыт (маркетинг, илим же стартап) жана университет дисциплиналары. Эки семестрде 30 жума: баары сиздин прототибиңизге кошулат — теория гана эмес, билимди өз продуктусунда иш жүзүндө колдонуу.",
    years: [
      { year: "1-жыл", text: "Python, инженердик практика, ЖИ үчүн математика жана маалыматтар", focus: "Маркетинг: аудитория жана позициялоо", disciplines: { title: "Университет дисциплиналары", items: ["Алгебра", "Физика", "Ыктымалдуулук теориясы", "Маркетинг"] } },
      { year: "2-жыл", text: "Машиналык окутуу, нейрон тармактар жана LLM, LLM колдонмолору", focus: "Илим: эксперименттер, макалалар, гранттар", disciplines: { title: "Университет дисциплиналары", items: ["Англис тили", "Философия", "Психология", "Педагогика"] } },
      { year: "3-жыл", text: "Сапатты баалоо, продакшен жана продуктту ишке киргизүү", focus: "Стартап: акселераторлор, инвестиция, питч", disciplines: { title: "Университет дисциплиналары", items: ["ЖИ укугу жана этикасы", "Продукт экономикасы жана каржысы", "Менеджмент", "Ишкердик"] } },
    ],
  },
  path: {
    kicker: "Бүт жол",
    title: "Бир продукт башынан аягына чейин",
    steps: [
      { label: "I баскыч", text: "ЖИ-агент менен прототип" },
      { label: "Тандоо", text: "Мыкты долбоорлор" },
      { label: "II баскыч", text: "3 жыл инженерия" },
      { label: "Продакшен", text: "Даяр продукт", note: "Илим · стартап · Astana Hub" },
    ],
  },
  certificate: {
    kicker: "I баскыч · сертификат",
    label: "Сертификат",
    title: "курсту бүтүргөнү тууралуу",
    course: "ЖИ менен иштеп чыгуу: кесиптик көйгөйдөн инновациялык прототипке чейин",
    awarded: "Pitch Dayде прототипти коргогондон кийин берилет",
    topicsTitle: "Өздөштүрүлгөн темалар",
    note: "Proto AI · I баскыч · 5 модуль",
  },
  end: {
    kicker: "Кезек сизде",
    title: "Биринчи баскычтан баштаңыз",
    lead: "Кесибиңиздеги көйгөйдү таап, биринчи прототипти ушул курста эле чогултуңуз.",
    primary: "Окууну баштоо",
    secondary: "Программаны көрүү",
  },
};

export const twoCoursesDeck: Record<Locale, TwoCoursesDeck> = { ru, kk, en, uz, ky };
