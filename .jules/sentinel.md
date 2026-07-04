## 2024-07-04 - [Configured Content Security Policy for Next.js App Router]
**Vulnerability:** Missing security headers, including CSP, leaving the app vulnerable to XSS and clickjacking.
**Learning:** Next.js App Router requires specific CSP directives for dev mode (`ws:`/`wss:`) and Framer Motion (`unsafe-inline`/`unsafe-eval`).
**Prevention:** Always implement a baseline CSP in `next.config.mjs`, ensuring necessary exceptions for framework tools and external assets (like Unsplash).
