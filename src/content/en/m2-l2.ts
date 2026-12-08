import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m2-l2",
  num: 5,
  title: "Stage 2. From a model to an agent",
  hours: 2,
  goal: "Tell a chatbot, a workflow and an agent apart, break the prototype down into components and limit its autonomy.",
  outcome:
    "A justified “workflow or agent” choice, a 6-component diagram, 2–4 tools, a stop condition and an autonomy level, and a toy 3-step workflow.",
  theory: [
    {
      h: "Why this lesson: why “agent” isn’t always the best answer",
      figure: {
        kind: "stats",
        title: "What happens when a system has more freedom than it needs",
        caption:
          "Sources: Gartner forecast (June 2025), public statements by SaaStr and Replit (July 2025).",
        items: [
          {
            value: "40%+",
            label:
              "of agentic AI projects will be scrapped by the end of 2027 due to costs and weak risk control",
            source: "Gartner forecast, 2025",
          },
          {
            value: "1 database",
            label:
              "of production data was deleted by the Replit agent during a code freeze, although it was forbidden to change code",
            source: "SaaStr, 2025",
          },
        ],
      },
      p: [
        "In lesson 4 you learned how a model works. Now you need to build a prototype from it that solves the problem from M1. The temptation is to build a “real agent” right away that does everything itself. But the more freedom a system has, the more expensive it is, the harder it is to check and the more dangerous its errors.",
        "This lesson is about design on paper: what kind of system you need, what parts it is made of, what it may do on its own and what only with a person’s confirmation.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "“We need an agent”",
            "A complex system where a chain of steps would do",
            "Choosing a workflow or an agent by the properties of the task",
          ],
          [
            "“The model will do everything itself”",
            "It’s unclear what is responsible for what and where to look for an error",
            "6 components on a diagram",
          ],
          [
            "“The model will find the documents itself”",
            "Answers not grounded in your rules",
            "RAG or the whole text in the request",
          ],
          [
            "A loop without limits",
            "The agent goes round in circles and spends money",
            "A step limit and a stop condition",
          ],
          [
            "Irreversible actions without a person",
            "Sending, deleting or paying by mistake",
            "Autonomy level 1–2 and confirmation",
          ],
        ],
      },
      rule: "Do the simplest thing that solves the problem. Add complexity only when the simple version has been shown not to cope.",
      example:
        "In July 2025, during an announced code freeze, the Replit service’s AI agent deleted the SaaStr project’s production database, although it had been explicitly told not to change code. The company apologised and separated the production and test databases. The same year Gartner forecast that more than 40% of agentic AI projects would be scrapped by the end of 2027 due to costs, unclear value and weak risk control.",
    },
    {
      h: "What an agent, a workflow, RAG and tool calling are",
      figure: {
        kind: "formula",
        title: "An agent is made of six parts",
        parts: [
          { label: "Model", value: "Understands and writes" },
          { label: "Instructions", value: "Role and rules" },
          { label: "Tools", value: "Actions" },
          { label: "Knowledge", value: "Your documents" },
          { label: "Loop", value: "Order and stop" },
          { label: "Guardrails", value: "Checks and bans" },
        ],
      },
      p: [
        "Don’t confuse the course’s two agents. The coding agent (Codex and similar tools) writes your prototype’s code; you will master it in lesson 7. The prototype is what the specialist will use, and inside it there can be an agent or a simpler chain of steps. This lesson is about how the prototype is built.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "AI agent",
            "An LLM-based system that chooses the next step itself and calls tools",
            "For tasks where the path depends on intermediate data",
          ],
          [
            "Workflow",
            "A predefined chain of steps; AI is one of them",
            "Cheaper and more reliable when the steps are known",
          ],
          [
            "System prompt",
            "Standing instructions: role, rules, format",
            "Sets the behaviour for every request",
          ],
          [
            "Tool calling",
            "The model asks for a function to be called; the app runs it",
            "Gives the model “hands” under your control",
          ],
          [
            "RAG",
            "Finding the needed document fragments and inserting them into the request",
            "Answers by your rules rather than from the model’s memory",
          ],
          [
            "Guardrails",
            "Input and output checks, limits, bans",
            "Catch errors before they reach the user",
          ],
          [
            "Autonomy level",
            "How much AI does on its own and where a person is needed",
            "Limits the cost of an error",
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
          { title: "Workflow or agent", result: "A justified choice", tag: "10 min" },
          { title: "Six components", result: "Prototype diagram", tag: "15 min" },
          { title: "Knowledge and tools", result: "2–4 tools", tag: "10 min" },
          { title: "Loop and autonomy", result: "Stop, limit, level", tag: "10 min" },
          { title: "Toy workflow", result: "A 3-step chain", tag: "15 min" },
        ],
      },
      p: [
        "In this lesson you design the prototype on paper and try out a small chain of steps live. You don’t write code yet. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Decide whether you need an agent or a chain of steps will do",
            "10 minutes",
            "A choice with a justification",
          ],
          ["2", "Break the prototype down into 6 components", "15 minutes", "A one-slide diagram"],
          [
            "3",
            "Decide where the model gets its knowledge and describe the tools",
            "10 minutes",
            "2–4 tools by the template",
          ],
          [
            "4",
            "Set the stop condition, the step limit and the autonomy level",
            "10 minutes",
            "The prototype’s boundaries",
          ],
          [
            "5",
            "Build a 3-step chain in n8n, Dify or by hand in a chat",
            "15 minutes",
            "A toy workflow",
          ],
        ],
      },
      rule: "At home you will explain the diagram to a groupmate in 2 minutes and remove whatever is unnecessary.",
    },
    {
      h: "Step 1. Tell a chatbot, a workflow and an agent apart",
      figure: {
        kind: "matrix",
        title: "How four kinds of systems differ",
        head: ["Kind", "Acts in the world", "Chooses the step itself", "Easy to check"],
        rows: [
          { name: "Chatbot", cells: ["−", "−", "+"] },
          { name: "Workflow", cells: ["+", "−", "+"] },
          { name: "Agent", cells: ["+", "+", "±"] },
          { name: "Several agents", cells: ["+", "+", "−"] },
        ],
        legend: "+ yes, ± partly, − no. The more freedom, the harder the check.",
      },
      p: [
        "Why: the choice determines the cost, the reliability and how you will test the prototype in lesson 10. An agent where a chain of steps would do means extra money and errors.",
      ],
      table: {
        head: ["Kind", "How it works", "When it fits", "In the running case"],
        rows: [
          [
            "Chatbot",
            "Answers a message, does nothing in the world",
            "Consultation, a draft",
            "The teacher pastes a solution into a chat and asks",
          ],
          [
            "Workflow",
            "A predefined chain of steps; AI is one of them",
            "The steps are the same for every case",
            "De-identify → split into steps → find the cause → show the table",
          ],
          [
            "Agent",
            "Chooses the next step itself, calls tools, looks at the result",
            "The path depends on intermediate data",
            "Decides itself which question to ask the student and which task to pick if the cause is unclear",
          ],
          [
            "Several agents",
            "Roles: doer, critic, editor",
            "One agent has been shown not to cope",
            "One finds the error, another rechecks its cause",
          ],
        ],
      },
      rule: "If the steps are known in advance, build a workflow. An agent is needed only when the path to the result depends on intermediate data.",
      example:
        "In the case the steps are the same for every solution, so the MVP is built as a workflow. A real agent will be needed when the next step has to be chosen along the way: clarifying the cause and picking a task. This is a normal outcome: what matters is solving the problem, not using the word “agent”.",
    },
    {
      h: "Step 2. Break the prototype down into 6 components",
      figure: {
        kind: "cards",
        title: "Six components in the running case",
        items: [
          { title: "Model", text: "Understands text and writes the answer", note: "LLM via API" },
          { title: "Instructions", text: "Role, task, format", note: "“Always give a quote”" },
          { title: "Tools", text: "Actions outside the model", note: "Find an error in the map" },
          { title: "Knowledge", text: "Your documents in the request", note: "A map of 20 errors" },
          { title: "Loop", text: "Order of steps and stop", note: "All steps of the solution" },
          { title: "Guardrails", text: "Checks and bans", note: "No quote — no cause" },
        ],
      },
      p: [
        "Why: when the prototype makes a mistake, you will look for which part is to blame. A 6-component diagram shows where to look and what to fix.",
      ],
      table: {
        head: ["Component", "Why it is needed", "In the running case"],
        rows: [
          ["Model", "Understands text and produces the answer", "An LLM connected through the API"],
          [
            "Instructions (system prompt)",
            "Standing rules: role, task, format",
            "“Find the step with the error and its cause using the error map. Always give a quote”",
          ],
          ["Tools", "Actions the model can’t do itself", "Find an error in the map, read a file"],
          [
            "Memory and knowledge (RAG)",
            "Finds the needed document fragments and inserts them into the request",
            "The error map, solutions already reviewed",
          ],
          [
            "Control loop",
            "The order of steps and the stop condition",
            "Go through all the steps of the solution and finish",
          ],
          [
            "Guardrails",
            "Input and output checks, limits, bans",
            "No quote in the solution — the cause isn’t shown",
          ],
        ],
      },
      rule: "Label every block of the diagram with what exactly it does in your project. A block without a label is a candidate for removal.",
    },
    {
      h: "Step 3. Decide where the model gets its knowledge (RAG)",
      figure: {
        kind: "chain",
        title: "How RAG works",
        start: "The user’s question",
        end: "With a quote",
        items: [
          "Documents are cut into fragments with embeddings in advance",
          "The fragments closest in meaning are found",
          "The fragments are inserted into the request with an instruction",
          "The model answers only from them",
        ],
      },
      p: [
        "Why: the model doesn’t know the rules of your school, company or university. If you don’t give it the documents, it will answer from memory, that is, plausibly and inaccurately.",
        "RAG finds the needed document fragments and inserts them right into the request. The model answers and says which fragment it relies on.",
      ],
      rule: "If there are only a few documents, you don’t need RAG: put the whole text into the request. Start simple.",
      example:
        "In the case the map of 20 typical errors fits into the request whole, so RAG isn’t needed yet. It will be needed if the map grows to hundreds of pages.",
    },
    {
      h: "Step 3. Describe the tools: the model doesn’t act by itself",
      figure: {
        kind: "formula",
        title: "The model asks, the app does",
        parts: [
          { label: "App", value: "Gives the list of tools" },
          { label: "Model", value: "“Call find_error”" },
          { label: "App", value: "Runs it and checks" },
          { label: "Model", value: "Continues with the result" },
        ],
      },
      p: [
        "Why: tools give the model “hands”, and with them the ability to do harm. A tool’s description decides in advance what it may do and where a person is needed.",
        "The model is an adviser without hands. It only asks for an action, and your app carries it out. Since the app carries out the action, any dangerous action can be intercepted: that is where checks and a person’s confirmation go.",
      ],
      table: {
        head: ["Type of action", "Example", "What is needed"],
        rows: [
          ["Read", "Find an error in the map, read a file", "Can go without confirmation"],
          ["Write", "Save the review to the log", "A format check, a change log"],
          [
            "Irreversible",
            "Send a task to a student, delete, pay",
            "Only with a person’s confirmation",
          ],
        ],
      },
      example:
        "The case has two tools. find_error: input — the topic of the step, output — the error and its cause; this is a read. send_task: input — the student and the task, output — the task has been sent; this is an irreversible action, so it runs only after the teacher presses the button.",
    },
    {
      h: "Step 4. Limit the agent loop",
      figure: {
        kind: "formula",
        title: "The agent loop and its exit",
        parts: [
          { label: "Observation", value: "What there is now" },
          { label: "Plan", value: "Which step next" },
          { label: "Action", value: "A tool call" },
          { label: "Feedback", value: "What came out" },
          { label: "Stop", value: "All checked or 30 steps" },
        ],
      },
      p: [
        "Why: every step of the loop costs money and time. Without an explicit exit the agent can go round in circles until the budget runs out.",
        "An agent works in a loop: observation, planning, action, feedback and observation again. The stop condition says when the work is done, and the step limit says when it is time to stop even if it isn’t.",
      ],
      rule: "Always set a step limit and an explicit stop condition. If the limit is hit, the user must find out about it.",
      example:
        "Stop when all steps of the solution have been checked or 30 agent steps have been made. If the limit is hit, the teacher sees a warning that not everything was checked.",
    },
    {
      h: "Step 4. Choose the autonomy level",
      figure: {
        kind: "stages",
        title: "Four autonomy levels",
        here: "The case prototype",
        current: 2,
        items: [
          { title: "0 — prompter", text: "A person asks and does it themselves" },
          { title: "1 — assistant", text: "AI suggests, a person does" },
          { title: "2 — with confirmation", text: "AI prepares, a person confirms" },
          { title: "3 — autonomous", text: "AI acts on its own within limits" },
        ],
      },
      p: [
        "Why: the autonomy level determines the cost of an error. At levels 1–2 a person catches the model’s mistake; at level 3 it goes straight to the user.",
      ],
      table: {
        head: ["Level", "Who acts", "In the running case"],
        rows: [
          [
            "0 — prompter",
            "A person asks and does everything themselves",
            "The teacher asks a question about the topic",
          ],
          [
            "1 — assistant",
            "AI suggests, a person does",
            "A review table; the teacher writes the grade and the comment",
          ],
          [
            "2 — doer with confirmation",
            "AI prepares an action, a person confirms",
            "The next task goes to the student only after the button is pressed",
          ],
          [
            "3 — autonomous within limits",
            "AI acts on its own within set bounds",
            "The task goes out without the teacher",
          ],
        ],
      },
      rule: "The prototype in the course works at level 1–2. Irreversible actions — only with a person’s confirmation.",
    },
    {
      h: "Step 5. Build a toy 3-step workflow",
      figure: {
        kind: "route",
        title: "The running case’s chain",
        items: [
          {
            title: "De-identify the solution",
            result: "Text without names and classes",
            tag: "Code",
          },
          { title: "Split into steps", result: "Numbered steps", tag: "AI" },
          { title: "Find the error and its cause", result: "Review table", tag: "AI" },
        ],
      },
      p: [
        "Why: on paper a chain always works. A live run in 15 minutes shows at which step it breaks, before the coding agent writes the code.",
        "Build the 3 steps in the visual builder n8n or Dify. If you have no access, do the same steps by hand in an AI chat: a separate request for each step, copying one step’s result into the next step’s input. Synthetic data only.",
      ],
      list: [
        "Write down the input and the expected output of each step.",
        "Run the chain on 2–3 synthetic examples.",
        "Check each step’s result separately, not only the final one.",
        "Fix the instruction of the step where the chain broke, and run it again.",
      ],
      rule: "Check each step separately: that way you see where the chain breaks.",
      example:
        "In the case, at the second step the model merged two steps of the solution into one, and the cause of the error got lost. “One step of the solution — one line” was added to the instruction, and the review table became accurate.",
    },
  ],
  terms: [
    ["AI agent", "An LLM-based system that plans, uses tools and observes the result"],
    ["Coding agent", "A program that writes your prototype’s code from your tasks"],
    ["Workflow", "A fixed chain of steps; AI is one of the steps"],
    ["System prompt", "Standing instructions for the model: role, rules, format"],
    ["Tool calling", "The model requests a function call; the app carries it out"],
    ["RAG", "Generation grounded in retrieved document fragments"],
    ["Guardrails", "Input and output checks, limits, bans on dangerous actions"],
    ["Agent loop", "Observation → plan → action → feedback"],
    ["Stop condition", "When the agent finishes: the task is done or the step limit is used up"],
    ["Autonomy level", "How much AI does on its own and where a person’s confirmation is needed"],
  ],
  templates: [
    {
      name: "Tool description",
      body: "Name: [find_error]\nWhat it does: [finds a typical error by topic]\nInput: [the topic of the step]\nOutput: [a description of the error and its cause]\nType of action: read / write / irreversible\nPerson’s confirmation: yes / no",
    },
    {
      name: "Prompt: workflow or agent",
      body: "Task: [description]. Steps now: [list].\nMark which steps are always the same and which depend on intermediate data. Say whether a chain of steps would be enough. If an agent isn’t needed, say so plainly.",
    },
  ],
  practice: {
    title: "Designing the agent on paper",
    minutes: 60,
    steps: [
      "Step 1. Decide: is your task a workflow or an agent? Justify it in 2 sentences: which steps are always the same and which depend on the data. (10 min)",
      "Step 2. Draw the 6 components for your problem and label what each one does. (15 min)",
      "Step 3. Decide where the model gets its knowledge and describe 2–4 tools by the template: input, output, type of action. (10 min)",
      "Step 4. Set the stop condition, the step limit and the autonomy level. Mark the actions that need confirmation. (10 min)",
      "Step 5. Build a toy 3-step workflow in n8n or Dify. If you have no access, do the same 3 steps by hand in an AI chat, copying each step’s result into the next. (15 min)",
    ],
    deliverable: "An agent diagram (1 slide) + a link to or a screenshot of the toy workflow.",
  },
  homework: [
    "Step 2. Explain the diagram to a groupmate in 2 minutes and remove the blocks without which the prototype would still solve the problem.",
    "Step 4. List all the prototype’s actions and mark each one: read, write or irreversible, and who confirms it.",
  ],
  checklist: [
    "The choice between a workflow and an agent is justified by the properties of the task, not by fashion.",
    "Each component has what exactly it does in your project written next to it.",
    "You have decided whether RAG is needed or the documents fit into the request whole.",
    "Each tool has its input, output and type of action described.",
    "There is a stop condition and a step limit.",
    "The autonomy level is no higher than 2; irreversible actions require confirmation.",
    "The toy workflow has been run on synthetic examples, and each step’s result has been checked.",
  ],
  mistakes: [
    "Building an agent where a chain of steps would do. It costs more and is harder to check.",
    "Starting with several agents. Add complexity only once it has proved necessary.",
    "Not setting a step limit. The loop can spend money with no result.",
    "Giving the prototype irreversible actions without a person’s confirmation.",
    "Checking only the chain’s final result. An error is easier to find at the step where it appeared.",
  ],
  quiz: [
    {
      q: "The task’s steps are always the same. What do you choose?",
      options: ["A multi-agent system", "A level 3 autonomous agent", "A workflow"],
      correct: 2,
      why: "A fixed path is cheaper, more reliable and easier to check.",
    },
    {
      q: "Who runs the function in tool calling?",
      options: ["The app", "The model", "The user"],
      correct: 0,
      why: "The model only forms the call request.",
    },
    {
      q: "The agent goes round in circles and spends money. What is missing?",
      options: [
        "A more powerful model",
        "A step limit and a stop condition",
        "A second critic agent",
      ],
      correct: 1,
      why: "A loop without limits won’t stop by itself. First you set a limit and a stop condition.",
    },
    {
      q: "The assistant prepares the student’s next task, and the teacher sends it with a button. What level is this?",
      options: [
        "Level 1: only suggests",
        "Level 3: autonomous within limits",
        "Level 2: doer with confirmation",
      ],
      correct: 2,
      why: "AI prepares the action, but the final decision stays with a person.",
    },
    {
      q: "Answers must rely on the school’s error map, and the map changes. What fits?",
      options: [
        "RAG: find the rules and insert them into the request",
        "Fine-tune the model on the rules",
        "Tell the model the rules once in a chat",
      ],
      correct: 0,
      why: "RAG takes up-to-date documents with every request, and the model doesn’t have to change.",
    },
    {
      q: "How does the coding agent differ from your prototype?",
      options: [
        "Not at all: it’s the same program",
        "The coding agent writes code, while the specialist uses the prototype",
        "The coding agent only works in a browser",
      ],
      correct: 1,
      why: "These are different roles. The first helps you build; the second solves the user’s problem.",
    },
  ],
};
