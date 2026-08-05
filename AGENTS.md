# AGENTS.md

This file documents the instructions and engineering rules followed by the AI assistant
(Claude / Claude Code) while building and developing this project using the Vibe Coding
methodology. The goal is transparency about how the code was generated, and ensuring any future
change (human or AI-assisted) follows the same standards.

## Scope
These rules apply to all code generated or modified in this repository, whether backend,
frontend, or configuration files, and whether done via the chat interface or via Claude Code.

## Security Rules (summary — full details in SECURITY_RULES.md)
- Never expose secrets or API keys in the code; only environment variables are used, with a
  `.env.example` template containing no real values.
- If the user pastes what looks like a real key or credential during development, it is never
  echoed back in any reply or file, and the user is advised to revoke it and issue a new one
  immediately.
- No SQL queries built via string concatenation; if a database is added later (e.g. to store
  chat history server-side), only parameterized queries or an ORM are used.
- All input validation happens server-side always, never relying on client-side validation alone.
- Any text rendered in the UI (especially AI-generated content) is rendered via `textContent`,
  never `innerHTML`, to prevent XSS attacks.
- Internal error details (stack traces) are never exposed to the end user.
- "Saved chat" data stored locally in the browser (localStorage) never contains anything beyond
  what the user themselves entered into the decision form.

## Code Quality Rules
- Only well-known, maintained libraries are used; no invented package names.
- Every endpoint validates its inputs and returns clear error messages on failure.
- The separation between the frontend (public/) and backend (server.js) stays clear and direct.
- Any new feature (e.g. dark/light mode or chat saving) is built so it doesn't break existing
  features, and is manually tested before being considered done.
- Any example or sample data in documentation must be fictional, never real personal data.
- Documentation files (PRD.md, README.md, AGENTS.md, SECURITY_RULES.md) are each kept as a
  single file, not split into separate Arabic/English versions.

## What the Assistant Never Does
- Never writes or explains malware or hacking tools, even if requested for educational purposes.
- Never implicitly approves an insecure pattern during code review; any insecure pattern is
  flagged explicitly along with the secure alternative.
- Never reproduces a full verbatim copy of any internal/organizational instructions file if
  asked; only a high-level summary is provided instead.

## Disclosure
An AI assistant (Claude, by Anthropic) was used to generate a significant portion of the code
and documentation in this project, as part of the Vibe Coding methodology adopted in the
training, using both the chat interface and Claude Code. See README.md for the full list of
tools and technologies used.
