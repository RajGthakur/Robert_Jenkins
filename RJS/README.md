# Robert Jenkins Growth Studio — Landing Page

Responsive React + Vite landing page for **Robert Jenkins Growth Studio**, built with semantic HTML5, mobile-first CSS Modules, accessible form validation, and a registration endpoint (`POST /api/register`).

## Project & Component Structure

- `index.html` — Document metadata, favicon (`/brand/logo.svg`), and root mount.
- `public/brand/` — Original vector brand assets (`logo.svg`, `growth.svg`).
- `src/data/landingContent.js` — Centralized copy, navigation links, approach steps, growth focus options, `VALIDATION_LIMITS`, `VALIDATION_MESSAGES`, and `REGISTRATION_FIELDS` (single source of truth, no duplicated markup or magic constants).
- `src/styles/tokens.css` & `src/styles/base.css` — Design tokens (`#17332F`, `#216B55`, `#F5F3EA`, `#DDEDE3`, `#E8B76A`, `#53665F`), spacing scale, typography, and minimal base reset without global component overrides.
- `src/utils/validation.js` — Pure validation helpers for `name` (2–100 chars, Unicode letters and name punctuation), `email` (valid format, max 254 chars), `focus`, and `consent`.
- `src/components/Header/` — Skip-to-content link, brand mark, and responsive primary `<nav>`.
- `src/components/Hero/` — Eyebrow, `<h1>` headline, value proposition, CTA, and `/brand/growth.svg` illustration with explicit dimensions.
- `src/components/Approach/` — Ordered 3-step methodology (`01 Discover`, `02 Plan`, `03 Improve`).
- `src/components/Audience/` — Target audience callout card.
- `src/components/RegistrationForm/` — Controlled React form with reusable `FormField` wrapper, `blur`/`submit` validation, `aria-invalid`, dynamic `aria-describedby`, focus routing to the first invalid field, `role="status"` / `role="alert"` announcements, and `POST /api/register` integration (retains inputs on network or `5xx` service errors).
- `src/components/Footer/` — Studio footer landmark.
- `api/register.js` & `vercel.json` — Same-origin Vercel serverless handler and Vite build configuration.
- `REGISTRATION_API/` — Local Python 3.10+ development API (`server.py`, `README_SETUP.md`).
- `QA_TEST_CASES.csv` & `QA_EVIDENCE/` — QA test matrix, viewport screenshots, and Lighthouse mobile report.

## Dependencies

- React `^18.3.1` & React DOM `^18.3.1`
- Vite `^6.4.0`
- Python `3.10+` (for `REGISTRATION_API/server.py`, zero third-party Python dependencies)

## Responsive Layout

- Mobile-first CSS Modules reflowing cleanly across `320px`, `390px`, `768px`, and `1440px` (`min(100% - 2.5rem, 1200px)` container: `20px` mobile gutters, `120px` side margins at `1440px`).

## Local Development Commands

1. **Start the local Python registration API** (in `REGISTRATION_API/`):
   ```bash
   python3 server.py
   ```
   Runs on `http://127.0.0.1:8765`.

2. **Install dependencies and start Vite dev server** (in the `RJS/` root):
   ```bash
   npm install
   npm run dev
   ```
   Vite proxies `/api/*` requests to `http://127.0.0.1:8765`.

3. **Production build & preview**:
   ```bash
   npm run build
   npm run preview
   ```

## API Contract (`POST /api/register`)

- **Request**: `Content-Type: application/json`
  ```json
  {
    "name": "Alex Morgan",
    "email": "alex@example.com",
    "focus": "Strategy",
    "consent": true
  }
  ```
- **Validation**:
  - `name`: string, 2–100 characters (trimmed)
  - `email`: valid email format, max 254 characters
  - `focus`: `"Strategy"` | `"Customer acquisition"` | `"Operations"`
  - `consent`: `true`
- **Responses**:
  - `200 OK`: `{"ok": true, "message": "Sample registration received."}`
  - `400 Bad Request`: `{"ok": false, "message": "Check registration fields."}`
  - `405 Method Not Allowed`: `{"ok": false, "message": "Method not allowed."}`
- Note: Neither `REGISTRATION_API/server.py` nor `api/register.js` persists submitted data. Use sample inputs only.

## Verification Summary

- `npm run build`: Passes (`dist/index.html` 0.65 kB, CSS 10.68 kB, JS 155.53 kB).
- Lighthouse Mobile Performance (`vite preview`): **98 / 100** (`FCP 1.6 s`, `LCP 2.1 s`, `TBT 0 ms`, `CLS 0`, `SI 1.6 s`) — see `QA_EVIDENCE/lighthouse-mobile.report.html`.
- Full test tracking is recorded in `QA_TEST_CASES.csv`.

## Deployment (Vercel)

1. Push the `RJS/` folder as the repository root to GitHub (do not commit `node_modules` or secrets; `.gitignore` excludes `node_modules/`, `dist/`, `.env*`, and `.vercel/`).
2. Import the repository into Vercel (`vercel.json` configures `npm run build` and `dist` output; `api/register.js` provides the same-origin serverless handler).
3. Test the live `/api/register` endpoint using sample inputs only.
