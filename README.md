# Bawsala — Decision Assistant

## Project Overview
"Bawsala" is a web application that helps you make hard decisions — whether you're weighing a
single choice (yes/no) or comparing two or more options. You write the decision you're facing,
the available options (optional), and the factors causing your hesitation, and the app (using
the Gemini API) analyzes it and returns:
- Pros and cons (per option if options are provided, or for the decision itself if not)
- Potential challenges or difficulties
- An overall comparison between the options (when options are provided)
- A final recommendation with reasoning, backed by supporting evidence — naming which
  hesitation factor(s) drove the recommendation, and including relevant external sources/links
  when genuinely useful

The final decision always remains yours; the goal is to organize your thoughts and clarify the
picture, not to decide for you.

## How It Works
The app is organized into distinct sections — decision, options, hesitation factors, and result
— that you can move between freely, not a fixed step-by-step form:
- **Decision:** write the decision you want to make (e.g. "Should I accept this job offer?", or
  "Should I study Data Science or Cybersecurity?").
- **Options (optional):** list the available options if you're comparing two or more; skip this
  if you're deciding on a single choice.
- **Hesitation factors:** write or select the factors causing your hesitation (e.g. salary, job
  opportunities, difficulty of study, personal interests, remote work possibility).
- **Result:** the AI analyzes the information and displays the full results whenever you're
  ready.

## Project Structure
```
decision-assistant/
├── PRD.md                                # Product Requirements Document
├── README.md                             # This file
├── AGENTS.md                             # AI assistant engineering rules used during dev
├── SECURITY_RULES.md                     # Security rules followed
├── .gitignore
└── backend/
    ├── server.js              # Express server + /api/analyze endpoint
    ├── package.json
    ├── .env.example           # Environment variable template (no real secrets)
    └── public/                # Frontend
        ├── index.html
        ├── style.css
        └── app.js
```

## Technologies & AI Tools Used
- **Backend:** Node.js, Express, Helmet, CORS, express-rate-limit, dotenv
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla, no framework)
- **AI:** Gemini API (Google) for analyzing the decision/options and generating pros/cons/
  challenges/comparison/recommendation
- **Local storage:** Chat history (past decisions and analyses) is saved in the user's browser
  (no account or login required)
- **Development methodology:** Vibe Coding — the project was built in collaboration with Claude
  (Anthropic), with human review and direction at every step, using Claude Code for the actual
  implementation.

## Installation & Run Instructions
### Requirements
- Node.js version 18 or newer
- A Gemini API key from [Google AI Studio](https://aistudio.google.com)

### Steps
```bash
git clone <your-github-repo-url>
cd decision-assistant/backend
npm install
cp .env.example .env
# open .env and add your real Gemini API key
npm start
```
The app will run at: `http://localhost:3000`

## How to Use the Application
1. Open your browser at `http://localhost:3000`.
2. Write the decision you're hesitating about.
3. Optionally add the available options (two or more) if you're comparing choices.
4. Add your hesitation factors.
5. Click the analyze button whenever you're ready — you can move between sections in any order
   beforehand.
6. Review the results: pros/cons/challenges, a comparison (if options were provided), and a
   final recommendation backed by supporting evidence.
7. Use the dark/light mode toggle as you prefer, and revisit your saved chat history anytime.

## Future Improvements
- Support weighting hesitation factors differently (some matter more than others to the user).
- Add a mobile app version (React Native / Flutter).
- Add the ability to choose between multiple AI models to compare analyses.
- Export the analysis as a PDF file.

## SDAIA Academy Link
https://github.com/SDAIAAcademy
