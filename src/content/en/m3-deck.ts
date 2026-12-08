import type { DeckSlide } from "../types";

const PLAN = "Lesson 13";
const ANALYSIS = "Lesson 14";

export const m3Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Start",
    eyebrow: "M3 · Module summary",
    title: "Does the prototype help real people?",
    lead: "The tests showed that the system works. The pilot answers the course’s main question: does it benefit people? Two lessons, 15 points and the same case: 12 teachers and the hypothesis “from 43 to 26 minutes”.",
    route: [
      {
        label: PLAN,
        title: "Pilot design",
        text: "How do you set up an experiment that can be trusted?",
      },
      { label: ANALYSIS, title: "Honest analysis", text: "What did the data really show?" },
      { label: "Result", title: "15 points", text: "The pilot report and the novelty check" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Lesson 13 · Theory",
    title: "The protocol is written before the data, not after",
    hook: {
      value: "1924",
      text: "the Hawthorne Works experiments began: productivity rose after almost any change, because the workers knew they were being watched",
      source: "Western Electric, USA, 1924–1932",
    },
    ideas: [
      {
        term: "Pilot ≠ testing",
        text: "Tests check whether the system works. A pilot checks whether it helps people.",
      },
      {
        term: "Design and counterbalancing",
        text: "For 10–20 people: before/after, with half starting on the prototype. That way the learning effect doesn’t favour one way.",
      },
      {
        term: "Protocol and dry run",
        text: "The hypothesis, participants, tasks, metrics and consent are locked with a date before the first participant, after a run-through with one person.",
      },
    ],
    next: "In the practice you’ll write your pilot protocol and test it with a dry run.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Lesson 13 · Practice and example",
    title: "Write the protocol and test it on one person",
    result: "A pilot protocol, a consent form and dry-run notes",
    steps: [
      {
        title: "Carry over the hypothesis",
        text: "Word for word from the Problem Passport, then choose a design.",
      },
      {
        title: "Prepare participants and tasks",
        text: "Selection criteria, equivalent sets, what to measure and with what.",
      },
      {
        title: "Consent and dry run",
        text: "A 5-point form, a run-through with 1 person, locking with a date.",
      },
    ],
    example: {
      text: "In the case the dry run showed that the teacher didn’t know whether to write the cause of an error, and forgot to stop the timer. An example was added to the instruction, and a second person now records the time.",
      wrong: "“Did you like the assistant?”",
      right: "“Where did you not trust the table, and what did you recheck?”",
    },
    next: "Lesson 14: run the pilot and read the data honestly.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Lesson 14 · Theory",
    title: "The verdict comes from a rule, not from hope",
    hook: {
      value: "2018",
      text: "Professor Brian Wansink left Cornell: his lab had tried analysis after analysis until it got an “interesting” result, and his papers were retracted one after another",
      source: "Cornell University, USA",
    },
    ideas: [
      {
        term: "Mean with range",
        text: "43 → 28 minutes, range 24–38, 11 of 12 faster. A mean on its own hides failures.",
      },
      {
        term: "Verdict by the criterion",
        text: "Target 26, threshold 34, result 28: a partial effect. Guardrail metrics are checked on a par with the main one.",
      },
      {
        term: "A conclusion no broader than the data",
        text: "“A trend was observed (n = 12)”, not “proven”. Limitations are named honestly.",
      },
    ],
    next: "In the practice you’ll turn your data into a pilot report.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Lesson 14 · Practice and example",
    title: "Turn the data into an honest report",
    result: "A table with calculations, a verdict, interview themes and a 2–4 page report",
    steps: [
      {
        title: "Table and calculations",
        text: "All participants under codes, mean, range, change in %.",
      },
      {
        title: "Verdict and interviews",
        text: "Comparison with the failure criterion, themes and failed cases.",
      },
      {
        title: "Novelty and report",
        text: "The statement part by part, a cautious conclusion, limitations.",
      },
    ],
    example: {
      text: "In the case P5 worked more slowly with the assistant and didn’t trust the table. They were kept in the data: their case is exactly what explains why the 26 minutes weren’t reached.",
      wrong: "“It is proven that the assistant speeds up work by 35%”",
      right: "“A trend towards 35% less time was observed (n = 12)”",
    },
    next: "Move the key numbers into the “Evidence” slide for the defence.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Result",
    eyebrow: "Module result",
    title: "Usefulness tested on people: the course adds up to 100 points",
    lead: "The pilot report earns the last 15 points. It rests on the protocol from lesson 13 and the analysis from lesson 14, and its numbers go into the “Evidence” slide and the M4 article.",
    parts: [
      {
        title: "Problem and hypothesis",
        points: 10,
        text: "M1: Problem Passport, analogues, hypothesis",
      },
      {
        title: "Prototype and defence",
        points: 75,
        text: "M2: log, MVP, verification, prototype, defence",
      },
      { title: "Pilot and novelty", points: 15, text: "M3: protocol, honest analysis, report" },
    ],
    next: "In M4 you’ll turn the results into a scholarly publication.",
    robot: "trophy",
  },
];
