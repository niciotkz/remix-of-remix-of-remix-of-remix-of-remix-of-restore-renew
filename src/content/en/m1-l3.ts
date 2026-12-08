import type { Lesson } from "../types";

// English version of lesson 3 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson3: Lesson = {
  id: "m1-l3",
  num: 3,
  title: "Novelty, rights and hypothesis",
  hours: 2,
  goal: "State a testable novelty and a hypothesis with a baseline and a failure criterion.",
  outcome:
    "A novelty statement, a hypothesis, a metrics table — a finished Problem Passport (10 points).",
  theory: [
    {
      h: "Why this lesson: how to tell evidence from fine words",
      figure: {
        kind: "bars",
        title: "100 psychology studies were repeated",
        caption:
          "Open Science Collaboration, Science, 2015. Share of studies with a statistically significant result.",
        groups: [
          {
            label: "Significant result",
            bars: [
              { label: "In the original studies", value: 97 },
              { label: "In the replications", value: 36, accent: true },
            ],
          },
        ],
      },
      p: [
        "You already have a problem and a map of analogues. Now you need to answer three questions: how you really differ, who owns the result, and how you will know the solution worked. Without numbers written down in advance, almost any result can be called a success.",
        "This is not only a start-up problem. The Open Science Collaboration project (Science, 2015) repeated 100 psychology studies: the original studies had a statistically significant result in 97% of cases, and the replications in only 36%. The reasons vary, but the lesson is the same: one impressive result is not yet evidence.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          ["“We are unique”", "The difference can’t be shown or tested", "Three novelty checks"],
          [
            "Rights are remembered at the end",
            "Before the defence or a contract it turns out the code or data can’t be used",
            "3 lines on rights",
          ],
          [
            "No starting point",
            "“It got faster”, but nobody knows how it was before",
            "A baseline measurement",
          ],
          [
            "One thing improved at the cost of another",
            "The number grows while quality falls",
            "Primary and guardrail metrics",
          ],
          [
            "The conclusion was fitted to the result",
            "The hypothesis is reworded after the experiment",
            "A failure criterion written down in advance",
          ],
        ],
      },
      rule: "A number written down before the experiment is more honest than a number explained after it.",
      example:
        "Wells Fargo: staff were given tough sales targets and began secretly opening accounts without customers’ consent. In 2016 US regulators fined the bank 185 million dollars. More than 2 million accounts and cards may have been opened without permission; about 5,300 employees were fired. The sales figure grew while customers suffered: this is what happens when only one number matters.",
    },
    {
      h: "What novelty, rights, baseline and hypothesis are",
      figure: {
        kind: "formula",
        title: "What evidence is made of",
        parts: [
          { label: "Novelty", value: "How you differ" },
          { label: "Rights", value: "What you may use" },
          { label: "Baseline", value: "How things are now" },
          { label: "Hypothesis", value: "What will change and why" },
          { label: "Failure criterion", value: "When we admit a mistake" },
          { label: "Problem Passport", value: "All in one document" },
        ],
      },
      p: [
        "This lesson brings in several new concepts. All of them answer one question: how to prove that your solution is different and really helps.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why it’s needed"],
        rows: [
          [
            "Course novelty",
            "A justified difference from the analogues found",
            "Shows why people should change their usual way",
          ],
          [
            "Rights to the result",
            "Who owns the code and data, and what may be used",
            "Removes risks before publication and contracts",
          ],
          ["Metric", "An indicator that can be measured", "Turns “better” into a number"],
          ["Baseline", "The value of the metric before your solution", "Gives a starting point"],
          [
            "Hypothesis",
            "A testable claim: what will change and why",
            "Turns hope into an experiment",
          ],
          [
            "Failure criterion",
            "The threshold at which you admit you were wrong",
            "Stops you from fitting the conclusion",
          ],
          [
            "Problem Passport",
            "The module’s final document, 1–2 pages",
            "Gathers the evidence; 10 points",
          ],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "How you differ", result: "Novelty statement", tag: "20 min" },
          { title: "Who owns the result", result: "3 lines on rights", tag: "5 min" },
          { title: "How the work goes now", result: "Baseline measurement", tag: "15 min" },
          {
            title: "Numbers and the failure condition",
            result: "Hypothesis and metrics",
            tag: "10 min",
          },
          { title: "Everything in one document", result: "Passport draft", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you turn the white spot into a testable promise and put together the module’s final document. The whole route has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          ["1", "Find and write down how you differ", "20 minutes", "A novelty statement"],
          [
            "2",
            "Find out who owns the result and what may be used",
            "5 minutes",
            "3 lines on rights",
          ],
          [
            "3",
            "Prepare to measure how the work goes now",
            "15 minutes",
            "A prepared baseline measurement",
          ],
          [
            "4",
            "Write a hypothesis with numbers and the condition under which it is wrong",
            "10 minutes",
            "A hypothesis and a metrics table",
          ],
          [
            "5",
            "Put everything into one document",
            "10 minutes",
            "A draft of the Problem Passport",
          ],
        ],
      },
      rule: "At home you will take the measurement, refine the numbers and hand in the Passport: 10 points, week 2.",
    },
    {
      h: "Step 1. Understand what counts as novelty",
      figure: {
        kind: "venn",
        title: "Novelty is where three checks are passed",
        center: "Novelty",
        items: [
          { title: "Difference", text: "The matrix shows which analogues don’t do it" },
          { title: "Significance", text: "At least 2 respondents called it important" },
          { title: "Testability", text: "It can be measured or shown in the M3 pilot" },
        ],
      },
      p: [
        "Why: the words “unique” and “innovative” prove nothing. Novelty explains why a person should change their usual way.",
        "It is not a world discovery but a justified and testable difference from the analogues. It must pass 3 checks:",
      ],
      list: [
        "Difference: your matrix shows which analogues don’t do this.",
        "Significance: at least 2 respondents called it important.",
        "Testability: it can be measured or shown in the M3 pilot.",
      ],
      table: {
        head: ["This is not novelty", "Why"],
        rows: [
          ["“We use a neural network”", "It is a means, and almost everyone uses it"],
          ["“A convenient interface”", "Unclear what exactly is more convenient and by how much"],
          ["“The first in the world”", "Can’t be proven: you only know what you found"],
          [
            "“More accurate than the analogues”",
            "Without numbers and a basis for comparison it is just words",
          ],
        ],
      },
    },
    {
      h: "Step 1. Choose the type of novelty",
      figure: {
        kind: "contrast",
        title: "A type of novelty instead of big words",
        bad: "Sounds strong",
        good: "Type of novelty in the case",
        rows: [
          [
            "“We use a neural network”",
            "New method: a critic agent rechecks the cause of the mistake",
          ],
          ["“The first in the world”", "New constraint: the model gets no names or classes"],
          [
            "“More accurate than the analogues”",
            "New quality: fewer misses, a measurement is needed",
          ],
          ["“All in one”", "New combination: step-by-step analysis + mistake map + anonymisation"],
        ],
      },
      p: [
        "Why: the type shows what exactly the difference is and suggests how to test it. A new combination is tested differently from a new quality.",
        "Usually 1–2 types are enough. Choose those that follow from your white spot, not those that sound stronger.",
      ],
      table: {
        head: ["Type", "What the difference is", "Example"],
        rows: [
          [
            "New field",
            "A known method in an industry where it isn’t used",
            "Step-by-step analysis of reasoning — for physics and chemistry problems",
          ],
          [
            "New combination",
            "A bundle the analogues don’t have",
            "Step-by-step analysis of reasoning + mistake map + anonymisation",
          ],
          [
            "New segment",
            "An unserved group: language, region, size",
            "Solutions in Russian and Kazakh for schools without a methodologist",
          ],
          [
            "New method",
            "A different way of processing",
            "An agent finds the mistake, a critic agent rechecks its cause",
          ],
          [
            "New quality",
            "Noticeably better on a measurable criterion",
            "Fewer misses in the same time; a measurement is needed",
          ],
          [
            "New constraint",
            "Works where the analogues can’t",
            "The model gets no students’ names or classes",
          ],
        ],
      },
    },
    {
      h: "Step 1. Write the novelty statement",
      figure: {
        kind: "formula",
        title: "The novelty statement formula",
        parts: [
          { label: "Who we differ from", value: "Manual marking and AI chats" },
          { label: "Our solution", value: "Finds the cause by the mistake map, with no names" },
          { label: "What it gives", value: "Marking takes less time" },
          { label: "What confirms it", value: "Matrix, log, measurement in M3" },
        ],
      },
      p: [
        "Why: the statement forces you to connect the difference with an effect and evidence. If you can’t connect them, there is no novelty yet.",
        "For now the novelty is only claimed. The evidence has three parts, and the last one appears only in M3.",
      ],
      list: [
        "The search log shows you searched honestly.",
        "The matrix shows the difference from the analogues found.",
        "The measurement in the pilot shows the difference has an effect.",
      ],
      rule: "Write “among the analogues found”, not “anywhere in the world”.",
      example:
        "“Unlike manual marking and general AI chats, our solution identifies the cause of a mistake using the map of typical mistakes and sends the model only anonymised text with no names or classes, which allows marking time to be cut without disclosing students’ data, as confirmed by a matrix of 6 analogues and a search log, and it will be tested by a measurement in the pilot.”",
    },
    {
      h: "Step 2. Settle the question of rights",
      figure: {
        kind: "contrast",
        title: "Rights: what is risky and what to do",
        bad: "Risk",
        good: "What to do now",
        rows: [
          ["Rules and prompts in a public repository", "Keep know-how in a private one"],
          ["A GPL library in a closed product", "A list of components with their licences"],
          ["Talked about an invention before filing", "First a consultation, then a presentation"],
          ["It’s unclear who did what", "Git history and a log of work with AI"],
        ],
      },
      p: [
        "Why: code, data and the result of working with AI may not belong to you or may come with conditions. Such limits are cheaper to find now than after publication or before a contract.",
        "The question of rights is easier to settle now than at the defence or before the first contract. Below are the norms of Kazakhstan as of November 2026: the laws “On Copyright and Related Rights”, “On Artificial Intelligence” and the Patent Law. This is a guide, not legal advice.",
      ],
      table: {
        head: ["What", "How it works", "What to do"],
        rows: [
          [
            "Idea and method",
            "Copyright doesn’t cover them (copyright law, art. 6)",
            "Protect the implementation, data and experience, not the idea",
          ],
          [
            "Program and database",
            "The right arises when they are created; no registration is needed (ibid., art. 7, 9). They can be entered into the state register voluntarily",
            "Keep the Git history: it shows who created the code and when",
          ],
          [
            "Result of working with AI",
            "Protected only if a person made a creative contribution; creative prompts are protected too (AI law, art. 23). Practice is still forming",
            "Keep a log: what you decided, what the agent generated, what you checked and changed",
          ],
          [
            "Work for hire",
            "If it is part of your job duties or an employer’s assignment, the economic rights are the employer’s unless the contract says otherwise (copyright law, art. 14)",
            "Check the employment contract and agree in writing if needed",
          ],
          [
            "Patent",
            "Programs and algorithms as such are not inventions. After public disclosure there are 6 months to file an invention application (Patent Law, art. 6)",
            "Thinking of a patent — first a consultation, then a presentation",
          ],
          [
            "Know-how",
            "Protected while it stays secret",
            "Don’t put the rules, prompts and data that hold your value in a public repository",
          ],
          [
            "Third-party components",
            "MIT and Apache-2.0 allow almost everything as long as notices are kept; GPL and AGPL may require you to open your code. Data and APIs have their own terms",
            "List libraries, data and services together with their licences and terms",
          ],
        ],
      },
      rule: "3 lines are enough in the Passport: who owns the rights, which third-party components you use and on what terms, which data you take and whether you may use it.",
    },
    {
      h: "Step 3. Measure how things are now (baseline)",
      figure: {
        kind: "equation",
        title: "The baseline in the case",
        caption: "2 teachers × 3 sets; spread 35–51 minutes.",
        ops: ["÷", "≈"],
        items: [
          { value: "257 min", label: "sum of 6 measurements" },
          { value: "6", label: "measurements" },
          { value: "43 min", label: "per set on average" },
        ],
      },
      p: [
        "Why: without a starting point you can’t say whether things got better. A metric is an indicator that can be measured, for example minutes per set of works.",
        "A baseline is the value of the metric before your solution. Without it the effect can’t be proven. Numbers from interviews won’t do: they are an estimate by people’s account and must be checked by measurement.",
      ],
      list: [
        "Prepare 3 identical tasks on synthetic or anonymised data. To measure quality, plant mistakes in advance and make a key.",
        "Ask at least 2 people to do the tasks their usual way. Conditions are the same for everyone; no hints.",
        "Time each task and compare the result with the key.",
        "Record all values, the mean, the spread (min–max) and the number of participants.",
      ],
      rule: "2 people give a guide, not proof. State the sample size. In the M3 pilot there will be 10–20 participants.",
      example:
        "2 teachers × 3 sets = 6 measurements: 38, 42, 47, 35, 44, 51 minutes. Mean 43 minutes, spread 35–51. The works contain 30 planted reasoning mistakes; the cause was missed in 4 cases (13%). The interviews said about 40 minutes: the measurement refined the estimate and showed the spread.",
    },
    {
      h: "Step 4. Write the hypothesis: 5 required parts",
      figure: {
        kind: "formula",
        title: "The 5 parts of a hypothesis",
        parts: [
          { label: "Solution and audience", value: "An agent for maths teachers" },
          { label: "Metric", value: "Time per set of works" },
          { label: "Baseline and target", value: "43 → 26 minutes" },
          { label: "Mechanism", value: "The agent marks mistakes in advance" },
          { label: "Failure criterion", value: "> 34 minutes or > 13% misses" },
        ],
      },
      p: [
        "Why: a hypothesis turns hope into a test. The philosopher Karl Popper held that a scientific claim is one that can be refuted: that is why a hypothesis has a condition under which you admit a mistake.",
        "A hypothesis is a claim that can be refuted. Here we already name the solution: the Problem Statement described the problem, and the hypothesis describes your way of solving it. “The agent will save time” is not a hypothesis: it has no baseline, no target and no condition under which you would admit a mistake.",
      ],
      table: {
        head: ["Part", "Question", "In the running case"],
        rows: [
          [
            "Solution and audience",
            "What and for whom?",
            "A solution-marking agent for maths teachers",
          ],
          ["Metric", "What will change?", "Time to mark one set of works"],
          [
            "Baseline and target",
            "From what value to what value?",
            "From 43 to 26 minutes, with misses no higher than 13%",
          ],
          [
            "Mechanism",
            "Why will it work?",
            "The agent marks the step, the cause of the mistake and the next task in advance; the teacher only checks that",
          ],
          [
            "Failure criterion",
            "What will show you were wrong?",
            "Time over 34 minutes or misses over 13%",
          ],
        ],
      },
      example:
        "“We believe that a solution-marking agent for maths teachers will cut marking a set of works from 43 to 26 minutes with a miss rate no higher than 13%, because it marks the step, the cause of the mistake and the next task in advance and the teacher only has to check that. The hypothesis is wrong if the mean time stays above 34 minutes or misses exceed 13%.”",
    },
    {
      h: "Step 4. Choose metrics: one primary and guardrails",
      figure: {
        kind: "cards",
        title: "One primary metric and guardrails",
        items: [
          { title: "Primary: time", text: "The reason the project exists", note: "43 → ≤ 26 min" },
          { title: "Guardrail: quality", text: "Must not get worse", note: "Misses ≤ 13%" },
          {
            title: "Guardrail: safety",
            text: "Must not get worse",
            note: "0 names and classes in requests",
          },
        ],
      },
      p: [
        "Why: people and systems improve what is measured. Guardrail metrics stop you from buying success at the cost of quality or safety.",
        "One number is easy to improve at the cost of another: time went down, but misses went up. So choose one primary metric, the reason the project exists, and 1–2 guardrails that must not get worse. Add adoption and cost if they matter for your project.",
      ],
      table: {
        head: ["Type", "Metric in the case", "Baseline", "Target", "How to measure"],
        rows: [
          [
            "Efficiency (primary)",
            "Time per set of works",
            "43 min (35–51)",
            "≤ 26 min",
            "A stopwatch on synthetic works",
          ],
          [
            "Quality (guardrail)",
            "Missed causes of mistakes",
            "13% (4 of 30)",
            "≤ 13%",
            "Check against the key of planted mistakes",
          ],
          [
            "Safety (guardrail)",
            "Names and classes in requests to the model",
            "—",
            "0 cases",
            "Spot checks of the request log",
          ],
          [
            "Adoption",
            "Share of participants who used the assistant again without a reminder",
            "—",
            "≥ 60%",
            "Usage log after the pilot",
          ],
          [
            "Cost",
            "Cost of marking a set",
            "≈ 3 600 ₸",
            "≤ 2 300 ₸",
            "Minutes × a rate of 5 000 ₸ an hour + the API bill",
          ],
        ],
      },
    },
    {
      h: "Step 4. Work out the target and the failure criterion",
      figure: {
        kind: "outcomes",
        title: "What the pilot will show",
        caption:
          "Target: 43 − 17 = 26 minutes (the agent removes 60% of the 28 minutes of searching). Threshold 34 minutes: saving less than 20% won’t pay off.",
        items: [
          { title: "Hypothesis confirmed", text: "≤ 26 minutes and misses ≤ 13%", tone: "go" },
          { title: "Partial effect", text: "27–34 minutes: explain the gap", tone: "change" },
          {
            title: "Hypothesis rejected",
            text: "> 34 minutes or misses > 13%: an honest result",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: a target out of thin air tests nothing, and a threshold invented after the experiment will justify any result.",
        "The target is worked out from the mechanism, not taken out of thin air. In the case, finding the step with the mistake and its cause takes 28 of the 43 minutes. If the agent removes about 60% of this part, that is 17 minutes, 26 minutes remain.",
        "The failure criterion is the threshold beyond which the solution isn’t worth adopting. Write it down before the experiment and record the date, for example with a Git commit: after the experiment any result is easy to explain as a success. In the case, a saving of less than 20% won’t pay for rechecking the result, so the threshold is 34 minutes.",
      ],
      table: {
        head: ["Pilot result", "Conclusion"],
        rows: [
          ["≤ 26 minutes and misses ≤ 13%", "Hypothesis confirmed"],
          [
            "27–34 minutes and misses ≤ 13%",
            "Partial effect: the target wasn’t reached, but the hypothesis isn’t rejected. Explain the gap",
          ],
          [
            "> 34 minutes or misses > 13%",
            "Hypothesis rejected. It is an honest result: describe it and the reasons",
          ],
        ],
      },
    },
    {
      h: "Step 5. The Problem Passport: what you hand in",
      figure: {
        kind: "equation",
        title: "Problem Passport: 10 points",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "3", label: "Problem and evidence" },
          { value: "3", label: "Analogues" },
          { value: "2", label: "Novelty and rights" },
          { value: "2", label: "Hypothesis and metrics" },
          { value: "10", label: "points, week 2" },
        ],
      },
      p: [
        "Why: the Passport gathers the evidence into one document. The teacher gives 10 points for it, and you build the agent in M2 and test the hypothesis in M3 on it.",
        "1–2 pages bringing together everything from the three lessons. Interview notes and the search log are attached separately. Due in week 2.",
      ],
      table: {
        head: ["Section", "What’s inside", "Points"],
        rows: [
          [
            "Problem and evidence",
            "Problem Statement, card, at least 3 interviews with quotes, root cause",
            "3",
          ],
          [
            "Analogues",
            "A matrix of at least 5 analogues of 3 types, search log, white spot with quotes",
            "3",
          ],
          ["Novelty and rights", "Novelty statement, 3 checks, 3 lines on rights", "2"],
          [
            "Hypothesis and metrics",
            "Hypothesis, measured baseline, calculated target, failure criterion, metrics table",
            "2",
          ],
        ],
      },
    },
    {
      h: "Step 5. Example: the running case’s Passport",
      figure: {
        kind: "stages",
        title: "Where the Passport goes",
        here: "You are here",
        current: 2,
        items: [
          { title: "Lesson 1", text: "Problem and interviews" },
          { title: "Lesson 2", text: "Analogues and white spot" },
          { title: "Lesson 3", text: "Novelty and hypothesis" },
          { title: "M2", text: "We build the agent" },
          { title: "M3", text: "We test the hypothesis" },
        ],
      },
      p: [
        "This is what the result looks like in short. In your Passport the tables of the card, the matrix and the metrics are given in full.",
      ],
      table: {
        head: ["Section", "Content"],
        rows: [
          [
            "Problem",
            "When marking written solutions, a maths teacher searches by hand for where each student’s reasoning broke, spends about 40 minutes per set of 10 works and in about 1 case out of 10 misses the cause of a mistake",
          ],
          [
            "Evidence",
            "3 interviews. Losses: 8 hours a week per teacher. Causes: the mistake map isn’t written down; the auto-check sees the answer, not the reasoning",
          ],
          [
            "Analogues",
            "6 analogues of 4 types, the search log in the appendix. White spot: fast analysis of the causes of mistakes using the mistake map without sending students’ names outside",
          ],
          [
            "Novelty",
            "A new combination and a new constraint: step-by-step analysis of reasoning + mistake map + anonymisation",
          ],
          [
            "Rights",
            "The rights belong to the author; it is not work for hire. Libraries under MIT and Apache-2.0, a model via API, terms checked. The data is synthetic",
          ],
          [
            "Hypothesis",
            "From 43 to 26 minutes, misses no higher than 13%. Wrong if the time is over 34 minutes or misses exceed 13%",
          ],
          [
            "Metrics",
            "Primary: time. Guardrails: misses; names and classes in requests. Baseline: 6 measurements, 2 participants",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Novelty (course)", "A justified and testable difference from the analogues"],
    [
      "IP objects",
      "Program, database, invention, utility model, know-how; an idea is not protected",
    ],
    [
      "Work for hire",
      "Created as part of job duties or an employer’s assignment; the economic rights are the employer’s unless the contract says otherwise",
    ],
    [
      "Hypothesis",
      "Audience, action, effect, way of measuring and the condition under which it is wrong",
    ],
    ["Baseline", "The value of the metric before adoption, obtained by measurement"],
    ["Primary metric", "The indicator the project exists for"],
    ["Guardrail metric", "An indicator that must not get worse for the sake of the primary one"],
    [
      "Failure criterion",
      "A threshold written down in advance at which the hypothesis is rejected",
    ],
    [
      "Problem Passport",
      "A 1–2 page document: problem, evidence, analogues, novelty, rights, hypothesis, metrics",
    ],
  ],
  templates: [
    {
      name: "Novelty statement",
      body: "Unlike [analogues], our solution [difference], which allows [effect], as confirmed by [comparison, test, pilot]",
    },
    {
      name: "Hypothesis",
      body: "We believe that [agent] for [users] will change [metric] from [baseline] to [target], because [mechanism]. The hypothesis is wrong if [failure criterion]",
    },
    {
      name: "Metrics table",
      body: "Type | Metric | Baseline (n, mean, spread) | Target | Failure criterion | How and when to measure",
    },
    {
      name: "Problem Passport",
      body: "1. Problem: [Problem Statement] + card\n2. Evidence: [N interviews, quotes, root cause]\n3. Analogues: [matrix, white spot]; search log in the appendix\n4. Novelty: [statement, type, how we will test it]\n5. Rights: [who owns them, third-party components, data sources]\n6. Hypothesis: [wording + failure criterion, date written]\n7. Metrics: [table]",
    },
    {
      name: "Prompt: checking the hypothesis",
      body: "Here is my hypothesis: [hypothesis]. The baseline was measured like this: [method, n].\nFind the weak spots: what else could explain such an effect, which metric could be improved at the cost of another, whether the target is realistic, whether the failure criterion is too lenient. Don’t praise; list only the problems and how to fix them.",
    },
  ],
  practice: {
    title: "Novelty, hypothesis and a Passport draft",
    minutes: 60,
    steps: [
      "Step 1. From the white spot, choose 1–2 types of novelty and check them: difference, significance, testability. (10 min)",
      "Step 1. Write the novelty statement from the template. Replace “better” and “unique” with a specific difference and a way of testing it. (10 min)",
      "Step 2. Write 3 lines on rights: who owns them, which third-party components you take and on what terms, which data you use. (5 min)",
      "Step 3. Prepare the baseline measurement: 3 tasks, a key, a stopwatch, participants. Do one task yourself to test the instructions. (15 min)",
      "Step 4. Write the hypothesis with a target and a failure criterion, fill in the metrics table: 1 primary and 1–2 guardrails. Until you have a measurement, mark the numbers as preliminary. (10 min)",
      "Step 5. Put together a Passport draft from the template and check the hypothesis with the prompt from the templates. (10 min)",
    ],
    deliverable:
      "A draft of the Problem Passport: card, matrix, novelty, rights, hypothesis, metrics.",
  },
  homework: [
    "Step 3. Take the baseline measurement with at least 2 participants and record all the values.",
    "Step 4. Refine the target and the failure criterion from the measurement results and record the date they were written.",
    "Step 5. Go through the checklist and hand in the Problem Passport. Due in week 2.",
  ],
  checklist: [
    "The novelty statement passes the 3 checks and speaks of the analogues found, not the whole world.",
    "The rights to the result, third-party components and data sources are stated.",
    "The baseline is measured, not taken from interviews: there are values, a mean, a spread and the number of participants.",
    "The target is worked out from the mechanism.",
    "The failure criterion is written as a number, and the record has a date.",
    "1 primary metric and 1–2 guardrails are chosen.",
    "The Passport is 1–2 pages; the notes and the log are attached separately.",
  ],
  mistakes: [
    "Novelty = “we have AI”. AI is a means, not a difference from the analogues.",
    "A target without a baseline: “we’ll cut it by 50%” from who knows what.",
    "Taking the baseline from interviews instead of a measurement.",
    "Inventing the failure criterion after the experiment.",
    "Keeping only the primary metric: it is easy to improve at the cost of quality.",
    "Remembering rights only before the defence.",
  ],
  quiz: [
    {
      q: "What does copyright protect?",
      options: [
        "The idea of a solution-marking service",
        "A method for finding the cause of a mistake",
        "The program’s source code",
      ],
      correct: 2,
      why: "A program is an object of copyright. Copyright doesn’t cover ideas and methods.",
    },
    {
      q: "Which novelty statement passes the three checks?",
      options: [
        "Among the 6 analogues found, none identifies the cause of a mistake by the mistake map without sending students’ names outside; we will test it by measurement",
        "Our service is the world’s first smart checker, based on the latest neural networks and better than all others",
        "Our solution uses the most advanced neural network, so it is noticeably more accurate and convenient than all known analogues",
      ],
      correct: 0,
      why: "It has a difference from the analogues found and a way of testing it. “The world’s first” and “the most advanced neural network” can’t be tested.",
    },
    {
      q: "An interview said: “Marking takes an hour.” Can you take that as the baseline?",
      options: [
        "Yes, if all three said so",
        "No: it is an estimate by their account; a measurement is needed",
        "Yes, if you round it down",
      ],
      correct: 1,
      why: "People often misjudge their own time. A baseline is obtained by measurement on identical tasks.",
    },
    {
      q: "When is the failure criterion written down?",
      options: [
        "After the pilot, when the data is visible",
        "At the defence, if someone asks",
        "Before the experiment",
      ],
      correct: 2,
      why: "Otherwise there is a temptation to fit the conclusion to the data.",
    },
    {
      q: "Time went down by 40%, but misses doubled. How do you assess the result?",
      options: [
        "Hypothesis confirmed: the primary metric was reached",
        "Hypothesis rejected: a guardrail metric got worse",
        "Remove the misses metric from the report",
      ],
      correct: 1,
      why: "This is exactly what a guardrail metric is for: a faster but more error-prone check is not a success. Hiding data is not allowed.",
    },
    {
      q: "You write a program as an assignment from your employer. Who owns the economic rights by default?",
      options: [
        "The employer, unless the contract says otherwise",
        "You, as the author",
        "The developer of the AI agent",
      ],
      correct: 0,
      why: "This is set by article 14 of the copyright law. Personal non-economic rights stay with the author.",
    },
    {
      q: "What helps show your contribution to code written together with an agent?",
      options: [
        "A repository name with your surname",
        "A “written without AI” note in the README",
        "A log: what you decided, what the agent generated, what you changed",
      ],
      correct: 2,
      why: "Under article 23 of the AI law the result is protected only if a person made a creative contribution, and you need to be able to show it. A false note breaks the rule of honest disclosure.",
    },
  ],
};
