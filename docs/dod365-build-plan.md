# Talent Lifecycle Console: DoD365 Build Plan

December 2, 2026

## Purpose and scope

Rebuild the Talent Lifecycle Console prototype inside DoD365 with Power Platform, so supervisors can run staffing plans, the applicant pool, role matching and career tracks on approved systems with real data. The recommended path is a four-phase build over about 9 to 12 months, starting with a single-division pilot.

The [prototype](https://jiminewlander.github.io/talent-lifecycle-console/) ([overview](mvp-overview.md)) used synthetic data to show the workflow from hiring through departure. It proved five things are worth building:

- **Staffing plans tied to execution:** work lines with FTE, funding and primary skill, rolled up from branch to division to directorate against capacity after protected development time.
- **Applicant pool:** resumes and interview transcripts turned into skills profiles with evidence, kept only with consent and inside a retention window.
- **Role matching:** open and future roles scored against current staff and eligible past applicants, with a supervisor flag that leads to an invitation to apply to a new announcement.
- **Career tracks:** a target role, its skill gaps and a development plan for each person, with progress tracked.
- **Metrics:** capacity against funded and proposed work, skill gaps, pipeline status and plan completion.

**In scope:** the five capabilities above for federal civilian employees and applicants, in the DoD365 tenant, with AI that drafts and explains but never decides.

**Out of scope for now:** writing back to systems of record (DCPDS, USA Staffing), military and contractor personnel, classified program assignments, automated ranking that replaces a hiring panel, and pay or performance decisions.

## Target architecture

Each part of the prototype maps to a standard DoD365 component, so the build needs no custom servers. Dataverse holds every record; Power Automate moves data in and calls AI; people work in a Power Apps app, Teams and Power BI.

![Target architecture: five data sources feed Power Automate and an AI drafting step, which write to Dataverse; people work in a Power Apps app, Teams and Power BI, all inside the DoD365 tenant](img/target-architecture.png)

Data flows left to right: exports and documents come in, flows draft and score them, and Dataverse feeds the three places people work.

| Prototype feature | DoD365 component |
| --- | --- |
| Overview metrics | Power BI report on Dataverse, embedded in Teams |
| Staffing plan | Model-driven Power App, Work Line and Org Unit tables |
| Roles and matching | Power App views; match score as a Dataverse calculated column |
| Talent pool | Power App plus SharePoint document library for resumes and transcripts |
| Career tracks | Canvas app tab in Teams for employees; model-driven view for supervisors |
| Supervisor inbox | Teams adaptive cards and Outlook tasks from Power Automate |
| AI drafting | Copilot Studio or AI Builder prompt, or Azure OpenAI in Azure Government |

## Data model

Nine main Dataverse tables and two link tables carry the whole tool; the prototype's five data collections map onto them. Every person-level table links to an Org Unit row, so any number rolls up from branch to division to directorate without extra work.

| Table | What one row is | Key columns | Fed from |
| --- | --- | --- | --- |
| Org Unit | A branch, division or directorate | Name, level, parent unit, supervisor | Manual setup, then org chart updates |
| Skill | One entry in the skills vocabulary | Name, family, level definitions 1 to 4, occupational series | Tiger team, mapped to existing competency models |
| Employee | A federal civilian on board | Org unit, series, grade, FTE, supervisor flag, target role, onboard date, retirement eligibility date | Monthly DCPDS export, read only |
| Employee Skill | One skill held by one person | Employee, skill, level, evidence, source (self, supervisor, AI draft), validated by, validated on | Employee and supervisor entry, AI draft |
| Work Line | One effort in the execution plan | Org unit, project, funding source, funded or proposed, primary skill, FTE needed, start, end | Supervisors; later the program or financial system |
| Role | An open or future position | Org unit, title, series, grade, status, need-by date, driver, required skills (child table) | Supervisors, from the staffing plan |
| Applicant | One person who applied | Announcement, applied date, source, consent to future roles, retain-until date, outcome, summary | USA Staffing export plus intake form |
| Applicant Document | A resume or interview transcript | Applicant, type, file in SharePoint, AI extraction status | Upload, Teams transcript |
| Development Item | One step in a career plan | Employee, type, skill built, hours, target date, status, completion evidence | Employee and supervisor; LMS completions |

Two link tables complete it: **Role Skill** (required skill and level for each role) and **Match Flag** (role, applicant, score, status from supervisor notified to closed, who acted and when). A plain-language summary is kept on every AI-drafted row so a reviewer can see what was inferred.

Open question: whether the tiger team adopts an existing DoD or service competency model as the skills vocabulary or builds a lab-specific list of about 40 to 60 skills.

## Core workflows

Eight Power Automate flows do the work the prototype did in the browser. Each one ends with a person deciding, and each writes who acted and when to the record.

| Flow | Trigger | What it does | Who acts |
| --- | --- | --- | --- |
| Applicant intake | Resume or transcript added to the intake library | Sends text to the AI extraction step, writes a draft skills profile marked unvalidated | HR specialist reviews and corrects, then validates |
| Interview transcript capture | Teams interview meeting ends, with consent recorded | Copies the transcript to the applicant's folder through Microsoft Graph and starts intake | Panel chair confirms the transcript is complete |
| Role match | Role saved or its required skills change; nightly for planned roles | Scores eligible applicants and current staff, writes the top matches above a set threshold | Hiring supervisor reviews in the app |
| Supervisor notification | Match Flag created | Posts a Teams adaptive card and an Outlook task with the match, its evidence and the announcement link | Supervisor marks invited, declined or not a fit |
| Pool retention sweep | Weekly | Hides applicants past their retain-until date or without consent from matching; queues them for disposal per the records schedule | Records liaison approves disposal |
| Staffing plan reminder | Quarterly, and when a work line passes its end date | Asks each supervisor to confirm or update their branch lines | Branch supervisor |
| Development plan update | Item marked done, or LMS completion arrives | Updates plan progress; asks the supervisor whether the skill level should rise | Supervisor validates the new level |
| Systems of record refresh | Monthly file drop | Loads DCPDS and USA Staffing exports; flags arrivals, departures and grade changes | Data steward resolves exceptions |

Notifications go to Teams and Outlook only. Contacting an applicant stays a human action, outside the tool, using the standard invitation-to-apply language HR approves.

## AI components

AI drafts three things and explains one; the match score itself is plain arithmetic in Dataverse, so anyone can see why a person ranked where they did. Which AI service carries the drafting depends on what your DoD365 tenant has switched on, so the build keeps the AI step behind one flow that can be swapped.

| AI task | What it produces | First choice | Fallback |
| --- | --- | --- | --- |
| Skills extraction | Skills, levels 1 to 4, a line of evidence each, education, interview highlights | Copilot Studio prompt or AI Builder prompt, once enabled in the tenant | Azure OpenAI in Azure Government, called from a flow |
| Role requirements | Required skills and levels drafted from a position description | Same as above | Supervisor picks skills from the vocabulary by hand |
| Development plan | 3 to 6 plan items tied to the skill gaps | Same as above | Supervisor builds the plan from a course catalog list |
| Match explanation | Strengths, gaps to probe, a draft invitation-to-apply note | Microsoft 365 Copilot in Teams, grounded on the match record | Template text filled from the match record |
| Match score | Percent of each required skill level met, averaged | Dataverse calculated column or Power Fx, no AI | Not needed |

Guardrails built in, carried over from the prototype:

- Prompts limit the AI to job-related evidence and tell it to ignore age, sex, race, religion, national origin, disability, family status and school prestige.
- Skills map only to the approved vocabulary; anything else is dropped.
- Every AI-drafted row is marked unvalidated until a named person accepts or edits it.
- No AI output contacts anyone, changes a status or removes a candidate.
- Prompts, model version and the reviewer's changes are logged, so the agency can test for adverse impact by group each quarter.

To confirm with your tenant admins: whether Copilot Studio, AI Builder prompts and Microsoft 365 Copilot are available in your DoD365 environment, and whether your component allows Azure OpenAI in Azure Government for personnel data.

## Security, privacy, records and compliance

The MVP can skip the AI governance board, but no real applicant or employee data can enter the tool until the privacy, records and security items marked "Pilot" below are done. Staying inside DoD365 handles most of the hosting question; the open work is about what the data is used for.

| Item | What it requires | Office | Needed before |
| --- | --- | --- | --- |
| Hosting boundary | Build only in the DoD365 tenant's Power Platform environments; no copies to personal or commercial cloud | Tenant admins, Cyber/ISSM | Pilot |
| App registration and governance | Register the solution with the Power Platform Center of Excellence or equivalent; use a managed environment with data loss prevention policies blocking non-DoD connectors | Tenant admins | Pilot |
| Privacy Act coverage | Confirm applicant records fall under OPM/GOVT-5 and employee records under OPM/GOVT-1, and that reuse for future roles is a permitted routine use | Privacy Officer, General Counsel | Pilot |
| Privacy Impact Assessment | Complete a DD Form 2930 for the new collection and AI processing | Privacy Officer | Pilot |
| Consent and notice | Add a consent line to applicant intake for future consideration; add a recording notice to interview invitations | HR, General Counsel | Pilot |
| Records retention | Map each table to the General Records Schedule (GRS 2.1 for applicant records) and set disposal dates | Records Officer | Pilot |
| Interview recording | Decide whether transcripts are records of the hiring action, who may view them, and how long they stay | HR, General Counsel, Records Officer | Pilot |
| Labor relations | Notify the union if bargaining-unit employees' development plans or supervisor duties change | Labor Relations | Pilot |
| Access control | Supervisors see their own unit; HR sees applicants; employees see and correct their own profile | App team, HR | Pilot |
| AI use-case review | List the tool in the agency AI inventory and complete the risk steps OMB M-25-21 sets for high-impact AI used in employment | Chief AI Officer office | Production |
| Adverse impact testing | Quarterly check of match and selection rates by group | HR, EEO office | Production |
| Section 508 | Accessibility check of the app and notifications | App team | Production |

## Phased delivery plan

Four phases take the tool from approvals to a directorate-wide rollout in about 12 months, with a go or no-go gate between each. The prototype stays the demo and test bed until phase 2 starts.

![Delivery roadmap: Foundations (months 1 to 2), Pilot build (months 3 to 5), Pilot run (months 6 to 8), Rollout (months 9 to 12), with Gate 1 (PIA signed, data access set), Gate 2 (flows pass on test data) and Gate 3 (supervisors keep plans current)](img/delivery-roadmap.png)

Gate 1 is the one that cannot move: real applicant or employee data stays out until the privacy assessment is signed and access rules are set. Phase 1 builds and tests on the synthetic data from the prototype, so it can start while Gate 1 paperwork finishes.

## Team, licensing and effort

A core team of about 2.5 FTE, plus part-time help from five offices, can have the pilot running in about 5 months. The figures below are planning estimates to refine once the developer and licensing picture is confirmed.

| Role | Who | Time |
| --- | --- | --- |
| Product owner | Your supervisor or a tiger team member | 20% |
| Power Platform developer | In-house citizen developer or contractor | 1.0 FTE, 1.5 in phase 3 |
| Data steward | HR or personnel office analyst | 50% |
| HR and hiring subject matter expert | Servicing personnel office | 20% |
| Change and training lead | Tiger team member | 20% in phases 2 to 4 |
| Privacy, records, legal, labor, ISSM | Their own offices | A few hours a month each |
| Pilot supervisors | 3 to 5 branch chiefs in one division | 1 to 2 hours a week during the pilot |

**Licensing.** Dataverse, premium connectors and model-driven apps need Power Apps Premium (per user) or per-app licenses for everyone who uses the app. Two cheaper routes for the pilot:

- Build in Dataverse for Teams, included with most Microsoft 365 licenses, if the pilot stays inside one Team and under its storage limit. It moves to full Dataverse later without a rebuild of the tables.
- Buy per-app licenses for pilot supervisors and HR only; employees view their own career track through Teams.

Microsoft 365 Copilot is licensed per user and only the match explanation needs it. Copilot Studio and AI Builder bill by capacity or messages, so the extraction volume (applicants a year times two documents) sets their cost.

Open question: how many supervisors and HR staff will use the tool at full rollout across the directorate.

## Risks and open questions

The biggest risk is supervisors not keeping their plans current; every other risk has a clear owner and a fallback.

| Risk | Effect if it happens | Mitigation |
| --- | --- | --- |
| Supervisors treat plan upkeep as extra paperwork | Capacity and gap numbers go stale and leaders stop trusting them | Quarterly prompt takes under 15 minutes; tie upkeep to the supervisory standards the tiger team is writing; show supervisors their own payoff first (hiring priority, funding decisions) |
| Privacy or legal review rules out reusing past applicants | The applicant-pool half of matching cannot launch | Launch internal matching and career tracks first; collect consent on new applicants from day one so the pool builds lawfully |
| AI services not enabled in the DoD365 tenant | No automated drafting of skills or plans | Manual entry from the skills vocabulary works without AI; swap in the AI step when enabled |
| Premium licensing not funded | Full Dataverse app cannot be deployed | Pilot in Dataverse for Teams or with per-app licenses for a small user group |
| No developer capacity | Build stalls after the pilot | Name a developer before phase 1; budget contractor support as the fallback |
| Skills ratings inconsistent across branches | Matches and gaps mislead | One shared vocabulary with level definitions; supervisor validation; calibration session per division |
| Union or employee concerns about AI profiles | Delay or loss of trust | Brief labor relations early; employees see and correct their own profile; AI never decides |

Open questions for the tiger team:

- Which skills vocabulary: an existing competency model or a lab-specific list?
- Is Envision Palantir Foundry, and should it hold the reporting layer instead of Power BI?
- Can DCPDS and USA Staffing provide scheduled exports, or only manual pulls?
- Which division pilots first, and who are its 3 to 5 supervisors?
- Who owns the tool after the tiger team ends?

## Next 30 days

Six actions get phase 0 started; none needs funding yet.

- [ ] Demo the prototype to the tiger team and agree on the five capabilities and the pilot division
- [ ] Ask tenant admins which Power Platform environments, licenses and AI services (Copilot Studio, AI Builder, Microsoft 365 Copilot, Azure OpenAI) exist in the DoD365 tenant
- [ ] Meet the Privacy Officer and Records Officer on applicant reuse, consent wording, the PIA and retention schedules
- [ ] Ask the personnel office whether DCPDS and USA Staffing exports can be scheduled, and in what format
- [ ] Pick the skills vocabulary and draft level definitions for one division
- [ ] Name the product owner and a Power Platform developer for phase 1
