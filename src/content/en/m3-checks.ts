import type { QuizItem } from "../types";

// English version of src/content/m3-checks.ts: one quick question for every step of a lesson.
export const m3Checks: Record<string, QuizItem[]> = {
  "m3-l1": [
    {
      q: "The hypothesis from M1 now seems too bold. What do you do before the pilot?",
      options: [
        "Soften the target so that it is sure to be confirmed",
        "Carry over the hypothesis and the failure criterion unchanged, and note the doubt in the report",
        "Drop the failure criterion to avoid the risk",
      ],
      correct: 1,
      why: "The pilot tests what was written down in advance. A rewritten hypothesis is a different hypothesis.",
    },
    {
      q: "You need to find 9 teachers. Where is it best to look for them?",
      options: [
        "In your own group chat: everyone there is ready to help",
        "Among the people who helped build the prototype",
        "In schools where the target group works, using the criteria you wrote down",
      ],
      correct: 2,
      why: "Acquaintances and co-authors want to help you or already know the answer. The conclusion holds only for people like the future users.",
    },
    {
      q: "The set done with the assistant turned out easier than the set done without it. What suffers?",
      options: [
        "Nothing: what matters is that the time went down",
        "The conclusion: the gain may come from the easier set, not from the prototype",
        "Only the ease-of-use rating",
      ],
      correct: 1,
      why: "The tasks must be equivalent in length and number of errors; otherwise you measure the difference between the sets.",
    },
    {
      q: "Which point of the consent form tells the participant they are not being assessed?",
      options: ["Purpose", "Contact", "Data"],
      correct: 0,
      why: "“We are testing the prototype, not you”: then a person works as usual instead of trying to show themselves off.",
    },
    {
      q: "The dry run with one teacher is done and the instruction has been fixed. What happens to that teacher’s data?",
      options: [
        "Add it to the results: it’s one more participant",
        "Use it to replace the data of the slowest participant",
        "Leave it out: the dry run tested the protocol, not the prototype",
      ],
      correct: 2,
      why: "The dry run used a different instruction, so its data can’t be compared with the rest.",
    },
  ],
  "m3-l2": [
    {
      q: "P5 worked more slowly with the assistant. The protocol has no exclusion rule for this. What do you do?",
      options: [
        "Keep them in the table and analyse the case separately",
        "Delete them: they spoil the mean",
        "Replace their time with the group mean",
      ],
      correct: 0,
      why: "You may exclude someone only by a rule in the protocol. A failed case often explains the result best.",
    },
    {
      q: "It took 43 minutes and now takes 28. What is the change?",
      options: ["15%", "35%", "54%"],
      correct: 1,
      why: "(43 − 28) / 43 ≈ 35%. You divide by the “before” value.",
    },
    {
      q: "The time is now 28 minutes against a target of 26 and a threshold of 34, but misses rose to 18%. What is the verdict?",
      options: [
        "A partial effect: the time lies between the target and the threshold",
        "Confirmed: the time went down",
        "Rejected: a guardrail metric is worse than its 13% threshold",
      ],
      correct: 2,
      why: "Guardrail metrics are checked on a par with the main one. Faster but with more misses is not a benefit.",
    },
    {
      q: "9 of 12 praise the quotes, 3 don’t trust the table. What matters more for the report?",
      options: [
        "The praise: there is more of it",
        "Both themes, with the distrust analysed separately — it explains the gap with the target",
        "Only the distrust: praise means nothing",
      ],
      correct: 1,
      why: "Interviews explain the numbers. The distrust shows why the 26 minutes weren’t reached and what to fix.",
    },
    {
      q: "Two parts of the novelty statement were confirmed and the third only partly. How do you write it?",
      options: [
        "“Novelty confirmed”",
        "“Novelty not confirmed”",
        "Say which parts were confirmed and which one only partly",
      ],
      correct: 2,
      why: "The statement is tested part by part, and the conclusion can’t be broader than what was confirmed.",
    },
  ],
};
