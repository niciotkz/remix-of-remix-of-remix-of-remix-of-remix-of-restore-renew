import type { Lesson } from "../types";

// English version of lesson 1 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson1: Lesson = {
  id: "m1-l1",
  num: 1,
  title: "The professional problem and CustDev",
  hours: 2,
  goal: "Find a real, recurring problem of a specialist and confirm it with interviews.",
  outcome:
    "A screening table of 3 problems, an interview script and notes from 3 interviews, a chain of 5 Whys, a JTBD statement and a written decision: go ahead, reframe or drop it.",
  theory: [
    {
      h: "Why this lesson: why projects go nowhere",
      figure: {
        kind: "bars",
        title: "Why projects shut down",
        caption: "Sources: BLS (USA) and CB Insights. One company could name several reasons.",
        groups: [
          {
            label: "How many organisations close",
            bars: [
              { label: "In the first year", value: 20 },
              { label: "Within 5 years", value: 50, accent: true },
              { label: "Still running after 10 years", value: 35 },
            ],
          },
          {
            label: "Reasons named for closing",
            bars: [
              { label: "Ran out of money (usually the end)", value: 70 },
              { label: "Poor product-market fit", value: 43, accent: true },
              { label: "No market need", value: 42, accent: true },
              { label: "Bad timing", value: 29 },
              { label: "Unprofitable unit economics", value: 19 },
            ],
          },
        ],
      },
      p: [
        "Most new projects shut down, and often bad code is not the reason. A team spends months building a product, launches it and discovers that people don’t need it enough to use it or pay for it. This is called no market need.",
        "In the CB Insights studies one company could name several reasons, so the percentages add up to more than 100%.",
      ],
      table: {
        head: ["Indicator", "Figure", "Source and what to know"],
        rows: [
          [
            "Close in the first year",
            "About 20%",
            "BLS, USA: all new organisations with employees, not only start-ups",
          ],
          ["Close within 5 years", "About 50%", "BLS, USA: the same data"],
          [
            "Still running after 10 years",
            "About 35%",
            "BLS: 34.7% of organisations opened in 2013 were running in 2023",
          ],
          [
            "Reason: no market need",
            "42%",
            "CB Insights, 101 post-mortems of failed start-ups; the No. 1 reason in that sample",
          ],
          [
            "Reason: poor product-market fit",
            "43%",
            "CB Insights, 2026: 431 failed venture-backed companies; the most often named root cause",
          ],
          ["Reason: ran out of money", "70%", "Same sample: usually the end, not the root cause"],
          ["Reason: bad timing", "29%", "Same sample"],
          ["Reason: unprofitable unit economics", "19%", "Same sample"],
        ],
      },
      rule: "People often quote “90% of start-ups die”, but this figure has no single reliable source. In your documents always name the source, the country and the sample.",
      example:
        "Quibi was a short-video service for phones. It raised 1.75 billion dollars, launched in April 2020 and announced its closure in October that year. It had 2.6 million installs in the first month, and by July there were about 72 thousand paying subscribers (Sensor Tower estimate). There were several reasons, but money could not save a product people did not want to pay for.",
    },
    {
      h: "What CustDev is",
      figure: {
        kind: "stages",
        title: "Steve Blank’s 4 stages of CustDev",
        here: "You are here",
        current: 0,
        items: [
          { title: "Customer discovery", text: "Do people have the problem?" },
          { title: "Customer validation", text: "Will they use it or pay?" },
          { title: "Customer creation", text: "How to reach the wider market?" },
          { title: "Company building", text: "How to grow into an organisation?" },
        ],
      },
      p: [
        "CustDev (customer development) means testing the problem and the demand on real people before you invest time and money in development. The approach was described by entrepreneur Steve Blank in The Four Steps to the Epiphany (2005). His main advice: get out of the building and talk to people.",
        "Blank identified four stages. In this lesson you work on the first one.",
      ],
      list: [
        "Customer discovery: do people have this problem?",
        "Customer validation: are they ready to use a solution or pay for it?",
        "Customer creation: how to reach the wider market?",
        "Company building: how to grow from a project into an organisation?",
      ],
      table: {
        head: ["Question", "The usual way", "CustDev"],
        rows: [
          ["Where we start", "With an idea and features", "With people and their problem"],
          [
            "When we learn the truth",
            "After launch, when the money is spent",
            "Before development, while change is cheap",
          ],
          [
            "What counts as confirmation",
            "Praise and forecasts",
            "Recent cases, numbers and attempts to solve the problem",
          ],
          ["What a mistake costs", "Months of work", "A few conversations"],
        ],
      },
      rule: "CustDev does not prove a product will take off. It cheaply shows what nobody needs.",
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "3 problems with numbers", result: "3 entries", tag: "Class" },
          { title: "Scoring and choice", result: "Leading problem", tag: "Class" },
          { title: "Questions and invitations", result: "Script", tag: "Class" },
          {
            title: "3 interviews of 20 minutes",
            result: "3 sets of notes",
            tag: "Home",
            home: true,
          },
          { title: "Cause and decision", result: "5 Whys, JTBD", tag: "Home", home: true },
        ],
      },
      p: [
        "In this lesson you don’t build anything yet. You check whether people have a real problem worth making a project for. The whole route has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "When", "What you get"],
        rows: [
          [
            "1",
            "Find 3 problems and write them down with numbers",
            "In class",
            "3 entries by the formula",
          ],
          [
            "2",
            "Score them and choose one",
            "In class",
            "A screening table and the leading problem",
          ],
          [
            "3",
            "Prepare questions and invite people to interviews",
            "In class",
            "A script and invitations sent",
          ],
          ["4", "Hold 3 interviews of 20 minutes", "At home", "3 sets of notes"],
          [
            "5",
            "Find the cause and decide what next",
            "At home",
            "A chain of 5 Whys, a JTBD and a decision",
          ],
        ],
      },
      rule: "Go through all the steps before you think about an agent. Right now your job is to learn the truth about the problem, not to defend the idea.",
    },
    {
      h: "Step 1. Write down a problem, not an idea",
      figure: {
        kind: "formula",
        title: "The problem formula, using the teacher as an example",
        parts: [
          { label: "Who", value: "A maths teacher" },
          { label: "Situation", value: "Marks solutions by hand" },
          { label: "What they lose", value: "Time" },
          { label: "How much", value: "40 minutes per 10 works" },
          { label: "How often", value: "12 sets a week" },
        ],
      },
      p: [
        "Why: an idea cannot be tested, but a problem with numbers can. Without numbers you won’t know whether things got better.",
        "A project starts not with technology but with a specific person’s loss. “An agent for teachers” is an idea: it is unclear who needs it, what it fixes and how to check the result. A problem is written so that it can be measured.",
      ],
      table: {
        head: ["Idea", "Problem"],
        rows: [
          [
            "An agent for teachers",
            "A maths teacher marks students’ written solutions by hand: 40 minutes per set of 10 works, 12 sets a week",
          ],
          [
            "A chatbot for schools",
            "A form tutor collects parents’ replies from three group chats by hand: 3 hours a week, some replies get lost",
          ],
          [
            "AI for HR",
            "A recruiter reads 100 applications per vacancy by hand: 4 hours per vacancy, strong candidates get lost in the flow",
          ],
        ],
      },
      rule: "Write the problem by the formula: who → in what situation → what they lose → how much → how often.",
      example:
        "A maths teacher (who) marks students’ written solutions by hand (in what situation) and loses time (what they lose): 40 minutes per set of 10 works (how much), 12 sets a week (how often).",
    },
    {
      h: "Step 1. Where to find 3 problems",
      figure: {
        kind: "cards",
        title: "Four places where problems hide",
        items: [
          {
            title: "Your own work",
            text: "What you did by hand last week",
            note: "A home-made Excel is a sign of loss",
          },
          { title: "A specialist", text: "What took the most time", note: "Ask them to show it" },
          {
            title: "Observation",
            text: "An hour next to a person at work",
            note: "You see losses they got used to",
          },
          {
            title: "Chats and job ads",
            text: "“By hand”, “again”, repeats in ads",
            note: "Work that people are paid for",
          },
        ],
      },
      p: [
        "Why: the first idea often seems the best only because it is yours.",
        "You need exactly 3: with one option you have nothing to compare it with, and you will defend the very first idea.",
      ],
      table: {
        head: ["Source", "What to do"],
        rows: [
          [
            "Your own work",
            "Recall last week: what did you do by hand, copy between files, double-check after others?",
          ],
          [
            "A specialist you know",
            "Ask: “What took the most time last week? Show me what it looks like”",
          ],
          [
            "Observation",
            "Sit next to someone for an hour. People get used to losses and stop mentioning them",
          ],
          [
            "Professional chats",
            "Search for “by hand”, “again”, “how do you do”, “is there a template?”",
          ],
          ["Job ads", "A duty repeated in dozens of ads is regular work that people are paid for"],
        ],
      },
      rule: "Look for workarounds: a home-made Excel, a macro, an intern on this task. The person already pays with time or money, so the loss is real.",
    },
    {
      h: "Step 2. Score each problem",
      figure: {
        kind: "formula",
        title: "Screening: 6 criteria, 0–2 points each",
        caption: "Passes with 9 of 12 or more and no zero for “Data” and “Safety”.",
        parts: [
          { label: "Frequency", value: "0–2" },
          { label: "Cost", value: "0–2" },
          { label: "Structure", value: "0–2" },
          { label: "Data", value: "0–2, not 0" },
          { label: "Testability", value: "0–2" },
          { label: "Safety", value: "0–2, not 0" },
        ],
      },
      p: [
        "Why: even a real problem may not suit a course project: it is too rare, there is no data for it, or a mistake is dangerous. Screening weeds out such options before you spend time on interviews.",
        "Give each problem 0 to 2 points on 6 criteria and add them up. This way you choose by features, not by how much you like the idea.",
      ],
      table: {
        head: ["Criterion", "0", "1", "2"],
        rows: [
          ["Frequency", "Less than once a month", "1–3 times a month", "Every week or more often"],
          [
            "Cost",
            "Cannot be counted",
            "Up to 2 hours a week or minor mistakes",
            "2 hours a week or more, or mistakes that cost money or quality",
          ],
          [
            "Structure",
            "Input and result differ every time",
            "Input is clear, result depends on opinion",
            "Input is clear, result can be checked",
          ],
          [
            "Data",
            "No examples, cannot be simulated",
            "Only synthetic examples are possible",
            "Anonymised real examples can be obtained",
          ],
          [
            "Testability",
            "Unclear what “better” means",
            "Only an indirect measure",
            "A direct metric that can be taken right now",
          ],
          [
            "Safety",
            "A mistake is irreversible: health, rights, large sums",
            "A mistake is costly, but a person makes the decision",
            "A mistake is visible and easy to fix",
          ],
        ],
      },
      rule: "A problem passes if it scores 9 of 12 or more and has no zero for “Data” and “Safety”. A zero for either means rejection whatever the total: without examples the project cannot be tested, and a course agent must not work where a mistake is irreversible.",
    },
    {
      h: "Step 2. Example: how the teacher chose a problem",
      figure: {
        kind: "scores",
        title: "Screening the teacher’s three problems",
        max: 12,
        mark: 9,
        markLabel: "Threshold: 9 of 12, no zeros for data and safety",
        items: [
          { name: "Marking written solutions", score: 10, verdict: "We take it", pass: true },
          { name: "Term report", score: 7, verdict: "Too low: 9 needed" },
          {
            name: "Final grade prediction",
            score: 3,
            verdict: "Rejected: zero for data and safety",
          },
        ],
      },
      p: [
        "The teacher wrote down 3 problems and scored each. Marking solutions gets 1 point each for data and safety: real works contain children’s data, so we use synthetic ones, and a mistake is costly, but the decision stays with the teacher.",
      ],
      table: {
        head: ["Criterion", "Marking written solutions", "Term report", "Final grade prediction"],
        rows: [
          ["Frequency", "2", "0", "1"],
          ["Cost", "2", "1", "2"],
          ["Structure", "2", "2", "0"],
          ["Data", "1", "1", "0"],
          ["Testability", "2", "1", "0"],
          ["Safety", "1", "2", "0"],
          [
            "Total",
            "10 — we take it",
            "7 — too low, 9 needed",
            "3 — rejected: zero for data and safety",
          ],
        ],
      },
      rule: "If no one scores 9, look for new candidates rather than lowering the threshold. If two pass, take the one with the higher cost of the loss.",
    },
    {
      h: "Step 3. Ask about the past, not about the idea",
      figure: {
        kind: "contrast",
        title: "A question about the idea versus a question about the past",
        bad: "Gets polite answers",
        good: "Gets facts",
        rows: [
          ["“Would you use an AI agent?”", "“How did you mark work the last time?”"],
          ["“Does it usually take long?”", "“How long did the last marking take?”"],
          ["“How much would you pay?”", "“What have you tried, and what did it cost?”"],
        ],
      },
      p: [
        "Why: people are bad at predicting their own future behaviour but remember well what they did last week. That is why the past gives facts and promises don’t.",
        "The main danger of an interview is politeness. Tell people about your idea and they will praise it, and that means nothing. The Mom Test (Rob Fitzpatrick) teaches you to ask questions so that even your mum, who loves you and your idea, tells the truth.",
      ],
      list: [
        "Talk about the other person’s life, not your idea.",
        "Ask about specific past cases, not opinions or the future.",
        "Listen more than you talk.",
      ],
      table: {
        head: ["Bad", "What’s wrong", "Good"],
        rows: [
          [
            "“Would you use an AI agent to mark solutions?”",
            "Sells the idea; the answer will be polite",
            "“Tell me how you marked work the last time”",
          ],
          [
            "“Does marking usually take a lot of time?”",
            "Leading, and asks about “usually”",
            "“How long did the last marking take?”",
          ],
          [
            "“How much would you pay for it?”",
            "A hypothetical future",
            "“What have you already tried? What did it cost?”",
          ],
          [
            "“Is it a big problem?”",
            "Easy to say “yes”, but there is no fact",
            "“What happened the last time you missed a student’s mistake?”",
          ],
        ],
      },
      rule: "Check every question: it is about the past, has no “would” and doesn’t mention your idea.",
    },
    {
      h: "Step 3. Write a 20-minute script",
      figure: {
        kind: "timeline",
        title: "A 20-minute interview",
        unit: "min",
        items: [
          { from: 0, to: 2, label: "Introduction" },
          { from: 2, to: 10, label: "Last case" },
          { from: 10, to: 15, label: "Cost" },
          { from: 15, to: 18, label: "Attempts to solve" },
          { from: 18, to: 20, label: "Wrap-up" },
        ],
      },
      p: [
        "Why: without a script the conversation drifts to your idea. The order matters: first a specific case, then the cost, then the attempts to solve the problem.",
        "Invite those who do the work themselves, not only their managers. The course needs 3 interviews. To be confident about the problem you need 5–7: stop when two conversations in a row bring nothing new. Build your 7 questions from the table.",
      ],
      table: {
        head: ["Minutes", "Goal", "What to say"],
        rows: [
          [
            "0–2",
            "Introduction",
            "“I’m studying how [role]s do [task]. I’m not selling anything. May I write down quotes without names or the company name?”",
          ],
          [
            "2–10",
            "Last case",
            "“Tell me about the last time you did this. How did it start? What were the steps? Where did you get stuck?”",
          ],
          [
            "10–15",
            "Cost",
            "“How long did it take? How often does it happen? What happens if you make a mistake? Who else is involved?”",
          ],
          [
            "15–18",
            "Attempts to solve",
            "“What have you already tried? Why did you give it up? Do you pay for it now?”",
          ],
          [
            "18–20",
            "Wrap-up",
            "“What didn’t I ask that I should have? Who else should I talk to? Can I see an example without personal or commercial data?”",
          ],
        ],
      },
    },
    {
      h: "Step 4. Hold the interviews and write down facts",
      figure: {
        kind: "contrast",
        title: "What goes into the interview notes",
        bad: "Guess",
        good: "Fact",
        rows: [
          [
            "“Teachers find it inconvenient”",
            "“I spend almost an hour per set” — by their account",
          ],
          ["A number with no label", "Time by stopwatch — measured"],
          ["A retelling in your own words", "A verbatim quote in quotation marks"],
          ["A student’s work with a name", "An anonymised example"],
        ],
      },
      p: [
        "Why: memory quickly replaces what you heard with what you wanted to hear. Notes separate facts from guesses, and the documents of the next lessons are built on them.",
        "Fill in the “Interview notes” template by these rules. If the interviewee drifts into opinions, don’t argue: the table shows how to bring them back to a specific case.",
      ],
      list: [
        "Quotes go word for word in quotation marks, conclusions on a separate line. Mix them up and in a week you won’t tell a fact from your guess.",
        "Label numbers: “by their account” or “measured”. People often misjudge their own time, so in lesson 3 you will check the estimate with a measurement.",
        "Fill in the notes right after the conversation while you remember the details.",
        "Don’t take names, details or documents with personal data. If you need an example, ask for an anonymised one.",
      ],
      table: {
        head: ["The interviewee says", "You answer"],
        rows: [
          ["“Great idea!”", "“Thank you. And how did you solve it the last time?”"],
          ["“Usually I…”, “always”, “never”", "“Think of the last case. When was it?”"],
          [
            "“I’d definitely buy it”",
            "“What have you already done to solve it? Have you paid for it?”",
          ],
          [
            "“It needs such-and-such a feature”",
            "“Why do you need it? How do you manage without it now?”",
          ],
        ],
      },
    },
    {
      h: "Step 5. Find the cause: 5 Whys",
      figure: {
        kind: "chain",
        title: "From the complaint to the cause",
        start: "Symptom: marking takes 40 minutes",
        end: "Cause",
        items: [
          "Every solution is read step by step by hand",
          "The auto-check only sees a wrong answer",
          "The cause of the mistake matters, and the key can’t tell causes apart",
          "The map of typical mistakes is written down nowhere",
          "Nobody is responsible for it",
        ],
      },
      p: [
        "Why: if you treat the symptom, the agent will automate the wrong thing. The cause shows what exactly needs to change, and sometimes it turns out that AI isn’t needed at all.",
        "A complaint is a symptom. Keep asking “why?” until you reach a cause you can influence. Five is a guide: sometimes three are enough. Back every answer with a fact. If there are several causes, keep separate chains.",
      ],
      table: {
        head: ["Question", "Answer", "How we know"],
        rows: [
          [
            "Why does marking take 40 minutes?",
            "Every solution is read step by step by hand, next to a model solution",
            "Interviews 1, 2, 3",
          ],
          [
            "Why by hand?",
            "Students solve in their own way, and the auto-check only marks a wrong answer without showing where the reasoning broke",
            "Interview 2, an example was shown",
          ],
          [
            "Why can’t wrong answers simply be marked?",
            "The cause of the mistake matters, not only the answer; an answer-key check can’t tell them apart",
            "Interviews 1, 3",
          ],
          [
            "Why not mark only the weak works?",
            "The map of typical mistakes is written down nowhere; it is in the head of an experienced methodologist",
            "Interview 3",
          ],
          ["Why isn’t the map written down?", "Nobody is responsible for it", "Interview 3"],
        ],
      },
      rule: "A chain that ends with “the employee is careless” is not finished. Ask why the process allows it.",
      example:
        "This chain has two root causes: the map of typical mistakes is not written down, and there is no tool that analyses reasoning step by step. The first one is solved without any AI. Such findings are a normal and valuable part of research.",
    },
    {
      h: "Step 5. Write down the job the person wants done (JTBD)",
      figure: {
        kind: "formula",
        title: "The case teacher’s JTBD",
        caption:
          "There is no solution in this sentence: no agent, no AI — only the situation, the action and the result.",
        parts: [
          { label: "When", value: "I receive written solutions" },
          { label: "I want to", value: "See at once where and why the reasoning broke" },
          { label: "So that", value: "I can give the next step the same day" },
        ],
      },
      p: [
        "Why: people need a result, not a tool. Stating the job keeps you on the person’s goal, not on product features.",
        "JTBD (jobs to be done) is one sentence about what the person is really trying to achieve. Your solution is not in it. The sentence follows the template: “When [situation], I want to [action], so that [result].”",
      ],
      example:
        "The JTBD in the case is “When I receive written solutions, I want to see at once where and why each student’s reasoning broke, so that I can give them the next step the same day and not miss a misunderstanding.”",
    },
    {
      h: "Step 5. Decide what to do next",
      figure: {
        kind: "outcomes",
        title: "Three possible decisions",
        items: [
          {
            title: "Go ahead",
            text: "2 of 3 described the problem themselves, with a recent case and numbers",
            tone: "go",
          },
          {
            title: "Reframe",
            text: "The loss is real, but a different step, role or cause hurts",
            tone: "change",
          },
          {
            title: "Drop it",
            text: "No case, no numbers: “inconvenient but bearable”",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: research is valuable only if it can change the plan. Conditions described in advance stop you from bending the conclusion to fit a favourite idea.",
      ],
      table: {
        head: ["Decision", "What you heard"],
        rows: [
          [
            "Go ahead",
            "At least 2 of 3 described the problem themselves, recalled a recent case, gave numbers and told you how they work around it now",
          ],
          [
            "Reframe",
            "The loss is real but different: a different step, a different role or a different cause hurts",
          ],
          [
            "Drop it",
            "No recent case, no numbers, nobody tried to change anything: “yes, inconvenient, but bearable”",
          ],
        ],
      },
      rule: "3 interviews don’t prove demand. They check that the problem isn’t made up. Dropping it is a good result: you won’t spend the course on a product nobody needs.",
    },
    {
      h: "What else may help",
      p: [
        "These methods are optional in lesson 1. Use them if the interviews didn’t give a clear picture.",
      ],
      table: {
        head: ["Method", "When", "What you get"],
        rows: [
          [
            "Observation",
            "The process is hard to describe in words",
            "The real steps and losses people don’t talk about",
          ],
          [
            "As-is process map",
            "After 2–3 interviews",
            "Steps, hand-offs, waiting and mistakes: you see exactly where time is lost",
          ],
          [
            "Survey",
            "Only after interviews",
            "Scale: how many people face this. A survey doesn’t reveal causes",
          ],
        ],
      },
      rule: "An AI chat can find hypothetical questions in your script, but it won’t replace real people: answers of a “synthetic respondent” don’t count as interviews. Paste respondents’ quotes and documents into a chat only after anonymising them.",
    },
  ],
  terms: [
    ["CustDev", "Testing the problem and the need on real people before development"],
    [
      "Professional problem",
      "A recurring loss of time, money or quality for a specific specialist",
    ],
    ["The Mom Test", "Ask about the person’s past behaviour, not about your idea"],
    [
      "Workaround",
      "A home-made Excel, a macro or an intern instead of a ready tool; a sign of a real loss",
    ],
    [
      "Stop criterion",
      "A zero for “Data” or “Safety” rules a candidate out whatever the total score",
    ],
    ["As-is process map", "How the work is done now: steps, hand-offs, waiting, mistakes"],
    ["5 Whys", "Asking “why?” in a row until you reach a cause you can influence"],
    ["JTBD", "The “job” for which a person “hires” a solution"],
    ["No market need", "Lack of need — a common reason start-ups close"],
  ],
  templates: [
    { name: "JTBD", body: "When [situation], I want to [action], so that [result]" },
    {
      name: "Interview invitation",
      body: "Hello, [name]! I’m studying how [role]s do [task]. I’m not selling anything: I need your experience. Do you have 20 minutes this week? The questions are only about how you work now. I won’t record names or the company name.",
    },
    {
      name: "Interview notes",
      body: "Respondent: [role, experience, no name]\nDate: [date]\nLast case: [when, what happened]\nSteps: [how they did it]\nTime: [number, by their account]\nFrequency: [times a week]\nCost of a mistake: [what happens]\nWhat they tried: [tools, why they gave up]\nQuotes: [at least 2, word for word]\nMy conclusion: [separate from the facts]",
    },
    {
      name: "Prompt: checking interview questions",
      body: "You are a researcher who knows The Mom Test. Check my interview questions. For each one, say whether it asks about past experience and whether it contains a leading phrase, a hypothetical or a mention of the solution. Rewrite the bad questions.\nQuestions: [list]",
    },
  ],
  practice: {
    title: "Screening problems and preparing interviews",
    minutes: 60,
    steps: [
      "Step 1. Write down 3 problems by the formula: who → in what situation → what they lose → how much → how often. If there is no exact number, put your estimate and mark it. (10 min)",
      "Step 2. Score each problem on 6 criteria, add up the total, apply the stop criterion and choose a leader with 9 points or more. (15 min)",
      "Step 3. Write a script of 7 questions. Check each: it is about the past, has no “would” and doesn’t mention your idea. (15 min)",
      "Step 3. Hold an 8-minute trial interview with a partner: they note bad questions and the moments you talk about the idea. Fix the script. No partner — check the questions with the prompt from the templates. (15 min)",
      "Step 3. Send invitations to at least 5 people who do this work themselves: not everyone will reply, and you need 3 meetings. (5 min)",
    ],
    deliverable: "A screening table, an interview script and invitations sent.",
  },
  homework: [
    "Step 4. Before lesson 2, hold 3 interviews of 20 minutes: the problem card is built on them. Fill in the notes right after each conversation.",
    "Step 5. Build a chain of 5 Whys for the most frequent complaint and back each step with a fact.",
    "Step 5. Write down the user’s job in JTBD format.",
    "Step 5. Make a decision: go ahead, reframe or drop it. Back it with quotes.",
  ],
  checklist: [
    "Each of the 3 problems is written by the formula and contains a number.",
    "The leader has 9 points or more and no zero for “Data” and “Safety”.",
    "The script questions have no “would” and no words “agent” or “AI”.",
    "The interviews were held with people who do this work themselves.",
    "Every set of notes has the last case, the time, the cost of a mistake and at least 2 verbatim quotes.",
    "The chain of 5 Whys ends with a cause in the process, not in a person.",
    "The decision is written down and rests on facts from the interviews.",
  ],
  mistakes: [
    "Starting with technology: “I want to build a GPT agent”. First write the loss by the formula.",
    "Telling people about the idea at the start of the conversation. After that you hear politeness, not facts.",
    "Taking praise and “I’d buy it” as confirmation. Confirmation is a recent case, numbers and attempts to solve the problem.",
    "Asking only friends or only managers. Look for those who do the work themselves.",
    "Taking a problem with no way to get data. It can be tested neither in tests nor in the pilot.",
  ],
  quiz: [
    {
      q: "Which question follows the Mom Test?",
      options: [
        "Do you consider marking work by hand a big problem?",
        "Would you buy a service that marks work for you?",
        "How did you mark work the last time, and how long did it take?",
      ],
      correct: 2,
      why: "A question about a specific past case gives a fact. The other options collect opinions and promises.",
    },
    {
      q: "The interviewee says: “Great idea, I’d definitely use it.” What do you do?",
      options: [
        "Ask what they have already done to solve this task and whether they paid for it",
        "Record the answer as confirmation of demand",
        "Tell them more about the idea to strengthen their interest",
      ],
      correct: 0,
      why: "Praise and promises are not data. Go back to what the person has already done.",
    },
    {
      q: "A problem scored 10 of 12, but it has 0 for “Safety”. What do you do?",
      options: [
        "Take it: the total is above the threshold",
        "Drop it: this is a stop criterion",
        "Take it and change the score to 1",
      ],
      correct: 1,
      why: "A zero for safety means a mistake is irreversible. A high total doesn’t make up for it.",
    },
    {
      q: "After 3 interviews everyone agrees it is “inconvenient”, but no one recalled a recent case or tried to change anything. What is the decision?",
      options: [
        "Drop this problem or look for a different loss",
        "Go ahead: all three agreed",
        "Run a survey and confirm the result with a number",
      ],
      correct: 0,
      why: "No case, no numbers and no attempts to solve it means the loss isn’t that important. A survey won’t fix that.",
    },
    {
      q: "The chain of 5 Whys ended with “the employee is careless”. What next?",
      options: [
        "Record it as the root cause",
        "Stop: five questions have been asked",
        "Ask why the process allows such a mistake",
      ],
      correct: 2,
      why: "A cause in a person is rarely fixed. Look for what in the process lets the mistake happen and go unnoticed.",
    },
    {
      q: "When is a survey appropriate?",
      options: [
        "Before interviews, to understand what to ask",
        "After interviews, to estimate the scale",
        "Instead of interviews, because there will be more answers",
      ],
      correct: 1,
      why: "A survey shows how many people face the problem but doesn’t reveal causes. Its questions come from the interviews.",
    },
  ],
};
