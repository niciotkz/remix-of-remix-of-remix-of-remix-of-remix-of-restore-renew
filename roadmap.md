# Roadmap

State checked on 2026-12-08, right after the remix: 19 test files and 240 tests pass, the preview
serves (HTTP 200), demo sign-in works for a student and for a teacher, and a lesson opens with all its
tabs and no console errors. The copy is intact.

Re-checked in a browser the same day: the landing page and `/presentation` (all six slides) show no
broken pictures and no console errors; a one-click demo student login lands on `/dashboard`;
`/lesson/m1-l1` opens with all seven tabs and its quiz tab loads. `/presentation` slide 4 is a
three-column text matrix by design — it has no picture and needs none, so the open item below is
about the merged slide the user meant to supply an image for, not a broken page.

## Open

- [x] Add a landing Roadmap link and a VS Code-style workspace: prototype input, universal three-year/six-semester discipline layers adapted to the project and audience, teacher-agent example, task details, session-only marks and Markdown export. Browser-based template generation (no AI calls); verified custom input → six semesters → mark → export, search and navigation at 320/390/728/1440px; all 254 tests pass.

- [x] Add slide 4's three-year integration of all university disciplines into one project, with real application beyond theory; verified five languages at 390, 728 and 1440px and 27 existing tests.

- [x] Move Hugging Face and Ollama to stage II, remove presentation slide 6, and state successful stage I completion on the certificate; verified at 728 and 1440px, six-slide navigation, all logos and 27 existing tests.

- [x] Combine presentation slides 4–6 into two: stage II topics by year and the whole product journey; verified all five languages at 390, 778 and 1440px, six-slide navigation and 27 existing tests.

- [x] Combine presentation slides 3–4 into one stage I overview with all six topic groups and four outcomes.
- [ ] Replace the merged slide's image — waiting for the user to resend the missing attachment.
- [x] Slide 4 lead rewritten twice: first for the real course (30 weeks in two semesters, 10 credits),
      then to describe the three rows each year column now carries — engineering modules, one track
      (marketing, science or startup) and the university disciplines — in all five languages; verified
      at 1280x900, 1125x700 and 535x472 with no clipping. The user cancelled both clarifying questions,
      so the wording stands and the remaining «3 года» places — the slide's 1/2/3 год columns, the
      «Весь путь» step «3 года инженерии» and the cover's «Этап II · 3 года до продакшена» — stay as
      they are. Note: `stage2.years[].text` and `.focus` are no longer rendered anywhere; the columns
      draw `topics2.groups` and `year.disciplines`.
- [x] Slide 4 lead: dropped the «10 кредитов» phrase in all five languages, keeping the rest of the
      sentence; verified at 1280x900 and 535x472 that the phrase is gone, nothing clips and there are
      no page errors. Other «10 кредитов» places (landing cards, `/engineering` page) stay untouched.

- [x] Slide 2 step 01: added «Обучение прошли 11 групп факультета физики и математики» to the
      completed-training line in all five languages. The Kyrgyz card overflowed the slide footer, so
      its text and impact lines were shortened to one line each; verified at 1280x900, 1125x700 and
      714x554 that all five languages fit and no card crosses the footer.
- [x] Slide 5 production card: added a landing note under the Cloudflare / GitHub / Vercel / Sentry
      logos — «Наука · стартап · Астана Хаб» and its four translations — as a new optional `note`
      field on the path step, rendered only when present; verified five languages at 1280x900,
      1125x700 and 714x554 that the note shows in full and nothing overlaps the page footer.

- [x] Transform the landing into an editorial course website; verified both course links, five languages, themes and 320–1440px screens.

- [x] Improve `/presentation`: add the main topics of both stages, student/AI robot imagery,
      and refine the slide design; verify navigation and small-screen layouts.
- [x] Redesign slide 4 with the main stage I topics, including CustDev interviews; verified all five languages at 390, 714 and 1440px, navigation and 17 existing tests.
- [x] Replace slide 4 blocks 05–06 with backend deployment, Kazakhstan hosting, security and Pitch Day defence; verified five languages at 390, 714 and 1440px and 17 existing tests.
- [x] Add marketing, science and startup to slide 7 alongside its engineering topics; verified five languages at 390, 714 and 1440px, navigation and 17 existing tests.
- [x] Update slide 6's three-year path to include marketing, science and startup; verified five languages at 390, 714 and 1440px, navigation and 17 existing tests.

- [ ] Direction for this remix — asked the user: own course / run for real students / explore the
      demo first / trim it down. Everything below waits on this except the publish fixes.

## Must fix before publishing

- [x] `wrangler.jsonc` no longer names the **original** project's D1 database (`proto-ai-lms`) or R2
      bucket (`proto-ai-files`): the remix now points at its own `proto-ai-remix-lms` /
      `proto-ai-remix-files` with a zero `database_id`, so a deploy refuses until you create them
      (`npx wrangler d1 create proto-ai-remix-lms`, `npx wrangler r2 bucket create proto-ai-remix-files`)
      and paste the id. Docs and README updated to the same names.
- [x] `GOOGLE_CLIENT_ID` in `wrangler.jsonc` cleared — the original project's OAuth client is gone and
      the Google button is hidden. Add this remix's own client id (docs/deploy-cloudflare.md, section 1)
      to bring the button back.
- [ ] Keep `LMS_DEMO=0` on the real site (it is already set); demo people and one-click logins stay
      off there. Locally the demo stays on so the app can be explored.
- [ ] `ANTHROPIC_API_KEY` is not set anywhere, so the AI assistant runs in its offline mode. Add it
      as a server secret only if AI answers are wanted.

## Later, once the direction is set

- [ ] Fill in whatever the chosen direction needs (course content and branding, or the campus setup
      for real groups, or the cut-down feature set).
