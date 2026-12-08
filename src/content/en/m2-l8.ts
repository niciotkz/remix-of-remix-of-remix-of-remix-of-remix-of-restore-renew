import type { Lesson } from "../types";

export const lesson8: Lesson = {
  id: "m2-l8",
  num: 11,
  title: "Stage 8. Publishing and documentation",
  hours: 2,
  goal: "Publish the prototype safely and put the documentation in order.",
  outcome:
    "A public link, a completed checklist, a README and a licence table: the final prototype (25 points).",
  theory: [
    {
      h: "Why this lesson: why “it works on my machine” isn’t yet a release",
      figure: {
        kind: "stats",
        title: "The prototype worked; nobody checked the storage",
        caption:
          "Sources: reports of the Tea app breach (July 2025); the notification deadline is set by Kazakhstan’s personal data law.",
        items: [
          {
            value: "72,000",
            label: "images leaked from the app’s unprotected cloud storage",
            source: "Tea, 2025",
          },
          {
            value: "13,000",
            label: "of them were selfies and photos of ID documents for identity checks",
            source: "Tea, 2025",
          },
          {
            value: "1 day",
            label: "a working day to notify the authorised body of a personal data leak",
            source: "Kazakhstan’s personal data law",
          },
        ],
      },
      p: [
        "The prototype was checked in lesson 10. Now it will be used by people you don’t know, on devices you’ve never seen. Everything that could be done “later” becomes mandatory: keys, data, limits, licences, documentation.",
        "The result of the lesson is the final prototype: 25 points, the largest part of the course grade. The reviewer must be able to open everything from the links without your help.",
      ],
      table: {
        head: ["Trap", "What happens", "What protects you"],
        rows: [
          [
            "Data “somewhere in the cloud”",
            "A breach of the personal data law",
            "A diagram: data in Kazakhstan",
          ],
          [
            "The key is visible in the browser",
            "Strangers use the key at your expense",
            "The request to the model from the server",
          ],
          [
            "The agent wrote it, so it’s safe",
            "Other people’s data opens by link",
            "A check against the OWASP Top 10",
          ],
          [
            "Publishing straight to production",
            "Users see a broken version",
            "Staging and rollback",
          ],
          [
            "Documentation later",
            "The reviewer can neither launch nor assess it",
            "README, licences, the final package",
          ],
        ],
      },
      rule: "What you publish is not code but responsibility: for data, money and the people who use it.",
      example:
        "In July 2025 the Tea app, where women shared reviews of men, left its cloud storage unprotected. About 72,000 images leaked, including about 13,000 selfies and photos of documents that users had sent for identity checks. The prototype worked, but nobody had checked the storage.",
    },
    {
      h: "What environments, deployment, data localisation and the final package are",
      figure: {
        kind: "formula",
        title: "A version’s path to the user",
        parts: [
          { label: "CI checks", value: "Build, tests, secrets" },
          { label: "Staging", value: "A test link" },
          { label: "Production", value: "Users see it" },
          { label: "Monitoring", value: "Errors and spending" },
          { label: "Rollback", value: "In minutes" },
        ],
      },
      p: [
        "The lesson’s new words answer one question: what must be done so that a stranger can use your prototype safely.",
      ],
      table: {
        head: ["Concept", "In plain words", "Why you need it"],
        rows: [
          ["Production", "The version people use", "Everyone sees the errors here"],
          [
            "Staging",
            "A test copy for checking a new version",
            "Catches breakages before users do",
          ],
          ["CI/CD", "Automatic checks and releases", "No person forgets a step"],
          [
            "Health check",
            "An address that answers “I’m working”",
            "Monitoring finds out about a failure",
          ],
          [
            "Data localisation",
            "Personal data of Kazakhstan’s citizens is stored in Kazakhstan",
            "A legal requirement",
          ],
          [
            "OWASP Top 10",
            "A list of the most common web app vulnerabilities",
            "A checklist for reviewing the agent’s code",
          ],
          [
            "Licence table",
            "Everything third-party and the terms for using it",
            "The right to publish the prototype",
          ],
          [
            "Video demo",
            "A 2-minute recording of the scenario",
            "A backup demo if the site goes down",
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
          { title: "Where and how to publish", result: "A hosting passport", tag: "10 min" },
          { title: "Keys and vulnerabilities", result: "A security audit", tag: "15 min" },
          { title: "Deployment and limits", result: "A spending limit", tag: "5 min" },
          { title: "Checklist", result: "An AI warning", tag: "10 min" },
          { title: "Documents and demo", result: "README, licences, video", tag: "30 min" },
        ],
      },
      p: [
        "In this lesson you prepare the prototype to meet people and assemble the final package. The whole path has 5 steps.",
      ],
      table: {
        head: ["Step", "What you do", "Time", "What you get"],
        rows: [
          [
            "1",
            "Decide where each part runs and where the data lives",
            "10 minutes",
            "A hosting and security passport",
          ],
          [
            "2",
            "Check the keys, the Git history and vulnerabilities",
            "15 minutes",
            "The audit result",
          ],
          [
            "3",
            "Set up environments, limits and a plan for failures",
            "5 minutes",
            "A spending limit",
          ],
          [
            "4",
            "Go through the pre-release checklist",
            "10 minutes",
            "An AI warning in the interface",
          ],
          [
            "5",
            "Write the README and the licence table and record a demo",
            "30 minutes",
            "The final package",
          ],
        ],
      },
      rule: "At home someone outside the course will go through the scenario at the link without your help, and you will fix whatever they got stuck on.",
    },
    {
      h: "Step 1. Choose how to publish",
      figure: {
        kind: "matrix",
        title: "Ways of publishing: what they allow",
        head: ["Way", "A link for people", "Personal data of Kazakhstan’s citizens"],
        rows: [
          { name: "A web service in the cloud", cells: ["+", "−"] },
          { name: "A repository with instructions", cells: ["−", "−"] },
          { name: "A container", cells: ["±", "±"] },
          { name: "A university server", cells: ["+", "+"] },
          { name: "A cloud in Kazakhstan", cells: ["+", "+"] },
          { name: "A video demo", cells: ["−", "−"] },
        ],
        legend: "+ yes, ± depends on where it runs, − no.",
      },
      p: [
        "Why: the way you choose determines the cost, how fast updates go out and whether personal data can be stored.",
      ],
      table: {
        head: ["Way", "When it fits", "What to remember"],
        rows: [
          ["A web service in the cloud", "People need a link", "Keys only on the server"],
          [
            "A repository with instructions",
            "The reviewer will launch it themselves",
            "Test the instructions on a clean computer",
          ],
          [
            "A container",
            "The environment must be reproduced exactly",
            "Give the setup to the agent and check that it launches",
          ],
          [
            "A university server",
            "Data can’t leave the institution",
            "Agree with the IT department in advance",
          ],
          [
            "A cloud in Kazakhstan",
            "The service stores personal data or runs on a .kz domain",
            "A data centre in Kazakhstan, a contract and backups",
          ],
          ["A video demo", "The minimum and a fallback", "Record it in any case"],
        ],
      },
    },
    {
      h: "Step 1. Decide where to store the data",
      figure: {
        kind: "outcomes",
        title: "Where the prototype’s data can live",
        items: [
          {
            title: "A data centre in Kazakhstan",
            text: "Suitable for Kazakhstan citizens’ personal data",
            tone: "go",
          },
          {
            title: "A foreign platform",
            text: "Only synthetic or de-identified data",
            tone: "change",
          },
          {
            title: "Personal data in a request to a foreign model",
            text: "That is a transfer abroad: de-identify",
            tone: "stop",
          },
        ],
      },
      p: [
        "Why: where personal data is stored is a legal requirement, not a matter of taste. Moving the database after launch is harder than choosing correctly from the start.",
        "Under paragraph 2 of Article 12 of Kazakhstan’s Law “On Personal Data and Their Protection”, personal data is stored in a database located in Kazakhstan. If a service collects full names, IINs, phone numbers or grades of Kazakhstan’s citizens, its database must run in a Kazakh data centre.",
        "Text with personal data in a request to a foreign model is a transfer of that data abroad. De-identify the data before the request, as in the case. Under the domain zone rules, a site on a .kz or .қаз domain must also run on a server in Kazakhstan.",
      ],
      table: {
        head: ["Where to host", "Suitable for"],
        rows: [
          [
            "A cloud in Kazakhstan (for example, QazCloud, PS Cloud)",
            "A service with personal data, a .kz domain",
          ],
          ["A university server", "Training data and internal services"],
          [
            "A foreign publishing platform",
            "A demo without personal data: synthetic and open materials",
          ],
        ],
      },
      rule: "When choosing a provider, check: a data centre in Kazakhstan, a contract and SLA, encryption, backups, and where the backups themselves are stored.",
    },
    {
      h: "Step 1. Choose a path: a demo in the cloud or real data in Kazakhstan",
      figure: {
        kind: "matrix",
        title: "Three paths to publishing a student prototype",
        head: [
          "Path",
          "Free for a demo",
          "A handy table dashboard",
          "Personal data of Kazakhstan’s citizens",
        ],
        rows: [
          { name: "A. Cloudflare Workers + D1", cells: ["+", "±", "−"] },
          { name: "B. Supabase + interface hosting", cells: ["+", "+", "−"] },
          { name: "C. A server in Kazakhstan (Docker)", cells: ["−", "±", "+"] },
        ],
        legend:
          "+ yes, ± partly, − no. Paths A and B are for a demo on synthetic data; path C is for real users.",
      },
      p: [
        "Why: a student needs to show the prototype to the committee and the first users quickly, and when real people arrive with their data, to comply with the law. These are two different stages, and each has its own path.",
        "A demo (synthetic or de-identified data): path A or B. Both are free to start, and both can be set up in an evening with the coding agent. Real users with full names, grades, phone numbers: path C, a server in a Kazakh data centre.",
      ],
      table: {
        head: ["Path", "What it is", "When to choose it", "What to remember"],
        rows: [
          [
            "A. Cloudflare Workers + D1",
            "The site and server run as a Worker, the database is D1 (SQLite in the cloud). Commands through Wrangler",
            "A JS or TS project that needs one platform for everything",
            "Keys only as Wrangler secrets. The database is abroad",
          ],
          [
            "B. Supabase",
            "A PostgreSQL database with ready-made sign-in (including Google) and a table dashboard. The interface on Vercel, Netlify or Cloudflare Pages; Lovable connects Supabase itself",
            "You need tables in the browser, ready authentication, file storage",
            "Turn on RLS for every table. A free project goes to sleep after a week of inactivity",
          ],
          [
            "C. A server in Kazakhstan",
            "A rented Ubuntu server (PS Cloud, QazCloud and others) or a university server; the app and PostgreSQL in Docker, HTTPS through Caddy",
            "There is personal data of Kazakhstan’s citizens or a .kz domain",
            "Paid; updates and backups are on you",
          ],
        ],
      },
      rule: "Start with A or B on synthetic data. Move to C before the first real person gets into the system.",
      example:
        "The Proto AI platform itself is published for the pilot by path A: Cloudflare Workers and a D1 database, with Google sign-in. For university students with real data, its code runs unchanged by path C — on a server in Kazakhstan with a single-file database.",
    },
    {
      h: "Step 1. Draw the diagram: interface abroad, data in Kazakhstan",
      figure: {
        kind: "chain",
        title: "Where the data travels in the running case",
        start: "The teacher’s browser",
        end: "Answer",
        items: [
          "Interface — a foreign platform, no personal data",
          "Server and PostgreSQL — Kazakhstan, personal data only here",
          "AI model — only de-identified text",
        ],
      },
      p: [
        "Why: the diagram shows the boundaries the data crosses. At the defence you’ll be asked, using it, where the personal data lives.",
        "A common option for a student project: the interface stays on a foreign platform, while the server and the database with personal data run on a server in Kazakhstan, for example in Docker. Draw such a diagram in the README: where each kind of data lives and which boundaries it crosses.",
      ],
      table: {
        head: ["Part", "Where it runs", "What data"],
        rows: [
          [
            "Interface (frontend)",
            "Vercel or another publishing platform",
            "No personal data: only the page code. The API address comes from an environment variable",
          ],
          [
            "Server (API) and PostgreSQL",
            "A server in Kazakhstan, Docker and docker-compose",
            "Accounts, students’ names, grades. Secrets in .env on the server",
          ],
          [
            "The link between them",
            "HTTPS, CORS only for the interface’s domain",
            "The user’s requests to your API",
          ],
          ["AI model", "A foreign provider", "Only the task text, without names or IDs"],
        ],
      },
      rule: "The request to the model leaves from the server, so you can’t see it in the browser’s Network tab. Check two places: in Network, that the browser talks only to your API; in the server’s log of model requests, that the text has no names or IDs.",
    },
    {
      h: "Step 2. Keep the key only on the server",
      figure: {
        kind: "contrast",
        title: "Where the model key lives",
        bad: "Key in the browser",
        good: "Key on the server",
        rows: [
          ["Any visitor can see the page code", "The browser talks only to your API"],
          [
            "The key is visible in the Network tab",
            "The request to the model leaves from the server",
          ],
          ["Spending isn’t controlled", "The server checks permissions and limits"],
        ],
      },
      p: [
        "Why: a key in the browser takes a minute for anyone who presses F12 to get. After that it’s used at your expense.",
        "Anything that runs in the browser can be seen by any visitor. So the request to the model with the key must go through the server side, not from the page code. Ask the agent to show where the key is used and check it yourself.",
      ],
    },
    {
      h: "Step 2. Check for common vulnerabilities",
      figure: {
        kind: "cards",
        title: "What to check in the agent’s code first",
        items: [
          {
            title: "Broken access control",
            text: "Other people’s data by link",
            note: "The server checks permissions",
          },
          {
            title: "Injections",
            text: "SQL and prompt injections",
            note: "Parameters and separating data",
          },
          {
            title: "Secrets in the code",
            text: "Keys in the Git history",
            note: "Search the history, revoke the key",
          },
          {
            title: "Vulnerable dependencies",
            text: "Holes in third-party libraries",
            note: "A dependency audit",
          },
        ],
      },
      p: [
        "Why: the agent writes working code, but not always secure code. A vulnerability in a published prototype is found faster than you think.",
        "The agent writes working code, but not always secure code. Check the prototype against the most common web app vulnerabilities from the OWASP Top 10 list and ask the agent to show where each protection is implemented.",
      ],
      table: {
        head: ["Vulnerability", "How to protect yourself"],
        rows: [
          [
            "Broken access control: other people’s data by link",
            "Check permissions on the server in every request",
          ],
          [
            "Injections: SQL and prompt injections",
            "Parameterised queries; the user’s text is data, not commands for the model",
          ],
          ["Weak sign-in", "A ready-made library, password hashing, limited attempts"],
          ["Secrets in the code", "Environment variables and a secrets manager"],
          [
            "Vulnerable dependencies",
            "Update and check packages regularly (npm audit, Dependabot)",
          ],
          ["No event log", "A log without personal data and error alerts"],
        ],
      },
      rule: "If personal data leaks, the database owner must notify the authorised body within one working day of discovering it.",
    },
    {
      h: "Step 3. Separate the environments",
      figure: {
        kind: "stages",
        title: "Three environments",
        here: "Users see this",
        current: 2,
        items: [
          { title: "Local", text: "Your computer" },
          { title: "Staging", text: "A test link for checking" },
          { title: "Production", text: "The working version" },
        ],
      },
      p: [
        "Why: an error caught on staging bothers no one. The same error in production bothers all users at once.",
        "Local → test (staging) → production. A new version is checked first in the test environment: publishing services usually create a separate link for a branch. Users see only production.",
      ],
    },
    {
      h: "Step 3. Set up deployment, monitoring and rollback",
      figure: {
        kind: "cards",
        title: "Four safety nets after publishing",
        items: [
          {
            title: "Separate keys",
            text: "Staging and production each have their own",
            note: "No shared keys",
          },
          {
            title: "Health check",
            text: "An “I’m working” address",
            note: "Monitoring finds out about a failure",
          },
          {
            title: "Monitoring",
            text: "Errors, time, spending",
            note: "A spending limit with the provider",
          },
          { title: "Rollback", text: "The previous version", note: "With one button" },
        ],
      },
      p: [
        "Why: after publishing you aren’t sitting next to every user. Monitoring and rollback do that for you.",
        "Every change goes through automatic checks (CI): the build, tests, a search for secrets. Then it goes to staging and only after that to production (CD). Database migrations are applied before the code is released, and how to roll them back is thought out in advance.",
      ],
      list: [
        "Staging and production have different environment variables; the environments share no keys.",
        "A health check is an address that answers “I’m working”: through it monitoring finds out about a failure.",
        "Monitoring: errors, response time, spending on the model.",
        "Rollback in minutes: the previous version comes back with one command or button.",
      ],
    },
    {
      h: "Step 3. Path A: a demo on Cloudflare with Codex",
      figure: {
        kind: "route",
        title: "From the repository to a workers.dev link",
        items: [
          { title: "Account and sign-in", result: "wrangler login", tag: "You" },
          { title: "D1 database", result: "The database ID in the config", tag: "You + Codex" },
          { title: "Config and migrations", result: "wrangler.jsonc, tables", tag: "Codex" },
          { title: "Secrets", result: "Keys at Cloudflare", tag: "You" },
          { title: "Deploy and check", result: "The link opens", tag: "You + Codex" },
        ],
      },
      p: [
        "Why: the shortest path from prototype to link if the project is in JavaScript or TypeScript. The site, server and database live in one account, and the free tier is enough for a demo and a pilot.",
      ],
      list: [
        "1. Sign up at cloudflare.com. In the project’s terminal: npx wrangler login — sign in in the browser and press Allow. You do this, not the agent.",
        "2. Create the database: npx wrangler d1 create project-name-db. Copy the database_id from the response.",
        "3. Give Codex the “Demo on Cloudflare” prompt from the lesson’s templates. It will add wrangler.jsonc with the database binding, move the schema into the migrations folder and set up the build for Workers.",
        "4. Apply the migrations: npx wrangler d1 migrations apply project-name-db --remote.",
        "5. Set the secrets yourself: npx wrangler secret put OPENAI_API_KEY (or your model’s key). The value is typed in the terminal and never gets into the chat with the agent.",
        "6. Publish: npx wrangler deploy. Wrangler will print an address like https://name.your-subdomain.workers.dev. On the first deploy Cloudflare will ask you to choose a subdomain.",
        "7. Open the link in incognito mode, go through the main scenario and check the Network tab: the key must not be there.",
      ],
      rule: "The agent prepares the configs and commands, while signing in to the account, the keys and confirming the deploy are yours. Never paste a key into the chat with the agent: set it with the secret put command.",
      example:
        "If the browser says the certificate is “not yet valid”, check the computer’s clock: a new certificate is issued within minutes, and if the clock is behind, the browser treats it as coming from the future.",
    },
    {
      h: "Step 3. Path B: a demo on Supabase with Codex",
      figure: {
        kind: "route",
        title: "Database and sign-in on Supabase, interface on hosting",
        items: [
          { title: "Supabase project", result: "URL and keys", tag: "You" },
          { title: "Tables and RLS", result: "SQL migrations", tag: "Codex" },
          { title: "Sign-in", result: "Email or Google", tag: "You + Codex" },
          { title: "Interface", result: "Vercel or Pages", tag: "Codex" },
          { title: "Check", result: "Other people’s data is closed", tag: "You" },
        ],
      },
      p: [
        "Why: when you need a database with a handy “like Excel” dashboard, ready Google sign-in and file storage. Lovable connects Supabase itself, and in your own project Codex does it from a prompt.",
      ],
      list: [
        "1. Create a project at supabase.com. The region is the one closest to the users, for example Frankfurt. Save the database password in a password manager.",
        "2. In Project Settings → API take the Project URL and the public key (anon or publishable). The secret key (service_role or secret) is only for the server, never in the page code.",
        "3. Give Codex the “Demo on Supabase” prompt. It will describe the tables with SQL migrations, turn on Row Level Security for every table and write rules: a user sees only their own rows.",
        "4. Apply the schema: npx supabase login, npx supabase link --project-ref PROJECT-ID, npx supabase db push. Or paste the SQL into the dashboard’s SQL Editor.",
        "5. Sign-in: Authentication → Providers → Google. Enter the Google client ID and secret in the Supabase dashboard yourself.",
        "6. Publish the interface on Vercel, Netlify or Cloudflare Pages: connect the repository and set the URL and the public key as the hosting’s environment variables.",
        "7. Check the permissions: sign in with two different accounts. The second must not see the first one’s data either on the page or through a direct request.",
      ],
      rule: "Supabase’s public key is visible to everyone, so the data is protected not by the key but by RLS rules. A table without RLS is open to anyone who opens the site.",
      example:
        "A free Supabase project goes to sleep after a week of inactivity. Before the defence, open the dashboard and wake the project up in advance.",
    },
    {
      h: "Step 3. Path C: a server in Kazakhstan for real data",
      figure: {
        kind: "chain",
        title: "A server in Kazakhstan from rental to HTTPS",
        start: "Renting an Ubuntu server in Kazakhstan",
        end: "https://your-domain.kz",
        items: [
          "SSH-key sign-in, firewall: 22, 80, 443",
          "Docker: the app + PostgreSQL",
          "Caddy issues HTTPS by itself",
          "Backups off the server",
        ],
      },
      p: [
        "Why: by law, personal data of Kazakhstan’s citizens is stored in a database on the territory of Kazakhstan. Once real students, teachers or clients appear in the prototype, the demo path is over.",
        "A university server or rental from a Kazakh provider with a data centre in the country will do. For a student project, 2 cores, 4 GB of memory and a 40 GB disk are usually enough.",
      ],
      list: [
        "1. Rent an Ubuntu 24.04 server in Kazakhstan. Sign-in by SSH key; turn off password sign-in.",
        "2. Buy a .kz domain or take a university subdomain. Point the domain’s A record at the server’s IP.",
        "3. Give Codex the “Server in Kazakhstan” prompt. It will write a Dockerfile, docker-compose.yml (the app, PostgreSQL, Caddy), a Caddyfile and a README with the commands.",
        "4. On the server, do it yourself: install Docker, copy the project (git clone), create the .env file with passwords and keys, run docker compose up -d.",
        "5. Caddy will get the HTTPS certificate for the domain by itself. Check the link in incognito mode.",
        "6. Backups: a daily scheduled pg_dump to storage outside this server, also in Kazakhstan. Test a restore once a month.",
        "7. Updating: git pull and docker compose up -d --build. Before updating — a fresh backup.",
      ],
      rule: "Don’t give the agent the root password or access to the production database. The agent writes files and commands in the repository, and you run them on the server after reading what they do.",
      example:
        "The Proto AI platform for a university runs by this path without changing the code: the same Node.js build and a single-file SQLite database on a server in Kazakhstan.",
    },
    {
      h: "Step 3. Know what to do if something goes wrong",
      figure: {
        kind: "chain",
        title: "If a key leaked",
        start: "The key leaked",
        end: "Record it in the log",
        items: [
          "Revoke the key with the provider",
          "Issue a new one and update the variables",
          "Check spending and the request log",
        ],
      },
      p: [
        "Why: at the moment of a failure there is no time to think. A plan written down in advance turns panic into a list of actions.",
      ],
      table: {
        head: ["What happened", "What to do"],
        rows: [
          ["A key leaked", "Revoke the key, check spending, issue a new one, record the incident"],
          ["The new version broke", "Revert, check the link, then look for the cause"],
          [
            "Spending shot up",
            "Turn off requests to the model, find the cause in the log, lower the limit",
          ],
          [
            "Real data got into the system",
            "Stop the service, delete the data, tell the teacher, record the incident",
          ],
          [
            "Personal data leaked",
            "Close access, notify the authorised body within one working day, warn the people affected, record the incident",
          ],
        ],
      },
    },
    {
      h: "Step 4. Go through the pre-release checklist",
      figure: {
        kind: "venn",
        title: "You can publish when three conditions hold",
        center: "Ready to publish",
        items: [
          { title: "Secrets", text: "Keys and personal data removed from the whole history" },
          { title: "Limits", text: "Spending on the API is capped" },
          { title: "Honesty", text: "The user knows the AI is answering" },
        ],
      },
      p: [
        "Why: the checklist catches what is easy to forget in the rush before a deadline. Each item in it is someone’s real accident.",
      ],
      table: {
        head: ["Item", "Why"],
        rows: [
          [
            "Keys and personal data removed from the whole Git history",
            "Deleting a file doesn’t erase it from the history",
          ],
          ["Spending limits on the API are set", "An error or an attack won’t burn the budget"],
          ["A licence is stated", "Without one, others have no right to use your code"],
          [
            "The user is warned that the answers are generated by AI",
            "A requirement of Art. 21 of the AI law and a defence against overreliance",
          ],
          ["Domain and HTTPS", "Data is transmitted encrypted"],
          ["Error monitoring and backups", "You find out about a failure before the user does"],
        ],
      },
      rule: "If a key got into the history, it is revoked and a new one is issued. Deleting it from the file doesn’t help.",
      example:
        "In the case, above the review table there is a note: “The review was prepared by AI using the error map. Check the causes before sending a task to the student.” The spending limit with the provider is $100 a month.",
    },
    {
      h: "Step 5. Write the README and the licence table",
      figure: {
        kind: "formula",
        title: "Sections of the final prototype’s README",
        parts: [
          { label: "Purpose", value: "What and for whom" },
          { label: "Installation and launch", value: "Step by step" },
          { label: "Examples", value: "What to enter" },
          { label: "Limitations", value: "What it can’t do" },
          { label: "Authors and AI", value: "Who and how" },
        ],
      },
      p: [
        "Why: without licences you don’t know whether you have the right to publish the prototype. Without a README no one but you can launch it.",
        "README: purpose, installation, launch, examples, limitations, authors, use of AI. The licence table lists everything third-party: libraries, models, data and the terms for using them.",
      ],
      table: {
        head: ["Component", "Licence or terms", "What it requires"],
        rows: [
          ["React (library)", "MIT", "Keep the copyright notice"],
          ["Model via API", "The provider’s terms", "Check whether data is used for training"],
          ["Set of solutions", "Our own, synthetic", "State that the data is fictional"],
        ],
      },
    },
    {
      h: "Step 5. Assemble the final package",
      figure: {
        kind: "route",
        title: "The final package: 25 points",
        items: [
          { title: "Prototype and repository", result: "Open from a link", tag: "Lesson 11" },
          {
            title: "README, PASSPORT.md, AGENTS.md",
            result: "How the project is made",
            tag: "Lessons 7–9",
          },
          { title: "Delegation log", result: "Your contribution", tag: "Lesson 8" },
          { title: "Verification report", result: "Proof of quality", tag: "Lesson 10" },
          {
            title: "Licences and video demo",
            result: "The right and a backup demo",
            tag: "Lesson 11",
          },
        ],
      },
      p: [
        "Why: the final package brings together everything you did in M2. The reviewer assesses what they could open themselves.",
        "The result of this stage is a published prototype and a package of materials for it. The reviewer must be able to open everything from the links without your help.",
      ],
      table: {
        head: ["What it includes", "Where from"],
        rows: [
          ["The prototype at a link and the repository", "Lessons 7 and 9"],
          ["README, PASSPORT.md, AGENTS.md", "Lessons 7–9"],
          ["Delegation log", "Lesson 8"],
          ["Verification report", "Lesson 10"],
          ["Licence table and video demo", "This lesson"],
        ],
      },
    },
  ],
  terms: [
    ["Staging", "A test environment before production"],
    ["Production", "The version users see"],
    ["HTTPS", "A secure connection between the browser and the site"],
    ["Licence table", "Components and the terms for using them"],
    ["Spending limit", "An upper bound on API spending in the provider’s dashboard"],
    ["Monitoring", "Tracking errors and updates, backups"],
    [
      "Data localisation",
      "Storing Kazakhstan citizens’ personal data in a database located in Kazakhstan",
    ],
    [
      "Cross-border transfer",
      "Transferring personal data outside the country, including in a request to a foreign model",
    ],
    ["OWASP Top 10", "A list of the most common web app vulnerabilities"],
    ["CI/CD", "Automatic checks and release of every change"],
    ["Wrangler", "Cloudflare’s command line: sign-in, D1 database, secrets and deployment"],
    ["Cloudflare D1", "A SQLite database in Cloudflare’s cloud, bound to a Worker"],
    ["Supabase", "Cloud PostgreSQL with sign-in, file storage and a table dashboard"],
    ["RLS", "Row Level Security: rules in the database for which rows each user sees"],
    ["Caddy", "A web server that obtains and renews the HTTPS certificate by itself"],
    ["Health check", "An address at which a service reports that it’s working"],
    ["Rollback", "A quick return to the previous working version"],
  ],
  templates: [
    {
      name: "AI warning",
      body: "The answers are produced by artificial intelligence and may contain errors. Check the result before using it. Don’t enter personal or confidential data.",
    },
    {
      name: "Licence table",
      body: "Component | Version | Licence or terms | What it requires | Link",
    },
    {
      name: "Prompt: pre-release check",
      body: "Check the project before publishing: keys, passwords and personal data in the whole Git history; where the API key is used and whether it’s visible in the browser; limits on input size; whether there is a licence and an AI warning. Show where you found what. Don’t change anything without my confirmation.",
    },
    {
      name: "Hosting and security passport",
      body: "Where the data is stored: [country, provider, data centre]\nIs there personal data: [what]\nDe-identification before the request to the model: [how]\nBackups: [where, how often, date of the last restore test]\nSecrets: [only in environment variables — yes/no]\nDatabase access: [a separate user with minimal rights — yes/no]\nHTTPS: [yes/no]\nMonitoring and alerts: [what is tracked]\nIn case of a leak: [who notifies the authorised body within one working day]",
    },
    {
      name: "Prompt: security audit",
      body: "Check the project against the OWASP Top 10: where access rights are checked, whether there are SQL injections or queries built from strings, how passwords are stored, where the secrets are, which dependencies are vulnerable. Separately, show where personal data goes and whether it is sent to external services. Give the files and lines; don’t change anything without my confirmation.",
    },
    {
      name: "Codex prompt: demo on Cloudflare",
      body: 'Prepare the project for publishing on Cloudflare Workers with a D1 database. The demo data is synthetic only.\n- Add wrangler.jsonc: the project name, compatibility_flags nodejs_compat, a D1 database binding with binding "DB", database_name [database name], database_id [ID from wrangler d1 create].\n- Move the database schema into the migrations folder as numbered SQL files for wrangler d1 migrations.\n- Set up the build so the server reads the database from env.DB and the keys from env, with no values in the code.\n- Use the AI model key only on the server; it must not be in the page code.\n- Add a “Deploy” section to the README: the commands wrangler login, d1 create, d1 migrations apply --remote, secret put, deploy — in order.\nDon’t run commands that sign in to my account or publish the project: show them to me and I’ll run them myself.',
    },
    {
      name: "Codex prompt: demo on Supabase",
      body: "Connect the project to Supabase. The demo data is synthetic only.\n- Describe the tables with SQL migrations in supabase/migrations.\n- Turn on Row Level Security for every table and write rules: a user reads and changes only their own rows, a teacher — the rows of their groups.\n- In the page code use only the Project URL and the public key from environment variables. The secret key — only in server functions.\n- Sign-in: email and Google through Supabase Auth.\n- Add to the README: how to apply the migrations (supabase link, db push), which variables to set on the interface’s hosting, how to check RLS with two accounts.\nDon’t publish anything or enter keys yourself: show the commands and the places where I’ll put them.",
    },
    {
      name: "Codex prompt: server in Kazakhstan",
      body: "Prepare the project to run on an Ubuntu 24.04 server in Kazakhstan. It will hold personal data of Kazakhstan’s citizens.\n- A Dockerfile for the app and docker-compose.yml: the app, PostgreSQL with a data volume, Caddy for HTTPS.\n- A Caddyfile for the domain [your-domain.kz] with an automatic certificate.\n- All passwords and keys in .env; add .env.example without values and .env to .gitignore.\n- Don’t expose PostgreSQL: only the internal compose network.\n- A backup script: a daily pg_dump with the date in the name, deleting copies older than 30 days.\n- README: installing Docker, the first launch, updating (git pull, docker compose up -d --build), restoring from a backup.\nDon’t connect to the server or ask for passwords: only files in the repository and commands that I’ll run myself.",
    },
    {
      name: "Prompt: the data stays in Kazakhstan",
      body: "Split the project into two parts so that personal data is stored only in Kazakhstan. Don’t change the app’s logic.\n- The interface stays on Vercel and stores no personal data.\n- Deploy the server (API) and PostgreSQL on an Ubuntu server in Kazakhstan with Docker and docker-compose.\n- The interface calls the API over HTTPS; take the API address from the API_URL environment variable.\n- In CORS, allow requests only from the interface’s domain.\n- Keep all secrets (the database password, the model’s API key) in .env on the server; add .env to .gitignore.\n- Send only the task text to the external model, without students’ names or IDs, and log every such request without personal data.\nWrite a README: how to set up the server, connect HTTPS and link it to the interface. Draw a diagram: where each kind of data is stored and where it is sent.",
    },
  ],
  practice: {
    title: "Release",
    minutes: 70,
    steps: [
      "Step 1. Fill in the hosting and security passport: where the data is stored, HTTPS, secrets, backups. (10 min)",
      "Step 2. Check the Git history for secrets (search for “key”, “token”, “password”) and run the security audit prompt. Review the result yourself. (15 min)",
      "Step 3. Set a spending limit in the model provider’s dashboard. (5 min)",
      "Step 4. Go through the pre-release checklist and add an AI warning to the interface. (10 min)",
      "Step 5. Update the README and draw up the licence table. (20 min)",
      "Step 5. Record a 2-minute video demo: this is your backup demo. (10 min)",
    ],
    deliverable: "A link to the prototype + README + licence table + video demo.",
  },
  homework: [
    "Step 5. Ask someone outside the course to open the link and go through the scenario without your help. Fix whatever they got stuck on.",
    "Step 1. If the prototype will work with personal data of Kazakhstan’s citizens, choose a Kazakh provider and move the database there before launching for people.",
    "Step 3. Publish the demo by path A (Cloudflare) or B (Supabase): give Codex the prompt from the lesson’s templates, and do the sign-in commands, keys and deploy yourself. Hand in the link and record in the hosting passport where the data is stored.",
  ],
  checklist: [
    "The prototype opens at a public link in incognito mode.",
    "The key is not in the repository, the Git history or the page code.",
    "A spending limit is set, and you have confirmation.",
    "The AI warning is visible before work starts.",
    "The README has limitations and a section on the use of AI.",
    "The licence table lists libraries, models and data.",
    "The video demo is recorded and opens.",
    "The final package is assembled, and all the links open without your help.",
    "It is known where the data is stored: personal data of Kazakhstan’s citizens is in a database located in Kazakhstan.",
    "An OWASP Top 10 audit has been done, and no critical problems remain.",
    "Using the diagram in the README you can answer: where the students’ names are, what goes to the interface platform and what goes to the model.",
    "The publishing path was chosen deliberately: A or B for a demo on synthetic data, C once real users appear.",
  ],
  mistakes: [
    "Deleting the key from the file and considering the problem solved. It stayed in the history.",
    "Calling the model straight from the page code: any visitor will see the key.",
    "Publishing without a spending limit.",
    "Not checking a new version before release.",
    "Having only a live demo before the defence, without a recording.",
    "Storing personal data of Kazakhstan’s citizens in a foreign cloud.",
    "Sending personal data to a foreign model without de-identifying it.",
  ],
  quiz: [
    {
      q: "A key was in a commit a month ago and has now been deleted. Is that safe?",
      options: [
        "Yes",
        "Yes, if the repository is private",
        "No: it’s in the history; the key must be revoked and a new one issued",
      ],
      correct: 2,
      why: "Git history keeps everything, so a compromised key is revoked.",
    },
    {
      q: "Where should the request to the model with the key run?",
      options: ["In the page code in the browser", "On the server side", "In the README file"],
      correct: 1,
      why: "Code in the browser is visible to the visitor, while on the server the key is hidden.",
    },
    {
      q: "Why do you need a spending limit?",
      options: [
        "So that an error or attack doesn’t burn the budget",
        "So the model works faster",
        "So the answers are more accurate",
      ],
      correct: 0,
      why: "A loop that doesn’t stop or a large stream of requests spends money fast.",
    },
    {
      q: "Where do you check a new version first?",
      options: [
        "Straight in production",
        "In the test environment (staging)",
        "Reading the diff is enough",
      ],
      correct: 1,
      why: "That way you see the error, not the users.",
    },
    {
      q: "What should the prototype’s user be shown before they start?",
      options: [
        "A warning that the answers are generated by AI and must be checked",
        "The provider’s name and the price of a request",
        "Nothing: it’s an internal detail",
      ],
      correct: 0,
      why: "Article 21 of the AI law requires it, and it reduces the risk of overreliance.",
    },
    {
      q: "What should the licence table contain?",
      options: [
        "Only your code",
        "Only paid services",
        "Libraries, models and data with their terms of use",
      ],
      correct: 2,
      why: "Everything third-party the project uses matters, including the free things.",
    },
    {
      q: "A service collects students’ full names and IINs. Where must the database be stored under Kazakhstan’s law?",
      options: [
        "In any cloud with HTTPS",
        "On the territory of the Republic of Kazakhstan",
        "Only on the developer’s computer",
      ],
      correct: 1,
      why: "Paragraph 2 of Article 12 of Kazakhstan’s Law “On Personal Data and Their Protection” requires the database with personal data to be kept in Kazakhstan.",
    },
    {
      q: "You send text with a client’s full name to a foreign model via the API. What is this?",
      options: [
        "An ordinary request the law doesn’t cover",
        "A transfer of personal data abroad: de-identify it before the request",
        "Only a question of token cost",
      ],
      correct: 1,
      why: "The request carries data out of the country. De-identifying it before calling the model removes this risk.",
    },
    {
      q: "How do you protect against SQL injection?",
      options: ["With parameterised queries", "Hide the input field", "Limit the string length"],
      correct: 0,
      why: "Parameters are passed separately from the query text and can’t change it.",
    },
  ],
};
