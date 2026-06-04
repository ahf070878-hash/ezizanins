## 2026-06-04 - [Security Headers Added]
**Vulnerability:** Missing standard HTTP security headers.
**Learning:** Added X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy to next.config.mjs to improve baseline security posture against clickjacking, MIME sniffing, and restricting access to browser features.
**Prevention:** Next time when initializing a NextJS application, always add standard HTTP security headers inside next.config.js / mjs.
