# SECURITY_RULES.md

## Complete Rules

### Secrets & Keys
- **Never expose secrets** — no API key or credential ever appears in source code, the frontend,
  error messages, or files committed to Git.
- **Never hardcode API keys** — always read them from environment variables.
- **Always use environment variables** for any configurable setting (keys, ports, environment,
  model names).
- **Never echo back a real key or credential** a user pastes during development — advise them to
  revoke it and issue a new one immediately instead of repeating it in any reply or file.
- Secrets are never stored in files committed to Git; `.env` must always be in `.gitignore`.

### Databases & Queries
- **Never generate insecure SQL** — any query built via string concatenation is forbidden; only
  parameterized queries or an ORM are used.
- Never trust user input as part of a query or system command without prior validation and
  sanitization.

### Input & Output Handling
- **Always validate user input** server-side, never relying on client-side validation alone,
  since client-side checks can be bypassed easily.
- **Always sanitize and encode output** to prevent XSS — any text rendered in the UI (especially
  AI-generated content) is rendered via `textContent`, never `innerHTML`.
- Limit input size and length (request body size, max field length) to prevent abuse.

### Passwords & Authentication
- **Never store passwords in plain text** — always hash them with bcrypt or Argon2 plus a salt.
- **Always enable CSRF protection** for any form or state-changing request.
- **Always use secure cookie flags** whenever sessions/login exist: `Secure`, `HttpOnly`,
  `SameSite`.
- Apply the principle of least privilege to any API key or service account — grant only the
  minimum permissions needed.

### Error Handling & Logging
- **Never reveal stack traces** to the end user — they are logged to the console/log only, while
  the user sees a general, understandable message.
- **Never log sensitive data** in log files (passwords, API keys, session tokens).

### Network & Infrastructure
- **Always enforce HTTPS** in production to encrypt traffic between the user and the server.
- **Always enable rate limiting** on any public endpoint, especially one that calls a paid AI
  API, to prevent abuse and simple denial-of-service attempts.
- **Always use secure HTTP headers** (e.g. via the Helmet library) to reduce the risk of common
  attacks.

### Libraries & Dependencies
- **Only use well-known, maintained libraries** — never invent package names that don't exist.
- **Keep dependencies updated and scan for known vulnerabilities** before use and after any
  update.

### Malicious Code & Review
- Never write or explain malware or hacking tools, even if requested for educational purposes.
- During code review, never silently pass an insecure pattern; flag it explicitly along with the
  secure alternative.

## How These Rules Apply to This Specific Project
- `GEMINI_API_KEY` is read only via `process.env` in `server.js`, never appears in any frontend
  file (public/), and `.env.example` contains only placeholder values.
- Validation of the decision text happens entirely server-side. The "options" field is optional;
  when the user does provide it, at least two options are required and validated server-side —
  when omitted, the decision is validated and analyzed on its own (yes/no analysis).
- Analysis results are rendered in the UI exclusively via `element.textContent`.
- The current version of the project has no passwords or account system; chat history is saved
  only locally in the user's browser (localStorage) and never sent to a server.
- `helmet` is enabled for security headers, and `express-rate-limit` is enabled on the analysis
  endpoint.
- No database queries exist in the current version (there is no database yet).

## Additional Items for Future Expansion (Out of Current Scope)
These items are **not required today** since the app runs locally with no user accounts, but
become necessary if the app is deployed publicly or an accounts/database system is added later:
- Enforce HTTPS on the actual deployed server.
- If accounts/login are added: enable CSRF protection, hash passwords with bcrypt/Argon2, and
  use secure cookie flags.
- If a database is added: use only parameterized queries or an ORM, plus regular backups.
