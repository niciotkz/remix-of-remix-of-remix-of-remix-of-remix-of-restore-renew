import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m3-l2",
  num: 14,
  title: "Honest analysis and the report",
  hours: 2,
  goal: "Analyse the data without fitting it to the conclusion and test the novelty statement.",
  outcome: "The pilot report (15 points, week 14).",
  theory: [
    {
      h: "Why this lesson: why a fudged result is worse than a bad one",
      figure: {
        kind: "contrast",
        title: "Fudging versus honest analysis",
        bad: "Fudging",
        good: "Honest analysis",
        rows: [
          ["Drop an inconvenient participant", "Exclude only by a rule in the protocol"],
          ["Switch to a metric that looks better", "Keep the main metric from the protocol"],
          ["Show only the mean", "The mean, the range and how many improved"],
          ["“Proven”", "“A trend was observed (n = 12)”"],
        ],
      },
      p: [
        "The data is collected. This is the most dangerous moment of the project: the result almost never matches what you hoped for, and you are tempted to “correct” it. In the case the target was 26 minutes, and the result was 28.",
        "This lesson is about reading the data honestly: calculating, comparing with the criterion you wrote down before the pilot, explaining the failures and writing a conclusion no broader than the data. An honest partial result is valued above a pretty, fudged one.",
      ],
      rule: "The verdict is delivered by a rule written down before the data, not by your mood after it.",
      example:
        "In 2018 Professor Brian Wansink, known for his research on eating behaviour, left Cornell University. It turned out that his lab had tried one analysis after another until it found an “interesting” result. More than a dozen of his papers were retracted, even though no number in them was made up from scratch — the data had simply been bent to fit the conclusion.",
    },
    {
      h: "What range, a verdict and cautious wording are",
      figure: {
        kind: "formula",
        title: "What the report is made of",
        parts: [
          { label: "Table", value: "12 participants under codes" },
          { label: "Calculations", value: "43 → 28 minutes" },
          { label: "Verdict", value: "Partial effect" },
          { label: "Reasons", value: "Interview themes" },
          { label: "Novelty", value: "Checked part by part" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: what the data really showed and how far it can be trusted.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Range",
            "The minimum and maximum next to the mean",
            "A mean without a range hides failures",
          ],
          ["Change in %", "(before − after) / before × 100", "A comparable scale of the effect"],
          [
            "Verdict",
            "Confirmed, partial effect or rejected",
            "A conclusion by a rule written in advance",
          ],
          ["Guardrail metric", "What must not get worse", "Success without side effects"],
          ["Exploratory finding", "A result outside the protocol", "Useful, but tested separately"],
          [
            "Cautious wording",
            "“A trend was observed” for a small sample",
            "A conclusion no broader than the data",
          ],
          [
            "Limitations",
            "What prevents generalising the conclusion",
            "Shows how far it can be trusted",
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
          { title: "Data table", result: "All participants under codes", tag: "10 min" },
          { title: "Calculations", result: "Mean, range, %", tag: "10 min" },
          { title: "Verdict", result: "By the failure criterion", tag: "5 min" },
          { title: "Interviews", result: "Themes and failures", tag: "15 min" },
          { title: "Novelty and report", result: "A report under way", tag: "20 min" },
        ],
      },
      p: [
        "In this lesson you turn the collected data into a pilot report. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          ["1", "Put the data into a table", "10 minutes", "A table under codes"],
          [
            "2",
            "Calculate the mean, range, change and the number who improved",
            "10 minutes",
            "Calculations",
          ],
          [
            "3",
            "Compare with the failure criterion and the guardrail metrics",
            "5 minutes",
            "A verdict",
          ],
          [
            "4",
            "Go through the interviews and the failed cases",
            "15 minutes",
            "Themes with quotes",
          ],
          [
            "5",
            "Check the novelty part by part and start the report",
            "20 minutes",
            "A report under way",
          ],
        ],
      },
      rule: "The report is due in week 14 and earns 15 points. Its key numbers then go into the “Evidence” slide and the M4 article.",
    },
    {
      h: "Step 1. Put the data into a table",
      figure: {
        kind: "formula",
        title: "One row of the table is one participant",
        parts: [
          { label: "Code", value: "P1" },
          { label: "Order", value: "Assistant first" },
          { label: "Without", value: "40 min" },
          { label: "With the assistant", value: "27 min" },
          { label: "Difference", value: "13 min" },
        ],
      },
      p: [
        "Why: the table is the single source of truth for all calculations. Each row is a participant under a code. Below is the course case data: time per set of works, in minutes.",
      ],
      table: {
        head: ["Participant", "Without the assistant", "With the assistant", "Difference"],
        rows: [
          ["P1", "40", "27", "13"],
          ["P2", "37", "25", "12"],
          ["P3", "50", "29", "21"],
          ["P4", "44", "27", "17"],
          ["P5", "35", "38", "−3"],
          ["P6", "48", "26", "22"],
          ["P7", "43", "30", "13"],
          ["P8", "39", "24", "15"],
          ["P9", "53", "33", "20"],
          ["P10", "36", "26", "10"],
          ["P11", "47", "27", "20"],
          ["P12", "44", "24", "20"],
          ["Mean", "43", "28", "15"],
        ],
      },
      rule: "Every participant stays in the table. You can exclude someone only by a rule in the protocol, and the excluded participant is listed with the reason.",
    },
    {
      h: "Step 1. Don’t fudge the data",
      figure: {
        kind: "outcomes",
        title: "What to do with an inconvenient participant",
        items: [
          { title: "Keep", text: "P5 was slower with the assistant — that is data", tone: "go" },
          { title: "Exclude by a rule", text: "Only if the protocol says so", tone: "change" },
          { title: "Delete quietly", text: "That is falsification and a lost grade", tone: "stop" },
        ],
      },
      p: [
        "Why: falsifying data breaks academic ethics and is the surest way to lose your grade. Sometimes it looks harmless.",
      ],
      table: {
        head: ["Temptation", "The right way"],
        rows: [
          [
            "Remove the participant who made everything worse",
            "Exclude only by a rule in the protocol, and say so",
          ],
          [
            "Switch the main metric to one that looks better",
            "Keep the main metric from the protocol; label the new finding as exploratory",
          ],
          ["Show only the mean", "The mean, the range and how many improved"],
          ["Pick only the flattering quotes", "Include both criticism and the failed cases"],
          [
            "Ask an AI to “improve” the results",
            "AI helps you calculate and find weak spots, but the data doesn’t change",
          ],
        ],
      },
    },
    {
      h: "Step 2. Calculate the mean, the range and how many improved",
      figure: {
        kind: "equation",
        title: "The change in the case",
        items: [
          { value: "(43 − 28)", label: "minutes saved" },
          { value: "43", label: "divided by “before”" },
          { value: "35%", label: "faster on average" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Why: the mean says what happened overall, the range how differently it went for different people, and the number who improved how many it worked for at all.",
      ],
      list: [
        "Mean: the sum of the values / the number of participants.",
        "Range: the minimum and maximum. A mean without a range hides failures.",
        "Change in %: (before − after) / before × 100.",
        "How many participants improved their result, and how many didn’t.",
      ],
      rule: "Show the mean together with the range and the number who improved. If you are preparing an article (M4), add a statistical test: for before/after pairs the usual choice is a paired t-test or the Wilcoxon test.",
      example:
        "Without the assistant 43 minutes (35–53), with the assistant 28 minutes (24–38). Change: (43 − 28) / 43 = 35%. 11 of the 12 participants worked faster.",
    },
    {
      h: "Step 2. If you compare classes: calculate the gain",
      figure: {
        kind: "equation",
        title: "The student version of the case",
        items: [
          { value: "+17", label: "gain in 7A: 54 → 71%" },
          { value: "+8", label: "gain in 7B: 52 → 60%" },
          { value: "+9", label: "pp in favour of the prototype" },
        ],
        ops: ["−", "="],
      },
      p: [
        "Why: classes are almost never equal at the start. Comparing final scores is unfair — the stronger class would win even without the prototype. You compare the gain: how much each class grew from the baseline test to the final one.",
      ],
      table: {
        head: ["Class", "Baseline test", "Final test", "Gain"],
        rows: [
          ["7A, with the prototype (n = 25)", "54%", "71%", "+17"],
          ["7B, without the prototype (n = 24)", "52%", "60%", "+8"],
          ["Difference in gains", "", "", "+9 pp"],
        ],
      },
      rule: "One class against one class isn’t random assignment. In the conclusion write “a larger gain was observed in one class” and name the limitations: different students, lesson times, outside events.",
    },
    {
      h: "Step 3. Compare the result with the failure criterion",
      figure: {
        kind: "outcomes",
        title: "The rule from the Problem Passport",
        items: [
          { title: "Confirmed", text: "26 minutes or less, misses no higher than 13%", tone: "go" },
          {
            title: "Partial effect",
            text: "Between 26 and 34 minutes — the case: 28",
            tone: "change",
          },
          { title: "Rejected", text: "Over 34 minutes, or misses over 13%", tone: "stop" },
        ],
      },
      p: [
        "Why: the verdict is set by the rule in the protocol, not by your mood. Guardrail metrics are checked on a par with the main one: a success that broke something isn’t a success.",
      ],
      table: {
        head: ["Metric", "Without the assistant", "With the assistant", "Target", "Outcome"],
        rows: [
          [
            "Time per set (main)",
            "43 min (35–53)",
            "28 min (24–38)",
            "≤ 26 min",
            "Target not reached; the 34-minute threshold not exceeded",
          ],
          ["Missed causes of errors (guardrail)", "13% (8 of 60)", "10% (6 of 60)", "≤ 13%", "Met"],
          ["Names and classes in requests (guardrail)", "—", "0 cases", "0 cases", "Met"],
          ["Used again without a reminder", "—", "58% (7 of 12)", "≥ 60%", "Slightly below target"],
          [
            "Cost of reviewing a set",
            "≈ 3,600 ₸",
            "≈ 2,400 ₸",
            "≤ 2,300 ₸",
            "Slightly above target",
          ],
        ],
      },
      example:
        "Verdict by the rule from M1: a partial effect. The target wasn’t reached, but the hypothesis isn’t rejected, because the time didn’t exceed 34 minutes and misses stayed at 13% or less.",
    },
    {
      h: "Step 4. Go through the interviews and the failures",
      figure: {
        kind: "bars",
        title: "Interview themes in the case, % of participants",
        groups: [
          {
            label: "Of the 12 teachers, mentioned",
            bars: [
              { label: "Quotes speed up checking", value: 75, accent: true },
              { label: "False alarms are annoying", value: 42 },
              { label: "No trust in the table", value: 25, accent: true },
            ],
          },
        ],
      },
      p: [
        "Why: interviews don’t decorate the report; they explain the numbers. The procedure is simple: write out the quotes → group similar ones → name the theme → count how many people mention it → find those who think otherwise.",
      ],
      table: {
        head: ["Theme", "How many mentioned it", "Quote"],
        rows: [
          [
            "Quotes speed up checking",
            "9 of 12",
            "“I don’t hunt for the line: I see straight away where it broke”",
          ],
          [
            "False alarms are annoying",
            "5 of 12",
            "“I had to look at some of the flags for nothing”",
          ],
          [
            "No trust in the table",
            "3 of 12",
            "“I didn’t trust the table and checked everything again” (P5)",
          ],
        ],
      },
      rule: "Analyse the failures separately. P5 worked more slowly with the assistant, and their quote explains why the 26 minutes weren’t reached: teachers reread the solutions anyway.",
    },
    {
      h: "Step 5. Test the novelty statement part by part",
      figure: {
        kind: "matrix",
        title: "The novelty statement of the case",
        head: ["Part of the statement", "Prototype", "General AI chat"],
        rows: [
          { name: "The cause of an error from the error map", cells: ["+", "±"] },
          { name: "Only de-identified text goes outside", cells: ["+", "−"] },
          { name: "Cuts review time", cells: ["±", "?"] },
        ],
        legend:
          "+ confirmed · ± partly · − no · ? not tested. A general AI chat was run on the same works: Recall 63% versus 90%.",
      },
      p: [
        "Why: a novelty statement consists of parts, and each could be confirmed separately. It helps to run the closest analogue from the matrix on the same tasks.",
      ],
      table: {
        head: ["Part of the statement", "How it was tested", "Outcome"],
        rows: [
          [
            "Finds the cause of an error from the error map",
            "A general AI chat on the same works: Recall 63% versus 90%",
            "Confirmed",
          ],
          [
            "Sends only de-identified text",
            "Request log: 0 cases with names or classes",
            "Confirmed",
          ],
          ["Cuts review time", "From 43 to 28 minutes; the 26-minute target not reached", "Partly"],
        ],
      },
      rule: "Don’t write “novelty confirmed” as a whole if only part of it was confirmed. Say exactly what was confirmed.",
    },
    {
      h: "Step 5. Write a conclusion no broader than the data",
      figure: {
        kind: "contrast",
        title: "Cautious wording",
        bad: "Don’t",
        good: "Do",
        rows: [
          [
            "It is proven that the assistant speeds up work by 35%",
            "A trend towards 35% less time was observed (n = 12)",
          ],
          [
            "Teachers are happy with the prototype",
            "9 of 12 noted the value of the quotes; 3 didn’t trust the table",
          ],
          [
            "The prototype is ready for roll-out",
            "A partial effect in one session on synthetic works",
          ],
        ],
      },
      p: [
        "Why: with a sample of 10–20 people you see a trend, not a law of nature. The committee and an article’s reviewer check first of all whether the conclusion is broader than the data.",
      ],
      example:
        "“A trend towards shorter review time, from 43 to 28 minutes, was observed (n = 12; 11 participants worked faster). The 26-minute target wasn’t reached; the failure threshold wasn’t exceeded. The sample is small, the data synthetic, and there was one session.”",
    },
    {
      h: "Step 5. Name the limitations and the next step",
      figure: {
        kind: "cards",
        title: "Limitations of the case",
        items: [
          { title: "Sample", text: "12 teachers from 3 schools", note: "A trend, not a law" },
          { title: "Selection", text: "12 of the 15 invited came", note: "Refusals recorded" },
          { title: "Brevity", text: "One session", note: "A novelty effect is possible" },
          { title: "Data", text: "Synthetic solutions", note: "Not a real class" },
        ],
      },
      p: [
        "Why: limitations show how far the conclusion can be trusted. An honestly named limitation makes the work stronger, not weaker: it will be found anyway, only then it will be used against you.",
      ],
      table: {
        head: ["Result", "What next"],
        rows: [
          ["Hypothesis confirmed", "Test with more people and in real work"],
          ["Partial effect", "Find the main reason for the gap, fix it, repeat"],
          [
            "Hypothesis rejected",
            "Work out what is wrong: the problem, the mechanism or the implementation. That is an honest result",
          ],
        ],
      },
      example:
        "In the case the main reason for the gap is distrust. The next step: show which steps of the solution were checked and why, then measure again.",
    },
    {
      h: "Product metrics",
      p: [
        "They aren’t required for the report, but they will come in handy in the startup track (M5): they show how the prototype is used after the pilot.",
      ],
      table: {
        head: ["Metric", "What it shows", "In the course case"],
        rows: [
          ["KPI", "The product’s main measure of success", "Sets reviewed per week"],
          [
            "Funnel",
            "At which step people drop off",
            "Opened → uploaded → read the table to the end",
          ],
          ["Retention", "Who came back", "7 of 12 a week later"],
          ["Events", "Which actions are written to the log", "Upload, viewing a quote"],
          ["Feedback", "What users say themselves", "A “useful / not useful” button on a review"],
        ],
      },
    },
  ],
  terms: [
    ["Honest analysis", "Baseline, means and range, limitations and failures"],
    ["Range", "The minimum and maximum, or the standard deviation"],
    ["Verdict", "Confirmed, partial effect or rejected — by a criterion written in advance"],
    ["Cautious wording", "“A trend was observed” for a small sample"],
    ["Exploratory finding", "A result outside the protocol; needs a separate test"],
    ["Falsification", "An ethics violation — a lost grade"],
    ["Limitations", "What prevents generalising the conclusion: sample, selection, brevity, data"],
    ["Funnel", "A user’s steps and the share of those who reach the next one"],
    ["Retention", "The share of users who came back"],
    ["Gain", "The difference between a class’s final and baseline results"],
  ],
  templates: [
    {
      name: "Pilot report",
      body: "1. Aim and hypothesis: [from the Problem Passport, with the failure criterion]\n2. Method: [design, participants, tasks, refusals]\n3. Results: [data table, mean, range, number who improved]\n4. Analysis: [comparison with the criterion, interview themes, failures]\n5. Testing the novelty statement: [part by part]\n6. Limitations: [sample, selection, brevity, data]\n7. Conclusions and next steps: [verdict, what to change]",
    },
    {
      name: "Spreadsheet formulas",
      body: 'Mean: =AVERAGE(B2:B13)\nMinimum and maximum: =MIN(B2:B13) and =MAX(B2:B13)\nChange: =(B14-C14)/B14\nNumber who improved: =COUNTIF(D2:D13,">0")\nIn a Russian-language interface: СРЗНАЧ, МИН, МАКС, СЧЁТЕСЛИ',
    },
    {
      name: "Testing the novelty statement",
      body: "Part of the statement | How it was tested | Result | Confirmed: yes / partly / no",
    },
    {
      name: "Prompt: checking the conclusions",
      body: "Here is the de-identified pilot data: [table]. Here is the failure criterion: [criterion]. Here are my conclusions: [conclusions].\nRecalculate the means and percentages. Point out where a conclusion is broader than the data, what else could explain the result and which wording should be softened. Don’t add any data that isn’t here.",
    },
  ],
  practice: {
    title: "Analysis and report",
    minutes: 60,
    steps: [
      "Step 1. Put the data into a table: participant × metric × without / with the prototype. (10 min)",
      "Step 2. Calculate the means, the range, the change in % and the number who improved. (10 min)",
      "Step 3. Compare with the failure criterion and write down the verdict: confirmed, partial effect or rejected. (5 min)",
      "Step 4. Go through the interviews: themes, 3 quotes about reasons, and the failed cases separately. (15 min)",
      "Step 5. Test the novelty statement part by part: was the difference confirmed? (5 min)",
      "Step 5. Start the report using the template: method, results, verdict. (15 min)",
    ],
    deliverable:
      "A data table with calculations, a verdict, interview themes and a report under way.",
  },
  homework: [
    "Step 5. Finish the 2–4 page report. Due in week 14.",
    "Step 5. Move the key results into the “Evidence” slide for the defence.",
  ],
  checklist: [
    "All participants are in the table under codes, and any excluded ones are listed with the reason.",
    "The range and the number who improved are given next to the mean.",
    "The verdict follows from the failure criterion written before the pilot.",
    "The guardrail metrics are checked on a par with the main one.",
    "The failed cases and criticism are analysed separately.",
    "The novelty statement is tested part by part.",
    "The wording is no broader than the data, and the limitations are named.",
  ],
  mistakes: [
    "Showing only the mean. The failures disappear, and they explain the most.",
    "Removing an inconvenient participant without a rule in the protocol.",
    "Writing “proven” with a sample of 10–20 people.",
    "Picking only the flattering quotes.",
    "Declaring success on the main metric without looking at the guardrail ones.",
    "Writing “novelty confirmed” without testing each part of the statement.",
  ],
  quiz: [
    {
      q: "12 participants, and the time went down by 30%. How should you write it?",
      options: [
        "A 30% reduction is proven",
        "The agent always speeds up work 1.5 times",
        "A trend towards about 30% less time was observed",
      ],
      correct: 2,
      why: "A small sample doesn’t entitle you to generalise.",
    },
    {
      q: "The mean was 40 minutes and became 30. What is the change?",
      options: ["25%", "10%", "33%"],
      correct: 0,
      why: "(40 − 30) / 40 = 25%. You divide by the “before” value.",
    },
    {
      q: "The target is 26 minutes, the failure threshold 34, the result 28, and misses are within limits. What is the verdict?",
      options: [
        "The hypothesis is confirmed",
        "The hypothesis is rejected",
        "A partial effect: the target wasn’t reached, but the hypothesis isn’t rejected",
      ],
      correct: 2,
      why: "The result lies between the target and the threshold. That is exactly the rule written down in advance.",
    },
    {
      q: "One participant worked more slowly with the prototype. What do you do?",
      options: [
        "Exclude them: they spoil the mean",
        "Keep them in the data and find out why",
        "Count them in the mean but don’t mention them",
      ],
      correct: 1,
      why: "Failures often explain a result best. You may exclude someone only by a rule in the protocol.",
    },
    {
      q: "Why interviews if you already have numbers?",
      options: [
        "The numbers show what happened, and the interviews explain why",
        "To collect praise for the report",
        "To replace the time measurements",
      ],
      correct: 0,
      why: "Without the reasons it’s unclear what to fix and whether the number can be trusted.",
    },
    {
      q: "In the data you noticed an interesting effect that wasn’t in the protocol. How do you describe it?",
      options: [
        "As the main result of the work",
        "Not at all: that would break the protocol",
        "As an exploratory finding that needs to be tested separately",
      ],
      correct: 2,
      why: "The finding is useful, but it can’t be passed off as a test declared in advance.",
    },
    {
      q: "What should the limitations section contain?",
      options: [
        "Only what depends on other people",
        "Sample size, participant selection, brevity, the novelty effect",
        "Nothing: it would weaken the work",
      ],
      correct: 1,
      why: "Named limitations show how far the conclusion can be trusted.",
    },
  ],
};
