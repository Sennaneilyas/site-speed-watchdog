# Site speed watchdog: MVP plan

Owner: Ilyas Sennane · Agreed on 1 January 2027 · Status: approved by Ilyas

## Mission

Show anyone, in words they understand, how good a website is for its visitors and where it stands next to Moroccan sites.

One engine measures pages, and three doors use it:

| Door | Question it answers | Release |
| --- | --- | --- |
| **See** | How fast are Moroccan shops and public services, next to France, the UK and the USA? | MVP |
| **Test** | How good is my site, and what should be fixed first? | MVP |
| **Watch** | When did my page become slow, and after which deploy? | Release 2 |

## Users

| Who | What they come for |
| --- | --- |
| **Business owners**, not technical | Check the site their developer delivered |
| **Developers and freelancers**, juniors first | Find the speed and SEO points they forgot, and prove good work to a client |
| **Recruiters and agencies** | See a live product and how it was built |
| **Journalists, shops, public services** | The Moroccan barometer |

## Why this and not another tool

Checked on 1 January 2027, from each tool's public pages.

- PageSpeed Insights tests any page for free, in a developer's language.
- Cloudflare Web Analytics and Google Search Console show a site's own data to the people who run it.
- DebugBear offers history, alerts and deploy marks. PerfGuard looks for the cause of a slowdown.
- Treo compares up to 5 chosen domains. DebugBear published a ranking of 25 government websites; its article does not name Morocco.
- No public, regular speed comparison for Morocco was found. That search was short, so check again before the launch post.

The two reasons to use this one: a report a business owner understands, and a place next to Moroccan sites.

## MVP scope

### 1. See: the barometer, 60 sites

- Morocco: 15 shops and 15 public services. France, the UK and the USA: 5 shops and 5 public services each, as the reference.
- Import Google's real-visitor data (CrUX) once a week, with the history Google already holds.
- Show country and sector groups first, then one page per site.
- Publish a method page, and a data download that credits Google (CrUX datasets are under CC BY 4.0).

### 2. Test: one URL, one report, two views

- A visitor pastes a public URL. No account and no email are asked.
- The site and the report are in French and English.
- **Owner view**, shown first: no acronyms. What a customer feels, where the page stands next to Moroccan sites, and what to ask for.
- **Developer view**, same link: speed, SEO and accessibility results, the causes, and the three fixes that matter most.
- "Get this fixed" at the end opens a contact form with the report attached.
- The report has its own link to share. It is not listed publicly or indexed by search engines, and it is deleted after 90 days.
- The home pages of the 60 sites get the same lab audit once a week, so a test is compared with the same kind of measurement.

### 3. Run it like a real product

- Sites live in a file in the repo. CI checks that file. There is no sign-in.
- GitHub Actions runs typecheck, lint and tests, and blocks a merge when one fails.
- A merge to main deploys to the server.
- One trace in Grafana follows a test from the click to the saved report.
- A "how it's built" page shows the architecture, the decisions, the CI status and one real trace.

## Rules

- The report judges the page, never the developer who built it.
- Every technical term in the owner view is replaced by what it means for a customer.
- Never mix lab audits and real-visitor data in one graph or one comparison. Each result says which one it is.
- Show INP (response to a tap) from real-visitor data only. A lab audit shows Total Blocking Time under its own name.
- Take real-visitor data from the CrUX API only. Google says it will be removed from the PageSpeed API.
- A lab result varies from run to run. The report says so and gives a date.
- The SEO result covers the basics that Lighthouse checks. Never present it as a full SEO audit.
- When Google has no data for a site, say so. Show how many sites each group average uses.
- Show a failed audit as failed. Never store it as zero.
- Name barometer sites with their date and source, in alphabetical order. Never rank them. Headlines speak about groups.
- Choose the 60 sites by a written rule, published on the method page.
- Limit tests per visitor, block bots, and reuse a result that is less than 24 hours old.
- Show a client's site only after its written agreement.

## After the MVP

| Later | When |
| --- | --- |
| **Watch**, on Ilyas's sites first: daily audits, history, deploy marks, incidents, alerts to his WhatsApp | Release 2, right after launch |
| Clone guide, so developers can watch their own sites with their own copy | Release 2 |
| README badge with a site's result | Release 2 |
| On-call agent that investigates alerts | After Watch, once there are real alerts |
| Watch on the live version, with accounts and an admin screen | Once people use the cloned version |
| Own Lighthouse worker | Behind the same interface as Google's API |

Rules already agreed for Watch: alerts go through Meta's WhatsApp Cloud API, one when an incident opens and one when it closes. The number and the access token live in environment secrets, never in the repo.

## Growth path

The project is meant to grow into several services and more features. The MVP starts as one NestJS application whose modules talk through clear interfaces and events, so a module can leave without a rewrite. Each split below waits for its signal, and the before and after numbers become a case study.

| Stage | What is added | Signal to start |
| --- | --- | --- |
| 1. One application | See and Test, then Watch | Now |
| 2. First service: audits | The audit worker runs and scales alone, first through the Redis queue | Visitors wait more than a minute for a test at busy times |
| 3. Second service: alerts | Messages on WhatsApp, email and others | Other people's sites are watched, and a failed message must not slow an audit |
| 4. Kafka between services | One event, such as "audit finished", read by several services | Three or more services need the same event, or past events must be replayed |
| 5. Audit worker in Go | Only the busiest service changes language | Measured cost or speed of the Node version is the limit |

## Shipped means

- [ ] The site is online on the paid server and opens without an account.
- [ ] The barometer shows all 4 countries and both sectors, with the number of sites that have data, and the data can be downloaded.
- [ ] A visitor pastes a URL and gets a report with both views and a link to share.
- [ ] Two people who are not technical read the owner view and say in their own words what is wrong and what to ask for.
- [ ] "Get this fixed" reaches Ilyas with the report attached.
- [ ] A pull request with a failing test cannot be merged.
- [ ] One test can be followed in Grafana from the click to the saved report.
- [ ] `docker compose up` starts the whole system on a new machine.
- [ ] The README explains the problem, the decisions and how AI agents were used.

## Roadmap

1. **Foundation:** this plan, the stack decision in `docs/`, the backlog in GitHub issues, `AGENTS.md`.
2. **Design, then screens:** Ilyas designs the product from scratch: its own identity, logic and components, kept in `docs/design-system.md`. No template or generated interface. Then the screens run on fake data, and the API contract is written from them.
3. **See:** the weekly import and the first real graphs.
4. **Test:** the audit queue, the two views and the contact form.
5. **Launch:** server, automatic deploys, traces, README and LinkedIn post.
6. **Release 2:** Watch, the clone guide and WhatsApp alerts.

Hosting stays free until step 5, then costs about 6 to 10 euros a month. After launch, one finding from the barometer becomes a LinkedIn post each month.

## Limits to respect

- Ilyas starts NestJS before his TypeScript course reaches it. Parts he can't explain yet go in `REVIEW.md`, and he clears them after lesson 67.
- The project uses the existing SDD block. When a step slips, its date moves and no hours are added.

## To check before the step that needs it

- [ ] Step 2: check that the chosen name is free as a domain and on GitHub.
- [ ] Step 3: create a free Google Cloud key and note the real daily limits. They decide how many tests a day are possible.
- [ ] Step 3: write the rule for choosing sites, then choose the 60 and check that each has CrUX data.
- [ ] Step 4: read Google's terms on publishing PageSpeed results.
- [ ] Step 4: create the Resend account, and write a short privacy page.
- [ ] Step 6: create a Meta developer app, confirm Ilyas's number, and get the alert templates approved.
