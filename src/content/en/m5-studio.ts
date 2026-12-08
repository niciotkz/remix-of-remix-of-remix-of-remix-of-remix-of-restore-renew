import type { StudioStep } from "../types";

// English version of src/content/m5-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in any language.
export const m5Studio: Record<string, StudioStep[]> = {
  "m5-l1": [
    {
      example: [
        ["User", "A maths teacher: does it save time, can the table be trusted"],
        ["Buyer", "The principal of a private school: will the subscription pay off"],
        ["Influencer", "The deputy head: will students’ data leak"],
      ],
      fields: [
        {
          id: "roles",
          label: "User, buyer, influencer",
          hint: "Who they are in your project and what matters to each",
        },
      ],
    },
    {
      example: [
        ["Choice", "Private schools and learning centres with 1–3 maths teachers"],
        ["Why", "The pain is acute, there is a budget, access through teachers we know"],
        ["Later", "School networks: long procurement and their own IT departments"],
      ],
      fields: [
        {
          id: "segment",
          label: "The first segment and why",
          hint: "Pain, budget, access — all three a yes?",
        },
      ],
    },
    {
      example: [
        ["Value", "15 minutes × 52 sets = 13 hours × 5,000 ₸ = 65,000 ₸ of benefit a month"],
        ["Model", "A subscription of 25,000 ₸ a month with a limit on sets"],
        [
          "Canvas",
          "Problem and solution confirmed by M1 and M3; channels and revenue are hypotheses",
        ],
      ],
      fields: [
        {
          id: "value",
          label: "Value proposition",
          hint: "For [segment] with [problem], the product gives [benefit in numbers], unlike [alternative]",
        },
        {
          id: "pricing",
          label: "Payment model",
          hint: "Subscription, pay per use, licence; how you protect the margin",
        },
        { id: "canvas", label: "Lean Canvas", hint: "9 blocks; mark what the data confirms" },
      ],
    },
    {
      example: [
        ["TAM", "8,000 schools × 25,000 ₸ × 12 = 2.4 bn ₸"],
        ["SAM", "1,500 private schools in Almaty and Astana = 450 m ₸"],
        ["SOM", "75 schools in 1–3 years = 22.5 m ₸: a small business, not a venture"],
      ],
      fields: [
        {
          id: "market",
          label: "TAM / SAM / SOM bottom-up",
          hint: "Customers × price × frequency, with a source for every number",
        },
      ],
    },
    {
      example: [
        ["Question 1", "How do you check students’ work now, and what does it cost the school?"],
        [
          "Question 2",
          "Which service for teachers did you buy most recently, and from which budget?",
        ],
        ["Question 3", "Who decided, and who could have stopped the purchase?"],
      ],
      fields: [
        {
          id: "buyer-questions",
          label: "Questions for the buyer",
          hint: "About past purchases, the budget and the process, not about the future",
        },
      ],
    },
  ],
  "m5-l2": [
    {
      example: [
        ["Requests", "52 sets × $0.08 × 500 ₸ = 2,080 ₸"],
        ["Other", "Hosting and support 920 ₸"],
        ["COGS", "3,000 ₸ a month per customer"],
      ],
      fields: [
        {
          id: "cogs",
          label: "COGS of one task and one customer",
          hint: "The request price with its source and date, hosting, support",
        },
      ],
    },
    {
      example: [
        ["Margin", "(25,000 − 3,000) / 25,000 = 88%"],
        ["LTV / CAC", "264,000 / 60,000 = 4.4"],
        ["Active customer", "500 sets: a 16% margin, a limit is needed"],
      ],
      fields: [
        {
          id: "unit-economics",
          label: "Margin, CAC, LTV",
          hint: "Formulas and assumptions: where the lifetime and the CAC come from",
        },
        {
          id: "heavy-user",
          label: "The most active customer",
          hint: "What their margin is and what limit you introduce",
        },
      ],
    },
    {
      example: [
        ["Now", "Pilot: 1 school, paid"],
        ["Next rung", "A subscription renewal a month later"],
        ["Protection", "A library of error maps and a teacher on the team"],
      ],
      fields: [
        {
          id: "traction",
          label: "Rung of demand and the next step",
          hint: "What people have already done, not said",
        },
        {
          id: "moat",
          label: "Protection from copying",
          hint: "Data, domain rules, integrations, team — not a prompt",
        },
      ],
    },
    {
      example: [
        ["Problem", "A teacher spends 43 minutes on a set and misses 13% of causes"],
        ["Traction", "Pilot: 43 → 28 minutes; 3 letters of intent"],
        ["The ask", "600,000 ₸ for 90 days: pilots and winning the first schools"],
      ],
      fields: [
        {
          id: "pitch",
          label: "Pitch deck, slide by slide",
          hint: "10–12 slides: problem, solution, difference, market, model, traction, competitors, team, plan, the ask",
        },
        {
          id: "team",
          label: "Agreements within the team",
          hint: "Shares, roles, vesting, what happens if a partner leaves",
        },
      ],
    },
    {
      example: [
        ["Run-through 1", "4 minutes 10 seconds; the ask was forgotten"],
        ["A listener’s question", "“What if the school doesn’t renew?”"],
        ["Run-through 2", "2 minutes 55 seconds; the ask on the last slide"],
      ],
      fields: [
        {
          id: "rehearsal",
          label: "Rehearsal and feedback",
          hint: "Time, what the listeners remembered, awkward questions and answers",
        },
      ],
    },
  ],
  "m5-l3": [
    {
      example: [
        ["Registration", "A sole proprietorship (IP) — once a school pays for a pilot"],
        ["Status", "Not needed yet: income doesn’t come from an IT product yet"],
        ["Programme", "An accelerator: we need mentors and access to schools"],
      ],
      fields: [
        {
          id: "decisions",
          label: "Which of the three decisions are needed now",
          hint: "Registration, status, programme — and the trigger for each",
        },
      ],
    },
    {
      example: [
        ["Method", "A startup with a subscription for private schools"],
        ["TRL", "6: the prototype passed a pilot with teachers"],
        ["Confirmation", "The pilot report and the M4 article"],
      ],
      fields: [
        {
          id: "path",
          label: "Commercialisation method",
          hint: "Licence, assignment, startup or in-house production — and why",
        },
        {
          id: "trl",
          label: "TRL and what confirms it",
          hint: "Only a level whose criteria are fully met",
        },
      ],
    },
    {
      example: [
        ["Strongest", "Relevance and potential: 6 of 9"],
        ["Weakest", "Co-financing 1, financial plan 3"],
        ["Conclusion", "The first 30 days: a partner, letters of intent and a budget"],
      ],
      fields: [
        {
          id: "criteria",
          label: "Self-assessment against the 8 criteria",
          hint: "A score of 1–9 and what confirms each",
        },
      ],
    },
    {
      example: [
        ["Code", "The author; Git history and the agent log"],
        ["Libraries", "MIT licences; the licence table"],
        ["The school’s error map", "The customer; under the pilot contract, for them only"],
      ],
      fields: [
        {
          id: "rights",
          label: "Rights register",
          hint: "Material | owner | basis | restrictions | evidence",
        },
        {
          id: "office",
          label: "The commercialisation centre’s answers",
          hint: "Who holds the rights, whether protection is needed, which TRL they would confirm",
        },
      ],
    },
    {
      example: [
        [
          "Programme",
          "The Astana Hub accelerator: requirements written out with a link and a date",
        ],
        [
          "Application passport",
          "Review time is 43 → 28 minutes everywhere; one source — the M3 report",
        ],
        ["Plan", "1–30: 3 letters; 31–60: a paid pilot; 61–90: 3 subscriptions"],
      ],
      fields: [
        {
          id: "program",
          label: "The programme and its requirements",
          hint: "Each requirement → official page → date → document",
        },
        {
          id: "plan-90",
          label: "90-day plan",
          hint: "A goal, a metric, a budget and a stop criterion for each period",
        },
      ],
    },
  ],
};
