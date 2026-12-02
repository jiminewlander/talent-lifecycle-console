# Talent Lifecycle Console

A clickable prototype of a workforce tool that follows a research organization's people from hiring through departure. It ties staffing plans to execution, keeps an applicant pool for future roles, matches people to roles, and tracks career development.

**Live demo:** https://jiminewlander.github.io/talent-lifecycle-console/

**Documents:** [MVP overview](docs/mvp-overview.md) · [DoD365 build plan](docs/dod365-build-plan.md)

**All data is synthetic.** The organization, staff and applicants are fictional. Do not enter real applicant, employee or controlled information.

## What it shows

| Tab | What it does |
|---|---|
| Overview | Executable capacity against funded and proposed work, rolled up branch → division → directorate; supervisor inbox; largest skill gaps; career-plan completion |
| Staffing plan | Work lines (project, funding, primary skill, FTE) per branch; protected development time setting; skill coverage table |
| Roles & matching | Open and planned roles matched against current staff and past applicants who consented to future consideration and are within the retention window; "Flag for supervisor" starts an invite-to-apply workflow |
| Talent pool | Applicant resumes, interview transcripts and evidence-backed skills profiles |
| Career tracks | Target role per person, skill gaps, and a development plan with status tracking |

## How it runs

- **On GitHub Pages:** a static page. Changes are kept in your browser's local storage; **Reset demo data** restores the examples. Skills profiles are drafted by keyword matching.
- **Inside Claude (claude.ai artifact):** the same page uses a shared database and Claude to draft skills profiles from resumes and transcripts, explain matches, and suggest development plans.

## Files

- `index.html`: the app (no build step)
- `seed.js`: the synthetic example data

## Path to production

This is a requirements and demo vehicle, not an accredited system. A production version would run inside an approved environment (for example Power Platform/Dataverse with Copilot Studio in DoD365), go through privacy review for applicant records, and keep a human decision-maker on every hiring and development action.
