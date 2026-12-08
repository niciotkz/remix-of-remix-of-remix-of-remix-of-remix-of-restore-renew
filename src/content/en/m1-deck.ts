import type { DeckSlide } from "../types";

export const m1Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M1 · Module summary",
    title: "From a real problem to a testable hypothesis",
    lead: "Projects die more often not because of code but because they solve a problem that doesn’t exist. The module takes you from a real problem to a hypothesis with numbers: three lessons, each with theory, practice and an example from the maths teacher case.",
    route: [
      { label: "Lesson 1", title: "Problem and CustDev", text: "Is there really a problem?" },
      {
        label: "Lesson 2",
        title: "Statement and analogues",
        text: "How do you describe it and how is it solved now?",
      },
      {
        label: "Lesson 3",
        title: "Novelty, rights and hypothesis",
        text: "How are you different and how do you test it?",
      },
      { label: "Result", title: "Problem Passport", text: "10 points, due in week 2" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m1-l1",
    nav: "Lesson 1",
    eyebrow: "Lesson 1 · Theory",
    title: "Why projects miss the mark and what to do about it",
    hook: {
      value: "42%",
      text: "of failed startups named no market need as the reason: the product was built, but people turned out not to need it",
      source: "CB Insights, 101 post-mortems",
    },
    ideas: [
      {
        term: "CustDev",
        text: "Testing a problem on real people before building anything. Steve Blank described the approach: first get out of the office and talk to the people who do this work themselves.",
      },
      {
        term: "A problem, not an idea",
        text: "“An agent for teachers” is an idea. A problem is written so that it can be measured: who → in what situation → what they lose → how much → how often.",
      },
      {
        term: "The Mom Test",
        text: "People are polite: about an idea they will say “great”. So ask about specific cases from the past, not about opinions or the future.",
      },
      {
        term: "5 Whys",
        text: "A complaint is a symptom. Keep asking “why?” until you reach a cause you can influence.",
      },
    ],
    next: "In practice you will find 3 problems, choose one and confirm it in 3 interviews.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l1",
    nav: "Lesson 1",
    eyebrow: "Lesson 1 · Practice and example",
    title: "Find a problem and confirm it with interviews",
    result: "Notes from 3 interviews, a 5 Whys chain, JTBD and a decision whether to go on",
    steps: [
      {
        title: "Write down 3 problems with numbers",
        text: "With one option there is nothing to compare. If there is no exact number, give an estimate and mark it as one.",
      },
      {
        title: "Score them and choose one",
        text: "6 criteria, 0–2 points each. A problem passes from 9 out of 12, with no zeros for data or safety.",
      },
      {
        title: "Hold 3 interviews of 20 minutes",
        text: "With people who do this work themselves. Write quotes down word for word and fill in the notes straight away.",
      },
      {
        title: "Find the cause and decide",
        text: "5 Whys, JTBD and a conclusion: go on, change the wording or drop it.",
      },
    ],
    example: {
      text: "A maths teacher wrote down 3 problems. Marking written solutions scored 10 out of 12: a set of 10 works takes 40 minutes, and there are 12 such sets a week.",
      wrong: "“Would you use an AI agent to mark solutions?”",
      right: "“Tell me how you marked works the last time”",
    },
    next: "Lesson 2: describe the problem in one sentence and find out what you are competing with.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l2",
    nav: "Lesson 2",
    eyebrow: "Lesson 2 · Theory",
    title: "Describe the problem precisely and find out what you are competing with",
    hook: {
      value: "≈$120M",
      text: "raised by Juicero for a $400 juicer. Its packs turned out to be squeezable by hand, and the company closed",
      source: "Bloomberg, 2017",
    },
    ideas: [
      {
        term: "Problem Statement",
        text: "The problem in one sentence: who → when → what gets in the way → consequence. There is no solution in it: no words like “AI”, “agent” or “app”.",
      },
      {
        term: "HMW",
        text: "A “How might we…” question turns the problem into a task with several answers and protects you from the first idea that comes to mind.",
      },
      {
        term: "Analogue",
        text: "Any way the problem is handled now: a ready product, an adapted tool, manual work and even doing nothing. The main competitor is habit.",
      },
      {
        term: "White spot",
        text: "What analogues don’t do or do badly. It counts if it is weak for all of them, matters to people and is within your reach.",
      },
    ],
    next: "In practice you will build the problem card, find analogues and compare them in a matrix.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l2",
    nav: "Lesson 2",
    eyebrow: "Lesson 2 · Practice and example",
    title: "Build the card, compare analogues, find the white spot",
    result: "Problem card, Problem Statement, HMW, analogue matrix and 1–2 white spots",
    steps: [
      {
        title: "Build the problem card",
        text: "All interview findings on one page. Every number has a source.",
      },
      {
        title: "Write the Problem Statement and HMW",
        text: "Check: no solution words, there is a number, the respondent recognises their situation.",
      },
      {
        title: "Find at least 5 analogues of 3 types",
        text: "Search different sources and keep the search log as you go. “No analogues” is not accepted without it.",
      },
      {
        title: "Compare them in a matrix",
        text: "Take the criteria from the interviews. Pick 1–2 white spots and back them with quotes.",
      },
    ],
    example: {
      text: "The case has 6 analogues of 4 types: from an error table in Excel to an AI tutor. Fast options can’t see the cause of an error, and precise ones are slow. The white spot: find the cause quickly and keep students’ names inside.",
      wrong: "“We need an AI agent to check works”",
      right:
        "“The teacher spends about 40 minutes per set and misses the cause of an error in 1 case out of 10”",
    },
    next: "Lesson 3: turn the white spot into novelty and a hypothesis with numbers.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l3",
    nav: "Lesson 3",
    eyebrow: "Lesson 3 · Theory",
    title: "How to prove your solution will work",
    hook: {
      value: "36%",
      text: "of replications gave a significant result, though the originals had one in 97%. One striking result is not yet proof",
      source: "Science, 2015: 100 psychology studies",
    },
    ideas: [
      {
        term: "Novelty",
        text: "A justified difference from the analogues you found that can be tested. “World first” and “we use a neural network” don’t count as novelty.",
      },
      {
        term: "Rights",
        text: "Find out in advance who owns the result and on what terms you take other people’s code, models and data.",
      },
      {
        term: "Baseline",
        text: "The metric’s value before your solution, obtained by measurement. Numbers from interviews are only an estimate by people’s own account.",
      },
      {
        term: "Hypothesis",
        text: "A claim that can be refuted: solution, metric, baseline and target, mechanism, and a failure criterion written down before the experiment.",
      },
    ],
    next: "In practice you will write down the novelty, measure the baseline and assemble the Problem Passport.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l3",
    nav: "Lesson 3",
    eyebrow: "Lesson 3 · Practice and example",
    title: "Write down the novelty, measure the baseline, assemble the Passport",
    result: "Novelty statement, hypothesis, metrics table and a finished Problem Passport",
    steps: [
      {
        title: "Write the novelty statement",
        text: "Use the template: “Unlike [analogues], our solution [difference], which allows [effect]”.",
      },
      {
        title: "Write 3 lines on rights",
        text: "Who owns the result, which third-party components and which data you use.",
      },
      {
        title: "Measure the baseline",
        text: "3 identical tasks, at least 2 participants. Record every value, the mean and the range.",
      },
      {
        title: "Write the hypothesis and assemble the Passport",
        text: "One main metric and 1–2 guardrail metrics. The failure criterion is written as a number and dated.",
      },
    ],
    example: {
      text: "The measurement in the case: 2 teachers, 6 measurements, 43 minutes per set on average. Finding the error and its cause takes 28 minutes. If the agent removes about 60% of that part, 26 minutes remain.",
      wrong: "“The agent will save time”",
      right:
        "“It will cut marking from 43 to 26 minutes with misses no higher than 13%. The hypothesis is wrong if it comes out above 34 minutes”",
    },
    next: "Module result: the Problem Passport, worth 10 points.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Result",
    eyebrow: "Module result",
    title: "Problem Passport: 10 points",
    lead: "A 1–2 page document brings together everything from the three lessons: a proven problem, analogues, novelty and a hypothesis with numbers. Due in week 2.",
    parts: [
      {
        title: "Problem and evidence",
        points: 3,
        text: "Problem Statement, card, at least 3 interviews",
      },
      { title: "Analogues", points: 3, text: "Matrix, search log, white spot" },
      { title: "Novelty and rights", points: 2, text: "Novelty statement, 3 lines on rights" },
      { title: "Hypothesis and metrics", points: 2, text: "Baseline, target, failure criterion" },
    ],
    next: "In M2 you build an agent for this problem, and in M3 you test the hypothesis on people.",
    robot: "trophy",
  },
];
