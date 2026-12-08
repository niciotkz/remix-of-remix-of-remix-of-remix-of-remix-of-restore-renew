import type { Syllabus } from "../types";

// English version of src/content/syllabus.ts: the programme document in the author's wording.
// Weeks, hours and points stay as in the Russian text (src/test/syllabus.test.ts checks them).
export const enSyllabus: Syllabus = {
  eyebrow: "Syllabus",
  title: "AI Agent Development",
  subtitle: "From a professional problem to an innovative prototype",
  note: "The syllabus describes the core of the course: modules 1–4, 72 academic hours. The research track, the startup track and the launch module (modules 5–7) are described with their criteria on the module pages; together with them the programme comes to 98 hours. The deep-dive lessons for each module are not counted in the hours: they are listed on the course programme page and in the “Going deeper” section of each module.",
  highlights: [
    { value: "16", label: "weeks" },
    { value: "72", label: "academic hours" },
    { value: "24 + 48 h", label: "in class and independent work" },
    { value: "60 / 100", label: "points to pass" },
  ],
  general: {
    title: "1. General information",
    head: ["Parameter", "Description"],
    rows: [
      [
        "Programme title",
        "AI Agent Development: from a professional problem to an innovative prototype",
      ],
      [
        "Format",
        "A practice-oriented project course: hands-on lectures, workshops, consultations, a defence",
      ],
      [
        "Workload (recommended)",
        "16 weeks, 72 academic hours: 24 h in class (hands-on sessions), 48 h of project and independent work",
      ],
      [
        "Audience",
        "Students of any field (education, economics and finance, law, agriculture, engineering and others)",
      ],
      [
        "Entry requirements",
        "Basic digital literacy. No programming experience is needed: the AI agent writes the code, and the student is responsible for setting the task, checking the result and understanding the solution",
      ],
      [
        "Main tool",
        "Codex (an AI agent for software development). The tool is secondary: the outcome of the programme is the student’s own prototype",
      ],
      [
        "Programme principle",
        "One student — one professional problem — one AI agent — one working prototype",
      ],
      [
        "Final result",
        "A working prototype with justified novelty, a testing report, a public demonstration and a portfolio entry",
      ],
    ],
  },
  goal: {
    title: "2. Aim and objectives",
    goalLabel: "Aim",
    goal: "to teach students to create innovative solutions in their professional field with the help of an AI agent. The programme is more than training in Codex: the tool is a means of development, and the main result is the student’s own prototype, which solves a real professional problem and has novelty.",
    tasksLabel: "Objectives",
    tasks: [
      "build an understanding of what AI agents can and cannot do;",
      "teach students to identify and formulate professional problems that AI can help solve;",
      "master the full development cycle with an agent: setting the task, context, delegation, checking, fixing;",
      "teach students to create working applications, algorithms and tools;",
      "build a culture of verification: checking code, facts, logic, security and quality;",
      "teach students to justify novelty, compare their work with analogues and test a hypothesis on cases;",
      "teach students to publish a prototype and demonstrate it convincingly.",
    ],
  },
  concept: {
    title: "3. Programme concept",
    stages: [
      {
        name: "Professional problem",
        text: "The student identifies a specific problem in their field that AI can help solve",
      },
      {
        name: "Mastering the AI agent",
        text: "Learns to set tasks for Codex, work with the project context, delegate development, check the code and fix errors",
      },
      {
        name: "A solution with novelty",
        text: "Creates not a standard website or chatbot but a prototype with a unique scenario, logic or a new way of solving the task",
      },
      {
        name: "Verification and pilot testing",
        text: "Tests the prototype on real or training cases, compares it with the existing approach and confirms its value",
      },
    ],
  },
  competencies: {
    title: "4. Competencies and learning outcomes",
    head: ["Competency", "After the course the student can"],
    rows: [
      [
        "Problem Discovery",
        "identify professional problems, interview the people who face them and analyse existing solutions",
      ],
      [
        "AI and AI Agent Literacy",
        "explain what an AI agent does well and where it makes mistakes; assess risks (hallucinations, vulnerabilities, data leaks)",
      ],
      [
        "Agentic Development",
        "formulate tasks for Codex, set the project context, break the work into stages and delegate them to the agent",
      ],
      [
        "Prototype Engineering",
        "create working applications, algorithms and tools with the help of the agent",
      ],
      [
        "Verification & Testing",
        "check the code, facts, logic, security and quality of the result; write tests and record defects",
      ],
      [
        "Innovation & Validation",
        "justify novelty, compare with analogues, formulate and test a hypothesis",
      ],
      [
        "Deployment & Presentation",
        "publish the prototype and demonstrate how it works to the target audience",
      ],
    ],
  },
  plan: {
    title: "5. Course schedule",
    note: "Every week ends with a required artefact, which is recorded in the project repository and in the log of work with the agent.",
    head: ["Wk", "Topic and content", "Competency", "Artefact"],
    blocks: [
      {
        title: "Block 1. Professional problem",
        weeks: [
          {
            week: 1,
            topic:
              "Introduction. Finding a problem: interviews with professionals, analysis of work processes, criteria for “suitable for AI”",
            competency: "Problem Discovery",
            artifact:
              "Problem ideas (3–5) and a problem passport: who suffers, what the loss is, how to measure it",
          },
          {
            week: 2,
            topic:
              "Analysis of existing solutions. A map of analogues, finding a “white spot”. Formulating a hypothesis",
            competency: "Problem Discovery",
            artifact:
              "A review of 5+ analogues; a novelty statement and a search log; a solution hypothesis; the choice of problem",
          },
        ],
      },
      {
        title: "Block 2. Mastering the AI agent",
        weeks: [
          {
            week: 3,
            topic:
              "AI and AI agents: capabilities, limitations and risks. The workplace (Codex, GitHub, Vercel) and a first prototype for your own problem",
            competency: "AI and AI Agent Literacy",
            artifact: "A published prototype and a project passport with a risk map",
          },
          {
            week: 4,
            topic:
              "Getting to know Codex: the environment, access rights, safe work with files and data",
            competency: "Agentic Development",
            artifact: "A configured working environment; the first run of the agent",
          },
          {
            week: 5,
            topic:
              "Setting tasks: the structure of an assignment, acceptance criteria, the project context (AGENTS.md, a description of the architecture)",
            competency: "Agentic Development",
            artifact: "A project context file; 3 tasks for the agent with acceptance criteria",
          },
          {
            week: 6,
            topic:
              "Delegating stages: planning, breaking the work into tasks, iterations, rollback. A log of the dialogue with the agent",
            competency: "Agentic Development",
            artifact: "A development plan; a log of prompts and decisions",
          },
        ],
      },
      {
        title: "Block 3. A solution with novelty",
        weeks: [
          {
            week: 7,
            topic:
              "Designing the mechanism of the solution: where the novelty lies — an algorithm, a combination of methods, a scenario, an adaptation",
            competency: "Innovation & Validation",
            artifact: "The solution concept: a mechanism that delivers the novelty statement",
          },
          {
            week: 8,
            topic:
              "Prototype architecture. Data: sources, quality, privacy. Choosing the stack together with the agent",
            competency: "Prototype Engineering",
            artifact: "An architecture diagram; a dataset / knowledge base",
          },
          {
            week: 9,
            topic: "Developing the MVP: the core logic of the solution",
            competency: "Prototype Engineering",
            artifact: "An MVP with a working main scenario",
          },
          {
            week: 10,
            topic:
              "Checking the agent’s code: reading, review, tests, debugging. The student explains every module",
            competency: "Verification & Testing",
            artifact: "A test suite; a code review report",
          },
          {
            week: 11,
            topic:
              "Developing the prototype: interface, error handling, explainability of the result. Interim defence of the MVP",
            competency: "Prototype Engineering",
            artifact: "Prototype v1; interim defence",
          },
        ],
      },
      {
        title: "Block 4. Verification and pilot testing",
        weeks: [
          {
            week: 12,
            topic:
              "Checking facts, logic and security: tests for errors, edge cases, hallucinations, vulnerabilities",
            competency: "Verification & Testing",
            artifact: "A verification report and a list of fixed defects",
          },
          {
            week: 13,
            topic:
              "Pilot design: real or training cases, metrics, a baseline approach for comparison",
            competency: "Innovation & Validation",
            artifact: "A pilot protocol",
          },
          {
            week: 14,
            topic:
              "Running the pilot and analysing the results. Comparison with the existing approach",
            competency: "Innovation & Validation",
            artifact: "Comparison results; the hypothesis confirmed or refuted",
          },
        ],
      },
      {
        title: "Completion",
        weeks: [
          {
            week: 15,
            topic:
              "Publishing the prototype, documentation, preparing the demonstration and the pitch",
            competency: "Deployment & Presentation",
            artifact: "A published prototype; a user guide; a demonstration script",
          },
          {
            week: 16,
            topic: "Final defence and demonstration. Reflection, portfolio",
            competency: "Deployment & Presentation",
            artifact: "The defence; the final package of materials",
          },
        ],
      },
    ],
  },
  examples: {
    title: "6. Examples of prototypes by field",
    note: "It is important that students from different fields do not build the same projects with only the name changed. The novelty is built into the mechanism of the solution itself.",
    head: ["Field", "Prototype", "Novelty"],
    rows: [
      [
        "Education",
        "An AI agent that does not just generate tasks but finds errors in a student’s reasoning, identifies the cause of the misunderstanding and picks the next learning step",
        "Adaptation to the type of error and the dynamics of thinking",
      ],
      [
        "Economics and finance",
        "An agent that analyses a small business’s financial model, finds the causes of cash gaps and tests several development scenarios",
        "Explaining causes and comparing alternative decisions, not just a forecast",
      ],
      [
        "Law",
        "An agent that matches a situation against the regulatory documents provided, finds contradictions and points out which facts are missing for a legal analysis",
        "A verifiable chain of reasoning with references to sources",
      ],
      [
        "Agriculture",
        "An agent that uses weather data, soil characteristics and farm conditions to compare irrigation options and explains the trade-off between water use and yield",
        "Personalised scenarios with a justified choice",
      ],
      [
        "Engineering and technical fields",
        "An agent that analyses sensor readings from training equipment, finds anomalies and suggests a sequence of diagnostic checks",
        "Moving from detecting an anomaly to an explainable diagnosis",
      ],
    ],
  },
  project: {
    title: "7. Final project requirements",
    lead: "The final prototype must meet five requirements:",
    requirements: [
      { name: "Professional significance", text: "it solves a specific task in the field." },
      {
        name: "Novelty",
        text: "it offers a mechanism or approach that differs from known solutions.",
      },
      {
        name: "Functionality",
        text: "there is a working prototype, not just an idea or a presentation.",
      },
      { name: "Verifiability", text: "testing has been done and the results are shown." },
      {
        name: "Author’s contribution",
        text: "the student understands the architecture of the solution, can explain its logic and can check the AI’s work on their own.",
      },
    ],
    nuanceLabel: "An important nuance.",
    nuance:
      "Not every student prototype will be a scientific invention. Novelty can be applied: a new working algorithm, a combination of methods, an adaptation to a local professional task or an original user scenario. It has to be confirmed by comparison with existing solutions.",
    deliverablesTitle: "Contents of the final package",
    deliverables: [
      "Problem passport and review of analogues",
      "A working published prototype and a code repository",
      "Project context file and the log of work with the AI agent",
      "Verification and testing report",
      "Pilot protocol and the results of comparison with the existing approach",
      "Presentation and demonstration (8–10 minutes) with answers to questions",
    ],
  },
  grading: {
    title: "8. Assessment",
    head: ["Element", "Points", "When"],
    rows: [
      { item: "Problem passport, review of analogues, hypothesis", points: 10, when: "Week 2" },
      {
        item: "Project context and the log of work with the agent",
        points: 10,
        when: "Weeks 5–6, updated until the end of the course",
      },
      { item: "MVP and interim defence", points: 15, when: "Week 11" },
      { item: "Verification and testing report", points: 15, when: "Week 12" },
      { item: "Pilot testing and confirmation of novelty", points: 15, when: "Week 14" },
      { item: "Final prototype (functionality, quality)", points: 25, when: "Week 16" },
      {
        item: "Defence and understanding of the architecture (oral questions)",
        points: 10,
        when: "Week 16",
      },
    ],
    totalLabel: "Total",
    criteriaTitle: "Final project criteria",
    criteria: {
      head: ["Criterion", "High level", "Insufficient level"],
      rows: [
        [
          "Professional significance",
          "The problem is specific, confirmed by the people who face it, and there is a measurable effect",
          "The problem is abstract or far-fetched",
        ],
        [
          "Novelty",
          "The difference from analogues is formulated and confirmed by comparison",
          "A standard chatbot or website without its own mechanism",
        ],
        [
          "Functionality",
          "The main scenario works reliably and can be reproduced",
          "Only a mock-up or a presentation",
        ],
        [
          "Verifiability",
          "There are tests, metrics, results on cases and a comparison with a baseline",
          "No testing was done, or it was not documented",
        ],
        [
          "Author’s contribution",
          "The student explains the architecture, finds and fixes the agent’s errors",
          "Cannot explain the code and the logic",
        ],
      ],
    },
    passRule:
      "To pass, a student needs at least 60 points, and the minimum level must be reached on each of the five criteria of the final project. A defence without a working prototype is not accepted.",
  },
  policy: {
    title: "9. AI use policy and safety",
    items: [
      "Using the AI agent is allowed and required, but every step is recorded in the log; a result the student cannot explain is not accepted.",
      "The student is responsible for checking the agent’s facts, code and conclusions.",
      "Personal, confidential and commercially sensitive data are not uploaded to the project; the pilot uses anonymised or training data.",
      "For projects in high-risk areas (law, medicine, finance, engineering safety), the prototype is presented as a training one and does not replace a professional decision.",
      "Sources, data and solutions borrowed from analogues are stated explicitly.",
    ],
  },
  resources: {
    title: "10. Resources and infrastructure",
    items: [
      "Access to Codex and a development environment (local or in the cloud)",
      "A repository for each project (a version control system)",
      "A platform for publishing the prototype (hosting for static and server applications)",
      "Templates: problem passport, project context file, prompt log, verification report, pilot protocol",
      "Professional mentors in each field for consultations and for assessing how significant the problems are",
    ],
  },
  organization: {
    title: "11. Recommendations on organisation",
    paragraphs: [
      "The programme is built around the principle “one student — one professional problem — one AI agent — one working prototype”. This keeps Codex a means of development, and the outcome of the training is a professional competency and an innovative project that the student can add to their portfolio.",
      "The workload, the number of weeks and the points can be adapted to the format of your organisation (an intensive course, a semester, a module).",
    ],
  },
};
