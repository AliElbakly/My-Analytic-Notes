# Data Analytic Notes — Full Codebase Audit Report

**Repository:** `Data Analytic Notes` (`e:\Data 365\My Blog\Website`)
**Audit Type:** Full Read-Only Multi-Agent Audit (Architecture, Security & Clean Code, UI/Visual & Accessibility, Independent Verification)
**Baseline Verification:**
- Automated unit & security tests: **27/27 passing** (`node --test tests/api-chat.test.mjs tests/frontend-security.test.mjs`)
- Repository security guardrails: **0 errors** (`node scripts/security-check.mjs`)
- All 38 findings below were cross-verified against the live codebase (exact file paths, line numbers, and runtime behavior). Four initial false positives/duplicates were dropped during verification and excluded from this ledger.

---

## 1. Executive Summary

| Severity | Count | Key Themes |
| --- | :---: | --- |
| **Critical** | **0** | No exposed secrets, no unauthenticated RCE, and no direct API key leaks. |
| **High** | **5** | Post-sanitization KaTeX DOM XSS (`SEC-1`), broken in-lesson TOC chips & skip-link routing (`VER-1`), empty Statistics M1/M2 business-case tables (`VER-2`), broken SQL M2 images on GitHub Pages (`ARCH-1`), and ineffective per-isolate `/api/chat` rate limiting (`ARCH-2`/`SEC-3`). |
| **Medium** | **14** | Prompt-injection gaps on `history`/`lessonContext`, GitHub Pages missing security headers, monolithic HTML/JS payload & `'unsafe-inline'` CSP, brittle `indexOf` test slicing, dev/prod parity drift, streaming timeout/lifecycle leaks, streamed LaTeX & currency parsing bugs, 21 drifted Arabic `[data-i18n]` defaults, Statistics quiz answer-index bias, outdated `README.md`, validation boilerplate, and modal/combobox/live-region accessibility gaps. |
| **Low** | **19** | Local dev-server Windows traversal & stream crash guards, Cloudflare Pages root exposure, CI hygiene, `security-check.mjs` blind spots, CSP tightening, `wrangler.toml`/Tailwind CI drift, API clean-code refinements, and minor UI/a11y/comment hygiene. |
| **Total** | **38** | **0 Critical • 5 High • 14 Medium • 19 Low** |

### Existing Strengths Confirmed
- **Secret Hygiene:** `GEMINI_API_KEY` is passed strictly via the `x-goog-api-key` header server-side, never shipped to the client, and `.env*`/`.dev.vars` are ignored and untracked.
- **Hardened Baselines:** Upstream error messages are scrubbed before returning to clients, chat contents are not logged, external CDN assets (`KaTeX 0.19.1`, `@nlux/core 2.17.1`, `@nlux/themes 2.17.1`) include Subresource Integrity (SRI) hashes, KaTeX runs with `trust: false`, CORS uses an explicit allowlist, and GitHub Actions are pinned to commit SHAs.
- **Thoughtful UX Foundations:** Includes lazy per-module initialization (`ensureModuleRendered`), `:focus-visible` styling, `prefers-reduced-motion` initial checks, tab-visibility pausing on the ambient canvas, and bilingual RTL/LTR support.

---

## 2. Architecture Map

### Folder Structure & Asset Footprint
| Path | Size / Lines | Role |
| --- | --- | --- |
| `index.html` | 439 KB / 4,917 lines | Single-file SPA shell housing sticky navbar, `#directory-view`, all 6 module workspaces (`#workspace-ex1`, `m1`, `m2`, `m3`, `sql1`, `sql2`), Command Palette (`Ctrl+K`), Mizan AI Tutor drawer, screenshot lightbox, and footer. |
| `Data_Analytics_Notes.html` | 2.9 KB / 115 lines | Legacy bookmark redirect stub (`./` preserving `window.location.hash`). |
| `assets/js/app.js` | 485.9 KB / 5,979 lines | Classic global-scope script (`<script defer>`, non-ESM) containing `tracksDirectory`, `localStorage` persistence (`dan_prefs_v1`, `dan_exams_v1`), 1,200-line AR/EN `i18n` dictionary (`L534-1731`), all 6 interactive module labs & exams, `ambientCanvasCtrl`, `aiTutorCtrl` (NLUX streaming adapter + KaTeX renderer), `cmdPaletteCtrl`, and `routeFromHash` (`#<track>/<modId>`). |
| `assets/css/tailwind.css` | 22.6 KB / 1 line | Pre-compiled Tailwind `^3.4.17` utility sheet built from `src/tailwind.input.css`. |
| `assets/css/main.css` | 80.7 KB / 3,309 lines | Custom design tokens (Dark Studio & Warm Day Paper), layout, simulator, and widget styles. |
| `functions/api/chat.js` | 29.8 KB / 752 lines | Cloudflare Pages Function (`/api/chat`, ESM) exporting `onRequestPost`, `onRequestOptions`, `onRequest`. Enforces origin/Sec-Fetch-Site checks, JSON content-type, in-memory IP rate limit (20 req/min), 32 KB body cap, prompt-injection regex guard, lesson-context delimiter stripping, and Gemini REST API streaming/non-streaming with model fallback (`gemini-3.5-flash-lite` → `gemini-3.5-flash` → `gemini-3.8-flash`). |
| `scripts/dev-server.mjs` | 6.8 KB / 248 lines | Local Node HTTP server replicating `/api/chat` dispatch, static file serving, and `.dev.vars`/`.env.local`/`.env` loading. |
| `scripts/security-check.mjs` | 5.0 KB / 138 lines | Local & CI secret-pattern, git-ignore, and static anti-pattern scanner. |
| `_headers` & `.dev.vars.example` | 6 lines / 10 lines | Cloudflare Pages security headers (CSP, XFO, nosniff, Referrer/Permissions Policy) and env template (`GEMINI_API_KEY`, `GEMINI_MODEL`, `ALLOWED_ORIGINS`). No `wrangler.toml`/`wrangler.jsonc` exists. |
| `.github/workflows/` | `pages.yml`, `security.yml` | `pages.yml` stages and deploys static files to GitHub Pages; `security.yml` runs `npm ci`, `npm audit`, syntax checks, `npm test`, `security-check.mjs`, Gitleaks, and Semgrep. |
| `tests/` | `api-chat.test.mjs`, `frontend-security.test.mjs` | Node built-in test runner (`node --test`, 27 tests total). |

---

## 3. Verified Findings

### High Severity (5)

#### 1. `[SEC-1]` Post-Sanitization DOM XSS via KaTeX String Mutation Inside Serialized HTML Attributes
- **Severity:** High
- **File & Line:** `assets/js/app.js:5093-5095, 5242-5264`
- **Issue:** `sanitizeAndRenderKatexHtml()` runs `sanitizeHtml()` first, then executes `$...$` regex replacements directly on the serialized HTML string—including inside attribute values (`title`, `href`, `style`). In WHATWG HTML5 fragment serialization (`template.innerHTML`), `<` and `>` inside attribute values are not escaped in modern browsers. A model reply containing `<span title="$a$<img src=x onerror=alert(1)>">` passes `sanitizeHtml()`, then KaTeX inserts `<span class="katex">` at `$a$`, whose `"` closes the `title` attribute and promotes `<img onerror=alert(1)>` into a live DOM element. The same breakout occurs with the `<code class="mono">` fallback (`L5224, 5227`).
- **Why it matters:** The mutated string is returned to NLUX without re-sanitization, and `_headers` currently permits `'unsafe-inline'` in `script-src`, enabling arbitrary JavaScript execution (e.g., via prompt injection or shared jailbreak prompts).
- **Exact Fix:** Protect HTML tag tokens (`<[^>]+>`) or render math strictly on DOM `Text` nodes outside `<pre>`/`<code>`, then run a final defense-in-depth `sanitizeHtml()` pass (keeping `normalizeLatexDelimiters` pre-markdown so underscored math like `$s_p^2$` is not split by `<em>`):
```js
// assets/js/app.js — inside sanitizeAndRenderKatexHtml(html)
function sanitizeAndRenderKatexHtml(html) {
  let safe = sanitizeHtml(html);
  const tagTokens = [];
  // 1. Protect all HTML tags (including attributes) so math regexes never mutate attribute values
  safe = safe.replace(/<[^>]+>/g, (tag) => {
    const idx = tagTokens.length;
    tagTokens.push(tag);
    return `@@HTML_TAG_${idx}@@`;
  });
  // 2. Run $$...$$ and $...$ KaTeX replacements on text segments only
  safe = safe.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => renderKatexFragment(expr, true));
  safe = safe.replace(/(^|[^\\$])\$(?!\d[\d,.\s]*\$)([^\n$]+?)\$(?!\d)/g, (m, lead, expr) =>
    expr.trim() ? lead + renderKatexFragment(expr, false) : m
  );
  // 3. Restore original tags and re-sanitize as defense in depth
  safe = safe.replace(/@@HTML_TAG_(\d+)@@/g, (_, idx) => tagTokens[Number(idx)] || '');
  return sanitizeHtml(safe);
}
```
Add a regression test in `tests/frontend-security.test.mjs` asserting `sanitizeAndRenderKatexHtml('<span title="$a$<img src=x onerror=alert(1)>">t</span>')` contains neither `onerror` nor `<img`.

---

#### 2. `[VER-1]` All 46 In-Lesson TOC Chips (`.t-chip`) & Skip-Link (`#main-content`) Break Navigation via `hashchange` Router
- **Severity:** High
- **File & Line:** `assets/js/app.js:5936-5959` & `index.html:27, 147-155, 1128-1133, 1491-1496, 1826-1832, 2705-2713, 3529-3537`
- **Issue:** Clicking any in-lesson anchor chip (e.g., `<a href="#sql2-workbench" class="t-chip">`) or `<a href="#main-content" class="skip-link">` updates `location.hash`, firing `hashchange` → `routeFromHash()`. Because `parts[0]` (`sql2-workbench` or `main-content`) is neither a `workspace-<id>` nor a key in `tracksDirectory`, lines `5953-5954` fall back to `'excel'` and call `openTrackDirectory('excel')`.
- **Why it matters:** Every single TOC jump chip across all 6 modules and the WCAG skip-to-main-content link eject the learner out of the active lesson back to the Excel Track Directory at `top: 0`.
- **Exact Fix:**
```js
// assets/js/app.js — inside routeFromHash(opts = {}), before the trackKey fallback at L5953
  if (parts.length === 1) {
    if (parts[0] === 'main-content') return;
    const anchorEl = document.getElementById(parts[0]);
    const ownerWs = anchorEl && anchorEl.closest('.workspace-view[id^="workspace-"]');
    if (ownerWs) {
      const modId = ownerWs.id.slice('workspace-'.length);
      if (activeModuleId !== modId) openModuleWorkspace(modId, { skipHash: true, skipScroll: true });
      anchorEl.scrollIntoView({ behavior: opts.skipScroll ? 'auto' : 'smooth', block: 'start' });
      return;
    }
  }
```

---

#### 3. `[VER-2]` Statistics Module 01 & Module 02 "Real Business Case" Tables Render Completely Empty
- **Severity:** High
- **File & Line:** `assets/js/app.js:377-388, 1974-2006` & `index.html:1428, 1761`
- **Issue:** `#m1BusinessCaseRows` (`index.html:1428`) and `#m2BusinessCaseRows` (`index.html:1761`) are empty `<tbody></tbody>` elements populated exclusively by `renderCaseTables()`, which is only invoked inside `ensureModuleRendered('m3')` (`app.js:387`) and never for `'m1'` or `'m2'`.
- **Why it matters:** Learners opening Statistics Module 01 or Module 02 see blank business-case tables with zero rows unless they happened to open Module 03 first in the same language.
- **Exact Fix:**
```js
// assets/js/app.js:377-388
  } else if (modId === 'm1') {
    selectTreeNode(currentTreeKey);
    renderDispersionLab(currentDispMode);
    renderCaseTables();
  } else if (modId === 'm2') {
    selectDist(currentDistKey);
    updateZScore();
    updateSE();
    renderCaseTables();
```

---

#### 4. `[ARCH-1]` Broken SQL Module 02 Images on GitHub Pages Deployment
- **Severity:** High
- **File & Line:** `.github/workflows/pages.yml:28-35` (referenced by `index.html:3654, 3667, 3684, 4439`)
- **Issue:** The GitHub Pages staging step copies only `assets/favicon.png`, `assets/logo.png`, `assets/css/`, and `assets/js/` into `_site/`, omitting `assets/screenshots/sql2-wb-*.png`.
- **Why it matters:** All 4 MySQL Workbench instructional figures in SQL Module 02 (`#workspace-sql2`) return HTTP 404 on GitHub Pages deployments, breaking both the lesson visuals and the click-to-zoom lightbox.
- **Exact Fix:**
```yaml
# .github/workflows/pages.yml:28-35
      - name: Stage public static files only
        run: |
          mkdir -p _site/assets/css _site/assets/js _site/assets/screenshots
          cp index.html Data_Analytics_Notes.html .nojekyll _site/
          if [ -f assets/favicon.png ]; then cp assets/favicon.png _site/assets/; fi
          if [ -f assets/logo.png ]; then cp assets/logo.png _site/assets/; fi
          cp -r assets/css/. _site/assets/css/
          cp -r assets/js/. _site/assets/js/
          cp assets/screenshots/sql2-wb-*.png _site/assets/screenshots/
```

---

#### 5. `[ARCH-2 / SEC-3]` Ephemeral Per-Isolate Rate Limiter & Unauthenticated Originless `/api/chat` Access
- **Severity:** High
- **File & Line:** `functions/api/chat.js:49, 73-89, 164-178`
- **Issue:** (1) `rateLimitStore = new Map()` tracks per-IP limits in Worker isolate memory, which resets on cold starts and is not shared across Cloudflare edge PoPs/isolates. (2) `isOriginAllowed()` (`L88`) permits any request lacking both `Origin` and `Sec-Fetch-Site` headers, allowing automated scripts/`curl` to call `/api/chat` directly as an unauthenticated Gemini proxy.
- **Why it matters:** Attackers or scripts can trivially bypass the 20 req/min limit across isolates and exhaust the `GEMINI_API_KEY` quota or incur billing spikes, taking the AI Tutor offline for legitimate learners.
- **Exact Fix:**
  1. Configure a **Cloudflare WAF Rate Limiting rule** in the Cloudflare Dashboard (`Security → WAF → Rate limiting rules`: match URI Path equals `/api/chat`, 20 requests / 60s per IP, action: Block) — natively supported on Cloudflare Pages with zero Worker code, keeping `rateLimitStore` strictly as a local dev fallback.
  2. Optionally add Cloudflare Turnstile verification in `functions/api/chat.js` (and tighten `wrangler.toml` with `pages_build_output_dir = "_site"` per `SEC-8`):
```js
// Optional bot protection in functions/api/chat.js (when env.TURNSTILE_SECRET is set)
if (env?.TURNSTILE_SECRET) {
  const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: String(body.turnstileToken || ''),
      remoteip: getClientIp(request)
    })
  }).then((r) => r.json()).catch(() => ({ success: false }));
  if (!verifyRes.success) {
    return jsonResponse(request, env, 403, {
      code: 'BOT_CHECK_FAILED',
      error: 'Verification failed.',
      errorAr: 'فشل التحقق.'
    });
  }
}
```

---

### Medium Severity (14)

#### 6. `[SEC-2]` Prompt-Injection Guard Misses `history`, `lessonContext`, `rawMessage` Delimiters & Unicode Obfuscation
- **Severity:** Medium
- **File & Line:** `functions/api/chat.js:29-33, 236-306, 728`
- **Issue:** `detectPromptInjection()` only inspects `rawMessage` (`L728`), skipping client-controlled `lessonContext` and both `'user'` and `'model'` turns in `history` (enabling many-shot jailbreaks with forged assistant turns). Additionally, `rawMessage` never passes through `sanitizeText()`/`stripContextDelimiters()` (allowing `[SYSTEM]` or `[/ACTIVE_LESSON_EXCERPT]` injection), and regex normalization does not strip zero-width characters or apply `NFKC`.
- **Why it matters:** Attackers can bypass the guard via forged conversation history, poisoned `lessonContext`, delimiter injection, or zero-width/homoglyph obfuscation.
- **Exact Fix:**
```js
// functions/api/chat.js
const normalizeForGuard = (s) =>
  String(s || '').normalize('NFKC').replace(/[\u200B-\u200F\u2060\uFEFF]/g, '');

function detectPromptInjection(message) {
  const normalized = normalizeForGuard(message).replace(/\s+/g, ' ').trim();
  if (!normalized) return false;
  return PROMPT_INJECTION_PATTERNS.some((re) => re.test(normalized));
}

// In onRequestPost (L724-736):
const rawMessage = stripContextDelimiters(sanitizeText(validated.rawMessage, MAX_MESSAGE_CHARS));
const lessonContext = sanitizeLessonContext(body.lessonContext);
const history = sanitizeHistory(body.history);
const scanTargets = [rawMessage, lessonContext, ...history.map((h) => h.parts[0].text)];
if (scanTargets.some(detectPromptInjection)) {
  return buildPromptInjectionResponse(request, env, lang, wantsStream);
}
```

---

#### 7. `[SEC-4]` GitHub Pages Deployment Served Without Security Headers & Without `/api/chat`
- **Severity:** Medium
- **File & Line:** `.github/workflows/pages.yml:1-42`, `_headers:1-6`
- **Issue:** GitHub Pages ignores Cloudflare's `_headers` file, so the `*.github.io` deployment has no CSP, `X-Frame-Options`, `Referrer-Policy`, or `X-Content-Type-Options`, and lacks `/api/chat` Functions.
- **Why it matters:** Users hitting the GitHub Pages mirror have no clickjacking or CSP protection and encounter a broken AI Tutor.
- **Exact Fix:** Either retire `.github/workflows/pages.yml` (canonical production is `https://my-analytic-notes.pages.dev/`) or add a fallback `<meta http-equiv="Content-Security-Policy">` tag in `index.html` `<head>` (noting `frame-ancestors` requires HTTP headers):
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net data:; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'">
```

---

#### 8. `[ARCH-3 / UI-9]` Monolithic Frontend Payload, `'unsafe-inline'` CSP Coupling & Render-Blocking Third-Party Assets
- **Severity:** Medium
- **File & Line:** `index.html:12-19, 1-4917`, `Data_Analytics_Notes.html:11-13`, `assets/js/app.js:1-5979`, `assets/css/main.css:856`, `_headers:6`
- **Issue:** (1) All 6 module workspaces (439 KB HTML, 137 inline `on*=` handler lines) and all JS/i18n/simulators/exams (485.9 KB `app.js`) are eagerly parsed on initial load. (2) Inline `onclick` handlers in `index.html` plus the inline redirect script in `Data_Analytics_Notes.html:11-13` force `'unsafe-inline'` in `_headers` `script-src`. (3) `@nlux/themes` CSS and `@nlux/core` JS (`index.html:13, 18`) are loaded eagerly on boot even though Mizan is closed until clicked, and active workspace sections lack `content-visibility: auto`.
- **Why it matters:** First-load payload exceeds 1 MB uncompressed, scales linearly as new modules are added, and prevents removing `'unsafe-inline'` from CSP. (Note: per `.agents/skills/clean-code/SKILL.md:22-25`, do not introduce a JS bundler unless requested—use native ES modules.)
- **Exact Fix:**
  1. Split `assets/js/app.js` into native ES modules (`assets/js/core/router.js`, `i18n/{ar,en}.js`, `modules/{ex1,m1,m2,m3,sql1,sql2}.js`, `tutor/mizan.js`), lazy-loading module scripts via `await import(...)` in `ensureModuleRendered()` and lazy-loading NLUX CSS/JS on first FAB click.
  2. Externalize `Data_Analytics_Notes.html:11-13` into `./assets/js/redirect.js` and replace inline `onclick` attributes with delegated `data-action` handlers so `'unsafe-inline'` can be removed from `script-src`:
```js
// assets/js/core/events.js
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  actions[btn.dataset.action]?.(btn.dataset.arg, btn);
});
```
  3. Add CSS rendering containment for long active workspaces:
```css
/* assets/css/main.css */
.workspace-view.active > section[id] {
  content-visibility: auto;
  contain-intrinsic-size: auto 800px;
}
```

---

#### 9. `[ARCH-4]` Brittle String-Slicing Frontend Test Architecture
- **Severity:** Medium
- **File & Line:** `tests/frontend-security.test.mjs:65-67, 116-120, 129-131, 269-272, 358-361`
- **Issue:** Frontend tests extract code from `assets/js/app.js` by searching for exact comment banners and function headers with `appJs.indexOf(...)` and evaluating slices inside `vm.runInContext()`.
- **Why it matters:** Any harmless formatting, reordering, or comment update in `app.js` breaks the test suite even when behavior is unchanged, and cross-module wiring goes untested.
- **Exact Fix:** Export pure modules (`assets/js/modules/sql-sim.mjs`, `assets/js/modules/sql2-lab.mjs`, `assets/js/tutor/katex.mjs`) and import them directly:
```js
// tests/frontend-security.test.mjs
import { sanitizeAndRenderKatexHtml } from '../assets/js/tutor/katex.mjs';
import { setSqlSimPreset, buildSqlSimDdl } from '../assets/js/modules/sql-sim.mjs';
```

---

#### 10. `[ARCH-5]` Dev Server / Production Parity Drift & Over-Broad Environment Forwarding
- **Severity:** Medium
- **File & Line:** `scripts/dev-server.mjs:170-173, 229-233`
- **Issue:** (1) `context.env` passes the entire host `process.env` into `functions/api/chat.js` instead of allowlisted bindings. (2) Static file responses omit `Content-Security-Policy`, `X-Frame-Options`, and `Permissions-Policy` from `_headers`.
- **Why it matters:** CSP regressions or missing bindings go undetected during `npm run dev` until production deployment, and unrelated host environment variables are exposed to the Worker handler.
- **Exact Fix:**
```js
// scripts/dev-server.mjs (around L170)
const context = {
  request: webRequest,
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL,
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS
  }
};
```
And parse `_headers` at startup to apply matching security headers on static responses at `L229-233` (stripping `upgrade-insecure-requests` when serving over plain `http://127.0.0.1`).

---

#### 11. `[ARCH-6 / VER-3]` Stream Timeouts Cleared Pre-Stream, Duplicated Gemini Client & Tutor Lifecycle/Observer Leaks
- **Severity:** Medium
- **File & Line:** `functions/api/chat.js:416-520`, `assets/js/app.js:5290-5320, 5372-5401, 5436, 5444, 5480, 5486-5497, 5546`
- **Issue:** (1) Both `callGeminiModelStream` (`chat.js:462`) and the client adapter (`app.js:5400`) call `clearTimeout(...)` in `finally` as soon as `fetch()` resolves headers, leaving mid-stream SSE stalls unbounded. (2) `callGeminiModelStream` and `callGeminiModel` duplicate Gemini payload/header/error logic. (3) `resetChat()` (`app.js:5486`) does not abort an active `AbortController`, untracked `setTimeout(() => setMood('idle'), ...)` timers (`L5436, 5444, 5480`) clobber new moods, and `resetChat()` → `mountChat()` → `attachComposerListeners()` (`L5546`) attaches duplicate `input`/`keyup`/`click` listeners and a new `MutationObserver` to persistent `#aiTutorMount` on every reset.
- **Why it matters:** Mid-stream network stalls freeze Mizan indefinitely, resetting during a response causes stale UI updates, and repeated resets leak DOM observers/listeners on every keystroke.
- **Exact Fix:**
  - Server (`chat.js`): extract `buildGeminiPayload(contents, systemInstruction)` and attach an idle-chunk watchdog timer cleared in `TransformStream`'s `flush`/`cancel`.
  - Client (`app.js`):
```js
// Inside aiTutorCtrl
let activeAbortCtrl = null;
let moodResetTimer = null;
let listenersBound = false;

function attachComposerListeners() {
  if (listenersBound) return;
  listenersBound = true;
  // ...existing listener + MutationObserver registration...
}

function resetChat() {
  if (activeAbortCtrl) { activeAbortCtrl.abort(); activeAbortCtrl = null; }
  if (moodResetTimer) { clearTimeout(moodResetTimer); moodResetTimer = null; }
  // ...existing unmount & reset logic...
}
// Move clearTimeout(timeoutId) to the outer stream completion finally block (after reader.read() loop)
```

---

#### 12. `[VER-4]` Streamed LaTeX `\[...\]` / `\(...\)` Delimiters Broken by CommonMark & Currency `$` Collisions
- **Severity:** Medium
- **File & Line:** `assets/js/app.js:5230-5260, 5434, 5442, 5462`
- **Issue:** `normalizeLatexDelimiters()` (`L5230`) is only invoked on non-streaming fallbacks (`L5434, 5442`), never on live streamed chunks (`L5462`). NLUX's CommonMark parser strips backslash escapes (`\[` → `[`, `\(` → `(`) before `htmlSanitizer` runs, breaking `\[...\]`/`\(...\)` formulas in streaming mode. Additionally, `\$([^\n$]+?)\$` (`L5257`) misparses two currency amounts on one line (e.g., `$100 to $250` renders `100 to ` as KaTeX math).
- **Why it matters:** Formulas emitted with `\[...\]`/`\(...\)` fail to render during normal streaming, and business-analytics prose containing two dollar figures on one line is visually corrupted.
- **Exact Fix:** Convert `\[...\]` and `\(...\)` to `$$...$$` / `$...$` server-side in `createGeminiSseTextStream` (or buffer delimiter pairs before `observer.next()`), and guard currency patterns at `app.js:5257`:
```js
safe = safe.replace(/(^|[^\\$])\$(?!\d[\d,.\s]*\$)([^\n$]+?)\$(?!\d)/g, (m, lead, expr) =>
  expr.trim() ? lead + renderKatexFragment(expr, false) : m
);
```

---

#### 13. `[VER-5]` Initial Arabic Boot Skips `applyLanguage('ar')` While 21 Static `[data-i18n]` Elements Drift from `i18n.ar`
- **Severity:** Medium
- **File & Line:** `assets/js/app.js:5972-5977` & `index.html:873, 877, 881, 1220, 1555, 1562, 1574, 1589`
- **Issue:** On default Arabic load, `app.js:5972-5977` only calls `applyLanguage('en')` when `savedPrefs.lang === 'en'`, leaving raw `index.html` text untouched for Arabic users. 21 `[data-i18n]` elements in `index.html` have drifted from `i18n.ar`—e.g., `ex1BtnUndo` (`L873`), `ex1BtnRedo` (`L877`), `ex1BtnReset` (`L881`), and `m1TreeRoot` (`L1220`) show raw English (`Undo`, `Redo`, `Reset Grid`, `Types of Data & Measurement Levels`), and `m2DistRoot`/`m2NormH`/`m2BinH`/`m2UniH` (`L1555-1589`) lack `.h-sub-pill` badges until toggled `AR → EN → AR`.
- **Why it matters:** Violates the platform's bilingual AR/EN parity contract and displays untranslated English controls on initial Arabic visit.
- **Exact Fix:**
```js
// assets/js/app.js:5972
applyLanguage(savedPrefs && savedPrefs.lang === 'en' ? 'en' : 'ar', { skipSave: true });
```
Sync the 21 drifted `[data-i18n]` defaults in `index.html` to match `i18n.ar`, and add an automated parity check in `tests/frontend-security.test.mjs`.

---

#### 14. `[VER-6]` Severe Answer-Position Bias in Statistics Practice Quizzes (`m1`, `m2`, `m3`)
- **Severity:** Medium
- **File & Line:** `assets/js/app.js:3032-3149`
- **Issue:** In `examsStore.m2` (`L3068-3102`), **6/6 (100%)** correct answers are index `0`. In `examsStore.m1` (`L3032-3066`), **5/6 (83%)** are index `0`. In `examsStore.m3` (`L3104-3149`), **8/8 (100%)** are indices `0` or `1` (0% at indices `2` or `3`). Only `sql2` has an answer-distribution test (`tests/frontend-security.test.mjs:364`).
- **Why it matters:** Learners immediately notice that selecting the first option scores 100% on Statistics Module 02 and 83% on Module 01, undermining active-recall effectiveness.
- **Exact Fix:** Shuffle option order and update `ans` indices across `0..3` in `examsStore.m1`, `m2`, and `m3`, and extend the `new Set(ansMatches).size >= 3` assertion in `tests/frontend-security.test.mjs` to cover every exam in `examsStore`.

---

#### 15. `[VER-7]` `README.md` Omits Live SQL Module 02 & Lacks Developer Setup/Test Documentation
- **Severity:** Medium
- **File & Line:** `README.md:1-77` (table at `L19-27`)
- **Issue:** (1) The "Available Modules" table (`L25`) omits live **SQL Module 02** (`MySQL Workbench, Data Types, Constraints & Clean SQL`, `#sql/sql2`). (2) `README.md` lacks all local development and operations documentation (`Node >=20.0.0`, `npm ci`, `.dev.vars.example` → `.dev.vars`, `npm run dev` vs `npm run dev:wrangler`, `npm run build:css`, `npm test`, `npm run security:check`, and Cloudflare Pages vs GitHub Pages differences).
- **Why it matters:** Visitors see an outdated curriculum and contributors have no documented workflow to run the site locally, configure `GEMINI_API_KEY`, rebuild Tailwind CSS, or run security checks.
- **Exact Fix:** Add SQL Module 02 to `README.md:25` and append a concise bilingual **Local Development & Testing** section documenting `.dev.vars`, `npm run dev`, `npm run build:css`, `npm test`, and `npm run security:check`.

---

#### 16. `[CC-1]` Repetitive Validation Error Blocks & Duplicated `MAX_BODY_BYTES` / `PAYLOAD_TOO_LARGE`
- **Severity:** Medium
- **File & Line:** `functions/api/chat.js:529-653`, `scripts/dev-server.mjs:13, 154`
- **Issue:** `parseAndValidateChatRequest` is 125 lines with 10 near-identical `{ errorResponse: jsonResponse(...) }` blocks. `PAYLOAD_TOO_LARGE` is duplicated twice in `chat.js` (`L563, 586`) and a third time in `dev-server.mjs:154`, alongside a duplicated `MAX_BODY_BYTES` constant (`dev-server.mjs:13`).
- **Why it matters:** Violates DRY (Clean Code `G5`) and risks payload limits or bilingual error text drifting between local dev and Cloudflare Pages.
- **Exact Fix:**
```js
// functions/api/chat.js
export const MAX_BODY_BYTES = 32 * 1024;
export const API_ERRORS = Object.freeze({
  PAYLOAD_TOO_LARGE: { status: 413, error: 'Request payload is too large.', errorAr: 'حجم بيانات الطلب كبير جداً.' },
  // ...remaining codes...
});
const fail = (req, env, code, extra = {}) => ({
  errorResponse: jsonResponse(req, env, API_ERRORS[code].status, { ...API_ERRORS[code], code, ...extra })
});
```
Import `MAX_BODY_BYTES` and `API_ERRORS` in `scripts/dev-server.mjs`.

---

#### 17. `[UI-1]` Modal Dialogs (`cmdPaletteOverlay`, `wbLightboxOverlay`) Lack Focus Traps & Lightbox Focus Management
- **Severity:** Medium
- **File & Line:** `index.html:4791, 4906`, `assets/js/app.js:337-355, 5820-5844`
- **Issue:** Both overlays declare `aria-modal="true"`, but `Tab` escapes into background controls behind the overlay. Additionally, `openWbLightbox()` never moves focus into the lightbox or restores focus to the triggering element on `closeWbLightbox()`.
- **Why it matters:** Keyboard and screen-reader users lose context and can accidentally activate hidden background controls while a modal is open.
- **Exact Fix:**
```js
// assets/js/app.js — openWbLightbox / closeWbLightbox & cmdPaletteCtrl open/close
function setBackgroundInert(isInert) {
  document.querySelectorAll('header, main, footer').forEach((el) => { el.inert = isInert; });
}
// In openWbLightbox(imgEl):
overlay._lastFocus = document.activeElement;
setBackgroundInert(true);
overlay.querySelector('button')?.focus();
// In closeWbLightbox():
setBackgroundInert(false);
overlay._lastFocus?.focus();
// Apply the same setBackgroundInert(true/false) inside cmdPaletteCtrl.open() / close().
```

---

#### 18. `[UI-2]` Command Palette Violates ARIA Combobox / Listbox Pattern
- **Severity:** Medium
- **File & Line:** `index.html:4797-4801`, `assets/js/app.js:5804-5817`
- **Issue:** `#cmdPaletteList` (`role="listbox"`) contains `<div class="cmd-group-label">` children (invalid direct children of `listbox`), and `#cmdPaletteInput` lacks `role="combobox"`, `aria-controls="cmdPaletteList"`, `aria-expanded`, and `aria-activedescendant`.
- **Why it matters:** Screen readers cannot announce the active option when navigating with `ArrowUp`/`ArrowDown` and report malformed listbox structure.
- **Exact Fix:**
```html
<!-- index.html:4797 -->
<input id="cmdPaletteInput" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="cmdPaletteList" aria-activedescendant="cmd-opt-0" ...>
```
```js
// assets/js/app.js:5807-5816
parts.push(`<div class="cmd-group-label" role="presentation">${escapeCmdText(item.group)}</div>`);
// On each option button: add id="cmd-opt-${idx}" tabindex="-1"
// After updating activeIdx on ArrowUp/ArrowDown:
document.getElementById('cmdPaletteInput')?.setAttribute('aria-activedescendant', `cmd-opt-${activeIdx}`);
```

---

#### 19. `[UI-4]` Mizan Mood Status & `formatTutorNotice()` Errors Not Announced to Screen Readers
- **Severity:** Medium
- **File & Line:** `index.html:4876`, `assets/js/app.js:4879-4892, 5333-5336, 5390-5445`
- **Issue:** `#mizanMoodLabel` (`index.html:4876`) renders visible "Thinking..."/"Typing..." text, but has no `role="status" aria-live="polite"`. Errors emitted through `formatTutorNotice()` (timeouts, 404 on static hosts, rate limits) are injected into NLUX without a live region, passing silently for screen-reader users.
- **Why it matters:** Screen-reader users receive no feedback when Mizan is thinking or when a request fails.
- **Exact Fix:** Add `role="status" aria-live="polite"` to `#mizanMoodLabel` (`index.html:4876`) and add a visually hidden `<div id="aiTutorLive" class="sr-only" role="status" aria-live="polite"></div>` inside `#aiTutorDrawer`, updating its `textContent` whenever `formatTutorNotice()` runs.

---

### Low Severity (19)

#### 20. `[SEC-5]` Windows Backslash Path Traversal & Dot-Directory Exposure in Local Dev Server
- **Severity:** Low
- **File & Line:** `scripts/dev-server.mjs:88-104`
- **Issue:** `resolveSafeStaticPath` splits only on `/`, allowing `%5C..%5C` on Windows (e.g., `/x%5C..%5Cpackage.json`, `/x%5C..%5Cfunctions%5Capi%5Cchat.js`) to bypass `BLOCKED_SEGMENTS`. On all OSes, unlisted dot-directories (`/.vscode`, `/.cursor`) are also reachable.
- **Why it matters:** Local dev server can unintentionally serve source/config files if accessed by untrusted local processes.
- **Exact Fix:** Replace the denylist with an explicit static allowlist:
```js
// scripts/dev-server.mjs (inside resolveSafeStaticPath)
if (decoded.includes('\\') || decoded.includes('\0')) return null;
const PUBLIC_FILES = new Set(['/index.html', '/Data_Analytics_Notes.html']);
if (!PUBLIC_FILES.has(normalized) && !normalized.startsWith('/assets/')) return null;
```

---

#### 21. `[SEC-6]` Unhandled `.pipe(res)` Stream Errors Can Crash `dev-server.mjs`
- **Severity:** Low
- **File & Line:** `scripts/dev-server.mjs:190, 240`
- **Issue:** `Readable.fromWeb(webResponse.body).pipe(res)` and `fs.createReadStream(filePath).pipe(res)` have no `'error'` handler.
- **Why it matters:** Aborted upstream responses or abrupt client disconnects emit unhandled `'error'` events that terminate the local dev server.
- **Exact Fix:**
```js
import { pipeline } from 'node:stream/promises';
await pipeline(Readable.fromWeb(webResponse.body), res).catch(() => res.destroy());
// Same pattern for fs.createReadStream(filePath) at L240
```

---

#### 22. `[SEC-7]` Local Dev Server Trusts Client-Supplied `X-Forwarded-For`
- **Severity:** Low
- **File & Line:** `scripts/dev-server.mjs:145-147`, `functions/api/chat.js:157-160`
- **Issue:** `dev-server.mjs` only sets `x-forwarded-for` when absent, allowing local callers to spoof it to bypass rate-limit testing.
- **Why it matters:** Reduces fidelity of local rate-limit verification (production Cloudflare always overwrites `cf-connecting-ip`).
- **Exact Fix:**
```js
// scripts/dev-server.mjs:145-147
headers.set('cf-connecting-ip', req.socket?.remoteAddress || 'unknown');
headers.delete('x-forwarded-for');
```

---

#### 23. `[SEC-8]` Cloudflare Pages Root Output Directory Exposes Non-Public Files
- **Severity:** Low
- **File & Line:** `package.json:9` (and missing `wrangler.toml`)
- **Issue:** Serving the repository root (`.`) directly on Cloudflare Pages makes `tests/`, `scripts/`, `README.md`, `package.json`, `package-lock.json`, `tailwind.config.js`, and `src/` publicly downloadable.
- **Why it matters:** Leaks internal tooling, test fixtures, and dependency manifests unnecessarily.
- **Exact Fix:** Add a shared staging script (e.g., `npm run build:site`) that copies `index.html`, `Data_Analytics_Notes.html`, `_headers`, and `assets/` into `_site/`, and set Cloudflare Pages build output directory (and `wrangler.toml` `pages_build_output_dir`) to `_site` while keeping `functions/` at the repo root.

---

#### 24. `[SEC-9]` CI Hygiene: Unused `security-events: write` & Unpinned Semgrep Image
- **Severity:** Low
- **File & Line:** `.github/workflows/security.yml:15, 69`
- **Issue:** `security-events: write` is granted though no SARIF upload occurs, and `semgrep/semgrep:latest` is not pinned to a digest.
- **Why it matters:** Violates least-privilege CI permissions and introduces mutable container supply-chain risk.
- **Exact Fix:** Restrict workflow permissions to `contents: read` and pin `image: semgrep/semgrep@sha256:<verified-digest>`.

---

#### 25. `[SEC-10]` `scripts/security-check.mjs` Secret-Scan Blind Spots
- **Severity:** Low
- **File & Line:** `scripts/security-check.mjs:31, 59, 64`
- **Issue:** (1) `git ls-files '.env*'` only matches root-level files, missing nested `**/.env*` or `.dev.vars.prod`. (2) `SCAN_EXTENSIONS` skips extensionless `_headers`, `.toml`, `.jsonc`, `.txt`, and `.example`. (3) `walkFiles()` only skips `.env*` and not local `.dev.vars*`, so widening extensions without excluding local `.dev.vars` would false-fail locally.
- **Why it matters:** Secret leaks in nested directories or config files could bypass local/CI checks.
- **Exact Fix:**
```js
// scripts/security-check.mjs
const trackedSecrets = runGit([
  'ls-files', '--',
  ':(glob)**/.env*', ':(glob)**/.dev.vars*',
  ':!:**/.env.example', ':!:**/.dev.vars.example'
]);
const SCAN_EXTENSIONS = new Set(['', '.html', '.js', '.mjs', '.cjs', '.json', '.jsonc', '.toml', '.yml', '.yaml', '.md', '.css', '.txt', '.example']);
// Inside walkFiles():
if (entry.name.startsWith('.env') || (entry.name.startsWith('.dev.vars') && entry.name !== '.dev.vars.example')) continue;
```

---

#### 26. `[SEC-11]` Minor CSP & Isolation Header Hardening
- **Severity:** Low
- **File & Line:** `_headers:1-6`
- **Issue:** `_headers` omits `form-action 'none'`, `upgrade-insecure-requests`, and `Cross-Origin-Opener-Policy: same-origin`.
- **Why it matters:** Hardens against form-hijacking, mixed-content downgrades, and cross-origin window sharing.
- **Exact Fix:** Append `Cross-Origin-Opener-Policy: same-origin` and add `; form-action 'none'; upgrade-insecure-requests` to the CSP line in `_headers` (strip `upgrade-insecure-requests` over plain HTTP when mirrored in `dev-server.mjs`).

---

#### 27. `[ARCH-7]` Missing `wrangler.toml`, Unpinned `wrangler` CLI & Unverified Tailwind Build in CI
- **Severity:** Low
- **File & Line:** `package.json:9-10, 20-22` & `.github/workflows/security.yml:39-50`
- **Issue:** `dev:wrangler` uses unpinned `npx wrangler`, no `wrangler.toml` pins `compatibility_date`, and CI never verifies that committed `assets/css/tailwind.css` matches `npm run build:css`.
- **Why it matters:** Workers runtime behavior can drift silently across Wrangler updates, and new Tailwind classes can fail to render in production if `build:css` was not re-run.
- **Exact Fix:** Add `wrangler.toml` (`pages_build_output_dir = "_site"`, `compatibility_date = "2026-01-01"`), pin `wrangler` in `devDependencies`, and add a CSS drift check to `.github/workflows/security.yml`:
```yaml
      - name: Verify Tailwind CSS build is up to date
        run: |
          npm run build:css
          git diff --exit-code assets/css/tailwind.css
```

---

#### 28. `[CC-2]` Duplicated & Inconsistent Upstream Error Status Extraction
- **Severity:** Low
- **File & Line:** `functions/api/chat.js:315-369`
- **Issue:** `isRetryableModelError` reads `err?.status || err?.statusCode`, while `classifyUpstreamError` reads `err?.status || err?.statusCode || err?.code`.
- **Why it matters:** Inconsistent error classification can cause mismatched retry vs. HTTP status mapping.
- **Exact Fix:** Extract `const getErrStatus = (e) => Number(e?.status ?? e?.statusCode ?? 0);` and reuse it in both helpers.

---

#### 29. `[CC-3]` Duplicated Origin Normalization, Manual Allowlist Loop & Redundant Fallback Model Entry
- **Severity:** Low
- **File & Line:** `functions/api/chat.js:2-7, 74, 96-102, 123-132`
- **Issue:** Origin header normalization is duplicated at `L74` and `L123`; `L126-132` manually loops instead of `allowedOrigins.includes(originHeader)`; `FALLBACK_MODELS[0]` duplicates `DEFAULT_PRIMARY_MODEL`.
- **Why it matters:** Minor readability and maintenance overhead (`G5`/`G12`).
- **Exact Fix:** Extract `getNormalizedOrigin(request)`, replace the loop with `allowedOrigins.includes(originHeader)`, and remove `'gemini-3.5-flash-lite'` from `FALLBACK_MODELS`.

---

#### 30. `[CC-4]` Silent Empty SSE Stream on `SAFETY` Blocks & Swallowed Client Reader Errors
- **Severity:** Low
- **File & Line:** `functions/api/chat.js:375-394, 681-689`, `assets/js/app.js:5474`
- **Issue:** `createGeminiSseTextStream` silently ignores `promptFeedback.blockReason` and `finishReason: 'SAFETY'`, yielding an empty stream (with no fallback retry). On the client, `catch (_)` at `app.js:5474` swallows stream read exceptions silently.
- **Why it matters:** Learners see a generic unavailable error instead of a clear safety notice, and client stream failures are hard to debug.
- **Exact Fix:** In `parseLine`, check `parsed?.promptFeedback?.blockReason || parsed?.candidates?.[0]?.finishReason === 'SAFETY'` and enqueue a localized notice; log `console.warn('Mizan stream read error:', err)` in `app.js:5474`.

---

#### 31. `[CC-5]` Client Timeout (24s) Shorter Than Server Worst-Case Fallback (36s) & Unnamed Magic Numbers
- **Severity:** Low
- **File & Line:** `functions/api/chat.js:14`, `assets/js/app.js:5272, 5364-5366, 5373`
- **Issue:** Client aborts at `24000 ms` (`app.js:5373`), while the server can spend up to `3 × 12000 ms = 36000 ms` across 3 fallback models. Magic numbers `260`, `6`, `1200` mirror server limits without named constants.
- **Why it matters:** The browser can abort a request right as the 3rd fallback model succeeds.
- **Exact Fix:** Lower `PER_MODEL_TIMEOUT_MS` to `7000` (21s max) or raise the client timeout to `40000`, and define named constants `AI_TUTOR_WARN_CHARS`, `AI_TUTOR_HISTORY_LIMIT`, and `AI_TUTOR_HISTORY_ITEM_MAX_CHARS`.

---

#### 32. `[UI-6]` Optional RTL Logical-Property Mirroring for Floating Controls
- **Severity:** Low
- **File & Line:** `assets/css/main.css:2324, 2403, 2440, 2454`
- **Issue:** `#backToTopBtn` (`left: 1.5rem`) and `#aiTutorFab`/`#aiTutorDrawer` (`right: 1.5rem`) use physical coordinates and do not mirror between RTL Arabic and LTR English.
- **Why it matters:** Minor directional polish in RTL vs. LTR layouts.
- **Exact Fix:** If mirroring is desired, switch to `inset-inline-start: 1.5rem` / `inset-inline-end: 1.5rem` and update `transform-origin` under `[dir="rtl"]`.

---

#### 33. `[UI-8]` `.cmd-input` Removes Focus Outline Without Container `:focus-within` Ring
- **Severity:** Low
- **File & Line:** `assets/css/main.css:538-555`
- **Issue:** `.cmd-input` sets `outline: none`, overriding the global `:focus-visible` indicator (`main.css:108`) with no `:focus-within` replacement on `.cmd-input-row`.
- **Why it matters:** Keyboard users lack a clear focus indicator inside the command palette search field.
- **Exact Fix:**
```css
/* assets/css/main.css */
.cmd-input-row:focus-within {
  box-shadow: inset 0 -2px 0 var(--focus-ring);
}
```

---

#### 34. `[UI-10]` Missing Live `prefers-reduced-motion` Media-Query Change Listener
- **Severity:** Low
- **File & Line:** `assets/js/app.js:4821-4847`
- **Issue:** `ambientCanvasCtrl` checks `prefers-reduced-motion` on init/render, but does not listen for live OS preference changes during an open session.
- **Why it matters:** Users who toggle reduced motion while the tab is open will not see the canvas immediately adapt until another interaction occurs.
- **Exact Fix:**
```js
// assets/js/app.js (near L4835)
if (typeof window.matchMedia === 'function') {
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    ambientCanvasCtrl.refreshTheme();
  });
}
```

---

#### 35. `[UI-11]` Command Palette Re-Scans DOM & Rewrites `innerHTML` on Every Keystroke and Arrow Key
- **Severity:** Low
- **File & Line:** `assets/js/app.js:5677-5818, 5877, 5885`
- **Issue:** `renderList()` calls `buildCatalog()` (which runs `querySelectorAll('section[id]')` across all 6 workspaces) and replaces `#cmdPaletteList.innerHTML` on every `input`, `ArrowUp`, and `ArrowDown` event.
- **Why it matters:** Causes avoidable DOM churn on rapid typing or arrow-key navigation.
- **Exact Fix:** Cache `buildCatalog()` per `currentLang`, debounce `input` by ~80 ms, and on `ArrowUp`/`ArrowDown` toggle `.active` and `aria-selected` on existing option buttons instead of rebuilding `innerHTML`.

---

#### 36. `[UI-12]` Legacy Redirect Page Lacks `noindex` Directive
- **Severity:** Low
- **File & Line:** `Data_Analytics_Notes.html:9-12`
- **Issue:** `Data_Analytics_Notes.html` uses a relative `canonical href="./"` without `<meta name="robots" content="noindex">`.
- **Why it matters:** Prevents search engines from indexing the legacy redirect alias separately.
- **Exact Fix:** Add `<meta name="robots" content="noindex">` and an absolute canonical URL (`https://my-analytic-notes.pages.dev/`).

---

#### 37. `[UI-14]` Noisy Per-Keystroke `aria-live` Counter & Permanent Model-Name Overwrite in Tutor Footnote
- **Severity:** Low
- **File & Line:** `index.html:4901`, `assets/js/app.js:5267-5274, 5417-5425`
- **Issue:** `#aiTutorCharCounter` has `aria-live="polite"` permanently enabled (announcing every keystroke), and `X-Tutor-Model` overwrites `#aiTutorFootnote` with the raw internal model identifier.
- **Why it matters:** Creates screen-reader verbosity on every character typed and adds unneeded internal model noise to the UI.
- **Exact Fix:** Keep `aria-live="off"` on `#aiTutorCharCounter` until `len >= 270`, and omit appending `modelHdr` to `#aiTutorFootnote` (optionally omitting the `X-Tutor-Model` response header too).

---

#### 38. `[VER-8]` Empty `<img src="">` Lightbox Tag, Escape-Key Double-Close Collision, Dead `i18n.footerTxt` Key & Stale Comments
- **Severity:** Low
- **File & Line:** `index.html:4912`, `assets/js/app.js:356-360, 532, 721, 1234, 5628-5633`, `assets/css/main.css:2397`
- **Issue:** (1) `<img id="wbLightboxImg" src="" alt="">` (`index.html:4912`) uses an invalid empty `src=""`, causing browsers to re-fetch the page URL or fire an image error. (2) Pressing `Escape` while `#wbLightboxOverlay` and `#aiTutorDrawer` are both open closes both simultaneously (`app.js:5629` only guards against `cmdPaletteCtrl.isOpen()`). (3) `i18n.ar.footerTxt` (`L721`) and `i18n.en.footerTxt` (`L1234`) are unused dead keys (`G9`), and comments at `app.js:532` (`WORKSPACE 1 & 2`) and `main.css:2397` (`+ MARKED`) are stale (`C2`).
- **Why it matters:** Generates spurious network/console noise, unexpected UI dismissal, and maintenance clutter.
- **Exact Fix:**
```html
<!-- index.html:4912 — omit src until openWbLightbox(), removeAttribute('src') on close -->
<img id="wbLightboxImg" alt="">
```
```js
// assets/js/app.js:5629
const lbOpen = document.getElementById('wbLightboxOverlay')?.classList.contains('open');
if (e.key === 'Escape' && isOpen && !lbOpen && !(typeof cmdPaletteCtrl !== 'undefined' && cmdPaletteCtrl.isOpen())) {
```
Remove `footerTxt` (`app.js:721, 1234`) and update stale comments at `app.js:532` and `main.css:2397`.

---

## 4. Prioritized Action Plan

### Phase 0 — Immediate Fixes (High Severity & Production Bugs)
1. **Fix `SEC-1` (XSS):** Protect HTML tags before KaTeX `$...$` regexes + final `sanitizeHtml()` in `assets/js/app.js`, and add a regression test in `tests/frontend-security.test.mjs`.
2. **Fix `VER-1` (Broken Navigation):** Handle `#main-content` and in-lesson `#section` anchors inside `routeFromHash()` so all 46 TOC chips and the skip-link work properly.
3. **Fix `VER-2` (Blank Tables):** Call `renderCaseTables()` in `ensureModuleRendered('m1')` and `ensureModuleRendered('m2')`.
4. **Fix `ARCH-1` (404 Images):** Copy `assets/screenshots/sql2-wb-*.png` in `.github/workflows/pages.yml` (or retire GitHub Pages mirror per `SEC-4`).
5. **Fix `ARCH-2 / SEC-3` (API Quota Abuse):** Enable a Cloudflare WAF Rate Limiting rule on `/api/chat` (20 req/60s per IP) and optionally add Turnstile verification.

### Phase 1 — Security, Reliability & Bilingual/Educational Quality (Medium Severity)
6. **Harden Prompt-Injection Guard (`SEC-2`) & Stream Lifecycle (`ARCH-6 / VER-3`, `VER-4`):** Scan `lessonContext` + all `history` turns with NFKC/zero-width normalization, move stream timeouts to cover full stream completion, abort in-flight requests on `resetChat()`, guard `attachComposerListeners()` against duplicate binding, and fix streamed `\[...\]`/`\(...\)` + currency `$` collisions.
7. **Restore Bilingual & Quiz Integrity (`VER-5`, `VER-6`, `VER-7`):** Call `applyLanguage('ar')` on default Arabic boot, sync the 21 drifted `[data-i18n]` elements in `index.html`, shuffle answer indices in `examsStore.m1`/`m2`/`m3`, and update `README.md` with SQL Module 02 + local dev/test instructions.
8. **Accessibility Fixes (`UI-1`, `UI-2`, `UI-4`):** Add `inert` background isolation and focus restoration to modals, implement valid ARIA `combobox`/`listbox` semantics on the command palette, and add `role="status" aria-live="polite"` announcements for Mizan mood and error notices.
9. **API Cleanup & Dev Parity (`CC-1`, `ARCH-5`, `SEC-4`):** Consolidate `API_ERRORS`/`MAX_BODY_BYTES` between `chat.js` and `dev-server.mjs`, scope `context.env`, mirror `_headers` in dev, and resolve GitHub Pages header/hosting strategy.

### Phase 2 — Architecture & Testability Refactor (Medium/Low Severity)
10. **Modularize Frontend & Eliminate `'unsafe-inline'` (`ARCH-3 / UI-9`, `ARCH-4`):** Extract native ES modules (lazy-loaded per module + lazy NLUX load on FAB click), externalize `Data_Analytics_Notes.html`'s redirect script, replace inline `onclick` handlers with delegated `data-action` listeners, add `content-visibility: auto` to `.workspace-view.active > section[id]`, and migrate `tests/frontend-security.test.mjs` from `indexOf` slicing to direct ES module imports.
11. **Deployment & CI Guardrails (`SEC-8`, `ARCH-7`, `SEC-9`, `SEC-10`, `SEC-11`):** Stage public files into `_site/` via `wrangler.toml`, pin `wrangler` & Semgrep digest, drop unused `security-events: write`, add Tailwind CSS build-drift check to `security.yml`, expand `security-check.mjs` globs/extensions safely, and tighten `_headers`.

### Phase 3 — Polish & Hygiene (Low Severity)
12. **Dev Server & Code Cleanups (`SEC-5`, `SEC-6`, `SEC-7`, `CC-2`..`CC-5`):** Switch `dev-server.mjs` to a static allowlist + `pipeline()` + `cf-connecting-ip`, unify error/origin helpers, handle Gemini `SAFETY` blocks in SSE, and align client/server timeouts.
13. **UI & Minor Bug Polish (`UI-6`, `UI-8`, `UI-10`, `UI-11`, `UI-12`, `UI-14`, `VER-8`):** Fix `<img id="wbLightboxImg">` empty `src`, Escape-key double-close, `.cmd-input-row:focus-within`, live `prefers-reduced-motion` listener, cached command palette catalog, `noindex` on redirect stub, quiet character counter, and dead keys/stale comments.

---

## 5. Verification Notes (Excluded False Positives & Merged Items)
During cross-verification against the live codebase, the following 4 items were confirmed non-issues or merged and excluded from the finding counts above:
- **`UI-5` (Withdrawn):** `.kbd-combo` (`assets/css/main.css:1440-1451`) sets `direction: ltr; gap: 0.25rem;`, so `mr-1` stays on the correct side in Arabic RTL.
- **`UI-7` (Withdrawn):** `.skip-link:focus { top: 14px; }` already exists at `assets/css/main.css:134` (actual skip-link bug is captured in `VER-1`).
- **`UI-13` (Withdrawn):** Inactive workspaces use `.workspace-view { display: none; }` (`assets/css/main.css:856`), so only one `<h1>` is exposed to assistive technology at a time.
- **`UI-3` (Merged into `UI-1`):** Closed overlays already use `display: none` / `visibility: hidden`; open-modal background isolation is covered by `UI-1`.
