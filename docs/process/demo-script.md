# Milestone 3 demonstration script

The recorded demonstration for Milestone 3 (#124), on the **live site**,
https://roomsync-ykvd.onrender.com. About **10 minutes** in two halves, as the
proposal (§10) splits it: **Orlando** presents the expense, balance and
settlement flow, and **Agustin** presents the architecture and deployment.

Each step has what to **do** and what to **say**. *Italics* are what the screen
shows, from the code on `main` and the seed data
([`server/src/seed-data.ts`](../../server/src/seed-data.ts)), and are checked
in the rehearsal (§4).

**The Say column is a guide, not lines to read.** Say it in your own words.
Keep three things: the **order of the Do steps**, since each number on screen
depends on the steps before it; the **facts** (amounts, test counts, who can
do what); and **what each part covers**. Note any change in the rehearsal
record (§4).

| Part | Who | What | Time |
|---|---|---|---|
| Intro | Orlando | What RoomSync is, and what's in the video | 0:20 |
| 1 | Orlando | The money flow: dashboard, an expense, a payment, a chore | 2:30 |
| 2 | Orlando | Since the MVP: History, recorded by, edit, delete, invite and revoke | 2:30 |
| 3 | Agustin | Security on the live site: the login rate limit and headers | 1:00 |
| 4 | Agustin | Architecture, and how it's deployed | 1:30 |
| 5 | Agustin | CI/CD, tests and metrics | 2:00 |
| Close | Agustin | Summary | 0:15 |

## 1. Before you hit record

1. **#141 and #142 are merged, and the first automatic deploy passed.** In
   **Actions**, the `deploy` job on `main` is green. Part 5 shows that run.
2. **The live data is fresh.** The Apartment 41 household is created by the
   seed from a laptop, against Neon ([`deployment.md`](./deployment.md) §7).
   Every number below assumes a fresh seed, so after a rehearsal or a failed
   take, wipe and reseed the live database. This erases everything on the live
   site, including any account registered there:

   ```powershell
   cd server
   $env:DATABASE_URL = '<Neon direct connection string>'
   npx prisma migrate reset --force
   npm run db:seed
   Remove-Item Env:DATABASE_URL
   ```

3. **Warm up.** A minute before, open
   https://roomsync-ykvd.onrender.com/api/health and wait for
   `{"status":"ok",...}`. The free API sleeps after 15 minutes and takes about
   30 s to wake ([`deployment.md`](./deployment.md) §4).
4. **Orlando's screen:** two browser windows side by side, both signed out on
   the live site: a normal window on the left and a private window on the
   right.
5. **Agustin's screen:**
   - a terminal in `server`
   - a private browser window on the live site, signed out
   - tabs open on GitHub:
     [`docs/design/module-structure.md`](../design/module-structure.md),
     [`docs/process/deployment.md`](./deployment.md), PR #142, the `main` run
     from step 1, the **Deployments** page, the gate run
     ([46322775375](https://github.com/orvaldez/RoomSync/actions/runs/46322775375)),
     [`docs/process/metrics.md`](./metrics.md), and
     [`docs/process/ai-assisted-workflow.md`](./ai-assisted-workflow.md)
6. **If the live site is down,** record on the local Docker setup instead
   (README, Quick start: Docker only) at http://localhost:8080, seeded with
   `docker compose exec server node dist/seed.js`. Every step is the same,
   and the burst script in Part 3 then needs no `API_URL`. Say in the intro
   that it's the local fallback.

**Accounts.** All are fictional, from the seed. The password is public in the
README on purpose, so the TA can sign in.

| Who | Email | Password |
|---|---|---|
| Orlando (owner) | `orlando@roomsync.test` | `roomsync123` |
| Agustin (member) | `agustin@roomsync.test` | `roomsync123` |
| Sam (new, Orlando's right window) | `sam@example.test` | `demo-pass-123` |

**Retakes:** Part 3 locks Agustin's account for 15 minutes. Wait, or restart
`roomsync-api` in Render, which clears the in-memory limits. Without a reseed,
also use a new email for Sam, like `sam2@example.test`.

## 2. Orlando: the application

### Intro

| Do | Say |
|---|---|
| Both windows on the live site's login page. | This is our Milestone 3 demo of RoomSync, a website for roommates who share costs and chores over a whole lease. It's live at roomsync-ykvd.onrender.com, and that's where we're recording. I'll show the app, and then Agustin shows how it's built, tested and deployed. |

### Part 1: the money flow (left window)

**1. The dashboard**

| Do | Say |
|---|---|
| Log in as `orlando@roomsync.test` / `roomsync123`. *Apartment 41's dashboard. Four members, Orlando marked owner, and "You own this household".* | I'm signing in as Orlando. I created this household, so I'm its owner. |
| Point at **Your balance**. *You owe $14.14 and are owed $4.88.* | I owe Priya $14.14, and Agustin owes me $4.88. |
| Refresh the page. *Still signed in.* | The session lives in the database, so a refresh keeps me signed in. |

**2. Add an expense**

| Do | Say |
|---|---|
| Click **+ Add expense**. Description `Dish soap`, amount `40.00`, **Paid by** Priya Shah. *The preview: $10.00 each, "Total $40.00 ✓ adds up".* | Priya bought dish soap for $40. It splits equally by default: $10 each, adding up to exactly $40. |
| Choose **By amount**, type 10, 10, 10 and 5. *"$35.00 of $40.00 assigned, $5.00 left to assign" and "Custom amounts must add up to the total."* | Split by amount, and the shares only reach $35, so it won't save. The server checks the same thing, to the cent. |
| Switch back to **Equally** and **Save expense**. *Back on the dashboard, which confirms "Dish soap".* | Back to equal, and save. What I owe Priya goes up by my $10 share. |

**3. Record a payment**

| Do | Say |
|---|---|
| Click **Balances**. *"Agustin Lemuz-Juarez owes you $4.88" with Record payment. "You owe Priya Shah $24.14" with Record payment.* | Balances shows each roommate. Agustin paid me back the $4.88 on Venmo, so I'll record it. RoomSync doesn't move money; it records a payment made elsewhere. |
| Click **Record payment** next to Agustin. Change the amount to `50` and submit. *"That is more than is owed. The most you can record is $4.88."* | It won't record more than is owed. |
| Change it to `4.88`, note `Venmo`, and record it. *Agustin's row reads settled up, and the payment is listed under Payments recorded.* | Now Agustin and I are settled up. |
| Point at the rows. | New since Milestone 2: only the person who paid or the person who was paid can record a payment. Our TA found that any member could record a payment between two others and wipe out someone else's debt. Now the server refuses it with a 403, and the page only offers payments I'm part of. |

**4. Complete a chore**

| Do | Say |
|---|---|
| Back to the dashboard, then **Chores**. Point at **Clean the bathroom**. *"Assigned to Marcus Lee · Overdue by 2 days. Only Marcus Lee can mark this complete."* | Marcus's chore is overdue, and only he can complete it, so I get no button. |
| Click **Mark complete** on **Vacuum the living room**. *It moves to Completed.* | Vacuuming is mine, so I mark it done. |

### Part 2: since the MVP (left window, still Orlando)

**5. History and "recorded by"**

| Do | Say |
|---|---|
| Dashboard, then **History**. *Expenses (6), Payments (3), Completed chores (3).* | History lists every expense, payment and completed chore, newest first. |
| Click **Payments**. *"Agustin Lemuz-Juarez paid you $4.88", then the date, "Venmo" and "Recorded by you".* | The payment stays listed after we're settled up, so there's always a record. And new since Milestone 2, every payment and expense stores who recorded it. |
| Click **Expenses**, open **Dish soap**. *"Paid by Priya Shah" and "Recorded by you".* | Priya paid for the dish soap, but I entered it, and the expense says both. |

**6. Edit and delete an expense**

| Do | Say |
|---|---|
| Back to **History**, **Expenses**, open **Internet**. *"Paid by Agustin Lemuz-Juarez", split by percentage, 30% $21.00, 30% $21.00, 20% $14.00, 20% $14.00. Recorded by Agustin Lemuz-Juarez.* | Any expense opens its detail: who paid, how it was split, and each share. |
| Click **Edit**, change the amount to `80.00`. *$24.00, $24.00, $16.00, $16.00.* Click **Save changes**. *"Saved your changes to "Internet". Balances are updated."* | As the owner I can edit it, and so can the member who paid. Everyone else gets no buttons, and the API refuses them. Balances are recalculated from the records, so they can't drift. |
| Click **Delete**, then **Keep it**. Click **Delete** again, then **Delete expense**. *"Deleted by you on …".* | Deleting asks first. Then it stops counting toward anyone's balance. |
| Click **History**. *Internet is struck through, with who deleted it.* | It's never erased: History keeps it, crossed out. |

**7. Invite a roommate, then revoke the link**

| Do | Say |
|---|---|
| Dashboard, **Invite a roommate**, then **Copy**. *The new link under Invitation links, with when it expires.* | Only the owner can invite. The link works once and expires in seven days. |
| Right window: paste the link. *The login page.* Click **Create one**: `Sam Lee`, `sam@example.test`, `demo-pass-123`, **Create account**. *"Join Apartment 41?"* | Sam isn't signed in, so he creates an account, and it brings him straight back to the invitation. |
| Click **Not now**. Left window: **Revoke**, then **Revoke link**. Right window: reload. *"This invitation is not valid."* | If I change my mind, I revoke the link, and it stops working. That's the application. Over to Agustin. |

## 3. Agustin: architecture and deployment

### Part 3: security on the live site

| Do | Say |
|---|---|
| Terminal in `server`: `$env:API_URL = 'https://roomsync-ykvd.onrender.com'; node scripts/login-burst.mjs 20` *Attempts 1 to 5: 401. Attempts 6 to 20: 429 RATE_LIMITED with a Retry-After. "5 x 401, 15 x 429".* | Our security control is rate limiting on login, here against the live site. Twenty wrong passwords for my account: five are rejected, and the rest get 429 with how long to wait. |
| Private window: log in as `agustin@roomsync.test` / `roomsync123`. *"Too many failed login attempts. Try again in … minutes."* | Even the right password is refused for 15 minutes, so a password can't be guessed at speed. Live, the limit has to see each visitor's real address through Render's and Cloudflare's proxies. Getting that right took measuring the proxy chain on Render (#141). |
| `curl.exe -sI https://roomsync-ykvd.onrender.com/api/health` *Content-Security-Policy, Strict-Transport-Security, X-Frame-Options: DENY, nosniff, no X-Powered-By.* | Every API response carries security headers, and over HTTPS, HSTS too. |

### Part 4: architecture

| Do | Say |
|---|---|
| GitHub: `module-structure.md`, the server diagram. | RoomSync is a modular monolith: a React client and one Express API. Inside, every request goes routes, then services, then repositories, and only repositories touch the database, through Prisma. That rule is enforced by lint: importing Prisma anywhere else fails the build. Decision record: ADR-001. |
| `deployment.md` §1, the diagram. | Live, the client is a Render Static Site, and the API is a Render web service running our server's Docker image. The database is Neon's PostgreSQL. The site rewrites `/api` to the API, so the browser only ever talks to one origin. |
| `deployment.md` §8. | Two things changed from the proposal, both on purpose. Render's free PostgreSQL expires after 30 days, which would have been during grading, so the database is on Neon. And the client is a static site, which never sleeps. |
| (Optional, if it's already running) http://localhost:8080. | The same images run locally with `docker compose up --build`, which is how the TA can run all of it with nothing else installed. |

### Part 5: CI/CD, tests and metrics

| Do | Say |
|---|---|
| PR #142: point at the checks and the approval. | Every change is a pull request. Three CI jobs must pass, server, client and integration, and the other one of us must approve before it can merge. |
| The `main` run from §1: the four jobs, then open `deploy`. *"The API is serving <commit>."* | When it merges, the same workflow deploys, but only after all three jobs pass on `main`. It tells Render to build exactly that commit, then waits until the live API reports that commit before it deploys the client and checks the site. |
| Open https://roomsync-ykvd.onrender.com/api/health. *`"commit"` matches the run's commit.* | You can see it here: the live API reports the commit it's running. |
| The gate run 46322775375. *server failed, deploy skipped.* | And a failing check means no deploy. We proved it with a test that fails on purpose: the server job failed and the deploy job was skipped. |
| **Deployments** page. | Every deploy is recorded here, which is where our metrics count deployment frequency. |
| The `main` run's job logs. *The test totals for server, integration and client. Before #141 and #142, `main` had 517, 38 and 190: 745.* | The tests: [say the total on screen], up from 673 at Milestone 2. Unit tests with coverage targets that fail CI if they drop, integration tests against a real PostgreSQL, and component tests that click through the screens. |
| `metrics.md` §1. | The metrics report tracks coverage at each milestone: the money logic has stayed near 100% the whole time, and client coverage went from 7% to 57% once we added component tests. It also covers code complexity, how work flowed and deployment frequency. |
| `ai-assisted-workflow.md`. | The settlement fix Orlando showed was our AI-assisted feature. This record has what we asked the AI for, and what we accepted, edited or rejected, and why. Next to it in the repository are our risk register and maintenance plan. |

### Close

| Do | Say |
|---|---|
| Stay on the metrics. | That's RoomSync v1.0: the app live at a public URL, deployed by CI only when every check passes, with security controls and more than 700 tests behind it. The README, the report and every document we mentioned are in the repository. Thanks for watching. |

## 4. Rehearsal record

#124 asks for one full rehearsal against the live site, timed. Then reseed
(§1, step 2) before the real take.

| Date | Where | Total time | Per part | What didn't match the script, and what changed |
|---|---|---|---|---|
| | Live | | Intro, 1, 2, 3, 4, 5, Close: | |

**After recording:** restart `roomsync-api` in Render, or wait 15 minutes, to
clear Agustin's lockout before the TA tries to sign in. Put the video link
**once** in the report's demonstration section (Milestone 1's feedback).
