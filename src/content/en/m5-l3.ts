import type { Lesson } from "../types";

export const lesson3: Lesson = {
  id: "m5-l3",
  num: 18,
  title: "Commercialisation, launch and a 90-day plan",
  hours: 2,
  goal: "Move from the model to action: commercialisation, rights, an application, a demo, a plan.",
  outcome:
    "An assessment of the project against Kazakhstan’s commercialisation criteria, a rights register, an application passport and a 90-day plan with stop criteria.",
  theory: [
    {
      h: "Why this lesson: why the road from prototype to market needs a plan",
      figure: {
        kind: "stages",
        title: "The case’s technology readiness level",
        here: "The case now",
        current: 2,
        items: [
          { title: "TRL 1–2", text: "Idea and concept" },
          { title: "TRL 3–5", text: "Mock-up and MVP" },
          { title: "TRL 6", text: "The prototype passed its pilot" },
          { title: "TRL 7", text: "A pilot at a customer’s site" },
          { title: "TRL 8–9", text: "A product with customers" },
        ],
      },
      p: [
        "The model is calculated and the pitch is built. Now you need to decide exactly how the result will reach the market: a licence, a startup or in-house implementation; who owns the rights; which support programmes fit; and what to do in the next 90 days.",
        "Below are Kazakhstan’s rules as of November 2026. They are a guide, not legal advice: programme conditions change, so check each one against the official page.",
      ],
      rule: "Don’t overstate the readiness level: it is checked during expert review. Publications, protection documents and documentation serve as confirmation.",
      example:
        "NASA invented the TRL scale in the 1970s to tell a technology that works in the lab from one that can be sent into flight. Today projects and grants are assessed by it all over the world, including in Kazakhstan.",
    },
    {
      h: "What commercialisation, TRL, a rights register and an application passport are",
      figure: {
        kind: "formula",
        title: "The launch passport",
        parts: [
          { label: "Route", value: "Licence, startup, implementation" },
          { label: "TRL", value: "With confirmation" },
          { label: "Criteria", value: "8 scores from 1 to 9" },
          { label: "Rights", value: "A register" },
          { label: "Plan", value: "90 days with a stop rule" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: what has to be decided and put on paper for the result to reach the market legally and realistically.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Commercialisation",
            "Applying research results to bring them to market and earn income",
            "To choose a route to market",
          ],
          [
            "TRL",
            "Technology readiness level, a scale from 1 to 9",
            "Required by grants and expert reviews",
          ],
          [
            "Commercialisation office",
            "The university unit that handles this",
            "The first place to ask about rights",
          ],
          [
            "Rights register",
            "What is yours, what is someone else’s, and on what basis",
            "A partner and a programme will ask for it",
          ],
          [
            "Application passport",
            "One metric — one version — one source",
            "Figures don’t diverge between documents",
          ],
          [
            "Stop criterion",
            "A condition for revising the plan",
            "Not to spend months on something that doesn’t work",
          ],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "Decisions", result: "What is needed now", tag: "5 min" },
          { title: "Route and TRL", result: "Method and level", tag: "10 min" },
          { title: "Criteria", result: "8 scores with confirmation", tag: "15 min" },
          { title: "Rights", result: "A rights register", tag: "10 min" },
          { title: "Programme and plan", result: "Application passport, 90 days", tag: "20 min" },
        ],
      },
      p: ["In this lesson you put together a launch passport. The whole path has 5 steps."],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Decide whether registration, a status and a programme are needed now",
            "5 minutes",
            "A list of decisions",
          ],
          [
            "2",
            "Choose a commercialisation method and determine the TRL",
            "10 minutes",
            "Route and level",
          ],
          [
            "3",
            "Score the project against the 8 expert-review criteria",
            "15 minutes",
            "A self-assessment",
          ],
          ["4", "Draw up a rights register", "10 minutes", "A register"],
          [
            "5",
            "Choose a programme and write a 90-day plan",
            "20 minutes",
            "An application passport and a plan",
          ],
        ],
      },
      rule: "Start with the weakest criterion: the 90-day plan must close exactly that one.",
    },
    {
      h: "Step 1. Separate three decisions",
      figure: {
        kind: "cards",
        title: "Three different decisions",
        items: [
          {
            title: "Registration",
            text: "Sole proprietor (IP) or LLP (TOO)",
            note: "When money appears",
          },
          {
            title: "Status",
            text: "For example, Astana Hub participant",
            note: "When income comes from IT",
          },
          {
            title: "Programme",
            text: "An accelerator or a grant",
            note: "When you need mentors or money",
          },
        ],
      },
      p: [
        "Why: they are often confused, although each has its own requirements and none replaces another.",
      ],
      table: {
        head: ["Decision", "What it is", "When it’s needed"],
        rows: [
          [
            "Business registration",
            "A sole proprietorship (IP) or a limited liability partnership (TOO)",
            "When money and contracts appear",
          ],
          [
            "Status",
            "For example, Astana Hub participant: a company from Kazakhstan with at least 90% of its income from priority activities",
            "When the main income comes from an IT product",
          ],
          [
            "Joining a programme",
            "An accelerator, a grant",
            "When you need mentors, customers or money",
          ],
        ],
      },
    },
    {
      h: "Step 1. Decide when and how to register",
      figure: {
        kind: "contrast",
        title: "IP and TOO",
        bad: "IP (sole proprietor)",
        good: "TOO (LLP)",
        rows: [
          ["Simpler and cheaper to run", "More reporting"],
          ["You are liable with your personal property", "A separate legal entity"],
          ["Hard to split shares", "Shares can be split"],
          ["One person, small contracts", "Partners, investors, corporate customers"],
        ],
      },
      p: [
        "Why: registering too early means needless reporting; registering too late means a lost contract.",
        "The triggers: a paid pilot, a contract with an organisation, a grant, hiring, investment. Until then you don’t have to register. Registration is done through eGov.kz.",
        "A new Tax Code has been in force since 1 January 2026, so older articles about taxes may be out of date. Choose a tax regime together with an accountant.",
      ],
    },
    {
      h: "Step 2. Choose a commercialisation method",
      figure: {
        kind: "cards",
        title: "Four methods (Law No. 103-VIII, Art. 42)",
        items: [
          {
            title: "Licence",
            text: "The right to use it for a fee",
            note: "The rights stay with you",
          },
          {
            title: "Assignment of rights",
            text: "Selling the rights outright",
            note: "If you won’t develop it yourself",
          },
          { title: "Startup", text: "A new company", note: "Team and demand" },
          {
            title: "In-house production",
            text: "The university applies it itself",
            note: "The result is needed internally",
          },
        ],
      },
      p: [
        "Why: the method determines whom you negotiate with, what you formalise and how much the author receives.",
        "Commercialisation is the practical application of research results to bring new or improved goods, processes and services to market and earn income. The main document is Kazakhstan’s Law No. 103-VIII “On Science and Technology Policy” (2024). It replaced the separate commercialisation law No. 381-V, so materials citing the old law may be out of date.",
      ],
      table: {
        head: ["Method (Art. 42)", "What it is", "When it fits"],
        rows: [
          [
            "Licence",
            "The right to use the result for a fee; the rights themselves stay with you",
            "There is a company ready to implement it",
          ],
          [
            "Assignment of rights",
            "Selling the exclusive rights outright",
            "You don’t plan to develop the product yourself",
          ],
          ["Startup", "A new company built on the result", "There is a team and confirmed demand"],
          [
            "In-house production",
            "The organisation applies the result itself",
            "The university or company itself needs the result",
          ],
        ],
      },
      example:
        "The solution-review agent could be licensed to a network of schools or developed as a subscription in your own startup.",
    },
    {
      h: "Step 2. Determine the TRL honestly",
      figure: {
        kind: "outcomes",
        title: "How a level is confirmed",
        items: [
          { title: "Confirmed", text: "A pilot report, a publication, documentation", tone: "go" },
          { title: "Partly", text: "Works only on your own data", tone: "change" },
          { title: "Overstated", text: "A level higher than the criteria met", tone: "stop" },
        ],
      },
      p: [
        "Why: the TRL shows how close a development is to the market. In Kazakhstan it is determined by the methodology in Order No. 8 of 10 January 2025, which has a separate Table 2 for the social sciences and humanities, education and the arts. A level counts as reached only if its criteria are fully met.",
      ],
      table: {
        head: ["TRL", "What it means", "In the course case (a guide)"],
        rows: [
          [
            "1–2",
            "The idea and concept are formulated; the fields of application are clear",
            "The Problem Passport",
          ],
          [
            "3–4",
            "A mock-up has been built; the key characteristics and workability have been tested",
            "An end-to-end scenario with a stub, the first tests",
          ],
          [
            "5",
            "Workability is shown on a detailed mock-up in near-real conditions",
            "The MVP on the golden set",
          ],
          [
            "6",
            "Workability is shown on a full-scale prototype in realistic conditions",
            "The final prototype passed a pilot with teachers",
          ],
          [
            "7",
            "The prototype works as part of operating systems in real conditions",
            "A pilot at a private school",
          ],
          [
            "8",
            "A real product has been tested in the expected operating conditions",
            "A finished version with the first customers",
          ],
          [
            "9",
            "The technology is shown in its finished form; a decision on release is being made",
            "The product is ready for sale",
          ],
        ],
      },
      rule: "Don’t overstate the level: it is checked during state expert review. Publications, protection documents and documentation serve as confirmation.",
    },
    {
      h: "Step 3. Score the project against the expert-review criteria",
      figure: {
        kind: "scores",
        title: "The case’s self-assessment (illustrative), from 1 to 9",
        max: 9,
        mark: 5,
        markLabel: "Benchmark for an application",
        items: [
          { name: "Relevance", score: 6, verdict: "Problem Passport, market", pass: true },
          {
            name: "Scientific and technical potential",
            score: 6,
            verdict: "Novelty confirmed in M3",
            pass: true,
          },
          { name: "Readiness for commercialisation", score: 4, verdict: "No pilot at a customer" },
          { name: "Risks", score: 5, verdict: "There is a risk map", pass: true },
          { name: "Market research", score: 4, verdict: "3 buyer interviews" },
          {
            name: "Economic indicators",
            score: 5,
            verdict: "Unit economics calculated",
            pass: true,
          },
          { name: "Financial plan", score: 3, verdict: "No budget" },
          { name: "Co-financing", score: 1, verdict: "No partner" },
        ],
      },
      p: [
        "Why: projects applying for a state grant go through technological and economic (marketing) expert reviews under Order No. 517 of 7 November 2024. Each item is scored from 1 to 9. The funding decision is made by the National Scientific Council.",
        "These criteria are useful even without a grant: they are a ready list of questions for any project. The lowest scores show what to do in the next 90 days.",
      ],
      table: {
        head: ["Review", "Criterion", "What is checked", "What to take from the course"],
        rows: [
          [
            "Technological",
            "Relevance",
            "Importance for the global and national economy, alignment with priorities",
            "The Problem Passport, the market estimate",
          ],
          [
            "Technological",
            "Scientific and technical potential",
            "Novelty, comparison with analogues, feasibility",
            "The analogue matrix, the novelty statement",
          ],
          [
            "Technological",
            "Readiness for commercialisation",
            "Achievability of the goal, the team’s competence, material resources",
            "The pilot report, the prototype, the team",
          ],
          ["Technological", "Risks", "Technical and production risks", "The risk map"],
          [
            "Economic",
            "Market research",
            "Business demand, consumers, the target market, a confirmed market size, advantages",
            "Interviews, TAM/SAM/SOM, letters of intent",
          ],
          [
            "Economic",
            "Economic indicators",
            "Business model, cost and price, team size, raw materials and supplies",
            "Lean Canvas, unit economics",
          ],
          [
            "Economic",
            "Financial plan",
            "Justification of the requested amount and the budget",
            "The 90-day plan, the budget",
          ],
          [
            "Economic",
            "Co-financing",
            "1 point for every 3% of co-financing, up to 9",
            "A contract with a partner",
          ],
        ],
      },
    },
    {
      h: "Step 4. Find out who owns the rights",
      figure: {
        kind: "equation",
        title: "The author’s minimum under a licence (Law No. 103-VIII, Art. 49)",
        items: [
          { value: "Contract amount", label: "including royalties" },
          { value: "30%", label: "at least" },
          { value: "To the author", label: "if the employer holds the rights" },
        ],
        ops: ["×", "="],
      },
      p: [
        "Why: the author’s remuneration depends on who holds the rights, so settle this at the start of the project. The articles below are from Law No. 103-VIII.",
      ],
      table: {
        head: ["Situation", "What is established", "Article"],
        rows: [
          [
            "The result was created with budget funds",
            "The rights belong to the research organisation unless the contract with the author says otherwise",
            "Art. 33",
          ],
          [
            "The result was created jointly with a business",
            "The rights belong to the parties jointly unless the contract says otherwise",
            "Art. 33",
          ],
          [
            "Creating the result, rights held by the employer",
            "The author receives at least one average monthly salary unless the contract says otherwise",
            "Art. 49",
          ],
          [
            "Implementation in in-house production",
            "The author receives at least 100 MCI a year (432,500 ₸ at the 2026 MCI) for the term of the protection document",
            "Art. 49",
          ],
          [
            "Licence or assignment of rights",
            "The author receives at least 30% of the contract amount, including royalties",
            "Art. 49",
          ],
          [
            "The author is a founder of the startup",
            "The author’s share of the charter capital is at least 15%",
            "Art. 49",
          ],
        ],
      },
      rule: "At a university or research organisation, start with the commercialisation centre (office): this is its job. It is best to sign the agreement on rights before the project starts.",
    },
    {
      h: "Step 4. Draw up a rights register",
      figure: {
        kind: "matrix",
        title: "The case’s rights register",
        head: ["Material", "Rights held by the author", "There is a basis", "There is evidence"],
        rows: [
          { name: "Prototype code", cells: ["+", "+", "+"] },
          { name: "The React library", cells: ["−", "+", "+"] },
          { name: "Model via API", cells: ["−", "+", "±"] },
          { name: "Synthetic works", cells: ["+", "+", "+"] },
          { name: "The school’s error map", cells: ["−", "+", "+"] },
        ],
        legend:
          "+ yes · ± partly · − no. You may use what belongs to others if there is a basis: a licence, the service terms or a contract.",
      },
      p: [
        "Why: the register shows what in the project is yours, what is someone else’s and on what basis you use it. Both a partner and a support programme will ask for it.",
      ],
      table: {
        head: ["Material", "Owner", "Basis", "Restrictions", "Evidence"],
        rows: [
          [
            "Prototype code",
            "The author",
            "Created by the author with the agent",
            "No work-for-hire assignment",
            "Git history, the log",
          ],
          [
            "The React library",
            "The library’s authors",
            "MIT licence",
            "Keep the notice",
            "The licence table",
          ],
          ["Model via API", "The provider", "Service terms", "What may be sent", "Link and date"],
          ["Synthetic works", "The author", "Created for the project", "None", "The log"],
          [
            "The school’s error map",
            "The customer",
            "The pilot contract",
            "Only for this customer",
            "The contract",
          ],
        ],
      },
    },
    {
      h: "Step 5. Choose a programme by its real conditions",
      figure: {
        kind: "route",
        title: "A realistic path after the course",
        items: [
          {
            title: "Prototype and pilot",
            result: "Rights and a first pilot",
            tag: "Commercialisation centre",
          },
          {
            title: "A company is ready to implement it",
            result: "A licence agreement",
            tag: "Lawyer",
          },
          {
            title: "Team and customers",
            result: "Acceleration, a startup grant",
            tag: "Astana Hub, QazInnovations",
          },
          { title: "Patent, partner, TRL 6+", result: "A state grant", tag: "Science Fund" },
        ],
      },
      p: [
        "Why: the most common mistake is to aim straight for a big grant. A course prototype usually lacks a patent, a partner and sales, and those are the goals of the next stages.",
        "Commercialisation grants are awarded by JSC “Science Fund”, and the expert review is carried out by the National Center of State Scientific and Technical Expertise. Below are the conditions of the 2026–2028 competition; they may differ in each new competition. If your result is software, settle the question of protection in advance: the competition requires a patent, while programs as such aren’t considered inventions (Patent Law, Art. 6).",
      ],
      table: {
        head: ["State grant requirement 2026–2028", "Condition"],
        rows: [
          ["Readiness level", "TRL 6 or higher at the time of application"],
          [
            "Protection of the result",
            "A valid patent with confirmation of rights on the application date",
          ],
          [
            "Registration",
            "The completed research is entered in the state register of results at the Expertise Center",
          ],
          ["Applicant", "An accredited research entity or an autonomous educational organisation"],
          [
            "Grant recipient",
            "An operating company (3 years of activity, taxes of 10 m ₸ a year or turnover of 50 m ₸) or a startup created after winning",
          ],
          [
            "Co-financing",
            "In money: from 25% for universities and state research organisations, from 30% for a startup, from 45% for other companies",
          ],
          ["Amount", "Up to 250 m ₸ per project"],
          [
            "Team",
            "3–5 people with higher education, including a marketer and an accountant with at least 3 years’ experience",
          ],
          [
            "Result",
            "Income during the project of at least 15% of the grant amount, then 3 years of reporting",
          ],
          [
            "Areas",
            "10 priorities, including ICT and AI, quality education and digital technologies in learning, and tourism",
          ],
        ],
      },
      rule: "Programme conditions change. Check every requirement against the programme’s official page and record the link and the date in the application passport.",
    },
    {
      h: "Step 5. Put together an application passport",
      figure: {
        kind: "chain",
        title: "Every requirement leads to a document",
        start: "A programme requirement",
        end: "A document in the package",
        items: ["The official page and the date", "One metric — one version", "One source"],
      },
      p: [
        "Why: if different documents give different review times, people stop trusting you. The application passport keeps all the figures in one place.",
      ],
      list: [
        "Each programme requirement → the official page → a document.",
        "Application passport: one metric — one version — one source. If different documents give different times, people stop trusting you.",
        "Demo: one reliable scenario on safe data, plus a backup recording.",
      ],
    },
    {
      h: "Step 5. Write a 90-day plan with stop criteria",
      figure: {
        kind: "timeline",
        title: "The case’s 90-day plan",
        unit: "days",
        items: [
          { from: 0, to: 30, label: "3 letters of intent" },
          { from: 30, to: 60, label: "1 paid pilot" },
          { from: 60, to: 90, label: "3 subscriptions" },
        ],
      },
      p: [
        "Why: a plan without a stop criterion turns into months of work on something that doesn’t work. Three periods. For each: a goal, a starting value, a target metric, a budget and a stop criterion — the condition under which the plan is revised. It is written down in advance, like the failure criterion of the hypothesis in M1.",
      ],
      table: {
        head: ["Days", "Goal", "Metric", "Budget", "Stop criterion"],
        rows: [
          [
            "1–30",
            "Confirm buyer demand",
            "0 → 3 letters of intent",
            "100,000 ₸",
            "Not a single letter: revise the segment",
          ],
          [
            "31–60",
            "Launch a paid pilot",
            "0 → 1 pilot",
            "200,000 ₸",
            "Nobody is ready to pay: revise the value",
          ],
          [
            "61–90",
            "Win the first customers",
            "0 → 3 subscriptions",
            "300,000 ₸",
            "Customers don’t renew: analyse the reasons",
          ],
        ],
      },
      rule: "Start the plan with the weakest criterion of the self-assessment. In the case these are co-financing and the financial plan, so the first 30 days go on letters of intent and a budget.",
    },
  ],
  terms: [
    ["Registration triggers", "A paid pilot, a contract, a grant, hiring, investment"],
    [
      "Commercialisation",
      "Applying research results to bring goods, processes and services to market and earn income",
    ],
    ["TRL", "Technology readiness level, a scale from 1 to 9"],
    ["Licence agreement", "The right to use a result for a fee; the rights stay with the owner"],
    [
      "Commercialisation centre",
      "An organisation or university unit that handles the commercialisation of results",
    ],
    ["Science Fund", "A joint-stock company that awards commercialisation grants"],
    [
      "Co-financing",
      "Funds from the applicant or a partner contributed to the project alongside the grant",
    ],
    ["Rights register", "Material, owner, basis, restrictions, evidence"],
    ["Application passport", "One metric — one version — one source"],
    ["Stop criterion", "A condition for revising the plan"],
  ],
  templates: [
    {
      name: "90-day plan",
      body: "Periods 1–30, 31–60, 61–90: goal, starting value, target metric, budget, stop criterion",
    },
    {
      name: "Self-assessment against the expert-review criteria",
      body: "Criterion | Score 1–9 | What confirms it | What to strengthen\nRelevance\nScientific and technical potential\nReadiness for commercialisation\nRisks\nMarket research\nEconomic indicators\nFinancial plan\nCo-financing",
    },
    {
      name: "Questions for the commercialisation centre",
      body: "1. Who owns the rights to my result?\n2. Which protection document fits, and what must I not publish before filing?\n3. Which TRL would you confirm, and what is missing for the next level?\n4. Which method is realistic: a licence, a startup or implementation at the university?\n5. Which programmes and partners fit now?",
    },
    { name: "Rights register", body: "Material | Owner | Basis for use | Restrictions | Evidence" },
  ],
  practice: {
    title: "Launch passport",
    minutes: 60,
    steps: [
      "Step 1. Decide which of the 3 decisions you need now. (5 min)",
      "Step 2. Choose a commercialisation method and determine the project’s TRL using the table. (10 min)",
      "Step 3. Score the project against the 8 criteria from 1 to 9 and state what confirms each score. (15 min)",
      "Step 4. Draw up a rights register covering all the project’s materials. (10 min)",
      "Step 5. Choose a programme (an accelerator or a grant), write out its requirements with links to the official pages and bring the metrics together in an application passport. (10 min)",
      "Step 5. Write a 90-day plan with stop criteria, starting with the weakest criterion. (10 min)",
    ],
    deliverable:
      "Launch passport: a criteria assessment + a rights register + an application passport + a 90-day plan.",
  },
  homework: [
    "Step 5. Show a 3-minute demo to an expert and write down the feedback.",
    "Step 4. Take the questions from the template to your university’s commercialisation centre and add the answers to the 90-day plan.",
  ],
  checklist: [
    "A commercialisation method is chosen, and it is clear why.",
    "The TRL is stated, together with what confirms it.",
    "Each of the 8 criteria has a score and a confirmation.",
    "It is clear who owns the rights to the result and to third-party components.",
    "Every programme requirement has a link to the official page and the date it was checked.",
    "The 90-day plan has stop criteria.",
  ],
  mistakes: [
    "Relying on Law No. 381-V: it is no longer in force; Law No. 103-VIII now applies.",
    "Overstating the TRL. A demonstration on your own data doesn’t yet mean working in realistic conditions.",
    "Publishing the result before settling the question of protection.",
    "Using the conditions of a past competition: they change, so read the current documentation.",
    "Treating a state grant as the only route. It is often more realistic to start with a licence or a pilot.",
  ],
  quiz: [
    {
      q: "Which of these is a trigger for registering a business?",
      options: ["The first interview", "A paid pilot", "Publishing a deployment"],
      correct: 1,
      why: "Receiving money under a contract requires a legal entity or a sole proprietorship.",
    },
    {
      q: "The project now has a partner and an investor, and its customers are companies. Which form is usually more convenient?",
      options: ["TOO (LLP)", "IP (sole proprietor)", "No registration"],
      correct: 0,
      why: "In a TOO shares can be split, it is a separate legal entity, and companies find it easier to work with.",
    },
    {
      q: "Which law currently governs the commercialisation of research results in Kazakhstan?",
      options: [
        "Commercialisation Law No. 381-V",
        "The Civil Code; there are no specific rules",
        "Law No. 103-VIII “On Science and Technology Policy”",
      ],
      correct: 2,
      why: "Law No. 103-VIII of 1 July 2024 replaced the former Law No. 381-V.",
    },
    {
      q: "What readiness level was required at the time of application in the 2026–2028 competition?",
      options: ["TRL 3 or higher", "TRL 6 or higher", "Only TRL 9"],
      correct: 1,
      why: "The methodology and the competition documentation require a starting level of at least TRL 6.",
    },
    {
      q: "The employer holds the rights, and the result was transferred under a licence. What is the author entitled to?",
      options: [
        "At least 30% of the contract amount",
        "Nothing: the rights aren’t theirs",
        "Exactly one average monthly salary",
      ],
      correct: 0,
      why: "That is set by Article 49 of Law No. 103-VIII, and there is no upper limit.",
    },
    {
      q: "How is co-financing scored in the economic expert review?",
      options: [
        "Having a partner gives 9 points at once",
        "It doesn’t affect the score",
        "1 point for every 3%, up to 9",
      ],
      correct: 2,
      why: "That scale is set by Order No. 517. The minimum amount is specified separately in the competition documentation.",
    },
    {
      q: "You have a prototype after its pilot, but no patent and no partner. Which step is realistic?",
      options: [
        "Apply for a state grant straight away",
        "Go to the commercialisation centre and look for a first customer",
        "Overstate the TRL in the application",
      ],
      correct: 1,
      why: "Without a patent and a partner the competition conditions aren’t met. Start with the rights and a first pilot.",
    },
  ],
};
