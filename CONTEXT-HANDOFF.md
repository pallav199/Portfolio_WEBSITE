# Project Handoff: pallav.site — Portfolio + SEO + AI-Thought-Leadership

> This file is a self-contained context brief for a **new Claude Code session**. Paste this
> whole file (or reference it) at the start of the new chat so the new session has full
> background. It was generated at the end of the original build session.

---

## 1. What this project is

A personal portfolio / thought-leadership site for **Pallav Pradhan, FMVA®** — a credit
analyst & underwriting professional (Assistant Manager, Credit, Union Bank of India, Nashik,
India; 4+ yrs) with an MBA, an M.Sc. Computer Science (Woolf University, expected Dec 2026),
NET-JRF in Management, and growing AI/Python skills.

**Positioning (chosen deliberately):** *"AI in credit risk & underwriting"* — not generic
"AI in finance". Tagline used everywhere:
> "Pallav Pradhan applies AI and data science to credit risk and underwriting — helping banks
> lend safely in a fintech-driven world."

The site is a static HTML/CSS/JS site (no framework), deployed via Git to **Hostinger** on
the domain **pallav.site**.

---

## 2. Repository & files

Location: `/Volumes/PALLAV/New Website` (external volume)
Git remote: `https://github.com/pallav199/Portfolio_WEBSITE.git` (branch `main`)
Hosting: Hostinger hPanel → Git (auto-deploy from the GitHub repo to `public_html`)

```
index.html                  — homepage (hero, about, skills, experience, education,
                              insights-teaser, contact, form). The identity page.
insights.html               — Insights hub (numbered index of the 5 notes)
article-circular-transactions.html      — "Reading a ₹1.5 crore loan the way a model does"
article-ml-credit-scoring.html          — "Machine learning that survives the bureau gap"
article-detecting-credit-stacking.html  — "Detecting credit-stacking before it blows up"
article-responsible-lending.html        — "AI that lends safely, not just faster"
article-human-in-the-loop.html         — "Where the analyst still wins"
style.css                   — all styling (dark fintech-x-data theme, animations)
script.js                   — particles, reveals, counters, cursor, tilt, device-aware
                              contact, Web3Forms submit
photo.jpg                   — original 2000×2000 profile photo (204 KB) — used ONLY for
                              og:image / twitter:image / schema (social crawlers want quality)
photo-small.jpg             — 800×800 (~48 KB) — used for hero avatar + About avatar
photo-favicon.jpg           — 96×96 (~2 KB) — browser tab favicon
logo-white.png              — white PP monogram for the dark nav (cropped+inverted from a
                              user-provided logo; original was dark ink on transparent)
robots.txt                  — allows crawl, points to sitemap
sitemap.xml                 — 6 URLs (home, /insights, 5 articles), lastmod 2026-11-19
.htaccess                   — cache strategy + www→apex 301 + clean-URL routing (see §5)
.claude/launch.json         — preview server config (python http.server 4173)
```

**Note:** `article-*.html` files and `insights.html` live at the repo root (flat), not in a
subfolder, so asset paths stay simple. They are *served* at clean URLs via `.htaccess`
rewrites (see §5). Do not "fix" this by moving them into an `insights/` folder — the
`.htaccess` rules and all internal links assume the flat layout + rewrite.

---

## 3. Critical conventions (DO NOT BREAK)

### 3a. Cache-busting via `?v=N` — bump the number on EVERY CSS/JS change
The #1 recurring problem in this project: **Hostinger's LiteSpeed server sends a 7-day
`cache-control` on CSS/JS, and a Git redeploy does NOT flush it.** A user's phone keeps
running on stale CSS even after "redeploying". The fix is a version tag on the asset links:

- `index.html`: `<link rel="stylesheet" href="style.css?v=N">` + `<script src="script.js?v=N">`
- Every sub-page (`insights.html`, `article-*.html`): same, with the current `?v=N`.

**RULE: whenever you edit `style.css` or `script.js`, bump the `?v=N` on ALL html files to a
new number.** Currently at **`?v=13`**. Also `.htaccess` sets `index.html` to `no-cache,
must-revalidate` so the HTML entry is always fresh (this is why the `?v=` tag in the HTML
propagates — the browser re-fetches HTML, sees a new `?v`, re-fetches CSS).

Keep the `?v=` identical across all pages so they stay in sync.

### 3b. Commit + push convention
Every meaningful change is committed and pushed so Hostinger auto-deploys it. Commit message
ends with:
```
Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```
(After push, verify the deploy landed by polling the live site for the new `?v=` tag /
content, e.g. `curl -sL https://pallav.site/index.html?v=$(date +%s) | grep 'style.css?v=14'`.)
Hostinger auto-deploy takes ~1–2 minutes.

### 3c. Justified body text
Long prose paragraphs use `text-align: justify` (a site-wide rule). Short labels, headings,
nav, stat labels are intentionally left as `text-align: start` (justifying them looks broken).
`.edu-item p` is explicitly `text-align: start` (institution names must not stretch).

### 3d. No layout-shift on the hero
The hero role line is **static text** (`AI-Credit Analyst | FMVA | NET-JRF in Management`),
NOT a typing animation (the typing effect was *removed* because it caused mobile layout shift
that kept coming back). The title (name + ", FMVA®") uses `white-space: nowrap` with a
viewport-scaled font (`clamp(20px, 8vw, 31px)` at ≤520px) so it always fits one line on phones.
Do NOT re-introduce a dynamic/typing element in the hero.

### 3e. Device-aware contact behaviour
- **Mobile** (UA/coarse-pointer): mail/phone links open the native mail app / dialer.
- **Desktop**: mail/phone are display-only; clicking shows a tooltip that reveals the value
  (email / phone) with click-to-copy — no app opens.
- **The form (all devices)**: submits to `pallavpradhan@pallav.site` via **Web3Forms** (free
  relay). Access key is hardcoded in `script.js` (`WEB3FORMS_ACCESS_KEY`). Without a key it
  falls back to `mailto:`.

---

## 4. Content that is user's real data (keep accurate)

- Name: Pallav Pradhan, FMVA® (also "NET-JRF in Management")
- Location: Nasik/Nashik, Maharashtra, India (note: user corrected spelling to **Nashik**)
- Email: `pallavpradhan@pallav.site` (replaced an older pallavpradhan7@gmail.com)
- Phone: +91 99372 32169 (mobile)
- LinkedIn: https://www.linkedin.com/in/pallavpradhan
- Job: Assistant Manager (Asset Products) — Credit, Union Bank of India (Jul 2022–present, 4+ yrs)
- Prior: Deputy Manager, Strategy & Business Planning, IndusInd Bank (Mar–Aug 2019)
- Education: M.Sc. Computer Science (Woolf University, 2024–26, "Specialisation in AI and
  Machine Learning" — highlighted gradient badge); MBA (Univ. of Mysore, 2017–19); B.Sc. Info
  Science & Telecom (Ravenshaw Univ., 2014–17)
- **Signature achievement used in content:** flagged a **₹1.5 crore** circular-transaction
  pattern in a home-loan proposal. This is the anchor for the "AI in credit" thought-leadership
  positioning. It's in the field-note article.
- Key "0+ years" was a real bug that's now fixed (stat holds `4` in HTML so crawlers see it).

---

## 5. `.htaccess` — three jobs (Hostinger/Apache/LiteSpeed only)

1. **www → apex 301:** `www.pallav.site` and `http://` both 301 to `https://pallav.site/`
   (fixes the duplicate-host / duplicate-indexing issue; canonical tag also present).
2. **Cache headers:** HTML `no-cache, must-revalidate`; robots/sitemap `max-age=3600`;
   static assets `max-age=2592000` (safe because assets are versioned with `?v=N`).
3. **Clean-URL routing** (why `/insights/...` works without showing `.html`):
   ```
   RewriteRule ^insights$            insights.html [L]
   RewriteRule ^insights/([a-z0-9-]+)$  article-$1.html [L]
   ```
   So `/insights/circular-transactions` → `article-circular-transactions.html`.

**Gotcha:** `.htaccess` does NOT run on the local `python -m http.server` preview (no Apache).
So locally you test the `.html` files directly; clean URLs only work on the live Hostinger
site. Verify clean URLs live after deploying.

---

## 6. SEO / search-engine state

Done & verified live:
- Branded `<title>` + meta description (exact wording in §1 tagline)
- Canonical, `robots` meta `index, follow`, Open Graph + Twitter cards
- **Person** JSON-LD on home (with `description`, `knowsAbout` incl. AI-in-finance terms,
  `sameAs` → LinkedIn + site)
- **Article** JSON-LD on each of the 5 articles
- `robots.txt` (200) + `sitemap.xml` (200, 6 URLs)
- Google Search Console: domain verified (TXT record added), sitemap submitted, **"Page is
  indexed"** confirmed for the homepage
- www→apex 301, cache strategy all confirmed live

**The user's goal:** make Google (and AI search: AI Overviews, ChatGPT, Perplexity) describe
Pallav as a **prominent AI-in-finance thought leader**. The honest reality communicated to the
user: you can't *mandate* a description; it's *generated* from cross-web signals. On-site
content + schema is done; the remaining lever is **external, off-site content and links**
(which only the user can do).

**Outstanding user-side tasks (not code, only the user can do these):**
1. **Re-submit the sitemap** in Search Console now that it has 6 URLs (previously submitted
   with 1) — so Google discovers the 5 new article URLs. Then watch URL Inspection + the
   **Links report** (Internal links should stop showing 0).
2. **External links** (External links report = 0, normal for new site): LinkedIn "websites"
   field → `https://pallav.site` (user says already done), plus professional directories
   (Crunchbase, GitHub, any fintech newsletter expert roundups) and guest/op-ed posts on
   credit-risk or AI-in-banking sites that link back. These build authority over weeks.
3. **Bing Webmaster Tools** — submit the same domain + sitemap (for the other major engine).
4. **(Recommended, optional)** Turn each of the 5 article notes into LinkedIn posts to build
   the "cited-by-others" signal — the #1 multiplier for both ranking and AI-search framing.
   A previous session offered to **draft ready-to-paste LinkedIn post versions of the 5
   articles** — that offer has NOT been actioned yet.

---

## 7. Design / visual system (for future styling work)

- Dark theme, palette in `:root`: `--bg:#05070f`, accent gradient teal→sky→indigo
  (`--teal:#2dd4bf`, `--cyan:#38bdf8`, `--blue:#818cf8`), text `#edf1f8`, muted `#aeb8cc`.
- Fonts: **Sora** (display/headings), **Inter** (body), from Google Fonts.
- A subtle film-grain texture (`body::after` SVG noise) over the whole page.
- Cards use top-lit gradients + soft shadows (elevated look).
- Animations: particle network canvas (hero) — **skipped on phones** (`pointer:coarse` &&
  small screen) for performance; scroll-reveals, counters, custom cursor, 3D tilt, skills
  marquee (runs at 18s, pauses on hover; exempted from `prefers-reduced-motion`).
- **Accessibility:** `prefers-reduced-motion` disables most animations; custom cursor hidden
  on touch; `.visually-hidden` class for crawl-only text (there's a visually-hidden identity
  sentence in the hero for SEO).
- Fully responsive; tested at 320/375/1200/1440. `body.is-desktop` / `is-mobile` classes set
  by `script.js` for the contact behaviour.

---

## 8. How to run / verify locally

- Start preview: `python3 -m http.server 4173` in the project folder (or the app's
  "preview" server named `portfolio`, port 4173).
- **The preview pane/tab caches CSS aggressively** — after CSS changes, force a fresh load:
  set the stylesheet link `href` to `style.css?v=...` with a new value, or navigate with a
  cache-busting query. This was the source of many "didn't change" false alarms.
- Verify live after push: `curl -sL "https://pallav.site/<path>?v=$(date +%s)"` and grep for
  the new content / `?v=N` tag. (Use `dangerouslyDisableSandbox` for network; localhost curl
  from the sandbox is blocked but `pallav.site` over the internet works.)

---

## 9. Open items / where to pick up in a new session

Most-likely next asks:
- [ ] **Draft LinkedIn post versions of the 5 articles** (offered, not done). High value for
      external authority.
- [ ] **Re-submit sitemap** (user task) — can remind the user.
- [ ] **Optional polish** previously mentioned but not done: swap the browser-tab favicon to
      the PP monogram instead of the round photo (cosmetic, no SEO impact).
- [ ] **Add Google Analytics** (user task / needs an account) to measure real traffic.
- [ ] Any future CSS/JS edit → **remember to bump `?v=` to a new number on every html file**
      (currently `?v=13`) and commit+push with the Co-Authored-By footer.
