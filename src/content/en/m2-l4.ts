import type { Lesson } from "../types";

export const lesson4: Lesson = {
  id: "m2-l4",
  num: 7,
  title: "Stage 4. The workplace: Codex and Git",
  hours: 2,
  goal: "Set up a coding agent and Git as a safety net, learn to read a diff, roll back mistakes and publish the prototype at a link.",
  outcome: "A repository on GitHub, the agent’s first PR, a deployment at a link and PASSPORT.md.",
  theory: [
    {
      h: "Why this lesson: why you can’t trust an agent with code without a safety net",
      figure: {
        kind: "stats",
        title: "When the safety net was never tested",
        caption:
          "Sources: GitLab’s public incident report (January 2017), the SEC report on Knight Capital (2013).",
        items: [
          {
            value: "≈ 6 h",
            label: "of user data lost by GitLab after deleting the production database by mistake",
            source: "GitLab, 2017",
          },
          {
            value: "0 of 5",
            label: "GitLab backup methods worked as intended",
            source: "GitLab, 2017",
          },
          {
            value: "≈ $440M",
            label: "lost in 45 minutes after a release that didn’t reach all servers",
            source: "Knight Capital, 2012",
          },
        ],
      },
      p: [
        "From this lesson on, your prototype’s code is written by a coding agent. It works fast and sometimes makes mistakes: it changes files it shouldn’t, deletes something needed, confidently reports “all done”. You don’t need to program, but you do need a safety net that lets you see every change and undo any of them.",
        "That safety net is Git. By the end of the lesson you will have a repository, the agent’s first PR, a mistake you have undone and a prototype at a public link.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "“The agent knows best”",
            "Changes get into the project without you looking",
            "A branch and a pull request",
          ],
          [
            "A one-line task",
            "The agent does the wrong thing or more than needed",
            "A task in 5 blocks",
          ],
          [
            "Taking “all done” on trust",
            "Users notice the broken scenario",
            "Reading the diff and checking by hand",
          ],
          ["No way back", "A mistake gets fixed with new mistakes", "Revert"],
          ["It only works on my machine", "The prototype can’t be shown", "A deployment at a link"],
        ],
      },
      rule: "The agent always works in a branch, and you always look at the diff before merging.",
      example:
        "In January 2017 a GitLab engineer deleted the service’s production database by mistake. None of the five backup methods worked as intended, and the company lost about 6 hours of user data. In 2012 Knight Capital rolled out an update to only some of its servers, and in 45 minutes erroneous trades caused a loss of about $440 million. A safety net that has never been tested doesn’t protect you.",
    },
    {
      h: "What a coding agent, a branch, a pull request and a deployment are",
      figure: {
        kind: "formula",
        title: "A change’s path from the task to the link",
        parts: [
          { label: "Task", value: "5 blocks" },
          { label: "Branch", value: "A copy; the original is safe" },
          { label: "Commits", value: "Snapshots with a message" },
          { label: "Pull request", value: "A proposal" },
          { label: "Diff and merge", value: "You checked and accepted" },
          { label: "Deployment", value: "A site at a link" },
        ],
      },
      p: [
        "Git is easiest to understand through working on a document: versions, drafts, review mode and the “accept changes” button.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          [
            "Coding agent",
            "A program that reads the project, writes code and runs commands",
            "Writes the code for you",
          ],
          ["Repository", "The project folder with its whole history", "Nothing gets lost"],
          ["Branch", "A separate line of work", "The agent doesn’t touch the working version"],
          [
            "Pull request",
            "A proposal to accept changes from a branch",
            "The place where you check the agent’s work",
          ],
          ["Diff", "What was added and what was deleted", "Shows exactly what changed"],
          ["Revert", "Undoing an accepted change with a new commit", "A way back in a minute"],
          [
            "Deployment",
            "Publishing the prototype at a link",
            "The prototype can be shown to people",
          ],
          [
            "PASSPORT.md",
            "The project passport in the repository",
            "Describes how the project is made",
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
          { title: "Agent and repository", result: "A repository on GitHub", tag: "15 min" },
          { title: "Branch → PR → merge", result: "The first PR", tag: "15 min" },
          {
            title: "A task by the template",
            result: "An input form from the agent",
            tag: "15 min",
          },
          { title: "Diff and revert", result: "A comment and a rollback", tag: "15 min" },
          { title: "Link and passport", result: "Deployment and PASSPORT.md", tag: "15 min" },
        ],
      },
      p: [
        "The lesson works as “I repeat → I do it myself”: first you go through the path with the teacher, then on your own. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Create a repository and connect the coding agent",
            "15 minutes",
            "A repository on GitHub",
          ],
          [
            "2",
            "Repeat after the teacher: branch, PR, merge",
            "15 minutes",
            "A “Hello, project” page",
          ],
          ["3", "Give the agent a task in 5 blocks", "15 minutes", "An input form in a branch"],
          [
            "4",
            "Read the diff, leave a comment, break something and roll it back",
            "15 minutes",
            "An accepted PR and a revert",
          ],
          [
            "5",
            "Connect deployment and fill in PASSPORT.md",
            "15 minutes",
            "A link and the project passport",
          ],
        ],
      },
      rule: "At home you will go through the whole path again on a new small task.",
    },
    {
      h: "Step 1. Connect the coding agent",
      figure: {
        kind: "stages",
        title: "Three modes of work: from safe to risky",
        here: "Start here",
        current: 0,
        items: [
          { title: "Questions", text: "Reads the project, changes nothing" },
          { title: "Changes in a branch", text: "Writes code, you check" },
          { title: "Commands", text: "Runs the build and tests" },
        ],
      },
      p: [
        "Why: the coding agent is your hands in the project. The better you understand how it works, the more precise your tasks and the less rework.",
        "It is a program that reads the project’s files itself, writes code, runs commands and shows the result. You don’t need to program, but you do need to be able to set a task and check the result. Options: Codex (the app, the terminal or the cloud at chatgpt.com/codex), Claude Code, Cursor. Access and plans change: check them before the class.",
        "There are usually two ways to work: questions about the project without changes, and making changes. If you’re not sure, start with questions.",
      ],
      rule: "Not sure the agent has understood the project? Start with questions. They change nothing.",
      example:
        "In the case, the agent was first asked: “Describe the project’s structure and where the solution input form will go”. The answer showed that the agent could see the repository and understood the task, and only then was it given changes to make.",
    },
    {
      h: "Step 2. Master Git as a safety net",
      figure: {
        kind: "chain",
        title: "How a change gets into the project",
        start: "A task for the agent",
        end: "In the main branch",
        items: [
          "Branch: a copy, the original untouched",
          "Commits: snapshots with a message",
          "Pull request: a proposal of changes",
          "Merge: you checked and accepted",
        ],
      },
      p: [
        "Why: Git lets you see every change the agent makes and go back to any version. Without it, one agent mistake can cost you the whole project.",
        "Git keeps the project’s whole history and lets you go back to any version. It is easiest to understand through working on a document.",
      ],
      table: {
        head: ["Term", "What it is", "As with a document"],
        rows: [
          [
            "Repository",
            "The project folder with its whole history",
            "A folder with a document and all its versions",
          ],
          [
            "Commit",
            "A saved snapshot of changes with a message",
            "A version with a note on what changed",
          ],
          ["Branch", "A separate line of work", "A copy of the draft: the original is untouched"],
          [
            "Pull request (PR)",
            "A proposal to accept changes from a branch",
            "Edits sent to the editor",
          ],
          ["Diff", "What was added and what was deleted", "Track changes in Word"],
          ["Merge", "Accept the changes", "Accept all changes"],
          [
            "Revert",
            "Undo an accepted change with a new commit",
            "Restore the previous text while keeping the history",
          ],
        ],
      },
      rule: "The agent always works in a branch; you always look at the diff before merging.",
    },
    {
      h: "Step 3. Set the task by the template",
      figure: {
        kind: "formula",
        title: "A five-block task for the agent",
        parts: [
          { label: "Goal", value: "What should appear" },
          { label: "Context", value: "Where and why" },
          { label: "Constraints", value: "What not to touch" },
          { label: "Picture of the result", value: "What it looks like" },
          { label: "Acceptance", value: "How I will check" },
        ],
      },
      p: [
        "Why: the agent does exactly what it has understood. A vague task gives a vague result and extra changes in a dozen files.",
        "A five-block task answers the questions the agent would otherwise guess at itself: what to do, where, what not to touch, what it should look like and how you will check it. More on tasks in lesson 8.",
      ],
      rule: "One task — one change. Split a big task into several small ones.",
      example:
        "In the case: “Goal: a form where the teacher pastes the text of a solution. Context: the prototype’s home page; this text will then go for review. Constraints: don’t change other pages or styles. Picture of the result: a 10-line field and a “Review” button. Acceptance: I paste the text, press the button and see it below. At the end, write what you changed and how to check it”.",
    },
    {
      h: "Step 4. Read the diff, even if you’re not a programmer",
      figure: {
        kind: "outcomes",
        title: "What to do with a pull request",
        items: [
          {
            title: "Accept",
            text: "Only the needed files changed, the scenario works",
            tone: "go",
          },
          { title: "Comment", text: "Extra files or unclear changes", tone: "change" },
          { title: "Reject", text: "Keys, real data, large deletions", tone: "stop" },
        ],
      },
      p: [
        "Why: the diff is the only place where you can see what the agent actually did, rather than what it wrote about it.",
      ],
      list: [
        "Check the list of files: was only what you asked for changed?",
        "Red is deleted, green is added. Large deletions are a warning sign.",
        "Look for keys, passwords and real data.",
        "Ask the agent: “Explain this diff in plain words. What could have broken?”",
        "Open the result and go through the scenario by hand. The agent’s words are not a check.",
      ],
      rule: "The agent’s words are not a check. Open the result and go through the scenario by hand.",
    },
    {
      h: "Step 4. Break it and roll it back: revert",
      figure: {
        kind: "chain",
        title: "Rolling back a mistake",
        start: "A merge broke the form",
        end: "It works",
        items: [
          "Find the commit in the history",
          "Revert: a new commit undoes the changes",
          "Go through the scenario again",
        ],
      },
      p: [
        "Why: a safety net is tested before the accident. If you have rolled back a mistake even once on a training example, in a real situation it will take a minute rather than an evening of panic.",
        "A revert doesn’t erase history; it adds a new commit that undoes the chosen one. So both the mistake and its fix are visible.",
      ],
      rule: "Small commits can be rolled back precisely. A huge commit can only be undone whole.",
      example:
        "In the case, along with the form, the agent changed the button style, and the form stopped submitting. The commit was found in the history and reverted, the scenario worked again, and the task was rewritten with the constraint “don’t change styles”.",
    },
    {
      h: "Step 5. Publish the prototype at a link",
      figure: {
        kind: "formula",
        title: "How automatic deployment works",
        parts: [
          { label: "Merge", value: "The change is accepted" },
          { label: "Build", value: "The service builds the project" },
          { label: "Secrets", value: "From the service’s settings" },
          { label: "Link", value: "The site has updated" },
        ],
      },
      p: [
        "Why: a prototype that only works on your computer can’t be shown to users or at the defence.",
        "Deployment means publishing a site at a link. Vercel and similar services do it automatically after every merge. Secrets are set in the service’s settings as environment variables, not in the code.",
      ],
      example:
        "Check that deployment is set up: change some text on the page, do a git push and open the link. The site will update by itself. Vercel and cloud databases like Neon run abroad: that is fine for synthetic training data, but real personal data must go only on a server in Kazakhstan (lesson 11).",
    },
    {
      h: "Step 5. Fill in PASSPORT.md",
      figure: {
        kind: "cards",
        title: "The six sections of PASSPORT.md in the running case",
        items: [
          { title: "AI", text: "Model, provider, why it is needed", note: "LLM via API" },
          {
            title: "Agent’s work",
            text: "What we give the coding agent",
            note: "The prototype’s code",
          },
          {
            title: "Checking",
            text: "How we check the result",
            note: "Diff and the scenario by hand",
          },
          { title: "Risks", text: "The top 3 and measures", note: "From the risk map" },
          { title: "Data", text: "What data and where from", note: "Synthetic only" },
          {
            title: "Log",
            text: "Where the work with the agent is recorded",
            note: "A link to the log",
          },
        ],
      },
      p: [
        "Why: PASSPORT.md answers the questions you will be asked at the defence and in lesson 12: what AI is inside, who did what and how it was checked.",
        "This is the project passport in the repository: what AI is used, what the agent does, how the result is checked, what the risks are, where the log is. Don’t confuse it with the Problem Passport from M1: that one proves why the project is needed, while this one describes how it is made.",
      ],
    },
  ],
  terms: [
    ["Commit", "A saved snapshot of changes with a message"],
    ["Repository", "The project folder with the whole history of changes"],
    [
      "Coding agent",
      "A program that reads the project, writes code and runs commands from your tasks",
    ],
    ["Branch", "A separate line of changes"],
    ["Pull request", "A proposal to accept changes from a branch"],
    ["Diff", "What was added and deleted"],
    ["Merge / Revert", "Accept / undo a change"],
    ["Deployment", "Publishing the prototype at a link"],
    ["PASSPORT.md", "The project passport: AI, the agent’s work, checking, risks, log"],
  ],
  templates: [
    {
      name: "Task for the agent",
      body: "Goal: [what should appear]\nContext: [where it is in the project and why]\nConstraints: [what not to touch]\nPicture of the result: [what it should look like]\nAcceptance: [how I will check]\nAt the end, write what you changed and how I can check it.",
    },
    {
      name: "PASSPORT.md",
      body: "AI: [model, provider, why it is needed]\nAgent’s work: [which coding agent, what we give it]\nChecking: [how we check the result]\nRisks: [the 3 main risks and measures]\nData: [what data and where from]\nLog: [a link to the delegation log]",
    },
    {
      name: "Prompt: explain the diff",
      body: "Explain this diff in plain words for someone who doesn’t program: what changed, why, and what could have broken. Separately, list everything that isn’t related to the task: [task].",
    },
    {
      name: "Prompt: getting ready to deploy",
      body: "Prepare the project for deployment to Vercel via GitHub. Don’t change the app’s logic.\n- Check that the project builds with npm run build.\n- Take all secrets (the model’s API key, the database connection string) from environment variables. Create .env.example without real values and add .env to .gitignore.\n- For the training database, use cloud PostgreSQL, connected through the DATABASE_URL variable.\n- Write in the README how to push the project to GitHub, import the repository into Vercel, add the environment variables and get a link.\nAt the end, list what you changed and why.",
    },
  ],
  practice: {
    title: "I repeat → I do it myself → passport",
    minutes: 75,
    steps: [
      "Step 1. Create a repository on GitHub and connect the coding agent. Ask it its first question about the project. (15 min)",
      "Step 2. Repeat after the teacher: the agent creates a “Hello, project” page in a branch → PR → merge. (15 min)",
      "Step 3. On your own: give the agent a task by the template (5 blocks) — add an input form. (15 min)",
      "Step 4. Read the diff using the 5 points, leave 1 comment, accept. (10 min)",
      "Step 4. Break something on purpose and do a revert. (5 min)",
      "Step 5. Connect deployment and get a public link. (10 min)",
      "Step 5. Fill in PASSPORT.md. (5 min)",
    ],
    deliverable:
      "A link to the repository (≥ 3 atomic commits, 1 PR, 1 revert) + a link to the deployment + PASSPORT.md.",
  },
  homework: [
    "Step 4. Give the agent another small task by the template and go through the whole path: branch → PR → diff → merge → check at the link.",
  ],
  checklist: [
    "The main branch changes only through PRs.",
    "The history has at least 3 commits, each with a clear message.",
    "There is at least one revert.",
    "The site opens at a public link in incognito mode.",
    "The repository has no keys or real data.",
    "PASSPORT.md is filled in for every section.",
  ],
  mistakes: [
    "Letting the agent change the main branch directly. Then there is nothing to fall back on.",
    "Accepting a PR without reading the diff.",
    "Putting everything into one huge commit: it can’t be checked or rolled back in parts.",
    "Believing an “all done” message without opening the result.",
    "Pasting a key into the code or into the chat with the agent.",
  ],
  quiz: [
    {
      q: "The agent proposed changes. What do you do first?",
      options: ["Merge right away", "Delete the branch", "Read the diff"],
      correct: 2,
      why: "The diff is the only way to understand what actually changed.",
    },
    {
      q: "After a merge the prototype broke. What do you do?",
      options: [
        "Revert: undo the accepted change",
        "Delete the repository and start over",
        "Ask the agent to rewrite everything",
      ],
      correct: 0,
      why: "A revert brings back the working version and keeps the history.",
    },
    {
      q: "Which branch should the agent work in?",
      options: [
        "The main one: it’s faster",
        "A separate branch",
        "No branches, in a copy on the desktop",
      ],
      correct: 1,
      why: "A branch doesn’t break the main version, and its changes can be checked before they are accepted.",
    },
    {
      q: "You asked for the form to be changed, but the diff shows 12 more files. What do you do?",
      options: [
        "Accept: the agent knows better",
        "Ask why this is needed and ask for the extras to be removed",
        "Delete those files by hand in the main branch",
      ],
      correct: 1,
      why: "Extra changes are a common failure. Each one must be explained by the task.",
    },
    {
      q: "Where do you put the key for a published site?",
      options: [
        "In the service’s settings as an environment variable",
        "In the README file",
        "In the page’s code",
      ],
      correct: 0,
      why: "That way the key gets neither into the repository nor to the site’s visitors.",
    },
    {
      q: "How does PASSPORT.md differ from the Problem Passport?",
      options: [
        "It’s the same document",
        "PASSPORT.md is only for the agent",
        "PASSPORT.md describes how the project is made, while the Problem Passport shows why it is needed",
      ],
      correct: 2,
      why: "The Problem Passport is the result of M1, while PASSPORT.md lives in the repository and is updated along with the project.",
    },
  ],
};
