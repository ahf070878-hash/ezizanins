## 2024-03-20 - Add Next.js Security Headers

**Vulnerability:** The Next.js application lacked essential security headers such as `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`, and `Referrer-Policy`. Without these, the application was more susceptible to XSS, clickjacking, MIME sniffing, and insecure connections.

**Learning:** Next.js uses `next.config.mjs` to define custom headers. A CSP was required to be set specifically for Next.js features, restricting `default-src` while adding `img-src` specifically for required external domains like `https://images.unsplash.com`.

**Prevention:** Always implement standard security headers in `next.config.mjs` or `next.config.js` when setting up a new Next.js project. For CSP, strictly define sources, ensuring any required external sources like specific CDNs or image hosts are explicitly listed.
