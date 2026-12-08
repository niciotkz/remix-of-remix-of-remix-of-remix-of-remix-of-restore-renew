import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m5-l1",
  num: 16,
  title: "Customer, market, business model",
  hours: 2,
  goal: "Understand who pays, how many of them there are and for what.",
  outcome: "A Lean Canvas and a bottom-up TAM/SAM/SOM estimate.",
  theory: [
    {
      h: "Why this lesson: why a good product doesn’t sell itself",
      figure: {
        kind: "stages",
        title: "Where you are on the project’s path",
        here: "You are here",
        current: 2,
        items: [
          { title: "Prototype", text: "M2: it works" },
          { title: "Pilot", text: "M3: it helps people" },
          { title: "Market", text: "M5: who will pay, and how much" },
          { title: "Launch", text: "M5: economics, rights, plan" },
        ],
      },
      p: [
        "The pilot proved that the prototype helps teachers. But the person who pays is often not the one who uses it, and they pay only when the benefit outweighs the price and the hassle. This lesson is about finding that person, counting how many such people there are and putting a business model on one page.",
        "An honest conclusion that “the market is small” is a result too: it tells you what money to look for, and whether to look for it at all.",
      ],
      table: {
        head: ["Kind", "Goal", "How it grows", "In the course case"],
        rows: [
          [
            "Course project",
            "Test the hypothesis and defend the work",
            "Doesn’t have to grow",
            "A prototype for the course",
          ],
          [
            "Small business",
            "A steady income from a known model",
            "Along with the number of people",
            "Setting up the agent for private schools",
          ],
          [
            "Startup",
            "Find a model that can scale",
            "Income grows faster than costs",
            "A subscription for schools",
          ],
        ],
      },
      rule: "A course project may never become a startup. That’s normal: first check whether anyone will pay.",
      example:
        "CB Insights analysed 111 failed startups: 35% named as a reason that the market didn’t need their product (2021). It is the second most common reason after running out of money. It is tested on paper and in conversations, long before money is spent.",
    },
    {
      h: "What a buyer, a segment, TAM/SAM/SOM and a Lean Canvas are",
      figure: {
        kind: "formula",
        title: "What a business model is assembled from",
        parts: [
          { label: "Buyer", value: "Who decides and pays" },
          { label: "Segment", value: "Whom to start with" },
          { label: "Value", value: "Benefit in money" },
          { label: "Market", value: "Customers × price × frequency" },
          { label: "Canvas", value: "Everything on one page" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: who will pay, how many such customers there are and why it pays them to pay.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Startup",
            "A temporary organisation searching for a scalable model (Steve Blank)",
            "To tell it apart from a small business",
          ],
          ["Buyer", "Who makes the decision and pays", "The user often doesn’t pay"],
          [
            "First segment",
            "The group of customers you start with",
            "You can’t sell to everyone at once",
          ],
          [
            "Value proposition",
            "The benefit to the customer, in numbers",
            "Links the price to the benefit",
          ],
          [
            "TAM / SAM / SOM",
            "The whole market / the serviceable one / the obtainable one",
            "To understand the size of the opportunity",
          ],
          ["Lean Canvas", "A business model on one page", "To see all the hypotheses at once"],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "Roles", result: "User, buyer, influencer", tag: "10 min" },
          { title: "First segment", result: "Pain, budget, access", tag: "5 min" },
          { title: "Lean Canvas", result: "9 blocks with marks", tag: "20 min" },
          { title: "Market", result: "TAM/SAM/SOM with sources", tag: "15 min" },
          { title: "Interviews", result: "Questions for the buyer", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you put together a business model and prepare a conversation with the buyer. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          ["1", "Separate the user, the buyer and the influencer", "10 minutes", "A map of roles"],
          ["2", "Choose the first segment", "5 minutes", "One segment with a rationale"],
          [
            "3",
            "Formulate the value and fill in the Lean Canvas",
            "20 minutes",
            "A canvas with marks",
          ],
          ["4", "Estimate the market bottom-up", "15 minutes", "TAM/SAM/SOM with sources"],
          ["5", "Prepare questions for the buyer", "10 minutes", "An interview script"],
        ],
      },
      rule: "Every number in the model is a hypothesis until interviews, statistics or a payment confirm it.",
    },
    {
      h: "Step 1. Separate the user from the buyer",
      figure: {
        kind: "cards",
        title: "Three roles around the product in the case",
        items: [
          { title: "User", text: "Does it save time, is it convenient", note: "A maths teacher" },
          { title: "Buyer", text: "Will it pay off", note: "The school principal" },
          { title: "Influencer", text: "Are there any risks", note: "The deputy head" },
        ],
      },
      p: [
        "Why: a doctor uses it, the clinic pays. A student uses it, the university pays. These are different people with different questions, so interview both.",
      ],
      table: {
        head: ["Role", "What matters", "What to ask", "In the course case"],
        rows: [
          [
            "User",
            "Does it save time, is it convenient",
            "“How did you do this the last time?”",
            "A maths teacher",
          ],
          [
            "Buyer",
            "Will it pay off",
            "“How did you buy a similar tool? Who decided, and from which budget?”",
            "The school principal",
          ],
          [
            "Influencer",
            "Are there any risks",
            "“What do you check before connecting a new service?”",
            "The deputy head",
          ],
        ],
      },
      rule: "Don’t ask “How much would you pay?”. Ask how much they already pay for something similar and how the decision was made.",
    },
    {
      h: "Step 2. Choose the first segment",
      figure: {
        kind: "matrix",
        title: "The first segment in the case",
        head: ["Segment", "Acute pain", "Has a budget", "Easy to reach"],
        rows: [
          { name: "School and lyceum networks", cells: ["+", "+", "−"] },
          { name: "Private schools and centres with 1–3 teachers", cells: ["+", "+", "+"] },
          { name: "Private tutors", cells: ["±", "−", "+"] },
        ],
        legend: "+ yes · ± partly · − no. You start where all three are a yes.",
      },
      p: [
        "Why: you can’t start with everyone at once. Choose the first segment by three signs: the pain is acute, there is a budget, and the people can be reached.",
      ],
      table: {
        head: ["Segment", "Pain", "Budget", "Access", "Conclusion"],
        rows: [
          [
            "School and lyceum networks",
            "High",
            "Large",
            "Hard: long procurement, their own IT departments",
            "Later",
          ],
          [
            "Private schools and learning centres with 1–3 maths teachers",
            "High",
            "Yes",
            "Easy: through teachers you know",
            "Start here",
          ],
          ["Private tutors", "Medium", "Small", "Easy", "Possible later"],
        ],
      },
    },
    {
      h: "Step 3. Express the value in money",
      figure: {
        kind: "equation",
        title: "The benefit to a private school per month",
        items: [
          { value: "15 min", label: "saved per set" },
          { value: "52", label: "sets a month" },
          { value: "5,000 ₸", label: "a teacher’s hourly rate" },
          { value: "65,000 ₸", label: "benefit a month" },
        ],
        ops: ["×", "×", "="],
      },
      p: [
        "Why: value is expressed as a benefit to the customer, not as features. The price must be noticeably lower than that benefit, otherwise there’s no reason to buy.",
      ],
      example:
        "For private schools where a teacher reviews solutions by hand, the agent cuts the review of a set from 43 to 28 minutes and, unlike general AI chats, doesn’t send students’ names outside. Benefit: 15 minutes × 52 sets a month = 13 hours; 13 × 5,000 ₸ = 65,000 ₸ a month. A price of 25,000 ₸ leaves the customer better off.",
      rule: "The value proposition formula: for [segment] who have [problem], [product] gives [benefit in numbers], unlike [alternative].",
    },
    {
      h: "Step 3. Decide how to charge",
      figure: {
        kind: "matrix",
        title: "Payment models for an AI product",
        head: ["Model", "Predictable income", "Protects the margin", "Fast sales"],
        rows: [
          { name: "Subscription", cells: ["+", "±", "+"] },
          { name: "Pay per use", cells: ["−", "+", "+"] },
          { name: "Organisation licence", cells: ["+", "±", "−"] },
          { name: "Implementation", cells: ["±", "+", "−"] },
          { name: "Freemium", cells: ["−", "−", "+"] },
        ],
        legend: "+ yes · ± depends on limits and the contract · − no.",
      },
      p: [
        "Why: in ordinary software a new customer costs almost nothing, but in an AI product every request to the model costs money. The payment model decides who pays for those requests.",
      ],
      table: {
        head: ["Model", "How they pay", "When it fits", "Risk for an AI product"],
        rows: [
          [
            "Subscription",
            "A fixed amount every month",
            "The task is regular",
            "An active customer eats the margin: limits are needed",
          ],
          [
            "Pay per use",
            "Per set of works or per request",
            "The task is irregular",
            "Income is hard to predict",
          ],
          [
            "Organisation licence",
            "The organisation pays for everyone",
            "The buyer is a university or a company",
            "Long sales cycles",
          ],
          [
            "Implementation",
            "One-off for setup, plus support",
            "Every customer is special",
            "Scales poorly",
          ],
          [
            "Freemium",
            "The basics free, the rest paid",
            "Very many users",
            "Every free request to the model costs money",
          ],
        ],
      },
    },
    {
      h: "Step 3. Fill in the Lean Canvas and mark what is confirmed",
      figure: {
        kind: "matrix",
        title: "The case’s Lean Canvas: what the data confirms",
        head: ["Block", "Confirmed"],
        rows: [
          { name: "Problem", cells: ["+"] },
          { name: "Segments", cells: ["±"] },
          { name: "Value proposition", cells: ["+"] },
          { name: "Solution", cells: ["+"] },
          { name: "Channels", cells: ["?"] },
          { name: "Revenue", cells: ["?"] },
          { name: "Costs", cells: ["±"] },
          { name: "Key metrics", cells: ["±"] },
          { name: "Unfair advantage", cells: ["?"] },
        ],
        legend:
          "+ data from M1 and M3 · ± partly · ? still a hypothesis. The “?” questions go into the buyer interviews.",
      },
      p: [
        "Why: a business model on one page. It is a set of hypotheses, so mark what the M1 and M3 data has confirmed and what it hasn’t yet.",
      ],
      table: {
        head: ["Block", "Question", "In the course case"],
        rows: [
          [
            "Problem",
            "What are the 3 main problems?",
            "Time spent reviewing, misses, the work can’t be pasted into a chat",
          ],
          [
            "Segments",
            "Who are the first customers?",
            "Private schools and learning centres with 1–3 maths teachers",
          ],
          [
            "Value proposition",
            "Why you?",
            "Review against the error map without sending students’ names outside",
          ],
          [
            "Solution",
            "What are the 3 main features?",
            "De-identification, review, a table with quotes and the next step",
          ],
          [
            "Channels",
            "How do you reach customers?",
            "Teachers you know, subject chats, conferences",
          ],
          ["Revenue", "How and how much do they pay?", "A subscription of 25,000 ₸ a month"],
          [
            "Costs",
            "Where does the money go?",
            "Requests to the model, hosting, customer acquisition",
          ],
          ["Key metrics", "How do you know you’re growing?", "Active schools, sets per week"],
          [
            "Unfair advantage",
            "What is hard to copy?",
            "A library of error maps by topic, teachers’ trust",
          ],
        ],
      },
    },
    {
      h: "Step 4. Estimate the market bottom-up",
      figure: {
        kind: "funnel",
        title: "The case’s market in schools (each × 25,000 ₸ × 12)",
        items: [
          { value: 8000, label: "TAM: all schools — 2.4 bn ₸" },
          { value: 1500, label: "SAM: private ones in Almaty and Astana — 450 m ₸" },
          { value: 75, label: "SOM: in 1–3 years — 22.5 m ₸" },
        ],
      },
      p: [
        "Why: calculate it like this: number of customers × price × frequency. A phrase like “1% of a $10 billion market” proves nothing: that way you can get any figure you like.",
      ],
      table: {
        head: ["Level", "What it is", "Calculation in the case", "Total per year"],
        rows: [
          ["TAM", "The whole market", "8,000 schools × 25,000 ₸ × 12 months", "2.4 bn ₸"],
          [
            "SAM",
            "The segment you can serve",
            "1,500 private schools and learning centres in Almaty and Astana × 25,000 ₸ × 12",
            "450 m ₸",
          ],
          [
            "SOM",
            "The share you can realistically win in 1–3 years",
            "75 schools (5% of SAM) × 25,000 ₸ × 12",
            "22.5 m ₸",
          ],
        ],
      },
      rule: "Every number needs a source: the Bureau of National Statistics, an industry association, your interviews. Mark the estimates.",
      example:
        "22.5 m ₸ a year is a small business, not a company for a venture fund. That conclusion is useful: it tells you what money to look for, and whether to look for it at all.",
    },
    {
      h: "Step 5. Prepare the buyer interview",
      figure: {
        kind: "contrast",
        title: "Questions for the buyer",
        bad: "Bad question",
        good: "Good question",
        rows: [
          ["How much would you pay?", "How much do you pay for something similar now?"],
          ["Would you like a subscription?", "Which tool did you buy most recently?"],
          ["Will you use it?", "Who decided, and who could have blocked it?"],
        ],
      },
      p: [
        "Why: a buyer will politely promise anything. Past purchases and budgets tell the truth. It is the same Mom Test rule as in M1, only for the person who pays.",
      ],
      list: [
        "How do you solve this problem now, and what does it cost?",
        "Which similar tool did you buy most recently?",
        "Who made the decision, and who could have blocked it?",
        "From which budget did you pay, and how long did the purchase take?",
        "What did you check before connecting it?",
      ],
      rule: "The goal of the first interviews is not to sell but to understand how buying works here. A sale without that understanding will fall through at procurement.",
    },
  ],
  terms: [
    ["Startup", "A temporary organisation searching for a repeatable and scalable business model"],
    ["Buyer", "The person who makes the decision and pays; may not be the user"],
    ["TAM / SAM / SOM", "The whole market / the serviceable one / the obtainable one"],
    ["Bottom-up estimate", "Number of customers × price × frequency, with sources"],
    ["Value proposition", "What benefit the product gives, and to whom"],
    ["Lean Canvas", "A business model on one page"],
    ["Freemium", "A basic version free, an extended one for a fee"],
  ],
  templates: [
    {
      name: "Value proposition",
      body: "For [segment] who have [problem], [product] gives [benefit in numbers], unlike [alternative].",
    },
    {
      name: "Market estimate",
      body: "TAM: [all customers] × [price] × [frequency] = [total]\nSAM: [reachable customers] × [price] × [frequency] = [total]\nSOM: [realistic share in 1–3 years] × [price] × [frequency] = [total]\nSource of each number: [link or interview, date]",
    },
    {
      name: "Questions for the buyer",
      body: "1. How do you solve this problem now, and what does it cost?\n2. Which similar tool did you buy most recently?\n3. Who made the decision, and who could have blocked it?\n4. From which budget did you pay?\n5. How long did the purchase take?\n6. What did you check before connecting it?\n7. Who else should I talk to?",
    },
    {
      name: "Prompt: critique of the business model",
      body: "Here is a Lean Canvas: [canvas]. Here is the interview data: [de-identified data].\nMark the blocks the data doesn’t confirm. Find where the user and the buyer are mixed up, where the price isn’t linked to the benefit and which numbers need checking. Don’t invent data. Don’t praise; list only the problems.",
    },
  ],
  practice: {
    title: "Canvas and market",
    minutes: 60,
    steps: [
      "Step 1. Separate the user, the buyer and the influencer. Write down what matters to each. (10 min)",
      "Step 2. Choose the first segment by three signs: pain, budget, access. (5 min)",
      "Step 3. Fill in the Lean Canvas, drawing on the M1 and M3 data. Mark what is confirmed. (20 min)",
      "Step 4. Estimate TAM, SAM and SOM bottom-up, with the sources of the numbers. (15 min)",
      "Step 5. Prepare questions for the buyer about the budget and the procurement process. (10 min)",
    ],
    deliverable: "Lean Canvas + a market estimate with sources + questions for the buyer.",
  },
  homework: [
    "Step 5. Hold 3 interviews with buyers about the budget and the procurement process.",
    "Step 3. Update the Canvas: mark what was confirmed and what wasn’t, and recalculate the market.",
  ],
  checklist: [
    "The user and the buyer are named separately.",
    "One first segment is chosen, and it is clear why.",
    "The price is linked to the benefit in numbers.",
    "The market is estimated bottom-up, and every number has a source.",
    "The Canvas marks what the data confirms.",
    "3 interviews with buyers have been held.",
  ],
  mistakes: [
    "Estimating the market as “1% of a big number”. That isn’t a calculation but a hope.",
    "Asking only users. The person who pays is often someone else.",
    "Starting with all segments at once.",
    "Setting a price with no link to the customer’s benefit.",
    "Giving free access without calculating what each request to the model costs.",
  ],
  quiz: [
    {
      q: "What is the right way to estimate a market?",
      options: [
        "1% of the global AI market",
        "Take a figure from a press release",
        "Customers × price × frequency",
      ],
      correct: 2,
      why: "A bottom-up estimate can be checked, and it is honest.",
    },
    {
      q: "60 companies pay 15,000 ₸ a month each. What is the annual income?",
      options: ["10.8 m ₸", "162 m ₸", "900 thousand ₸"],
      correct: 0,
      why: "60 × 15,000 × 12 = 10,800,000 ₸. Check your calculations: it’s easy to be out by an order of magnitude.",
    },
    {
      q: "Students use the service, and the university pays. Whom do you interview?",
      options: [
        "Only the students",
        "Both the students and the decision-makers at the university",
        "Only the rector",
      ],
      correct: 1,
      why: "The user and the buyer judge the product differently, and both affect the sale.",
    },
    {
      q: "Which question for a buyer is better?",
      options: [
        "How much would you pay for such a service?",
        "Would you like such a subscription?",
        "How did you buy a similar tool last time?",
      ],
      correct: 2,
      why: "Past behaviour is more reliable than promises. It is the same Mom Test rule from M1.",
    },
    {
      q: "The benefit to the customer is 65,000 ₸ a month. What price is reasonable?",
      options: [
        "Noticeably lower than the benefit, for example 25,000 ₸",
        "Equal to the benefit: 65,000 ₸",
        "Higher than the benefit: that makes the product more valuable",
      ],
      correct: 0,
      why: "Paying has to be worthwhile for the customer, allowing for the hassle and the risk of switching.",
    },
    {
      q: "What makes a free plan dangerous for an AI product?",
      options: [
        "Nothing: software is copied for free",
        "Every free request to the model costs money",
        "It is banned by the AI law",
      ],
      correct: 1,
      why: "Unlike ordinary software, an AI product has a cost for every request.",
    },
  ],
};
