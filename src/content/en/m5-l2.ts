import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m5-l2",
  num: 17,
  title: "Unit economics, demand, pitch",
  hours: 2,
  goal: "Calculate the economics of an AI product, prove demand and build a pitch deck.",
  outcome: "A unit economics table, an evidence ladder and a pitch deck of 10–12 slides.",
  theory: [
    {
      h: "Why this lesson: why growth can increase losses",
      figure: {
        kind: "contrast",
        title: "Ordinary software and an AI product",
        bad: "The expectation",
        good: "How it really is for an AI product",
        rows: [
          ["A new customer costs almost nothing", "Every request to the model costs money"],
          ["More customers mean more profit", "An active customer can eat the margin"],
          ["The model’s price doesn’t matter", "Calculate at today’s model price"],
        ],
      },
      p: [
        "If you lose money on one customer, every new customer increases the loss. For an AI product this is especially dangerous: costs grow with how much the customer works.",
        "This lesson is about calculating the economics of one customer, proving demand with actions rather than words, and presenting the project in 3 minutes.",
      ],
      rule: "Unit economics first, then growth. Scaling a loss-making model means losing money faster.",
      example:
        "According to The Wall Street Journal (2023), the AI coding assistant GitHub Copilot, priced at $10 a month, lost on average more than $20 per user, and the most active users cost up to $80. An unlimited subscription to an AI product is a risk even for Microsoft.",
    },
    {
      h: "What a unit, COGS, margin, CAC, LTV and traction are",
      figure: {
        kind: "formula",
        title: "The economics of one customer",
        parts: [
          { label: "ARPU", value: "25,000 ₸ a month" },
          { label: "COGS", value: "3,000 ₸" },
          { label: "Margin", value: "88%" },
          { label: "CAC", value: "60,000 ₸" },
          { label: "LTV / CAC", value: "4.4" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: do you earn money on every customer, and is there real demand? Illustrative exchange rate: 500 ₸ to $1.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Unit",
            "The unit you earn on: a customer per month",
            "To calculate the economics step by step",
          ],
          ["COGS", "Direct costs per customer", "Model requests, hosting, support"],
          [
            "Gross margin",
            "The share of revenue left after direct costs",
            "How much remains for growth",
          ],
          [
            "CAC / LTV",
            "Cost of acquiring a customer / customer lifetime value",
            "Whether acquisition pays off",
          ],
          ["Traction", "Confirmed signs of demand", "Proving demand with actions"],
          ["Moat", "Protection from copying", "Why you can’t be copied over a weekend"],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "Costs", result: "A customer’s COGS", tag: "10 min" },
          { title: "Margin and LTV", result: "Including an active customer", tag: "15 min" },
          { title: "Demand", result: "A rung and the next step", tag: "5 min" },
          { title: "Pitch deck", result: "10–12 slides", tag: "20 min" },
          { title: "Presentation", result: "3 minutes and feedback", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you calculate the economics, check demand and build a pitch. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Calculate the COGS of a task and of a customer",
            "10 minutes",
            "Costs per customer",
          ],
          [
            "2",
            "Set a price; calculate margin, CAC and LTV",
            "15 minutes",
            "A unit economics table",
          ],
          [
            "3",
            "Find your rung of demand and your protection from copying",
            "5 minutes",
            "A plan for the next rung",
          ],
          ["4", "Build a pitch deck", "20 minutes", "10–12 slides"],
          ["5", "Present in 3 minutes", "10 minutes", "Feedback and revisions"],
        ],
      },
      rule: "The model’s price changes. Record the source and the date for every request cost.",
    },
    {
      h: "Step 1. Calculate the costs per customer",
      figure: {
        kind: "equation",
        title: "A customer’s COGS in the case",
        items: [
          { value: "52", label: "sets a month" },
          { value: "40 ₸", label: "model requests per set ($0.08)" },
          { value: "920 ₸", label: "hosting and support" },
          { value: "3,000 ₸", label: "COGS a month" },
        ],
        ops: ["×", "+", "="],
      },
      p: [
        "Why: the unit is what you earn on — here, one customer per month. If you lose on one unit, growth only increases the loss. Illustrative exchange rate: 500 ₸ to $1.",
      ],
      table: {
        head: ["Indicator", "How to calculate", "In the course case"],
        rows: [
          ["Revenue (ARPU)", "How much a customer pays a month", "25,000 ₸"],
          [
            "COGS",
            "Direct costs per customer per month",
            "52 sets × $0.08 × 500 ₸ = 2,080 ₸, plus hosting and support 920 ₸ = 3,000 ₸",
          ],
        ],
      },
      rule: "Take the request cost from the provider’s current price list and record the date. In six months it may be different.",
    },
    {
      h: "Step 2. Calculate the margin, CAC and LTV",
      figure: {
        kind: "equation",
        title: "LTV / CAC in the case (benchmark: at least 3)",
        items: [
          { value: "264,000 ₸", label: "LTV: 25,000 × 0.88 × 12" },
          { value: "60,000 ₸", label: "CAC" },
          { value: "4.4", label: "pays off with room to spare" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Why: the margin shows how much is left from each customer, and LTV / CAC shows whether acquiring a customer pays off.",
      ],
      table: {
        head: ["Indicator", "How to calculate", "In the course case"],
        rows: [
          ["Gross margin", "(revenue − COGS) / revenue", "(25,000 − 3,000) / 25,000 = 88%"],
          ["CAC", "The cost of acquiring one customer", "60,000 ₸: meetings, demos, advertising"],
          ["LTV", "ARPU × margin × lifetime in months", "25,000 × 0.88 × 12 = 264,000 ₸"],
          ["LTV / CAC", "Benchmark: at least 3", "264,000 / 60,000 = 4.4"],
          ["CAC payback", "CAC / (ARPU × margin)", "60,000 / 22,000 ≈ 2.7 months"],
        ],
      },
      rule: "State your assumptions: where the 12-month lifetime and the 60,000 ₸ CAC come from. Until there are sales, these are estimates, not facts.",
    },
    {
      h: "Step 2. Check your most active customer",
      figure: {
        kind: "bars",
        title: "Margin at a price of 25,000 ₸, %",
        groups: [
          {
            label: "Sets a month",
            bars: [
              { label: "Typical: 52", value: 88 },
              { label: "Active: 200", value: 64, accent: true },
              { label: "Extreme case: 500", value: 16, accent: true },
            ],
          },
        ],
      },
      p: [
        "Why: in ordinary software a new customer costs almost nothing. Here every model call is a variable cost, so with a subscription the margin depends on how much the customer works.",
      ],
      table: {
        head: ["Customer at a price of 25,000 ₸", "Sets a month", "COGS", "Margin"],
        rows: [
          ["Typical", "52", "3,000 ₸", "88%"],
          ["Active", "200", "8,920 ₸", "64%"],
          ["Extreme case", "500", "20,920 ₸", "16%"],
        ],
      },
      rule: "Put limits in the plan and track costs per customer. Calculate at today’s model price, not a future one.",
    },
    {
      h: "Step 3. Find your rung of demand",
      figure: {
        kind: "stages",
        title: "The ladder of evidence of demand in the case",
        here: "The case now",
        current: 3,
        items: [
          { title: "Interviews", text: "Talked about the problem" },
          { title: "Waiting list", text: "Left their contact details" },
          { title: "LOI", text: "Ready in writing to try it" },
          { title: "Pilot", text: "Using it; a paid one is stronger" },
          { title: "Repeat payment", text: "Paid and came back" },
        ],
      },
      p: [
        "Why: traction means confirmed signs of demand. Each next rung costs the customer more, so it says more about demand.",
      ],
      table: {
        head: ["Rung", "What it is", "Signal strength", "In the course case"],
        rows: [
          ["Interviews", "Talked about the problem", "Weak", "12 teachers and 3 buyers"],
          ["Waiting list", "Left their contact details", "Weak", "30 sign-ups"],
          [
            "Letter of intent (LOI)",
            "Ready in writing to try it, usually with no obligation to buy",
            "Medium",
            "3 schools",
          ],
          [
            "Pilot",
            "Using it on their own tasks; a paid pilot is stronger than a free one",
            "Strong",
            "1 paid pilot",
          ],
          [
            "Prepayment and repeat purchase",
            "Paid and came back",
            "Strongest",
            "A renewal a month later",
          ],
        ],
      },
      rule: "What counts is what people did, not what they said.",
    },
    {
      h: "Step 3. Name your protection from copying",
      figure: {
        kind: "cards",
        title: "What is hard to copy in the case",
        items: [
          {
            title: "Licensed data",
            text: "De-identified examples from partners",
            note: "Others don’t have them",
          },
          {
            title: "Domain rules",
            text: "A library of error maps",
            note: "Takes knowledge and time",
          },
          { title: "Integrations", text: "The electronic gradebook", note: "Hard to leave" },
          { title: "Team", text: "A teacher on the team", note: "Customers’ trust" },
        ],
      },
      p: [
        "Why: a moat is what stops you being copied over a weekend. “We have the best prompt” is no protection: it is easy to replicate, and a new model can make it unnecessary.",
      ],
      table: {
        head: ["Protection", "Why it works", "In the course case"],
        rows: [
          [
            "Licensed data",
            "Others don’t have it and can’t simply collect it",
            "De-identified examples from partners",
          ],
          ["Domain rules", "They take knowledge and time", "A library of error maps by topic"],
          [
            "Integrations",
            "Hard to leave when everything is connected",
            "A connection to the electronic gradebook",
          ],
          ["Team experience", "Trust and understanding of the customer", "A teacher on the team"],
        ],
      },
    },
    {
      h: "Step 4. Build a 3-minute pitch deck",
      figure: {
        kind: "timeline",
        title: "A 180-second pitch",
        unit: "sec",
        items: [
          { from: 0, to: 25, label: "Problem" },
          { from: 25, to: 50, label: "Solution and difference" },
          { from: 50, to: 75, label: "Market and model" },
          { from: 75, to: 110, label: "Traction" },
          { from: 110, to: 135, label: "Competitors and team" },
          { from: 135, to: 165, label: "Plan" },
          { from: 165, to: 180, label: "The ask" },
        ],
      },
      p: [
        "Why: a defence proves that you understand the project. A pitch explains why it is worth investing in. Almost everything is already in your materials.",
      ],
      table: {
        head: ["Slide", "The listener’s question", "What to take from the course"],
        rows: [
          ["Problem", "Who loses how much?", "The Problem Passport"],
          ["Solution", "What do you do?", "The prototype, the demo"],
          ["Difference", "Why not the analogues?", "The novelty statement"],
          ["Market", "How big is it?", "TAM/SAM/SOM"],
          ["Model", "How do you make money?", "Canvas, unit economics"],
          ["Traction", "Is there real demand?", "The evidence ladder, the pilot"],
          ["Competitors", "What are you compared with?", "The analogue matrix"],
          ["Team", "Why you?", "Roles and experience"],
          ["Plan", "What’s next?", "The 90-day plan"],
          ["The ask", "How much do you need, and for what?", "The budget"],
        ],
      },
      rule: "Keep to 3 minutes. If you can’t explain the project in that time, you haven’t yet decided what matters most in it.",
    },
    {
      h: "Step 4. Agree within the team and find support",
      figure: {
        kind: "outcomes",
        title: "What you pay for support",
        items: [
          {
            title: "Grant",
            text: "Money without giving up equity, but strict reporting",
            tone: "go",
          },
          {
            title: "Accelerator, incubator",
            text: "Mentors and customers, sometimes equity",
            tone: "change",
          },
          {
            title: "Investor",
            text: "Money and connections for equity and influence",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: disputes over equity destroy more teams than competitors do. Agree in writing before the first money arrives: shares, roles and what happens if someone leaves.",
        "Vesting means a founder receives their share gradually, often over 4 years with a first year in which nothing vests. It protects the project from a partner leaving with a large share.",
      ],
      table: {
        head: ["Support", "What it gives", "What it asks", "Where to look in Kazakhstan"],
        rows: [
          [
            "Incubator",
            "Mentors at an early stage",
            "Time, sometimes equity",
            "University incubators",
          ],
          [
            "Accelerator",
            "An intensive programme, access to customers",
            "Often equity",
            "Astana Hub programmes",
          ],
          [
            "Technology park",
            "Infrastructure, status, tax benefits",
            "Meeting the criteria, reporting",
            "Astana Hub",
          ],
          [
            "Grant",
            "Money without giving up equity",
            "Strict requirements, reporting",
            "QazInnovations, the Science Fund (lesson 18)",
          ],
          [
            "Investor",
            "Money and connections",
            "Equity and influence",
            "Business angels, venture funds",
          ],
        ],
      },
    },
    {
      h: "Step 5. Present in 3 minutes and collect feedback",
      figure: {
        kind: "chain",
        title: "Rehearsing the pitch",
        start: "First run-through",
        end: "The pitch is ready",
        items: [
          "A 3-minute timer",
          "Listeners’ questions",
          "The weak spot goes into revision",
          "Second run-through",
        ],
      },
      p: [
        "Why: a pitch can only be tested out loud. On the first run-through almost everyone runs over time and forgets the ask.",
      ],
      list: [
        "Start a timer and don’t go over 3 minutes.",
        "Ask the listeners to write down what they remembered. If they didn’t remember the main point, shift the emphasis.",
        "Write down all the questions: each is a candidate for a slide or a backup answer.",
        "Run the pitch past the “sceptical investor” prompt and work through the 3 most awkward questions.",
      ],
      rule: "The last slide is the ask: how much you need, and for what. Without it the pitch ends in nothing.",
    },
  ],
  terms: [
    ["Unit", "The unit on which the economics is calculated: a customer or a task"],
    ["ARPU", "Average revenue per customer for a period"],
    ["COGS", "Direct costs per unit"],
    ["Gross margin", "The share of revenue left after direct costs"],
    ["CAC / LTV", "Cost of acquiring a customer / customer lifetime value"],
    ["Traction", "Confirmed signs of demand"],
    ["LOI", "Letter of intent"],
    ["Moat", "Protection from copying"],
    ["Vesting", "Receiving a share gradually"],
  ],
  templates: [
    {
      name: "Unit economics table",
      body: "Price per month: [ARPU]\nTasks per customer per month: [N]\nCost per task: [amount, source of the price and date]\nOther direct costs: [amount]\nCOGS: [amount]\nMargin: (ARPU − COGS) / ARPU = [%]\nCAC: [amount and what it consists of]\nCustomer lifetime: [months, where the estimate comes from]\nLTV: ARPU × margin × lifetime = [amount]\nLTV / CAC: [number]\nMargin for the most active customer: [%]",
    },
    {
      name: "Demand ladder",
      body: "Interviews → waiting list → LOI → pilot → prepayment and repeat purchase",
    },
    {
      name: "Letter of intent (LOI)",
      body: "[Company name] is interested in using [product] for [task]. We are ready to run a pilot from [date] on the following terms: [terms]. Indicative price: [amount]. This letter is not a contract and creates no payment obligations.\n[Position, signature, date]",
    },
    {
      name: "Pitch deck (10–12 slides)",
      body: "Problem, solution, difference, market, model, traction, competitors, team, plan, the ask",
    },
    {
      name: "Prompt: a sceptical investor",
      body: "You are a sceptical investor. Here is the pitch: [key points] and the unit economics: [table].\nRecalculate the figures. Ask 10 awkward questions about the market, the margin, demand and protection from copying. Point out which claims aren’t backed by facts. Ask one at a time and wait for my answer.",
    },
  ],
  practice: {
    title: "Economics and pitch",
    minutes: 60,
    steps: [
      "Step 1. Calculate the COGS of one task and of one customer per month. (10 min)",
      "Step 2. Set a price, calculate the margin, estimate CAC and LTV. Check your most active customer. (15 min)",
      "Step 3. Mark which rung of the demand ladder you are on now and plan the next one. (5 min)",
      "Step 4. Build a pitch deck of 10–12 slides. (20 min)",
      "Step 5. Present in 3 minutes and get feedback. (10 min)",
    ],
    deliverable: "A unit economics table + a pitch deck + a plan for the next rung of demand.",
  },
  homework: [
    "Step 3. Get at least 1 LOI or a sign-up on the waiting list. That is your evidence of demand.",
    "Step 4. Write down your agreements within the team: shares, roles, what happens if a partner leaves.",
  ],
  checklist: [
    "The request cost has the source of the price and the date.",
    "Margin, CAC and LTV are calculated, and the assumptions are stated.",
    "The margin for the most active customer has been checked.",
    "The current rung of demand is stated, with confirmation and a next step.",
    "The pitch deck has 10–12 slides, and the talk fits into 3 minutes.",
    "The ask says how much is needed, and for what.",
  ],
  mistakes: [
    "Calculating only for the average customer. The most active one may be loss-making.",
    "Calling interviews and praise evidence of demand.",
    "Treating “the best prompt” as protection from competitors.",
    "Not counting the cost of acquiring a customer.",
    "Putting off agreements about shares until money appears.",
  ],
  quiz: [
    {
      q: "Revenue is $10 and COGS is $2. What is the gross margin?",
      options: ["20%", "8%", "80%"],
      correct: 2,
      why: "(10 − 2) / 10 = 80%.",
    },
    {
      q: "ARPU is 25,000 ₸, the margin 80%, the lifetime 10 months. What is the LTV?",
      options: ["200,000 ₸", "250,000 ₸", "20,000 ₸"],
      correct: 0,
      why: "25,000 × 0.8 × 10 = 200,000 ₸.",
    },
    {
      q: "A subscription has an 88% margin on average, but one customer makes 10 times more requests. What do you do?",
      options: [
        "Nothing: only the average matters",
        "Introduce limits and track costs per customer",
        "Disconnect that customer at once",
      ],
      correct: 1,
      why: "Every request costs money, so an active customer can eat the whole margin.",
    },
    {
      q: "Which evidence of demand is the strongest?",
      options: [
        "10 enthusiastic reviews in interviews",
        "30 sign-ups on the waiting list",
        "A customer paid and renewed the subscription",
      ],
      correct: 2,
      why: "What counts is what people did and paid for.",
    },
    {
      q: "Which of these is real protection from competitors?",
      options: [
        "A library of rules and licensed data that are hard to collect",
        "The best prompt on the market",
        "The newest model from a major provider",
      ],
      correct: 0,
      why: "A prompt is easy to replicate, and the model is available to everyone. Data and domain knowledge are hard to copy.",
    },
    {
      q: "What is vesting for?",
      options: [
        "To lower taxes",
        "So that a partner who leaves after a month doesn’t take a large share",
        "To get investment faster",
      ],
      correct: 1,
      why: "The share vests gradually, so it protects the project and the remaining founders.",
    },
  ],
};
