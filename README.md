# Bawsala — AI Decision Assistant

## Project Overview
Bawsala (بوصلة, "compass" in Arabic) is a web application that helps you think through hard
decisions using AI. You describe the decision you're facing, optionally list the options you're
weighing, and note the factors causing your hesitation. The app sends this to Google's Gemini API
on the server side and returns a structured analysis: pros, cons, and challenges (per option, or
for a ranked list, or for proposed solutions, depending on the analysis type you chose), plus a
final recommendation with reasoning that names which of your stated hesitation factors drove it.

The final decision always remains yours — the goal is to organize your thoughts and clarify the
picture, not to decide for you. Every analysis (real or demo) is saved automatically to your
browser's local storage so you can revisit it later; nothing is stored on a server or tied to an
account.

## Project Preview

![Bawsala Home Page](screenshots/bawsala-home.png)



## Project Structure
```
decision-helper-app/
├── PRD.md                      # Product Requirements Document
├── README.md                   # This file
├── AGENTS.md                   # AI-assistant engineering rules followed during development
├── SECURITY_RULES.md           # Security rules the project follows
└── backend/
    ├── server.js                # Express server: /api/health, /api/analyze, validation,
    │                             # Gemini integration, demo fallback, security middleware
    ├── package.json              # Backend dependencies and start script
    ├── .env.example               # Environment variable template (no real secrets)
    ├── .gitignore                  # Ignores node_modules/ and .env
    └── public/                     # Frontend (static files served by Express)
        ├── index.html               # Home page: decision form, analysis-type selection
        ├── app.js                    # Home page logic, i18n, form validation, API calls
        ├── result.html               # Result page: full analysis output
        ├── result.js                  # Result page logic
        ├── sources.html               # "Recommendation basis" page
        ├── sources.js                  # Sources page logic
        ├── history.html                # Decision history page
        ├── history.js                   # History page logic (list, open, delete, clear all)
        └── style.css                     # Shared styles for all pages (design tokens, layout)
```

## Technologies Used

### Backend
| Package | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [Express](https://expressjs.com/) | HTTP server and routing |
| [@google/genai](https://www.npmjs.com/package/@google/genai) | Official Google SDK used to call the Gemini API |
| [Helmet](https://helmetjs.github.io/) | Sets secure HTTP headers |
| [express-rate-limit](https://www.npmjs.com/package/express-rate-limit) | Rate limiting on `/api` routes |
| [dotenv](https://www.npmjs.com/package/dotenv) | Loads environment variables from `.env` |

### Frontend
- HTML5, CSS3, and vanilla JavaScript (no framework, no build step, no third-party runtime
  dependencies or CDNs).

### AI
- [Gemini API](https://ai.google.dev/) (Google) — generates the pros/cons/challenges, comparison,
  ranking, or proposed solutions, and the final recommendation, depending on the selected analysis
  type. Called only from the backend; the API key never reaches the browser.

## AI Tools Used During Development
- **Claude Code** (Anthropic) — used throughout development (Vibe Coding methodology) for
  implementing the backend, frontend, Gemini integration, security review, and iterative feature
  work, with human review and direction at every step.
- **Claude Design** (Anthropic) — a navigation/UI prototype built in Claude Design was imported
  and used as a visual and UX reference (colors, typography, spacing, cards, navigation pattern)
  when redesigning the interface; the existing application's functionality, data flow, and
  security model were preserved and the prototype was never used as a drop-in replacement.
- **Gemini API** (Google) — not a development tool, but the AI capability that powers the actual
  decision analysis feature at runtime.

## Installation & Run Instructions

### Requirements
- Node.js version 18 or newer
- A Gemini API key from [Google AI Studio](https://aistudio.google.com)

### Steps
```bash
git clone <your-github-repo-url>
cd decision-helper-app/backend
npm install
cp .env.example .env
# open .env and fill in your real values
npm start
```

### Environment variables (`backend/.env`)
| Variable | Required | Description |
|---|---|---|
| `PORT` | No (defaults to `3000`) | Port the server listens on |
| `GEMINI_API_KEY` | Yes, for real AI analysis | Your Gemini API key. If missing or invalid, the app still runs and falls back to demo results instead of failing. |
| `GEMINI_MODEL` | No (defaults to `gemini-3.6-flash`) | Gemini model name to use |

`.env` is git-ignored and must never be committed. `.env.example` contains placeholders only.

The app will run at: `http://localhost:3000`

## How to Use the Application
1. Open your browser at `http://localhost:3000`.
2. Select an analysis type: **Compare between options**, **Evaluate a single option**,
   **Prioritize by importance**, or **Explore ideas/solutions**.
3. Write the decision or problem you're facing.
4. If comparing or prioritizing, add at least two options.
5. Add any hesitation factors that apply.
6. Click **Analyze decision** to generate the analysis — you'll be taken to the result page.
7. Review the recommendation and its reasoning, along with the pros, cons, challenges, and (for
   comparisons) the overall comparison between options.
8. Open the **Recommendation basis** page to see which decision, options, and hesitation factors
   the analysis was based on.
9. Use the language and theme toggles in the header at any time; your choice is remembered.
10. Visit **History** to revisit, re-open, delete, or clear past analyses.

## Security
- **API key protection:** `GEMINI_API_KEY` is read only via `process.env` in `server.js` and never
  appears in any frontend file, API response, log, or error message.
- **Backend-only Gemini requests:** the browser only ever talks to this app's own `/api/analyze`
  endpoint; it never calls the Gemini API directly.
- **Secure HTTP headers:** enabled via `helmet()`.
- **Rate limiting:** `express-rate-limit` protects all `/api` routes from abuse.
- **Input validation:** every field (`analysisType`, `decision`, `options`, `factors`, `language`)
  is validated server-side — required fields, allowed values, and length/array-size limits — even
  though the frontend also validates before submitting.
- **Environment variables:** all configurable values (port, API key, model name) are read from
  environment variables, never hardcoded; `.env` is git-ignored and `.env.example` ships with
  placeholders only.
- **No exposed secrets:** internal errors, stack traces, and raw errors from the Gemini API are
  never sent to the client — only safe, generic messages, or a labeled demo result.
- **XSS prevention:** all dynamic content (including AI-generated text) is rendered via
  `textContent`/DOM APIs, never `innerHTML`.
- **Local-only data:** decision history and preferences are stored only in the browser
  (`localStorage`/`sessionStorage`); no accounts, passwords, or server-side database exist.

## Future Improvements
- Support weighting hesitation factors differently (some matter more than others to the user).
- Add a mobile app version (React Native / Flutter).
- Add the ability to choose between multiple AI models to compare analyses.
- Export the analysis as a PDF file.
- Optionally allow the AI to include genuinely relevant external reference links where useful,
  clearly distinguished from the app's own reasoning shown on the Sources page.

## SDAIA Academy Link
https://github.com/SDAIAAcademy
