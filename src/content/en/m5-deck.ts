import type { DeckSlide } from "../types";

const MARKET = "Lesson 16";
const ECONOMY = "Lesson 17";
const LAUNCH = "Lesson 18";

export const m5Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M5 · Module summary",
    title: "From a tested prototype to a business people pay for",
    lead: "The startup track: who the buyer is, how much can be earned, whether there is real demand, who owns the rights and what to do in 90 days. Three lessons and the same case: a subscription for private schools.",
    route: [
      {
        label: MARKET,
        title: "Customer and market",
        text: "Who will pay, and how many such customers are there?",
      },
      { label: ECONOMY, title: "Economics and pitch", text: "Do we earn money on every customer?" },
      {
        label: LAUNCH,
        title: "Commercialisation and plan",
        text: "How do you reach the market under Kazakhstan’s rules?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Lesson 16 · Theory",
    title: "The person who pays isn’t the one who uses it",
    hook: {
      value: "35%",
      text: "of failed startups said the reason was that the market didn’t need their product",
      source: "CB Insights, 111 startups, 2021",
    },
    ideas: [
      { term: "User ≠ buyer", text: "The teacher uses it, the principal pays. Interview both." },
      {
        term: "Value in money",
        text: "65,000 ₸ of benefit a month against a price of 25,000 ₸: the customer comes out ahead.",
      },
      {
        term: "A bottom-up market",
        text: "Customers × price × frequency, with sources — not “1% of billions”.",
      },
    ],
    next: "In the practice you’ll fill in a Lean Canvas and estimate your project’s market.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Lesson 16 · Practice and example",
    title: "Put together a Lean Canvas and estimate the market",
    result: "A Lean Canvas with marks, TAM/SAM/SOM with sources and questions for the buyer",
    steps: [
      {
        title: "Roles and segment",
        text: "User, buyer, influencer; the first segment by three signs.",
      },
      { title: "Canvas", text: "9 blocks; mark what the M1 and M3 data confirms." },
      {
        title: "Market and interviews",
        text: "A bottom-up estimate and 3 interviews with buyers.",
      },
    ],
    example: {
      text: "In the case the SOM is 75 schools, 22.5 m ₸ a year. That is a small business, not a venture, and this honest conclusion tells you what money to look for.",
      wrong: "“How much would you pay for such a service?”",
      right: "“Which similar tool did you buy most recently, and from which budget?”",
    },
    next: "Lesson 17: calculate the economics of one customer and build a pitch.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Lesson 17 · Theory",
    title: "Every request to the model costs money",
    hook: {
      value: "$20",
      text: "was lost on average per user by an AI coding assistant priced at $10 a month",
      source: "The Wall Street Journal on GitHub Copilot, 2023",
    },
    ideas: [
      {
        term: "Unit economics",
        text: "COGS 3,000 ₸, margin 88%, LTV / CAC = 4.4 — but check your most active customer.",
      },
      {
        term: "The demand ladder",
        text: "Interviews → waiting list → LOI → pilot → repeat payment. Actions are what count.",
      },
      {
        term: "A 3-minute pitch",
        text: "10–12 slides from the course materials, with the ask at the end.",
      },
    ],
    next: "In the practice you’ll calculate your product’s economics and rehearse the pitch.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Lesson 17 · Practice and example",
    title: "Calculate the economics and present in 3 minutes",
    result: "A unit economics table, a rung of demand and a pitch deck of 10–12 slides",
    steps: [
      {
        title: "COGS and margin",
        text: "A dated request price; the margin for a typical and for the most active customer.",
      },
      { title: "Demand and protection", text: "Your rung on the ladder and what is hard to copy." },
      { title: "Pitch", text: "10–12 slides, 3 minutes, the ask at the end." },
    ],
    example: {
      text: "In the case a customer with 500 sets a month leaves a 16% margin instead of 88%. That is why the subscription has a limit on sets.",
      wrong: "“Our protection is the best prompt”",
      right: "“Our protection is a library of error maps and a teacher on the team”",
    },
    next: "Lesson 18: rights, support programmes and a 90-day plan.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Lesson 18 · Theory",
    title: "The road to market is checked against criteria",
    hook: {
      value: "TRL 6",
      text: "is the minimum readiness level for a state commercialisation grant in the 2026–2028 competition",
      source: "Science Fund, Kazakhstan",
    },
    ideas: [
      {
        term: "Commercialisation method",
        text: "A licence, an assignment, a startup or in-house production (Law No. 103-VIII).",
      },
      {
        term: "8 expert-review criteria",
        text: "Scores from 1 to 9 show the project’s weak spots.",
      },
      {
        term: "A plan with a stop rule",
        text: "90 days; every period has a metric, a budget and a stop criterion.",
      },
    ],
    next: "In the practice you’ll put together your project’s launch passport.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Lesson 18 · Practice and example",
    title: "Put together a launch passport",
    result:
      "A criteria self-assessment, a rights register, an application passport and a 90-day plan",
    steps: [
      {
        title: "Route and TRL",
        text: "A commercialisation method and an honestly confirmed level.",
      },
      { title: "Criteria and rights", text: "8 scores with confirmation and a rights register." },
      {
        title: "Programme and plan",
        text: "Requirements with links, and 90 days with stop criteria.",
      },
    ],
    example: {
      text: "In the case the weakest areas are co-financing and the financial plan. So the first 30 days go on a partner, letters of intent and a budget, not on an application for a big grant.",
      wrong: "“Let’s apply for a state grant of up to 250 m ₸ straight away”",
      right: "“Let’s start with the commercialisation centre and a paid pilot”",
    },
    next: "The course is complete: ahead lie a pilot, the first customers and the next TRL.",
    robot: "trophy",
  },
];
