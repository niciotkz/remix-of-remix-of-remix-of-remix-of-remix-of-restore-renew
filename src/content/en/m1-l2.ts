import type { Lesson } from "../types";

// English version of lesson 2 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson2: Lesson = {
  id: "m1-l2",
  num: 2,
  title: "Problem statement and analysis of analogues",
  hours: 2,
  goal: "State the problem without a solution and find a “white spot” among the analogues.",
  outcome:
    "A problem card, a Problem Statement, an HMW, a matrix of 5–10 analogues, a search log and 1–2 white spots.",
  theory: [
    {
      h: "Why this lesson: how not to solve the wrong problem",
      figure: {
        kind: "contrast",
        title: "Traps and what protects against them",
        bad: "How a project goes astray",
        good: "What we do in this lesson",
        rows: [
          ["“Teachers find it inconvenient”", "A card with numbers"],
          ["The statement already says “agent”", "A Problem Statement with no solution"],
          ["“There are no analogues”", "4 types of analogues and a search log"],
          ["We lose to other ways", "An analogue matrix"],
          ["Nobody cares about the difference", "The three conditions of a white spot"],
        ],
      },
      p: [
        "After the interviews you have quotes and numbers, but not yet a clear statement or an understanding of what you are competing with. Skip this stage and the project easily takes a false path: the team solves the wrong task or is sure there are no competitors.",
      ],
      table: {
        head: ["What goes wrong", "What it looks like", "What protects you in this lesson"],
        rows: [
          [
            "The problem is described vaguely",
            "“Teachers find it inconvenient”: unclear what to improve and how to check it",
            "A card with numbers and a Problem Statement",
          ],
          [
            "The solution is chosen in advance",
            "The statement already contains “agent” or “app”",
            "A Problem Statement with no solution, and an HMW",
          ],
          [
            "There seem to be no competitors",
            "“No analogues”, although people already cope somehow",
            "4 types of analogues and a search log",
          ],
          [
            "The product loses to other ways",
            "In the CB Insights review (101 start-ups) 19% named stronger competitors as the reason",
            "An analogue matrix",
          ],
          [
            "Nobody needs the novelty",
            "The product is different, but people don’t care about the difference",
            "The three conditions of a white spot",
          ],
        ],
      },
      rule: "The main competitor is often not another start-up but how the person copes today: by hand, in Excel or not at all.",
      example:
        "Juicero sold a 400-dollar Wi-Fi juicer with packs of fruit and vegetables and raised about 120 million dollars. In April 2017 Bloomberg journalists showed that the packs could be squeezed by hand. Four months later the company announced its closure. The main analogue turned out to be the buyer’s own hands.",
    },
    {
      h: "What a problem statement and analysis of analogues are",
      figure: {
        kind: "formula",
        title: "How one grows out of another",
        parts: [
          { label: "Card", value: "Interview findings" },
          { label: "Problem Statement", value: "The problem in one sentence" },
          { label: "HMW", value: "A “How might we…” question" },
          { label: "Analogues", value: "All the ways used now" },
          { label: "Matrix", value: "Comparison by criteria" },
          { label: "White spot", value: "The basis of novelty" },
        ],
      },
      p: [
        "A problem statement is an exact description of who loses what and when. Analysis of analogues is a comparison of all the ways people solve this problem now. Together they answer two questions: what exactly hurts, and how your solution could be better.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why it’s needed"],
        rows: [
          [
            "Problem card",
            "All the interview findings on one page",
            "Shows what is proven and what is still a guess",
          ],
          [
            "Problem Statement",
            "The problem in one sentence, with no solution",
            "Stops you from choosing the solution in advance",
          ],
          [
            "HMW",
            "A “How might we…” question with several possible answers",
            "Opens options instead of the first idea",
          ],
          [
            "Analogue",
            "Any way of coping with the problem now, even a manual one",
            "Shows what you will be compared with",
          ],
          [
            "Analogue matrix",
            "A table: analogues in rows, criteria that matter to people in columns",
            "Compares options on facts, not on advertising",
          ],
          [
            "White spot",
            "Something important that analogues don’t do or do badly",
            "The basis of your project’s novelty",
          ],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route: 70 minutes",
        items: [
          { title: "Findings on one page", result: "Problem card", tag: "15 min" },
          { title: "One sentence and a question", result: "Problem Statement, HMW", tag: "10 min" },
          { title: "Searching for ways", result: "Search log", tag: "20 min" },
          { title: "Comparison", result: "Analogue matrix", tag: "15 min" },
          { title: "What is missing", result: "1–2 white spots", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you turn raw interview findings into a clear statement and a map of what you are competing with. The whole route has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          ["1", "Gather the interview findings on one page", "15 minutes", "A problem card"],
          [
            "2",
            "Write the problem in one sentence and turn it into a question",
            "10 minutes",
            "A Problem Statement and an HMW",
          ],
          ["3", "Look for all the ways the problem is solved now", "20 minutes", "A search log"],
          ["4", "Compare these ways on important criteria", "15 minutes", "An analogue matrix"],
          ["5", "Find what people are missing", "10 minutes", "1–2 white spots with quotes"],
        ],
      },
      rule: "Start from the notes of the 3 interviews from lesson 1. At home, show the statement to a respondent and compare 2 analogues on one example.",
    },
    {
      h: "Step 1. Gather the findings into a problem card",
      figure: {
        kind: "equation",
        title: "The cost of the problem for one teacher",
        caption:
          "Frequency × time per case × number of people; in money — hours × cost of an hour.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "40 min", label: "per set" },
          { value: "12", label: "sets a week" },
          { value: "8 h", label: "a week" },
          { value: "5 000 ₸", label: "cost of an hour" },
          { value: "40 000 ₸", label: "lost a week" },
        ],
      },
      p: [
        "Why: after the interviews you have a scatter of quotes and numbers. The card shows what is already proven and what is still a guess, and all the next steps rest on it.",
        "The card gathers the interview findings on one page. Every number in it must have a source: an interview, a measurement or a document. If a number is your estimate, say so.",
      ],
      table: {
        head: ["Field", "Running case"],
        rows: [
          ["Who suffers", "A maths teacher of grades 7–9 who marks students’ written solutions"],
          [
            "Situation",
            "When students hand in written solutions, the teacher has to find the step where the reasoning broke, understand the cause and pick the next task",
          ],
          [
            "How it is done now",
            "Reads the solution next to a model solution and a table of typical mistakes, shows hard cases to an experienced methodologist",
          ],
          [
            "Losses",
            "40 minutes × 12 sets = 8 hours a week (by their account, 3 interviews). In about 1 set of 10, a second check finds a missed cause of a mistake (by their account, interviews 1 and 3)",
          ],
          [
            "Root cause",
            "The map of typical mistakes is written down nowhere; the auto-check sees the answer, not the reasoning",
          ],
          [
            "Evidence",
            "3 interviews, 2 examples of the process. “The auto-check puts a cross, and I still read the solution with my own eyes” (interview 2)",
          ],
          [
            "Success: before → after",
            "40 minutes per set → noticeably less, with no more misses than now. Exact numbers will come in the hypothesis (lesson 3)",
          ],
        ],
      },
      rule: "Count losses like this: frequency × time per case × number of people. In money — hours × cost of an hour. In the case: 8 hours × 5 000 ₸ = 40 000 ₸ a week per teacher.",
    },
    {
      h: "Step 2. Write the problem in one sentence (Problem Statement)",
      figure: {
        kind: "formula",
        title: "The Problem Statement in parts",
        parts: [
          { label: "Who", value: "A maths teacher" },
          { label: "When", value: "Marking written solutions" },
          {
            label: "What gets in the way",
            value: "Searches by hand for where the reasoning broke",
          },
          { label: "Consequence", value: "40 minutes per 10 works and 1 miss in 10" },
        ],
      },
      p: [
        "Why: one sentence forces you to choose what matters. If the problem doesn’t fit into one sentence, you don’t yet understand what exactly you are solving.",
        "The problem in one sentence: who → when → what gets in the way → consequence. It must contain no solution: as soon as one appears, you stop comparing options and choose yours in advance. Check the statement:",
      ],
      list: [
        "No solution words: AI, agent, bot, app, platform, automate.",
        "There is a number that can be checked.",
        "A respondent reading it will say: “Yes, that’s about me.”",
      ],
      table: {
        head: ["Bad", "What’s wrong"],
        rows: [
          ["“An AI agent is needed to check work”", "It is a solution; there is no loss"],
          [
            "“Teachers have no convenient system”",
            "A solution in disguise: the absence of a system is not yet a loss",
          ],
          [
            "“Teachers spend a lot of time checking”",
            "No situation and no numbers; cannot be checked",
          ],
        ],
      },
      example:
        "When marking written solutions, a maths teacher searches by hand for where each student’s reasoning broke, spends about 40 minutes per set of 10 works and in about 1 case out of 10 misses the cause of a mistake.",
    },
    {
      h: "Step 2. Turn the problem into a question (HMW)",
      figure: {
        kind: "outcomes",
        title: "Which HMW question fits",
        items: [
          {
            title: "Too narrow",
            text: "“How do we add a check button to Word?” — the solution is already chosen",
            tone: "stop",
          },
          {
            title: "Too broad",
            text: "“How do we improve teachers’ work?” — the result can’t be checked",
            tone: "stop",
          },
          {
            title: "Fits",
            text: "“How might we cut marking time without missing more causes of mistakes?”",
            tone: "go",
          },
        ],
      },
      p: [
        "Why: a problem describes what is bad, and a question opens ways to make it better. The How Might We technique was first used by Min Basadur at Procter & Gamble in the 1970s and later spread by the design firm IDEO.",
        "“How might we…” turns the problem into a question with several answers. It protects you from the first idea that comes to mind. Write 3–5 options and choose one.",
      ],
      table: {
        head: ["Wording", "Assessment"],
        rows: [
          ["How do we add a check button to Word?", "Too narrow: the solution is already chosen"],
          ["How do we improve teachers’ work?", "Too broad: the result can’t be checked"],
          [
            "How might we cut marking time without increasing the number of missed causes of mistakes?",
            "Fits: there is a goal and a constraint, and several answers",
          ],
        ],
      },
    },
    {
      h: "Step 3. Understand what counts as an analogue",
      figure: {
        kind: "cards",
        title: "4 types of analogues",
        items: [
          {
            title: "Direct",
            text: "A product made for exactly this task",
            note: "A foreign AI tutor",
          },
          { title: "Indirect", text: "A general tool adapted to it", note: "Auto-check, AI chat" },
          {
            title: "Manual",
            text: "Your own process or someone else’s work",
            note: "Excel, a methodologist colleague",
          },
          {
            title: "Doing nothing",
            text: "Change nothing and accept the losses",
            note: "Look at the answer only",
          },
        ],
      },
      p: [
        "Why: an analogue is any way of solving the problem now, not only a similar product. If you compare yourself only with services, you will miss the main rival: habit.",
        "The user compares you not with the market but with what they do today. Often the main competitor is the familiar Excel or the decision to change nothing. That is why the matrix must include at least 3 of the 4 types of analogues.",
      ],
      table: {
        head: ["Type", "What it is", "In the running case"],
        rows: [
          ["Direct", "A product made for exactly this task", "A foreign AI maths tutor"],
          [
            "Indirect",
            "A general tool adapted to it",
            "Answer-key auto-check of tests, a general AI chat",
          ],
          [
            "Manual",
            "Your own process or someone else’s work",
            "A table of typical mistakes in Excel, a methodologist colleague",
          ],
          [
            "Doing nothing",
            "Change nothing and accept the losses",
            "Look at the answer only, don’t read the working",
          ],
        ],
      },
    },
    {
      h: "Step 3. Find analogues in different sources",
      figure: {
        kind: "cards",
        title: "Five types of sources of analogues",
        items: [
          { title: "Products", text: "Search engines, Product Hunt, G2", note: "What is sold" },
          { title: "Code and models", text: "GitHub, Hugging Face", note: "What can be built" },
          {
            title: "Patents",
            text: "PATENTSCOPE, Espacenet, NIIP",
            note: "What is already protected",
          },
          { title: "Papers", text: "Google Scholar", note: "What has been tested" },
          {
            title: "People",
            text: "Respondents and professional chats",
            note: "What is actually used",
          },
        ],
      },
      p: [
        "Why: a single search engine shows first what is well promoted. Patents, papers and conversations with people find what isn’t on the first page.",
        "Write at least 5 queries in Russian, Kazakh and English: by the task (“analysing mistakes in a student’s solution”), by the role (“maths teacher tools”), by the category (“AI math tutor error diagnosis”). Then check different types of sources.",
      ],
      table: {
        head: ["What we look for", "Where"],
        rows: [
          ["Products", "Search engines, Product Hunt, G2, Capterra"],
          ["Code and models", "GitHub, Hugging Face"],
          [
            "Patents",
            "WIPO PATENTSCOPE, Espacenet, Google Patents, the NIIP state registers (Kazakhstan)",
          ],
          ["Papers", "Google Scholar"],
          [
            "What people actually use",
            "Respondents and professional chats: “What did you use and why did you give it up?”",
          ],
        ],
      },
      rule: "Stop when you have checked at least 3 types of sources and 3 queries in a row have brought no new options.",
    },
    {
      h: "Step 3. Keep a search log",
      figure: {
        kind: "funnel",
        title: "The running case’s search log",
        caption:
          "4 sources in the log; 6 analogues made it into the matrix after checking their websites and documentation.",
        items: [
          { value: 36, label: "found by 4 queries" },
          { value: 9, label: "fit the task" },
          { value: 6, label: "made it into the matrix" },
        ],
      },
      p: [
        "Why: without a record nobody, including you, can check that you really searched.",
        "“There are no analogues” almost always means “we searched badly”, so without a log such a conclusion is not accepted. The log shows where and how you searched so that someone else can repeat the search. Keep it as you go: you won’t be able to reconstruct it later.",
      ],
      table: {
        head: ["Date", "Source", "Query", "Found", "Relevant", "Conclusion"],
        rows: [
          [
            "12.11",
            "Google",
            "разбор ошибок в решении ученика",
            "10",
            "2",
            "Drill apps and answer auto-checks, no analysis of reasoning",
          ],
          [
            "12.11",
            "G2",
            "math error diagnosis software",
            "15",
            "3",
            "Direct analogues, English interface",
          ],
          [
            "12.11",
            "Google Patents",
            "student reasoning error detection",
            "8",
            "1",
            "A close method; Russian and Kazakh not stated",
          ],
          [
            "12.11",
            "Interviews 1–3",
            "“What did you use?”",
            "3",
            "3",
            "A table of mistakes in Excel, a methodologist colleague, a general AI chat",
          ],
        ],
      },
      rule: "Don’t put an analogue into the matrix until you have opened its website or documentation: AI can make up both a product and a feature.",
    },
    {
      h: "Step 4. Compare the analogues in a matrix",
      figure: {
        kind: "matrix",
        title: "The running case’s analogue matrix",
        legend:
          "+ good · ± partly · − poor · ? could not check. There is no fast way that sees the cause of a mistake and keeps privacy.",
        head: ["Analogue", "Speed", "Cause of mistake", "Rus. & Kaz.", "Mistake map", "Privacy"],
        rows: [
          { name: "Excel and reading", cells: ["−", "+", "+", "±", "+"] },
          { name: "Methodologist colleague", cells: ["−", "+", "+", "+", "+"] },
          { name: "Answer-key auto-check", cells: ["+", "−", "+", "−", "+"] },
          { name: "Foreign AI tutor", cells: ["+", "+", "?", "±", "±"] },
          { name: "General AI chat", cells: ["±", "±", "+", "−", "−"] },
          { name: "Answer only", cells: ["+", "−", "+", "−", "+"] },
        ],
      },
      p: [
        "Why: a list of names explains nothing. A table puts all the ways on equal terms and shows who is strong at what.",
      ],
      list: [
        "5–10 rows are analogues, 4–7 columns are criteria.",
        "Take the criteria from the interviews: what people called important. Don’t pick them to fit your idea.",
        "Scores: “+” good, “±” partly, “−” poor, “?” could not check. Every score has a source: checked ourselves, documentation, a review.",
        "Run the 2 strongest analogues on the same synthetic example: that way you compare them in practice, not by their advertising.",
      ],
      table: {
        head: ["Analogue", "Speed", "Cause of mistake", "Rus. & Kaz.", "Mistake map", "Privacy"],
        rows: [
          ["A table of mistakes in Excel and reading", "−", "+", "+", "±", "+"],
          ["Methodologist colleague", "−", "+", "+", "+", "+"],
          ["Answer-key auto-check", "+", "−", "+", "−", "+"],
          ["Foreign AI tutor", "+", "+", "?", "±", "±"],
          ["General AI chat", "±", "±", "+", "−", "−"],
          ["Look at the answer only", "+", "−", "+", "−", "+"],
        ],
      },
    },
    {
      h: "Step 5. Find the “white spot”: three conditions",
      figure: {
        kind: "venn",
        title: "The white spot is where three conditions meet",
        center: "White spot",
        items: [
          { title: "Weak for everyone", text: "No analogue covers it" },
          {
            title: "Matters to people",
            text: "At least 2 respondents said so themselves, with quotes",
          },
          { title: "Within your reach", text: "Can be built and tested during the course" },
        ],
      },
      p: [
        "Why: a white spot suggests how your project could be more useful than what already exists. The novelty statement is built on it next.",
        "A white spot is something analogues don’t do or do badly. It can be one criterion or a combination. Not every gap is an opportunity, so check three conditions:",
      ],
      list: [
        "Weak for everyone: no analogue covers it.",
        "Matters to people: at least 2 respondents said so themselves, and there are quotes.",
        "Within your reach: it can be built and tested during the course.",
      ],
      rule: "Ask the awkward question: why is this spot still empty? Maybe the market is small, the task is harder than it looks, or nobody needs it. Write the answer down as a risk and test it in the pilot.",
      example:
        "In the matrix above, the fast ways either don’t see the cause of a mistake or ignore the mistake map and send the work to an outside service, and the ones that take all this into account are slow. Quotes: “You can’t paste work into a chat, it has the child’s name and class” (interview 2); “There is one textbook, but every class makes its own mistakes” (interview 3).",
    },
  ],
  terms: [
    ["Problem Statement", "Who → when → what gets in the way → consequence, with no solution"],
    [
      "Problem card",
      "Who suffers, the situation, how it’s done now, losses in numbers, cause, evidence, success",
    ],
    ["HMW", "How Might We — a “How might we…” question that allows several solutions"],
    ["Analogue", "Any way of solving the problem now, including manual work and doing nothing"],
    ["Analogue matrix", "5–10 analogues × 4–7 criteria from interviews; every score has a source"],
    [
      "“White spot”",
      "What analogues don’t do or do badly and what matters to people; the basis of novelty",
    ],
    ["Search log", "Where you searched, with what queries, when, and what you found"],
  ],
  templates: [
    {
      name: "Problem card",
      body: "Who suffers: [role]\nSituation: when [condition], they have to [task]\nHow it’s done now: [steps, tools]\nLosses: [numbers and the source of each]\nRoot cause: [from the 5 Whys]\nEvidence: [N interviews, quotes]\nSuccess: before [value] → after [value]",
    },
    {
      name: "Problem Statement",
      body: "[Who], when [situation], [how they do it now], loses [number: time, money, quality] and as a result [consequence].",
    },
    { name: "Search log", body: "Date | Source | Query | Found | Relevant | Conclusion" },
    {
      name: "Analogue matrix",
      body: "Analogue | Type | Criterion 1 | Criterion 2 | Criterion 3 | Criterion 4 | Criterion 5 | Source of scores\nScores: + good, ± partly, − poor, ? could not check",
    },
    {
      name: "Prompt: finding analogues",
      body: "Problem: [Problem Statement].\nSuggest 15 search queries in Russian, Kazakh and English: by the task, by the role and by the product category. Then suggest which direct, indirect and manual ways of solving it are worth checking. Don’t name a product unless you are sure it exists. I will check every option myself.",
    },
  ],
  practice: {
    title: "Card, matrix, log",
    minutes: 70,
    steps: [
      "Step 1. Fill in the problem card with numbers and quotes from the interviews. Put the source next to every number. (15 min)",
      "Step 2. Write a Problem Statement and check it against the 3 points. Write 3 HMW options and choose one. (10 min)",
      "Step 3. Write 5 queries, search at least 3 types of sources and keep the log as you go. (20 min)",
      "Step 4. Build the matrix: at least 5 analogues of 3 types and 5 criteria from the interviews. Give the source of the scores. (15 min)",
      "Step 5. Pick out 1–2 white spots, check the 3 conditions, back them with quotes and answer why this spot is empty. (10 min)",
    ],
    deliverable:
      "A problem card, a Problem Statement, an HMW, an analogue matrix and a search log.",
  },
  homework: [
    "Step 4. Run the 2 strongest analogues on one synthetic example and refine the scores in the matrix.",
    "Step 2. Show the Problem Statement to one of the respondents. If they don’t recognise their situation, fix the wording.",
  ],
  checklist: [
    "Every number on the card has a source; estimates are marked.",
    "The Problem Statement has no solution and has a number that can be checked.",
    "The HMW allows more than one solution.",
    "The matrix has at least 5 analogues of 3 types, including a manual way or doing nothing.",
    "The criteria come from the interviews; every score has a source.",
    "The log gives the date, source, query and conclusion; at least 3 types of sources were checked.",
    "The white spot meets the 3 conditions and is backed by at least 2 quotes.",
  ],
  mistakes: [
    "Writing “there are no analogues”. Usually it means you searched only services or used one query.",
    "Comparing only with AI services. Add manual work and doing nothing.",
    "Choosing criteria to fit your idea. Take them from the interviews.",
    "Stating losses without numbers and sources.",
    "Trusting a list of analogues from AI without checking: it can make up both a product and a feature.",
  ],
  quiz: [
    {
      q: "Which of these is a correct Problem Statement?",
      options: [
        "Recruiters need an AI agent that screens CVs by itself and saves hours of work",
        "A recruiter spends 2 hours a day on the first screening of CVs and misses strong candidates",
        "Recruiters have no convenient selection system, so the quality of hiring suffers",
      ],
      correct: 1,
      why: "It has who, the situation, the loss and the consequence, and no solution. “No system” is a solution in disguise.",
    },
    {
      q: "Which HMW wording fits best?",
      options: [
        "How might we build an AI agent into the recruiting system?",
        "How might we make recruiters’ work better and more efficient?",
        "How might we cut the time of the first screening without losing strong candidates?",
      ],
      correct: 2,
      why: "It has a goal and a constraint, and there can be several answers. The agent option has already chosen the solution, and “better and more efficient” can’t be checked.",
    },
    {
      q: "The respondents use no services and do everything by hand. What goes into the matrix?",
      options: [
        "Manual work and the other ways you found",
        "Nothing: no services means no analogues",
        "Only foreign services they don’t use",
      ],
      correct: 0,
      why: "Manual work is an analogue too, and it is what the user will compare you with first.",
    },
    {
      q: "You checked one Google query and found nothing. Can you write “there are no analogues”?",
      options: [
        "Yes, if you give the date of the search",
        "No: you need different queries, types of sources and a log",
        "Yes, if none of the respondents named an analogue",
      ],
      correct: 1,
      why: "One query proves nothing. The conclusion is accepted only if the search can be repeated from the log.",
    },
    {
      q: "All analogues are weak on one criterion, but no respondent mentioned it. Is it a white spot?",
      options: [
        "Not yet: its importance to people is not confirmed",
        "Yes: all the analogues are weak on this criterion",
        "Yes, if this criterion is easy to build",
      ],
      correct: 0,
      why: "A gap becomes an opportunity only if it matters to people. Go back to the respondents and ask about cases where it got in the way.",
    },
    {
      q: "An AI chat produced 10 analogues with descriptions of their features. What next?",
      options: [
        "Move the list into the matrix: it’s faster",
        "Keep only the ones that sound convincing",
        "Open each one’s website, check the features and record it in the log",
      ],
      correct: 2,
      why: "A model can make up both a product and a feature. Only what you have checked goes into the matrix.",
    },
  ],
};
