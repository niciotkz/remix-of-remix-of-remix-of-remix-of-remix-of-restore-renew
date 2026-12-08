import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m4-l1",
  num: 15,
  title: "From a prototype to a research article",
  hours: 2,
  goal: "Turn an engineering result into a scholarly contribution and design an IMRaD article.",
  outcome:
    "An RQ, a search protocol and a literature synthesis table, an ablation plan, an IMRaD skeleton and a chosen venue.",
  theory: [
    {
      h: "Why this lesson: why a working prototype isn’t yet an article",
      figure: {
        kind: "stages",
        title: "Where you are on the project’s path",
        here: "You are here",
        current: 3,
        items: [
          { title: "Problem", text: "M1: passport and hypothesis" },
          { title: "Prototype", text: "M2: works and is published" },
          { title: "Pilot", text: "M3: usefulness for people" },
          { title: "Article", text: "M4: new knowledge for others" },
        ],
      },
      p: [
        "A prototype is useful to those who use it. An article is useful to people who will never see it: it reports checkable knowledge that can be replicated and built on. That is why a reviewer cares not about “what you made” but about “what is now known, and why it can be trusted”.",
        "You already have almost everything for an article: the Problem Passport, the dated pilot protocol, the data table and the report. This lesson is about assembling a manuscript from them and choosing where to submit it.",
      ],
      table: {
        head: ["Engineering result", "Scholarly contribution"],
        rows: [
          [
            "We built an assistant for teachers",
            "Reviewing against an explicit map of typical errors lowers the share of missed causes compared with a generic request to a model",
          ],
          [
            "The prototype speeds up work",
            "Review time goes down without more misses, but teachers still reread the solutions",
          ],
          [
            "Users liked it",
            "Three reasons why specialists distrust automatic text marking were identified",
          ],
        ],
      },
      rule: "A contribution is new, checkable knowledge, not a description of a product.",
      example:
        "In 2015, 270 researchers tried to replicate 100 published psychology experiments. A significant result was obtained in only about 36% of cases (Open Science Collaboration, Science). Since then journals have demanded exactly what this lesson is about: a question set in advance, reproducible methods and honest limits to the conclusions.",
    },
    {
      h: "What a contribution, an RQ, a synthesis, an ablation and IMRaD are",
      figure: {
        kind: "formula",
        title: "What an article is assembled from",
        parts: [
          { label: "Gap", value: "What isn’t known" },
          { label: "RQ", value: "A question with a comparison" },
          { label: "Methods", value: "Can be repeated" },
          { label: "Results", value: "Facts only" },
          { label: "Contribution", value: "No more than three" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: how to turn work on a prototype into knowledge that another researcher can check.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          ["Gap", "What is missing from the literature", "Justifies why the article exists"],
          ["RQ", "A research question with a comparison", "Sets what the data answers"],
          ["Synthesis", "Comparing studies by idea", "Shows the gap instead of retelling papers"],
          [
            "Reproducibility",
            "A description from which the work can be repeated",
            "Without it the result isn’t trusted",
          ],
          [
            "Ablation",
            "Switching a component off to see its contribution",
            "Proves where the effect comes from",
          ],
          [
            "Threats to validity",
            "What could have distorted the result",
            "Honest limits to the conclusion",
          ],
          [
            "IMRaD",
            "Introduction, Methods, Results, and Discussion",
            "The standard structure of an article",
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
          { title: "Contribution and RQ", result: "Gap, question, article type", tag: "10 min" },
          { title: "Literature", result: "5 sources and a synthesis", tag: "25 min" },
          { title: "Methods and ablation", result: "An ablation plan", tag: "5 min" },
          { title: "IMRaD skeleton", result: "3–5 points per section", tag: "15 min" },
          { title: "Venue", result: "2 checked journals", tag: "5 min" },
        ],
      },
      p: [
        "In this lesson you design the article, and you finish writing it at home. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Formulate the contribution, the gap and the RQ, and choose the type of article",
            "10 minutes",
            "An RQ by the template",
          ],
          [
            "2",
            "Search the literature by a protocol and fill in the synthesis table",
            "25 minutes",
            "5 sources and a synthesis",
          ],
          [
            "3",
            "Plan an ablation and name the threats to validity",
            "5 minutes",
            "An ablation plan",
          ],
          [
            "4",
            "Assemble an IMRaD skeleton from the course artefacts",
            "15 minutes",
            "An article skeleton",
          ],
          ["5", "Choose a venue and check it", "5 minutes", "2 venues"],
        ],
      },
      rule: "The question and the methods first, then the text. A beautiful introduction without a clear RQ is the first thing a reviewer will reject.",
    },
    {
      h: "Step 1. Formulate a contribution, not a product",
      figure: {
        kind: "contrast",
        title: "Product and contribution",
        bad: "Product description",
        good: "Scholarly contribution",
        rows: [
          ["We built an app", "An explicit error map lowers misses"],
          ["The prototype speeds up work", "Less time without more misses"],
          ["Teachers liked it", "3 reasons for distrusting the marking"],
        ],
      },
      p: [
        "Why: a reviewer reads the contribution first. If it describes an app, the article looks like an advert, not like research.",
        "A contribution answers the question “what is known now that wasn’t known before”. A good contribution is useful even to people who will never see your prototype. Formulate no more than three contributions.",
      ],
      rule: "The test: remove the prototype’s name from the statement. If the meaning remains, it is a contribution. If it disappears, it is a product description.",
    },
    {
      h: "Step 1. Find the gap and set the RQ",
      figure: {
        kind: "formula",
        title: "The RQ template, using the case",
        parts: [
          { label: "Intervention", value: "An explicit error map" },
          { label: "Metric", value: "Share of missed causes" },
          { label: "Who", value: "Maths teachers" },
          { label: "Conditions", value: "Solutions in Russian" },
          { label: "Baseline", value: "A generic request to a model" },
        ],
      },
      p: [
        "Why: the question determines what you measure and what you can claim. A question that is too broad can’t be closed with data from 12 participants.",
      ],
      list: [
        "The gap is what the literature lacks. Look for it in the Discussion sections and limitations of recent papers: the authors themselves write about what remains unstudied.",
        "The RQ is the research question: specific, with a comparison, and answerable with your data.",
        "The contribution is what the article adds. No more than three.",
      ],
      table: {
        head: ["Bad RQ", "What’s wrong", "Better"],
        rows: [
          [
            "Can AI be used in education?",
            "Far too broad, and the answer is obvious",
            "How much does an explicit map of typical errors change the share of missed causes when reviewing maths solutions in Russian, compared with a generic request to a model?",
          ],
          [
            "Which model is better?",
            "Better for what, and by which metric?",
            "How does de-identifying the text affect Precision and Recall when reviewing solutions?",
          ],
        ],
      },
      rule: "HARKing — fitting the hypothesis to the result — is unacceptable. The dated protocol from M3 shows that the question and the criteria came before the data.",
    },
    {
      h: "Step 1. Choose the type of article",
      figure: {
        kind: "cards",
        title: "What kind of article you can write",
        items: [
          {
            title: "Pilot study",
            text: "A first test on a small sample",
            note: "Your main option",
          },
          { title: "Case study", text: "Analysis of one implementation", note: "Context matters" },
          {
            title: "Methodological",
            text: "An approach and its first test",
            note: "Education, humanities",
          },
          { title: "Review", text: "Systematising existing work", note: "Little data of your own" },
        ],
      },
      p: [
        "Why: the type of article sets what is expected of it. A pilot study doesn’t have to prove an effect, but it must honestly show what is worth testing next.",
      ],
      table: {
        head: ["Type", "What it’s about", "When it fits"],
        rows: [
          [
            "Pilot study",
            "A first test on a small sample",
            "A pilot with 10–20 people: your main option",
          ],
          [
            "Case study",
            "A detailed analysis of one implementation",
            "One team, where context matters",
          ],
          [
            "Methodological article",
            "A description of an approach and its first test",
            "A new way of working, often in education and the humanities",
          ],
          [
            "Review",
            "Systematising work on a topic",
            "When you have little data of your own but a lot of literature",
          ],
        ],
      },
      rule: "Call the work what it is. 12 participants make a pilot study, not proof of effectiveness.",
    },
    {
      h: "Step 2. Search the literature by a protocol",
      figure: {
        kind: "funnel",
        title: "The search protocol in the case",
        items: [
          { value: 120, label: "Found by the queries" },
          { value: 34, label: "Relevant by title" },
          { value: 12, label: "Relevant by abstract" },
          { value: 10, label: "Read in full" },
        ],
      },
      p: [
        "Why: the protocol shows a reviewer that you didn’t pick only convenient papers. It also lets you repeat the search yourself a month later.",
        "Keep a search protocol, as in M1: where you searched, with what queries, when, and what you found. Search Google Scholar, Semantic Scholar and OpenAlex, and for Russian-language work eLibrary and CyberLeninka. Write down the selection criteria in advance: for example, empirical studies from the last 5 years on similar material.",
      ],
      rule: "Open and read every source yourself. AI makes up references and attributes other people’s conclusions to papers.",
    },
    {
      h: "Step 2. Synthesise rather than retell",
      figure: {
        kind: "matrix",
        title: "What studies A, B and C measured, and what is missing",
        head: ["Source", "Time", "Quality", "People in the loop", "Error map"],
        rows: [
          { name: "Paper A", cells: ["+", "−", "+", "−"] },
          { name: "Paper B", cells: ["−", "+", "−", "−"] },
          { name: "Paper C", cells: ["−", "−", "+", "?"] },
        ],
        legend:
          "+ studied · − not studied · ? unclear. The sources are fictional. The empty “Error map” column is the gap.",
      },
      p: [
        "Why: a retelling goes paper by paper: “A did this, B did that”. A synthesis goes idea by idea: what is known, where studies disagree, what nobody has tested. That needs a table.",
      ],
      table: {
        head: ["Source", "Method", "Result", "Limitation", "Link to the RQ"],
        rows: [
          [
            "Paper A",
            "Experiment, 40 teachers",
            "30% less time",
            "English texts; misses not measured",
            "No data on quality",
          ],
          [
            "Paper B",
            "Comparison of models on a dataset",
            "Recall up to 85%",
            "No people involved",
            "No link to real work",
          ],
          [
            "Paper C",
            "Interviews, 15 teachers",
            "Distrust of suggestions",
            "No measurements",
            "Explains a possible gap",
          ],
        ],
      },
      example:
        "Papers A and B show that models speed up checking and find many errors, but they measure either time or quality and ignore a particular school’s error map. How an explicit map affects misses in a teacher’s work hasn’t been studied.",
    },
    {
      h: "Step 3. Make the result reproducible",
      figure: {
        kind: "formula",
        title: "What to record so the experiment can be repeated",
        parts: [
          { label: "Model", value: "Name and version" },
          { label: "Date", value: "When it was run" },
          { label: "Prompt", value: "Full text" },
          { label: "Data", value: "A synthetic set" },
          { label: "Comparison", value: "Baseline" },
        ],
      },
      p: [
        "Why: models are updated all the time. Without the name, version and date, your experiment can’t be repeated — not even by you six months later.",
      ],
      table: {
        head: ["Concept", "What it means", "In the course case"],
        rows: [
          [
            "Reproducibility",
            "The data, procedure and comparison are described so that the work can be repeated",
            "The protocol, synthetic works, the prompt, the model’s name and version, the date",
          ],
          ["Baseline", "The point of comparison", "Manual review and a generic request to a model"],
          [
            "Ablation",
            "Switching a component off to see its contribution",
            "The prototype without the error map",
          ],
          [
            "Codebook",
            "Rules for coding interviews",
            "The theme “distrust”: definition, example, when not to apply it",
          ],
        ],
      },
      rule: "Models are updated all the time. Without the name, version and date, the experiment can’t be repeated.",
    },
    {
      h: "Step 3. Plan an ablation",
      figure: {
        kind: "bars",
        title: "Ablation in the case: Recall on the golden set, %",
        groups: [
          {
            label: "Configuration",
            bars: [
              { label: "Full system", value: 90, accent: true },
              { label: "Without the error map", value: 67, accent: true },
              { label: "Without de-identification", value: 93 },
            ],
          },
        ],
      },
      p: [
        "Why: if a system of several blocks works, it’s unclear which block produces the effect. Run the same golden set, switching the blocks off one at a time.",
      ],
      table: {
        head: ["Configuration", "Recall", "Precision", "Conclusion"],
        rows: [
          ["Full system", "90%", "84%", "The point of comparison"],
          ["Without the error map", "67%", "61%", "The error map makes the main contribution"],
          [
            "Without de-identification",
            "93%",
            "85%",
            "De-identification barely lowers quality, but it protects the data",
          ],
        ],
      },
      rule: "Switch off one component at a time and use the same set every time. Otherwise you can’t tell which block made the difference.",
    },
    {
      h: "Step 3. Name the threats to validity yourself, first",
      figure: {
        kind: "cards",
        title: "Four threats to validity in the case",
        items: [
          { title: "Internal", text: "Learning effect", note: "Counterbalanced order" },
          {
            title: "External",
            text: "12 teachers, synthetic data",
            note: "A conclusion for this group",
          },
          { title: "Construct", text: "Time ≠ quality", note: "A guardrail metric" },
          { title: "Statistical", text: "A small sample", note: "A test and caution" },
        ],
      },
      p: [
        "Why: threats to validity are what could have distorted the result. If you name them first, it’s harder for a reviewer to find them for you. You already covered much of this in M3.",
      ],
      table: {
        head: ["Type", "Question", "In the course case", "What was done"],
        rows: [
          [
            "Internal",
            "Was the effect caused by the prototype itself?",
            "Learning effect",
            "Counterbalanced order",
          ],
          [
            "External",
            "Can it be transferred to others?",
            "12 teachers, synthetic works",
            "The conclusion is limited to this group",
          ],
          [
            "Construct",
            "Are we measuring what we meant to?",
            "Time isn’t the same as quality",
            "A guardrail metric for misses",
          ],
          [
            "Statistical",
            "Is there enough data for the conclusion?",
            "A small sample",
            "A statistical test, cautious wording",
          ],
        ],
      },
    },
    {
      h: "Step 4. Assemble an IMRaD skeleton from the course artefacts",
      figure: {
        kind: "route",
        title: "A convenient order of writing",
        items: [
          { title: "Methods", result: "What was done", tag: "M3 protocol" },
          { title: "Results", result: "Facts only", tag: "M3 report" },
          { title: "Discussion", result: "Meaning and limits", tag: "Analysis, synthesis" },
          { title: "Introduction", result: "Gap and RQ", tag: "M1 passport" },
          { title: "Abstract", result: "Everything in 200 words", tag: "Last" },
        ],
      },
      p: [
        "Why: Introduction, Methods, Results, and Discussion is the standard structure of an empirical article. It’s easier not to write in that order: Methods → Results → Discussion → Introduction → abstract.",
      ],
      table: {
        head: ["Section", "Which question it answers", "What to take from the course"],
        rows: [
          [
            "Introduction",
            "Why does this matter, what is the gap, what is the RQ?",
            "The Problem Passport, the synthesis table",
          ],
          [
            "Methods",
            "What was done, and can it be repeated?",
            "The pilot protocol, the prototype diagram",
          ],
          ["Results", "What came out? Facts only", "Tables and metrics, interview themes"],
          [
            "Discussion",
            "What does it mean, and where are the limits of the conclusion?",
            "The analysis, limitations, comparison with the literature",
          ],
        ],
      },
      rule: "A conclusion no broader than the data: facts first, then interpretation.",
    },
    {
      h: "Step 4. Use AI honestly",
      figure: {
        kind: "contrast",
        title: "AI in work on an article",
        bad: "Not allowed",
        good: "Allowed",
        rows: [
          ["Listing AI as an author", "Looking for weak spots in the logic"],
          ["Pasting text without checking it", "Improving the style of your own text"],
          ["Taking references without opening them", "Suggesting search queries"],
          ["“Improving” the data", "Helping with calculations you then check"],
        ],
      },
      p: [
        "Why: the position of COPE and most publishers is that AI can’t be an author, because it isn’t accountable for the work, and that its use must be disclosed. Read the journal’s rules before you submit: they differ.",
      ],
      table: {
        head: ["Allowed", "Not allowed"],
        rows: [
          ["Finding weak spots in the logic and structure", "Listing AI as an author"],
          [
            "Improving the style of your text or translating it, then checking",
            "Pasting generated text without checking and disclosure",
          ],
          ["Suggesting search queries", "Taking references and quotes without opening the source"],
          ["Helping with calculations you will recheck", "Inventing or “improving” data"],
        ],
      },
      rule: "At the end of the article goes an AI-use statement: which tool, for what, and that you bear responsibility for the text.",
    },
    {
      h: "Step 5. Choose a venue and check it",
      figure: {
        kind: "outcomes",
        title: "Where to submit your first article",
        items: [
          {
            title: "A verified journal",
            text: "Indexed in Scopus or WoS, or on Kazakhstan’s list",
            tone: "go",
          },
          {
            title: "A conference or university proceedings",
            text: "Feedback and first experience",
            tone: "change",
          },
          {
            title: "An invitation “in 3 days”",
            text: "A sign of a predatory journal",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: paying a predatory journal means lost money and a stain on your CV. A check takes 10 minutes.",
        "Signs of a predatory journal: paid publication without real peer review, promises to publish within days, mass email invitations, a scope covering “everything”, and no clear contacts or editorial board. A separate danger is hijacked journals: sites that copy a real journal.",
      ],
      table: {
        head: ["What to check", "Where", "How"],
        rows: [
          [
            "Indexing",
            "Scopus Sources, Web of Science Master Journal List",
            "Find the journal by ISSN and go to its site through the link in the list",
          ],
          [
            "Recognition in Kazakhstan",
            "The list of publications recognised by the authorised body for science and higher education",
            "Check the current list and your university’s requirements",
          ],
          [
            "Open access",
            "DOAJ",
            "The journal is in the directory, and its fees are stated openly",
          ],
          [
            "Reliability",
            "The Think. Check. Submit. checklist",
            "Answer its questions before submitting",
          ],
        ],
      },
      rule: "Your first publication doesn’t have to be in Scopus. A conference or a university collection gives you feedback and experience.",
      example:
        "In 2017 researchers sent 360 journals an application from a fictional scientist, “Anna O. Szust”, for a place on the editorial board. 48 journals accepted her, most of them from lists of predatory journals (Nature, 2017). A predatory journal doesn’t even check its editors, let alone its articles.",
    },
    {
      h: "Step 5. Submit the article and respond to the reviewers",
      figure: {
        kind: "chain",
        title: "A manuscript’s path after submission",
        start: "Submission",
        end: "Publication",
        items: [
          "Cover letter",
          "Peer review",
          "Response letter and revisions",
          "Editor’s decision",
        ],
      },
      p: [
        "Why: a review isn’t a verdict but a list of revisions. Almost every article is sent back for revision, and a polite, specific reply to every comment is what counts.",
      ],
      list: [
        "Cover letter: what you studied, what is new, why this journal.",
        "CRediT is a standard of 14 author roles: for example, conceptualisation, methodology, writing. AI doesn’t get a role.",
        "Open science: the article, the data and the code reference one another and are versioned. Zenodo issues a permanent DOI identifier.",
        "A response letter answers every reviewer comment and points to the revision. If you disagree, politely explain why.",
      ],
    },
    {
      h: "Step 5. Protecting the result before publication",
      figure: {
        kind: "stages",
        title: "The order if the result will become a product",
        here: "Decide now",
        current: 0,
        items: [
          { title: "Protection", text: "A patent application or know-how" },
          { title: "Publication", text: "Public disclosure" },
          { title: "Commercialisation", text: "M5: product and grants" },
        ],
      },
      p: [
        "Why: an article is a public disclosure. If you plan to commercialise the result, settle the question of protection first and publish afterwards.",
        "After public disclosure you have 6 months to file a patent application for an invention (Kazakhstan’s Patent Law, Art. 6). Programs and algorithms as such aren’t considered inventions, so discuss this in advance with your university’s commercialisation office. Publications and protection documents work together: both confirm a technology’s readiness level.",
      ],
      rule: "The order: protection → publication → commercialisation. The criteria and conditions in Kazakhstan are covered in lesson 18 (M5).",
    },
  ],
  terms: [
    ["Scholarly contribution", "New, checkable knowledge"],
    ["Gap", "What is missing from the existing literature"],
    ["RQ", "Research question"],
    ["HARKing", "A hypothesis formed after the results — unacceptable"],
    ["Pilot study", "A first test on a small sample"],
    ["Literature synthesis", "Comparing studies by idea rather than retelling them one by one"],
    ["Reproducibility", "A description from which someone else can repeat the work"],
    ["Ablation", "Testing a component’s contribution by switching it off"],
    ["Threats to validity", "What could have distorted the result"],
    ["Codebook", "Rules for coding interviews"],
    ["IMRaD", "Introduction, Methods, Results, and Discussion"],
    ["Predatory journal", "Paid publication without real peer review"],
    ["Hijacked journal", "A site that copies a real journal"],
    ["Response letter", "A reply to every reviewer comment that points to the revision"],
    ["CRediT", "Author roles"],
    ["COPE", "Committee on Publication Ethics"],
  ],
  templates: [
    {
      name: "Wording the RQ",
      body: "How does [intervention] change [metric] for [whom] under [conditions] compared with [baseline]?",
    },
    { name: "Synthesis table", body: "Source | Method | Result | Limitation | Link to the RQ" },
    {
      name: "Literature search protocol",
      body: "Date | Database (Google Scholar, Semantic Scholar, OpenAlex, eLibrary, CyberLeninka) | Query | Found | Selected by title | By abstract | Read\nSelection criteria: [type of studies, years, language, material]",
    },
    {
      name: "IMRaD skeleton",
      body: "Introduction: [importance; what is known; the gap; RQ and contribution]\nMethods: [participants; materials; design; prototype, model and version; metrics; ethics]\nResults: [tables; main result; failures; interview themes]\nDiscussion: [answer to the RQ; comparison with the literature; threats to validity; what next]\nAt the end: [AI statement; data availability; author roles]",
    },
    {
      name: "AI-use statement",
      body: "In preparing this work, [tool, version] was used for [purpose]. The author checked the output, made revisions and bears full responsibility for the content of the publication.",
    },
    {
      name: "Response letter",
      body: "Reviewer’s comment: [quote]\nWhat was done: [revision, or a justification of why nothing was changed]\nWhere: [section, page]",
    },
    {
      name: "Prompt: a strict reviewer",
      body: "You are a strict journal reviewer. Here is the article skeleton: [text] and the synthesis table: [table].\nFind where a conclusion is broader than the data, where the gap isn’t justified and which threats to validity aren’t named. Rely only on this text and don’t invent sources. Don’t praise; list only the problems.",
    },
  ],
  practice: {
    title: "Article skeleton",
    minutes: 60,
    steps: [
      "Step 1. Formulate the contribution, the gap and 1 RQ by the template. (10 min)",
      "Step 2. Find the first 5 sources (Google Scholar, Semantic Scholar) and keep a search protocol. (15 min)",
      "Step 2. Fill in the synthesis table for them: source | method | result | limitation | link to the RQ. (10 min)",
      "Step 3. Plan an ablation: which component you will switch off and what you will compare. (5 min)",
      "Step 4. Write an IMRaD skeleton with 3–5 points per section. (15 min)",
      "Step 5. Choose 2 venues and check them against Scopus or Web of Science and for signs of predatory practice. (5 min)",
    ],
    deliverable:
      "RQ + search protocol + a synthesis table under way + an ablation plan + an IMRaD skeleton + a chosen venue.",
  },
  homework: [
    "Step 2. Bring the sources up to 10, open each one yourself and complete the synthesis table.",
    "Step 3. Run the ablation on the golden set and record the result as a table.",
    "Step 4. Write a draft of the Methods section: most of it is already in the pilot protocol.",
  ],
  checklist: [
    "The contribution is stated as new knowledge, not as a product description.",
    "The RQ contains a comparison, and your data can answer it.",
    "At least 10 sources, each opened by you personally.",
    "The synthesis table shows the gap instead of retelling papers.",
    "The name, version and date of the model used are given.",
    "The threats to validity are named, and the conclusion is no broader than the data.",
    "The venue is checked against the lists and the checklist, and the AI statement is ready.",
    "You have decided whether the result needs protection before publication.",
  ],
  mistakes: [
    "Describing the product instead of the contribution: “we built an app”.",
    "Retelling papers one by one instead of synthesising.",
    "Taking references from AI without opening them.",
    "Changing the question to fit the result and passing it off as the original one.",
    "Calling a pilot study with 12 people proof of effectiveness.",
    "Not stating the model version: the experiment becomes irreproducible.",
    "Paying a journal without checking it against the lists. Better to go to its site through the link in Scopus: hijacked journals look like real ones.",
  ],
  quiz: [
    {
      q: "What is an ablation for?",
      options: [
        "To speed up the model",
        "To shorten the article",
        "To show the contribution of a specific component",
      ],
      correct: 2,
      why: "Switching a component off shows that the effect comes from that component.",
    },
    {
      q: "Which of these is a scholarly contribution?",
      options: [
        "Explicit rules lower the share of misses compared with a generic request",
        "We built a convenient app for teachers",
        "The prototype is published and works at a link",
      ],
      correct: 0,
      why: "A contribution is new, checkable knowledge. The rest describes a product.",
    },
    {
      q: "Which research question is better?",
      options: [
        "Can AI be used in law?",
        "How does de-identifying the text affect Recall when reviewing solutions?",
        "Which model is the best right now?",
      ],
      correct: 1,
      why: "The question is specific, with a clear metric, and the data can answer it.",
    },
    {
      q: "A hypothesis was formulated after the results and passed off as the original one. What is this called?",
      options: ["Ablation", "Reproducibility", "HARKing"],
      correct: 2,
      why: "It is unacceptable fitting. A dated protocol protects both you and the reader from it.",
    },
    {
      q: "Which IMRaD section explains why the result came out the way it did?",
      options: ["Methods", "Discussion", "Results"],
      correct: 1,
      why: "Results contains only facts. Interpretation and limitations go in the Discussion.",
    },
    {
      q: "May AI be listed as a co-author of an article?",
      options: [
        "No: it isn’t accountable for the work, and its use must be disclosed",
        "Yes, if it wrote more than half of the text",
        "Yes, if the journal doesn’t ask about it",
      ],
      correct: 0,
      why: "That is the position of COPE and most publishers. Responsibility stays with the authors.",
    },
    {
      q: "An email invitation arrives: publication in 3 days, payment up front. What do you do?",
      options: [
        "Pay while the offer lasts",
        "Ask an AI whether the journal is reliable, then submit",
        "Treat it as a sign of predatory practice and check the journal against the lists",
      ],
      correct: 2,
      why: "Real peer review doesn’t happen in 3 days, and the journal could be a clone.",
    },
    {
      q: "You want a patent and are already about to submit an article. What do you do first?",
      options: [
        "Settle the protection question: after publication you have 6 months to file",
        "Publish: you can get a patent at any time",
        "Hide the results from the reviewers",
      ],
      correct: 0,
      why: "An article is a public disclosure. The grace period for filing an application is limited to 6 months.",
    },
  ],
};
