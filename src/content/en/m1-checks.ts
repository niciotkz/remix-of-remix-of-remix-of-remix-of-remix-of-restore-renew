import type { QuizItem } from "../types";

// English version of src/content/m1-checks.ts: one quick question for every step of a lesson.
export const m1Checks: Record<string, QuizItem[]> = {
  "m1-l1": [
    {
      q: "Which of these is written as a problem rather than an idea?",
      options: [
        "A chatbot for schools",
        "A form tutor spends 3 hours a week collecting parents’ replies from three group chats",
        "A smart assistant for teachers",
      ],
      correct: 1,
      why: "It has who, the situation, the loss and a number. The rest are ideas: it is unclear what they fix.",
    },
    {
      q: "A problem scored 11 out of 12, but it has 0 for “Data”. What do you do?",
      options: [
        "Take it: the total is above the threshold",
        "Change it to 1 and move on",
        "Drop it: a zero for data rules it out whatever the total",
      ],
      correct: 2,
      why: "Without examples the project cannot be tested, so a zero for data is a stop criterion.",
    },
    {
      q: "Which question gets a fact rather than politeness?",
      options: [
        "How long did the last marking session take?",
        "Would a service like this be convenient for you?",
        "Is this a big problem for you?",
      ],
      correct: 0,
      why: "A question about a specific past case gets a fact. Opinions and “would” get polite answers.",
    },
    {
      q: "The interviewee said: “It usually takes about an hour.” How do you record it?",
      options: [
        "As a measurement: 60 minutes",
        "As a number “by their account”, and ask about the last case",
        "Don’t record it: it is imprecise",
      ],
      correct: 1,
      why: "People misjudge their own time. The number is marked “by their account” and checked with a measurement in lesson 3.",
    },
    {
      q: "Two of three described the loss themselves, gave numbers and their workarounds. What is the decision?",
      options: ["Drop it: not everyone agreed", "Run a survey instead of deciding", "Go ahead"],
      correct: 2,
      why: "It is enough that at least 2 of 3 described the problem themselves, recalled a case, gave numbers and a workaround.",
    },
  ],
  "m1-l2": [
    {
      q: "The card says: “the teacher loses 8 hours a week”. What is missing?",
      options: [
        "The source of the number: interview, measurement or estimate",
        "The name of the future product",
        "The list of the agent’s features",
      ],
      correct: 0,
      why: "Every number on the card has a source. If it is your estimate, say so.",
    },
    {
      q: "What is wrong with “Teachers need an AI agent to check work”?",
      options: [
        "It has too few words",
        "It is a solution: there is no loss and no numbers in it",
        "The interface language is not stated",
      ],
      correct: 1,
      why: "A Problem Statement describes the problem: who, when, what gets in the way, and the consequence. It names no solution.",
    },
    {
      q: "The respondents keep a table of mistakes in Excel. Is that an analogue?",
      options: [
        "No: it is not a product",
        "Only if the table is paid for",
        "Yes: it is a manual way of solving the problem today",
      ],
      correct: 2,
      why: "An analogue is any way the problem is solved today. You will be compared with the familiar Excel first.",
    },
    {
      q: "Where do the criteria for the analogue matrix come from?",
      options: [
        "From your idea: what your agent can do",
        "From the interviews: what people called important",
        "From the analogues’ advertising",
      ],
      correct: 1,
      why: "Criteria chosen to fit your idea will always show you as the best. Take what the respondents named.",
    },
    {
      q: "You found a gap that matters to people. What do you ask before celebrating?",
      options: [
        "Why is this spot still empty?",
        "What do we call the product?",
        "How much does advertising cost?",
      ],
      correct: 0,
      why: "Perhaps the market is small or the task is harder than it looks. The answer is written down as a risk and tested in the pilot.",
    },
  ],
  "m1-l3": [
    {
      q: "Why is “the first in the world” not a valid novelty?",
      options: [
        "It sounds immodest",
        "It cannot be proven: you only know what you found",
        "Everyone writes that already",
      ],
      correct: 1,
      why: "Write “among the analogues found”: that can be checked against the search log and the matrix.",
    },
    {
      q: "You are building the project as an assignment from your employer. What do you check first?",
      options: [
        "The employment contract: who owns the rights",
        "The colour of the logo",
        "The number of GitHub stars of the libraries",
      ],
      correct: 0,
      why: "By default the economic rights to work made for hire belong to the employer, unless the contract says otherwise.",
    },
    {
      q: "Why measure a baseline if the interviews already said “about 40 minutes”?",
      options: [
        "No need: three interviews are enough",
        "To make the report longer",
        "A number by their account is an estimate; a measurement refines it and shows the spread",
      ],
      correct: 2,
      why: "In the case the measurement gave 43 minutes with a spread of 35–51. Without a starting point the effect cannot be proven.",
    },
    {
      q: "The hypothesis has the target “from 43 to 26 minutes”. What else is missing?",
      options: [
        "The name of the model",
        "A failure criterion: the threshold at which the hypothesis is wrong",
        "A list of all the features",
      ],
      correct: 1,
      why: "Without a threshold written down in advance, any result can be explained as a success.",
    },
    {
      q: "What is attached to the Passport separately rather than inside its 1–2 pages?",
      options: [
        "The Problem Statement",
        "The hypothesis",
        "The interview notes and the search log",
      ],
      correct: 2,
      why: "The Passport is 1–2 pages long; the notes and the log go in an appendix.",
    },
  ],
};
