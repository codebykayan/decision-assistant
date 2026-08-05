# Product Requirements Document (PRD)

## Project Name
Bawsala — Decision Assistant

## Problem Statement
Many people face daily or life-changing decisions (career, personal, simple financial choices)
that leave them hesitant, and struggle to objectively organize their thoughts about the pros and
cons due to emotional bias or lack of time. There is no simple, fast tool that takes the specific
decision and the specific reason for hesitation, and returns a structured analysis that helps the
user see the full picture before deciding for themselves.

## Target Users
- Anyone facing a life or career decision who needs a quick, neutral outside perspective.
- Students and employees hesitating between two options (e.g. accepting a job offer, changing
  majors, relocating to another city).
- People who want to "unload" their conflicting thoughts and organize them in writing before
  deciding.

## Objectives
1. Let the user enter their decision and reason for hesitation in under a minute.
2. Provide an objective analysis (pros and cons) based specifically on the user's own context,
   not generic advice.
3. Provide a brief, practical piece of advice that directly accounts for the stated reason for
   hesitation.
4. Preserve the privacy and security of user data during processing.

## Main Features
- Simple input form: a "decision" field, an *optional* "options" field (two or more), and a list
  of "hesitation factors".
  - Example flow (with options): user writes the decision (e.g. "Should I study Data Science or
    Cybersecurity?"), lists the options (e.g. Data Science, Cybersecurity), then selects/writes
    the hesitation factors (e.g. salary, job opportunities, difficulty of study, personal
    interests, remote work possibility).
  - Example flow (without options): user writes a single yes/no decision (e.g. "Should I accept
    this job offer?") and hesitation factors, without listing any alternative options.
- Four selectable analysis types, chosen by the user before running the analysis:
  1. **Compare between options** — the existing with-options flow (pros/cons/challenges per
     option, overall comparison, final recommendation).
  2. **Evaluate a single option** — the existing without-options flow (pros/cons/challenges of
     the single decision as stated, final recommendation).
  3. **Prioritize by importance** — user lists several items (options, tasks, or choices)
     instead of a single decision; the app ranks them by priority based on the stated
     hesitation factors, with reasoning for the ranking.
  4. **Explore ideas/solutions** — user describes a problem or goal without a specific decision
     or fixed options; the app proposes several possible solutions/options to consider, each
     with brief pros/cons.
  - All four types share the same hesitation-factors input and the same evidence-backed
    recommendation described below.
- AI-powered analysis (Gemini API):
  - If options are provided: returns, per option, pros, cons, and potential challenges, plus an
    overall comparison and a final recommendation with reasoning.
  - If no options are provided: returns pros and cons of the single decision as stated (a
    yes/no analysis), plus potential challenges and a final recommendation with reasoning.
  - In both cases, the app makes clear the final decision remains the user's.
  - The recommendation is backed by supporting evidence: it names which specific hesitation
    factor(s) drove the recommendation, and — when the topic calls for it — includes relevant
    external sources/links (not forced into every result, only when genuinely useful).
- A compass mascot/illustration as a secondary visual element alongside the compass logo —
  an original, hand-designed SVG illustration (not a stock or third-party image), to keep the
  interface lively per the design direction.
- The interface is not a single-page questionnaire: it's organized into distinct sections
  (decision, options, hesitation factors, result) that the user can navigate freely rather than
  being forced through a fixed step-by-step sequence.
- Interface with a language toggle button (Arabic/English) that switches both direction
  (RTL/LTR) and text.
- A visual representation of "balancing" the options.
- Input validation and clear error handling for the user.
- Server protection against abuse via rate limiting.
- A persistent note in the interface that the recommendation is advisory only, and the final
  decision belongs to the user.
- A toggle between Dark Mode and Light Mode.
- Ability to save the chat (history of past decisions and analyses) for later reference.

## Success Criteria
- The user can get a full analysis (pros, cons, and challenges — plus an overall comparison and
  final recommendation when options are provided) within a short time (roughly 15-20 seconds on
  average), while prioritizing analysis quality and genuine relevance to the user's context over
  raw speed whenever the two are in tension.
- The analysis is genuinely tied to the specific decision and reason entered (not repeated
  generic text).
- No API key or sensitive data is ever exposed in the frontend or source code.
- The app runs locally without errors after following the README installation steps.
- Language switching works without a page reload and preserves entered data.
- The app passes every point in SECURITY_RULES.md during code review.
