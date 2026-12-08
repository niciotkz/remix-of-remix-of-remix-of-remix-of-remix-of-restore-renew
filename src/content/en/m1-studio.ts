import type { StudioStep } from "../types";

// English version of src/content/m1-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in either language.
export const m1Studio: Record<string, StudioStep[]> = {
  "m1-l1": [
    {
      example: [
        [
          "Problem 1",
          "A maths teacher marks students’ written solutions by hand: 40 minutes per set of 10 works, 12 sets a week.",
        ],
        ["Problem 2", "The teacher compiles the term progress report: several hours once a term."],
        [
          "Problem 3",
          "The teacher tries to predict a student’s final grade: no number, an estimate by their account.",
        ],
      ],
      fields: [
        {
          id: "problem-1",
          label: "Problem 1",
          hint: "Who → in what situation → what they lose → how much → how often",
        },
        {
          id: "problem-2",
          label: "Problem 2",
          hint: "Same formula. No exact number — put an estimate and mark it",
        },
        {
          id: "problem-3",
          label: "Problem 3",
          hint: "A third option gives you something to compare with",
        },
      ],
    },
    {
      example: [
        [
          "Marking solutions",
          "Frequency 2, cost 2, structure 2, data 1, testability 2, safety 1. Total 10 of 12: we take it.",
        ],
        ["Term report", "Total 7 of 12: too low, the threshold is 9."],
        ["Grade prediction", "Total 3 of 12 and zeros for data and safety: dropped."],
      ],
      fields: [
        {
          id: "scores",
          label: "Scores of the three problems",
          hint: "For each: 6 scores from 0 to 2 and the total",
        },
        {
          id: "leader",
          label: "Which problem you take and why",
          hint: "9 points or more and no zeros for data and safety",
        },
      ],
    },
    {
      example: [
        [
          "Question about a case",
          "“Tell me about the last time you marked work. How did it start? Where did you get stuck?”",
        ],
        [
          "Question about cost",
          "“How long did the last marking take? What happens if you miss a mistake?”",
        ],
        ["Question about attempts", "“What have you already tried? Why did you give it up?”"],
        ["Who was invited", "5 maths teachers of grades 7–9 who mark work themselves."],
      ],
      fields: [
        {
          id: "questions",
          label: "Your 7 questions",
          hint: "About the past, no “would”, no “AI” or “agent”",
        },
        {
          id: "invited",
          label: "Who you invited to interviews",
          hint: "At least 5 people who do this work themselves. No names: role and experience",
        },
      ],
    },
    {
      example: [
        ["Respondent", "Maths teacher, 12 years of experience, grades 7–9."],
        [
          "Last case",
          "On Thursday marked a test of class 8B: 10 works, about 40 minutes (by their account).",
        ],
        ["Quote", "“The auto-check puts a cross, and I still read the solution with my own eyes.”"],
        ["My conclusion", "Time goes into finding the step where the reasoning broke."],
      ],
      fields: [
        {
          id: "interview-1",
          label: "Interview notes 1",
          hint: "Role, last case, time, cost of a mistake, what was tried, 2 quotes, your conclusion",
        },
        {
          id: "interview-2",
          label: "Interview notes 2",
          hint: "Same template. Quotes word for word",
        },
        {
          id: "interview-3",
          label: "Interview notes 3",
          hint: "Mark numbers: “by their account” or “measured”",
        },
      ],
    },
    {
      example: [
        [
          "5 Whys",
          "Marking is slow → it is read by hand → the auto-check sees the answer, not the reasoning → the map of typical mistakes is written down nowhere → nobody is responsible for it.",
        ],
        [
          "JTBD",
          "“When I receive written solutions, I want to see at once where and why the reasoning broke, so that I can give the student the next step the same day.”",
        ],
        [
          "Decision",
          "Go ahead: all three described the loss themselves, gave numbers and their workarounds.",
        ],
      ],
      fields: [
        {
          id: "why",
          label: "Your chain of whys",
          hint: "From the complaint to a cause in the process. For each step — how you know it",
        },
        {
          id: "jtbd",
          label: "Your JTBD",
          hint: "When [situation], I want to [action], so that [result]",
        },
        {
          id: "decision",
          label: "Your decision",
          hint: "Go ahead, reframe or drop it. Back it with quotes",
        },
      ],
    },
  ],
  "m1-l2": [
    {
      example: [
        [
          "Who and situation",
          "A maths teacher of grades 7–9 looks for the step where a student’s reasoning broke.",
        ],
        ["Losses", "40 minutes × 12 sets = 8 hours a week (by their account, 3 interviews)."],
        [
          "Root cause",
          "The map of typical mistakes is not written down; the auto-check sees the answer, not the reasoning.",
        ],
      ],
      fields: [
        {
          id: "card",
          label: "Your problem card",
          hint: "Who suffers, situation, how it is done now, losses with sources, cause, evidence, success",
        },
      ],
    },
    {
      example: [
        [
          "Problem Statement",
          "When marking written solutions, a maths teacher searches by hand for where the reasoning broke, spends about 40 minutes per set of 10 works and in 1 case out of 10 misses the cause of a mistake.",
        ],
        [
          "HMW",
          "How might we cut marking time without increasing the number of missed causes of mistakes?",
        ],
      ],
      fields: [
        {
          id: "statement",
          label: "Your Problem Statement",
          hint: "Who → when → what gets in the way → consequence. No solution words, with a number",
        },
        {
          id: "hmw",
          label: "Your HMW",
          hint: "Write 3 “How might we…” options and mark the one you chose",
        },
      ],
    },
    {
      example: [
        ["Direct", "A foreign AI maths tutor."],
        ["Indirect", "Answer-key auto-check of tests, a general AI chat."],
        ["Manual", "A table of typical mistakes in Excel, a colleague who is a methodologist."],
        ["Doing nothing", "Look at the answer only, don’t read the working."],
      ],
      fields: [
        {
          id: "analogs",
          label: "Your analogues",
          hint: "At least 5 analogues of 3 types. For each: type and where found",
        },
        {
          id: "protocol",
          label: "Search log",
          hint: "Date | Source | Query | Found | Relevant | Conclusion",
        },
      ],
    },
    {
      example: [
        [
          "Criteria",
          "Speed, cause of the mistake, Russian and Kazakh, mistake map, privacy: all of these came up in the interviews.",
        ],
        [
          "What it shows",
          "The auto-check is fast but does not see the cause. The methodologist sees the cause but is slow.",
        ],
      ],
      fields: [
        {
          id: "matrix",
          label: "Your analogue matrix",
          hint: "Rows — analogues, columns — criteria from interviews. Scores: +, ±, −, ? and the source of each",
        },
      ],
    },
    {
      example: [
        [
          "White spot",
          "Fast analysis of the causes of mistakes using the mistake map, without sending students’ names outside.",
        ],
        [
          "Quotes",
          "“You can’t paste work into a chat, it has the child’s name and class”; “There is one textbook, but every class makes its own mistakes.”",
        ],
      ],
      fields: [
        {
          id: "gap",
          label: "Your white spot",
          hint: "Weak for everyone, matters to people, within your reach. Back it with 2 quotes",
        },
        {
          id: "gap-risk",
          label: "Why this spot is still empty",
          hint: "Write the answer down as a risk: the pilot will test it",
        },
      ],
    },
  ],
  "m1-l3": [
    {
      example: [
        ["Type of novelty", "A new combination and a new constraint."],
        [
          "Statement",
          "Unlike manual marking and general AI chats, the solution identifies the cause of a mistake using the map of typical mistakes and sends the model only anonymised text.",
        ],
      ],
      fields: [
        {
          id: "novelty",
          label: "Your novelty statement",
          hint: "Unlike [analogues], our solution [difference], which allows [effect], as confirmed by [what]",
        },
      ],
    },
    {
      example: [
        ["Who owns it", "The rights belong to the author; it is not work for hire."],
        [
          "Third-party components",
          "Libraries under MIT and Apache-2.0, a model via API, terms checked.",
        ],
        ["Data", "Synthetic works with no student data."],
      ],
      fields: [
        {
          id: "rights",
          label: "Your 3 lines on rights",
          hint: "Who owns the result; which third-party components and on what terms; which data and whether you may use it",
        },
      ],
    },
    {
      example: [
        [
          "How it was measured",
          "2 teachers × 3 sets = 6 measurements on synthetic works with planted mistakes.",
        ],
        [
          "Result",
          "38, 42, 47, 35, 44, 51 minutes. Mean 43, spread 35–51. The cause was missed in 4 cases out of 30 (13%).",
        ],
      ],
      fields: [
        {
          id: "baseline-plan",
          label: "Measurement plan",
          hint: "3 identical tasks, a key, at least 2 participants, what you measure and with what",
        },
        {
          id: "baseline",
          label: "Measurement result",
          hint: "All values, the mean, the spread and the number of participants",
        },
      ],
    },
    {
      example: [
        [
          "Hypothesis",
          "The agent will cut marking a set from 43 to 26 minutes with misses no higher than 13%, because it marks the step, the cause of the mistake and the next task in advance.",
        ],
        [
          "Failure criterion",
          "The hypothesis is wrong if the time is over 34 minutes or misses exceed 13%.",
        ],
        [
          "Metrics",
          "Primary: time per set. Guardrails: misses; names and classes in requests to the model.",
        ],
      ],
      fields: [
        {
          id: "hypothesis",
          label: "Your hypothesis",
          hint: "We believe that [solution] for [whom] will change [metric] from [baseline] to [target], because [mechanism]. Wrong if [threshold]",
        },
        {
          id: "metrics",
          label: "Your metrics",
          hint: "One primary and 1–2 guardrails: baseline, target, how to measure",
        },
      ],
    },
    {
      example: [
        [
          "The case’s Passport",
          "Problem, 3 interviews, 6 analogues and a white spot, novelty and rights, the hypothesis 43 → 26 minutes and metrics: all on 1–2 pages.",
        ],
      ],
      fields: [
        {
          id: "passport",
          label: "What is left before handing in",
          hint: "Go through the checklist and write down what your Passport is missing",
        },
      ],
    },
  ],
};
