import type { StudioStep } from "../types";

// English version of src/content/m3-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m3Studio: Record<string, StudioStep[]> = {
  "m3-l1": [
    {
      example: [
        [
          "Hypothesis",
          "With the assistant, a teacher reviews a set of 10 works in 26 minutes instead of 43, with misses no higher than 13%",
        ],
        ["Failure criterion", "Time over 34 minutes, or misses over 13%"],
        ["Design", "Before/after with counterbalancing: 12 people, each compared with themselves"],
      ],
      fields: [
        {
          id: "trial-hypothesis",
          label: "Hypothesis and failure criterion",
          hint: "Word for word from the Problem Passport",
        },
        {
          id: "trial-design",
          label: "Pilot design",
          hint: "Which one, and why it suits your number of participants",
        },
      ],
    },
    {
      example: [
        [
          "Criteria",
          "Maths teachers of grades 5–9 with at least 1 year of experience who took no part in development",
        ],
        [
          "Where we looked",
          "Three schools, through their deputy heads, not a group of acquaintances",
        ],
        [
          "Recruitment",
          "15 invited, 13 agreed, 12 came and finished. Refusals recorded with reasons",
        ],
      ],
      fields: [
        {
          id: "trial-criteria",
          label: "Selection criteria",
          hint: "Who fits and who doesn’t, written down before the invitations",
        },
        {
          id: "trial-recruit",
          label: "Where to look and how many to invite",
          hint: "The channel and a reserve of about 20%",
        },
        {
          id: "trial-school",
          label: "If the pilot is in a school: approvals",
          hint: "University, principal, teachers, parents — who, and with which document",
        },
      ],
    },
    {
      example: [
        ["Tasks", "2 sets of 10 synthetic solutions, each with 5 planted errors of the same types"],
        ["Instruction", "One, written. The researcher doesn’t help during the task"],
        ["Measures", "Time by a timer, misses against the key, a 1–5 rating, a 5-minute interview"],
      ],
      fields: [
        {
          id: "trial-tasks",
          label: "Tasks and how they are equivalent",
          hint: "Length, difficulty, number of errors; no real data",
        },
        {
          id: "trial-metrics",
          label: "What you measure, with what and when",
          hint: "The main and guardrail metrics from the Problem Passport",
        },
        {
          id: "trial-classes",
          label: "If the participants are students: classes",
          hint: "Year group, which class is the control, baseline test, period",
        },
      ],
    },
    {
      example: [
        ["Purpose", "We are testing the prototype, not you"],
        ["Data", "We record time and answers under the codes P1–P12; the solutions are fictional"],
        ["Voluntary", "You can leave at any moment without explanation"],
      ],
      fields: [
        {
          id: "trial-consent",
          label: "Consent form",
          hint: "Purpose, task and time, voluntary participation, data, contact",
        },
        {
          id: "trial-codes",
          label: "Codes instead of full names",
          hint: "How you hand out codes and where the “code — name” list is kept",
        },
      ],
    },
    {
      example: [
        [
          "Dry run",
          "One teacher didn’t know whether to write the cause of an error and forgot to stop the timer",
        ],
        ["Fixes", "An example was added to the instruction; a second person records the time"],
        ["Locking", "The protocol was committed to the repository before the first participant"],
      ],
      fields: [
        {
          id: "trial-pilot",
          label: "What the dry run showed",
          hint: "What was unclear or awkward and how you fixed it",
        },
        {
          id: "trial-exclusion",
          label: "Exclusion rules",
          hint: "When a participant’s data doesn’t count",
        },
        {
          id: "trial-fixed",
          label: "Date and method of locking",
          hint: "For example, a Git commit before the first participant",
        },
      ],
    },
  ],
  "m3-l2": [
    {
      example: [
        [
          "Table",
          "12 rows under the codes P1–P12: order, time without and with the assistant, misses, rating",
        ],
        [
          "Inconvenient case",
          "P5 was slower with the assistant: 35 → 38 minutes. Stayed in the table",
        ],
        ["Excluded", "None: the exclusion rule never applied"],
      ],
      fields: [
        {
          id: "data-table",
          label: "Your data table",
          hint: "How many participants, which columns, a link to the file",
        },
        {
          id: "data-excluded",
          label: "Excluded participants and reasons",
          hint: "Only by a rule in the protocol; if there are none, say so",
        },
      ],
    },
    {
      example: [
        ["Mean", "Without the assistant 43 minutes (35–53), with it 28 (24–38)"],
        ["Change", "(43 − 28) / 43 = 35%"],
        ["Improved", "11 of 12 participants"],
      ],
      fields: [
        {
          id: "data-means",
          label: "Mean and range",
          hint: "Before and after, with the minimum and maximum",
        },
        {
          id: "data-change",
          label: "Change and the number who improved",
          hint: "The percentage, and how many participants out of how many",
        },
      ],
    },
    {
      example: [
        [
          "Main metric",
          "28 minutes: the 26-minute target not reached, the 34-minute threshold not exceeded",
        ],
        ["Guardrails", "Misses 10% against a 13% threshold; 0 names in requests"],
        ["Verdict", "Partial effect"],
      ],
      fields: [
        {
          id: "data-verdict",
          label: "Verdict by the failure criterion",
          hint: "Confirmed, partial effect or rejected — and why",
        },
        {
          id: "data-guards",
          label: "Guardrail metrics",
          hint: "Whether anything that had to stay within limits got worse",
        },
      ],
    },
    {
      example: [
        [
          "Themes",
          "Quotes speed up checking — 9 of 12; false alarms — 5; no trust in the table — 3",
        ],
        ["Failure", "P5: “I didn’t trust the table and checked everything again”"],
        [
          "Explanation",
          "The gap with the target comes from distrust: teachers reread the solutions anyway",
        ],
      ],
      fields: [
        {
          id: "data-themes",
          label: "Interview themes",
          hint: "The theme, how many people mention it, one quote",
        },
        {
          id: "data-failures",
          label: "Failed cases",
          hint: "Who, what happened, what it explains",
        },
      ],
    },
    {
      example: [
        [
          "Novelty",
          "The cause from the error map and de-identification were confirmed; the speed-up only partly",
        ],
        [
          "Conclusion",
          "A trend towards shorter time, from 43 to 28 minutes, was observed (n = 12)",
        ],
        ["Next step", "Show which steps of the solution were checked and why, then measure again"],
      ],
      fields: [
        {
          id: "data-novelty",
          label: "The novelty statement part by part",
          hint: "For each part: how it was tested and what came out",
        },
        {
          id: "data-conclusion",
          label: "Cautious conclusion",
          hint: "No broader than the data, with the sample size",
        },
        {
          id: "data-limits",
          label: "Limitations and next step",
          hint: "Sample, selection, brevity, data; what you will change",
        },
      ],
    },
  ],
};
