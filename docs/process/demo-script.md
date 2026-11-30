# Live demonstration script

The Milestone 3 live demonstration: what is shown, in what order, by whom,
and how long each part takes. Tracked in #124.

The split follows the proposal (§10): **Orlando** presents the product, the
expense, balance and settlement flow; **Agustin** presents security on the
live site, the architecture, CI/CD and deployment. Either can present the
other's part from this script if needed.

**Target length: 15 minutes**, with 3 minutes of slack for questions. The
same script works for a recording: see "If you record it" below.

## Before the demo

| When | What | Who |
|---|---|---|
| The day before | The demo household exists on the live site (`deployment.md` §7). Sign in once as `orlando@roomsync.test` to check | Agustin, who has the Neon connection string |
| The day before | `main`'s latest CD run is green and `/api/health` reports its commit | Agustin |
| 15 minutes before | **Warm the free tier up:** open https://roomsync-ykvd.onrender.com/api/health and wait for `200` (a cold start takes about 30 s; `deployment.md` §4), then load the site | Either |
| 15 minutes before | Two browser windows: a normal one signed in as **Orlando**, a private one signed in as **Marcus** | Orlando |
| 15 minutes before | Tabs open: the repository; the Actions tab on the latest `main` run; the [gate run](https://github.com/orvaldez/RoomSync/actions/runs/46322775375) where a failing test skipped the deploy; the repository's **Deployments** page; `docs/process/metrics.md`; `docs/process/ai-assisted-workflow.md` | Agustin |
| 15 minutes before | A terminal for section 4's header check | Agustin |
| 5 minutes before | The fallback is ready: `docker compose up -d` on a laptop, seeded, at http://localhost:8080 | Either |

**Accounts.** The seed's Apartment 41 household, password `roomsync123`
(README, Seed data):

| Account | Used for |
|---|---|
| `orlando@roomsync.test` (owner) | The main flow |
| `marcus@roomsync.test` (member) | Showing what a member can't do |
| `agustin@roomsync.test` (member) | The rate limit in section 4; locked for 15 minutes afterwards |

If the demo household isn't on the live site, register two accounts on the
spot (about a minute), create a household as one and join as the other with
the invite link: that shows US-01 to US-04 live instead.

**If you record it** instead of presenting live: the demo changes the live
data, and re-running the seed doesn't undo that, because it stops when
Apartment 41 already exists. Record each section in one take, and in a retake
say the numbers on screen. To start over completely, reset and reseed the
live database from a laptop (`deployment.md` §7, with `npx prisma migrate
reset --force` first). That **erases everything on the live site**, including
any account registered there, so only do it on purpose. Put the video link
once in the report.

## The script

### 1. What RoomSync is (1 minute) — Orlando

- Roommates share costs and chores; RoomSync keeps one record of who paid,
  who owes whom and who does what, so nobody keeps a spreadsheet.
- Show the **live URL** in the address bar: this is the deployed `v1.0`.

### 2. The MVP flow (4 minutes) — Orlando

Signed in as **Orlando**:

1. **Dashboard** (US-10): balances, chores and recent activity on one screen.
   Point out Marcus and Orlando reading "settled up".
2. **Add an expense** (US-05, US-06): "Groceries", $47.00, split **equally**
   among all four. Show the **preview** of each share before saving, and that
   it adds up to the cent: $11.75 each.
3. Switch the same form to **custom amounts** and enter amounts that don't add
   up: the form refuses and says by how much. Switch back and save.
4. **Balances** (US-07): Orlando is now owed more. Balances are worked out
   from expenses and payments on every read, never stored (NFR-03).
5. **Record a payment** (US-08): on Balances, pick a member who owes Orlando
   and record part of it. Then try to record **more** than they owe: refused.
6. **Chores** (US-09): complete one of Orlando's chores.

### 3. Milestone 2: history, corrections, permissions (3 minutes) — Orlando

1. **History** (US-11): expenses, payments and chores, newest first. Open an
   expense: the **expense detail** shows each member's share and
   **"Recorded by you"** (#90).
2. **Edit** the expense (US-12): the form opens with what was saved. Change
   the amount and save. Then **delete** another one: it stays in History,
   struck through, with who deleted it.
3. Switch to the **Marcus** window. Open an expense Orlando paid: there is
   **no Edit or Delete** (only the payer or the owner may). On Balances, the
   payment form only offers payments Marcus is part of; the server also
   refuses any other with `403` (#90, the AI-assisted feature, tested in
   `recorded-by.integration.test.ts`). This is the gap the TA found after
   Milestone 2.
4. **Invitations** (US-14), as Orlando: create an invite link, revoke it,
   open it: it answers like a link that never existed.

### 4. Security on the live site (1.5 minutes) — Agustin

- In the **Marcus** window, sign out, then sign in as
  `agustin@roomsync.test` with a wrong password **six times**: after five
  failures, the login screen says how long to wait (`429`, rate limiting,
  #88). That's the production server reading each visitor's real address
  through Render's and Cloudflare's proxies (#141). The account stays locked
  for 15 minutes, and the demo doesn't need it afterwards.
- In the terminal: `curl.exe -sI https://roomsync-ykvd.onrender.com/api/health`.
  Point at Content-Security-Policy, X-Frame-Options: DENY, nosniff, and
  Strict-Transport-Security, which is on only in production, so browsers use
  HTTPS alone.
- Name the rest without showing it: passwords hashed with bcrypt, server-side
  sessions in PostgreSQL, every household endpoint answering `404` to
  outsiders, the threat model, the OWASP Top 10 review and the security event
  log (#99).

### 5. Architecture, CI/CD and deployment (4 minutes) — Agustin

1. **Architecture:** React client, Express API in layers (routes, services,
   repositories; ADR-001, enforced by lint), PostgreSQL through Prisma.
   Money is integer cents, so splits always add up.
2. **Containers** (#116): one `docker compose up --build` runs the database,
   API and client; it's the fallback running on the laptop right now.
3. **CI** (Actions tab): every pull request runs `server`, `client` and
   `integration`, all three required to merge, with one approval from the
   other member.
4. **CD** (#118): on `main`, the `deploy` job runs only after the three pass,
   deploys that exact commit to Render, and waits until `/api/health`
   reports it. Open `/api/health` and show the `commit` field matching the
   latest `main` commit.
5. **A failing check means no deploy:** open the gate run. A test that fails
   on purpose made `server` fail, and `deploy` was **skipped**.
6. **Every deploy is recorded:** the **Deployments** page, under
   `production`, which is what the metrics count.
7. **Hosting:** the client as a Render static site, the API as a Render web
   service from the Dockerfile, the database on Neon (Render's free database
   expires after 30 days; `deployment.md` §8).

### 6. Metrics, the AI-assisted record, and what we learned (1.5 minutes) — Agustin

Open `docs/process/metrics.md`:
- coverage per area, with the money logic near 100% throughout
- the complexity measure that found `ExpenseForm` at 33, refactored to 9
  (#134)
- deployment frequency from the CD runs

Open `docs/process/ai-assisted-workflow.md`: the payment rule Orlando showed
(#90) was the disclosed AI-assisted feature. The record has what was asked of
the AI, and what was accepted, edited or rejected, and why. Review caught the
one thing the AI missed: the payer can still record a payment they never made.

End on one line from the retrospective: good at building, late at
integrating.

## If something goes wrong

| Problem | What to do |
|---|---|
| The live site takes more than a minute | Keep talking through section 1; if still down, switch to the local Compose setup and say so. The script is the same at http://localhost:8080 |
| A demo account can't sign in | Register two new accounts on the spot (see Accounts above) |
| The latest CD run isn't green | Show the last green run and the failed one honestly: a failing check skipping the deploy is what CD is for |
| `agustin@roomsync.test` is still locked from a rehearsal | Wait out the 15 minutes, or restart `roomsync-api` in Render, which clears the in-memory limits |
| Out of time | Shorten section 4 to the header check, and section 6 to one sentence |

## Rehearsal

One full run against the live site, timed, before the real demo.

| Date | Where | Length | What to change |
|---|---|---|---|
| *To record* | Live site | | |
