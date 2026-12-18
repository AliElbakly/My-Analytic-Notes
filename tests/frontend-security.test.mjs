import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const APP_HTML_PATH = path.join(ROOT_DIR, 'index.html');
const LEGACY_REDIRECT_PATH = path.join(ROOT_DIR, 'Data_Analytics_Notes.html');
const APP_JS_PATH = path.join(ROOT_DIR, 'assets', 'js', 'app.js');
const MAIN_CSS_PATH = path.join(ROOT_DIR, 'assets', 'css', 'main.css');
const TAILWIND_CSS_PATH = path.join(ROOT_DIR, 'assets', 'css', 'tailwind.css');

const appHtml = fs.readFileSync(APP_HTML_PATH, 'utf8');
const legacyRedirectHtml = fs.readFileSync(LEGACY_REDIRECT_PATH, 'utf8');
const appJs = fs.readFileSync(APP_JS_PATH, 'utf8');
const mainCss = fs.readFileSync(MAIN_CSS_PATH, 'utf8');

test('extracted application JavaScript compiles with zero syntax errors', () => {
  assert.doesNotThrow(() => {
    new vm.Script(appJs, { filename: 'assets/js/app.js' });
  }, 'assets/js/app.js failed to compile');
});

test('canonical index.html loads pre-compiled Tailwind, extracted CSS/JS, and removes Play CDN', () => {
  assert.equal(appHtml.includes('cdn.tailwindcss.com'), false, 'Render-blocking Tailwind Play CDN must be removed');
  assert.equal(appHtml.includes('nosemgrep'), false, 'Tailwind Play CDN nosemgrep bypass comment must be removed');
  assert.equal(appHtml.includes('./assets/css/tailwind.css'), true, 'Pre-compiled Tailwind CSS must be linked');
  assert.equal(appHtml.includes('./assets/css/main.css'), true, 'Extracted main.css must be linked');
  assert.equal(appHtml.includes('./assets/js/app.js'), true, 'Extracted app.js must be linked');
  assert.equal(fs.existsSync(TAILWIND_CSS_PATH), true, 'Pre-compiled assets/css/tailwind.css must exist');
  assert.ok(fs.statSync(TAILWIND_CSS_PATH).size > 2000, 'Pre-compiled tailwind.css should contain compiled utilities');
  assert.ok(mainCss.length > 5000, 'Extracted main.css should contain design tokens and component styles');

  const inlineScripts = [...appHtml.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.equal(inlineScripts.length, 0, 'Canonical index.html should not contain large inline script blocks');
});

test('legacy Data_Analytics_Notes.html redirects to canonical root while preserving URL hash', () => {
  assert.equal(legacyRedirectHtml.includes('http-equiv="refresh"'), true);
  assert.equal(legacyRedirectHtml.includes("window.location.replace('./' + (window.location.hash || ''))"), true);
  assert.equal(legacyRedirectHtml.length < 4000, true, 'Legacy alias should be a lightweight redirect stub');
});

test('lazy per-module initialization avoids rendering hidden modules on boot or language switch', () => {
  assert.equal(appJs.includes('function ensureModuleRendered(modId'), true, 'ensureModuleRendered helper must exist');
  assert.equal(appJs.includes('ensureModuleRendered(modId);'), true, 'openModuleWorkspace must call ensureModuleRendered');
  assert.equal(appJs.includes('ensureModuleRendered(activeModuleId);'), true, 'applyLanguage must only re-render activeModuleId');

  const bootStart = appJs.indexOf('// Initial Load:');
  assert.ok(bootStart > 0, 'Could not locate initial boot section');
  const bootSection = appJs.slice(bootStart);
  assert.equal(bootSection.includes("renderExam('sql1')"), false, 'Initial boot should not eagerly render hidden exams');
  assert.equal(bootSection.includes('renderCaseTables()'), false, 'Initial boot should not eagerly render hidden module tables');
});

test('dead marked CDN script and renderMarkdownWithKatex are removed', () => {
  assert.equal(appHtml.includes('marked.umd.js'), false, 'Unused marked CDN script should be removed');
  assert.equal(appJs.includes('function renderMarkdownWithKatex'), false, 'Dead renderMarkdownWithKatex should be removed');
});

test('KaTeX fallback escapes raw HTML to prevent DOM XSS when KaTeX is unavailable', () => {
  const start = appJs.indexOf('function escapeHtml(raw)');
  const end = appJs.indexOf('function updateCharCounter(len)');
  assert.ok(start > 0 && end > start, 'Could not locate KaTeX rendering block');

  const snippet = appJs.slice(start, end);
  const sandbox = {
    window: {},
    sanitizeHtml: (html) =>
      String(html)
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `${snippet}\nglobalThis.__testExport = { escapeHtml, renderKatexFragment, sanitizeAndRenderKatexHtml };`,
    sandbox
  );

  const { sanitizeAndRenderKatexHtml } = sandbox.__testExport;

  const inlineXss = sanitizeAndRenderKatexHtml('Result: $<img src=x onerror=alert(1)>$');
  assert.equal(inlineXss.includes('<img'), false, 'Inline math fallback must not emit raw <img> tag');
  assert.equal(inlineXss.includes('&lt;img'), true, 'Inline math fallback must HTML-escape payload');

  const blockXss = sanitizeAndRenderKatexHtml('$$<svg onload=alert(1)>$$');
  assert.equal(blockXss.includes('<svg'), false, 'Block math fallback must not emit raw <svg> tag');
  assert.equal(blockXss.includes('&lt;svg'), true, 'Block math fallback must HTML-escape payload');
});

test('Cloudflare Pages _headers exists, enforces security headers, and drops Tailwind Play CDN from CSP', () => {
  const headersContent = fs.readFileSync(path.join(ROOT_DIR, '_headers'), 'utf8');
  assert.equal(headersContent.includes('Content-Security-Policy:'), true);
  assert.equal(headersContent.includes('cdn.tailwindcss.com'), false, 'CSP should no longer allow cdn.tailwindcss.com');
  assert.equal(headersContent.includes('X-Frame-Options: DENY'), true);
  assert.equal(headersContent.includes('X-Content-Type-Options: nosniff'), true);
});

test('SQL Module 01 workspace, simulator, exam, and bilingual i18n keys are completely wired', () => {
  assert.equal(appHtml.includes('id="workspace-sql1"'), true, 'workspace-sql1 container must exist');
  assert.equal(appHtml.includes('id="sqlSimStage"'), true, 'SQL schema simulator stage must exist');
  assert.equal(appHtml.includes('id="sql1ExamContainer"'), true, 'SQL Module 01 exam container must exist');
  assert.equal(appJs.includes('function setSqlSimPreset('), true, 'SQL simulator preset controller must exist');
  assert.equal(appHtml.includes("submitExam('sql1')"), true, 'SQL exam submit handler must be wired');

  // Verify every sql1* data-i18n key used in workspace-sql1 exists in both i18n.ar and i18n.en
  const wsStart = appHtml.indexOf('id="workspace-sql1"');
  const wsEnd = appHtml.indexOf('</main>', wsStart);
  const wsHtml = appHtml.slice(wsStart, wsEnd);
  const usedKeys = [...new Set([...wsHtml.matchAll(/data-i18n="(sql1[A-Za-z0-9]+)"/g)].map(m => m[1]))];
  assert.ok(usedKeys.length >= 60, `Expected 60+ SQL i18n keys, found ${usedKeys.length}`);

  const i18nStart = appJs.indexOf('const i18n = {');
  const enStart = appJs.indexOf('\n  en: {', i18nStart);
  const i18nEnd = appJs.indexOf('const treeNodes = {', enStart);
  const arBlock = appJs.slice(i18nStart, enStart);
  const enBlock = appJs.slice(enStart, i18nEnd);

  const missingAr = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(arBlock));
  const missingEn = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(enBlock));
  assert.deepEqual(missingAr, [], `Missing Arabic i18n keys: ${missingAr.join(', ')}`);
  assert.deepEqual(missingEn, [], `Missing English i18n keys: ${missingEn.join(', ')}`);
});

test('SQL Keys & Relationship Simulator state machine, FK->PK linking, and DDL generation run cleanly', () => {
  const start = appJs.indexOf('const SQL_SIM_PRESETS = {');
  const end = appJs.indexOf('function renderExam(modKey)', start);
  assert.ok(start > 0 && end > start, 'Could not locate SQL simulator block');

  const els = new Map();
  const makeEl = (id) => ({
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    style: {},
    attrs: {},
    classList: { toggle() {} },
    setAttribute(k, v) { this.attrs[k] = v; },
    getBoundingClientRect: () => ({ width: 0, height: 0, left: 0, right: 0, top: 0 })
  });
  const sandbox = {
    currentLang: 'en',
    window: { addEventListener() {}, requestAnimationFrame: (fn) => fn() },
    document: {
      getElementById: (id) => {
        if (!els.has(id)) els.set(id, makeEl(id));
        return els.get(id);
      }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `${appJs.slice(start, end)}
     globalThis.__sim = { setSqlSimPreset, toggleSqlConnectMode, handleSqlColClick, runSqlIntegrityTest, buildSqlSimDdl, getState: () => sqlSimState };`,
    sandbox
  );

  const sim = sandbox.__sim;
  sim.setSqlSimPreset('mn');
  const mnDdl = sim.buildSqlSimDdl();
  assert.equal(mnDdl.includes('PRIMARY KEY (order_id, product_id)'), true, 'Composite PK must be generated in M:N preset');
  assert.equal(mnDdl.includes('FOREIGN KEY (order_id) REFERENCES orders(order_id)'), true);
  assert.equal(mnDdl.includes('FOREIGN KEY (product_id) REFERENCES products(product_id)'), true);
  assert.equal(els.get('sqlSimGrid').innerHTML.includes('pkfk-underline'), true, 'Composite PK+FK must render double underline class');

  sim.setSqlSimPreset('sandbox');
  assert.equal(sim.getState().links.length, 1);
  sim.toggleSqlConnectMode();
  sim.handleSqlColClick('enrollments', 'course_id');
  sim.handleSqlColClick('courses', 'course_id');
  assert.equal(sim.getState().links.length, 2, 'Connecting FK -> PK should add a new link');
  assert.equal(sim.buildSqlSimDdl().includes('FOREIGN KEY (course_id) REFERENCES courses(course_id)'), true);

  sim.runSqlIntegrityTest('null_pk');
  assert.equal(sim.getState().statusKind, 'err');
  sim.runSqlIntegrityTest('null_uk');
  assert.equal(sim.getState().statusKind, 'ok');
});

test('Ctrl+K command palette, compact navbar toolbar, and multi-column footer are wired with bilingual keys', () => {
  assert.equal(appHtml.includes('id="cmdPaletteTrigger"'), true, 'Ctrl+K trigger button must exist');
  assert.equal(appHtml.includes('id="cmdPaletteOverlay"'), true, 'Command palette modal must exist');
  assert.equal(appHtml.includes('class="util-toolbar"'), true, 'Compact icon utility toolbar must exist');
  assert.equal(appHtml.includes('class="site-footer"'), true, 'Redesigned multi-column footer must exist');
  assert.equal(appHtml.includes('id="eyeLabel"'), false, 'Wide text label inside theme button should be removed');
  assert.equal(appHtml.includes('id="ambientLabel"'), false, 'Wide text label inside ambient button should be removed');

  const i18nStart = appJs.indexOf('const i18n = {');
  const enStart = appJs.indexOf('\n  en: {', i18nStart);
  const i18nEnd = appJs.indexOf('const treeNodes = {', enStart);
  const arBlock = appJs.slice(i18nStart, enStart);
  const enBlock = appJs.slice(enStart, i18nEnd);

  const requiredKeys = [
    'cmdSearchBtn', 'cmdFootNav', 'footerBio', 'footerQuickJump',
    'footerTracksH', 'footerModsH', 'footerModEx1', 'footerModM1',
    'footerModM2', 'footerModM3', 'footerModSql1', 'footerToolsH',
    'footerToolSearch', 'footerToolTutor', 'footerToolLang',
    'footerToolTheme', 'footerDisclaimer'
  ];
  for (const key of requiredKeys) {
    assert.equal(new RegExp(`\\b${key}:`).test(arBlock), true, `Missing AR key: ${key}`);
    assert.equal(new RegExp(`\\b${key}:`).test(enBlock), true, `Missing EN key: ${key}`);
  }
});

test('Mizan animated mascot, streaming adapter, mood states, and reset button are wired', () => {
  assert.equal(appHtml.includes('id="mizanMascot"'), true, 'Mizan animated mascot SVG wrapper must exist');
  assert.equal(appHtml.includes('id="mizanLoadBar"'), true, 'Streaming progress bar must exist');
  assert.equal(appHtml.includes('id="mizanMoodLabel"'), true, 'Live mood label must exist');
  assert.equal(appHtml.includes('id="aiTutorResetBtn"'), true, 'New chat reset button must exist');
  assert.equal(appJs.includes('streamText: async (message, observer, extras)'), true, 'NLUX adapter must use streamText');
  assert.equal(appJs.includes('stream: true'), true, 'Frontend must request streaming responses');
  assert.equal(appJs.includes('mizanReady:'), true, 'Mizan ready i18n key must exist');
});

test('every data-i18n key in index.html exists in both i18n.ar and i18n.en', () => {
  const allKeys = [...new Set([...appHtml.matchAll(/data-i18n="([A-Za-z0-9_]+)"/g)].map(m => m[1]))];
  assert.ok(allKeys.length >= 250, `Expected 250+ bilingual i18n keys, found ${allKeys.length}`);

  const i18nStart = appJs.indexOf('const i18n = {');
  const enStart = appJs.indexOf('\n  en: {', i18nStart);
  const i18nEnd = appJs.indexOf('const treeNodes = {', enStart);
  const arBlock = appJs.slice(i18nStart, enStart);
  const enBlock = appJs.slice(enStart, i18nEnd);

  const missingAr = allKeys.filter(k => !new RegExp(`\\b${k}:`).test(arBlock));
  const missingEn = allKeys.filter(k => !new RegExp(`\\b${k}:`).test(enBlock));
  assert.deepEqual(missingAr, [], `Missing Arabic i18n keys: ${missingAr.join(', ')}`);
  assert.deepEqual(missingEn, [], `Missing English i18n keys: ${missingEn.join(', ')}`);
});

test('SQL Module 02 workspace, real Workbench screenshots, exam, and bilingual i18n keys are wired', () => {
  assert.equal(appHtml.includes('id="workspace-sql2"'), true, 'workspace-sql2 container must exist');
  assert.equal(appHtml.includes('id="sql2PanelTypes"'), true, 'SQL Module 02 Data Type lab must exist');
  assert.equal(appHtml.includes('id="sql2PanelConstraints"'), true, 'SQL Module 02 Constraints lab must exist');
  assert.equal(appHtml.includes('id="sql2ExamContainer"'), true, 'SQL Module 02 exam container must exist');
  assert.equal(appHtml.includes("submitExam('sql2')"), true, 'SQL Module 02 exam submit handler must be wired');

  for (const shot of ['sql2-wb-schemas.png', 'sql2-wb-info.png', 'sql2-wb-output.png', 'sql2-wb-editor.png']) {
    const shotPath = path.join(ROOT_DIR, 'assets', 'screenshots', shot);
    assert.equal(fs.existsSync(shotPath), true, `Missing MySQL Workbench screenshot: ${shot}`);
    assert.ok(fs.statSync(shotPath).size > 2000, `Screenshot looks empty: ${shot}`);
  }

  const wsStart = appHtml.indexOf('id="workspace-sql2"');
  const wsEnd = appHtml.indexOf('</main>', wsStart);
  const wsHtml = appHtml.slice(wsStart, wsEnd);
  const usedKeys = [...new Set([...wsHtml.matchAll(/data-i18n="(sql2[A-Za-z0-9_]+)"/g)].map(m => m[1]))];
  assert.ok(usedKeys.length >= 100, `Expected 100+ SQL Module 02 i18n keys, found ${usedKeys.length}`);

  const i18nStart = appJs.indexOf('const i18n = {');
  const enStart = appJs.indexOf('\n  en: {', i18nStart);
  const i18nEnd = appJs.indexOf('const treeNodes = {', enStart);
  const arBlock = appJs.slice(i18nStart, enStart);
  const enBlock = appJs.slice(enStart, i18nEnd);

  const missingAr = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(arBlock));
  const missingEn = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(enBlock));
  assert.deepEqual(missingAr, [], `Missing SQL02 Arabic i18n keys: ${missingAr.join(', ')}`);
  assert.deepEqual(missingEn, [], `Missing SQL02 English i18n keys: ${missingEn.join(', ')}`);
});

test('SQL Module 02 interactive lab validates data types, byte storage, Error 1364, UNIQUE+NULL, and CASCADE vs RESTRICT', () => {
  const start = appJs.indexOf('const sql2LabState = {');
  const end = appJs.indexOf('/* =========================================\r\n   LANGUAGE & THEME SWITCHERS', start);
  const endUnix = end > start ? end : appJs.indexOf('/* =========================================\n   LANGUAGE & THEME SWITCHERS', start);
  assert.ok(start > 0 && endUnix > start, 'Could not locate SQL Module 02 lab block');

  const els = new Map();
  const makeEl = (id) => ({
    id,
    value: '',
    innerHTML: '',
    textContent: '',
    className: '',
    attrs: {},
    classList: { toggle() {} },
    setAttribute(k, v) { this.attrs[k] = v; }
  });
  const sandbox = {
    currentLang: 'en',
    document: {
      getElementById: (id) => {
        if (!els.has(id)) els.set(id, makeEl(id));
        return els.get(id);
      }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `${appJs.slice(start, endUnix)}
     globalThis.__sql2 = { initSql2Lab, applySql2TypePreset, toggleSql2Constraint, cycleSql2FkAction, runSql2ConstraintAction, resetSql2ConstraintLab, buildSql2LabDdl, getState: () => sql2LabState };`,
    sandbox
  );

  const lab = sandbox.__sql2;
  lab.initSql2Lab();

  // 1. VARCHAR(5) 'Ali' -> 3 + 1 = 4 B, Arabic 'علي' -> 6 + 1 = 7 B, CHAR(5) -> 5 B fixed
  lab.applySql2TypePreset('varchar5', 'Ali');
  assert.equal(els.get('sql2TypeBytes').textContent.includes('4 B'), true);
  lab.applySql2TypePreset('varchar5', 'علي');
  assert.equal(els.get('sql2TypeBytes').textContent.includes('7 B'), true);
  lab.applySql2TypePreset('char5', 'Ali');
  assert.equal(els.get('sql2TypeBytes').textContent.includes('5 B'), true);

  // 2. TINYINT SIGNED rejects 200; UNSIGNED accepts 200; invalid calendar DATE rejected; DATETIME accepted
  lab.applySql2TypePreset('tinyint_s', '200');
  assert.equal(els.get('sql2TypeStatus').className.includes('err'), true);
  lab.applySql2TypePreset('tinyint_u', '200');
  assert.equal(els.get('sql2TypeStatus').className.includes('ok'), true);
  lab.applySql2TypePreset('date', '2026-02-31');
  assert.equal(els.get('sql2TypeStatus').className.includes('err'), true);
  lab.applySql2TypePreset('datetime', '2026-12-15 14:30:00');
  assert.equal(els.get('sql2TypeStatus').className.includes('ok'), true);
  lab.applySql2TypePreset('timestamp', '2026-02-31');
  assert.equal(els.get('sql2TypeStatus').className.includes('err'), true);
  lab.applySql2TypePreset('timestamp', '2038-01-10 12:00:00');
  assert.equal(els.get('sql2TypeStatus').className.includes('ok'), true);

  // 3. Error 1364 when DEFAULT is OFF and NOT NULL is ON
  lab.resetSql2ConstraintLab();
  assert.equal(lab.buildSql2LabDdl().includes('date_of_purchase DATE NOT NULL'), true);
  assert.equal(lab.buildSql2LabDdl().includes('item_code        VARCHAR(10) NOT NULL'), true);
  lab.toggleSql2Constraint('default0');
  lab.runSql2ConstraintAction('insert_no_complaints');
  assert.equal(lab.getState().logs[0].kind, 'err');
  assert.equal(lab.getState().logs[0].msg.includes('1364'), true);

  // 4. UNIQUE blocks duplicate email, allows NULL email; orphan FK triggers Error 1452
  lab.runSql2ConstraintAction('insert_dup_email');
  assert.equal(lab.getState().logs[0].kind, 'err');
  lab.runSql2ConstraintAction('insert_null_email');
  assert.equal(lab.getState().logs[0].kind, 'ok');
  lab.runSql2ConstraintAction('insert_orphan_sale');
  assert.equal(lab.getState().logs[0].kind, 'err');
  assert.equal(lab.getState().logs[0].msg.includes('1452'), true);

  // 5. RESTRICT blocks deleting parent (Error 1451); SET NULL preserves child with NULL; CASCADE deletes child
  lab.cycleSql2FkAction(); // restrict
  lab.runSql2ConstraintAction('delete_parent');
  assert.equal(lab.getState().logs[0].kind, 'err');
  assert.equal(lab.getState().logs[0].msg.includes('1451'), true);
  lab.cycleSql2FkAction(); // set_null
  lab.runSql2ConstraintAction('delete_parent');
  assert.equal(lab.getState().sales.some(s => s.custId === null), true);
  lab.resetSql2ConstraintLab(); // back to cascade
  lab.runSql2ConstraintAction('delete_parent');
  assert.equal(lab.getState().logs[0].kind, 'ok');
  assert.equal(lab.getState().sales.filter(s => s.custId === 1).length, 0);

  // 6. Verify Module 02 exam answers are distributed across options 0, 1, 2, 3
  const sql2ExamStart = appJs.indexOf('  sql2: {\r\n    submitted: false') > -1
    ? appJs.indexOf('  sql2: {\r\n    submitted: false')
    : appJs.indexOf('  sql2: {\n    submitted: false');
  const sql2ExamEnd = appJs.indexOf('const SQL_SIM_PRESETS', sql2ExamStart);
  const ansMatches = [...appJs.slice(sql2ExamStart, sql2ExamEnd).matchAll(/ans:\s*(\d)/g)].map(m => Number(m[1]));
  assert.equal(ansMatches.length, 10, 'SQL Module 02 exam must have 10 questions');
  assert.equal(new Set(ansMatches).size, 4, 'SQL Module 02 exam answers must span all 4 option indices (0-3)');

  // 7. Every case-table in index.html must also carry calc-table, and no stray sql2WbFlags outside workspace-sql2
  assert.equal(/<table\s+class="case-table/.test(appHtml), false, 'All case-table elements must include calc-table base class');
  assert.equal((appHtml.match(/data-i18n="sql2WbFlags"/g) || []).length, 1, 'sql2WbFlags must appear exactly once inside workspace-sql2');
  assert.equal(appJs.includes('function syncTableMobileLabels('), true, 'Automatic mobile table data-label sync must exist');
  assert.equal(appJs.includes('function openWbLightbox('), true, 'Workbench screenshot click-to-zoom lightbox must exist');
});

test('Statistics exams (m1, m2, m3) distribute correct answers across at least 3 option indices and currency strings skip KaTeX', () => {
  const examsStart = appJs.indexOf('const examsStore = {');
  const examsEnd = appJs.indexOf('const SQL_SIM_PRESETS', examsStart);
  assert.ok(examsStart > 0 && examsEnd > examsStart, 'Could not locate examsStore block');

  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(`${appJs.slice(examsStart, examsEnd)}\nglobalThis.__exams = examsStore;`, sandbox);

  for (const modKey of ['m1', 'm2', 'm3']) {
    const questions = sandbox.__exams[modKey]?.questions || [];
    assert.ok(questions.length >= 6, `Expected questions in examsStore.${modKey}`);
    const ansIndices = questions.map((q) => q.ans);
    assert.ok(
      new Set(ansIndices).size >= 3,
      `examsStore.${modKey} answers must span >= 3 distinct indices, got [${ansIndices.join(', ')}]`
    );
  }

  // Verify client inline math guard skips currency ranges ($100 to $250) while rendering real math ($x + y$)
  const kStart = appJs.indexOf('function escapeHtml(raw)');
  const kEnd = appJs.indexOf('function updateCharCounter(len)');
  const kSandbox = {
    window: {},
    sanitizeHtml: (html) => String(html)
  };
  vm.createContext(kSandbox);
  vm.runInContext(
    `${appJs.slice(kStart, kEnd)}\nglobalThis.__katexTest = { sanitizeAndRenderKatexHtml };`,
    kSandbox
  );

  const currencyRendered = kSandbox.__katexTest.sanitizeAndRenderKatexHtml('Sales grew from $100 to $250 while $x + y$ held steady.');
  assert.equal(currencyRendered.includes('$100 to $250'), true, 'Currency amounts must not be parsed as inline LaTeX');
  assert.equal(currencyRendered.includes('<code class="mono">x + y</code>'), true, 'Valid inline math must still render');

  // Verify ARIA combobox and tutor live regions (UI-2, UI-4)
  assert.equal(appHtml.includes('id="cmdPaletteInput" class="cmd-input" role="combobox"'), true);
  assert.equal(appHtml.includes('id="mizanMoodLabel" role="status" aria-live="polite"'), true);
  assert.equal(appHtml.includes('id="aiTutorLive" class="sr-only" role="status" aria-live="polite"'), true);
});
