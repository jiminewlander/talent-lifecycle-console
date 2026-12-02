# Talent Lifecycle Console: MVP Overview

December 2, 2026

The MVP is a working, clickable prototype of the workforce tool, live at [jiminewlander.github.io/talent-lifecycle-console](https://jiminewlander.github.io/talent-lifecycle-console/) with source in the [talent-lifecycle-console repository](https://github.com/jiminewlander/talent-lifecycle-console). It runs on made-up data and shows how staffing plans, an applicant pool, role matching and career tracks fit together in one place, so the tiger team can react to something real before anything is built in DoD365.

## What it does

Five tabs cover the tool from hiring through departure, and each one answers a piece of the tiger team's charter.

| Tab | What a user can do | Tiger team element it serves |
| --- | --- | --- |
| Overview | See executable capacity against funded and proposed work, rolled up branch to division to directorate; work the supervisor inbox; see the largest skill gaps and average career-plan completion | Staffing plans tied to execution; realistic view of executable workload |
| Staffing plan | Add or remove work lines (project, funding, funded or proposed, primary skill, FTE); set protected development time, which lowers capacity everywhere; check skill coverage | Supervisors own and update staffing plans; time built in for development |
| Roles & matching | Add a role from a position description; see current staff and past applicants ranked by skill match with gaps shown; flag an applicant so the supervisor invites them to apply to a new announcement; set a role as an employee's target | Hiring priorities; refilling future positions from past candidates |
| Talent pool | Add an applicant with resume and interview transcript; draft a skills profile with evidence; record consent and a retain-until date | Capturing resumes and interviews; recruitment pipeline |
| Career tracks | Set a target role, see the skill gaps, build a development plan, and move items from planned to in progress to done | Workforce development; metrics on progress |

Matching only uses past applicants who consented to future consideration and are inside their retention window; the page shows how many were left out and why.

## How it runs

The same single page runs two ways. On GitHub Pages it is a self-contained public demo; opened inside Claude, it gains shared data and AI drafting.

| | GitHub Pages (public demo) | Claude version (private) |
| --- | --- | --- |
| Link | [jiminewlander.github.io/talent-lifecycle-console](https://jiminewlander.github.io/talent-lifecycle-console/) | claude.ai artifact, visible only to people the owner shares it with |
| Where data lives | That viewer's browser only; nobody else sees their changes | A shared database attached to the page; every viewer sees the same records |
| Reset | **Reset demo data** button restores the examples | Records are changed or deleted in the page |
| Skills profiles | Drafted by keyword matching against the skills list | Drafted by Claude from the resume and transcript, with a line of evidence per skill |
| Match explanations and plan suggestions | Not available | Claude explains a match, drafts an invitation-to-apply note and suggests development items |
| Best for | Showing anyone the workflow with no sign-in | Trying the AI steps the DoD365 build would add |

The code is plain HTML and JavaScript with no build step: `index.html` is the app and `seed.js` holds the example data. Pushing to the `main` branch republishes the Pages site.

## Example data

The demo models a fictional Applied Sciences Directorate with two divisions and four branches. It has 10 staff, 10 work lines, 4 roles, 6 past applicants and 2 supervisor flags. Every branch is deliberately over capacity, so the tool has a real problem to show.

| Branch | Executable capacity (FTE) | Funded work (FTE) | Proposed work (FTE) |
| --- | --- | --- | --- |
| RF Sensing | 2.7 | 4.0 | 1.5 |
| Autonomy | 2.5 | 3.0 | 1.0 |
| Advanced Materials | 1.8 | 2.5 | 0 |
| Propulsion | 1.8 | 2.0 | 1.0 |
| **Directorate total** | **8.8** | **11.5** | **3.5** |

Capacity already removes 10% protected development time. The directorate is 2.7 FTE short on funded work before any proposal wins, which is the signal that drives the four roles.

Of the 6 past applicants, one gave no consent to future roles and one is past the retention date, so matching uses 4. The closest match for the open cognitive radar role scores 88%, and one current employee already has that role as a career-track target.

## Five-minute demo

This walk-through follows one shortfall from the staffing plan to a hire and a career plan. Use the GitHub Pages link and press **Reset demo data** first.

1. **Overview:** point to the directorate running 2.7 FTE short on funded work, then to RF Sensing as the worst branch.
2. **Staffing plan:** change protected development time from 10% to 15% and save. Every capacity number drops, showing the cost of protecting development time.
3. **Roles & matching:** open *Research Engineer, Cognitive Radar*. Show the past applicant at 88% and the note on how many applicants were left out for consent or retention. Click **Flag for supervisor**.
4. **Overview:** the flag now sits in the supervisor inbox. Move it to *Invited to apply*.
5. **Talent pool:** open the flagged applicant to show the resume, interview highlights and the evidence behind each skill.
6. **Career tracks:** open the employee targeting the same role. Show the skill gaps, then mark a plan item done to move the progress bar.

Close on the point that one set of records feeds staffing, hiring and development, and that a person makes every decision.

## Limits and next step

The MVP is a way to agree on requirements and show the workflow, not a system anyone should put real data into.

- **Not accredited.** It runs on GitHub and claude.ai, outside DoD365, with no authority to operate. Real applicant, employee or CUI data must never be entered.
- **Public.** The repository and Pages site are visible to anyone. They name no real lab or person; keep it that way, and check whether your lab expects a public release review for posting work-related material.
- **No sign-in or roles.** Everyone sees and can edit every record (on Pages, in their own browser copy); there is no separate supervisor, HR or employee view.
- **No real connections.** Nothing loads from DCPDS, USA Staffing, Teams or a learning system, and no notifications are sent.
- **Simple matching.** The score averages how much of each required skill level a person meets; it does not weigh skills or experience.
- **Fixed organization and skills list.** Branches and the 14 skills are set in the code.

The next step is the [DoD365 build plan](dod365-build-plan.md), which carries these five capabilities into Power Platform and Dataverse after the privacy and records review.
