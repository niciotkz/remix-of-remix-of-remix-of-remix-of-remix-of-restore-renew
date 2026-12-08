import type { Lesson } from "../types";

export const lesson9: Lesson = {
  id: "m2-l9",
  num: 12,
  title: "Stage 9. Presentation and defence",
  hours: 2,
  goal: "Prepare a 7–10 minute defence and answers to questions.",
  outcome:
    "Slides, a rehearsed demo, answers to 10 likely questions (the defence is worth 35 points).",
  theory: [
    {
      h: "Why this lesson: how a good project can be lost in 8 minutes",
      figure: {
        kind: "stats",
        title: "The price of one unchecked sentence in a demo",
        caption:
          "Source: the fall in Alphabet’s shares after the Bard promotional video (February 2023). The rest is the course’s defence format.",
        items: [
          {
            value: "≈ $100B",
            label:
              "of Alphabet’s market value lost in a day after Bard’s mistake in a promotional demo",
            source: "Alphabet, 2023",
          },
          {
            value: "8–10 min",
            label: "for the defence, including a live demo",
            source: "Course format",
          },
          {
            value: "2 min",
            label: "a backup recording of the demo in case something fails",
            source: "Running case",
          },
        ],
      },
      p: [
        "The prototype is published and the reports are ready. What remains is to show it to people who are seeing the project for the first time and will decide within 8–10 minutes. The defence is worth 35 course points, and it is also a rehearsal for a conversation with an employer, a grant foundation or an accelerator.",
        "You already have almost everything for it: the defence is assembled from the artefacts made in the course. This lesson is about how to arrange them, show them and stand up for them under questioning.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          ["Slides as text", "The committee reads instead of listening", "The slide rule"],
          [
            "A demo “however it goes”",
            "A failure on stage eats up the time",
            "One scenario and a backup recording",
          ],
          [
            "The agent wrote the code, nothing to explain",
            "Doubts about authorship",
            "The log and retelling in your own words",
          ],
          [
            "A question about data catches you off guard",
            "An unsure answer about security",
            "An architecture and security slide",
          ],
          [
            "Everything is forgotten after the defence",
            "Nobody sees the work",
            "A one-page portfolio",
          ],
        ],
      },
      rule: "A defence assesses not how much you did, but how clearly you explain what you did and why it can be trusted.",
      example:
        "In February 2023 Google showed its Bard chatbot in a promotional video, and it got a fact about the James Webb telescope wrong. Astronomers noticed the mistake, and within a day Alphabet lost about $100 billion in market value. One unchecked sentence in a demo cost more than the whole video.",
    },
    {
      h: "What a defence structure, a demo scenario and a portfolio are",
      figure: {
        kind: "formula",
        title: "What a defence is assembled from",
        parts: [
          { label: "Course artefacts", value: "Already done" },
          { label: "Slides", value: "8–10, headline = conclusion" },
          { label: "Demo", value: "One scenario" },
          { label: "Answers", value: "10 questions" },
          { label: "Portfolio", value: "One page" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: how to convince people in 8 minutes that the problem is real, the solution works and you understand how it is built.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Defence structure",
            "7 parts from the problem to the plans",
            "Nothing important gets lost",
          ],
          [
            "Conclusion headline",
            "The slide headline states the main point",
            "The idea is clear without explanation",
          ],
          [
            "Demo scenario",
            "One user path rehearsed in advance",
            "The demo doesn’t turn into debugging",
          ],
          [
            "Backup recording",
            "A video of the demo in case something fails",
            "A failure doesn’t eat up the defence",
          ],
          [
            "Your own contribution",
            "What you decided and checked",
            "The main question about working with an agent",
          ],
          [
            "Examiner prompt",
            "The model asks awkward questions",
            "A rehearsal before the committee",
          ],
          ["Portfolio", "One page with links to everything", "An artefact for an employer"],
        ],
      },
    },
    {
      h: "Where to start: the 5 steps of this lesson",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "Structure and slides", result: "8–10 slides", tag: "25 min" },
          { title: "Likely questions", result: "10 questions and answers", tag: "15 min" },
          { title: "Demo and rehearsal", result: "8 minutes against a timer", tag: "15 min" },
          { title: "Awkward questions", result: "3 questions from a classmate", tag: "10 min" },
          { title: "Portfolio", result: "One page", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you put together your talk and rehearse it before you face the committee. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Assemble the slides by the structure; each headline is a conclusion",
            "25 minutes",
            "8–10 slides",
          ],
          [
            "2",
            "Write down likely questions, including ones about data and security",
            "15 minutes",
            "10 questions and answers",
          ],
          ["3", "Rehearse with a timer and a live demo", "15 minutes", "An 8-minute talk"],
          ["4", "Answer a classmate’s awkward questions", "10 minutes", "Improved answers"],
          ["5", "Put together a portfolio page", "10 minutes", "A link to the portfolio"],
        ],
      },
      rule: "After the pilot in M3 you will complete the “Evidence” slide and hold one more rehearsal.",
    },
    {
      h: "Step 1. Build the defence by the structure",
      figure: {
        kind: "timeline",
        title: "An 8-minute defence",
        unit: "min",
        items: [
          { from: 0, to: 1, label: "Problem" },
          { from: 1, to: 2, label: "Existing solutions" },
          { from: 2, to: 3, label: "Novelty" },
          { from: 3, to: 5, label: "Demonstration" },
          { from: 5, to: 6, label: "How it works" },
          { from: 6, to: 7, label: "Evidence" },
          { from: 7, to: 8, label: "Results and plans" },
        ],
      },
      p: [
        "Why: the committee has little time and many projects. A familiar structure helps it follow your thinking and helps you not to forget anything.",
        "Almost everything is ready: the defence is assembled from the artefacts you made in the course.",
      ],
      table: {
        head: ["Part", "Minutes", "What to say", "Where to get it"],
        rows: [
          ["Problem (with numbers)", "1", "Who loses how much", "Problem Passport"],
          ["Existing solutions", "1", "What the analogues don’t do", "Analogue matrix"],
          ["Novelty", "1", "How you differ and how that was checked", "Novelty statement"],
          ["Demonstration", "2", "One scenario from sign-in to result", "Prototype"],
          [
            "How it works (architecture)",
            "1",
            "The diagram, the novelty mechanism, where the data is stored",
            "Lesson 9",
          ],
          ["Evidence", "1", "Tests and the pilot", "Lessons 10 and 14"],
          [
            "Results and plans",
            "1",
            "What was confirmed, limitations, what’s next",
            "The hypothesis from M1",
          ],
        ],
      },
      rule: "Pilot results will appear only in M3, the next module. For now prepare the structure, the demo and answers to questions, and complete the “Evidence” slide before the defence.",
    },
    {
      h: "Step 1. Make each slide headline a conclusion",
      figure: {
        kind: "contrast",
        title: "A headline is a conclusion, not a topic",
        bad: "Bad headline",
        good: "Good headline",
        rows: [
          ["Results", "Reviewing a set of works went down from 43 to 28 minutes"],
          [
            "Analogues",
            "None of the 6 analogues finds the cause of an error from the error map without sending names outside",
          ],
          ["Architecture", "De-identification happens before the model is called"],
        ],
      },
      p: [
        "Why: the committee reads a headline in a second. If it holds a conclusion, the slide is clear before you even start speaking.",
        "One slide, one idea. Numbers in large type. Sources labelled. No paragraphs of text: the slide helps people listen to you, it doesn’t replace you. A headline is a conclusion, not the name of a topic.",
      ],
      table: {
        head: ["Bad headline", "Good headline"],
        rows: [
          ["Results", "Reviewing a set of works went down from 43 to 28 minutes"],
          [
            "Analogues",
            "None of the 6 analogues finds the cause of an error from the error map without sending names outside",
          ],
          ["Architecture", "De-identification happens before the model is called"],
        ],
      },
    },
    {
      h: "Step 2. Prepare for questions about authorship",
      figure: {
        kind: "chain",
        title: "If you can’t explain a block of the diagram",
        start: "The block is unclear",
        end: "I understand it myself",
        items: [
          "Ask the agent to explain the block",
          "Retell it in your own words without help",
          "Explain it to a classmate in a minute",
        ],
      },
      p: [
        "Why: this is the main question for a project made with an agent. The answer “the agent did everything” cancels out the work, while the delegation log proves it.",
        "The defence checks that you understand your project. The agent may have written the code, but you are the one who will have to explain it.",
      ],
      table: {
        head: ["Question", "What they expect", "Where the answer comes from"],
        rows: [
          [
            "What exactly did you do, and what did the agent do?",
            "Concrete examples",
            "Delegation log",
          ],
          [
            "Why this architecture?",
            "Why not something simpler",
            "The diagram and the choice of pattern",
          ],
          [
            "What happens if the model makes a mistake?",
            "What check there is and who decides",
            "Risk map",
          ],
          ["How did you check the result?", "Numbers and sample size", "Verification report"],
          ["What didn’t work?", "An honest answer", "Error classes, limitations"],
        ],
      },
      rule: "If you can’t explain a block of your diagram, ask the agent to explain it and retell it in your own words without help.",
    },
    {
      h: "Step 2. Prepare an architecture and security slide",
      figure: {
        kind: "formula",
        title: "The “How it works” slide",
        parts: [
          { label: "Three layers", value: "Interface, server, database" },
          { label: "Data", value: "Where it is stored" },
          { label: "Protection", value: "Keys and personal data" },
          { label: "Failure", value: "How we roll back" },
        ],
      },
      p: [
        "Why: the committee will ask not only “what does it do” but also “where is the data and what happens if it fails”. One slide prepared in advance lets you answer these questions calmly.",
        "The committee will ask not only “what does it do” but also “where is the data and what happens if it fails”. Prepare one slide: the three layers of the app, where the data is stored, how the keys and personal data are protected, and how you will roll back after a failure.",
      ],
      table: {
        head: ["Committee’s question", "A strong answer"],
        rows: [
          [
            "Where is users’ data stored?",
            "In PostgreSQL with a provider in Kazakhstan; only de-identified data goes to the model",
          ],
          [
            "How are the keys protected?",
            "Only on the server, in environment variables, with a spending limit",
          ],
          [
            "What happens if the model is unavailable?",
            "A clear message, a retry, the other functions keep working",
          ],
          [
            "Who checked the agent’s code for security?",
            "I did: an OWASP Top 10 audit, tests, the delegation log",
          ],
        ],
      },
    },
    {
      h: "Step 3. Rehearse the demo",
      figure: {
        kind: "outcomes",
        title: "What to do during the demo",
        items: [
          { title: "It works", text: "One scenario on test data", tone: "go" },
          { title: "It’s slow", text: "Say what is happening while it loads", tone: "change" },
          { title: "It broke", text: "Switch to the backup recording at once", tone: "stop" },
        ],
      },
      p: [
        "Why: a live demo convinces more than any slide, but only if it works. Rehearsing on the same equipment removes most of the surprises.",
      ],
      list: [
        "One reliable scenario on test data. Don’t show everything in a row.",
        "Open the tabs you need and sign in to the accounts in advance.",
        "Run the demo on the computer and the network you will present on.",
        "Keep a backup screen recording. If something breaks, switch to it at once instead of debugging on stage.",
      ],
      example:
        "In the case the demo is a single path: the teacher pastes a synthetic solution, presses “Review” and sees a table with a quote and a cause. The tabs are open in advance, and a 2-minute screen recording sits on the desktop.",
    },
    {
      h: "Step 4. Answer awkward questions",
      figure: {
        kind: "cards",
        title: "Four techniques for a hard question",
        items: [
          { title: "Pause", text: "Two seconds to think", note: "It isn’t a weakness" },
          { title: "The point first", text: "Answer in one sentence", note: "Details if asked" },
          {
            title: "“I don’t know, but…”",
            text: "Honestly, and how you’ll check",
            note: "Better than making it up",
          },
          { title: "Data", text: "Show rather than argue", note: "A slide or a report" },
        ],
      },
      p: [
        "Why: your answers to questions show whether you understand the project. An awkward question at a rehearsal is a gift: at the defence it won’t catch you off guard.",
        "Ask a classmate, or a model with the “examiner” prompt, to ask you 3 questions you’d rather not answer. Write down your answers and improve the weakest ones.",
      ],
      list: [
        "Why not an ordinary chat with a model?",
        "What happens if the model gets the cause wrong?",
        "Why are you sure the students’ data doesn’t leave the system?",
      ],
      rule: "Don’t make up an answer. “I don’t know, but here’s how I’ll check” sounds stronger than a confident mistake.",
      example:
        "In the case, the question “Why not an ordinary chat?” gets a one-sentence answer: “A chat doesn’t know the teacher’s error map and receives the students’ names, while our prototype de-identifies the solution before it reaches the model and looks for the cause only on the map.” The details are on the architecture slide.",
    },
    {
      h: "Step 5. Put together a portfolio",
      figure: {
        kind: "route",
        title: "What to put in the portfolio",
        items: [
          { title: "The prototype at a link", result: "Can be tried out", tag: "Lesson 11" },
          { title: "Repository", result: "Code and history", tag: "Lesson 7" },
          { title: "Verification report", result: "Proof of quality", tag: "Lesson 10" },
          { title: "Delegation log", result: "Your contribution", tag: "Lesson 8" },
          { title: "Video demo", result: "2 minutes", tag: "Lesson 11" },
        ],
      },
      p: [
        "Why: in six months someone will ask “what can you do?”. One page of links answers better than any story.",
        "Repository, deployment, reports, video: gather them on one page. This is your artefact for an employer or an accelerator.",
      ],
    },
  ],
  terms: [
    [
      "Defence structure",
      "Problem → solutions → novelty → demo → how it works → evidence → results",
    ],
    ["Backup demo", "A screen recording in case something fails"],
    ["Slide rule", "One slide, one idea"],
    ["Conclusion headline", "A slide headline that states the result, not the topic"],
    ["Portfolio", "One page with links to all the project’s results"],
    [
      "Architecture slide",
      "The app’s layers, where the data is stored, protection and a plan for failure",
    ],
  ],
  templates: [
    {
      name: "Defence plan",
      body: "1. Problem: [who, how much they lose]\n2. Solutions: [what the analogues don’t do]\n3. Novelty: [the difference]\n4. Demo: [one scenario]\n5. How it works: [diagram, novelty mechanism]\n6. Evidence: [tests + pilot]\n7. Results: [what was confirmed, limitations, plans]",
    },
    {
      name: "Prompt: examiner",
      body: "You are a strict committee member. Here is my project: [problem, diagram, test results]. Ask 10 awkward questions: about my own contribution, the architecture, the model’s mistakes, the data and the limits of the conclusions. Ask them one at a time, wait for my answer and tell me what is weak in it.",
    },
  ],
  practice: {
    title: "Rehearsal",
    minutes: 75,
    steps: [
      "Step 1. Assemble 8–10 slides by the structure. Each headline is a conclusion. (25 min)",
      "Step 2. Write down 10 likely questions, including questions about data and security, with short answers. (15 min)",
      "Step 3. Rehearse with a timer and the demo: fit into 8 minutes. (15 min)",
      "Step 4. Have a classmate ask you 3 awkward questions. (10 min)",
      "Step 5. Put together a portfolio page. (10 min)",
    ],
    deliverable: "Slides + a list of questions and answers + a link to the portfolio.",
  },
  homework: [
    "Step 1. After the pilot in M3, add its results to the “Evidence” slide and hold one more rehearsal.",
  ],
  checklist: [
    "The talk fits into 7–10 minutes including the demo.",
    "Each slide has one idea, and its headline states a conclusion.",
    "Every number has its source labelled.",
    "The backup demo is recorded and opens without the internet.",
    "You can explain every block of the diagram without help.",
    "For the question about your own contribution you have examples from the log.",
    "There is an architecture slide: layers, where the data is stored, key protection and a plan for failure.",
  ],
  mistakes: [
    "Reading the text off the slides.",
    "Showing every feature instead of one reliable scenario.",
    "Saying “proven” with a small sample. Write “a trend was observed”.",
    "Being unable to explain the code the agent wrote.",
    "Hiding what didn’t work. An honest analysis is valued more.",
  ],
  quiz: [
    {
      q: "What do you do if the live demo breaks?",
      options: ["Apologise and finish", "Debug it on stage", "Switch to the backup recording"],
      correct: 2,
      why: "That is exactly what the backup demo is prepared for.",
    },
    {
      q: "Which slide headline is better?",
      options: [
        "Results",
        "Checking went down from 43 to 28 minutes",
        "Our successes in the pilot",
      ],
      correct: 1,
      why: "The headline states a conclusion, so the main point is visible at once.",
    },
    {
      q: "You are asked: “What exactly did you do, and what did the agent do?” How do you answer?",
      options: [
        "Concretely, drawing on the delegation log",
        "“The agent did everything, I just ran it”",
        "“I wrote everything myself”, even if that isn’t true",
      ],
      correct: 0,
      why: "You set the task, checked the work and own the result. The log shows this with facts.",
    },
    {
      q: "You can’t explain a block of your diagram. What do you do before the defence?",
      options: [
        "Remove the block from the slide",
        "Hope nobody asks about it",
        "Ask the agent to explain it and retell it in your own words",
      ],
      correct: 2,
      why: "Understanding of the architecture is assessed separately. Removing a block from the slide doesn’t mean understanding it.",
    },
    {
      q: "A slide has a paragraph of text on it. What do you fix?",
      options: [
        "Make the font smaller",
        "Keep one idea and a large number",
        "Read the paragraph aloud",
      ],
      correct: 1,
      why: "A slide helps people listen to you; it doesn’t replace the talk.",
    },
    {
      q: "The pilot hasn’t been run yet. What do you do with the “Evidence” slide?",
      options: [
        "Show the test results and add the pilot before the defence",
        "Write the expected results as fact",
        "Remove the slide altogether",
      ],
      correct: 0,
      why: "An expectation can’t be passed off as a result. The slide is completed once the data appears.",
    },
    {
      q: "The committee asks: “Where is users’ data stored?” Which answer is stronger?",
      options: [
        "“In the cloud”",
        "“In PostgreSQL with a provider in Kazakhstan; only de-identified data goes to the model”",
        "“The agent took care of that”",
      ],
      correct: 1,
      why: "A concrete answer shows that you understand your system and what the law requires.",
    },
  ],
};
