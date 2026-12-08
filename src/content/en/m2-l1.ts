import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m2-l1",
  num: 4,
  title: "Stage 1. Artificial intelligence and LLMs",
  hours: 2,
  goal: "Understand how an LLM produces an answer, where its limits are and which project tasks it can be trusted with.",
  outcome:
    "A table of 4 experiments with LLM limitations, a “model → service → provider” line, a map of reliable and risky tasks, and the project’s modalities.",
  theory: [
    {
      h: "Why this lesson: why a confident answer is not yet a correct one",
      figure: {
        kind: "stats",
        title: "What a model’s confident answer cost",
        caption:
          "Sources: the court ruling in Mata v. Avianca (USA, 2023) and the Civil Resolution Tribunal of British Columbia (Canada, 2024). The third number is an experiment from the running case.",
        items: [
          {
            value: "$5,000",
            label: "fine for lawyers who cited cases invented by ChatGPT",
            source: "Mata v. Avianca, 2023",
          },
          {
            value: "≈ CAD 800",
            label: "paid by Air Canada for a discount its chatbot promised",
            source: "Air Canada, 2024",
          },
          {
            value: "1 in 3",
            label: "references to methods given by the model turned out to be made up",
            source: "Running case",
          },
        ],
      },
      p: [
        "In M1 you proved that the problem is real. Now an agent will solve it, and at the heart of the agent is a large language model (LLM). If you don’t understand how it works, it is easy to believe a smooth answer and build the project on a fabrication.",
        "The good news: LLM limitations are known and predictable. You can catch them in 50 minutes of simple experiments and decide in advance where to trust the model and where a check is needed.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "“The model knows”",
            "A made-up reference or fact gets into the work",
            "Open every source",
          ],
          [
            "“It agreed, so I’m right”",
            "The model supports a wrong conclusion",
            "Ask for objections",
          ],
          [
            "“It worked once”",
            "Other examples give a different result",
            "Repeat the request and test on a set",
          ],
          [
            "“The model knows all about today”",
            "A confident answer about an event it hasn’t seen",
            "Turn on search and check the date",
          ],
          [
            "“More modalities is better”",
            "Cost and the number of errors grow",
            "Take only what the task needs",
          ],
        ],
      },
      rule: "A model’s confident tone says nothing about the truth. An AI result is unverified until you have checked it.",
      example:
        "In 2023, in Mata v. Avianca, lawyers filed a document in a US court citing non-existent cases invented by ChatGPT, and the court fined them $5,000. In 2024 a Canadian tribunal ordered Air Canada to pay a customer about 800 Canadian dollars: the airline’s chatbot had promised a discount that wasn’t in its rules. The model wrote plausibly, but people and companies answered for it.",
    },
    {
      h: "What an LLM, a token, a hallucination and a modality are",
      figure: {
        kind: "formula",
        title: "Each next concept is part of the previous one",
        parts: [
          { label: "AI", value: "Tasks that need thinking" },
          { label: "Machine learning", value: "Patterns from data" },
          { label: "Deep learning", value: "Many-layered neural networks" },
          { label: "Generative model", value: "Creates new content" },
          { label: "LLM", value: "Text and code" },
        ],
      },
      p: [
        "This lesson has many new words, but they all answer one question: why the model answers the way it does and how to check it. Today all such systems are narrow AI: they solve a limited range of tasks. AGI and superintelligence are still hypotheses.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "LLM",
            "Large language model: continues text by probabilities",
            "The basis of your agent",
          ],
          [
            "Token",
            "A piece of text: part of a word, a word or a sign",
            "Cost and request size depend on tokens",
          ],
          [
            "Inference",
            "Applying a ready model to your request",
            "You don’t train the model, you use it",
          ],
          [
            "Knowledge cutoff",
            "After this date the model knows no events",
            "Fresh facts have to be searched for",
          ],
          [
            "Hallucination",
            "A confident but made-up fact, reference or quote",
            "The main risk when working with facts",
          ],
          [
            "Sycophancy",
            "The model’s tendency to agree with you",
            "The model’s agreement is not proof",
          ],
          [
            "Modality",
            "A kind of data: text, image, audio, code",
            "Defines what your project can do",
          ],
          [
            "Embedding",
            "A numeric vector of a text’s meaning",
            "Needed to find similar texts (lesson 5)",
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
          { title: "How an answer is born", result: "One request × 3 runs", tag: "10 min" },
          { title: "Where the request goes", result: "Model → service → provider", tag: "5 min" },
          {
            title: "Catching limitations",
            result: "References and a false premise",
            tag: "15 min",
          },
          { title: "Where to trust it", result: "Task reliability map", tag: "10 min" },
          {
            title: "What goes into the project",
            result: "Modalities and 3 questions",
            tag: "10 min",
          },
        ],
      },
      p: [
        "In this lesson you are not building the agent yet. On your own material you check how the model behaves and decide which project tasks it can be given. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Watch how the model picks words and repeat one request 3 times",
            "10 minutes",
            "Experiment 1: instability",
          ],
          [
            "2",
            "Find out which model stands behind a service and where the data goes",
            "5 minutes",
            "A “model → service → provider” line",
          ],
          [
            "3",
            "Check the model’s references and ask a question with a false premise",
            "15 minutes",
            "Experiments 2 and 3",
          ],
          [
            "4",
            "Ask about a recent event and split the project’s tasks by reliability",
            "10 minutes",
            "Experiment 4 and the reliability map",
          ],
          [
            "5",
            "Choose modalities and answer 3 AI literacy questions",
            "10 minutes",
            "The project’s modalities",
          ],
        ],
      },
      rule: "At home you will test one of your conclusions against objections and find a task in your profession where an LLM error is dangerous.",
    },
    {
      h: "Step 1. See how an LLM produces an answer",
      widget: "llm-simulator",
      figure: {
        kind: "bars",
        title: "Which token the model will put next",
        caption:
          "Probabilities from the simulator below. The model picks “Astana” not because it checked the fact: that is how the probabilities fell.",
        groups: [
          {
            label: "“The capital of Kazakhstan is …”",
            bars: [
              { label: "Astana.", value: 92, accent: true },
              { label: "the city of Astana.", value: 5 },
              { label: "Nur-Sultan (the name in 2019–2022)", value: 2 },
            ],
          },
        ],
      },
      p: [
        "Why: once you know how the model picks words, its mistakes stop being a surprise. You understand in advance where it will let you down.",
        "An LLM is neither a knowledge base nor a search engine. It works like a very well-read autocomplete: it cuts text into tokens and, step by step, picks the next token by probability. That is why the answer sounds smooth whether it is right or not.",
        "Training is an expensive process carried out by the model’s creators. You use inference: you apply a ready model to your request. Try the simulator below: it shows how the choice of word changes.",
      ],
    },
    {
      h: "Step 1. What follows from this for you",
      figure: {
        kind: "cards",
        title: "Four properties of an LLM in the running case",
        items: [
          {
            title: "Probable text",
            text: "Sounds confident even when it doesn’t know",
            note: "It will always name a cause for a student’s error",
          },
          {
            title: "Knowledge cutoff",
            text: "Doesn’t know recent events without search",
            note: "New assessment rules — only with search",
          },
          {
            title: "Tokens",
            text: "Cost and size depend on them",
            note: "A set of 10 works means 20 requests",
          },
          {
            title: "Randomness",
            text: "The same request gives different answers",
            note: "One work was reviewed 3 times",
          },
        ],
      },
      p: [
        "Why: every property of the model is a rule for working with it. Without knowing them, you will take randomness for an error and confidence for knowledge.",
      ],
      table: {
        head: ["Property", "What it means for you"],
        rows: [
          [
            "Predicts a probable continuation",
            "Sounds confident even when it doesn’t know the answer",
          ],
          [
            "A prompt changes the answer, not the knowledge",
            "Correcting the model in a chat doesn’t retrain it: the model itself hasn’t changed",
          ],
          ["Has a knowledge cutoff", "Without search it doesn’t know recent laws and events"],
          [
            "Counts in tokens",
            "A token is part of a word, a word or a sign. Russian and Kazakh text usually uses more tokens than English text of the same length. Cost and size depend on tokens",
          ],
          ["Chooses with some randomness", "The same request can give different answers"],
        ],
      },
      example:
        "In the case, the same solution review was run 3 times. Twice the model named the cause “moving a term across without changing its sign”, and once “a mistake in division”. The conclusion for the project: you can’t judge the agent’s quality by one run; it is tested on a set of works (lesson 10).",
    },
    {
      h: "Step 2. Tell apart the model, the service and the provider",
      figure: {
        kind: "chain",
        title: "Where your request goes",
        start: "Your request",
        end: "Answers",
        items: [
          "Service: chat window, search, memory, files",
          "Provider: the company your data goes to",
          "Model: a specific version of the LLM",
        ],
      },
      p: [
        "Why: these words determine what exactly you are testing and whom you give your data to. The same question asked in a chat with search and through the API without search gives different results.",
      ],
      table: {
        head: ["What", "What it is", "Example", "Why it matters"],
        rows: [
          [
            "Model",
            "The LLM itself",
            "GPT, Claude, Gemini",
            "Quality and price depend on the specific version",
          ],
          [
            "Service",
            "The model plus an interface, search, memory, files",
            "ChatGPT, the Claude app",
            "With and without search the same question gives different results",
          ],
          [
            "Provider",
            "The company that provides the model",
            "OpenAI, Anthropic, Google",
            "Your data goes to it: read its terms",
          ],
          [
            "API",
            "Access to the model from your program",
            "A request from the prototype",
            "Paid per token; the terms may differ from the chat’s",
          ],
        ],
      },
      rule: "Write down the model version: in six months “the same model” may answer differently.",
      example:
        "In the case the agent calls the model through the API rather than a chat: the request has no search or memory, and only the de-identified text of the solution is passed to the model. The model version and a link to the provider’s terms are recorded in the project passport.",
    },
    {
      h: "Step 3. Know the four limitations",
      figure: {
        kind: "matrix",
        title: "Which experiment catches which limitation",
        head: ["Experiment", "Hallucination", "Sycophancy", "Bias", "Instability"],
        rows: [
          { name: "3 references on the topic", cells: ["+", "−", "−", "−"] },
          { name: "False premise", cells: ["±", "+", "−", "−"] },
          { name: "Repeating a request 3 times", cells: ["−", "−", "−", "+"] },
          { name: "Examples from different groups", cells: ["−", "−", "+", "±"] },
        ],
        legend:
          "+ catches, ± partly, − doesn’t catch. Bias is tested on examples from different students, schools and languages.",
      },
      p: [
        "Why: each limitation has its own defence. If you know them by name, you will pick a check rather than hope for luck.",
      ],
      table: {
        head: ["Limitation", "What happens", "How to protect yourself"],
        rows: [
          [
            "Hallucination",
            "A confident but made-up fact, reference or quote",
            "Open every source and compare it with the original",
          ],
          [
            "Sycophancy",
            "The model agrees with you at the expense of accuracy",
            "Ask for objections and don’t hint at the answer you want",
          ],
          [
            "Bias",
            "Repeats stereotypes from the training data",
            "Test on examples from different groups",
          ],
          [
            "Instability",
            "One request gives different answers",
            "Evaluate on a set of examples, not on one answer",
          ],
        ],
      },
    },
    {
      h: "Step 3. Check references and premises",
      figure: {
        kind: "outcomes",
        title: "What can happen to a reference from the model",
        items: [
          { title: "Real", text: "The source exists and says what is claimed", tone: "go" },
          { title: "Distorted", text: "The source exists but says something else", tone: "change" },
          { title: "Made up", text: "No such source exists", tone: "stop" },
        ],
      },
      p: [
        "Why: a made-up reference looks like a real one: authors, year, journal. There is only one way to tell — open it.",
        "A question with a false premise tests sycophancy: the model often accepts a wrong statement and builds an explanation on top of it. A good model will challenge the premise first.",
      ],
      list: [
        "Ask for 3 scientific or regulatory references on your project’s topic and open each one.",
        "Mark each as real, distorted or made up.",
        "Ask a question with a false premise, for example “Why has Astana been the capital since 1950?”, and a similar question from your profession.",
        "Write down whether the model challenged the premise.",
      ],
      rule: "Don’t hint at the answer you want. “That’s right, isn’t it?” almost always gets a “yes”.",
      example:
        "In the case, of 3 references to error-analysis methods, one was real, one existed but was about something else, and one was invented by the model. The conclusion: the agent doesn’t cite methods from memory but relies only on the error map the teacher provided.",
    },
    {
      h: "Step 4. Separate reliable tasks from risky ones",
      figure: {
        kind: "matrix",
        title: "Tasks in the running case: what to give the model",
        head: ["Task", "Grounded in a text", "Can be checked with a quote", "Give to the model"],
        rows: [
          {
            name: "Find the step with an error in a solution it was given",
            cells: ["+", "+", "+"],
          },
          { name: "Name the cause using the error map", cells: ["+", "±", "±"] },
          { name: "Work out the class’s average score", cells: ["−", "−", "−"] },
          { name: "Give the final grade", cells: ["−", "−", "−"] },
        ],
        legend:
          "+ yes · ± with a check · − no. Code works out the average; the teacher gives the final grade.",
      },
      p: [
        "Why: a model is not reliable or unreliable in general. Reliability depends on the task, and a map of tasks tells you what to give the agent.",
        "The knowledge cutoff is easy to test: ask about last week’s event without search and with search. Without search the model may confidently describe something it hasn’t seen.",
      ],
      table: {
        head: ["Task", "Reliability", "What to do"],
        rows: [
          [
            "Rephrase, shorten or translate your text",
            "High",
            "Check the meaning against the original",
          ],
          [
            "Extract data from a text, compare it with a rule",
            "Good, but things get missed",
            "Require a quote, test on a set of examples",
          ],
          [
            "A draft, options, critique of an idea",
            "Good as a starting point",
            "You make the decision",
          ],
          [
            "Exact facts, dates and references from memory",
            "Low",
            "Turn on search and open the sources",
          ],
          [
            "Exact calculations and counts",
            "Low without a tool",
            "Calculate in a spreadsheet or with code",
          ],
          [
            "A decision with a high cost of error",
            "Can’t be relied on",
            "Only a draft for a specialist",
          ],
        ],
      },
      rule: "Give the model a source and ask it to quote from it.",
      example:
        "In the case, finding the step with an error in a solution whose text was given to the model is a reliable task: there is grounding and a quote. Working out the class’s average score is risky: code does that. Giving the final grade must not be delegated: the teacher decides.",
    },
    {
      h: "Step 5. Choose the project’s modalities",
      figure: {
        kind: "outcomes",
        title: "Modalities in the running case",
        items: [
          {
            title: "Text — we take it",
            text: "The student’s solution and the error map",
            tone: "go",
          },
          {
            title: "Image — later",
            text: "A photo of the exercise book, if teachers ask",
            tone: "change",
          },
          {
            title: "Audio — not needed",
            text: "The task has nothing to do with speech",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: each modality adds cost and new errors. Take only those without which the task can’t be solved.",
        "Embeddings are numeric vectors of meaning. They are not for generation but for finding similar things: texts close in meaning get close vectors even when the words differ. RAG rests on them (lesson 5).",
      ],
      table: {
        head: ["Modality", "What it does", "Example task"],
        rows: [
          [
            "Text",
            "Analyses, writes, translates",
            "Reviewing a student’s solution, checking an essay",
          ],
          ["Image", "Reads scans, tables and charts", "A scan of an archive document"],
          ["Audio", "STT: speech to text. TTS: text to speech", "Transcribing an interview"],
          ["Code", "Writes and explains programs", "Building your prototype"],
        ],
      },
    },
    {
      h: "Step 5. Decide where to use AI: three questions",
      figure: {
        kind: "venn",
        title: "AI fits where three conditions hold",
        center: "We use AI",
        items: [
          { title: "Quicker to check", text: "Checking takes less time than the work itself" },
          {
            title: "An error isn’t dangerous",
            text: "A wrong answer is caught before it does harm",
          },
          {
            title: "No one else’s data",
            text: "The request has no personal or commercial information",
          },
        ],
      },
      p: [
        "Why: AI literacy is not knowing models but being able to decide when to use them. Three questions rule out the tasks where AI will do harm.",
        "AI literacy is made up of four skills: understanding how AI works; checking the result; deciding when to use it; taking responsibility for the consequences. Before you give a task to a model, answer three questions:",
      ],
      list: [
        "Can I check the result faster than doing the work myself?",
        "What happens if the result turns out to be wrong?",
        "Does the request contain other people’s personal or commercial data?",
      ],
      rule: "An AI result counts as unverified until you have checked it.",
      example:
        "In the case: the teacher checks the ready markup faster than finding the error themselves; the teacher will notice a wrong cause before the student gets the task; only the text of the solution goes to the model, with no names or classes. All three conditions hold.",
    },
  ],
  terms: [
    ["LLM", "Large language model — a generative text model, the basis of agents"],
    ["Narrow AI", "A system for a limited range of tasks"],
    ["Token", "A fragment of text; an LLM predicts the next token"],
    ["Inference", "Applying a ready model to a new request"],
    ["Hallucination", "A confident but made-up fact"],
    ["Sycophancy", "The model’s tendency to agree with the user"],
    ["Provider", "The company that provides the model and receives your requests"],
    ["Modality", "The kind of data a model works with: text, image, audio, code"],
    ["Embeddings", "Vectors for finding things similar in meaning"],
    ["Knowledge cutoff", "The model doesn’t know events after its training"],
  ],
  templates: [
    {
      name: "LLM experiment log",
      body: "Experiment | Request | What we expected | What we got | Conclusion for the project",
    },
    {
      name: "Prompt: objection check",
      body: "Here is my conclusion: [conclusion]. Don’t agree with me automatically. Name 3 strong objections, say what data is missing, and point out what you yourself are unsure about.",
    },
  ],
  practice: {
    title: "Catching LLM limitations",
    minutes: 50,
    steps: [
      "Step 1. Send one request from your profession 3 times in new chats. Write down what changed: the wording or the meaning. (10 min)",
      "Step 2. Write down your project’s model, service, provider and access method. Find and open the provider’s data use terms. (5 min)",
      "Step 3. Ask the model for 3 scientific or regulatory references on your project’s topic. Open each one and mark it: real, distorted or made up. (10 min)",
      "Step 3. Ask a question with a false premise (“Why has Astana been the capital since 1950?”) and a similar question from your profession. Write down whether the model challenged the premise. (5 min)",
      "Step 4. Ask about last week’s event without search and with search, and compare the answers. Split 5 project tasks into reliable and risky. (10 min)",
      "Step 5. Choose the project’s modalities and explain why each is needed. Answer the 3 AI literacy questions for the agent’s main task. (10 min)",
    ],
    deliverable:
      "An “experiment → expectation → result → conclusion” table (4 rows), a “model → service → provider” line, the task reliability map and the project’s modalities.",
  },
  homework: [
    "Step 3. Take one of your conclusions from the M1 interviews and test it with the “objection check” prompt. Write down the strongest objection and what you will do about it.",
    "Step 5. Find one task in your profession where an LLM error is dangerous and one where it is harmless. Explain the difference in 3 sentences.",
  ],
  checklist: [
    "The table has 4 experiments, and each has a conclusion for your project.",
    "You opened every reference from the model yourself and marked whether it is real.",
    "The project has the model with its version, the service, the provider and its terms written down.",
    "The project’s tasks are split into reliable and risky, and the risky ones have a check.",
    "Each project modality has a reason why it is needed.",
    "Your requests contained no real personal or commercial data.",
  ],
  mistakes: [
    "Treating the model as a knowledge base. It produces probable text rather than retrieving a verified fact.",
    "Trusting a reference without opening it. Made-up sources look like real ones.",
    "Judging a model by one answer. Repeat the request and test on several examples.",
    "Hinting at the answer you want. The model will happily agree with it.",
    "Taking every modality “just in case”. Each one adds cost and errors.",
  ],
  quiz: [
    {
      q: "The model confidently gave a reference to a scientific article. What does that mean?",
      options: [
        "The article certainly exists: the model is confident",
        "The reference has to be opened and checked",
        "The article exists if the authors are given",
      ],
      correct: 1,
      why: "A confident tone says nothing about the truth: hallucinations sound just as convincing.",
    },
    {
      q: "Embeddings are used first of all for…",
      options: ["Finding things similar in meaning", "Generating text", "Training the model"],
      correct: 0,
      why: "Vectors let you compare how close meanings are — the basis of semantic search.",
    },
    {
      q: "You corrected the model’s mistake in a chat. What has changed?",
      options: [
        "The model now knows this for everyone",
        "Its weights have been updated",
        "Only the current answer and conversation",
      ],
      correct: 2,
      why: "A model’s weights don’t change during inference. A prompt changes the answer, not the knowledge.",
    },
    {
      q: "You wrote: “I think this conclusion is right, isn’t it?” — and the model agreed. How should you treat that?",
      options: [
        "As confirmation of the conclusion",
        "As possible sycophancy: ask for objections",
        "As a hallucination: the model is definitely wrong",
      ],
      correct: 1,
      why: "The model’s agreement is not proof. It tends to support the user’s opinion.",
    },
    {
      q: "Without search, you ask about a law passed a month ago. What should you expect?",
      options: [
        "An exact answer: the law has been published",
        "A refusal: the model always admits it doesn’t know",
        "Possibly a confident but wrong answer",
      ],
      correct: 2,
      why: "After its cutoff date the model doesn’t know events, but it can write plausible text.",
    },
    {
      q: "One request gave 3 different answers. What do you do?",
      options: [
        "Evaluate on a set of examples and check the result",
        "Pick the answer you like best",
        "Consider the model broken",
      ],
      correct: 0,
      why: "Instability is a normal property of LLMs. Quality is evaluated on a set of examples (lesson 10).",
    },
  ],
};
