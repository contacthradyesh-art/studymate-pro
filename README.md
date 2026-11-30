# Lakshya — Study Command Center

Lakshya is a mobile-first, offline-first study planner for UPSSSC PET, SSC CHSL and UP Police Constable preparation.

## Open the app
The application is a static PWA served from `index.html`. It can be deployed on Vercel or GitHub Pages. No API key or account is required for the local study workflow.

## Current working modules
- Daily command dashboard with a deterministic, maximum-three-block study suggestion.
- Exam selection and editable personal study constraints.
- Concept academy with add-concept flow.
- Question attempt log with stable question identity (same normalized question text maps to the same item).
- Confidence and error-class tracking.
- Evidence view that distinguishes insufficient evidence from ready.
- Recall queue with Again / Hard / Good / Easy scheduling.
- Mock scheduling, score entry and analysis completion tracking.
- 12-week study activity heatmap.
- Focus timer (50/10) and session logging.
- JSON backup export and validated restore.
- Installable app shell and offline service-worker cache.

## Important limitations
This is the first runnable MVP, not the full ultimate roadmap:
- Revision intervals currently use a transparent interval heuristic; this is **not yet the FSRS algorithm**.
- Exam blueprints are intentionally unverified and do not include hardcoded marking rules.
- No remote AI, cloud sync, official PYQ bank, section-locked full CBT mock, encrypted backup, or native OS-wide focus blocking is included yet.
- Data is stored in the current browser/device. Export a backup before changing browser or clearing site data.
- A mastery status requires multiple evidence gates. It is not a predicted exam score.

## Run / deploy
Serve the repository root as a static site. On Vercel, use the Other framework preset, no build command, and the repository root as the output directory.

## Product architecture
See:
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Implementation status](docs/IMPLEMENTATION_STATUS.md)
- [User guide](docs/USER_GUIDE.md)
