import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m3-l1",
  num: 13,
  title: "Designing the pilot",
  hours: 2,
  goal: "Plan an honest experiment before the first run.",
  outcome: "A pilot protocol and an informed consent form.",
  theory: [
    {
      h: "Why this lesson: why good tests don’t yet prove usefulness",
      figure: {
        kind: "stages",
        title: "Where you are on the project’s path",
        here: "You are here",
        current: 2,
        items: [
          { title: "Problem Passport", text: "M1: hypothesis and failure criterion" },
          { title: "Tests", text: "Lesson 10: the system works" },
          { title: "Pilot", text: "M3: does it help people" },
          { title: "Defence and article", text: "M4: what has been proven" },
        ],
      },
      p: [
        "In lesson 10 you checked that the agent finds errors on the golden set. But the work is needed by people, not by a set. A system can find everything while teachers don’t trust it and recheck every solution from scratch. Then there is no benefit, even though the tests are green.",
        "The pilot answers this question with 10–20 real participants. This lesson is about planning it before the first run so that the result can be trusted — even if it isn’t the one you hoped for.",
      ],
      table: {
        head: ["What we compare", "Testing", "Pilot"],
        rows: [
          ["Question", "Does the system work?", "Does it benefit people?"],
          ["Who takes part", "You and the coding agent", "10–20 people from the target group"],
          [
            "Material",
            "A golden set with an answer key",
            "Realistic tasks in conditions close to real work",
          ],
          [
            "Result in the case",
            "Recall 90% on the set",
            "Teachers spend less time on a set of works",
          ],
        ],
      },
      rule: "Good tests don’t prove usefulness. Only a check on people, planned in advance, proves it.",
      example:
        "In 1924–1932, researchers at the Hawthorne Works in the USA studied how lighting affects work. Productivity rose after almost any change, even when the light was dimmed: the workers knew they were being watched. Ever since, the “Hawthorne effect” has been a reminder that without a careful plan you measure not the prototype but the mere fact of the experiment.",
    },
    {
      h: "What a pilot, a protocol and a dry run are",
      figure: {
        kind: "formula",
        title: "What a protocol is made of",
        parts: [
          { label: "Hypothesis", value: "43 → 26 minutes" },
          { label: "Design", value: "Before / after, counterbalanced" },
          { label: "Participants", value: "12 teachers" },
          { label: "Tasks", value: "2 equivalent sets" },
          { label: "Consent", value: "5 points" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: how to set up an experiment so that the result depends on the prototype, not on chance or your hopes.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Pilot",
            "Checking usefulness on real people",
            "The answer to the course’s main question",
          ],
          [
            "Pilot design",
            "How the comparison “without” and “with” is set up",
            "So that there is something to compare against",
          ],
          [
            "Counterbalancing",
            "Half start with the prototype, half without",
            "Removes the learning effect",
          ],
          [
            "Bias",
            "Anything besides the prototype that changes the result",
            "To know what to protect against",
          ],
          [
            "Exclusion rules",
            "When a participant’s data doesn’t count",
            "You can’t drop an inconvenient participant after the fact",
          ],
          [
            "Informed consent",
            "The person understands what they are agreeing to",
            "Ethics and the personal data law",
          ],
          [
            "Dry run",
            "A trial run with 1 person",
            "To find gaps in the protocol before the participants come",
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
          { title: "Hypothesis and design", result: "A design with a rationale", tag: "10 min" },
          { title: "Participants", result: "Criteria and a list", tag: "10 min" },
          { title: "Tasks and measures", result: "Sets and a table", tag: "25 min" },
          { title: "Consent", result: "A 5-point form", tag: "5 min" },
          { title: "Dry run and locking", result: "A dated protocol", tag: "10 min" },
        ],
      },
      p: [
        "In this lesson you write the protocol and test it on one person. The pilot itself takes place after the lesson, before lesson 14. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Carry over the hypothesis from M1 and choose a design",
            "10 minutes",
            "A design with a rationale",
          ],
          [
            "2",
            "Decide whom and how many people to invite",
            "10 minutes",
            "Selection criteria and a list",
          ],
          [
            "3",
            "Prepare equivalent tasks and decide what to measure",
            "25 minutes",
            "Sets, instructions, a table",
          ],
          ["4", "Write a consent form", "5 minutes", "A 5-point form"],
          ["5", "Do a dry run and lock the protocol", "10 minutes", "A dated protocol"],
        ],
      },
      rule: "The protocol is written before the data. Anything decided after the first participant is already fitting the plan to the results.",
    },
    {
      h: "Step 1. Carry over the hypothesis from M1 unchanged",
      figure: {
        kind: "formula",
        title: "What we test in the case",
        parts: [
          { label: "Now", value: "43 min per set" },
          { label: "Target", value: "26 min with the assistant" },
          { label: "Guardrail", value: "Misses ≤ 13%" },
          { label: "Failure", value: "More than 34 min" },
        ],
      },
      p: [
        "Why: the pilot doesn’t invent anything new. It tests what you wrote in the Problem Passport: the hypothesis, the main and guardrail metrics, the failure criterion.",
        "You can’t change them for convenience: that is exactly why they were written down in advance. If the hypothesis now seems poor to you, that is a conclusion for the report, not a reason to rewrite it before the test.",
      ],
      table: {
        head: ["What we carry over", "In the case"],
        rows: [
          [
            "Hypothesis",
            "With the assistant, a teacher reviews a set of 10 works in 26 minutes instead of 43",
          ],
          ["Main metric", "Time per set, minutes"],
          [
            "Guardrail metrics",
            "Missed causes of errors no higher than 13%; 0 names and classes in the requests",
          ],
          ["Failure criterion", "Time over 34 minutes, or misses over 13%"],
        ],
      },
      rule: "Copy the hypothesis and the failure criterion word for word. Any edit makes it a different hypothesis.",
    },
    {
      h: "Step 1. Choose the pilot design",
      figure: {
        kind: "matrix",
        title: "Which design suits 10–20 people",
        head: ["Design", "Few people", "Conclusion about the cause", "Real conditions"],
        rows: [
          { name: "Before / after, counterbalanced", cells: ["+", "±", "±"] },
          { name: "Two groups", cells: ["−", "+", "±"] },
          { name: "Side-by-side comparison", cells: ["+", "±", "−"] },
          { name: "Observational pilot", cells: ["+", "−", "+"] },
        ],
        legend: "+ suitable, ± partly, − not suitable",
      },
      p: [
        "Why: the design decides what you compare against. Without a comparison, “28 minutes” means nothing: perhaps the teachers would have taken that long anyway.",
      ],
      table: {
        head: ["Design", "How it works", "Strength", "Weakness"],
        rows: [
          [
            "Before / after",
            "The same people work without the prototype and with it",
            "Each person is compared with themselves; 10–20 people are enough",
            "Learning effect: the second time is faster even without the prototype",
          ],
          [
            "Two groups",
            "A control and an experimental group, assigned at random",
            "The most convincing conclusion about the cause",
            "Needs more people: with 10–20 each group is small",
          ],
          [
            "Side-by-side comparison",
            "One task done two ways, results compared by an expert",
            "Fast, convenient for judging quality",
            "Shows poorly what will happen in everyday work",
          ],
          [
            "Observational pilot",
            "Real use with an activity log",
            "Real conditions; behaviour is visible",
            "No comparison: hard to prove the cause",
          ],
        ],
      },
      rule: "For 10–20 participants a before/after design with counterbalanced order usually fits: half start with the prototype, half without it.",
      example:
        "In the case there are 12 teachers and 2 equivalent synthetic sets of works. Each teacher reviews one set with the assistant and the other without it. Which set and which way come first alternates.",
    },
    {
      h: "Step 2. Recruit participants from the target group",
      figure: {
        kind: "funnel",
        title: "Invite more people than you need",
        items: [
          { value: 15, label: "Invited" },
          { value: 13, label: "Agreed" },
          { value: 12, label: "Came and finished" },
        ],
      },
      p: [
        "Why: a conclusion holds only for the people it was tested on. If your friends and enthusiasts come, you’ll learn that your friends like the prototype.",
        "You need 10–20 people who do this work themselves. Selection criteria are written down before the invitations, and refusals as they happen: they will go into the limitations section.",
      ],
      list: [
        "Write down the selection criteria in advance: for example, at least 1 year of experience teaching maths.",
        "Invite about 20% more people than you need: some won’t come.",
        "Don’t take people who helped build the prototype: they already know the answer.",
        "Record who declined and why.",
      ],
      rule: "The more the participants resemble future users, the more the conclusion is worth. Look for them where the target group works, not in your own group chat.",
      example:
        "In the case, 15 maths teachers from three schools were invited, 13 agreed, and 12 came and finished both tasks. The refusals are recorded: two had no time, one fell ill.",
    },
    {
      h: "Step 2. A pilot in a state school: whom to agree with",
      figure: {
        kind: "route",
        title: "The order of approvals at a school",
        items: [
          { title: "University", result: "A referral letter", tag: "Supervisor" },
          { title: "School principal", result: "Consent and dates", tag: "Deputy head leads" },
          { title: "Teachers", result: "Voluntary consent", tag: "Each decides" },
          { title: "Parents", result: "Written consent", tag: "For the students" },
          { title: "Students", result: "A clear explanation", tag: "May decline" },
        ],
      },
      p: [
        "Why: you can’t just walk into a state school with a prototype. The principal is responsible for teaching, parents for the children, and every teacher has a plan that can’t be broken. Agreements made in advance protect both the school and your result.",
        "A short pilot is usually agreed with the principal on the strength of a letter from the university. Official experimental-site status is needed for long programmes run as an experiment, not for one or two sessions. Check the procedure at your university and the local education department in advance.",
      ],
      table: {
        head: ["Who", "What is needed", "Document"],
        rows: [
          [
            "University",
            "Confirm that this is a study project",
            "A referral letter signed by the supervisor",
          ],
          [
            "Principal",
            "Give permission and choose classes and times without disrupting the timetable",
            "The principal’s consent or an entry in the school plan",
          ],
          [
            "Teachers",
            "Agree to take part and understand that the prototype is being assessed, not them",
            "A teacher consent form",
          ],
          [
            "Parents",
            "Allow the child to take part and their de-identified data to be processed",
            "Written consent of the legal representative",
          ],
          [
            "Students",
            "Understand what is happening and know they can decline",
            "A short explanation in class",
          ],
        ],
      },
      rule: "Personal data is processed with the consent of the person or their legal representative (Kazakhstan’s Law “On Personal Data and Their Protection”). For a student under 18, the parents give consent, and it can be withdrawn at any time.",
      example:
        "In the case the participants are teachers, so a letter from the university, the principal’s consent and the consent of 12 teachers were enough. If the agent gave tasks directly to students, the consent of the parents in each class would also be needed.",
    },
    {
      h: "Step 3. Make the tasks equivalent and protect the result from bias",
      figure: {
        kind: "contrast",
        title: "What distorts the result and how to protect against it",
        bad: "Bias",
        good: "Protection",
        rows: [
          ["The second time is faster by itself", "Counterbalance the order"],
          ["One set is harder than the other", "Same length and number of errors"],
          ["People like it because it’s new", "Measure behaviour, not opinion"],
          ["The researcher drops hints", "One written instruction"],
        ],
      },
      p: [
        "Why: bias is anything besides the prototype that changes the result. It can’t be seen in the numbers, so you protect against it in advance, in the protocol.",
      ],
      table: {
        head: ["Bias", "What happens", "How to protect against it"],
        rows: [
          [
            "Learning effect",
            "The second time is faster regardless of the prototype",
            "Counterbalance the order, use equivalent tasks",
          ],
          [
            "Novelty effect",
            "People like it because it’s new",
            "Measure behaviour, not just opinion; see whether people come back",
          ],
          [
            "Observer effect",
            "Under observation people try harder",
            "The same conditions in both variants",
          ],
          [
            "Selection bias",
            "Acquaintances and enthusiasts turned up",
            "Write down selection criteria in advance and record refusals",
          ],
          [
            "Researcher influence",
            "Hints, nudges, sympathy for the prototype",
            "One written instruction; no help during the task",
          ],
          [
            "Unequal tasks",
            "One set is harder than the other",
            "Same length and number of errors, counterbalancing",
          ],
        ],
      },
      example:
        "In the case, each set has 10 synthetic solutions with 5 planted reasoning errors of the same types: moving a term, a sign, roots, fractions, order of operations. There is one written instruction; during the task the researcher stays silent.",
    },
    {
      h: "Step 3. If the participants are students: choose and match the classes",
      figure: {
        kind: "cards",
        title: "How to pick a pair of classes",
        items: [
          {
            title: "One year group",
            text: "7A and 7B, the same curriculum",
            note: "Topics and hours match",
          },
          {
            title: "One teacher",
            text: "Or teachers with similar experience",
            note: "Otherwise you compare teachers",
          },
          {
            title: "Baseline test",
            text: "A short test before the start",
            note: "The classes should be close",
          },
          {
            title: "Leave no one out",
            text: "The control class gets the prototype afterwards",
            note: "That is ethical",
          },
        ],
      },
      p: [
        "Why: if students use the prototype, you no longer compare a person with themselves but classes with each other. In a school you can’t randomly reshuffle children, so you take existing classes and check that they are similar before the start.",
        "The experimental class works with the prototype; the control class learns as usual. Both take the same baseline and final test. It’s better to decide by lot which class becomes experimental than to pick the “strong” one.",
      ],
      table: {
        head: ["What to match", "How", "What happens if you don’t"],
        rows: [
          [
            "Class level",
            "A baseline test on the topic before the start",
            "The gain will come from the stronger class, not the prototype",
          ],
          ["Teachers", "One teacher in both classes", "You’ll be comparing teachers"],
          [
            "Topics and time",
            "The same topics, hours and homework",
            "One class simply studied more",
          ],
          [
            "Test",
            "The same tasks and criteria; marked without knowing the class",
            "The marker will unwittingly play along",
          ],
          [
            "Period",
            "2–4 weeks, with no holidays or olympiads in the middle",
            "An outside event will swallow the result",
          ],
        ],
      },
      example:
        "A student version of the case: 7A (25 students) works with the agent’s hints on linear equations, 7B (24 students) learns as usual. There is one teacher; the baseline test gives 54% and 52%, so the classes are close. After 2 weeks both take the same final test.",
    },
    {
      h: "Step 3. Decide what to measure and with what",
      figure: {
        kind: "timeline",
        title: "One participant’s session",
        unit: "min",
        items: [
          { from: 0, to: 5, label: "Consent and instructions" },
          { from: 5, to: 50, label: "Set 1" },
          { from: 50, to: 55, label: "Break" },
          { from: 55, to: 100, label: "Set 2" },
          { from: 100, to: 110, label: "Questionnaire and interview" },
        ],
      },
      p: [
        "Why: you need both numbers and words. Metrics show what happened, and a short interview explains why. Take the metrics from the table in the Problem Passport.",
      ],
      table: {
        head: ["What to measure", "With what", "When"],
        rows: [
          ["Time (main metric)", "A timer; start and end recorded in the table", "Every task"],
          [
            "Quality (guardrail)",
            "Comparing the result with the key of planted errors",
            "After each task",
          ],
          ["Ease-of-use rating 1–5", "One question in the questionnaire", "After both tasks"],
          ["Reasons", "A 5-minute interview about what just happened", "Right after the tasks"],
          ["Return", "Usage log", "A week later"],
        ],
      },
      rule: "Ask about what the person has just done, not about the future. “Where did you not trust the table?” is better than “Will you use this?”.",
    },
    {
      h: "Step 4. Get informed consent",
      figure: {
        kind: "cards",
        title: "The five points of the consent form",
        items: [
          {
            title: "Purpose",
            text: "We are testing the prototype, not the person",
            note: "No grades",
          },
          { title: "Task", text: "What to do and how long it takes", note: "About 110 minutes" },
          {
            title: "Voluntary",
            text: "You can leave at any moment",
            note: "No explanation needed",
          },
          {
            title: "Data",
            text: "What we record and how we de-identify it",
            note: "Codes P1, P2…",
          },
          {
            title: "Contact",
            text: "Whom to go to with questions",
            note: "Name and contact details",
          },
        ],
      },
      p: [
        "Why: a participant must understand what they are agreeing to. This is a requirement of research ethics and the personal data law, and also a condition for honest answers: a person afraid of being judged works differently.",
        "If the project runs through a university, find out in advance whether ethics committee approval is needed.",
      ],
      rule: "Use only synthetic or lawfully de-identified materials. Label participants with codes such as P1, P2, and keep the code key separately or don’t keep it at all.",
      example:
        "In the case the teachers review fictional solutions, and only codes go into the table. The sentence “we are testing the prototype, not you” comes first: without it some teachers would try to show themselves off instead of working as usual.",
    },
    {
      h: "Step 4. Student data without full names",
      figure: {
        kind: "chain",
        title: "The path of a student’s data",
        start: "The class list stays with the teacher",
        end: "The table is deleted after the report",
        items: [
          "The teacher hands out codes: 7A-01, 7A-02…",
          "The student signs the work with the code only",
          "The table and the AI get the code, score and class",
          "The “code — name” list stays at the school",
        ],
      },
      p: [
        "Why: the researcher doesn’t need to know who 7A-14 is, only how their result changed. The less personal data you hold, the less you can lose or expose.",
      ],
      list: [
        "Don’t export data from the electronic gradebook: it holds full names, grades and contacts.",
        "Don’t photograph exercise books with names on them. If you need a scan, cover the name before taking it.",
        "The teacher keeps the “code — name” list at the school, not you.",
        "Only the code, class and scores go to the model and into the report. No photos, voices or health information.",
        "A student without parental consent learns together with everyone else, but their work isn’t included in the data.",
      ],
      rule: "If a specific child can be recognised in the table — by name, a rare combination of details or a photo — it isn’t de-identified. Fix that before the analysis.",
    },
    {
      h: "Step 5. Do a dry run and lock the protocol",
      figure: {
        kind: "chain",
        title: "What the dry run showed in the case",
        start: "A dry run with 1 teacher",
        end: "The protocol is locked",
        items: [
          "Unclear whether to write the cause of an error",
          "An example added to the instruction",
          "Someone forgot to stop the timer",
          "A second person now records the time",
        ],
      },
      p: [
        "Why: a dry run is a run-through with 1 person. It usually shows that the instruction is unclear, the task is too long or the timer is awkward. Better to find out with the first person than the fifth. Dry-run data doesn’t go into the results.",
        "The exclusion rules are written down here too: when a participant’s data doesn’t count. For example, if they didn’t finish the task because the connection failed.",
      ],
      rule: "Lock the protocol with a date — for example, with a commit in Git — before the first real participant. After that, the hypothesis and the failure criterion don’t change.",
    },
  ],
  terms: [
    ["Pilot", "Testing the usefulness hypothesis on real people"],
    ["Control group", "Participants who work without the prototype"],
    ["Counterbalancing", "Half the participants start with the prototype, half without it"],
    ["Learning effect", "The second attempt goes faster regardless of the prototype"],
    ["Novelty effect", "People like something new just because it’s new"],
    ["Hawthorne effect", "People work differently when they know they are being watched"],
    [
      "Selection bias",
      "The participants don’t resemble the target group — for example, they are your acquaintances",
    ],
    ["Pilot protocol", "The plan of the experiment, made before the run"],
    [
      "Exclusion rules",
      "Conditions written down in advance for when a participant’s data doesn’t count",
    ],
    ["Dry run", "A trial run with 1 person to test the protocol"],
    ["Informed consent", "Voluntary participation, the right to leave, de-identification"],
    ["Legal representative", "A parent or guardian; gives consent for a student under 18"],
    ["Control class", "A class in the same year group that learns without the prototype"],
    ["Baseline test", "A test before the start to make sure the classes are similar"],
  ],
  templates: [
    {
      name: "Pilot protocol",
      body: "Hypothesis and failure criterion: [unchanged from the Problem Passport]\nDesign: [which and why]\nParticipants: [how many, selection criteria, where you looked]\nTasks: [which, and how they are equivalent]\nOrder: [who starts with what]\nMetrics: [what we measure, with what, when]\nExclusion rules: [when data doesn’t count]\nEthics: [consent, de-identification, storage]\nDate locked: [date, commit]",
    },
    {
      name: "Consent form",
      body: "1. Purpose: we are testing the prototype [name], not you.\n2. What you will do: [tasks], about [N] minutes.\n3. Participation is voluntary: you can decline or leave at any moment, without giving reasons and without consequences.\n4. Data: we record [time, answers, quotes]. The materials are fictional; the results are de-identified and published only in aggregate.\n5. Contact: [who and how].\nConsent: [date, signature or tick]",
    },
    {
      name: "Data table",
      body: "Participant code | Order | Time without | Time with | Misses without | Misses with | Rating 1–5 | Notes",
    },
    {
      name: "School package",
      body: "1. A letter from the university: who you are, the topic, the dates, what is required of the school, the supervisor’s contact.\n2. The principal’s consent: classes, dates, lessons, which teachers take part.\n3. Teacher consent: purpose, task, time, voluntary participation.\n4. Parental consent: what the child will do, what data we record without full names, the right to decline and to withdraw consent, contact.\n5. Student codes: the “code — name” list is kept by the teacher at the school.",
    },
    {
      name: "Parental consent",
      body: "Dear parents! A student of [university] is testing the learning assistant [name] in [class] from [date] to [date].\nWhat your child will do: [tasks], in ordinary lessons, with no extra workload.\nData: only a code, the class and test scores. We do not receive full names, photos or gradebook marks.\nParticipation is voluntary: you can decline or withdraw consent at any time, and this does not affect grades.\nContact: [name, phone or email].\n[ ] I agree   [ ] I do not agree   Signature, date: ____",
    },
    {
      name: "Short interview (5 minutes)",
      body: "1. Show me where the prototype helped this time.\n2. Where did it get in the way, or where did you not trust it?\n3. What did you recheck by hand, and why?\n4. What did you do differently from usual?",
    },
    {
      name: "Prompt: weak spots of the protocol",
      body: "Here is the pilot protocol: [protocol].\nFind what could distort the result: the learning effect, participant selection, hints, unequal tasks. Suggest specific fixes. Don’t praise; list only the problems.",
    },
  ],
  practice: {
    title: "Protocol",
    minutes: 60,
    steps: [
      "Step 1. Copy the hypothesis and the failure criterion from the Passport unchanged. Choose a design and explain why it fits. (10 min)",
      "Step 2. Define 10–20 participants: selection criteria, where to look, a reserve. (10 min)",
      "Step 3. Prepare 2–3 equivalent realistic tasks and a written instruction. (15 min)",
      "Step 3. Describe what you measure and how (time, errors, a 1–5 rating), and prepare the data table. (10 min)",
      "Step 4. Write a 5-point consent form. (5 min)",
      "Step 5. Do a dry run with 1 person and fix the protocol. (10 min)",
    ],
    deliverable: "Pilot protocol + consent form + dry-run notes.",
  },
  homework: [
    "Step 5. Lock the protocol with a date before the first participant.",
    "Step 5. Run the pilot and collect the data before lesson 14: the whole analysis is built on it.",
  ],
  checklist: [
    "The hypothesis and the failure criterion match the Problem Passport.",
    "The choice of design is justified, and the order of tasks is counterbalanced.",
    "Selection criteria and exclusion rules are written down in advance.",
    "The tasks are equivalent and contain no real data.",
    "For each metric it says with what and when it is measured.",
    "The consent form has all 5 points.",
    "The dry run is done, and the protocol is locked with a date.",
    "If the pilot is in a school: there is the principal’s consent, parental consent and codes instead of full names.",
  ],
  mistakes: [
    "Changing the hypothesis or the failure criterion once you can see where the data is heading.",
    "Inviting only friends and classmates: they want to help you.",
    "Having everyone use the old way first and the prototype second: that way you also measure the learning effect.",
    "Giving the participant hints during the task.",
    "Skipping the dry run and finding out at the fifth participant that the instruction is unclear.",
    "Asking “Did you like it?” instead of measuring behaviour.",
  ],
  quiz: [
    {
      q: "How should participants be assigned to groups?",
      options: ["The strong ones to the experimental group", "As participants wish", "At random"],
      correct: 2,
      why: "Random assignment reduces systematic bias.",
    },
    {
      q: "How does a pilot differ from testing?",
      options: [
        "A pilot checks usefulness for people; testing checks that the system works",
        "They are the same thing with a different number of examples",
        "A pilot is only needed for startups",
      ],
      correct: 0,
      why: "A system can pass every test and still not help people in their work.",
    },
    {
      q: "Everyone works first without the prototype, then with it. The time went down. What could have distorted the result?",
      options: [
        "The price of a request to the model",
        "The learning effect: the second time is faster even without the prototype",
        "The size of the protocol file",
      ],
      correct: 1,
      why: "Part of the gain may simply be experience. That’s why the order is counterbalanced.",
    },
    {
      q: "Half the participants start with the prototype, half without it. Why?",
      options: [
        "To run the pilot faster",
        "To make it more interesting for the participants",
        "So that the learning effect doesn’t favour only one way",
      ],
      correct: 2,
      why: "Counterbalancing gives both ways the same advantage of going second.",
    },
    {
      q: "What must you tell a participant before the start?",
      options: [
        "That the prototype is excellent and you need their support",
        "That participation is voluntary and they can leave at any moment",
        "That the result will affect their reputation",
      ],
      correct: 1,
      why: "Voluntary participation and the right to leave are the basis of informed consent.",
    },
    {
      q: "Why do a dry run with one person?",
      options: [
        "To find problems in the protocol and fix them before the main run",
        "To get the first data for the report",
        "To replace the pilot if there are no participants",
      ],
      correct: 0,
      why: "A dry run tests the protocol, so its data doesn’t go into the results.",
    },
    {
      q: "During the pilot it became clear that the target can’t be reached. May you change the failure criterion?",
      options: [
        "Yes, if you explain it in the report",
        "No: it was written down in advance, and the observation goes into the conclusions",
        "Yes, as long as nobody knows",
      ],
      correct: 1,
      why: "A criterion is valuable precisely because it was set before the data. Changing it voids the test.",
    },
  ],
};
