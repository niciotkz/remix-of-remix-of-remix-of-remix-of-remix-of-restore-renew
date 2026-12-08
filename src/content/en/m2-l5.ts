import type { Lesson } from "../types";

export const lesson5: Lesson = {
  id: "m2-l5",
  num: 8,
  title: "Stage 5. Context, tasks, delegation",
  hours: 2,
  goal: "Learn to break a goal down and give the agent the context it can’t guess.",
  outcome: "A MoSCoW backlog, AGENTS.md and a delegation log (10 points, weeks 5–6).",
  theory: [
    {
      h: "Why this lesson: why it’s easy to work slower with an agent than without one",
      figure: {
        kind: "bars",
        title: "Experienced developers with AI tools",
        caption: "METR, 2025: 16 developers, 246 tasks in their own projects.",
        groups: [
          {
            label: "Speed of work",
            bars: [
              { label: "Expected speed-up", value: 24 },
              { label: "Speed-up felt after the work", value: 20 },
              { label: "Actual slowdown", value: 19, accent: true },
            ],
          },
        ],
      },
      p: [
        "In lesson 7 the agent did its first small task. From here on there will be many tasks, and the key skill will be not programming but setting tasks: what to delegate, in what order, with what context and how to accept the result.",
        "Without this the agent spends time guessing, and you spend it on rework. By the end of the lesson you will have a backlog, AGENTS.md and a delegation log: that is 10 points, due in weeks 5–6.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "“Build the whole app”",
            "The result can’t be checked or rolled back in parts",
            "A backlog of small tasks",
          ],
          [
            "“Everything is important”",
            "Must swells, and you never get to testing the hypothesis",
            "MoSCoW",
          ],
          ["“The agent remembers”", "Rules get lost in a long session", "AGENTS.md"],
          ["Taking “done” on trust", "Illusory completion", "A Definition of Done and a check"],
          [
            "“I’ll write it down later”",
            "No proof of your contribution",
            "Logging right after the task",
          ],
        ],
      },
      rule: "You give the agent a task, not responsibility: you decide, check and accept.",
      example:
        "In a METR study (2025), experienced developers worked on tasks in their own projects with and without AI tools. Before the work they expected to be 24% faster, afterwards they believed they had been 20% faster, but the measurement showed they were 19% slower: time went into explaining, waiting and checking. Feeling fast isn’t being fast.",
    },
    {
      h: "What a backlog, AGENTS.md, a Definition of Done and a delegation log are",
      figure: {
        kind: "formula",
        title: "The delegation loop",
        parts: [
          { label: "Task", value: "From the backlog" },
          { label: "Plan", value: "Before the code" },
          { label: "Implementation", value: "In a branch" },
          { label: "Check", value: "Against the DoD" },
          { label: "Feedback", value: "What to fix" },
          { label: "Version", value: "Commit and log" },
        ],
      },
      p: [
        "The agent writes the code, but the responsibility stays with you. You decide what to do, check the result and accept it. The work is like managing a very fast intern: they try hard, don’t know the context and are sometimes confidently wrong.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Backlog",
            "An ordered list of small checkable tasks",
            "The agent gets tasks one at a time",
          ],
          [
            "MoSCoW",
            "Must, Should, Could, Won’t",
            "Shows what you can’t test the hypothesis without",
          ],
          [
            "Definition of Done",
            "A shared completion criterion for all tasks",
            "“Done” means the same thing every time",
          ],
          [
            "Context window",
            "How much text the model takes into account at once",
            "Explains why the agent forgets",
          ],
          [
            "AGENTS.md",
            "A file of project rules for the agent",
            "Rules don’t get lost between sessions",
          ],
          [
            "Few-shot",
            "1–2 examples of the right answer in the request",
            "The model hits the format more accurately",
          ],
          ["Illusory completion", "“Done”, but the result doesn’t work", "The most common failure"],
          [
            "Delegation log",
            "What was asked, what came back, what was fixed",
            "Proves your contribution; 10 points",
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
          { title: "Goal → tasks", result: "A backlog of 10–15 tasks", tag: "15 min" },
          { title: "Priorities", result: "MoSCoW and DoD", tag: "5 min" },
          { title: "Context", result: "AGENTS.md", tag: "15 min" },
          { title: "The first Must task", result: "An accepted PR", tag: "25 min" },
          { title: "Log", result: "The first entry", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you become the one who sets the agent’s tasks: you break down the goal, give context and accept the work. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          ["1", "Break the MVP down into small checkable tasks", "15 minutes", "A backlog"],
          [
            "2",
            "Set priorities and write the completion criterion",
            "5 minutes",
            "MoSCoW and a Definition of Done",
          ],
          ["3", "Write down the project rules for the agent", "15 minutes", "AGENTS.md"],
          [
            "4",
            "Take the first Must task through the delegation loop",
            "25 minutes",
            "An accepted PR",
          ],
          ["5", "Record the task in the log", "10 minutes", "A log with the first entry"],
        ],
      },
      rule: "At home you will complete 2 more Must tasks and hand in the backlog, AGENTS.md and the log: 10 points, weeks 5–6.",
    },
    {
      h: "Step 1. Break the goal down into small tasks",
      figure: {
        kind: "chain",
        title: "From the goal to a task for the agent",
        start: "The prototype’s goal",
        end: "10 minutes to check",
        items: ["Epics: upload, review, table", "Task: an upload page for .txt files up to 1 MB"],
      },
      p: [
        "Why: the agent will do a big task badly, and you won’t be able to check it. A small one can be checked in 10 minutes and rolled back without losing the rest.",
        "Goal → large parts (epics) → small checkable tasks (the backlog). The agent will do a big task badly, and you won’t be able to check it.",
      ],
      table: {
        head: ["Bad", "Good"],
        rows: [
          [
            "Build an app for reviewing solutions",
            "Add a page for uploading a .txt file up to 1 MB and show its text",
          ],
          ["Improve the interface", "Show the review as a table: step, quote, cause, next step"],
          [
            "Connect the AI",
            "Send one solution and one typical error to the model and show the answer",
          ],
        ],
      },
      rule: "One task = one PR = checked in 10 minutes.",
    },
    {
      h: "Step 2. Set priorities and a completion criterion",
      figure: {
        kind: "equation",
        title: "The running case’s backlog",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "5", label: "Must" },
          { value: "3", label: "Should" },
          { value: "2", label: "Could" },
          { value: "2", label: "Won’t" },
          { value: "12", label: "tasks in the backlog" },
        ],
      },
      p: [
        "Why: there won’t be time for everything. Priorities protect what matters: first comes what you can’t test the hypothesis from M1 without.",
        "MoSCoW sets the priorities. A Definition of Done is a shared completion criterion for all tasks: for example, the scenario has been walked through by hand, there are no keys or real data, and the log is updated.",
      ],
      table: {
        head: ["Category", "Meaning", "In the running case"],
        rows: [
          [
            "Must",
            "Without it the hypothesis can’t be tested",
            "Upload, review using the error map, a table with causes",
          ],
          ["Should", "Important, but you can do without it", "Exporting the table to a file"],
          ["Could", "A nice extra", "Highlighting the quote in the solution text"],
          [
            "Won’t (for now)",
            "Deliberately not doing it",
            "User roles, integration with other systems",
          ],
        ],
      },
      list: [
        "The scenario has been walked through by hand at the link.",
        "Only the needed files have changed.",
        "There are no keys or real data.",
        "The delegation log has been updated.",
      ],
      rule: "Write down Won’t explicitly: that way it is clear what you have deliberately given up.",
    },
    {
      h: "Step 3. Give the agent context: AGENTS.md",
      figure: {
        kind: "contrast",
        title: "Without context and with AGENTS.md",
        bad: "Without context",
        good: "With AGENTS.md",
        rows: [
          ["The agent guesses the stack and commands", "The stack and commands are written down"],
          ["Adds libraries for no reason", "A ban in the rules"],
          ["Rules from the chat get lost", "Rules in a file, read every time"],
          ["“Done” means something different each time", "A Definition of Done in one place"],
        ],
      },
      p: [
        "Why: the agent knows only what you have given it. Context it can’t guess is the main lever of quality.",
        "The agent knows only what you have given it and what is in the repository. The context window is limited: in a long session early details get lost. So it is better to start a new task in a new session and keep standing rules in a file.",
        "AGENTS.md is a rules file in the project root. Codex and other agents read it before working: the stack, structure, commands, bans, style.",
      ],
      rule: "If you tell the agent something a second time, write it down in AGENTS.md.",
    },
    {
      h: "Step 3. Write a six-block request",
      figure: {
        kind: "formula",
        title: "A request of six blocks",
        parts: [
          { label: "Role", value: "Who it acts as" },
          { label: "Goal", value: "What to get" },
          { label: "Context", value: "What to know" },
          { label: "Constraints", value: "What is not allowed" },
          { label: "Format", value: "How to present it" },
          { label: "Criterion", value: "When it’s done" },
        ],
      },
      p: [
        "Why: this request is for the model inside your prototype. What the user sees depends on it.",
      ],
      table: {
        head: ["Block", "Question", "In the running case"],
        rows: [
          [
            "Role",
            "Who does the model act as?",
            "An experienced maths teacher reviewing a solution",
          ],
          [
            "Goal",
            "What needs to be produced?",
            "Find the step with the error, its cause and the next learning step",
          ],
          [
            "Context",
            "What does it need to know?",
            "The map of typical errors and the text of the solution",
          ],
          [
            "Constraints",
            "What is not allowed?",
            "Don’t invent causes, don’t advise outside the error map",
          ],
          [
            "Result format",
            "How should the answer be presented?",
            "A table: step, quote, cause, next step",
          ],
          [
            "Completion criterion",
            "How do you know it’s done?",
            "All steps have been checked, and every error has a quote",
          ],
        ],
      },
      example:
        "Boosters: few-shot — 1–2 examples of the right answer right in the request; a structured answer — a table or JSON, so the result can be checked automatically.",
    },
    {
      h: "Step 3. Connect extensions with care",
      figure: {
        kind: "outcomes",
        title: "Should you connect an extension",
        items: [
          { title: "Connect", text: "Needed for the task, read-only access", tone: "go" },
          { title: "Think it over", text: "Gives write access or access to data", tone: "change" },
          { title: "Don’t connect", text: "“Just in case” or an unknown author", tone: "stop" },
        ],
      },
      p: [
        "Why: an extension gives the agent new data and actions, and so new risks from lesson 6.",
        "Skills are the agent’s abilities; MCP is an open protocol for connecting data and actions; plugins are ready-made extensions. Every extension is new access, so connect only what is needed.",
      ],
    },
    {
      h: "Step 4. Go through the delegation loop",
      figure: {
        kind: "route",
        title: "Who does what in the loop",
        items: [
          { title: "Task", result: "One task from the backlog", tag: "You" },
          { title: "Plan", result: "What it will change, before code", tag: "Agent" },
          { title: "Implementation", result: "Changes in a branch", tag: "Agent" },
          { title: "Check", result: "Against the Definition of Done", tag: "You" },
          { title: "Version", result: "Merge and a log entry", tag: "You" },
        ],
      },
      p: [
        "Why: the loop doesn’t let you accept work on trust. Every round ends with a check and an entry, so errors are caught right away rather than a week later.",
        "Ask the agent to describe a plan first: which files it will change and how. A mistake in a plan is cheaper to fix than one in code. Then comes implementation in a branch, a check against the Definition of Done and feedback: what to fix. The round ends with a version: a merge and a log entry.",
      ],
      rule: "Accept work against the completion criterion, not the agent’s words.",
      example:
        "In the case the first Must task was “Add .txt file upload”. The agent described a plan of 3 changes, and the plan was accepted. The check showed that the form accepted a file of any size. Feedback: “Limit the size to 1 MB and show a clear error”. The second round passed the check, the PR was accepted and the entry went into the log.",
    },
    {
      h: "Step 4. Recognise delegation failures",
      figure: {
        kind: "cards",
        title: "Five failures and how to recognise them",
        items: [
          {
            title: "Goal drift",
            text: "Solves a different task",
            note: "Bring it back to the criterion",
          },
          {
            title: "Illusory completion",
            text: "“Done”, but it doesn’t work",
            note: "Check it yourself",
          },
          { title: "Lost context", text: "Forgets decisions", note: "A new session, AGENTS.md" },
          {
            title: "Extra dependencies",
            text: "New libraries for no reason",
            note: "A ban and the diff",
          },
          {
            title: "Cascade of edits",
            text: "One edit breaks three places",
            note: "Revert and a smaller task",
          },
        ],
      },
      p: [
        "Why: everyone gets the same failures. Once you recognise a failure by its signs, you spend minutes rather than an hour arguing with the agent.",
      ],
      table: {
        head: ["Failure", "What it looks like", "What to do"],
        rows: [
          [
            "Goal drift",
            "The agent solves a different task",
            "Bring it back to the completion criterion, roll back the extras",
          ],
          [
            "Illusory completion",
            "“Done”, but it doesn’t work",
            "Check it yourself, ask for the steps to check",
          ],
          [
            "Lost context",
            "Forgets decisions in a long session",
            "A new session and an entry in AGENTS.md",
          ],
          [
            "Extra dependencies",
            "Added libraries for no reason",
            "A ban in AGENTS.md, checking the diff",
          ],
          ["Cascade of edits", "One fix breaks three places", "Revert and a smaller task"],
        ],
      },
    },
    {
      h: "Step 5. Keep a delegation log",
      figure: {
        kind: "formula",
        title: "One line of the log",
        parts: [
          { label: "Date", value: "12 Mar" },
          { label: "What was asked", value: "File upload" },
          { label: "What came back", value: "Any size" },
          { label: "What was fixed", value: "A 1 MB limit" },
          { label: "Accepted", value: "Yes" },
          { label: "Commit", value: "a1b2c3" },
        ],
      },
      p: [
        "Why: in a month you won’t remember what you decided yourself and what the agent did. The log remembers for you and proves your authorship at the defence.",
        "The log shows your contribution: what you decided, what the agent did, what you checked and changed. It is worth 10 points and is proof of authorship: under Article 23 of the AI law, a result is protected only if a person made a creative contribution.",
      ],
      rule: "Write entries right after the task. A log written after the fact loses details and its value as evidence.",
      example:
        "12 Mar | Add file upload | The form works but accepts any size | Asked for a 1 MB limit | Yes | a1b2c3",
    },
  ],
  terms: [
    ["Backlog", "An ordered list of small checkable tasks"],
    ["MoSCoW", "Must / Should / Could / Won’t"],
    ["Definition of Done", "A shared completion criterion"],
    ["Context window", "How many tokens the model takes into account in one request"],
    ["AGENTS.md", "The project rules for the agent"],
    ["Few-shot", "Examples of right answers in the request"],
    [
      "Illusory completion",
      "The agent reports that everything is done, but the result doesn’t work",
    ],
    ["Delegation log", "A record of tasks: what was asked, what came back, what was fixed"],
    ["MCP", "A protocol for connecting data and actions to an agent"],
  ],
  templates: [
    {
      name: "AGENTS.md",
      body: "Goal: [what the prototype does and for whom]\nStack: [technologies]\nStructure: [where things are]\nCommands: [run, tests]\nBans: don’t work in the main branch; don’t add libraries without agreement; don’t store keys or real data\nStyle: [interface language, design]\nDone: [Definition of Done]\nAt the end of each task, write what you changed and how to check it.",
    },
    {
      name: "Six-block request",
      body: "Role, goal, context, constraints, result format, completion criterion",
    },
    { name: "Delegation loop", body: "Task → plan → implementation → check → feedback → version" },
    {
      name: "Delegation log",
      body: "Date | What was asked | What came back | What was fixed | Accepted (yes/no) | Commit",
    },
  ],
  practice: {
    title: "Backlog and AGENTS.md",
    minutes: 70,
    steps: [
      "Step 1. Break the MVP down into 10–15 small tasks, each checkable in 10 minutes. (15 min)",
      "Step 2. Mark MoSCoW and write a Definition of Done of 4–6 points. (5 min)",
      "Step 3. Create AGENTS.md by the template. (15 min)",
      "Step 4. Take the first Must task through the delegation loop: task → plan → implementation → check. (25 min)",
      "Step 5. Record it in the delegation log. (10 min)",
    ],
    deliverable: "A backlog + AGENTS.md + a delegation log with the first entry.",
  },
  homework: [
    "Step 4. Complete 2 more Must tasks. The log must have at least 3 entries, at least one with a failure and a fix.",
    "Step 5. Hand in the backlog, AGENTS.md and the log. Due in weeks 5–6.",
  ],
  checklist: [
    "Every backlog task can be checked in 10 minutes.",
    "Must contains only what the hypothesis can’t be tested without.",
    "Won’t is written down explicitly.",
    "AGENTS.md contains bans, commands and the completion criterion.",
    "The log has at least 3 entries with commits, one with a failure and a fix.",
  ],
  mistakes: [
    "Giving the agent the task “build the whole app”. The result can be neither checked nor rolled back in parts.",
    "Putting everything into Must. Then there are no priorities.",
    "Keeping the rules only in your head or in the chat. The agent will lose them.",
    "Accepting work on the agent’s word rather than against the completion criterion.",
    "Filling in the log after the fact: details and evidential value get lost.",
  ],
  quiz: [
    {
      q: "The agent wrote “all done”, but the form doesn’t submit. This is…",
      options: ["Goal drift", "A cascade of edits", "Illusory completion"],
      correct: 2,
      why: "The completion criterion must be checked by you, not by the agent’s words.",
    },
    {
      q: "Which task suits the agent?",
      options: [
        "Build an app for reviewing solutions",
        "Add a page for uploading a .txt file up to 1 MB and show its text",
        "Improve the interface so it looks nice",
      ],
      correct: 1,
      why: "The task is small, and its result can be checked in a few minutes.",
    },
    {
      q: "In a long session the agent forgot your architecture decision. What will help?",
      options: [
        "Write the decision in AGENTS.md and start a new session",
        "Repeat it in every message",
        "Switch to a more expensive model",
      ],
      correct: 0,
      why: "The context window is limited, and the agent reads the rules file every time it works.",
    },
    {
      q: "What does Won’t mean in MoSCoW?",
      options: [
        "Something that is never needed",
        "Low-quality tasks",
        "Something deliberately not done now",
      ],
      correct: 2,
      why: "An explicit refusal protects the MVP from creeping scope. The decision can be revisited later.",
    },
    {
      q: "Fixing one error broke 3 other places. What do you do?",
      options: [
        "Ask the agent to keep fixing in the same task",
        "Revert and set a smaller task",
        "Accept it and sort it out later",
      ],
      correct: 1,
      why: "A cascade of edits is cured by rolling back to a working version, not by new edits on top.",
    },
    {
      q: "What is the delegation log for, besides the grade?",
      options: [
        "It shows your contribution: what you decided and what you checked",
        "It speeds up the model",
        "It replaces the README",
      ],
      correct: 0,
      why: "At the defence you’ll be asked what you did and what the agent did. The log also confirms your creative contribution.",
    },
  ],
};
