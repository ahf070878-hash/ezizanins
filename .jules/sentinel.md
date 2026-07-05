## 2026-07-05 - Missing Security Headers in Next.js App
**Vulnerability:** The application was missing basic security headers like Content-Security-Policy, X-Frame-Options, and Strict-Transport-Security in its configuration.
**Learning:** Next.js applications do not enable these by default. A CSP is particularly important but tricky when using tools like Framer Motion and inline styles.
**Prevention:** Always configure `next.config.mjs` with an `async headers()` section for new Next.js projects to enforce a baseline level of defense in depth against XSS and clickjacking.
