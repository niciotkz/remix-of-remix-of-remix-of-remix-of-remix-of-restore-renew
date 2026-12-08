import type { Lesson } from "../types";

export const lesson6: Lesson = {
  id: "m2-l6",
  num: 9,
  title: "Stage 6. Architecture and MVP",
  hours: 2,
  goal: "Design an architecture in which the novelty mechanism is visible, and build the MVP.",
  outcome:
    "An architecture diagram, a cost estimate, a working end-to-end scenario and a README. Interim defence — week 11 (15 points).",
  theory: [
    {
      h: "Why this lesson: why an MVP is not a cut-down version of everything you planned",
      figure: {
        kind: "stats",
        title: "Launching everything at once versus testing one scenario",
        caption:
          "Sources: internal reports on the HealthCare.gov launch (2013), the Dropbox founder’s account of the video MVP.",
        items: [
          {
            value: "≈ 6",
            label:
              "people managed to sign up for insurance on day one on a portal launched all at once",
            source: "HealthCare.gov, 2013",
          },
          {
            value: "5,000 → 75,000",
            label: "the waiting list grew overnight after a 3-minute video of one scenario",
            source: "Dropbox, 2007",
          },
        ],
      },
      p: [
        "You have a backlog, AGENTS.md and your first experience of delegation. Now it’s time to build what it was all for: a prototype on which you can test the hypothesis from M1. For that you need a diagram in which the novelty is visible, a cost estimate and one scenario that works from start to finish.",
        "The interim defence is in week 11, worth 15 points. What you show there is not the number of features but a working user path and the novelty mechanism on the diagram.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "Novelty only in words",
            "The diagram has no block that implements it",
            "The novelty mechanism on the diagram",
          ],
          [
            "Everything handed to the model",
            "Expensive, slow and unpredictable",
            "Code wherever possible",
          ],
          [
            "A complex pattern from the start",
            "Agents where a chain would do",
            "Patterns from simple to complex",
          ],
          [
            "The API bill comes as a surprise",
            "The budget runs out during pilot testing",
            "A cost estimate and limits",
          ],
          [
            "Many features, none finished",
            "Nothing to show at the defence",
            "One end-to-end scenario",
          ],
        ],
      },
      rule: "First the path from input to result with a stub, then the real model, then everything else.",
      example:
        "In 2013 the US health insurance portal HealthCare.gov was launched all at once, and on the first day, according to internal reports, about 6 people managed to sign up for insurance through it. Dropbox in 2007, instead of a product, showed a three-minute video of an end-to-end scenario, and the waiting list grew overnight from 5,000 to 75,000 people: the hypothesis was tested before everything was built.",
    },
    {
      h: "What a novelty mechanism, an architecture, an MVP and an end-to-end scenario are",
      figure: {
        kind: "formula",
        title: "Three layers of an app and the model",
        parts: [
          { label: "Browser", value: "Shows" },
          { label: "Server", value: "Decides and calls the model" },
          { label: "Model", value: "Works with meaning" },
          { label: "Database", value: "Stores" },
        ],
      },
      p: [
        "The architecture answers the question of what happens to the data from input to result and who is responsible for what: code, the model or a person.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Novelty mechanism",
            "The block of the diagram that implements the novelty statement from M1",
            "The novelty can be shown and tested",
          ],
          [
            "Architecture diagram",
            "5–8 blocks from input to result",
            "Shows where code, the model and a person work",
          ],
          [
            "Frontend, backend, database",
            "What the browser sees, what the server decides, what is stored",
            "Security boundaries",
          ],
          [
            "Pattern",
            "A standard design: a chain, RAG, an agent, a critic",
            "Don’t reinvent or overcomplicate",
          ],
          [
            "Rate limit",
            "A limit on requests and tokens per period",
            "The prototype won’t stall during pilot testing",
          ],
          ["MVP", "A minimum product for testing the hypothesis", "Test the main thing fast"],
          ["Stub", "A temporary answer in place of the model", "Check the whole chain first"],
          [
            "Wireframe",
            "A screen layout without colours or fonts",
            "Find extra steps before the code",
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
          { title: "Diagram and novelty", result: "5–8 blocks by layer", tag: "15 min" },
          { title: "Pattern", result: "Why nothing simpler", tag: "5 min" },
          { title: "Cost", result: "1 task and 1,000 a month", tag: "10 min" },
          { title: "Screens", result: "3–5 wireframes", tag: "10 min" },
          {
            title: "End-to-end scenario",
            result: "An MVP with a stub and a README",
            tag: "25 min",
          },
        ],
      },
      p: [
        "In this lesson you design the whole prototype and build the first working user path. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Draw the diagram by layers and pick out the novelty mechanism",
            "15 minutes",
            "An architecture diagram",
          ],
          [
            "2",
            "Choose the simplest pattern that fits",
            "5 minutes",
            "A pattern with a justification",
          ],
          [
            "3",
            "Work out the cost of a task and of a month of work",
            "10 minutes",
            "A cost estimate",
          ],
          [
            "4",
            "Draw the scenario’s screens and check them against the brief",
            "10 minutes",
            "Wireframes of 3–5 screens",
          ],
          [
            "5",
            "Give the agent the end-to-end scenario with a stub and write the README",
            "25 minutes",
            "A working path at a link",
          ],
        ],
      },
      rule: "At home you will replace the stub with the model, publish the MVP and prepare for the interim defence in week 11.",
    },
    {
      h: "Step 1. Show the novelty mechanism on the diagram",
      figure: {
        kind: "venn",
        title: "The novelty mechanism is where three conditions meet",
        center: "Novelty mechanism",
        items: [
          { title: "Stated in M1", text: "The error map and de-identification" },
          { title: "On the diagram", text: "A separate block you can point to" },
          { title: "Testable", text: "A test will show the block works" },
        ],
      },
      p: [
        "Why: at the defence you will be asked where in the prototype is what sets you apart from the analogues. The answer must be a block on the diagram, not a phrase.",
        "The diagram must have a specific block that implements the novelty statement from M1. In the case, the error map and de-identification were stated, so on the diagram they are separate blocks.",
      ],
      rule: "If you can’t point to the novelty mechanism on the diagram, there is no novelty in the prototype.",
    },
    {
      h: "Step 1. Draw a diagram of 5–8 blocks",
      figure: {
        kind: "chain",
        title: "A solution’s path in the running case",
        start: "Solution text",
        end: "Log",
        items: [
          "De-identification — code, novelty",
          "Splitting into steps — code",
          "Diagnosis using the error map — model, novelty",
          "Output check — code",
          "Interface — the teacher decides",
        ],
      },
      p: [
        "Why: the diagram shows where the model is really needed. Every block that code handles is cheaper, faster and more predictable.",
        "The diagram explains what happens to the data from input to result. Do everything that ordinary code can do with code: it is predictable, free and easier to check. Leave the model for work with meaning.",
      ],
      table: {
        head: ["Block in the case", "What it does", "Who does it"],
        rows: [
          ["1. Input", "Takes the text of the solution", "Code"],
          [
            "2. De-identification (novelty)",
            "Replaces names, class and school with labels",
            "Code",
          ],
          ["3. Splitting", "Divides the solution into steps", "Code"],
          [
            "4. Diagnosis using the error map (novelty)",
            "Finds the cause of the error and picks the next step",
            "Model",
          ],
          ["5. Output check", "Is there a quote from the solution, is the format right", "Code"],
          ["6. Interface", "Shows the table; the teacher makes the decision", "Code and a person"],
          ["7. Log", "Records what was checked and what it cost", "Code"],
        ],
      },
    },
    {
      h: "Step 1. Separate the layers: interface, server, database",
      figure: {
        kind: "cards",
        title: "What each layer must not do",
        items: [
          { title: "Browser", text: "Screens and forms", note: "No keys and no permission checks" },
          {
            title: "Server",
            text: "Logic and calling the model",
            note: "Don’t trust data from the browser",
          },
          {
            title: "Database",
            text: "Users, records, log",
            note: "No real personal data in a test database",
          },
          {
            title: "Sign-in and roles",
            text: "Who you are and what you may do",
            note: "Don’t write your own cryptography",
          },
        ],
      },
      p: [
        "Why: the agent will write code for any layer, but if you haven’t set the boundaries, the key will end up in the browser and the permission check where it’s easy to bypass.",
        "A prototype that people use has three layers. The agent will write code for any layer, but you set the boundaries between them: what the browser sees, what the server decides and what the database stores.",
      ],
      table: {
        head: ["Layer", "What it does", "A typical choice for an MVP", "What it must not do"],
        rows: [
          [
            "Interface (frontend)",
            "Screens, forms, loading and error states",
            "React with ready-made components (Next.js, TanStack Start), Tailwind CSS",
            "Store keys and check permissions",
          ],
          [
            "Server (backend, API)",
            "Logic, model calls with the key, permission checks",
            "The framework’s server functions, Node.js or Python (FastAPI)",
            "Trust data from the browser without checking",
          ],
          [
            "Database",
            "Users, records, log",
            "PostgreSQL; for a training prototype, SQLite",
            "Store real personal data in a test database",
          ],
          [
            "Sign-in and roles",
            "Who you are and what you may do",
            "A ready-made sign-in provider or a proven library",
            "Write your own cryptography",
          ],
        ],
      },
      rule: "The browser can’t be trusted: everything that decides “allowed or not” is checked on the server.",
      example:
        "The path of one request in the case: the teacher pastes a student’s solution → a server in Kazakhstan checks permissions and saves the record → only the text of the solution, without the student’s name, goes to the model → the review is saved in the database and appears on the screen.",
    },
    {
      h: "Step 2. Choose the simplest pattern",
      figure: {
        kind: "stages",
        title: "Patterns from simple to complex",
        here: "The case",
        current: 1,
        items: [
          { title: "One request", text: "The task is solved in one step" },
          { title: "A chain of steps", text: "The steps are known in advance" },
          { title: "RAG", text: "Grounded in your documents" },
          { title: "Agent", text: "The path depends on the data" },
          { title: "Agent + critic", text: "A second call checks the first" },
          { title: "Several agents", text: "The simple ones didn’t cope" },
        ],
      },
      p: [
        "Why: each step to the right adds cost, delay and new errors. Complexity must pay off in the test result, not in impressions.",
      ],
      table: {
        head: ["Pattern", "When to use it"],
        rows: [
          ["One request", "The task is solved in one step"],
          ["A chain of steps", "The steps are known in advance. Start with this"],
          ["RAG", "The answer must rely on your documents"],
          ["An agent with tools", "The path depends on intermediate data"],
          [
            "Agent + critic",
            "An error is costly: a second call checks the first. More expensive, but fewer errors",
          ],
          ["Several agents", "Simple options have been shown not to cope"],
        ],
      },
      rule: "Add complexity only when a test has shown that the simpler option doesn’t work.",
      example:
        "In the case a chain of steps was chosen: the steps are the same for every solution, and the map of 20 errors fits into the request. A critic as a second call will be added only if the tests in lesson 10 show more than 13% misses.",
    },
    {
      h: "Step 3. Work out the cost and set limits",
      figure: {
        kind: "equation",
        title: "Cost of the running case",
        caption: "Illustrative prices: input $1 per 1M tokens, output $4 per 1M.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "$0.004", label: "one call" },
          { value: "20", label: "calls per set" },
          { value: "$0.08", label: "a set of 10 works" },
          { value: "1,000", label: "sets a month" },
          { value: "$80", label: "a month" },
        ],
      },
      p: [
        "Why: a prototype whose cost is unpredictable can’t be given to people for pilot testing. Working it out before launch shows whether you fit the budget.",
        "Cost of a task ≈ ((input tokens × price) + (output tokens × price)) × number of calls. Check prices on the provider’s page: they change often, and different models differ tens of times over.",
        "A rate limit is a limit on requests and tokens per period. Prompt caching makes repeats cheaper if the start of the request is the same. Set the bounds in advance: how much can be spent and how long to wait.",
      ],
      example:
        "Illustrative prices: input $1 per 1M tokens, output $4 per 1M. For one call: 2,000 input tokens and 500 output = $0.002 + $0.002 = $0.004. A set of 10 solutions, 2 calls per solution (review and next step) = $0.08. 1,000 sets a month = $80.",
    },
    {
      h: "Step 4. Draw the scenario’s screens",
      figure: {
        kind: "cards",
        title: "Four states of every screen",
        items: [
          { title: "Loading", text: "The review is running", note: "“Reviewing the solution…”" },
          { title: "Empty", text: "No data yet", note: "“Paste the text of a solution”" },
          {
            title: "Error",
            text: "What happened and what to do",
            note: "“The file is over 1 MB, shorten it”",
          },
          { title: "Success", text: "The result", note: "A review table with quotes" },
        ],
      },
      p: [
        "Why: a teacher won’t puzzle over an unclear screen. Wireframes reveal extra steps before the agent programs them.",
        "UX is a person’s path to the result: how many steps, where they hesitate, what they see when something goes wrong. UI is what the screens look like. First the scenario and wireframes, then colours and fonts: a beautiful screen won’t save extra steps.",
      ],
      list: [
        "One screen — one main task and one main button.",
        "The system always shows its state: loading, empty, error, success (Nielsen’s heuristics).",
        "An error says what happened and how to fix it, not “Error 500”.",
        "Phone first: the screen works at a width of 375 px without horizontal scrolling.",
        "The subject’s notation looks the way people are used to: formulas through KaTeX, not “x^2/3”.",
        "Accessibility per WCAG 2.2: text contrast of at least 4.5:1, labels on fields, keyboard operation.",
        "A design system: the same buttons, spacing and colours; give the agent a link to the components, not “make it pretty”.",
      ],
      example:
        "A test with five users: give them the task “review a solution”, stay silent and note where the person got stuck. According to Jakob Nielsen, five people find most of an interface’s problems.",
    },
    {
      h: "Step 5. Build one end-to-end scenario",
      figure: {
        kind: "route",
        title: "From the stub to the defence",
        items: [
          {
            title: "Scenario with a stub",
            result: "The path from input to the table",
            tag: "Class",
          },
          { title: "Stub → model", result: "A real review", tag: "Home", home: true },
          { title: "Publishing and README", result: "The MVP at a link", tag: "Home", home: true },
          { title: "Interim defence", result: "15 points", tag: "Week 11", home: true },
        ],
      },
      p: [
        "Why: one scenario that works to the end tests the hypothesis. Ten started features test nothing.",
        "An MVP is a minimum product for testing the hypothesis, not a cut-down version of everything you planned. First build the path from input to result with a stub in place of the model, then connect the model. That way you quickly see that the whole chain works.",
      ],
      table: {
        head: ["In the case’s MVP", "Not now"],
        rows: [
          ["Uploading a solution as .txt", "Photos of exercise books and scans"],
          ["Review against 20 typical errors", "An error map editor"],
          ["A review table with quotes", "Sending tasks straight to the student"],
          ["A log of checks", "Personal accounts and roles"],
        ],
      },
    },
    {
      h: "Step 5. Describe the data model before the code",
      figure: {
        kind: "formula",
        title: "Entities of the running case",
        parts: [
          { label: "User", value: "The teacher" },
          { label: "Solution", value: "De-identified text" },
          { label: "Review", value: "Step, quote, cause" },
          { label: "Typical error", value: "From the map" },
        ],
      },
      p: [
        "Why: the agent writes tables fast, but only you can decide which data is needed and where among it the personal data is.",
        "Before you give the agent the database, describe the entities, fields and links: “solution”, “typical error”, “review”, “user”. The agent writes tables fast, but deciding what data is needed at all and where the personal data is — that’s up to you.",
      ],
      table: {
        head: ["Decision", "Why"],
        rows: [
          [
            "A relational database (PostgreSQL) by default",
            "Links, transactions, mature tools and hosting",
          ],
          [
            "Every table has a primary key; links go through foreign keys",
            "No duplicates and no “orphaned” records",
          ],
          [
            "The schema changes only through migrations",
            "Every change is reproducible and can be rolled back",
          ],
          ["Indexes on search and link fields", "Queries don’t slow down as the data grows"],
          [
            "A separate database user with minimal rights",
            "A leaked app key won’t let anyone delete everything",
          ],
          [
            "Scheduled backups and restore checks",
            "A backup that has never been restored from may not work",
          ],
        ],
      },
      rule: "In development and in prompts — only synthetic or de-identified data. Personal data appears only in production, in a database located in Kazakhstan.",
    },
    {
      h: "Step 5. Write the README and prepare for the defence",
      figure: {
        kind: "formula",
        title: "Five sections of the README",
        parts: [
          { label: "Purpose", value: "What and for whom" },
          { label: "Launch", value: "How to open it" },
          { label: "Example", value: "What to enter" },
          { label: "Limitations", value: "What it can’t do" },
          { label: "AI", value: "Where and how it is used" },
        ],
      },
      p: [
        "Why: the README is read by the teacher, experts and you yourself a month later. If the project can’t be launched from it, for them there is no project.",
        "The README explains to an outsider what the project is and how to launch it: purpose, launch, example, limitations, use of AI.",
        "At the interim defence (week 11), show the diagram with the novelty mechanism, a live end-to-end scenario, the cost estimate and the README.",
      ],
    },
  ],
  terms: [
    ["Novelty mechanism", "The prototype block that implements the novelty statement"],
    ["Architecture diagram", "The prototype’s blocks and the data’s path from input to result"],
    ["Agent + critic", "A second model call checks the first"],
    ["Rate limit", "A limit on the number of requests and tokens"],
    ["Prompt caching", "Reusing the start of a request"],
    ["MVP", "One end-to-end scenario for testing the hypothesis"],
    ["Stub", "A temporary stand-in for part of the system with a fixed answer"],
    ["README", "How to understand, launch and check the project"],
    ["Frontend", "The part of the app in the browser: screens and forms"],
    ["Backend", "The server side: logic, keys, access to the database"],
    ["API", "The rules by which the interface talks to the server"],
    ["UX", "The user’s path to the result"],
    ["UI", "The look and elements of the screens"],
    ["Wireframe", "A schematic screen layout without styling"],
    ["Design system", "A set of ready-made components and styling rules"],
    ["Migration", "A recorded change to the database schema"],
  ],
  templates: [
    {
      name: "Cost estimate",
      body: "Input per call: [N] tokens × [price per 1M]\nOutput per call: [N] tokens × [price per 1M]\nCalls per task: [N]\nCost of a task: [amount]\nTasks a month: [N]\nCost a month: [amount]\nPrice source and date: [link, date]",
    },
    {
      name: "README",
      body: "Purpose: [what problem it solves and for whom]\nLaunch: [link or steps]\nExample: [input → result]\nLimitations: [what it can’t do, where it goes wrong]\nUse of AI: [model, what the agent did, what a person checked]\nAuthors: [who]",
    },
    {
      name: "Prompt: architecture critique",
      body: "Here is the prototype’s diagram: [blocks]. Problem: [Problem Statement]. Novelty: [statement].\nFind the blocks that can be removed or replaced with ordinary code. Show where data gets lost, what happens when the model makes a mistake and whether the novelty mechanism is visible. Don’t praise; list only the problems.",
    },
    {
      name: "Interface brief for the agent",
      body: "User: [who]\nThe screen’s main task: [one action]\nScenario: [step 1 → step 2 → result]\nStates: loading, empty, error, success\nPhone: 375 px wide with no horizontal scrolling\nAccessibility: contrast, field labels, keyboard operation\nComponents: [design system or library]\nDon’t do: [what is unnecessary]",
    },
    {
      name: "Data model",
      body: "Entity | Fields and types | Primary key | Links | Any personal data | Where stored\n[solution] | [id, text, date] | [id] | [user] | [no] | [PostgreSQL, Kazakhstan]",
    },
    {
      name: "Prompt: database schema and data protection",
      body: "Create a PostgreSQL schema for the prototype: tables [entities from the data model]. Don’t touch the rest of the logic.\n- Store passwords only as a hash (Argon2id or bcrypt), never in plain text.\n- Take the database connection string from the DATABASE_URL environment variable, not from the code.\n- Send only the task text to the external model, without users’ names or IDs.\nIn the schema comments, mark which fields are personal data. At the end, show in which file the password is hashed and where the request to the model is built.",
    },
  ],
  practice: {
    title: "From the diagram to the MVP",
    minutes: 65,
    steps: [
      "Step 1. Draw a diagram of 5–8 blocks by the layers “interface — server — database”, highlight the novelty mechanism in colour and label each block: code or model. (15 min)",
      "Step 2. Choose a pattern and justify why nothing simpler will do. (5 min)",
      "Step 3. Work out the cost of one task and of 1,000 tasks a month. (10 min)",
      "Step 4. Draw wireframes of 3–5 screens of the scenario and check them against the interface brief: states, phone, accessibility. (10 min)",
      "Step 5. Give the agent the end-to-end scenario with a stub in place of the model and check it at the link. (20 min)",
      "Step 5. Write a draft README. (5 min)",
    ],
    deliverable:
      "A diagram + a cost estimate + an end-to-end scenario with a stub + a draft README.",
  },
  homework: [
    "Step 5. Replace the stub with the real model and get the scenario working on synthetic data.",
    "Step 5. Publish the MVP at a link, finish the README and prepare a demo for the interim defence in week 11.",
    "Step 5. Describe the data model by the template: entities, keys, links, where the personal data is and where it will be stored.",
  ],
  checklist: [
    "The novelty mechanism is visible on the diagram as a separate block.",
    "Each block says whether it is code or the model.",
    "The chosen pattern is justified: why nothing simpler.",
    "The cost estimate gives the price source and date.",
    "The end-to-end scenario runs from input to result at a public link.",
    "The README has limitations and a section on the use of AI.",
    "The layers are separated: keys and permission checks are only on the server.",
    "The key screen has been checked at 375 px wide and against the interface brief.",
    "You found in the code yourself where the password is hashed and where the request to the model is built.",
  ],
  mistakes: [
    "Starting with a multi-agent system. First a simple chain.",
    "Making an MVP with 10 features and none finished.",
    "Not working out the cost. A successful prototype may turn out more expensive than manual work.",
    "Giving the model what ordinary code does reliably.",
    "Drawing a diagram with no novelty mechanism.",
    "Checking permissions only in the interface: a hidden button doesn’t protect data.",
    "Changing the database schema by hand, without migrations.",
  ],
  quiz: [
    {
      q: "Which pattern do you start with?",
      options: ["Several agents", "Agent + critic", "A chain of steps"],
      correct: 2,
      why: "The simplest working architecture is the foundation. Add complexity only when it is shown to be necessary.",
    },
    {
      q: "A request: 2,000 input tokens at $1 per million, 500 output at $4 per million. The cost?",
      options: ["$0.004", "$0.04", "$0.0004"],
      correct: 0,
      why: "$0.002 + $0.002 = $0.004 per call.",
    },
    {
      q: "A set means 20 model calls, and one call costs $0.004. How much do 1,000 sets cost?",
      options: ["$8", "$80", "$800"],
      correct: 1,
      why: "$0.004 × 20 = $0.08 per set, × 1,000 = $80.",
    },
    {
      q: "The novelty mechanism can’t be shown on the diagram. What does that mean?",
      options: [
        "The prototype has no novelty yet",
        "The diagram is too simple",
        "The novelty will show up at the defence",
      ],
      correct: 0,
      why: "Novelty must be implemented by a specific block; otherwise it stays a statement.",
    },
    {
      q: "Which MVP is right?",
      options: [
        "10 features, none finished",
        "One end-to-end scenario that tests the hypothesis",
        "A beautiful interface with no result",
      ],
      correct: 1,
      why: "The aim of an MVP is to test the hypothesis, not to show the whole plan.",
    },
    {
      q: "What is better given to ordinary code rather than the model?",
      options: [
        "Matching a student’s reasoning to a typical error",
        "Explaining the cause of an error",
        "Replacing names with labels during de-identification",
      ],
      correct: 2,
      why: "Code is predictable and free. The model is needed where meaning matters.",
    },
    {
      q: "Where do you check whether a user may open someone else’s work?",
      options: [
        "In the interface: hide the button",
        "On the server with every request",
        "Nowhere, if the link is long",
      ],
      correct: 1,
      why: "A request to the server can be sent bypassing the interface, so the server checks permissions.",
    },
    {
      q: "What belongs to UX rather than UI?",
      options: ["The button colour", "How many steps to the result", "The heading font"],
      correct: 1,
      why: "UX is the path to the result; UI is the look.",
    },
    {
      q: "The database is backed up every night, but restoring from the backup has never been tested. What does that mean?",
      options: [
        "The data is reliably protected",
        "It’s unknown whether the backup will work: test the restore",
        "Backups aren’t needed if there’s HTTPS",
      ],
      correct: 1,
      why: "A backup is valuable only when you can restore from it.",
    },
  ],
};
