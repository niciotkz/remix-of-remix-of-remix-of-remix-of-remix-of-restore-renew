import type { QuizItem } from "../types";

// English version of src/content/m5-checks.ts: one quick question for every step of a lesson.
export const m5Checks: Record<string, QuizItem[]> = {
  "m5-l1": [
    {
      q: "Teachers are delighted with the prototype. Does that mean the school will buy it?",
      options: [
        "Yes: if the user likes it, they will buy",
        "No: the principal pays and has their own question — will it pay off",
        "Yes, if there are more than three teachers",
      ],
      correct: 1,
      why: "The user and the buyer are different people. The buyer cares about payback and risks, not convenience.",
    },
    {
      q: "School networks have big budgets, but procurement takes a year. Whom do you start with?",
      options: [
        "The networks: there is more money there",
        "Everyone at once, so as not to miss out",
        "Private schools: the pain is there, the budget is there and they are easy to reach",
      ],
      correct: 2,
      why: "The first segment is chosen by all three signs at once. A big budget without access means long sales with no money.",
    },
    {
      q: "The benefit is 65,000 ₸ a month and the price 25,000 ₸. How do you mark the “Revenue” block in the Canvas if nobody has paid yet?",
      options: [
        "As confirmed: there is a calculation, after all",
        "As a hypothesis: only a payment or a letter of intent will confirm it",
        "Remove the block until the first sales",
      ],
      correct: 1,
      why: "A benefit calculation justifies the price but doesn’t prove people will pay. The Canvas honestly shows what is still a hypothesis.",
    },
    {
      q: "The AI-in-education market is $10 billion. “1% will be enough for us.” What’s wrong?",
      options: [
        "It isn’t a calculation: the number of customers, the price and the frequency aren’t named",
        "1% is too modest",
        "The market should be stated in tenge",
      ],
      correct: 0,
      why: "A percentage of a big number can be bent to give any figure. A bottom-up estimate can be checked.",
    },
    {
      q: "Which question will get the buyer to tell the truth about the budget?",
      options: [
        "How much would you pay for such a service?",
        "Which similar tool did you buy most recently, and from which budget?",
        "Do you like our prototype?",
      ],
      correct: 1,
      why: "Past purchases show the real budget and process. Promises about the future are worth nothing.",
    },
  ],
  "m5-l2": [
    {
      q: "A set needs $0.08 of model requests. Where do you get that price?",
      options: [
        "From the provider’s current price list, with the date",
        "From last year’s article",
        "Assume that models will soon get cheaper",
      ],
      correct: 0,
      why: "Model prices change. A calculation based on today’s price list, with a date, can be checked and updated.",
    },
    {
      q: "The average margin is 88%, but for a customer with 500 sets it is 16%. What does that mean?",
      options: [
        "Nothing: the average is what matters",
        "Without limits, active customers will eat the profit",
        "The price must go up fivefold for everyone",
      ],
      correct: 1,
      why: "In an AI product costs grow with the customer’s workload. Limits in the plan protect the margin.",
    },
    {
      q: "30 people left their contact details, and 1 school paid for a pilot. Which is stronger?",
      options: ["The 30 contacts", "They are equal", "The paid pilot"],
      correct: 2,
      why: "What counts is what people did and paid for. A payment is a signal a rung above a waiting list.",
    },
    {
      q: "What should a pitch’s listener hear at the end?",
      options: [
        "Thanks for their attention",
        "The ask: how much is needed, and for what",
        "A list of all the features",
      ],
      correct: 1,
      why: "Without an ask the pitch ends in nothing: the listener doesn’t know how they can help.",
    },
    {
      q: "At the rehearsal the listeners remembered only the design. What do you do?",
      options: [
        "Shift the emphasis: the problem, the numbers and the ask must come through louder",
        "Nothing: what matters is that they liked it",
        "Add more slides",
      ],
      correct: 0,
      why: "A pitch is tested out loud: if they remembered the wrong things, the main point came across weakly.",
    },
  ],
  "m5-l3": [
    {
      q: "The first school is ready to pay for a pilot. What is needed now?",
      options: [
        "Astana Hub participant status",
        "Registering as a sole proprietor (IP) or an LLP (TOO) to sign a contract",
        "Nothing: the money can be received on a card",
      ],
      correct: 1,
      why: "A paid pilot is a registration trigger. Status and programmes are separate decisions.",
    },
    {
      q: "The prototype works only on your synthetic data. Which TRL can you honestly state?",
      options: [
        "No higher than the one whose criteria are fully met",
        "TRL 7: the prototype does work",
        "TRL 9, to get through the competition",
      ],
      correct: 0,
      why: "A level counts as reached only if its criteria are fully met. Overstatement shows up in expert review.",
    },
    {
      q: "The lowest score in the self-assessment is “Co-financing: 1”. What follows from that?",
      options: [
        "Hide that criterion",
        "Nothing: it is an unimportant criterion",
        "Start the 90-day plan by looking for a partner and letters of intent",
      ],
      correct: 2,
      why: "Weak criteria show what to do next. The plan closes the weakest spot first.",
    },
    {
      q: "You use a library under the MIT licence. What do you record in the rights register?",
      options: [
        "Nothing: it’s free",
        "The owner, the MIT licence as the basis and the requirement to keep the notice",
        "That the code is now yours",
      ],
      correct: 1,
      why: "You may use what belongs to others if there is a basis. The register shows it to a partner and a programme.",
    },
    {
      q: "After 30 days there isn’t a single letter of intent. What does the plan say to do?",
      options: [
        "Carry on as before: maybe you’ll get lucky",
        "Apply for a state grant straight away",
        "The stop criterion has been triggered: revise the segment",
      ],
      correct: 2,
      why: "The stop criterion is written down in advance so as not to spend months on something that doesn’t work.",
    },
  ],
};
