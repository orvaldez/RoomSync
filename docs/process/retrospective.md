# Semester retrospective

> **Written November 29, 2026, for the Milestone 3 submission.** Sections 1
> to 5 are written from the record: pull requests, dates, the metrics report
> and the risk register. **Section 6 is each member's own words.** Tracked in
> #123.

What we built, how the way we worked held up, and what we would do
differently, across the four milestones of the course. The evidence behind
each point is a pull request, a file or a measured number; the
[metrics report](./metrics.md) and the [risk register](./risk-register.md) hold
the detail, and the [process model](../process-model.md) (§6 to §8) has the
retrospective notes from each sprint boundary.

## 1. The semester at a glance

| | Milestone 0 | Milestone 1 | Milestone 2 | Milestone 3 |
|---|---|---|---|---|
| Goal | Propose | Build the MVP | Test, improve, secure | Deploy |
| Due | Tagged September 2 | September 30 | November 2 | November 30 |
| Tag | `milestone-0` | `milestone-1` / `v0.1.0` | `milestone-2` / `v0.3.0` | `milestone-3` / `v1.0.0` |
| User stories done | — | US-01 to US-10 | US-11, US-12, US-14 | None new; #90 (settlement permissions); US-13 dropped |
| Pull requests merged | — | 26 | 28 | 17, plus the release |
| Automated tests | 0 | 499 | 673 | 742 |
| Reviewed by the other member | — | 17 of 26 | 28 of 28 | 17 of 17 |

## 2. Milestone by milestone

### Milestone 0: Propose

- **Went well:** the proposal fixed the decisions the rest of the semester
  stood on. A standing household rather than trip-based splitting; integer
  cents and derived balances (FR-18, NFR-03); a layered server (later ADR-001);
  and a P0 MVP with P1 later features, so scope had a rule from day one.
- **Went poorly:** little that the record shows. The repository held only the
  proposal, a README and the backlog, which was right for the milestone.
- **Carried forward:** the risk table (§11), which the risk register now
  checks against what happened.

### Milestone 1: Build the MVP

- **Went well:**
  - **The full MVP shipped, not a reduced one.** All ten P0 stories, built end to
    end with their design documents (`BACKLOG.md`, Sprint 2 outcome).
  - **Foundation first paid off.** Sprint 1 went to the schema, the layered
    server and the API contract. After the first feature had gone through
    contract, repository, service, route and screen, the rest followed the
    same shape (`process-model.md` §7).
  - **Ownership moved instead of stalling.** Balances, settlements and the
    dashboard moved to Agustin mid-sprint, so neither member waited.
- **Went poorly:**
  - **Sprint 1's stories didn't start.** None of the three planned stories began
    in Sprint 1, and Sprint 2 carried the whole P0 set.
  - **Review was skipped four times.** #35, #41, #50 and #52 were merged by
    their author. Two of them (#41, #52) turned out to be missing acceptance
    criteria, which were found and completed in #58 before submission.
  - **Most work merged at the end.** 22 of the 26 pull requests merged in the
    last three days (metrics §4).
- **Changed for the next milestone:** branch protection (#80) so review was
  enforced by the repository, not by memory; and dependencies between the two
  members written on every issue.

### Milestone 2: Test, improve and secure

- **Went well:**
  - **Everything graded shipped:** three new stories, integration and
    component tests, coverage targets, CI with required checks, a threat
    model, an OWASP review, rate limiting with before-and-after evidence, and
    three tagged releases.
  - **Review became universal.** 28 of 28 pull requests were approved by the
    other member, and none was merged by its author (metrics §4).
  - **The checks caught real defects before release:**
    - **the fresh-clone check:** a walkthrough step that couldn't be followed
      (#104)
    - **a real iPhone:** two layout bugs that headless browsers missed (#107,
      #109)
    - **the OWASP review:** requests answered with 500 instead of 4xx (#103)
    - **a concurrency test:** a race that let one user join two households
      (#111)
  - **Planning dependencies explicitly worked** for the building: nobody waited
    on the other to write code.
- **Went poorly:**
  - **Merging, not building, slipped.** Nothing merged between October 15 and
    November 1, and 14 pull requests merged on November 2, the due date.
  - **The October 28 feature freeze** passed with nothing merged.
  - **Merging all at once had concrete costs** (`process-model.md` §8):
    - an approval dismissed by a rebase (#96)
    - a stacked pull request merged into the wrong branch (#108, re-applied
      as #113)
    - changelog entries landing in the wrong release
    - the `milestone-2` tag landing one commit before its changelog cut
- **Changed for the next milestone** (`BACKLOG.md`, working rules for Sprints 5
  and 6):
  - review within one working day, and merge on approval
  - retarget stacked pull requests before merging
  - freeze a full week out, and deploy first
  - tag the changelog-cut commit

### Milestone 3: Deploy

- **Went well:**
  - **Deploying early worked.** The application was live on November 4,
    six days before its target (#136), which left room for what only showed
    up in production:
    - Render's free database expires after 30 days, so it moved to Neon
    - the visitor's IP was read wrongly behind Render's proxies, and no
      single hop count could fix it, so the proxies are trusted by address
      (#141)
  - **The first week ran the way the new rules intended.** Twelve pull
    requests opened and merged between November 3 and 5, each reviewed
    within a day, including the containers (#131), the deployment (#136),
    the AI-assisted feature (#127) and every Milestone 3 document's first
    version.
  - **Measuring paid off immediately.** The metrics report found
    `ExpenseForm` at complexity 33; it was refactored to 9 the next day
    (#134). Re-running the audit before the release found a new advisory
    (`dependency-audit.md`).
  - **The AI-assisted workflow was recorded as it happened**, including the
    design gap that review caught and the AI didn't (#119,
    `ai-assisted-workflow.md`).
  - **CD shipped**, with the gate shown working: a failing check skips the
    deploy (#142).
- **Went poorly:**
  - **One member was absent for three weeks.** Between November 7 and
    November 28 there was no activity from Agustin on GitHub. His Sprint 5
    and 6 items stood still: the deployment follow-up (due November 10) and
    CD (due November 12) opened on November 29, the day before the due date,
    and US-13 (#74), the last planned feature, never started (risk register,
    risks 3 and 4).
  - **Nothing could be picked up**, because deployment depended on access
    only one member had: the Render account, the deploy hooks and the
    production database. The proposal's mitigation for an absent member,
    both work full-stack, assumed shared access, which we never set up.
  - **The integration problem came back in a new form.** Approved pull
    requests (#138 to #140) waited six days to merge because the rule said
    the other member merges, and the other member was away.
  - **The workload split ended uneven:** of the pull requests in this
    milestone, Orlando wrote 12 and Agustin 5 (metrics §4).
- **What the rules changed, and what they didn't** (`BACKLOG.md`, Milestone
  3 outcome): deploying early and reviewing within a day held, and the first
  week shows what that looks like. The rules assumed both members were
  present. None of them said what happens when one isn't.

## 3. How the process held up

| Practice | What we planned | What happened | Verdict |
|---|---|---|---|
| Two-week sprints | Six sprints, each ending with a retrospective note | Six, with notes at each boundary to Sprint 5 (`process-model.md` §6 to §8). Sprint 4 ran to November 2 to meet the due date. Sprints 5 and 6 kept their dates on paper, but one member's work stopped for most of both | **Kept, in form** |
| Backlog and issues | Every piece of work an issue, labelled, owned, in a sprint | Held throughout. From Milestone 2, every issue also carried a target and its dependencies | **Kept, improved** |
| Definition of Done | Acceptance criteria met, tested, reviewed, documented | The criteria were met but the boxes weren't ticked until an audit on October 5; ticked as work landed after that | **Kept, after a fix** |
| Code review | The other member reviews every pull request | Skipped four times in Milestone 1; enforced by branch protection from October 7, and universal in Milestones 2 and 3. From November 11, the author merged once the other member approved, by agreement | **Kept, once enforced** |
| Continuous integration | Lint and tests on every pull request; blocking from Milestone 3 | In place from October 7, blocking from the start rather than from Milestone 3. No run on `main` has failed on code (metrics §2) | **Ahead of plan** |
| Feature freeze | October 28 for Milestone 2; November 23 for Milestone 3 | Milestone 2: passed with nothing merged. Milestone 3: held, because nothing merged between November 12 and 28; US-13 missed it unstarted | **Didn't work** either time |
| Dependencies between members | Written on every issue, with what to deliver first | Worked for building; didn't cover review, which only the other member can do, or access, which only the account owner had | **Partly** |
| Continuous deployment | `main` deploys after CI passes, from November 12 | Live from November 4 by manual deploys; the CD pipeline merged November 29 (#142) | **Late, but in place** |

**The one lesson that runs through all of it:** we were consistently good at
building, and consistently late at **integrating**. Every milestone's work
landed on `main` in a burst (22 of 26 in the last three days; 14 on one day;
then twelve in three days at the start of Milestone 3 and the CD pipeline the
day before the end). Every costly incident of the semester traces back to
that, not to the code. In Milestone 3 it took its most expensive form: when
one member stopped, nothing he owned could move, because the process only
worked with both of us present.

## 4. The success criteria

From the proposal's §12, checked at `v1.0.0`.

| | Criterion | Status | Evidence |
|---|---|---|---|
| SC-01 | Account access | **Met** | US-01, US-02; sessions in PostgreSQL; integration flow `auth.integration.test.ts` |
| SC-02 | Household management | **Partly met** | US-03, US-04, US-14; `household.integration.test.ts`. Removing a member or leaving a household (US-13, #74) was never built |
| SC-03 | Expense management | **Met** | US-05, and editing and deleting (US-12) |
| SC-04 | Accurate expense splitting | **Met** | 41 split tests including remainder cents; balances checked against hand-worked amounts (`money.integration.test.ts`); services at 99% coverage |
| SC-05 | Balance tracking | **Met** | US-07; derived on every read (NFR-03); integration-tested from each member's side |
| SC-06 | Settlement recording | **Met** | US-08; overpaying refused under a lock. Since #90 (#127), only the payer or recipient can record one, and every record shows who entered it |
| SC-07 | Chore management | **Met** | US-09; only the assignee completes (`chore.integration.test.ts`) |
| SC-08 | Dashboard | **Met** | US-10; one request; under 30 ms with 500 expenses (NFR-02) |
| SC-09 | Security | **Met** | Every household endpoint answers 404 to an outsider, tested against PostgreSQL (`isolation.integration.test.ts`); threat model and OWASP review |
| SC-10 | Testing | **Met** | Unit and integration tests for splitting, balances and authorization; all three CI jobs required on every pull request |
| SC-11 | Independent execution | **Met** at Milestones 1 and 2 | The README's setup; at Milestone 2, a fresh-clone run following only the README (#104) |
| SC-12 | Deployment | **Met** | Live at https://roomsync-ykvd.onrender.com since November 4 (#136); deployed by CD after CI passes (#142); `docs/process/deployment.md` |
| SC-13 | Maintainability | **Met** | The README's two setups (Docker Compose and `npm run dev`), the maintenance plan, the risk register, ADR-001 enforced by lint, and the repository's issues and history |

## 5. What we would do differently

1. **Integrate continuously, not at the end.** Merge each pull request the day
   it's approved, and treat a pull request waiting more than a day as a
   blocker, not a queue. This one change would have avoided most of Milestone
   2's incidents.
2. **Plan for review, not only for building.** In a team of two, review is the
   one task the other person can't take over. Agree on review times at the
   start of each sprint, as concretely as delivery dates.
3. **Make the freeze mean something** by merging before it, so it freezes work
   that is already on `main`.
4. **Deploy early.** The proposal said so, and Milestone 3 did it on
   November 4. It was the decision that paid off most: every production-only
   problem (the expiring database, the proxy chain) surfaced with weeks to
   spare.
5. **Share access from day one, and agree what happens when someone goes
   quiet.** Every external account (Render, Neon, the deploy hooks) should
   have had both members on it, so either could deploy. And a rule as
   concrete as the review rule: an item whose owner has been silent for three
   days is handed over, without waiting for permission. In a team of two,
   one absence stops half the project unless that's agreed in advance.
6. **Measure sooner.** Coverage, complexity and review times would have shown
   the patterns above weeks earlier than we noticed them. The metrics report
   came at Milestone 3; a version of it at Milestone 1 would have been more
   useful.

## 6. What each member learned

*Each member writes this part themselves. The prompts are only a starting
point; answer any, all or none of them.*

### Orlando Rodriguez Valdez

**The hardest part was making money exact and permissions right at the same
time.** Storing cents and basis points as integers was the easy decision; the
work was everywhere it had to hold: remainder cents in every split, balances
worked out on every read instead of stored, and overpaying refused under a
lock so two payments at once can't both pass. #90 was the hardest single
change, because "only the payer or recipient can record a payment" touched
every layer, from the schema to what the Balances screen offers, and still
left a gap: the payer can record a payment they never made. Review found that,
not me.

**What I'd do the same way again** is letting numbers decide what to fix.
The metrics report found `ExpenseForm` at complexity 33, and it was down to 9
the next day (#134). Coverage targets per area fail the build, so the money
logic stayed near 100% without anyone having to remember to check it.

**Working with an AI coding agent** changed how fast I could build, write
tests and draft documents, and moved my work toward checking. Its code was
usually right; what I had to catch was things that *sounded* right. Drafts
included claims the record didn't support, and once a review comment flagged
a problem that had already been fixed. So every number in my documents came
from a command anyone can re-run (`scripts/metrics/`), and I checked the
AI's statements against GitHub before they went in. The #90 record
(`ai-assisted-workflow.md`) shows the same thing: the AI built what I asked
for, and the question nobody asked was the one that mattered.

**What reviewing Agustin's work taught me** is how to review something I
can't run myself. I had no access to Render, so for the deployment (#136),
the proxy fix (#141) and CD (#142), I couldn't try the change; I could only
check what it claimed against what the live site reported. That's why I like
the CD job waiting until `/api/health` reports the deployed commit: it turns
"it deployed" into something a reviewer can check.

**What I'd use on my next project:** measure from the first week. Coverage,
complexity and review times showed patterns at Milestone 3 that had been
there since Milestone 1, and a report that early would have changed how we
worked, not just described it.

### Agustin Lemuz-Juarez

**The hardest part was what only showed up in production.** Everything I owned
worked locally and in CI before it worked on Render. Behind Render's and
Cloudflare's proxies, the login rate limit (#88) couldn't tell visitors apart,
and no hop count fixed it, because the chain isn't the same length on every
request; the fix was to trust the proxies by address (#141). Render's free
database would have expired after 30 days, so the data moved to Neon. Even
CI's database image failed for reasons that had nothing to do with our code,
first Docker Hub's pull limit (#89), then Amazon's mirror's data limit (#142).
In the code itself, the hardest bug was the race that let one user join two
households (#111): every test passed one request at a time, and only a test
sending them together showed it.

**What I'd do the same way again** is making the rules check themselves
instead of relying on us to remember. ADR-001's layering is enforced by lint
(#84), every pull request has to pass all three CI jobs, and the CD job waits
until `/api/health` reports the commit it deployed (#142). A `200` only proves
that *something* is running.

**What owning CI, containers and deployment taught me** is that a pipeline is
only as available as the person with the keys. I set up Render, Neon and the
deploy hooks on my own account and never shared access, so no one else could
deploy or pick up that work. The fix isn't a better pipeline: it's both names
on every account from the first day.

**What reviewing Orlando's work taught me** is to review the design, not just
the diff. In #127, the AI-assisted settlement rule, the code was right and I'd
have approved it as it was. What was wrong was the threat model saying the
risk was closed, when the payer can still record a payment they never made.
Neither the AI nor Orlando had raised it (`ai-assisted-workflow.md`,
entry 11). Checking the facts in his documents against the repository, like
the pull request counts in the metrics report (#129) and the risk register's
dates (#128), taught me the same thing from another side: a number in a report
is a claim, and someone has to check it. My reviews were written with Claude
Code and checked by me, as the AI record says. Deciding what to question was
the part I had to bring.

**What I'd use on my next project:** deploy in the first week, and merge the
day a pull request is approved. Deploying on November 4 is why every
production-only problem came up with weeks to spare, and almost every incident
of the semester came from merging in a burst at the end.
