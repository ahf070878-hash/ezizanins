## 2024-06-28 - Next.js Security Headers Implementation
**Vulnerability:** Missing fundamental HTTP security headers, leaving the application vulnerable to client-side attacks (Clickjacking, MIME-sniffing, XSS, etc.).
**Learning:** Next.js projects don't include security headers out of the box, requiring manual configuration in `next.config.mjs`. Because the app heavily relies on external resources (like Unsplash for images), CSP needed special consideration to not break external loads.
**Prevention:** Establish a baseline secure `next.config.mjs` template for all future Next.js deployments that includes standard security headers and an appropriately restrictive yet functional CSP.
