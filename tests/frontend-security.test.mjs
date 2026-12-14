import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const APP_HTML_PATH = path.join(ROOT_DIR, 'Data_Analytics_Notes.html');
const appHtml = fs.readFileSync(APP_HTML_PATH, 'utf8');

test('inline JavaScript in main HTML compiles with zero syntax errors', () => {
  const matches = [...appHtml.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(matches.length >= 2, 'Expected inline Tailwind config and main app scripts');
  for (const [idx, m] of matches.entries()) {
    assert.doesNotThrow(() => {
      new vm.Script(m[1], { filename: `inline-script-${idx}.js` });
    }, `Inline script #${idx} failed to compile`);
  }
});

test('dead marked CDN script and renderMarkdownWithKatex are removed', () => {
  assert.equal(appHtml.includes('marked.umd.js'), false, 'Unused marked CDN script should be removed');
  assert.equal(appHtml.includes('function renderMarkdownWithKatex'), false, 'Dead renderMarkdownWithKatex should be removed');
});

test('KaTeX fallback escapes raw HTML to prevent DOM XSS when KaTeX is unavailable', () => {
  const start = appHtml.indexOf('function escapeHtml(raw)');
  const end = appHtml.indexOf('function updateCharCounter(len)');
  assert.ok(start > 0 && end > start, 'Could not locate KaTeX rendering block');

  const snippet = appHtml.slice(start, end);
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

test('Cloudflare Pages _headers exists and enforces core security headers', () => {
  const headersContent = fs.readFileSync(path.join(ROOT_DIR, '_headers'), 'utf8');
  assert.equal(headersContent.includes('Content-Security-Policy:'), true);
  assert.equal(headersContent.includes('X-Frame-Options: DENY'), true);
  assert.equal(headersContent.includes('X-Content-Type-Options: nosniff'), true);
});

test('SQL Module 01 workspace, simulator, exam, and bilingual i18n keys are completely wired', () => {
  assert.equal(appHtml.includes('id="workspace-sql1"'), true, 'workspace-sql1 container must exist');
  assert.equal(appHtml.includes('id="sqlSimStage"'), true, 'SQL schema simulator stage must exist');
  assert.equal(appHtml.includes('id="sql1ExamContainer"'), true, 'SQL Module 01 exam container must exist');
  assert.equal(appHtml.includes('function setSqlSimPreset('), true, 'SQL simulator preset controller must exist');
  assert.equal(appHtml.includes("submitExam('sql1')"), true, 'SQL exam submit handler must be wired');

  // Verify every sql1* data-i18n key used in workspace-sql1 exists in both i18n.ar and i18n.en
  const wsStart = appHtml.indexOf('id="workspace-sql1"');
  const wsEnd = appHtml.indexOf('</main>', wsStart);
  const wsHtml = appHtml.slice(wsStart, wsEnd);
  const usedKeys = [...new Set([...wsHtml.matchAll(/data-i18n="(sql1[A-Za-z0-9]+)"/g)].map(m => m[1]))];
  assert.ok(usedKeys.length >= 60, `Expected 60+ SQL i18n keys, found ${usedKeys.length}`);

  const i18nStart = appHtml.indexOf('const i18n = {');
  const enStart = appHtml.indexOf('\n      en: {', i18nStart);
  const i18nEnd = appHtml.indexOf('const treeNodes = {', enStart);
  const arBlock = appHtml.slice(i18nStart, enStart);
  const enBlock = appHtml.slice(enStart, i18nEnd);

  const missingAr = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(arBlock));
  const missingEn = usedKeys.filter(k => !new RegExp(`\\b${k}:`).test(enBlock));
  assert.deepEqual(missingAr, [], `Missing Arabic i18n keys: ${missingAr.join(', ')}`);
  assert.deepEqual(missingEn, [], `Missing English i18n keys: ${missingEn.join(', ')}`);
});

test('SQL Keys & Relationship Simulator state machine, FK->PK linking, and DDL generation run cleanly', () => {
  const start = appHtml.indexOf('const SQL_SIM_PRESETS = {');
  const end = appHtml.indexOf('function renderExam(modKey)', start);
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
    `${appHtml.slice(start, end)}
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

  const i18nStart = appHtml.indexOf('const i18n = {');
  const enStart = appHtml.indexOf('\n      en: {', i18nStart);
  const i18nEnd = appHtml.indexOf('const treeNodes = {', enStart);
  const arBlock = appHtml.slice(i18nStart, enStart);
  const enBlock = appHtml.slice(enStart, i18nEnd);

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
  assert.equal(appHtml.includes('streamText: async (message, observer, extras)'), true, 'NLUX adapter must use streamText');
  assert.equal(appHtml.includes('stream: true'), true, 'Frontend must request streaming responses');
  assert.equal(appHtml.includes('mizanReady:'), true, 'Mizan ready i18n key must exist');
});




