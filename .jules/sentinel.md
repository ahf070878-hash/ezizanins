## 2024-05-24 - Missing Security Headers in Next.js
**Vulnerability:** The application was missing basic defense-in-depth security headers like Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.
**Learning:** By default, Next.js does not configure these headers. It relies on the developer to explicitly define them in next.config.mjs.
**Prevention:** Always ensure a standard set of security headers is defined in next.config.mjs for all Next.js projects to mitigate common vulnerabilities like clickjacking, MIME-sniffing, and downgrade attacks.
