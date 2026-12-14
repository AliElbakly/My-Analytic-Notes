/* =========================================
   STATE & TRACK DIRECTORY DATA
========================================= */
let currentLang = 'ar';
let currentTrack = 'excel';
let activeModuleId = null;
const moduleInitState = { ex1: null, m1: null, m2: null, m3: null, sql1: null };
let currentTreeKey = 'nominal';
let currentDispMode = 'tight';
let currentDistKey = 'normal';
let currentOsMode = 'win';
let currentM3TwoMeansKey = 'paired';
let currentCiSimMode = 'z';

const SVG_ARROW_RIGHT = `<svg class="w-4 h-4 shrink-0 icon-dir card-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const SVG_CLOCK = `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
const SVG_CHECK_CIRCLE = `<svg class="w-4 h-4 shrink-0 inline-block align-text-bottom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
const SVG_X_CIRCLE = `<svg class="w-4 h-4 shrink-0 inline-block align-text-bottom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;

const tracksDirectory = {
  excel: {
    badge: 'TRACK 01 • MICROSOFT EXCEL',
    arTitle: 'مسار الإكسل لتحليل البيانات (Microsoft Excel)',
    enTitle: 'Excel for Data Analytics Track',
    arDesc: 'نقطة البداية لكل محلل بيانات: إتقان واجهة إكسل، التنقل والاختصارات الاحترافية (Windows & macOS)، معيار التنسيق المؤسسي، الدوال، والجداول المحورية.',
    enDesc: 'The essential starting point for every analyst: mastering the Excel interface, Windows & macOS shortcuts, corporate formatting standards, formulas, and Pivot Tables.',
    modules: [
      {
        id: 'ex1',
        ready: true,
        code: 'EXCEL • MODULE 01',
        arTitle: 'الوحدة الأولى: واجهة إكسل، التنقل، والاختصارات الأساسية',
        enTitle: 'Module 01: Excel Interface, Navigation & Essential Shortcuts',
        arDesc: 'Workbook مقابل Sheet، الصفوف والأعمدة والخلايا، Name Box و Formula Bar، تخصيص الـ Ribbon، اختصارات التحديد والـ AutoFill والـ Clear، ولصق القيم وتنسيق الشيت الاحترافي.',
        enDesc: 'Workbook vs. Sheet, Rows/Columns/Cells, Name Box & Formula Bar, Ribbon customization, Smart Selection, AutoFill & Clear options, Paste Values, and Corporate Sheet SOP.',
        svg: `<svg viewBox="0 0 220 110" direction="ltr" class="w-[196px] h-[98px]" aria-hidden="true">
          <rect x="20" y="14" width="180" height="82" rx="7" fill="#0F172A" stroke="#2DD4BF" stroke-width="2"/>
          <rect x="20" y="14" width="180" height="17" rx="6" fill="#134E4A"/>
          <rect x="27" y="18" width="26" height="9" rx="2.5" fill="#0F172A" stroke="#2DD4BF" stroke-width="1"/>
          <text x="40" y="25" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="6.5" font-weight="700" text-anchor="middle">B4</text>
          <rect x="58" y="18" width="134" height="9" rx="2.5" fill="#0F172A" stroke="#334155" stroke-width="1"/>
          <text x="64" y="25" fill="#E2E8F0" font-family="IBM Plex Mono" font-size="6.5" text-anchor="start">=SUM(B2:B3)</text>
          <line x1="20" y1="44" x2="200" y2="44" stroke="#334155" stroke-width="1.2"/>
          <line x1="20" y1="60" x2="200" y2="60" stroke="#334155" stroke-width="1.2"/>
          <line x1="20" y1="76" x2="200" y2="76" stroke="#334155" stroke-width="1.2"/>
          <line x1="46" y1="31" x2="46" y2="96" stroke="#334155" stroke-width="1.2"/>
          <line x1="97" y1="31" x2="97" y2="96" stroke="#334155" stroke-width="1.2"/>
          <line x1="148" y1="31" x2="148" y2="96" stroke="#334155" stroke-width="1.2"/>
          <rect x="47" y="61" width="49" height="14" fill="rgba(45,212,191,0.22)" stroke="#2DD4BF" stroke-width="2"/>
          <rect x="93" y="72" width="5" height="5" fill="#2DD4BF"/>
          <text x="71" y="40" fill="#94A3B8" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">B</text>
          <text x="122" y="40" fill="#94A3B8" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">C</text>
          <text x="174" y="40" fill="#94A3B8" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">D</text>
          <text x="33" y="70" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">4</text>
          <rect x="108" y="49" width="28" height="6" rx="2" fill="#38BDF8" opacity="0.8"/>
          <rect x="158" y="49" width="30" height="6" rx="2" fill="#FBBF24" opacity="0.85"/>
          <rect x="108" y="65" width="32" height="6" rx="2" fill="#38BDF8" opacity="0.8"/>
          <rect x="158" y="81" width="24" height="6" rx="2" fill="#2DD4BF" opacity="0.9"/>
        </svg>`
      },
      {
        id: 'ex2', ready: false, code: 'EXCEL • MODULE 02',
        arTitle: 'دوال البحث والتجميع الشرطي', enTitle: 'Lookup & Conditional Formulas',
        arDesc: 'XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, AVERAGEIFS لبناء تقارير مالية وتشغيلية دقيقة.',
        enDesc: 'XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, and AVERAGEIFS for operational reporting.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true"><rect x="35" y="20" width="150" height="70" rx="6" fill="none" stroke="#2DD4BF" stroke-width="2"/><line x1="35" y1="42" x2="185" y2="42" stroke="#2DD4BF" stroke-width="2"/><line x1="85" y1="20" x2="85" y2="90" stroke="#475569" stroke-width="1.5"/><line x1="135" y1="20" x2="135" y2="90" stroke="#475569" stroke-width="1.5"/></svg>`
      },
      {
        id: 'ex3', ready: false, code: 'EXCEL • MODULE 03',
        arTitle: 'الجداول المحورية (Pivot Tables)', enTitle: 'Pivot Tables & Interactive Slicers',
        arDesc: 'تلخيص مئات الآلاف من السجلات وبناء لوحات متابعة تفاعلية للإدارة.',
        enDesc: 'Summarizing hundreds of thousands of rows into interactive executive Pivot dashboards.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true"><rect x="45" y="35" width="26" height="50" rx="3" fill="#2DD4BF"/><rect x="85" y="20" width="26" height="65" rx="3" fill="#38BDF8"/><rect x="125" y="45" width="26" height="40" rx="3" fill="#A78BFA"/></svg>`
      }
    ]
  },
  statistics: {
    badge: 'TRACK 02 • STATISTICS',
    arTitle: 'مسار الإحصاء وتحليل البيانات (Statistics)',
    enTitle: 'Statistics for Data Analytics Track',
    arDesc: 'اختر الوحدة التعليمية واضغط على البطاقة لفتح الشرح الكامل، القوانين، المحاكاة التفاعلية، ودراسة الحالة.',
    enDesc: 'Click any module card below to open its full interactive guide, formulas, simulators, and business case study.',
    modules: [
      {
        id: 'm1',
        ready: true,
        code: 'MODULE 01',
        arTitle: 'أساسيات الإحصاء الوصفي',
        enTitle: 'Basics of Descriptive Statistics',
        arDesc: 'المجتمع والعينة، شجرة البيانات، الرسومات (Pareto, Histogram, Crosstab, Scatter)، المركز، التشتت (CV)، والارتباط.',
        enDesc: 'Population vs. Sample, Data Tree, Visuals (Pareto, Histogram, Crosstab, Scatter), Center, CV, and Correlation.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true">
          <line x1="25" y1="90" x2="195" y2="90" stroke="#475569" stroke-width="2"/>
          <rect x="38" y="55" width="22" height="35" rx="3" fill="#38BDF8"/>
          <rect x="60" y="30" width="22" height="60" rx="3" fill="#2DD4BF"/>
          <rect x="82" y="20" width="22" height="70" rx="3" fill="#2DD4BF"/>
          <rect x="104" y="42" width="22" height="48" rx="3" fill="#38BDF8"/>
          <path d="M135 85 C150 85, 158 25, 172 25 C186 25, 192 85, 205 85" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: 'm2',
        ready: true,
        code: 'MODULE 02',
        arTitle: 'التوزيعات الاحتمالية والتقدير',
        enTitle: 'Probability Distributions & Estimation',
        arDesc: 'Normal & Binomial & Uniform، التوحيد القياسي (Z-Score)، النهاية المركزية (CLT)، والخطأ المعياري وفترة الثقة.',
        enDesc: 'Normal, Binomial & Uniform distributions, Standardization (Z-Score), CLT, Standard Error, and Confidence Intervals.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true">
          <line x1="20" y1="88" x2="200" y2="88" stroke="#475569" stroke-width="2"/>
          <path d="M 25 88 C 65 88, 82 20, 110 20 C 138 20, 155 88, 195 88" fill="rgba(45,212,191,0.20)" stroke="#2DD4BF" stroke-width="3"/>
          <line x1="110" y1="20" x2="110" y2="88" stroke="#FBBF24" stroke-width="2" stroke-dasharray="4,3"/>
          <line x1="82" y1="45" x2="82" y2="88" stroke="#38BDF8" stroke-width="1.5"/>
          <line x1="138" y1="45" x2="138" y2="88" stroke="#38BDF8" stroke-width="1.5"/>
        </svg>`
      },
      {
        id: 'm3',
        ready: true,
        code: 'MODULE 03',
        arTitle: 'فترات الثقة ومقارنة متوسطين',
        enTitle: 'Confidence Intervals & Comparing Two Means',
        arDesc: 'تشريح Confidence Interval و Lower/Upper Bound، مكونات Margin of Error، التوزيع الطبيعي Z مقابل t-Student، ومقارنة Dependent مقابل Independent Samples.',
        enDesc: 'Confidence Interval bounds (Lower & Upper), Margin of Error levers, Z vs. t-Student & Degrees of Freedom, and Dependent vs. Independent two-sample estimation.',
        svg: `<svg viewBox="0 0 220 110" direction="ltr" class="w-[196px] h-[98px]" aria-hidden="true">
          <line x1="16" y1="68" x2="204" y2="68" stroke="#475569" stroke-width="1.6"/>
          <path d="M 22 68 C 36 68, 46 66, 54 61 L 54 68 Z" fill="rgba(251,113,133,0.72)"/>
          <path d="M 166 61 C 174 66, 184 68, 198 68 L 166 68 Z" fill="rgba(251,113,133,0.72)"/>
          <path d="M 54 68 L 54 61 C 72 50, 86 16, 110 16 C 134 16, 148 50, 166 61 L 166 68 Z" fill="rgba(45,212,191,0.28)"/>
          <path d="M 22 68 C 52 68, 76 16, 110 16 C 144 16, 168 68, 198 68" fill="none" stroke="#2DD4BF" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="54" y1="56" x2="54" y2="68" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="2.5,2"/>
          <line x1="166" y1="56" x2="166" y2="68" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="2.5,2"/>
          <line x1="110" y1="16" x2="110" y2="68" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="3,2.5"/>
          <text x="110" y="45" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="9.5" font-weight="700" text-anchor="middle">95%</text>
          <text x="34" y="56" fill="#FDA4AF" font-family="IBM Plex Mono" font-size="6.8" font-weight="700" text-anchor="middle">α/2=2.5%</text>
          <text x="186" y="56" fill="#FDA4AF" font-family="IBM Plex Mono" font-size="6.8" font-weight="700" text-anchor="middle">α/2=2.5%</text>
          <line x1="54" y1="86" x2="166" y2="86" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="54" y1="80" x2="54" y2="92" stroke="#38BDF8" stroke-width="2.2"/>
          <line x1="166" y1="80" x2="166" y2="92" stroke="#38BDF8" stroke-width="2.2"/>
          <circle cx="110" cy="86" r="4.2" fill="#FBBF24" stroke="#0F172A" stroke-width="1.4"/>
          <text x="54" y="103" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">Lower</text>
          <text x="110" y="103" fill="#FBBF24" font-family="IBM Plex Mono" font-size="7.5" font-weight="700" text-anchor="middle">x̄ (PE)</text>
          <text x="166" y="103" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="7" font-weight="700" text-anchor="middle">Upper</text>
        </svg>`
      },
      {
        id: 'm4',
        ready: false,
        code: 'MODULE 04',
        arTitle: 'اختبار الفرضيات وتجارب الأعمال',
        enTitle: 'Hypothesis Testing & A/B Tests',
        arDesc: 'الفرضية الصفرية والبديلة (H₀ vs H₁)، قيمة الاحتمال (p-value)، واختبارات t-test لاتخاذ قرارات الأعمال.',
        enDesc: 'Null vs. Alternative Hypothesis (H₀ vs H₁), p-values, and t-tests for business A/B experimentation.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true">
          <line x1="20" y1="88" x2="200" y2="88" stroke="#475569" stroke-width="2"/>
          <path d="M 25 88 C 60 88, 75 24, 100 24 C 125 24, 140 88, 175 88" fill="none" stroke="#94A3B8" stroke-width="2.5"/>
          <path d="M 145 72 C 155 82, 165 88, 175 88 L 145 88 Z" fill="#FB7185"/>
          <text x="110" y="16" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="10" text-anchor="middle">p-value &lt; 0.05</text>
        </svg>`
      }
    ]
  },
  sql: {
    badge: 'TRACK 03 • SQL DATABASES',
    arTitle: 'مسار قواعد البيانات والاستعلام (SQL)',
    enTitle: 'SQL for Data Analytics Track',
    arDesc: 'فهم قواعد البيانات العلائقية، لغة SQL (DDL/DML/DCL/TCL)، تصميم الجداول والمفاتيح والعلاقات، والاستعلامات التحليلية.',
    enDesc: 'Mastering relational databases, SQL syntax (DDL/DML/DCL/TCL), schema keys & relationships, and analytical queries.',
    modules: [
      {
        id: 'sql1',
        ready: true,
        code: 'SQL • MODULE 01',
        arTitle: 'الوحدة الأولى: أساسيات SQL، قواعد البيانات العلائقية، والمفاتيح والعلاقات',
        enTitle: 'Module 01: SQL Foundations, Relational Databases & Keys',
        arDesc: 'تشريح الجدول (Entity, Record, Field)، SQL كلغة Declarative و Optimizer، أوامر DDL/DML/DCL/TCL، Databases مقابل Spreadsheets، مخطط ER و Relational Schema، ومحاكي المفاتيح والعلاقات (PK, FK, UK).',
        enDesc: 'Table anatomy (Entity, Record, Field), Declarative SQL & Optimizer, DDL/DML/DCL/TCL, Databases vs. Spreadsheets, ER & Relational Schema, plus an interactive PK/FK/UK relationship simulator.',
        svg: `<svg viewBox="0 0 220 110" direction="ltr" class="w-[196px] h-[98px]" aria-hidden="true">
          <rect x="14" y="18" width="76" height="72" rx="7" fill="#0F172A" stroke="#2DD4BF" stroke-width="2"/>
          <rect x="14" y="18" width="76" height="17" rx="6" fill="#134E4A"/>
          <text x="52" y="29" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="6.8" font-weight="700" text-anchor="middle">customers</text>
          <text x="22" y="49" fill="#2DD4BF" font-family="IBM Plex Mono" font-size="6.5" font-weight="800" text-decoration="underline">cust_id (PK)</text>
          <text x="22" y="63" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="6.2">full_name</text>
          <text x="22" y="77" fill="#FBBF24" font-family="IBM Plex Mono" font-size="6.2">email (UK)</text>
          <rect x="130" y="18" width="76" height="72" rx="7" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
          <rect x="130" y="18" width="76" height="17" rx="6" fill="#1E3A8A"/>
          <text x="168" y="29" fill="#BAE6FD" font-family="IBM Plex Mono" font-size="6.8" font-weight="700" text-anchor="middle">orders</text>
          <text x="138" y="49" fill="#2DD4BF" font-family="IBM Plex Mono" font-size="6.5" font-weight="800" text-decoration="underline">order_id</text>
          <text x="138" y="63" fill="#38BDF8" font-family="IBM Plex Mono" font-size="6.5" font-weight="700">cust_id (FK)</text>
          <text x="138" y="77" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="6.2">total_usd</text>
          <path d="M 90 46 C 110 46, 110 60, 130 60" fill="none" stroke="#FBBF24" stroke-width="2.2"/>
          <line x1="94" y1="41" x2="94" y2="51" stroke="#FBBF24" stroke-width="2"/>
          <line x1="122" y1="60" x2="130" y2="55" stroke="#FBBF24" stroke-width="1.8"/>
          <line x1="122" y1="60" x2="130" y2="65" stroke="#FBBF24" stroke-width="1.8"/>
          <text x="110" y="39" fill="#FBBF24" font-family="IBM Plex Mono" font-size="7" font-weight="800" text-anchor="middle">1 : N</text>
        </svg>`
      },
      {
        id: 'sql2', ready: false, code: 'SQL • MODULE 02',
        arTitle: 'أساسيات الاستعلام والتجميع', enTitle: 'SELECT, WHERE, GROUP BY & HAVING',
        arDesc: 'فلترة السجلات وحساب مؤشرات الأداء لكل فرع أو فئة منتجات.',
        enDesc: 'Filtering records and computing KPIs across branches and product lines.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true"><ellipse cx="110" cy="30" rx="50" ry="12" fill="none" stroke="#38BDF8" stroke-width="2"/><path d="M60 30 V75 C60 82 160 82 160 75 V30" fill="none" stroke="#38BDF8" stroke-width="2"/></svg>`
      },
      {
        id: 'sql3', ready: false, code: 'SQL • MODULE 03',
        arTitle: 'ربط الجداول والدوال التحليلية', enTitle: 'JOINS, CTEs & Window Functions',
        arDesc: 'دمج جداول العملاء والطلبات وحساب الترتيب والمجاميع التراكمية.',
        enDesc: 'Joining customer and order tables and computing rankings and running totals.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true"><circle cx="92" cy="55" r="28" fill="rgba(45,212,191,0.22)" stroke="#2DD4BF" stroke-width="2"/><circle cx="128" cy="55" r="28" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2"/></svg>`
      }
    ]
  },
  cleaning: {
    badge: 'TRACK 04 • DATA CLEANING',
    arTitle: 'مسار تنظيف وتجهيز البيانات (Data Cleaning)',
    enTitle: 'Data Cleaning & Preparation Track',
    arDesc: 'تحويل البيانات الخام المليئة بالأخطاء والتكرارات إلى جداول نظيفة جاهزة للتحليل.',
    enDesc: 'Transforming messy, duplicate, or inconsistent raw exports into analysis-ready datasets.',
    modules: [
      {
        id: 'cl1', ready: false, code: 'CLEANING • MODULE 01',
        arTitle: 'معالجة القيم المفقودة والتكرارات', enTitle: 'Missing Values, Duplicates & Outliers',
        arDesc: 'تنظيف البيانات باستخدام Power Query واكتشاف القيم الشاذة بـ Z-Score و IQR.',
        enDesc: 'Cleaning datasets with Power Query and detecting anomalies via Z-Score and IQR.',
        svg: `<svg viewBox="0 0 220 110" class="w-[196px] h-[98px]" aria-hidden="true"><polygon points="55,25 165,25 125,65 125,90 95,90 95,65" fill="rgba(45,212,191,0.2)" stroke="#2DD4BF" stroke-width="2" stroke-linejoin="round"/></svg>`
      }
    ]
  }
};

/* =========================================
   NAVIGATION: DIRECTORY VS MODULE WORKSPACE
========================================= */
const PREFS_STORAGE_KEY = 'dan_prefs_v1';
const EXAMS_STORAGE_KEY = 'dan_exams_v1';

function safeStorageGet(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // Ignore storage quota or private-browsing failures
  }
}

function saveUserPrefs() {
  safeStorageSet(PREFS_STORAGE_KEY, {
    lang: currentLang,
    paper: document.body.classList.contains('day-paper-mode'),
    ambient: typeof ambientCanvasCtrl !== 'undefined' ? ambientCanvasCtrl.isEnabled() : true
  });
}

function saveExamsProgress() {
  const snapshot = {};
  for (const [modKey, ex] of Object.entries(examsStore)) {
    snapshot[modKey] = {
      submitted: Boolean(ex.submitted),
      answers: Array.isArray(ex.answers) ? ex.answers.slice() : []
    };
  }
  safeStorageSet(EXAMS_STORAGE_KEY, snapshot);
}

function updateUrlHash(hashValue) {
  if (typeof window === 'undefined' || !window.location) return;
  const desired = hashValue.startsWith('#') ? hashValue : `#${hashValue}`;
  if (window.location.hash !== desired) {
    try {
      window.history.pushState(null, '', desired);
    } catch (_) {
      window.location.hash = desired;
    }
  }
}

function isolateInlineLatin(text) {
  if (currentLang !== 'ar') return text;
  return String(text || '').replace(/\(([A-Za-z0-9][A-Za-z0-9 ,.&+\-\/₀-₉]*)\)/g, '(<bdi dir="ltr">$1</bdi>)');
}

function scrollToTopSmooth() {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function ensureModuleRendered(modId, force = false) {
  if (!Object.prototype.hasOwnProperty.call(moduleInitState, modId)) return;
  const prevLang = moduleInitState[modId];
  const isFirstInit = prevLang === null;
  if (!force && prevLang === currentLang) return;

  if (modId === 'ex1') {
    renderEx1SelectionTable();
    if (isFirstInit) {
      setExOsMode(currentOsMode);
      exSimReset(true);
    } else {
      renderExSimGrid();
    }
    renderSopPreview();
  } else if (modId === 'm1') {
    selectTreeNode(currentTreeKey);
    renderDispersionLab(currentDispMode);
  } else if (modId === 'm2') {
    selectDist(currentDistKey);
    updateZScore();
    updateSE();
  } else if (modId === 'm3') {
    selectTwoMeansCase(currentM3TwoMeansKey);
    updateCiSimulator();
    renderCaseTables();
  } else if (modId === 'sql1') {
    if (isFirstInit) {
      setSqlSimPreset('1n');
    } else if (typeof renderSqlSimulator === 'function') {
      renderSqlSimulator();
    }
  }

  if (examsStore[modId]) {
    renderExam(modId);
    if (examsStore[modId].submitted) submitExam(modId, true);
  }
  moduleInitState[modId] = currentLang;
}

function openTrackDirectory(trackKey, opts = {}) {
  if (!tracksDirectory[trackKey]) trackKey = 'excel';
  currentTrack = trackKey;
  activeModuleId = null;
  ['excel', 'statistics', 'sql', 'cleaning'].forEach(t => {
    const btn = document.getElementById('nav-' + t);
    const isActive = t === trackKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('.workspace-view').forEach(v => v.classList.remove('active'));
  document.getElementById('directory-view').classList.add('active');

  renderDirectoryCards();
  if (typeof ambientCanvasCtrl !== 'undefined') ambientCanvasCtrl.setTrack(trackKey);
  if (typeof aiTutorCtrl !== 'undefined') aiTutorCtrl.updateContextBadge();
  if (!opts.skipHash) updateUrlHash(trackKey);
  if (!opts.skipScroll) scrollToTopSmooth();
  updateBackToTopUI();
}

function openModuleWorkspace(modId, opts = {}) {
  document.querySelectorAll('.workspace-view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('workspace-' + modId);
  if (target) {
    target.classList.add('active');
    activeModuleId = modId;
    const trackForMod = modId.startsWith('ex')
      ? 'excel'
      : modId.startsWith('sql')
        ? 'sql'
        : modId.startsWith('cl')
          ? 'cleaning'
          : ((modId === 'm1' || modId === 'm2' || modId === 'm3') ? 'statistics' : currentTrack);
    currentTrack = trackForMod;
    ['excel', 'statistics', 'sql', 'cleaning'].forEach(t => {
      const btn = document.getElementById('nav-' + t);
      if (btn) {
        const isActive = t === trackForMod;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
    });
    ensureModuleRendered(modId);
    if (typeof ambientCanvasCtrl !== 'undefined') ambientCanvasCtrl.setTrack(trackForMod);
    if (typeof aiTutorCtrl !== 'undefined') aiTutorCtrl.updateContextBadge();
    if (modId === 'sql1' && typeof renderSqlSimulator === 'function') {
      setTimeout(() => renderSqlSimulator(), 30);
    }
    if (!opts.skipHash) updateUrlHash(`${trackForMod}/${modId}`);
    if (!opts.skipScroll) scrollToTopSmooth();
    updateBackToTopUI();
  }
}

function renderDirectoryCards() {
  const t = tracksDirectory[currentTrack];
  document.getElementById('dirTrackBadge').textContent = t.badge;
  document.getElementById('dirTrackTitle').textContent = (currentLang === 'ar') ? t.arTitle : t.enTitle;
  document.getElementById('dirTrackDesc').textContent = (currentLang === 'ar') ? t.arDesc : t.enDesc;

  const readyCount = t.modules.filter(m => m.ready).length;
  const totalCount = t.modules.length;
  const statsEl = document.getElementById('dirTrackStats');
  if (statsEl) {
    const readyLabel = currentLang === 'ar' ? 'وحدات تفاعلية متاحة' : 'Interactive Ready';
    const totalLabel = currentLang === 'ar' ? 'إجمالي الوحدات' : 'Total Modules';
    statsEl.innerHTML = `
      <div class="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 text-center min-w-[116px]">
        <div class="mono text-xl font-extrabold text-[var(--brand-teal)]">${readyCount}</div>
        <div class="text-xs font-bold text-[var(--text-muted)]">${readyLabel}</div>
      </div>
      <div class="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 text-center min-w-[116px]">
        <div class="mono text-xl font-extrabold text-[var(--text-primary)]">${totalCount}</div>
        <div class="text-xs font-bold text-[var(--text-muted)]">${totalLabel}</div>
      </div>
    `;
  }

  const grid = document.getElementById('moduleCardsContainer');
  const cardsHtml = [];
  t.modules.forEach(m => {
    const title = isolateInlineLatin((currentLang === 'ar') ? m.arTitle : m.enTitle);
    const desc = isolateInlineLatin((currentLang === 'ar') ? m.arDesc : m.enDesc);
    const ctaText = m.ready
      ? (currentLang === 'ar' ? 'اضغط لفتح الوحدة' : 'Click to Open Module')
      : (currentLang === 'ar' ? 'قريباً في السلسلة' : 'Coming Soon');
    const statusBadge = m.ready
      ? `<span class="card-status-pill card-status-ready"><span class="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true"></span>${currentLang === 'ar' ? 'تفاعلي' : 'Interactive'}</span>`
      : `<span class="card-status-pill card-status-soon">${SVG_CLOCK}<span>${currentLang === 'ar' ? 'قريباً' : 'Upcoming'}</span></span>`;

    const innerMarkup = `
      <div class="card-cover-svg">
        ${statusBadge}
        ${m.svg}
      </div>
      <div class="card-door-body">
        <div>
          <div class="card-mod-code">${m.code}</div>
          <h3>${title}</h3>
          <p>${desc}</p>
        </div>
        <div class="card-door-footer" style="color:${m.ready ? 'var(--brand-teal)' : 'var(--text-muted)'};">
          <span>${ctaText}</span>
          ${m.ready ? SVG_ARROW_RIGHT : SVG_CLOCK}
        </div>
      </div>
    `;

    if (m.ready) {
      cardsHtml.push(`<button type="button" class="module-door-card" onclick="openModuleWorkspace('${m.id}')">${innerMarkup}</button>`);
    } else {
      cardsHtml.push(`<article class="module-door-card coming-soon" aria-disabled="true">${innerMarkup}</article>`);
    }
  });
  grid.innerHTML = cardsHtml.join('');
}

/* =========================================
   BILINGUAL DICTIONARY FOR WORKSPACE 1 & 2
========================================= */
const i18n = {
  ar: {
    skipMain: 'تخطي إلى المحتوى الرئيسي',
    ambientBg: 'خلفية تفاعلية',
    backToTop: 'العودة للأعلى',
    tutorFab: 'اسأل ميزان',
    tutorTitle: 'ميزان • Mizan',
    tutorClose: 'إغلاق ميزان',
    tutorFootnote: 'ميزان مرتبط بالدرس • Streaming',
    mizanReady: 'جاهز',
    navStat: 'Statistics',
    navExcel: 'Excel',
    navSql: 'SQL',
    navClean: 'Data Cleaning',
    backToMods: 'العودة إلى بطاقات الوحدات (Modules)',
    m1HeroTitle: 'الوحدة الأولى: أساسيات الإحصاء الوصفي وتحليل البيانات',
    m1HeroSub: 'المدخل التأسيسي لسلسلة تحليل البيانات: المجتمع والعينة، شجرة البيانات ومستويات القياس، الجداول التكرارية والرسومات البيانية (Bar, Pie, Pareto, Histogram, Crosstab, Scatter)، مقاييس النزعة والتشتت (CV)، التغاير والارتباط، مع حالة تطبيقية لشركة اتصالات وتجارة إلكترونية.',
    m1CheatTitle: 'Module 01 — ورقة القوانين الإحصائية',
    m1Cheat1: 'المتوسط الحسابي والوسيط',
    m1Cheat2: 'عرض الفئة والتكرار النسبي',
    m1Cheat3: 'التباين والانحراف ومعامل الاختلاف',
    m1Cheat4: 'التغاير ومعامل الارتباط',
    m1CheatLegend: '<strong>مفتاح الرموز السريع:</strong> <span class="mono">&Sigma;</span> = المجموع • <span class="mono">x<sub>i</sub>, y<sub>i</sub></span> = قيم المتغيرين • <span class="mono">x&#772;, y&#772; / &mu;</span> = متوسط العينة / المجتمع (ميو) • <span class="mono">s<sub>x</sub>, s<sub>y</sub> / &sigma;</span> = انحراف العينة / المجتمع (سيجما) • <span class="mono">L, S</span> = أكبر وأصغر قيمة • <span class="mono">k</span> = عدد الفئات • <span class="mono">f</span> = التكرار.',
    m1Ch1Title: 'المجتمع والعينة وشجرة البيانات ومستويات القياس',
    m1PopTitle: '1. المجتمع الإحصائي (Population • P / N)',
    m1PopDesc: 'يشمل <strong>جميع</strong> العناصر أو الأفراد محل الدراسة دون استثناء، وتُسمى مقاييسه معلمات (Parameters).',
    m1PopIdea: '<strong>تطبيق عملي:</strong> قاعدة بيانات جميع عملاء شركة اتصالات (5 مليون مشترك) لحساب إجمالي الإيرادات الشهرية بدقة مطلقة من نظام الفوترة.',
    m1SampTitle: '2. العينة الإحصائية (Sample • S / n)',
    m1SampDesc: 'جزء ممثّل يتم سحبه من المجتمع لتوفير الوقت والتكلفة، وتُسمى مقاييسه إحصاءات (Statistics).',
    m1SampIdea: '<strong>تطبيق عملي:</strong> اختيار 1,000 مكالمة عشوائية من أصل 200,000 مكالمة أسبوعية في مركز خدمة العملاء لتقييم جودة الخدمة.',
    m1TreeRoot: 'أنواع البيانات ومستويات القياس (Types of Data & Measurement Levels)',
    m1TreeQual: 'بيانات فئوية / وصفية',
    m1TreeNom: 'اسمية (بدون ترتيب)',
    m1TreeOrd: 'ترتيبية (برتب منطقية)',
    m1TreeQuant: 'بيانات رقمية / كمية',
    m1TreeDisc: 'منفصلة (تُعدّ بالواحدة)',
    m1TreeCont: 'متصلة (تُقاس بكسور)',
    m1TreeInt: 'فترية (صفر اعتباري)',
    m1TreeRat: 'نسبية (صفر مطلق)',
    m1Ch2Title: 'الجداول التكرارية والرسومات البيانية <span class="h-sub-pill">Categorical &amp; Numerical Visuals</span>',
    m1PieH: '1. المخطط الدائري <span class="h-sub-pill">Pie Chart</span>',
    m1PieIdea: '<strong>تطبيق عملي:</strong> توزيع الحصة السوقية لمبيعات الشركة حسب طريقة الدفع (كاش 50%، بطاقة 35%، محفظة 15%).',
    m1BarH: '2. الأعمدة البيانية <span class="h-sub-pill">Bar Chart</span>',
    m1BarIdea: '<strong>تطبيق عملي:</strong> مقارنة عدد تذاكر الدعم الفني المفتوحة في كل فرع (القاهرة، الإسكندرية، المنصورة). <strong>ملاحظة:</strong> الأعمدة في <strong>Bar Chart</strong> بينها فراغات لأنها فئات منفصلة، عكس <strong>Histogram</strong> المتلاصق للأرقام المتصلة.',
    m1ParetoH: '3. مخطط باريتو <span class="h-sub-pill">Pareto Diagram</span>',
    m1ParetoIdea: '<strong>تطبيق عملي:</strong> اكتشاف أن 80% من شكاوى العملاء سببها مشكلتان فقط (تأخر الشحن وبطء التطبيق).',
    m1HistH: '4. المدرج التكراري <span class="h-sub-pill">Histogram &amp; Intervals</span>',
    m1HistIdea: '<strong>تطبيق عملي:</strong> تقسيم أعمار 10,000 مستخدم (من <span class="mono">S = 18</span> إلى <span class="mono">L = 68</span>) على <span class="mono">k = 5</span> فئات &larr; عرض الفئة <span class="mono">W = (68 &minus; 18) / 5 = 10</span> سنوات؛ وإذا ضمّت فئة <span class="mono">f = 2,000</span> مستخدم فالتكرار النسبي <span class="mono">Rel Freq = 2,000 / 10,000 = 20%</span>.',
    m1CrossH: '5. الجدول المتقاطع ومخطط التشتت <span class="h-sub-pill">Crosstable &amp; Scatter</span>',
    m1CrossDesc: '<strong>الجدول المتقاطع (Crosstable):</strong> يعرض تقاطع متغيرين فئويين معاً (مثل نوع الباقة &times; المدينة) لمعرفة أي توليفة تحقق أكبر عدد أو مبيعات بلمحة واحدة.',
    m1ScatterIdea: '<strong>مخطط التشتت (Scatter Plot):</strong> يعرض نقطتين رقميتين معاً على محوري <span class="mono">X</span> و <span class="mono">Y</span> لاكتشاف العلاقة بينهما فوراً — مثل رسم الإنفاق الإعلاني مقابل المبيعات أو وقت الانتظار مقابل رضا العملاء.',
    m1Ch3Title: 'المركز، التباين، معامل الاختلاف، والتغاير والارتباط <span class="h-sub-pill">CV &bull; Cov &bull; r</span>',
    m1CenterSkewH: 'مقاييس النزعة المركزية (Mean / Median / Mode) والالتواء (Skewness)',
    m1CenterSkewDesc: '<strong>المتوسط (Mean &bull; x&#772;):</strong> مجموع القيم مقسوماً على عددها (<span class="mono">&Sigma;</span> تعني المجموع، و<span class="mono">x<sub>i</sub></span> كل قيمة). <strong>الوسيط (Median):</strong> القيمة الوسطى <em>بعد ترتيب البيانات تصاعدياً أولاً</em> (إذا كان <span class="mono">n</span> زوجياً نأخذ متوسط القيمتين الوسطيين). <strong>المنوال (Mode):</strong> القيمة الأكثر تكراراً.',
    m1CenterSkewKid: '<strong>متى أختار الوسيط بدل المتوسط؟</strong> عندما توجد <strong>قيم شاذة (Outliers)</strong> أو <strong>التواء (Skewness)</strong> — مثل رواتب شركة فيها 9 موظفين بـ 10 آلاف ومدير واحد بـ 500 ألف! المتوسط ينسحب للأعلى (التواء لليمين <strong>Right-Skewed</strong>)، بينما يبقى <strong>الوسيط</strong> معبّراً بصدق عن الموظف العادي.',
    m1DispTableH: 'جدول حساب التباين والانحراف المعياري:',
    m1DispWhy: '<strong>لماذا هذه الخطوات؟</strong> (1) نربّع <span class="mono">(x<sub>i</sub> &minus; x&#772;)&sup2;</span> حتى لا تلغي الفروق الموجبة والسالبة بعضها إلى صفر. (2) نقسم على <span class="mono">n &minus; 1</span> في العينة لتجنّب تقليل التباين الحقيقي للمجتمع. (3) نأخذ الجذر <span class="mono">s = &radic;s&sup2;</span> للعودة لوحدة القياس الأصلية. (4) نقسم على المتوسط في <strong>CV</strong> للمقارنة العادلة بين مجموعات بمتوسطات أو عملات مختلفة.',
    m1CovCorrH: 'التغاير ومعامل الارتباط <span class="h-sub-pill">Covariance &amp; Correlation</span>',
    m1CorrScale: '<strong>التغاير (<span class="mono">s<sub>xy</sub></span>):</strong> نضرب <span class="mono">(x<sub>i</sub> &minus; x&#772;)(y<sub>i</sub> &minus; y&#772;)</span> فيكون موجباً عند الطردية وسالباً عند العكسية، لكن رقمه يعتمد على وحدة القياس؛ لذا نقسمه على <span class="mono">s<sub>x</sub> &middot; s<sub>y</sub></span> (مثلاً <span class="mono">s<sub>xy</sub> = +40</span> و<span class="mono">s<sub>x</sub> = 5, s<sub>y</sub> = 10</span> &larr; <span class="mono">r = 40 / 50 = +0.80</span> علاقة طردية قوية) لينحصر بين <span class="mono">&minus;1</span> و <span class="mono">+1</span>.',
    m1CovCorrIdea: '<strong>تطبيق عملي:</strong> الارتباط يحل مشكلة أرقام التغاير الضخمة، بينما <span class="mono">r = +0.88</span> بين المظلات والقهوة سببه هطول الأمطار (الارتباط لا يثبت السببية).',
    m1CaseExamTitle: 'دراسة حالة NileConnect واختبار الوحدة الأولى',
    ctCol1: 'الأداة الإحصائية',
    ctCol2: 'الإجراء التحليلي المنفذ',
    ctCol3: 'القرار الإداري الناتج',
    m1ExamTag: 'اختبار Module 01 (6 أسئلة تطبيقية)',
    btnSubmit: 'تصحيح الاختبار',
    btnReset: 'إعادة المحاولة',

    /* MODULE 02 KEYS */
    m2HeroTitle: 'الوحدة الثانية: التوزيعات الاحتمالية والتقدير الإحصائي',
    m2HeroSub: 'شرح مبسط ومباشر (يناسب المبتدئ والطفل) مع تطبيقات عملية في الشركات: شجرة التوزيعات الاحتمالية (Normal, Binomial, Discrete Uniform)، التوحيد القياسي (Standardization) ودرجة Z-Score، نظرية النهاية المركزية (Central Limit Theorem) والخطأ المعياري (Standard Error)، والتقدير بنقطة وفترة الثقة (Confidence Intervals).',
    m2CheatTitle: 'Module 02 — ورقة القوانين ومعادلات Excel',
    m2Cheat1: 'التوزيع الطبيعي والتوحيد القياسي',
    m2Cheat2: 'الخطأ المعياري <span class="h-sub-pill">Standard Error</span>',
    m2Cheat3: 'فترة الثقة <span class="h-sub-pill">Known &sigma; &rarr; Z</span>',
    m2Cheat4: 'توزيع ذي الحدين والمنتظم',
    m2Ch1Title: 'شجرة التوزيعات الاحتمالية <span class="h-sub-pill">Probability Distributions Tree</span>',
    m2DistRoot: 'التوزيعات الاحتمالية <span class="h-sub-pill">Probability Distributions</span>',
    m2NormH: '1. التوزيع الطبيعي <span class="h-sub-pill">Normal</span>',
    m2BinH: '2. توزيع ذي الحدين <span class="h-sub-pill">Binomial</span>',
    m2UniH: '3. التوزيع المنتظم <span class="h-sub-pill">Uniform</span>',
    m2Ch2Title: 'التوحيد القياسي ودرجة <span class="h-sub-pill">Standardization &amp; Z-Score</span>',
    m2ZConceptH: 'تحويل <span class="mono">N(&mu;, &sigma;&sup2;)</span> إلى التوزيع القياسي <span class="mono">N(0, 1)</span>:',
    m2ZKid: '<strong>شرح مبسط:</strong> تخيل أنك جبت <span class="mono">18/20</span> في العلوم (ومتوسط فصلك كان <span class="mono">19/20</span>!)، وأخوك جاب <span class="mono">85/100</span> في الرياضة (ومتوسط فصله كان <span class="mono">60/100</span>!). عشان نعرف مين أشطر فعلاً مقارنة بفصله، بنحوّل الدرجتين لمسطرة موحدة اسمها <strong>Z-Score</strong>: النتيجة <span class="mono">+2.00</span> تعني أعلى من المتوسط بانحرافين معياريين، و<span class="mono">&minus;1.50</span> تعني أقل من المتوسط بـ 1.5 انحراف!',
    m2ZWork: '<strong>تطبيق في الشركات:</strong> مقارنة أداء موظف مبيعات في فرع القاهرة (متوسط الفرع 100 ألف) بموظف في فرع أسوان (متوسط الفرع 40 ألف) لمعرفة من يتفوق على متوسط منطقته بعدد أكبر من الانحرافات المعيارية (<span class="mono">Z</span>).',
    m2ZBridge: '<strong>من Z إلى نسبة مئوية:</strong> يعني <span class="mono">N(0, 1)</span> توزيعاً قياسياً متوسطه <span class="mono">0</span> وتباينه <span class="mono">1</span>؛ لتحويل <span class="mono">Z = +2.00</span> لنسبة مئوية في Excel نكتب <span class="mono">=NORM.S.DIST(2, TRUE)</span> &larr; يعطي <span class="mono">97.7%</span> (أي أعلى من 97.7% من البيانات)، وتقع <span class="mono">95%</span> من القيم تماماً بين <span class="mono">Z = &minus;1.96</span> و <span class="mono">+1.96</span>!',
    m2ZSimH: 'حاسبة Z-Score التفاعلية:',
    m2Ch3Title: 'نظرية النهاية المركزية، الخطأ المعياري، والتقدير وفترة الثقة <span class="h-sub-pill">CLT &bull; SE &bull; CI</span>',
    m2CltH: '1. نظرية النهاية المركزية <span class="h-sub-pill">Central Limit Theorem</span>',
    m2CltKid: '<strong>شرح مبسط:</strong> لو سألت 3 أطفال بس عن مصروفهم ممكن يطلع رقم شاذ، لكن لو سألت مجموعات كل مجموعة فيها 40 طالب (<span class="mono">n &ge; 30</span>)، <strong>متوسطات المجموعات</strong> (وليس البيانات الفردية نفسها!) هترسم شكل الجرس حول الرقم الحقيقي للمدرسة كلها!',
    m2CltWork: '<strong>تطبيق في الشركات:</strong> فواتير التجارة الإلكترونية ملتوية لليمين (<strong>Right-Skewed</strong> بسبب قلة من الطلبات الضخمة)، لكن بفضل CLT تتوزع متوسطات العينات الكبيرة طبيعياً حول متوسط المجتمع <span class="mono">&mu;</span>.',
    m2SeH: '2. الخطأ المعياري <span class="h-sub-pill">Standard Error &bull; SE</span>',
    m2SeDesc: '<strong>الفرق بين <span class="mono">s</span> و <span class="mono">SE</span>:</strong> الانحراف <span class="mono">s</span> يقيس تشتت القيم الفردية عن بعضها، بينما <strong><span class="mono">SE</span></strong> يقيس مقدار تذبذب <em>متوسط العينة</em> لو أعدنا السحب أكثر من مرة (ويصغر كلما زاد <span class="mono">n</span>). نستخدم <span class="mono">&sigma;/&radic;n</span> إذا كان انحراف المجتمع معروفاً، و<span class="mono">s/&radic;n</span> إذا قدرناه من العينة.',
    m2PtH: '3. التقدير بنقطة وفترة الثقة <span class="h-sub-pill">Point vs. CI</span>',
    m2PtKid: '<strong>شرح مبسط:</strong> التقدير بنقطة كأنك بتصطاد سمكة برمح واحد رفيع (رقم واحد)، أما فترة الثقة فهي <strong>شبكة صيد واسعة</strong> تمنحك ثقة 95% أن شبكتك ستلتقط القيمة الحقيقية! عند ثقة <span class="mono">95%</span> يكون هامش الخطأ <span class="mono">&alpha; = 0.05</span> و <span class="mono">Z<sub>&alpha;/2</sub> = 1.96</span> (سنشرحها بالتفصيل في الوحدة الثالثة).',
    m2PtExcelNote: '<strong>مثال سريع وتنبيه Excel:</strong> لو <span class="mono">x&#772; = 100</span>، <span class="mono">&sigma; = 20</span>، <span class="mono">n = 25</span> &larr; <span class="mono">ME = 1.96 &times; (20 / &radic;25) = 7.84</span> فتصبح <span class="mono">95% CI = [92.16 , 107.84]</span>. لاحظ أن <span class="mono">=CONFIDENCE.NORM(0.05, 20, 25)</span> تُرجع <strong><span class="mono">7.84</span> (هامش الخطأ فقط)</strong> ثم تطرحه وتجمعه مع <span class="mono">x&#772;</span>!',
    m2PropH: '4. شروط المقدِّر الجيد: Unbiased & Efficient',
    m2PropD: '<strong>المقدِّر (Estimator):</strong> هو الصيغة التي نحسبها من العينة لتقدير قيمة المجتمع (مثل <span class="mono">x&#772;</span> لتقدير <span class="mono">&mu;</span>).<br><strong>غير متحيز (Unbiased):</strong> متوسط التقديرات يصيب مركز الهدف الحقيقي دون انحراف.<br><strong>كفء (Efficient):</strong> يمتلك أقل تباين (Variance) وأقل خطأ معياري بين كل المقدرات.',
    m2PropWork: '<strong>تطبيق عملي:</strong> في التوزيع الطبيعي المتماثل يتساوى المتوسط والوسيط نظرياً، لكن المتوسط الحسابي (<span class="mono">x&#772;</span>) أكثر كفاءة لأن تذبذبه أقل من عينة لأخرى.',
    m2CaseExamTitle: 'دراسة حالة التوصيل والتحويل واختبار الوحدة الثانية',
    m2CtCol1: 'المفهوم في Module 02',
    m2CtCol2: 'التطبيق في الشركة',
    m2CtCol3: 'القرار الإداري الناتج',
    m2ExamTag: 'اختبار Module 02 (6 أسئلة تطبيقية)',

    /* MODULE 03 KEYS (ARABIC WITH ENGLISH TECHNICAL TERMS) */
    m3HeroTitle: 'الوحدة الثالثة: فترات الثقة ومقارنة متوسطين',
    m3HeroSub: 'بأبسط أسلوب ممكن: بدل تخمين رقم واحد معرض للخطأ، نبني نطاقاً موثوقاً (<span class="mono">Confidence Interval</span>) له حد أدنى (<span class="mono">Lower Bound</span>) وحد أقصى (<span class="mono">Upper Bound</span>). سنتعلّم مكونات <span class="mono">Margin of Error</span> الثلاثة، الفرق البسيط بين <span class="mono">Z</span> و <span class="mono">t-Student</span>، وكيف نقارن متوسطين في تجارب الشركات الحقيقية.',
    m3CheatTitle: 'Module 03 — ورقة قوانين <span class="mono">CI</span> ومعادلات <span class="mono">Excel</span>',
    m3Cheat1: 'الصيغة العامة و <span class="mono">Margin of Error</span>',
    m3Cheat2: 'تباين معلوم <span class="h-sub-pill">Known &sigma;&sup2; &rarr; Z</span>',
    m3Cheat3: 'تباين مجهول <span class="h-sub-pill">Unknown &rarr; t</span>',
    m3Cheat4: 'مقارنة متوسطين <span class="h-sub-pill">Paired vs. Indep.</span>',
    m3Quick1: 'نطاق أمان من <span class="mono">Lower Bound</span> إلى <span class="mono">Upper Bound</span> حول متوسط العينة <span class="mono">x&#772;</span>.',
    m3Quick2: 'لو <span class="mono">&sigma;</span> للمجتمع معروف &rarr; <span class="mono">Z</span>. لو مجهول ومعاك <span class="mono">s</span> بس &rarr; <span class="mono">t-Student</span>.',
    m3Quick3: 'لتضييق النطاق: زوّد <span class="mono">n</span>، أو يكون التشتت <span class="mono">&sigma;/s</span> أصغر، أو خفّض <span class="mono">Confidence Level</span>.',
    m3Quick4: 'نفس الأشخاص قبل/بعد &rarr; <span class="mono">Paired</span>. مجموعتان منفصلتان &rarr; <span class="mono">Independent</span>.',
    m3Ch1Title: 'تشريح فترة الثقة ومستوى الثقة <span class="h-sub-pill">Confidence Interval &bull; PE &bull; 1 &minus; &alpha;</span>',
    m3AnatLineH: '1. خط فترة الثقة <span class="h-sub-pill">Lower Bound &mdash; PE &mdash; Upper Bound</span>',
    m3AnatRule: '<strong>القاعدة في سطر واحد:</strong> نبدأ بمتوسط العينة <span class="mono">x&#772;</span> في النص، نطرح <span class="mono">ME</span> للحد الأدنى (<span class="mono">Lower Bound</span>)، ونجمع <span class="mono">ME</span> للحد الأقصى (<span class="mono">Upper Bound</span>).',
    m3AnatLineDesc: 'تُسمّى القيمة التي نطرحها ونضيفها حول متوسط العينة <span class="mono">Margin of Error (ME = RF &times; SE)</span>، حيث <strong><span class="mono">RF</span> (Reliability Factor / معامل الموثوقية)</strong> هو ببساطة القيمة الحرجة <span class="mono">Z</span> أو <span class="mono">t</span>، وتكوّن مع <span class="mono">Point Estimate (PE)</span> الحد الأدنى (<span class="mono">Lower Bound</span>) والحد الأقصى (<span class="mono">Upper Bound</span>).',
    m3AnatKid: '<strong>شرح مبسط:</strong> تخيل إنك بتخمّن عدد حبات البلي في برطمان! لو قُلت «100 بليّة بالظبط» (<span class="mono">Point Estimate</span>)، ممكن تغلط بـ 3 حبات. لكن لو قُلت «بين 92 و 108 بليّة» (<span class="mono">Confidence Interval</span>)، يبقى <strong>92</strong> هو <span class="mono">Lower Bound</span>، و <strong>108</strong> هو <span class="mono">Upper Bound</span>، والـ <span class="mono">&plusmn;8</span> اللي طرحناه وجمعناه هو <span class="mono">Margin of Error</span>!',
    m3AlphaH: '2. مستوى الثقة وتقسيم الخطأ <span class="h-sub-pill">1 &minus; &alpha; &bull; &alpha;/2</span>',
    m3AlphaRule: '<strong>القاعدة في سطر واحد:</strong> لو ثقتك <span class="mono">95%</span>، يبقى نسبة الغلط <span class="mono">&alpha; = 5%</span> بتتقسم نصين بالظبط: <span class="mono">2.5%</span> شمال و <span class="mono">2.5%</span> يمين.',
    m3AlphaDesc: 'مستوى الثقة <span class="mono">Confidence Level = 1 &minus; &alpha;</span> هو المساحة في المنتصف، أما <span class="mono">&alpha; (Alpha)</span> فهي احتمال أن تقع القيمة الحقيقية خارج النطاق، فتُقسّم بالتساوي على الطرفين (<span class="mono">&alpha;/2</span> في كل ذيل).',
    m3AnatWork: '<strong>تطبيق في الشركات:</strong> محلل التسويق لا يقول للمدير التنفيذي «متوسط إنفاق العميل هو $80 بالضبط»؛ بل يقدّم <span class="mono">95% CI = [$76.20 , $83.80]</span> حتى يضع فريق المالية خطة الميزانية بناءً على <span class="mono">Lower Bound</span> و <span class="mono">Upper Bound</span> الآمنين.',
    m3Ch2Title: 'الحالة الأولى: تباين المجتمع معلوم <span class="h-sub-pill">Known &sigma;&sup2; &rarr; Z-Score</span>',
    m3KnownH: 'متى نستخدم <span class="mono">Z-Score</span>؟ عندما يكون <span class="mono">&sigma;</span> معروفاً مسبقاً!',
    m3KnownRule: '<strong>القاعدة في سطر واحد:</strong> لو عارف تشتت المجتمع الحقيقي <span class="mono">&sigma;</span> &rarr; استخدم <span class="mono">Z</span> (<span class="mono">1.96</span> عند 95%).',
    m3KnownDesc: 'عندما يكون <span class="mono">&sigma;</span> معلوماً من بيانات تاريخية أو مواصفات مصنع، نحسب <span class="mono">Standard Error = &sigma; / &radic;n</span> ثم نضربه في <span class="mono">Z<sub>&alpha;/2</sub></span> لنحصل على <span class="mono">Margin of Error</span>.',
    m3KnownEx: '<strong>مثال سهل خطوة بخطوة:</strong> عينة <span class="mono">n = 36</span> فاتورة بمتوسط <span class="mono">x&#772; = $120</span> و <span class="mono">&sigma; = $18</span> (معلوم):<br>1) <span class="mono">SE = 18 / &radic;36 = 18 / 6 = $3.00</span><br>2) عند <span class="mono">95% CI</span>: <span class="mono">Z<sub>0.025</sub> = 1.96</span> &rarr; <span class="mono">ME = 1.96 &times; 3 = $5.88</span><br>3) <span class="mono">Lower = $114.12</span> | <span class="mono">Upper = $125.88</span>',
    m3KnownKid: '<strong>شرح مبسط:</strong> ماكينة بسكوت شغالة بقالها 10 سنين وإنت عارف بالظبط وزن البسكوتة بيتغيّر قد إيه (<span class="mono">&sigma;</span> معروف). مش محتاج تخمين زيادة؛ بتستخدم مسطرة <span class="mono">Z</span> الثابتة (<span class="mono">1.96</span> لثقة 95%) مباشرة!',
    m3KnownWork: '<strong>تطبيق في الشركات:</strong> في خطوط إنتاج الأغذية والأدوية حيث <span class="mono">&sigma;</span> ثابت ومعلوم من معايير الجودة (ISO)، يستخدم مهندس الجودة <span class="mono">Z</span>-Interval يومياً للتأكد أن متوسط وزن العبوات داخل المواصفات.',
    m3KnownSvgH: 'منحنى التوزيع الطبيعي القياسي <span class="h-sub-pill">95% CI &bull; Z = &plusmn;1.96</span>',
    m3Ch3Title: 'مكونات <span class="mono">Margin of Error</span> ومقايضة الثقة والعرض <span class="h-sub-pill">Confidence vs. Width</span>',
    m3Me3H: 'ممَّ يتكوّن <span class="mono">Margin of Error (ME)</span>؟ ولماذا يكبر أو يصغر؟',
    m3Me3Intro: '<span class="mono">Margin of Error</span> هو المقدار الذي نضيفه ونطرحه من متوسط العينة <span class="mono">x&#772;</span> لحساب <span class="mono">Confidence Interval</span>. ويتكوّن ببساطة من <strong>3 عناصر فقط</strong>: الإحصائية الحرجة (<span class="mono">Z</span> أو <span class="mono">t</span>)، الانحراف المعياري (<span class="mono">&sigma;</span> أو <span class="mono">s</span>)، وحجم العينة (<span class="mono">n</span>).',
    m3Lev1H: 'مستوى الثقة <span class="mono">(1 &minus; &alpha;)</span>',
    m3Lev1D: 'رفع <span class="mono">Confidence Level</span> (مثلاً من 90% إلى 99%) يزيد <span class="mono">Margin of Error</span> فيجعل <span class="mono">Confidence Interval</span> <strong>أوسع</strong>.',
    m3Lev2H: 'الانحراف المعياري <span class="mono">(&sigma; / s)</span>',
    m3Lev2D: 'كلما كان <span class="mono">Standard Deviation</span> أصغر، كانت البيانات متمركزة أكثر حول المتوسط، فيصغر <span class="mono">Margin of Error</span> و<strong>يضيق النطاق</strong>.',
    m3Lev3H: 'حجم العينة <span class="mono">(n)</span>',
    m3Lev3D: 'زيادة حجم العينة <span class="mono">n</span> تصغّر <span class="mono">Margin of Error</span> لأن <span class="mono">&radic;n</span> في المقام، مما يجعل <span class="mono">Confidence Interval</span> <strong>أضيق وأدق</strong> بدون خسارة الثقة.',
    m3TradeH: 'لعبة شد الحبل: كيف نحصل على ثقة عالية ونطاق ضيق معاً؟',
    m3TradeRule: '<strong>القاعدة في سطر واحد:</strong> لو عايز نطاق أدق بنفس ثقة 95% &rarr; الطريقة الوحيدة في إيدك هي <strong>زيادة حجم العينة <span class="mono">n</span></strong>.',
    m3TradeKid: '<strong>شرح مبسط:</strong> لو سألتك «البيتزا هتوصل إمتى؟» وقُلت «بين 1 الظهر و 11 بالليل»، إنت واثق 99.9% إن كلامك صح — بس النطاق واسع ومش مفيد! عشان تدي ميعاد دقيق ولسه واثق 95%، لازم تسأل سواقين أكتر (تزوّد حجم العينة <span class="mono">n</span>)!',
    m3TradeWork: '<strong>تطبيق في الشركات:</strong> لتقليص عرض الفترة إلى النصف (50%&darr;) تحتاج إلى <strong>4 أضعاف حجم العينة (<span class="mono">4n</span>)</strong> لأن <span class="mono">&radic;4 = 2</span> — قاعدة ذهبية عند تحديد ميزانية استبيانات السوق وتجارب A/B.',
    m3TradeSvgH: 'مقارنة بصرية لعرض الفترة <span class="h-sub-pill">x&#772; = 100, &sigma; = 20</span>',
    m3TradeCaption: 'لاحظ: عند مضاعفة العينة 4 مرات (<span class="mono">n=25 &rarr; n=100</span>)، انخفض العرض إلى النصف بالضبط مع الحفاظ على <span class="mono">95% Confidence Level</span>!',
    m3Ch4Title: 'الحالة الثانية: تباين المجتمع مجهول <span class="h-sub-pill">Unknown &sigma;&sup2; &rarr; t-Student</span>',
    m3TH: 'لماذا ننتقل من <span class="mono">Z</span> إلى <span class="mono">t-Student Distribution</span>؟',
    m3TRule: '<strong>القاعدة في سطر واحد:</strong> لو <span class="mono">&sigma;</span> مجهول ومعاك انحراف العينة <span class="mono">s</span> بس &rarr; استبدل <span class="mono">Z</span> بـ <span class="mono">t-Student</span> مع <strong>درجات الحرية</strong> <span class="mono">df (Degrees of Freedom) = n &minus; 1</span>.',
    m3TDesc: 'في واقع الشركات نادراً ما نعرف <span class="mono">&sigma;</span> الحقيقي، فنحسب <span class="mono">s</span> من العينة (ونستهلك درجة حرية واحدة لحساب <span class="mono">x&#772;</span> لذلك <span class="mono">df = n &minus; 1</span>). ولأن <span class="mono">s</span> فيه نسبة عدم يقين، يعطينا <span class="mono">t-Student</span> <strong>أذيالاً أثقل (Heavier Tails)</strong> لتوسيع الفترة قليلاً كحماية إضافية.',
    m3TEx: '<strong>مثال سهل خطوة بخطوة:</strong> عينة <span class="mono">n = 16</span> عميلاً بمتوسط <span class="mono">x&#772; = $85</span> وانحراف العينة <span class="mono">s = $12</span> (<span class="mono">&sigma;</span> مجهول):<br>1) <span class="mono">df = 16 &minus; 1 = 15</span> &rarr; عند <span class="mono">95% CI</span>: <span class="mono">t<sub>15, 0.025</sub> = 2.131</span> (نجلبها من Excel بـ <span class="mono">=T.INV.2T(0.05, 15)</span>)<br>2) <span class="mono">SE = 12 / &radic;16 = $3.00</span> &rarr; <span class="mono">ME = 2.131 &times; 3 = $6.39</span><br>3) <span class="mono">Lower = $78.61</span> | <span class="mono">Upper = $91.39</span>',
    m3TKid: '<strong>شرح مبسط:</strong> لو بتمشي في أوضة ضلمة شوية (لأن <span class="mono">&sigma;</span> الحقيقي مستخبي)، بتفتح دراعاتك أوسع شوية عشان متخبطش في الكرسي! الدراعين الأوسع دول هم <strong>أذيال <span class="mono">t-Student</span></strong>، وكل ما العينة تكبر النور بيزيد و <span class="mono">t</span> يرجع يقرب من <span class="mono">Z</span>.',
    m3TWork: '<strong>تطبيق في الشركات:</strong> عند اختبار ميزة SaaS جديدة على 20 عميلاً فقط، لا يوجد <span class="mono">&sigma;</span> تاريخي؛ استخدام <span class="mono">t-Student</span> يحمي الإدارة من المبالغة في الثقة ويوفر هامش أمان واقعي.',
    m3TSvgH: 'مقارنة المنحنيين <span class="h-sub-pill">Normal Z vs. t-Student</span>',
    m3Ch5Title: 'مقارنة متوسطين: شجرة القرار <span class="h-sub-pill">Dependent vs. Independent Samples</span>',
    m3TreeRoot: 'مقارنة متوسطي عينتين <span class="h-sub-pill">Two-Sample CI</span>',
    m3BrPairedH: 'عينات مترابطة <span class="h-sub-pill">Dependent / Paired</span>',
    m3BrPairedSub: 'نفس الأشخاص قبل وبعد (Before vs. After) أو أزواج متطابقة',
    m3BrIndepH: 'BRANCH B — عينات مستقلة <span class="h-sub-pill">Independent Samples</span>',
    m3B1H: 'تباينان معلومان',
    m3B2H: 'مجهولان ومتساويان',
    m3B3H: 'مجهولان ومختلفان',
    m3ZeroRule: '<strong>قاعدة الصفر لاتخاذ القرار (Zero Rule) + مثال عملي سريع:</strong> إذا كانت فترة الثقة للفرق <strong>لا تحتوي على الصفر</strong> فهناك فرق حقيقي؛ وإذا <strong>شملت الصفر</strong> فالفرق غير حاسم!<br><strong>مثال:</strong> متوسط المبيعات للتصميم الجديد <span class="mono">x&#772;<sub>1</sub> = $54</span> مقابل القديم <span class="mono">x&#772;<sub>2</sub> = $48</span> &larr; الفرق <span class="mono">+$6.00</span> ومع <span class="mono">ME = $2.40</span> تصبح <span class="mono">95% CI = [+$3.60 , +$8.40]</span> (لا تشمل الصفر &larr; التصميم الجديد يرفع الإيرادات فعلياً!).',
    m3SimTitle: 'المختبر التفاعلي لفترة الثقة <span class="h-sub-pill">Live CI &amp; 3-Lever Lab</span>',
    m3SimCtrlH: 'جرّب عناصر فترة الثقة الأربعة (المركز <span class="mono">x&#772;</span> + عناصر <span class="mono">ME</span> الثلاثة)',
    m3ModeZ: 'تباين معلوم (Z)',
    m3ModeT: 'تباين مجهول (t-Student)',
    m3LblConf: 'Confidence Level (1 &minus; &alpha;):',
    m3LblStd: 'Std Dev (&sigma; / s):',
    m3LblN: 'Sample Size (n):',
    m3LblMean: 'Sample Mean (x&#772; / PE):',
    m3SimExcelLbl: 'معادلة Excel الحية لقيمة Margin of Error:',
    m3SimVisH: 'شريط فترة الثقة الحي <span class="h-sub-pill">Lower &mdash; PE &mdash; Upper</span>',
    m3KpiRange: 'Confidence Interval [Lower Bound , Upper Bound]',
    m3KpiMe: 'Margin of Error (ME) &amp; Width',
    m3KpiRf: 'Reliability Factor (RF) &amp; SE',
    m3KpiAlpha: 'Alpha (&alpha;) &amp; Each Tail (&alpha;/2)',
    m3CaseExamTitle: 'دراسة حالة شركة <span class="mono">CartFlow</span> واختبار الوحدة الثالثة <span class="h-sub-pill">E-Commerce &amp; SaaS</span>',
    m3CaseIntroH: 'سيناريو الشركة: <span class="mono">CartFlow</span> <span class="h-sub-pill">E-Commerce &amp; SaaS</span>',
    m3CaseIntroP: 'قبل اعتماد خطة الربع القادم، طلب فريق المنتج والمالية من محلل البيانات الإجابة عن 3 أسئلة حاسمة باستخدام <span class="mono">95% Confidence Intervals</span>: تقدير متوسط قيمة سلة الشراء (<span class="mono">t-Student</span>)، قياس تحسّن سرعة إتمام المهمة لنفس المستخدمين <strong>قبل وبعد</strong> إعادة تصميم الواجهة (<span class="mono">Dependent Samples</span>)، ومقارنة إيراد التحويل بين صفحتي دفع مستقلتين (<span class="mono">Independent Samples &mdash; Welch\'s t</span>).',
    m3CtCol1: 'المفهوم في Module 03',
    m3CtCol2: 'الحسابات والتطبيق في CartFlow',
    m3CtCol3: 'القرار الإداري الناتج',
    m3ExamTag: 'اختبار Module 03 (8 أسئلة تطبيقية)',
    footerTxt: 'ملاحظات تعلم ذاتي في تحليل البيانات — Excel • Statistics • SQL • Data Cleaning',

    /* EXCEL MODULE 01 KEYS */
    ex1HeroTitle: 'الوحدة الأولى: واجهة إكسل، التنقل، والاختصارات الأساسية',
    ex1HeroSub: 'نقطة الانطلاق العملية لكل محلل بيانات: فهم الفرق بين Workbook و Sheet، الصفوف والأعمدة والخلايا و Name Box و Formula Bar، تخصيص شريط الأدوات (Ribbon)، اختصارات التحديد الذكي، خيارات AutoFill و Clear، اختصارات لصق القيم وتنسيق الخلايا لنظامي Windows و macOS، مع محاكاة تفاعلية ومعيار تنسيق الشيت المؤسسي.',
    ex1CheatTitle: 'Excel Module 01 — بطاقة الاختصارات (Win & Mac)',
    ex1Cheat1: 'ملف جديد وورقة جديدة',
    ex1Cheat2: 'تحديد صف أو عمود كامل',
    ex1Cheat3: 'لصق القيم وتنسيق الخلايا',
    ex1Cheat4: 'تكرار الإجراء، تراجع وإعادة',
    ex1CheatNote: '<strong>ملاحظة سريعة:</strong> علامة <span class="mono">+</span> تعني اضغط الأزرار معاً، بينما السهم <span class="mono">&rarr;</span> مع <span class="mono">Alt</span> يعني اضغط زراً تلو الآخر بالتتابع.',
    ex1Ch1Title: 'الفرق بين المصنف وورقة العمل <span class="h-sub-pill">Workbook vs. Worksheet</span>',
    ex1WbHeading: 'Workbook (الملف الكامل) مقابل Sheet (التبويبات الداخلية)',
    ex1WbDesc: '<strong>المصنف (Workbook)</strong> هو ملف إكسل بالكامل الذي ينتهي بـ <span class="mono">.xlsx</span>، بينما <strong>ورقة العمل (Worksheet / Sheet)</strong> هي كل صفحة أو تبويب (Tab) مستقل بداخل هذا الملف. يمكنك النقر المزدوج لإعادة تسمية التبويب، سحبه لإعادة الترتيب، أو الضغط بزر الفأرة الأيمن لتلوين التبويب (Tab Color).',
    ex1WbKid: '<strong>شرح مبسط:</strong> تخيل شنطة أو كراسة المدرسة السلك كلها على بعضها — دي اسمها <strong>Workbook</strong>! وكل ورقة جوه الكراسة بتكتب فيها مادة مختلفة (ورقة للحساب، ورقة للعلوم، ورقة للرسم) اسمها <strong>Sheet</strong>، وتقدر تحط ستيكر بلون مختلف على كل ورقة عشان توصلها بسرعة.',
    ex1WbWork: '<strong>تطبيق في الشركات:</strong> محلل الماليات يجهّز ملفاً واحداً باسم <span class="mono">Q1_Sales_Model.xlsx</span> (حيث <span class="mono">Q1</span> = الربع الأول من السنة) يحتوي على 3 أوراق ملونة: تبويب أزرق <span class="mono">Raw_Data</span> للبيانات الخام، تبويب أخضر <span class="mono">KPI_Dashboard</span> (مؤشرات الأداء الرئيسية) لملخص الإدارة، وتبويب أصفر <span class="mono">Notes</span> للافتراضات.',
    ex1ScNewWb: 'مصنف جديد',
    ex1ScNewSh: 'ورقة جديدة',
    ex1ScSwitchSh: 'التنقل بين الأوراق',
    ex1WbSvgCap: 'تلوين التبويبات يفصل البيانات الخام عن لوحات التقارير بلمحة واحدة.',
    ex1Ch2Title: 'الصفوف، الأعمدة، الخلايا، مربع الاسم وشريط الصيغة <span class="h-sub-pill">Name Box &amp; Formula Bar</span>',
    ex1GridAnatomyH: 'تشريح واجهة الشبكة: كيف تقرأ عنوان الخلية من Name Box والمعادلة من Formula Bar؟',
    ex1RowColH: '1. الصفوف (Rows)، الأعمدة (Columns)، والخلايا (Cells)',
    ex1RowColDesc: '<strong>الصفوف (Rows)</strong> تمتد أفقياً بأرقام (<span class="mono">1, 2, 3...</span>)، و<strong>الأعمدة (Columns)</strong> تمتد رأسياً بحروف (<span class="mono">A, B, C...</span>). نقطة تقاطع العمود مع الصف تُسمى <strong>خلية (Cell)</strong> ويظهر عنوانها دائماً في <strong>مربع الاسم (Name Box)</strong> مثل <span class="mono">B4</span>.',
    ex1RowColKid: '<strong>شرح مبسط:</strong> زي لعبة «حرب السفن» أو عنوان عمارة! العمود <span class="mono">B</span> هو رقم العمارة، والصف <span class="mono">4</span> هو الدور الرابع، فـ <span class="mono">B4</span> هو عنوان الشقة بالظبط — و <strong>Name Box</strong> هو اليافطة اللي بتقرأ منها عنوانك الحالي فوراً.',
    ex1RowColWork: '<strong>تطبيق في الشركات:</strong> في جداول العملاء (50,000 صف)، كل <strong>صف</strong> يمثل فاتورة أو عميلاً واحداً (Record)، وكل <strong>عمود</strong> يمثل خاصية واحدة مثل المدينة أو المبلغ (Field)، ويمكنك كتابة <span class="mono">E50000</span> في Name Box والضغط على Enter للقفز فوراً لتلك الخلية.',
    ex1FbarH: '2. شريط الصيغة (Formula Bar) وإضافة/حذف الصفوف والأعمدة',
    ex1FbarDesc: 'الخلية تعرض <strong>النتيجة النهائية</strong> (<span class="mono">4,500</span>)، بينما يكشف لك <strong>Formula Bar</strong> الحقيقة الكامنة خلفها: هل هو رقم مكتوب باليد أم معادلة حية مثل <span class="mono">=B2*B3</span>؟ <strong>قاعدة أساسية:</strong> أي معادلة في إكسل تبدأ دائماً بعلامة <span class="mono">=</span>، وعلامة <span class="mono">*</span> تعني الضرب.',
    ex1FbarWork: '<strong>تطبيق في الشركات:</strong> قبل اعتماد تقرير مالي للإدارة، يمر المحلل على خلايا الإجماليات ويراقب <strong>Formula Bar</strong> لاكتشاف الأرقام المكتوبة يدوياً بالخطأ (Hardcoded) بدلاً من معادلات <span class="mono">=SUM()</span>. <strong>تنبيه الاختصار:</strong> حدّد الصف أولاً بـ <span class="mono">Shift + Space</span> أو العمود بـ <span class="mono">Ctrl + Space</span> قبل ضغط <span class="mono">Ctrl + Shift + +</span> أو <span class="mono">Ctrl + -</span>.',
    ex1ScInsert: 'إضافة صف/عمود',
    ex1ScDelete: 'حذف صف/عمود',
    ex1Ch3Title: 'القائمة العلوية، الشريط، وتخصيص الشريط <span class="h-sub-pill">Menu Bar &amp; Customize Ribbon</span>',
    ex1RibbonMenuH: '1. القائمة العلوية (Menu Bar) والشريط (Ribbon)',
    ex1RibbonMenuDesc: 'التبويبات العلوية (<span class="mono">Home, Insert, Formulas, Data, View</span>) تُفتح تحتها لوحة عريضة تُسمى <strong>Ribbon</strong> مقسّمة لمجموعات أوامر منطقية: <span class="mono">Home</span> للتنسيق، <span class="mono">Insert</span> للرسوم والجداول المحورية (<span class="mono">Pivot Tables</span> لتلخيص آلاف الصفوف)، <span class="mono">Data</span> للتنظيف والفلترة، و <span class="mono">View</span> لتثبيت الصفوف (Freeze Panes).',
    ex1RibbonKid: '<strong>شرح مبسط:</strong> الـ <strong>Ribbon</strong> عامل زي شنطة عدة مرتبة فيها أدراج مسماة؛ درج للتلوين (<span class="mono">Home</span>)، درج للرسوم (<span class="mono">Insert</span>)، ودرج لتنضيف البيانات (<span class="mono">Data</span>) عشان متتوهش وتلاقي الأداة في ثانية!',
    ex1RibbonWork: '<strong>تطبيق في الشركات:</strong> 80% من وقت المحلل اليومي يتنقل بين تبويب <span class="mono">Data</span> (إزالة التكرارات، و<strong>Power Query</strong> لاستيراد وتنظيف البيانات تلقائياً) وتبويب <span class="mono">Insert</span> (Pivot Tables) وتبويب <span class="mono">View</span> (Freeze Panes لإبقاء العناوين ظاهرة أثناء التمرير).',
    ex1CustRibbonH: '2. تخصيص الشريط (Customize Ribbon) وفائدته للمحلل',
    ex1CustRibbonDesc: 'يمكنك تعديل الـ Ribbon لتفعيل تبويبات مخفية مهمة مثل <span class="mono">Developer</span> (لأدوات الأتمتة والماكرو) أو إنشاء تبويب خاص بك باسم <span class="mono">My Analytics</span> تجمع فيه أكثر أوامرك تكراراً (مثل Paste Values و Clear Formats و Refresh All لتحديث كل الجداول) بضغطة زر واحدة.',
    ex1CustRibbonWork: '<strong>تطبيق في الشركات:</strong> بدلاً من الضغط 4 مرات في قوائم مختلفة كل 5 دقائق أثناء تنظيف تقرير مبيعات أسبوعي، يجمع محلل البيانات أدواته المفضلة في مجموعة مخصصة داخل الـ Ribbon فيوفّر أكثر من 30 دقيقة كل أسبوع.',
    ex1ScRibToggle: 'إظهار/إخفاء Ribbon',
    ex1ScKeyTips: 'تفعيل حروف الأوامر',
    ex1Ch4Title: 'اختصارات التحديد الذكي والتنقل السريع <span class="h-sub-pill">Smart Selection &amp; Navigation</span>',
    ex1SelH: 'وداعاً للسحب البطىء بالماوس على آلاف الصفوف!',
    ex1SelKid: '<strong>شرح مبسط:</strong> زرار <kbd class="kbd-key">Shift</kbd> معناه «امسك وظلّل معايا»، وزرار <kbd class="kbd-key">Ctrl</kbd> (أو <kbd class="kbd-key">Cmd</kbd> على ماك) معناه «اركب القطر السريع لحد آخر الجدول»! ولو ضغطتهم الاتنين مع بعض مع الأسهم، القطر السريع هيظلّل الجدول كله في رمشة عين.',
    ex1SelWork: '<strong>تطبيق في الشركات:</strong> عند تنسيق عمود الإيرادات في جدول به 80,000 صف، الضغط على <span class="mono">Ctrl + Shift + Down</span> (أو <span class="mono">Cmd + Shift + Down</span>) يحدد كل الأرقام في 0.2 ثانية بدلاً من السحب بالماوس. <strong>تحذير مهم:</strong> القطر السريع يتوقف فوراً عند أول خلية فارغة في العمود، فراقب وجود فراغات وسط البيانات!',
    ex1SelCol1: 'الإجراء (Action)',
    ex1SelCol2: 'اختصار Windows',
    ex1SelCol3: 'اختصار macOS',
    ex1SelCol4: 'الاستخدام العملي للمحلل',
    ex1Ch5Title: 'خيارات التعبئة التلقائية مقابل خيارات المسح <span class="h-sub-pill">AutoFill vs. Clear Options</span>',
    ex1AfH: '1. مقبض التعبئة وخيارات AutoFill',
    ex1AfKid: '<strong>شرح مبسط:</strong> المربع الصغير (<span class="mono">+</span>) في زاوية الخلية عامل زي ختم ذكي! لو كتبت <span class="mono">Jan</span> وسحبته، هيكمل لوحده <span class="mono">Feb, Mar, Apr</span> — وتقدر بعد السحب تختار يكرر الرقم ولا يكمل التسلسل ولا ينسخ الألوان بس!',
    ex1AfWork: '<strong>تطبيق في الشركات:</strong> سحب معادلة هامش الربح على 5,000 صف ثم الضغط على أيقونة الخيارات الصغيرة أسفل يمين التحديد واختيار <strong>Fill Without Formatting</strong> يحفظ تلوين الصفوف الزوجية والفردية دون تخريب التصميم. <strong>ملاحظة:</strong> لـ <span class="mono">Ctrl + D</span>، ظلّل الخلية الأصلية مع الخلايا الفارغة تحتها أولاً لنسخ نفس القيمة/المعادلة لأسفل.',
    ex1ScFillDown: 'تعبئة لأسفل',
    ex1ScFillRight: 'تعبئة لليمين',
    ex1ClrH: '2. قائمة Clear Options مقابل زر Delete',
    ex1ClrKid: '<strong>شرح مبسط:</strong> زرار <kbd class="kbd-key">Delete</kbd> بيمسح الكلام من على السبورة بس، لكن اللون الأصفر والبرواز بيفضلوا موجودين! أما <strong>Clear All</strong> فيرجّع الخلية بيضاء جديدة كأن محدش لمسها، و <strong>Clear Formats</strong> يشيل الألوان ويسيب الأرقام زي ما هي.',
    ex1ClrWork: '<strong>تطبيق في الشركات:</strong> عند نسخ بيانات من نظام <strong>ERP</strong> (أنظمة إدارة موارد الشركات مثل SAP/Odoo) أو صفحة ويب، تأتي الخلايا بألوان وتنسيقات معطلة؛ استخدام <strong>Clear Formats</strong> ينظف التصميم فوراً دون فقدان رقم واحد. <strong>قاعدة Alt:</strong> اختصارات <span class="mono">Alt</span> تُضغط <strong>بالتتابع</strong> (زر تلو الآخر) وليس معاً!',
    ex1Ch6Title: 'اختصارات محلل البيانات الذهبية <span class="h-sub-pill">Paste Values &bull; Ctrl+1 &bull; F4 &bull; Undo/Redo</span>',
    ex1PvH: '1. النسخ ولصق القيم فقط (Copy & Paste Values)',
    ex1PvKid: '<strong>شرح مبسط:</strong> أولاً انسخ الخلايا بـ <kbd class="kbd-key">Ctrl</kbd>+<kbd class="kbd-key">C</kbd> (أو <kbd class="kbd-key">Cmd</kbd>+<kbd class="kbd-key">C</kbd>)، ثم استخدم <strong>Paste Values</strong> لأخذ «صورة ثابتة» للرقم النهائي بس (<span class="mono">4500</span> بدل <span class="mono">=B2*B3</span>) فميتغيرش أبداً. على Windows اضغط <span class="mono">Alt &rarr; E &rarr; S &rarr; V</span> <strong>بالتتابع</strong> وليس معاً!',
    ex1PvWork: '<strong>تطبيق في الشركات:</strong> قبل إرسال ملف الأرباح النهائي للمديرين أو حذف أعمدة الحسابات المساعدة، يستخدم المحلل لصق القيم لتجميد النتائج ومنع أخطاء <span class="mono">#REF!</span> (الخطأ الذي يظهر عند حذف خلايا تعتمد عليها المعادلة).',
    ex1FcH: '2. نافذة تنسيق الخلايا (Format Cells Dialog)',
    ex1FcKid: '<strong>شرح مبسط:</strong> زرار واحد سحري يفتحلك غرفة الملابس الكاملة للخلية: تختار شكل الرقم (عملة أو نسبة مئوية أو تاريخ)، نوع الخط، الحدود، ولون الخلفية كلها في مكان واحد!',
    ex1FcWork: '<strong>تطبيق في الشركات:</strong> فتح Format Cells بسرعة لتنسيق الأرقام المالية بفواصل الآلاف (<span class="mono">#,##0</span> فتحوّل <span class="mono">496000</span> إلى <span class="mono">496,000</span>) أو عرض التواريخ بصيغة موحدة (<span class="mono">YYYY-MM-DD</span>) في ثوانٍ.',
    ex1F4H: '3. تكرار آخر إجراء (Repeat Last Action)',
    ex1F4Kid: '<strong>شرح مبسط:</strong> زرار الببغاء السريع! لو لوّنت صفاً بالأصفر أو أضفت صفاً جديداً وعاوز تكرر نفس الحركة في 10 أماكن تانية، اضغط <kbd class="kbd-key">F4</kbd> (أو <kbd class="kbd-key">Fn</kbd>+<kbd class="kbd-key">F4</kbd> على بعض اللابتوبات) خارج شريط المعادلة (لأن <span class="mono">F4</span> داخل المعادلة يثبّت الخلية بعلامة <span class="mono">$</span> — وسنتعلّمه في وحدة المعادلات). على Mac يعمل <kbd class="kbd-key">Cmd</kbd>+<kbd class="kbd-key">Y</kbd> كتكرار لآخر إجراء، أو كـ Redo مباشرة بعد Undo.',
    ex1F4Work: '<strong>تطبيق في الشركات:</strong> أثناء مراجعة جدول ميزانية به 15 صفاً شاذاً، تلوّن أول صف يدوياً ثم تضغط <span class="mono">F4</span> على باقي الصفوف فتنهي التدقيق بسرعة مضاعفة 5 مرات.',
    ex1UrH: '4. التراجع والإعادة (Undo & Redo)',
    ex1UrKid: '<strong>شرح مبسط:</strong> آلة الزمن في إكسل! لو مسحت عمود بالغلط، اضغط <strong>Undo</strong> عشان ترجع خطوة لورا قبل الغلطة؛ ولو غيرت رأيك وعاوز ترجّع التعديل تاني، اضغط <strong>Redo</strong>.',
    ex1UrWork: '<strong>تطبيق في الشركات:</strong> يمنح المحلل ثقة تامة لتجربة عمليات Sort أو Clear أو تنسيقات جديدة مع إمكانية التراجع الفوري حتى 100 خطوة للخلف (قبل الحفظ والإغلاق).',
    ex1ScUndo: 'تراجع',
    ex1ScRedo: 'إعادة',
    ex1SimTitle: 'جرّب أساسيات إكسل مباشرة (Try Excel Basics Live • A1:E8)',
    ex1SimHint: 'اضغط على أي خلية في الشبكة (أو استخدم الأسهم) لمراقبة تغيّر Name Box و Formula Bar، ثم اختبر الأزرار التفاعلية بالأسفل.',
    ex1BtnAutoFill: 'AutoFill Series',
    ex1BtnPasteVal: 'Paste Values (E3:E7)',
    ex1BtnClrFmt: 'Clear Formats',
    ex1BtnClrCnt: 'Clear Contents (Del)',
    ex1BtnClrAll: 'Clear All',
    ex1BtnUndo: 'تراجع (Undo)',
    ex1BtnRedo: 'إعادة (Redo)',
    ex1BtnReset: 'إعادة ضبط الشبكة',
    ex1SopTitle: 'معيار تنسيق الشيت الاحترافي في الشركات (Corporate Clean Sheet SOP)',
    ex1SopKid: '<strong>شرح مبسط:</strong> اختصار <strong>SOP</strong> يعني <strong>Standard Operating Procedure</strong> (إجراء عمل قياسي موحّد). قبل ما ترسم لوحة فنية حلوة، بتمسح الورقة وتسيب هامش أبيض شيك على الشمال وتكتب عنوان واضح بالأزرق الغامق فوق! ده بالظبط اللي بيعمله المحلل في أول 30 ثانية قبل بناء أي تقرير.',
    ex1SopS1H: 'تحديد الشيت بالكامل وتلوين الخلفية بالأبيض النقي',
    ex1SopS1D: 'اضغط المثلث أعلى يسار الشيت (أو <span class="mono font-bold">Ctrl+A</span> مرتين لو كنت داخل جدول)، ثم من <span class="mono font-bold">Home &rarr; Fill Color</span> اختر الأبيض <strong>Pure White (#FFFFFF)</strong> لإخفاء خطوط الشبكة الرمادية.',
    ex1SopS2H: 'توحيد الخط العالمي إلى Arial بحجم 9 pt',
    ex1SopS2D: 'بينما الشيت بالكامل محدد، اضبط نوع الخط إلى <strong>Arial</strong> والحجم إلى <strong>9 pt</strong> لقراءة نظيفة ومنظمة.',
    ex1SopS3H: 'تعديل عرض العمود A إلى 1.25 كهامش جانبي',
    ex1SopS3D: 'اضغط كليك يمين على حرف <strong>Column A</strong> &larr; <span class="mono font-bold">Column Width</span> واكتب <span class="mono font-bold">1.25</span> (بدل الافتراضي <span class="mono">8.43</span>) ليعمل كهامش مريح للعين.',
    ex1SopS4H: 'تنسيق العنوان الرئيسي في B2 بالأزرق الداكن',
    ex1SopS4D: 'اكتب العنوان الرئيسي في <span class="mono font-bold">B2</span> بخط <strong>Arial Bold</strong> حجم <strong>12 pt</strong> ولون <strong>Dark Blue</strong> (من <span class="mono">Font Color</span> أو الكود <span class="mono">#1E3A8A</span> في <span class="mono">More Colors &rarr; Custom</span>).',
    ex1SopApplyBtn: 'تطبيق التنسيق القياسي',
    ex1SopResetBtn: 'الوضع الخام',
    ex1SopWork: '<strong>لماذا يلتزم محللو الشركات بهذا المعيار؟</strong> لأن التقرير النظيف ذو الخلفية البيضاء والهامش الجانبي <span class="mono">Col A = 1.25</span> وعنوان <span class="mono">Dark Blue Arial 12pt</span> يبدو فورياً كوثيقة جاهزة لاجتماعات مجلس الإدارة والطباعة بصيغة PDF دون فوضى بصرية.',
    ex1ExamSectionTitle: 'اختبار الوحدة الأولى في إكسل (6 أسئلة تطبيقية)',
    ex1ExamTag: 'اختبار Excel Module 01 (6 أسئلة تطبيقية)',
    scrollHint: 'اسحب أفقياً لعرض كامل المخطط &larr; &rarr;',
    scrollHintGrid: 'اسحب الجدول أفقياً على الشاشات الصغيرة &larr; &rarr;',

    /* SQL MODULE 01 KEYS (ARABIC) */
    sql1HeroTitle: 'الوحدة الأولى: أساسيات SQL، قواعد البيانات العلائقية، والمفاتيح والعلاقات',
    sql1HeroSub: 'مدخل تأسيسي متكامل لفهم <bdi dir="ltr">Structured Query Language (SQL)</bdi> وقواعد البيانات العلائقية: تشريح الجداول والسجلات والحقول والكيانات، لماذا تُعدّ <bdi dir="ltr">SQL</bdi> لغة تصريحية (<bdi dir="ltr">Declarative</bdi>) تعتمد على الـ <bdi dir="ltr">Optimizer</bdi>، أوامر <bdi dir="ltr">DDL / DML / DCL / TCL</bdi> والكلمات المحجوزة، الفرق بين قواعد البيانات وجداول البيانات (<bdi dir="ltr">Spreadsheets</bdi>)، تصميم <bdi dir="ltr">ER Diagram</bdi> و <bdi dir="ltr">Relational Schema</bdi>، والمفاتيح (<bdi dir="ltr">PK, FK, Unique</bdi>) والعلاقات مع محاكي تفاعلي للربط والتسطير بين المفاتيح.',
    sql1CheatTitle: 'SQL Module 01 — خريطة المفاهيم والمفاتيح',
    sql1Cheat1: 'أقسام أوامر SQL الأربعة',
    sql1Cheat2: 'تشريح الجدول العلائقي',
    sql1Cheat3: 'قواعد المفاتيح (Keys)',
    sql1Cheat4: 'العلاقات والقيود (Cardinality)',
    sql1Ch1Title: 'ما هي SQL؟ وقواعد البيانات العلائقية وتشريح الجدول <span class="h-sub-pill">SQL • RDBMS • Entities</span>',
    sql1IntroH: 'Structured Query Language (SQL) ولماذا تنطبق مهاراتها على كل المحركات؟',
    sql1IntroDesc: '<strong><bdi dir="ltr">SQL (Structured Query Language)</bdi></strong> هي اللغة القياسية للاستعلام (<bdi dir="ltr">Querying</bdi>) عن قواعد البيانات العلائقية وإدارتها عبر أنظمة <strong><bdi dir="ltr">RDBMS</bdi></strong> (<bdi dir="ltr">Relational Database Management System</bdi> — مثل <bdi dir="ltr">MySQL</bdi> و<bdi dir="ltr">Oracle</bdi> و<bdi dir="ltr">PostgreSQL</bdi> و<bdi dir="ltr">SQL Server</bdi>). فهم <strong>المفاهيم العلائقية الأساسية</strong> يجعلك تنتقل بين أي برنامج منها بسهولة تامة.',
    sql1AnatomyList: '<div><strong>• الكيان / الجدول (<bdi dir="ltr">Entity = Table / Database Object</bdi>):</strong> موضوع مستقل نخزّن بياناته في جدول واحد (مثل جدول <bdi dir="ltr">customers</bdi>)، وعدة جداول مترابطة تكوّن <strong>قاعدة بيانات علائقية (<bdi dir="ltr">Relational Database</bdi>)</strong>.</div><div><strong>• الصف (<bdi dir="ltr">Row = Record = Entity Instance</bdi>):</strong> سجل أفقي واحد يمثل <strong>حالة واحدة (<bdi dir="ltr">Single Occurrence</bdi>)</strong> من ذلك الكيان (مثلاً بيانات العميل رقم 102 وحده).</div><div><strong>• العمود (<bdi dir="ltr">Column = Field / Attribute</bdi>):</strong> خانة رأسية تحمل خاصية واحدة ثابتة النوع لكل سجل (مثل البريد الإلكتروني أو المدينة).</div>',
    sql1IntroKid: '<strong>شرح مبسط:</strong> تخيل دولاب ملفات المدرسة: الدولاب كله هو <strong>قاعدة البيانات</strong>، وكل درج مخصص لموضوع واحد (درج الطلاب، درج الدرجات) هو <strong>Table (Entity)</strong>، وكل ورقة طالب داخل الدرج هي <strong>Row (Record / Entity Instance)</strong>، وكل خانة ثابتة في الورقة (الاسم، السن، الفصل) هي <strong>Column (Field)</strong>!',
    sql1IntroWork: '<strong>تطبيق في الشركات:</strong> قد تبدأ عملك كمحلل على <bdi dir="ltr">MySQL</bdi> في شركة ناشئة ثم تنتقل إلى <bdi dir="ltr">Oracle</bdi> في بنك كبير؛ تختلف بعض التفاصيل الطفيفة، لكن لغة <bdi dir="ltr">SQL</bdi> ومنطق الجداول والعلاقات ثابت بنسبة تتجاوز 90%.',
    sql1Ch2Title: 'أنماط البرمجة: لماذا تُعدّ SQL لغة تصريحية؟ <span class="h-sub-pill">Declarative • Query Optimizer</span>',
    sql1Par1H: 'إجرائية (Procedural)',
    sql1Par1D: 'تشرح للكمبيوتر <strong>كيف</strong> ينفّذ المهمة خطوة بخطوة (مثل وصفة طبخ مفصّلة) كما في لغة <bdi dir="ltr">C</bdi>.',
    sql1Par2H: 'كائنية التوجه (OOP)',
    sql1Par2D: 'تبني البرنامج كقوالب جاهزة (<bdi dir="ltr">Objects</bdi> مثل «عميل» أو «سيارة») لها بياناتها وأفعالها كما في <bdi dir="ltr">Java</bdi>.',
    sql1Par3H: 'وظيفية (Functional)',
    sql1Par3D: 'تُحوّل البيانات عبر دوال رياضية متسلسلة تعطي نفس النتيجة دائماً لنفس المدخلات.',
    sql1Par4H: 'تصريحية (Declarative)',
    sql1Par4D: 'تصف <strong>النتيجة المطلوبة فقط</strong> دون كتابة خطوات البحث — ويقوم <strong><bdi dir="ltr">Query Optimizer</bdi></strong> باختيار أسرع خطة تنفيذ تلقائياً!',
    sql1OptH: 'كيف يعمل محرك التحسين (Query Optimizer) خلف الكواليس؟',
    sql1OptDesc: 'عندما تكتب جملة <bdi dir="ltr">SELECT</bdi> تطلب مبيعات القاهرة لعام 2026، أنت لا تكتب خطوات تمر على 10 ملايين صف. محرك قاعدة البيانات يمرر استعلامك إلى <strong><bdi dir="ltr">Query Optimizer</bdi></strong> الذي يفحص <strong>الفهارس (<bdi dir="ltr">Indexes</bdi> — مثل فهرس الكتاب للوصول السريع للصفحة)</strong> ويختار أسرع خطة تنفيذ (<bdi dir="ltr">Execution Plan</bdi>) تلقائياً.',
    sql1OptKid: '<strong>شرح مبسط:</strong> في المطعم أنت تقول للنادل «أريد بيتزا مارجريتا ساخنة» (<strong>Declarative</strong> — تطلب النتيجة)، ولا تدخل المطبخ لتشرح للطباخ كيف يعجن الدقيق أو يشعل الفرن (<strong>Procedural</strong>)! الشيف الخبير هنا هو الـ <strong>Optimizer</strong>.',
    sql1OptWork: '<strong>تطبيق في الشركات:</strong> لهذا السبب يركّز محلل البيانات على <strong>صحة المنطق التحليلي</strong> بدلاً من خوارزميات التخزين منخفضة المستوى، بينما يتولى الـ <bdi dir="ltr">Optimizer</bdi> تسريع الاستعلام تلقائياً.',
    sql1FirstCodeNote: 'ملاحظة قراءة الكود: <span class="mono">--</span> تعليق للتوضيح يتجاهله المحرك • <span class="mono">\'Cairo\'</span> تنصيص مفرد للنصوص • <span class="mono">;</span> نهاية الأمر.',
    sql1Ch3Title: 'بنية لغة SQL، الكلمات المحجوزة، وأوامر DDL <span class="h-sub-pill">CREATE • ALTER • DROP • RENAME • TRUNCATE</span>',
    sql1SynH: 'ما هي بنية SQL (Syntax) وما هي الكلمات المحجوزة (Reserved Keywords)؟',
    sql1SynDesc: '<strong><bdi dir="ltr">SQL Syntax</bdi></strong> هي القواعد النحوية التي تنظم كتابة الأوامر وترتيب الجمل (مثل إنهاء الأمر بفاصلة منقوطة <bdi dir="ltr">;</bdi> وكتابة الكلمات المفتاحية بأحرف كبيرة لسهولة القراءة). أما <strong>الكلمات المحجوزة (<bdi dir="ltr">Keywords / Reserved Words</bdi>)</strong> مثل <bdi dir="ltr">CREATE, ADD, ALTER, SELECT, TABLE, DROP</bdi> فلها معنى خاص لدى محرك قاعدة البيانات، لذلك <strong>لا يجوز استخدامها كأسماء متغيرات أو جداول أو أعمدة</strong>.',
    sql1SynKid: '<strong>شرح مبسط:</strong> الكلمات المحجوزة مثل إشارات المرور (<bdi dir="ltr">STOP, GO</bdi>)؛ لها معنى ثابت للجميع، لذلك لا يمكنك تسمية متجر باسم <bdi dir="ltr">SELECT</bdi> أو عمود باسم <bdi dir="ltr">CREATE</bdi> وإلا ارتبك محرك قاعدة البيانات!',
    sql1DdlIntro: 'أوامر <strong><bdi dir="ltr">DDL</bdi></strong> مسؤولة عن <strong>بناء وتعديل وحذف هيكل (<bdi dir="ltr">Structure</bdi>)</strong> كائنات قاعدة البيانات نفسها (مثل الجداول والأعمدة)، لا محتوى الصفوف الفردية.',
    sql1CodeKey: '<strong>مفتاح سريع لقراءة كود SQL لأول مرة:</strong> <span class="mono font-bold">INT</span> = عدد صحيح • <span class="mono font-bold">VARCHAR(100)</span> = نص حتى 100 حرف • <span class="mono font-bold">\'Cairo\'</span> = علامات تنصيص مفردة للنصوص فقط (وليس للأرقام) • <span class="mono font-bold">--</span> = تعليق للتوضيح يتجاهله المحرك • <span class="mono font-bold">NULL</span> = قيمة مفقودة/غير معروفة (ليست صفراً ولا نصاً فارغاً). <em>(سنشرح قيود <span class="mono">PRIMARY KEY / NOT NULL / UNIQUE</span> بالتفصيل في القسم 07).</em>',
    sql1DdlCreate: 'إنشاء قاعدة بيانات أو جدول جديد وتحديد أعمدته وأنواع بياناته.',
    sql1DdlAlter: 'تعديل هيكل جدول قائم: إضافة عمود (<bdi dir="ltr">ADD</bdi>) أو حذفه (<bdi dir="ltr">DROP COLUMN</bdi>) أو تعديل نوعه.',
    sql1DdlDrop: 'حذف الجدول بالكامل (الهيكل + البيانات معاً) نهائياً من قاعدة البيانات.',
    sql1DdlRename: 'إعادة تسمية جدول موجود دون فقدان بياناته.',
    sql1DdlTruncate: 'إفراغ جميع صفوف الجدول دفعة واحدة بسرعة فائقة مع <strong>الإبقاء على هيكل الجدول والأعمدة فارغاً</strong> وجاهزاً للاستخدام من جديد (مع إعادة تصفير عداد الترقيم التلقائي مثل 1, 2, 3).',
    sql1Ch4Title: 'أوامر معالجة البيانات والصلاحيات والمعاملات <span class="h-sub-pill">DML • DCL • TCL</span>',
    sql1DmlH: '1. لغة معالجة البيانات — DML (Data Manipulation Language)',
    sql1DmlDesc: 'تتعامل مباشرة مع <strong>الصفوف والبيانات داخل الجداول</strong>: قراءة، إضافة، تعديل، أو حذف سجلات محددة. <strong>تحذير ذهبي:</strong> نسيان شرط <span class="mono font-bold">WHERE</span> مع <span class="mono">UPDATE</span> أو <span class="mono">DELETE</span> يعدّل أو يحذف <strong>جميع صفوف الجدول بالكامل!</strong>',
    sql1DelCol1: 'الأمر',
    sql1DelCol2: 'التصنيف',
    sql1DelCol3: 'ماذا يفعل بالضبط؟',
    sql1DelCol4: 'شرط WHERE والتراجع (ROLLBACK)',
    sql1DelRow1: 'يحذف صفوفاً محددة (صفاً بصف) مع بقاء الجدول سليماً.',
    sql1DelRow1b: 'يدعم <bdi dir="ltr">WHERE</bdi> ويمكن التراجع عنه بـ <bdi dir="ltr">ROLLBACK</bdi> قبل الـ <bdi dir="ltr">COMMIT</bdi> (راجع قسم <bdi dir="ltr">TCL</bdi> أدناه).',
    sql1DelRow2: 'يفرّغ كل الصفوف دفعة واحدة بسرعة كبيرة مع بقاء هيكل الجدول.',
    sql1DelRow2b: 'لا يدعم <bdi dir="ltr">WHERE</bdi> وعادةً لا يمكن التراجع عنه بسهولة في معظم المحركات.',
    sql1DelRow3: 'يمحو الجدول بالكامل (الهيكل + البيانات + الفهارس) من قاعدة البيانات.',
    sql1DelRow3b: 'لا يدعم <bdi dir="ltr">WHERE</bdi>؛ يحذف كائن الجدول نهائياً.',
    sql1DclH: '2. لغة التحكم في الصلاحيات — DCL (Data Control Language)',
    sql1DclDesc: 'تتحكم في <strong>حقوق المستخدمين (<bdi dir="ltr">User Privileges</bdi>)</strong> ومن يحق له القراءة أو التعديل؛ ويستخدمها غالباً <strong>مديرو قواعد البيانات (<bdi dir="ltr">DBAs</bdi>)</strong>. في المثال أدناه: <span class="mono">sales.orders</span> تعني <span class="mono">قاعدة_البيانات.الجدول</span>، و<span class="mono">\'analyst_sara\'@\'localhost\'</span> تعني اسم المستخدم ومكان اتصاله.',
    sql1TclH: '3. لغة التحكم في المعاملات — TCL (Transaction Control Language)',
    sql1TclDesc: 'تجمع التعديلات في عملية واحدة متكاملة (<bdi dir="ltr">Transaction</bdi> — مثل تحويل بنكي يخصم من حساب ويضيف لآخر): أمر <strong><bdi dir="ltr">COMMIT</bdi></strong> يحفظها نهائياً، أما <strong><bdi dir="ltr">ROLLBACK</bdi></strong> فيلغي كل الخطوات إذا حدث خطأ <em>قبل</em> تنفيذ <bdi dir="ltr">COMMIT</bdi> (بعد <bdi dir="ltr">COMMIT</bdi> لا يمكن التراجع!).',
    sql1Ch5Title: 'العلائقية مقابل غير العلائقية، وقواعد البيانات مقابل Spreadsheets <span class="h-sub-pill">RDBMS vs NoSQL &amp; Excel</span>',
    sql1RelH: 'قواعد البيانات العلائقية (Relational) مقابل غير العلائقية (Non-Relational)',
    sql1RelDesc: 'تأسس النموذج العلائقي على <strong>نظرية المجموعات (<bdi dir="ltr">Set Theory &amp; Relational Algebra</bdi>)</strong>؛ تخيل كل جدول كدائرة منظمة تتقاطع مع جداول أخرى عبر مفاتيح مشتركة دون تكرار فوضوي. لذلك تعتمد الشركات على <strong>قواعد البيانات العلائقية (<bdi dir="ltr">RDBMS</bdi>)</strong> لكونها محكمة البنية وكفؤة، بينما تُستخدم <strong>غير العلائقية (<bdi dir="ltr">NoSQL</bdi>)</strong> للبيانات المرنة مثل مستندات <bdi dir="ltr">JSON</bdi> (ملفات نصية مرنة لتطبيقات الويب) و<strong>قواعد البيانات الشبكية/العقدية (<bdi dir="ltr">Graph Databases</bdi> مثل شبكة الأصدقاء)</strong>.',
    sql1RelWork: '<strong>لماذا العلائقية هي العمود الفقري للشركات؟</strong> لأن فصل «العملاء» في جدول و«الطلبات» في جدول مرتبط به يمنع تكرار عنوان العميل في 500 فاتورة، ويضمن تحديثه من مكان واحد بدقة مطلقة.',
    sql1VsH: 'قواعد البيانات (Databases) مقابل جداول البيانات (Spreadsheets مثل Excel)',
    sql1VsC1: 'معيار المقارنة',
    sql1VsC2: 'Spreadsheets (مثل Excel)',
    sql1VsC3: 'Relational Databases (RDBMS)',
    sql1VsR1a: 'التنسيق والحسابات (Formatting &amp; Calculations)',
    sql1VsR1b: 'مصممة للتنسيق البصري، الألوان، والعمليات الحسابية السريعة خلية بخلية (<bdi dir="ltr">Cell Formulas</bdi>).',
    sql1VsR1c: 'تركّز على التخزين المنظم والاستعلامات المجموعية (<bdi dir="ltr">Set-Based Queries</bdi> — معالجة آلاف الصفوف كمجموعة دفعة واحدة) بدون تزيين خلايا.',
    sql1VsR2a: 'تخزين أنواع مختلفة في نفس الحقل',
    sql1VsR2b: 'تسمح بخلط نص ورقم وتاريخ داخل نفس العمود بسهولة مما يسبب أخطاء صامتة.',
    sql1VsR2c: 'تفرض نوع بيانات صارماً (<bdi dir="ltr">Strict Data Type</bdi>) لكل عمود وترفض أي قيمة مخالفة فوراً.',
    sql1VsR3a: 'الأداء والحدود (Lags &amp; Limitations)',
    sql1VsR3b: 'تعاني من البطء والتهنيج (<bdi dir="ltr">Lags</bdi>) وتصل لحد أقصى (~1,048,576 صفاً في إكسل).',
    sql1VsR3c: 'تتعامل بسلاسة مع عشرات الملايين من الصفوف ومئات المستخدمين المتزامنين.',
    sql1VsR4a: 'الاتساق وسلامة البيانات (Consistency &amp; Integrity)',
    sql1VsR4b: 'تعديل رقم واحد بالخطأ أو حذف صف قد يكسر المعادلات ويخلق نسخاً متضاربة من الملف.',
    sql1VsR4c: 'تحمي <strong><bdi dir="ltr">Data Consistency</bdi></strong> و <strong><bdi dir="ltr">Data Integrity</bdi></strong> عبر المفاتيح (<bdi dir="ltr">PK/FK/UK</bdi>) والمعاملات والصلاحيات.',
    sql1Ch6Title: 'مصطلحات تصميم قواعد البيانات ودورة إدارتها <span class="h-sub-pill">ER Diagram • Relational Schema</span>',
    sql1Life1H: 'التصميم (Database Design)',
    sql1Life1D: 'يقوم مصمم قاعدة البيانات (<bdi dir="ltr">Database Designer</bdi>) برسم النظام بالكامل على لوحة (<bdi dir="ltr">Canvas</bdi>) كمخطط <strong><bdi dir="ltr">ER Diagram</bdi></strong> ثم تحويله إلى <strong><bdi dir="ltr">Relational Schema</bdi></strong>.',
    sql1Life2H: 'الإنشاء (Database Creation)',
    sql1Life2D: 'ترجمة الـ <bdi dir="ltr">Relational Schema</bdi> إلى جداول وقيود فعلية باستخدام أوامر <strong><bdi dir="ltr">DDL</bdi></strong> (<bdi dir="ltr">CREATE, ALTER</bdi>).',
    sql1Life3H: 'المعالجة والإدارة (Manipulation)',
    sql1Life3D: 'تشغيل الاستعلامات وتحديث البيانات وإدارة الصلاحيات والمعاملات عبر <strong><bdi dir="ltr">DML / DCL / TCL</bdi></strong>.',
    sql1ErH: 'مخطط الكيانات والعلاقات (ER Diagram)',
    sql1ErD: 'خريطة مفاهيمية بصرية تُظهر الكيانات (<bdi dir="ltr">Entities</bdi>) والخصائص (<bdi dir="ltr">Attributes</bdi>) وطبيعة العلاقات بينها قبل كتابة سطر كود واحد.',
    sql1SchemaH: 'المخطط العلائقي (Relational Schema)',
    sql1SchemaD: 'الترجمة الهندسية الدقيقة للـ <bdi dir="ltr">ER Diagram</bdi>: جداول محددة، أسماء أعمدة وأنواع بيانات، <strong>تسطير (<bdi dir="ltr">Underline</bdi>) تحت كل <bdi dir="ltr">Primary Key</bdi></strong>، وخطوط ربط واضحة من كل <bdi dir="ltr">Foreign Key</bdi> إلى الـ <bdi dir="ltr">Primary Key</bdi> المقابل.',
    sql1ErVsSchemaH: 'مقارنة بصرية مباشرة: شكل ER Diagram مقابل Relational Schema لنفس الجدولين',
    sql1Ch7Title: 'المفاتيح (PK • FK • Unique) والعلاقات وقيود التعددية <span class="h-sub-pill">Keys &amp; Cardinality Constraints</span>',
    sql1PkH: 'المفتاح الأساسي (Primary Key)',
    sql1PkD: 'عمود (أو زوج أعمدة <strong><bdi dir="ltr">Composite PK</bdi></strong>) يُعرّف كل صف بشكل فريد: <strong>لا يقبل التكرار ولا <bdi dir="ltr">NULL</bdi></strong> ويُسطّر تحته دائماً (<bdi dir="ltr">Underline</bdi>). نحتاج <bdi dir="ltr">Composite PK</bdi> عندما يتكرر رقم الطلب لعدة منتجات ويتكرر المنتج في طلبات أخرى، لكن اجتماعهما معاً <span class="mono">(order_id, product_id)</span> فريد!',
    sql1FkH: 'المفتاح الأجنبي (Foreign Key)',
    sql1FkD: 'عمود يشير إلى <strong><bdi dir="ltr">Primary Key</bdi></strong> في جدول آخر ليربط بينهما (وليس لتعريف الجدول نفسه). يحمي السلامة المرجعية (<bdi dir="ltr">Referential Integrity</bdi>) فيمنع «السجلات اليتيمة» — مثل رفض إضافة طلب للعميل رقم <span class="mono">999</span> غير الموجود في جدول العملاء!',
    sql1UkH: 'المفتاح الفريد (Unique Key)',
    sql1UkD: 'يمنع تكرار القيم في عمود مهم (مثل البريد الإلكتروني أو رقم الهاتف). الفرق الجوهري عن <bdi dir="ltr">PK</bdi>: <strong>يمكن أن يحتوي على <bdi dir="ltr">NULL</bdi></strong>، ويمكن وجود <strong>أكثر من <bdi dir="ltr">Unique Key</bdi></strong> في نفس الجدول!',
    sql1CardH: 'أنواع العلاقات وقيود التعددية (Relationships &amp; Cardinality Constraints)',
    sql1CardDesc: 'توضح <strong><bdi dir="ltr">Cardinality Constraints</bdi></strong> <strong>الحد الأدنى</strong> (هل العلاقة اختيارية <span class="mono">0</span> أم إجبارية <span class="mono">1</span>؟ مثل عميل جديد قد يكون لديه 0 طلبات) و<strong>الحد الأقصى</strong> (<span class="mono">1</span> أم متعدد <span class="mono">N</span>) لعدد السجلات المرتبطة عبر الـ <bdi dir="ltr">FK</bdi>:',
    sql1Rel1nH: 'واحد إلى متعدد (One-to-Many / Many-to-One)',
    sql1Rel1nD: 'الأكثر شيوعاً: عميل واحد (<bdi dir="ltr">1</bdi>) يمكنه إجراء طلبات كثيرة (<bdi dir="ltr">N</bdi>)، وكل طلب يعود لعميل واحد فقط. يوضع الـ <bdi dir="ltr">FK</bdi> دائماً في جدول الطرف المتعدد (<bdi dir="ltr">N</bdi>).',
    sql1Rel11H: 'واحد إلى واحد (One-to-One)',
    sql1Rel11D: 'كل صف في الجدول الأول يرتبط بصف واحد على الأكثر في الجدول الثاني (مثل موظف واحد &harr; ملف راتب واحد).',
    sql1RelMnH: 'متعدد إلى متعدد (Many-to-Many)',
    sql1RelMnD: 'الطلب الواحد يضم منتجات كثيرة والمنتج يظهر في طلبات كثيرة؛ تُفكك عبر <strong>جدول وسيط (<bdi dir="ltr">Bridge Table</bdi> مثل <span class="mono">order_items</span>)</strong> يحفظ كل زوج <span class="mono">(order_id, product_id)</span> كـ <bdi dir="ltr">Composite PK</bdi> ومفتاحين <bdi dir="ltr">FK</bdi>.',
    sql1SimTitle: 'المحاكي التفاعلي للمفاتيح، التسطير (Underline)، والربط بين الجداول <span class="h-sub-pill">Schema &amp; Keys Simulator</span>',
    sql1Pre1n: '1:N (Customers &rarr; Orders)',
    sql1PreMn: 'M:N + Composite PK',
    sql1Pre11: '1:1 + Multiple Unique Keys',
    sql1PreSand: 'وضع البناء الحر (Sandbox)',
    sql1BtnConnect: 'ربط FK &rarr; PK',
    sql1BtnCard: 'التعددية: 1:N',
    sql1BtnReset: 'إعادة ضبط',
    sql1SimHint: 'اضغط على أي عمود لتغيير نوع المفتاح ومراقبة <strong>التسطير المتصل (<bdi dir="ltr">PK</bdi>)</strong> و<strong>التسطير المتقطع (<bdi dir="ltr">FK</bdi>)</strong> وشارة <strong><bdi dir="ltr">UK</bdi></strong>. فعّل زر «ربط FK &rarr; PK» لرسم علاقة وتحديث الـ SQL تلقائياً، ثم <strong>جرّب أزرار اختبار سلامة البيانات الأربعة بالأسفل</strong> لترى أي عملية يقبلها النظام وأيها يرفضها ولماذا!',
    sql1TestH: 'اختبر قيود سلامة البيانات (Data Integrity Tests):',
    sql1TestDupPk: 'إدخال PK مكرر',
    sql1TestNullPk: 'إدخال NULL في PK',
    sql1TestNullUk: 'إدخال NULL في Unique',
    sql1TestOrphanFk: 'إدخال FK بلا مرجع',
    sql1DdlOutH: 'كود SQL DDL المولّد لحظياً من المخطط:',
    sql1ExamSectionTitle: 'اختبار الوحدة الأولى في SQL (8 أسئلة تطبيقية)',
    sql1ExamTag: 'اختبار SQL Module 01 (8 أسئلة تطبيقية)',
    cmdSearchBtn: 'بحث',
    cmdFootNav: '↑↓ للتنقل • Enter للفتح • Esc للإغلاق',
    footerBio: 'دفتر تعلم ذاتي ثنائي اللغة يجمع ملاحظات الإكسل، الإحصاء، SQL، وتنظيف البيانات مع محاكيات تفاعلية واختبارات تطبيقية.',
    footerQuickJump: 'انتقال سريع لأي درس',
    footerTracksH: 'مسارات التعلم',
    footerModsH: 'الوحدات التفاعلية المتاحة',
    footerModEx1: 'واجهة إكسل والاختصارات',
    footerModM1: 'أساسيات الإحصاء الوصفي',
    footerModM2: 'التوزيعات و Z-Score',
    footerModM3: 'فترات الثقة ومقارنة متوسطين',
    footerModSql1: 'أساسيات SQL والمفاتيح',
    footerToolsH: 'الأدوات والتفضيلات',
    footerToolSearch: 'البحث السريع (Ctrl+K)',
    footerToolTutor: 'المساعد الذكي للدروس',
    footerToolLang: 'تبديل اللغة (العربية / English)',
    footerToolTheme: 'تبديل المظهر (داكن / نهاري)',
    footerDisclaimer: 'ملاحظات تعلم ذاتي شخصية — راجع التوثيق الرسمي دائماً للتحقق من التفاصيل الحرجة.'
  },
  en: {
    skipMain: 'Skip to main content',
    ambientBg: 'Ambient BG',
    backToTop: 'Back to top',
    tutorFab: 'Ask Mizan',
    tutorTitle: 'Mizan • Study Companion',
    tutorClose: 'Close Mizan',
    tutorFootnote: 'Grounded in lesson • Streaming',
    mizanReady: 'Ready',
    navStat: 'Statistics',
    navExcel: 'Excel',
    navSql: 'SQL',
    navClean: 'Data Cleaning',
    backToMods: 'Back to Modules Directory',
    m1HeroTitle: 'Module 01: Basics of Statistics & Data Analytics',
    m1HeroSub: 'The foundational module of the Data Analytics Series: Population vs. Sample, Data Types & Measurement Levels, Frequency Tables & Charts (Bar, Pie, Pareto, Histogram, Crosstab, Scatter), Central Tendency & Dispersion (CV), Covariance & Correlation, plus a Telecom & E-Commerce company case study.',
    m1CheatTitle: 'Module 01 — Statistical Formula Sheet',
    m1Cheat1: 'Mean & Median',
    m1Cheat2: 'Interval Width & Rel. Freq',
    m1Cheat3: 'Variance, Std Dev & CV',
    m1Cheat4: 'Covariance & Correlation',
    m1CheatLegend: '<strong>Quick Symbol Key:</strong> <span class="mono">&Sigma;</span> = Sum • <span class="mono">x<sub>i</sub>, y<sub>i</sub></span> = values of X &amp; Y • <span class="mono">x&#772;, y&#772; / &mu;</span> = Sample / Population Mean (mu) • <span class="mono">s<sub>x</sub>, s<sub>y</sub> / &sigma;</span> = Sample / Population Std Dev (sigma) • <span class="mono">L, S</span> = Largest / Smallest • <span class="mono">k</span> = bins • <span class="mono">f</span> = frequency.',
    m1Ch1Title: 'Population, Sample, Data Tree & Measurement Levels',
    m1PopTitle: '1. Population (P / N)',
    m1PopDesc: 'Includes <strong>all</strong> items or individuals under study; its summary metrics are called Parameters (μ, σ).',
    m1PopIdea: '<strong>Practical Application:</strong> Querying the entire billing database of a telecom operator (5M subscribers) to compute exact total monthly revenue.',
    m1SampTitle: '2. Sample (S / n)',
    m1SampDesc: 'A representative subset drawn from the population to save time and cost; its metrics are called Statistics (x̄, s).',
    m1SampIdea: '<strong>Practical Application:</strong> Auditing 1,000 randomly sampled calls out of 200,000 weekly customer support calls to measure QA scores.',
    m1TreeRoot: 'Types of Data & Measurement Levels',
    m1TreeQual: 'Categorical / Qualitative',
    m1TreeNom: 'Nominal (No Order)',
    m1TreeOrd: 'Ordinal (Ranked Order)',
    m1TreeQuant: 'Numerical / Quantitative',
    m1TreeDisc: 'Discrete (Countable)',
    m1TreeCont: 'Continuous (Measured)',
    m1TreeInt: 'Interval (Arbitrary Zero)',
    m1TreeRat: 'Ratio (True Zero)',
    m1Ch2Title: 'Frequency Tables & Visual Charts (Categorical & Numerical)',
    m1PieH: '1. Pie Chart',
    m1PieIdea: '<strong>Practical Application:</strong> Visualizing company checkout revenue share by payment method (Cash 50%, Credit Card 35%, E-Wallet 15%).',
    m1BarH: '2. Bar Chart',
    m1BarIdea: '<strong>Practical Application:</strong> Comparing open technical support tickets across branches (Cairo, Alexandria, Mansoura). <strong>Note:</strong> <strong>Bar Charts</strong> keep gaps between discrete categories, unlike <strong>Histograms</strong> where bars touch for continuous numeric ranges.',
    m1ParetoH: '3. Pareto Diagram',
    m1ParetoIdea: '<strong>Practical Application:</strong> Discovering that 80% of customer complaints come from just two root causes (shipping delays & app crashes).',
    m1HistH: '4. Histogram & Class Intervals',
    m1HistIdea: '<strong>Practical Application:</strong> Grouping ages of 10,000 app users (<span class="mono">S = 18</span> to <span class="mono">L = 68</span>) into <span class="mono">k = 5</span> bins &rarr; width <span class="mono">W = (68 &minus; 18) / 5 = 10</span> years; if one bin has <span class="mono">f = 2,000</span> users, its Relative Frequency is <span class="mono">2,000 / 10,000 = 20%</span>.',
    m1CrossH: '5. Crosstable & Scatter Plot',
    m1CrossDesc: '<strong>Crosstable (Contingency Table):</strong> Cross-tabulates two categorical variables (e.g., Plan &times; City) side by side so you can spot the strongest combination at a glance.',
    m1ScatterIdea: '<strong>Scatter Plot:</strong> Plots two numeric variables on <span class="mono">X</span> and <span class="mono">Y</span> axes to spot trends instantly—such as Ad Spend vs. Sales or Hold Time vs. Customer Satisfaction.',
    m1Ch3Title: 'Center, Variance, Coefficient of Variation (CV), Covariance & Correlation',
    m1CenterSkewH: 'Central Tendency (Mean / Median / Mode) & Skewness',
    m1CenterSkewDesc: '<strong>Mean (<span class="mono">x&#772;</span>):</strong> sum of all values divided by count (<span class="mono">&Sigma;</span> = sum, <span class="mono">x<sub>i</sub></span> = each value). <strong>Median:</strong> middle value <em>after sorting ascending first</em> (if <span class="mono">n</span> is even, average the two middle values). <strong>Mode:</strong> most frequent value.',
    m1CenterSkewKid: '<strong>When to pick Median over Mean?</strong> Whenever <strong>Outliers</strong> or <strong>Skewness</strong> exist—like 9 employees earning 10K and 1 CEO earning 500K! The Mean gets pulled up (<strong>Right-Skewed</strong>), while the <strong>Median</strong> stays honest for the typical employee.',
    m1DispTableH: 'Variance & Standard Deviation Worksheet:',
    m1DispWhy: '<strong>Why these 4 steps?</strong> (1) Squaring <span class="mono">(x<sub>i</sub> &minus; x&#772;)&sup2;</span> stops positive and negative diffs from canceling to 0. (2) Dividing by <span class="mono">n &minus; 1</span> prevents underestimating population variance. (3) Taking <span class="mono">s = &radic;s&sup2;</span> restores original units. (4) Dividing by the mean in <strong>CV</strong> lets you compare spread across different units or scales.',
    m1CovCorrH: 'Covariance & Correlation Coefficient (r)',
    m1CorrScale: '<strong>Covariance (<span class="mono">s<sub>xy</sub></span>):</strong> multiplying <span class="mono">(x<sub>i</sub> &minus; x&#772;)(y<sub>i</sub> &minus; y&#772;)</span> is positive for direct links and negative for inverse ones, but depends on units; dividing by <span class="mono">s<sub>x</sub> &middot; s<sub>y</sub></span> (e.g., <span class="mono">s<sub>xy</sub> = +40, s<sub>x</sub> = 5, s<sub>y</sub> = 10 &rarr; r = 40/50 = +0.80</span> strong direct) bounds <strong><span class="mono">r</span></strong> strictly between <span class="mono">&minus;1</span> and <span class="mono">+1</span>.',
    m1CovCorrIdea: '<strong>Practical Application:</strong> Correlation bounds Covariance between −1 and +1, while <span class="mono">r = +0.88</span> between umbrellas and coffee is driven by rainy weather.',
    m1CaseExamTitle: 'NileConnect Case Study & Module 01 Exam',
    ctCol1: 'Statistical Tool',
    ctCol2: 'Analytical Procedure Executed',
    ctCol3: 'Resulting Business Decision',
    m1ExamTag: 'Module 01 Exam (6 Applied Questions)',
    btnSubmit: 'Grade Exam',
    btnReset: 'Retry Exam',

    /* MODULE 02 KEYS */
    m2HeroTitle: 'Module 02: Probability Distributions & Statistical Estimation',
    m2HeroSub: 'Clear, intuitive explanations connecting everyday examples with corporate analytics: Probability Distributions Tree (Normal, Binomial, Discrete Uniform), Standardization & Z-Score, Central Limit Theorem (CLT) & Standard Error (SE), and Point vs. Confidence Interval Estimation.',
    m2CheatTitle: 'Module 02 — Statistical Formulas & Excel Functions',
    m2Cheat1: 'Normal & Standardization',
    m2Cheat2: 'Standard Error (SE)',
    m2Cheat3: 'Confidence Interval (CI)',
    m2Cheat4: 'Binomial & Uniform',
    m2Ch1Title: 'Probability Distributions Tree',
    m2DistRoot: 'Probability Distributions',
    m2NormH: '1. Normal Distribution',
    m2BinH: '2. Binomial Distribution',
    m2UniH: '3. Discrete Uniform Distribution',
    m2Ch2Title: 'Standardization & Z-Score',
    m2ZConceptH: 'Converting N(μ, σ²) into Standard Normal N(0, 1):',
    m2ZKid: '<strong>Simple Intuition:</strong> Suppose you scored <span class="mono">18/20</span> in Science (where your class averaged <span class="mono">19/20</span>!) and your sibling scored <span class="mono">85/100</span> in Math (where their class averaged <span class="mono">60/100</span>!). To compare fairly against each class, we convert both onto one universal ruler called <strong>Z-Score</strong>: <span class="mono">+2.00</span> means 2 SDs above average, and <span class="mono">&minus;1.50</span> means 1.5 SDs below!',
    m2ZWork: '<strong>Business Application:</strong> Comparing a sales rep in Cairo (branch mean 100K) with a rep in Aswan (branch mean 40K) to see who outperforms their regional benchmark by more standard deviations (<span class="mono">Z</span>).',
    m2ZBridge: '<strong>From Z to Percentile:</strong> <span class="mono">N(0, 1)</span> means Standard Normal (Mean <span class="mono">0</span>, Variance <span class="mono">1</span>); in Excel, <span class="mono">=NORM.S.DIST(2, TRUE)</span> converts <span class="mono">Z = +2.00</span> into <span class="mono">97.7%</span> (higher than 97.7% of values), and the exact middle <span class="mono">95%</span> sits between <span class="mono">Z = &minus;1.96</span> and <span class="mono">+1.96</span>!',
    m2ZSimH: 'Interactive Z-Score Calculator:',
    m2Ch3Title: 'Central Limit Theorem (CLT), Standard Error (SE) & Confidence Intervals',
    m2CltH: '1. Central Limit Theorem (CLT)',
    m2CltKid: '<strong>Simple Intuition:</strong> Asking only 3 kids about their allowance can be skewed; asking groups of 40 kids (<span class="mono">n &ge; 30</span>), the <strong>group averages</strong> (not the raw data itself!) form a Bell Curve around the true school average!',
    m2CltWork: '<strong>Business Application:</strong> E-commerce order values are right-skewed (<strong>Right-Skewed</strong> due to a few huge orders), yet CLT makes large sample averages follow a normal curve around <span class="mono">&mu;</span>.',
    m2SeH: '2. Standard Error (SE)',
    m2SeDesc: '<strong><span class="mono">s</span> vs. <span class="mono">SE</span>:</strong> Standard Deviation (<span class="mono">s</span>) measures how individual values spread out, whereas <strong><span class="mono">SE</span></strong> measures how much the <em>sample mean</em> wiggles from sample to sample (shrinking as <span class="mono">n</span> grows). Use <span class="mono">&sigma;/&radic;n</span> if population <span class="mono">&sigma;</span> is known, or <span class="mono">s/&radic;n</span> from a sample.',
    m2PtH: '3. Point Estimate vs. Confidence Interval',
    m2PtKid: '<strong>Simple Intuition:</strong> A Point Estimate is catching a fish with one thin spear (one number), while a Confidence Interval is a <strong>wide fishing net</strong> giving 95% confidence of capturing the true value! At <span class="mono">95%</span>, risk <span class="mono">&alpha; = 0.05</span> and <span class="mono">Z<sub>&alpha;/2</sub> = 1.96</span> (explored in depth in Module 03).',
    m2PtExcelNote: '<strong>Quick Example &amp; Excel Tip:</strong> With <span class="mono">x&#772; = 100</span>, <span class="mono">&sigma; = 20</span>, <span class="mono">n = 25</span> &rarr; <span class="mono">ME = 1.96 &times; (20 / &radic;25) = 7.84</span>, so <span class="mono">95% CI = [92.16, 107.84]</span>. Note that <span class="mono">=CONFIDENCE.NORM(0.05, 20, 25)</span> returns <strong><span class="mono">7.84</span> (ME only)</strong>—subtract and add it around <span class="mono">x&#772;</span>!',
    m2PropH: '4. Properties of a Good Estimator: Unbiased & Efficient',
    m2PropD: '<strong>Estimator:</strong> a sample formula used to estimate a population parameter (e.g., <span class="mono">x&#772;</span> estimating <span class="mono">&mu;</span>).<br><strong>Unbiased:</strong> The average of sample estimates hits the true population target without systematic drift.<br><strong>Efficient:</strong> Has the smallest possible variance and Standard Error among all unbiased estimators.',
    m2PropWork: '<strong>Practical Application:</strong> On a symmetric normal distribution, Mean and Median share the same center, yet <span class="mono">x&#772;</span> is more efficient because it fluctuates less from sample to sample.',
    m2CaseExamTitle: 'Delivery & Conversion Case Study & Module 02 Exam',
    m2CtCol1: 'Module 02 Concept',
    m2CtCol2: 'Company Application',
    m2CtCol3: 'Resulting Business Decision',
    m2ExamTag: 'Module 02 Exam (6 Applied Questions)',
    footerTxt: 'Data Analytic Notes — Excel • Statistics • SQL • Data Cleaning',

    /* EXCEL MODULE 01 KEYS */
    ex1HeroTitle: 'Module 01: Excel Interface, Navigation & Essential Shortcuts',
    ex1HeroSub: 'Every data analyst’s essential starting point: Workbook vs. Worksheet, Rows/Columns/Cells, Name Box & Formula Bar, Ribbon & Customizing the Ribbon, Smart Selection shortcuts, AutoFill & Clear options, and Paste Values, Format Cells, F4 & Undo/Redo for both Windows & macOS — plus a live A1:E8 simulator and Corporate Formatting SOP.',
    ex1CheatTitle: 'Excel Module 01 — Shortcut Cheat Sheet (Win & Mac)',
    ex1Cheat1: 'New Workbook & New Sheet',
    ex1Cheat2: 'Select Entire Row or Column',
    ex1Cheat3: 'Paste Values & Format Cells',
    ex1Cheat4: 'Repeat Action, Undo & Redo',
    ex1CheatNote: '<strong>Quick Tip:</strong> <span class="mono">+</span> means hold keys together; <span class="mono">&rarr;</span> with <span class="mono">Alt</span> means tap keys one after another sequentially.',
    ex1Ch1Title: 'Workbook vs. Worksheet (Workbook vs. Sheet)',
    ex1WbHeading: 'Workbook (Entire File) vs. Worksheet (Individual Tabs)',
    ex1WbDesc: 'A <strong>Workbook</strong> is the entire Excel file ending in <span class="mono">.xlsx</span>, while each <strong>Worksheet (Sheet)</strong> is an individual tab inside it. Double-click a tab to rename it, drag it to reorder, or right-click to color-code tabs (Tab Color).',
    ex1WbKid: '<strong>Simple Intuition:</strong> Imagine your entire spiral school binder — that whole binder is the <strong>Workbook</strong>! Each separate page inside it (one page for Math, one for Science, one for Art) is a <strong>Sheet</strong>, and you can put colored stickers on each tab to jump there fast.',
    ex1WbWork: '<strong>Corporate Application:</strong> A financial analyst maintains one file named <span class="mono">Q1_Sales_Model.xlsx</span> (where <span class="mono">Q1</span> = Quarter 1) with 3 color-coded sheets: Blue <span class="mono">Raw_Data</span> for exports, Teal <span class="mono">KPI_Dashboard</span> (Key Performance Indicators) for executives, and Amber <span class="mono">Notes</span> for assumptions.',
    ex1ScNewWb: 'New Workbook',
    ex1ScNewSh: 'Insert New Sheet',
    ex1ScSwitchSh: 'Switch Sheet Tabs',
    ex1WbSvgCap: 'Color-coded tabs separate raw exports from executive dashboards at a glance.',
    ex1Ch2Title: 'Rows, Columns, Cells, Name Box & Formula Bar',
    ex1GridAnatomyH: 'Grid Anatomy: Reading Cell Address in Name Box & Inspecting Formulas in Formula Bar',
    ex1RowColH: '1. Rows, Columns, Cells & the Name Box',
    ex1RowColDesc: '<strong>Rows</strong> run horizontally with numbers (<span class="mono">1, 2, 3...</span>), and <strong>Columns</strong> run vertically with letters (<span class="mono">A, B, C...</span>). Their intersection is a <strong>Cell</strong>, whose exact address (like <span class="mono">B4</span>) always appears in the <strong>Name Box</strong>.',
    ex1RowColKid: '<strong>Simple Intuition:</strong> Just like the game Battleship or an apartment building! Column <span class="mono">B</span> is the building letter and Row <span class="mono">4</span> is floor 4, so <span class="mono">B4</span> is the exact apartment address — and the <strong>Name Box</strong> is the nameplate showing where you stand.',
    ex1RowColWork: '<strong>Corporate Application:</strong> In a 50,000-row customer ledger, each <strong>Row</strong> is one invoice/record and each <strong>Column</strong> is one attribute (City, Amount). Typing <span class="mono">E50000</span> in the Name Box and pressing Enter teleports you straight there.',
    ex1FbarH: '2. Formula Bar (Values vs. Formulas) & Insert/Delete Rows or Columns',
    ex1FbarDesc: 'The cell shows the <strong>displayed output</strong> (<span class="mono">4,500</span>), while the <strong>Formula Bar</strong> reveals the true engine behind it: is it a typed number or a live formula like <span class="mono">=B2*B3</span>? <strong>Core Rule:</strong> every Excel formula starts with <span class="mono">=</span>, and <span class="mono">*</span> means multiply.',
    ex1FbarWork: '<strong>Corporate Application:</strong> Before approving a board pack, senior analysts click total cells and inspect the <strong>Formula Bar</strong> to catch accidentally hardcoded numbers instead of dynamic <span class="mono">=SUM()</span> formulas. <strong>Shortcut Tip:</strong> select a full row (<span class="mono">Shift + Space</span>) or column (<span class="mono">Ctrl + Space</span>) first before pressing <span class="mono">Ctrl + Shift + +</span> or <span class="mono">Ctrl + -</span>.',
    ex1ScInsert: 'Insert Row / Col',
    ex1ScDelete: 'Delete Row / Col',
    ex1Ch3Title: 'Top Menu Bar, Ribbon & Customizing the Ribbon',
    ex1RibbonMenuH: '1. Top Menu Tabs & the Ribbon',
    ex1RibbonMenuDesc: 'Top tabs (<span class="mono">Home, Insert, Formulas, Data, View</span>) open the wide command bar called the <strong>Ribbon</strong>, organized into groups: <span class="mono">Home</span> for formatting, <span class="mono">Insert</span> for Charts &amp; <strong>Pivot Tables</strong> (interactive summary tables), <span class="mono">Data</span> for cleaning/filtering, and <span class="mono">View</span> for Freeze Panes.',
    ex1RibbonKid: '<strong>Simple Intuition:</strong> Think of the <strong>Ribbon</strong> like a tidy toolbox with labeled drawers: one drawer for paint & fonts (<span class="mono">Home</span>), one for building charts (<span class="mono">Insert</span>), and one for cleaning messy tables (<span class="mono">Data</span>) so nothing gets lost!',
    ex1RibbonWork: '<strong>Corporate Application:</strong> Analysts spend 80% of their day toggling between <span class="mono">Data</span> (Remove Duplicates, and <strong>Power Query</strong> for automated data import &amp; cleanup), <span class="mono">Insert</span> (Pivot Tables), and <span class="mono">View</span> (Freeze Panes to lock headers while scrolling).',
    ex1CustRibbonH: '2. Customizing the Ribbon (Why Analysts Do It)',
    ex1CustRibbonDesc: 'You can <strong>Customize the Ribbon</strong> to reveal hidden power tabs like <span class="mono">Developer</span> (automation &amp; macros) or build your own <span class="mono">My Analytics</span> group pinning your daily favorites (Paste Values, Clear Formats, Refresh All to update every query/pivot) in one click.',
    ex1CustRibbonWork: '<strong>Corporate Application:</strong> Instead of hunting through 4 different tabs every five minutes during weekly reporting, analysts pin their top 6 commands into a custom Ribbon group — saving 30+ minutes every week.',
    ex1ScRibToggle: 'Collapse / Expand Ribbon',
    ex1ScKeyTips: 'Activate KeyTips',
    ex1Ch4Title: 'Smart Selection & Navigation Shortcuts',
    ex1SelH: 'Stop Slowly Dragging Your Mouse Across Thousands of Rows!',
    ex1SelKid: '<strong>Simple Intuition:</strong> <kbd class="kbd-key">Shift</kbd> means "hold my hand and highlight," and <kbd class="kbd-key">Ctrl</kbd> (or <kbd class="kbd-key">Cmd</kbd> on Mac) means "take the express train to the end of the table!" Press both with an arrow key and the express train highlights the entire column in a blink.',
    ex1SelWork: '<strong>Corporate Application:</strong> Formatting a revenue column with 80,000 rows takes 0.2 seconds with <span class="mono">Ctrl + Shift + Down</span> (Win) or <span class="mono">Cmd + Shift + Down</span> (Mac). <strong>Heads-up:</strong> the express jump stops immediately at the first blank cell in the column, so watch for gaps!',
    ex1SelCol1: 'Action',
    ex1SelCol2: 'Windows Shortcut',
    ex1SelCol3: 'macOS Shortcut',
    ex1SelCol4: 'Analyst Use Case',
    ex1Ch5Title: 'AutoFill Options vs. Clear Options (Clear All / Formats / Contents)',
    ex1AfH: '1. Fill Handle (+) & Smart AutoFill Options',
    ex1AfKid: '<strong>Simple Intuition:</strong> The tiny square (<span class="mono">+</span>) at the cell’s bottom-right corner is a smart robot stamp! Type <span class="mono">Jan</span> and drag it — it auto-writes <span class="mono">Feb, Mar, Apr</span>, and lets you choose Copy Cells, Fill Series, Fill Formatting Only, or Fill Without Formatting.',
    ex1AfWork: '<strong>Corporate Application:</strong> Dragging a margin formula down 5,000 rows and clicking the tiny AutoFill Options icon at the bottom-right corner to choose <strong>Fill Without Formatting</strong> preserves alternating row colors. <strong>Note:</strong> for <span class="mono">Ctrl + D</span>, select the top cell plus the blank cells below first to copy the same formula/value down.',
    ex1ScFillDown: 'Fill Down',
    ex1ScFillRight: 'Fill Right',
    ex1ClrH: '2. Clear Menu Options vs. Pressing Delete',
    ex1ClrKid: '<strong>Simple Intuition:</strong> Pressing <kbd class="kbd-key">Delete</kbd> erases the writing off a whiteboard, but leaves the yellow paint and border behind! <strong>Clear All</strong> gives you a brand-new blank cell, while <strong>Clear Formats</strong> strips paint while keeping the numbers safe.',
    ex1ClrWork: '<strong>Corporate Application:</strong> Pasting exports from an <strong>ERP</strong> (Enterprise Resource Planning system like SAP/Odoo) often brings broken fonts and colors; <strong>Clear Formats</strong> cleans visual clutter instantly. <strong>Alt Rule:</strong> press <span class="mono">Alt</span> shortcut keys <strong>sequentially</strong> (one after another), not held together!',
    ex1Ch6Title: 'Essential Analyst Shortcuts (Paste Values • Ctrl+1 • F4 • Undo/Redo)',
    ex1PvH: '1. Copy & Paste Values (Strip Formulas, Keep Static Numbers)',
    ex1PvKid: '<strong>Simple Intuition:</strong> First copy the cells (<kbd class="kbd-key">Ctrl</kbd>+<kbd class="kbd-key">C</kbd> / <kbd class="kbd-key">Cmd</kbd>+<kbd class="kbd-key">C</kbd>), then run <strong>Paste Values</strong> to take a rock-solid "snapshot" of the final number (<span class="mono">4500</span> instead of <span class="mono">=B2*B3</span>). On Windows, tap <span class="mono">Alt &rarr; E &rarr; S &rarr; V</span> <strong>one key after another</strong>, then Enter!',
    ex1PvWork: '<strong>Corporate Application:</strong> Before emailing a final executive deck or deleting helper columns, analysts run Paste Values to freeze outputs and prevent <span class="mono">#REF!</span> errors (which happen when a formula loses cells it depended on).',
    ex1FcH: '2. Format Cells Dialog (One Shortcut for All Styling)',
    ex1FcKid: '<strong>Simple Intuition:</strong> One magic key opens the cell’s full wardrobe: change number formats (Currency, Percentage, Dates), alignment, fonts, borders, and fill colors all from one dialog!',
    ex1FcWork: '<strong>Corporate Application:</strong> Instantly applying thousand separators (<span class="mono">#,##0</span> turns <span class="mono">496000</span> into <span class="mono">496,000</span>) or ISO dates (<span class="mono">YYYY-MM-DD</span>) across financial statements in seconds.',
    ex1F4H: '3. Repeat Last Action (Instant Replay Key)',
    ex1F4Kid: '<strong>Simple Intuition:</strong> Your speedy parrot button! Highlight one row yellow or insert a row, then click 10 other spots and tap <kbd class="kbd-key">F4</kbd> (or <kbd class="kbd-key">Fn</kbd>+<kbd class="kbd-key">F4</kbd> on laptops) outside formula editing (inside a formula, <span class="mono">F4</span> locks cell references with <span class="mono">$</span>—covered in the Formulas module). On Mac, <kbd class="kbd-key">Cmd</kbd>+<kbd class="kbd-key">Y</kbd> repeats your last action—or acts as Redo right after Undo.',
    ex1F4Work: '<strong>Corporate Application:</strong> Auditing 15 outlier rows in a budget table? Highlight the first row manually, then tap <span class="mono">F4</span> on the rest to finish 5x faster.',
    ex1UrH: '4. Undo & Redo (Your Analyst Time Machine)',
    ex1UrKid: '<strong>Simple Intuition:</strong> Excel’s time machine! Accidentally deleted an entire column? Hit <strong>Undo</strong> to rewind one step before the mistake — and hit <strong>Redo</strong> if you change your mind.',
    ex1UrWork: '<strong>Corporate Application:</strong> Lets analysts test sorts, filters, and bulk Clear operations fearlessly with up to 100 instant rewind steps before closing the workbook.',
    ex1ScUndo: 'Undo',
    ex1ScRedo: 'Redo',
    ex1SimTitle: 'Try Excel Basics Live (Interactive A1:E8 Sandbox)',
    ex1SimHint: 'Click any cell in the grid (or use arrow keys) to watch the Name Box & Formula Bar update live, then test AutoFill, Paste Values, Clear, and Undo/Redo below.',
    ex1BtnAutoFill: 'AutoFill Series',
    ex1BtnPasteVal: 'Paste Values (E3:E7)',
    ex1BtnClrFmt: 'Clear Formats',
    ex1BtnClrCnt: 'Clear Contents (Del)',
    ex1BtnClrAll: 'Clear All',
    ex1BtnUndo: 'Undo',
    ex1BtnRedo: 'Redo',
    ex1BtnReset: 'Reset Grid',
    ex1SopTitle: 'Corporate Clean Sheet Formatting Standard (SOP)',
    ex1SopKid: '<strong>Simple Intuition:</strong> <strong>SOP</strong> stands for <strong>Standard Operating Procedure</strong>. Before painting a neat poster, you start with a crisp white sheet, leave a clean margin on the left, and write a bold dark-blue title at the top! Analysts do the exact same 4-step prep in 30 seconds before building any report.',
    ex1SopS1H: 'Select Entire Sheet & Fill Pure White (#FFFFFF)',
    ex1SopS1D: 'Click the top-left corner triangle (or press <span class="mono font-bold">Ctrl+A</span> twice if inside a table), then go to <span class="mono font-bold">Home &rarr; Fill Color</span> and choose <strong>Pure White (#FFFFFF)</strong> to hide default gray gridlines.',
    ex1SopS2H: 'Set Global Sheet Font to Arial, Size 9 pt',
    ex1SopS2D: 'With the entire sheet still selected, set font family to <strong>Arial</strong> and size to <strong>9 pt</strong> for crisp, dense corporate readability.',
    ex1SopS3H: 'Set Column A Width to 1.25 (Left Margin Spacer)',
    ex1SopS3D: 'Right-click the <strong>Column A</strong> header &rarr; <span class="mono font-bold">Column Width</span> &rarr; type <span class="mono font-bold">1.25</span> (instead of default <span class="mono">8.43</span>) to create a clean left margin.',
    ex1SopS4H: 'Format Main Sheet Title (B2) in Dark Blue, 12 pt, Arial Bold',
    ex1SopS4D: 'Place the main sheet title in <span class="mono font-bold">B2</span> using <strong>Arial Bold</strong>, <strong>12 pt</strong>, and <strong>Dark Blue</strong> (via <span class="mono">Font Color</span> or hex <span class="mono">#1E3A8A</span> under <span class="mono">More Colors &rarr; Custom</span>).',
    ex1SopApplyBtn: 'Apply Standard Formatting',
    ex1SopResetBtn: 'Raw Sheet',
    ex1SopWork: '<strong>Why do consulting & corporate teams enforce this SOP?</strong> A pure-white sheet with <span class="mono">Arial 9pt</span>, <span class="mono">Col A = 1.25</span> margin, and a <span class="mono">Dark Blue 12pt</span> title immediately looks boardroom-ready and exports cleanly to PDF without visual clutter.',
    ex1ExamSectionTitle: 'Excel Module 01 Assessment (6 Applied Questions)',
    ex1ExamTag: 'Excel Module 01 Exam (6 Applied Questions)',
    scrollHint: 'Swipe horizontally to inspect full diagram &larr; &rarr;',
    scrollHintGrid: 'Swipe grid horizontally on smaller screens &larr; &rarr;',

    /* MODULE 03 KEYS (ENGLISH) */
    m3HeroTitle: 'Module 03: Confidence Intervals &amp; Comparing Two Means',
    m3HeroSub: 'The simplest path to mastering Confidence Intervals: instead of betting on one guess, build a reliable range from Lower Bound to Upper Bound. Learn the 3 levers of Margin of Error, Z vs. t-Student, and comparing two means in real corporate experiments.',
    m3CheatTitle: 'Module 03 — CI Formulas &amp; Excel Functions',
    m3Cheat1: 'General CI &amp; Margin of Error',
    m3Cheat2: 'Known Population Variance <span class="h-sub-pill">&sigma;&sup2; &rarr; Z</span>',
    m3Cheat3: 'Unknown Variance <span class="h-sub-pill">t-Student</span>',
    m3Cheat4: 'Comparing Two Means <span class="h-sub-pill">Paired vs. Indep.</span>',
    m3Quick1: 'A safety range from Lower Bound to Upper Bound centered at sample mean x&#772;.',
    m3Quick2: 'Population &sigma; known &rarr; use Z. Only sample s known &rarr; use t-Student.',
    m3Quick3: 'To narrow CI: raise sample size n, have smaller &sigma;/s, or lower confidence.',
    m3Quick4: 'Same people Before/After &rarr; Paired. Two separate groups &rarr; Independent.',
    m3Ch1Title: 'Anatomy of a Confidence Interval <span class="h-sub-pill">Lower/Upper Bound &bull; 1 &minus; &alpha;</span>',
    m3AnatLineH: '1. Interval Line <span class="h-sub-pill">Lower Bound &mdash; PE &mdash; Upper Bound</span>',
    m3AnatRule: '<strong>In One Simple Sentence:</strong> Start at sample mean x&#772;, subtract ME for the Lower Bound, and add ME for the Upper Bound.',
    m3AnatLineDesc: 'The Margin of Error (<span class="mono">ME = RF &times; SE</span>, where <strong><span class="mono">RF</span> = Reliability Factor</strong>, i.e. the critical <span class="mono">Z</span> or <span class="mono">t</span> value) is subtracted from and added to the Point Estimate (<span class="mono">PE</span>) to build the Lower and Upper Bounds.',
    m3AnatKid: '<strong>Simple Intuition:</strong> Imagine guessing how many marbles are in a jar! Saying "exactly 100" (Point Estimate) is easy to miss. Saying "between 92 and 108" gives a Lower Bound of 92, an Upper Bound of 108, and a &plusmn;8 Margin of Error!',
    m3AlphaH: '2. Confidence Level &amp; Two-Tail Split <span class="h-sub-pill">1 &minus; &alpha; &bull; &alpha;/2</span>',
    m3AlphaRule: '<strong>In One Simple Sentence:</strong> At 95% confidence, your 5% risk (&alpha;) splits evenly into 2.5% on the left tail and 2.5% on the right tail.',
    m3AlphaDesc: 'Confidence Level (1 &minus; &alpha;) is the center area, while &alpha; (Alpha) is the chance the true mean falls outside, split equally into &alpha;/2 on each tail.',
    m3AnatWork: '<strong>Corporate Application:</strong> Instead of telling the CFO "average spend is exactly $80," analysts report 95% CI = [$76.20, $83.80] so Finance plans safely around both Lower and Upper Bounds.',
    m3Ch2Title: 'Case 1: Known Population Variance <span class="h-sub-pill">Known &sigma;&sup2; &rarr; Z-Score</span>',
    m3KnownH: 'When to Use Z-Score? Whenever Population &sigma; Is Known!',
    m3KnownRule: '<strong>In One Simple Sentence:</strong> Known population &sigma; &rarr; plug straight into Z (1.96 for 95% CI).',
    m3KnownDesc: 'When population standard deviation &sigma; is known from historical records or machine specs, compute Standard Error = &sigma;/&radic;n and multiply by Z<sub>&alpha;/2</sub> to get Margin of Error.',
    m3KnownEx: '<strong>Step-by-Step Example:</strong> Sample n = 36 invoices with x&#772; = $120 and known &sigma; = $18:<br>1) SE = 18 / &radic;36 = $3.00<br>2) 95% CI: Z<sub>0.025</sub> = 1.96 &rarr; ME = 1.96 &times; 3 = $5.88<br>3) Lower Bound = $114.12 | Upper Bound = $125.88',
    m3KnownKid: '<strong>Simple Intuition:</strong> A cookie machine running for 10 years has a known weight wiggle (&sigma;). No extra guesswork—just grab the fixed Z ruler (1.96 for 95%)!',
    m3KnownWork: '<strong>Corporate Application:</strong> On food and pharmaceutical lines where &sigma; is fixed by ISO calibration standards, QA engineers run Z-intervals daily.',
    m3KnownSvgH: 'Standard Normal Curve <span class="h-sub-pill">95% CI &bull; Z = &plusmn;1.96</span>',
    m3Ch3Title: 'Margin of Error Levers &amp; Confidence vs. Width <span class="h-sub-pill">3 Key Drivers</span>',
    m3Me3H: 'What Makes Up the Margin of Error (ME)?',
    m3Me3Intro: 'The Margin of Error is the range added to and subtracted from the sample mean to calculate the Confidence Interval. It consists of <strong>3 components</strong>: a critical statistic (Z or t), a standard deviation (&sigma; or s), and the sample size (n).',
    m3Lev1H: 'Confidence Level (1 &minus; &alpha;)',
    m3Lev1D: 'A higher confidence level (e.g. 90% &rarr; 99%) leads to a larger Margin of Error and a <strong>wider</strong> Confidence Interval.',
    m3Lev2H: 'Standard Deviation (&sigma; / s)',
    m3Lev2D: 'A smaller standard deviation means data is more concentrated around the mean, resulting in a smaller Margin of Error and a <strong>narrower</strong> interval.',
    m3Lev3H: 'Sample Size (n)',
    m3Lev3D: 'Increasing sample size n shrinks the denominator (&radic;n), leading to a smaller Margin of Error and a <strong>narrower</strong> Confidence Interval without losing confidence.',
    m3TradeH: 'The Tug-of-War: High Confidence AND High Precision Together',
    m3TradeRule: '<strong>In One Simple Sentence:</strong> Want a sharper range without dropping below 95% confidence? Increase sample size n!',
    m3TradeKid: '<strong>Simple Intuition:</strong> Saying "the pizza arrives between 1 PM and 11 PM" is 99.9% confident—but uselessly wide! To stay 95% sure AND narrow the window, gather more delivery samples (bigger n)!',
    m3TradeWork: '<strong>Corporate Application:</strong> Because n sits inside &radic;n, cutting interval width in half (50%&darr;) requires 4&times; the sample size (4n)—vital when budgeting surveys or A/B tests.',
    m3TradeSvgH: 'Visual Interval Width Comparison <span class="h-sub-pill">x&#772; = 100, &sigma; = 20</span>',
    m3TradeCaption: 'Notice: Quadrupling sample size (n = 25 &rarr; n = 100) cuts interval width exactly in half while keeping 95% confidence!',
    m3Ch4Title: 'Case 2: Unknown Population Variance <span class="h-sub-pill">Unknown &sigma;&sup2; &rarr; t-Student</span>',
    m3TH: 'Why Switch From Z to t-Student Distribution?',
    m3TRule: '<strong>In One Simple Sentence:</strong> Population &sigma; unknown and you only have sample s &rarr; use t-Student with <strong>Degrees of Freedom</strong> <span class="mono">df = n &minus; 1</span>.',
    m3TDesc: 'In real companies, true &sigma; is rarely known—we estimate it with sample s (using 1 degree of freedom for x&#772;, so <span class="mono">df = n &minus; 1</span>). Because estimating s adds uncertainty, t-Student uses heavier tails to build a safer interval.',
    m3TEx: '<strong>Step-by-Step Example:</strong> Sample n = 16 orders with x&#772; = $85 and sample s = $12 (&sigma; unknown):<br>1) df = 16 &minus; 1 = 15 &rarr; t<sub>15, 0.025</sub> = 2.131 (from Excel <span class="mono">=T.INV.2T(0.05, 15)</span>)<br>2) SE = 12 / &radic;16 = $3.00 &rarr; ME = 2.131 &times; 3 = $6.39<br>3) Lower Bound = $78.61 | Upper Bound = $91.39',
    m3TKid: '<strong>Simple Intuition:</strong> Walking in a dimly lit room (because true &sigma; is hidden), you stretch your arms slightly wider so you do not bump into furniture! Those wider arms are t-Student’s heavier tails.',
    m3TWork: '<strong>Corporate Application:</strong> When piloting a new SaaS flow with 20 beta users, there is no historical &sigma;; t-Student prevents overconfident executive forecasts.',
    m3TSvgH: 'Curve Comparison <span class="h-sub-pill">Normal Z vs. t-Student</span>',
    m3Ch5Title: 'Comparing Two Means: Decision Tree <span class="h-sub-pill">Dependent vs. Independent</span>',
    m3TreeRoot: 'Comparing Two Means <span class="h-sub-pill">Two-Sample CI</span>',
    m3BrPairedH: 'Dependent (Paired) Samples',
    m3BrPairedSub: 'Same subjects measured twice (Before vs. After) or matched pairs',
    m3BrIndepH: 'BRANCH B — Independent Samples <span class="h-sub-pill">Group A vs. Group B</span>',
    m3B1H: 'Known Variances',
    m3B2H: 'Unknown, Equal',
    m3B3H: 'Unknown, Unequal',
    m3ZeroRule: '<strong>Decision Zero Rule + Quick Example:</strong> If the difference CI does <strong>NOT include 0</strong>, the difference is statistically real; if it <strong>includes 0</strong>, it is inconclusive!<br><strong>Example:</strong> New Checkout <span class="mono">x&#772;<sub>1</sub> = $54</span> vs. Old <span class="mono">x&#772;<sub>2</sub> = $48</span> &rarr; diff <span class="mono">+$6.00</span> with <span class="mono">ME = $2.40</span> gives <span class="mono">95% CI = [+$3.60, +$8.40]</span> (0 is outside &rarr; New Checkout truly lifts revenue!).',
    m3SimTitle: 'Interactive CI Simulator <span class="h-sub-pill">Live 3-Lever Lab</span>',
    m3SimCtrlH: 'Test All 4 CI Controls (Center <span class="mono">x&#772;</span> + 3 <span class="mono">ME</span> Levers)',
    m3ModeZ: 'Known Variance (Z)',
    m3ModeT: 'Unknown Variance (t-Student)',
    m3LblConf: 'Confidence Level (1 &minus; &alpha;):',
    m3LblStd: 'Std Dev (&sigma; / s):',
    m3LblN: 'Sample Size (n):',
    m3LblMean: 'Sample Mean (x&#772; / PE):',
    m3SimExcelLbl: 'Live Excel Formula for Margin of Error:',
    m3SimVisH: 'Live Confidence Interval Bar <span class="h-sub-pill">Lower &mdash; PE &mdash; Upper</span>',
    m3KpiRange: 'Confidence Interval [Lower Bound , Upper Bound]',
    m3KpiMe: 'Margin of Error (ME) &amp; Width',
    m3KpiRf: 'Reliability Factor (RF) &amp; SE',
    m3KpiAlpha: 'Alpha (&alpha;) &amp; Each Tail (&alpha;/2)',
    m3CaseExamTitle: 'CartFlow Case Study &amp; Module 03 Exam <span class="h-sub-pill">E-Commerce &amp; SaaS</span>',
    m3CaseIntroH: 'Corporate Scenario: CartFlow <span class="h-sub-pill">E-Commerce &amp; SaaS</span>',
    m3CaseIntroP: 'Before locking next quarter’s roadmap, Product and Finance asked the analytics team to answer 3 high-stakes questions using 95% Confidence Intervals: estimating true average checkout value (t-Student), measuring task completion speed for the same users Before vs. After a UI redesign (Dependent Samples), and comparing checkout conversion revenue across Group A vs. Group B (Independent Samples — Welch’s t).',
    m3CtCol1: 'Module 03 Concept',
    m3CtCol2: 'CartFlow Analysis &amp; Calculation',
    m3CtCol3: 'Executive Business Decision',
    m3ExamTag: 'Module 03 Exam (8 Applied Questions)',

    /* SQL MODULE 01 KEYS (ENGLISH) */
    sql1HeroTitle: 'Module 01: SQL Foundations, Relational Databases &amp; Keys',
    sql1HeroSub: 'A complete foundation in Structured Query Language (SQL) and relational databases: table anatomy (Entities, Records, Fields, Instances), why SQL is Declarative and powered by the Query Optimizer, DDL / DML / DCL / TCL syntax & reserved keywords, Databases vs. Spreadsheets, ER Diagrams & Relational Schemas, and Primary / Foreign / Unique Keys with an interactive Schema &amp; Keys Simulator.',
    sql1CheatTitle: 'SQL Module 01 — Concepts &amp; Keys Map',
    sql1Cheat1: '4 SQL Sub-Languages',
    sql1Cheat2: 'Relational Table Anatomy',
    sql1Cheat3: 'Key Constraints (PK • FK • UK)',
    sql1Cheat4: 'Relationships &amp; Cardinality',
    sql1Ch1Title: 'What Is SQL, Relational Databases &amp; Table Anatomy <span class="h-sub-pill">SQL • RDBMS • Entities</span>',
    sql1IntroH: 'Structured Query Language (SQL) &amp; Transferability Across Engines',
    sql1IntroDesc: '<strong>SQL (Structured Query Language)</strong> is the standard language for querying and managing relational databases through an <strong>RDBMS (Relational Database Management System</strong>, such as MySQL, Oracle, PostgreSQL, or SQL Server). Mastering core relational concepts makes your SQL skills effortlessly transferable across every platform.',
    sql1AnatomyList: '<div><strong>• Entity / Table (Database Object):</strong> One independent subject stored as a table (e.g., <em>customers</em>); linked tables together form a <strong>Relational Database</strong>.</div><div><strong>• Row (Record / Entity Instance):</strong> One horizontal record representing a single occurrence of that entity (e.g., Customer #102 alone).</div><div><strong>• Column (Field / Attribute):</strong> One vertical slot storing one fixed-type attribute for every record (e.g., email or city).</div>',
    sql1IntroKid: '<strong>Simple Intuition:</strong> Think of a school filing cabinet: the entire cabinet is the <strong>Database</strong>, each drawer (Students, Grades) is a <strong>Table (Entity)</strong>, each student folder inside is a <strong>Row (Record / Entity Instance)</strong>, and every labeled box on the form (Name, Age, Class) is a <strong>Column (Field)</strong>!',
    sql1IntroWork: '<strong>Corporate Application:</strong> You might start on MySQL at a startup and move to Oracle at a bank—minor dialect syntax varies, but relational modeling and core SQL transfer 90%+ directly.',
    sql1Ch2Title: 'Programming Paradigms: Why SQL Is Declarative <span class="h-sub-pill">Declarative • Query Optimizer</span>',
    sql1Par1H: 'Procedural',
    sql1Par1D: 'You tell the computer <strong>HOW</strong> to run step-by-step (like a detailed cooking recipe), such as in C.',
    sql1Par2H: 'Object-Oriented (OOP)',
    sql1Par2D: 'Builds software from reusable blueprints (Objects like "Customer" or "Car") bundling data &amp; actions, like Java.',
    sql1Par3H: 'Functional',
    sql1Par3D: 'Transforms data through chained math-style functions that always return the same output for the same input.',
    sql1Par4H: 'Declarative (SQL)',
    sql1Par4D: 'You declare <strong>WHAT result you want</strong> without coding the search loop—the <strong>Query Optimizer</strong> picks the fastest execution plan automatically!',
    sql1OptH: 'How the Query Optimizer Works Under the Hood',
    sql1OptDesc: 'When you write a SELECT query for Cairo sales in 2026, you never code a loop over 10 million rows. The RDBMS passes your query to the <strong>Query Optimizer</strong>, which checks <strong>Indexes (like a book’s back index for instant lookup)</strong> and picks the fastest Execution Plan automatically.',
    sql1OptKid: '<strong>Simple Intuition:</strong> At a restaurant you tell the waiter "I want a hot Margherita pizza" (<strong>Declarative</strong>—the outcome), rather than walking into the kitchen to dictate how to knead dough and set the oven (<strong>Procedural</strong>). The master chef is the <strong>Optimizer</strong>.',
    sql1OptWork: '<strong>Corporate Application:</strong> Analysts focus on business logic and data accuracy instead of low-level storage algorithms while the Optimizer accelerates execution automatically.',
    sql1FirstCodeNote: 'Quick reading note: <span class="mono">--</span> human comment ignored by SQL • <span class="mono">\'Cairo\'</span> single quotes for text • <span class="mono">;</span> ends statement.',
    sql1Ch3Title: 'SQL Syntax, Reserved Keywords &amp; DDL Statements <span class="h-sub-pill">CREATE • ALTER • DROP • RENAME • TRUNCATE</span>',
    sql1SynH: 'What Is SQL Syntax and What Are Reserved Keywords?',
    sql1SynDesc: '<strong>SQL Syntax</strong> is the set of grammar rules governing valid queries (statement order, quotes, and terminating semicolons). <strong>SQL Keywords / Reserved Words</strong> (like <code>CREATE</code>, <code>ADD</code>, <code>ALTER</code>, <code>SELECT</code>, <code>DROP</code>) carry fixed meanings in the engine and <strong>cannot be used as variable, table, or column names</strong>.',
    sql1SynKid: '<strong>Simple Intuition:</strong> Reserved keywords are like traffic signs (STOP, YIELD)—because they have a universal meaning, naming a column <code>CREATE</code> or a table <code>SELECT</code> confuses the database engine!',
    sql1DdlIntro: '<strong>DDL (Data Definition Language)</strong> creates, alters, renames, empties, or drops the <strong>structure</strong> of database objects (tables, columns, schemas)—not individual record edits.',
    sql1CodeKey: '<strong>Quick Key for Reading SQL First Time:</strong> <span class="mono font-bold">INT</span> = whole number • <span class="mono font-bold">VARCHAR(100)</span> = text up to 100 chars • <span class="mono font-bold">\'Cairo\'</span> = single quotes for text only (not numbers) • <span class="mono font-bold">--</span> = human comment ignored by engine • <span class="mono font-bold">NULL</span> = missing/unknown value (not 0 and not empty string). <em>(<span class="mono">PRIMARY KEY / NOT NULL / UNIQUE</span> are covered in Section 07.)</em>',
    sql1DdlCreate: 'Creates a new database or table with defined columns, types, and constraints.',
    sql1DdlAlter: 'Modifies an existing table structure: ADD columns, DROP columns, or change types.',
    sql1DdlDrop: 'Permanently deletes the entire table object (both structure and all data).',
    sql1DdlRename: 'Renames an existing table cleanly without losing any stored rows.',
    sql1DdlTruncate: 'Wipes all rows in one fast operation while <strong>keeping the empty table structure intact</strong> (and resetting auto-increment row numbering like 1, 2, 3).',
    sql1Ch4Title: 'Data Manipulation, Permissions &amp; Transactions <span class="h-sub-pill">DML • DCL • TCL</span>',
    sql1DmlH: '1. Data Manipulation Language — DML',
    sql1DmlDesc: 'Works directly on <strong>rows and values inside tables</strong>: reading, inserting, updating, or deleting records. <strong>Golden Warning:</strong> forgetting <span class="mono font-bold">WHERE</span> on <span class="mono">UPDATE</span> or <span class="mono">DELETE</span> modifies or wipes <strong>every row in the table!</strong>',
    sql1DelCol1: 'Command',
    sql1DelCol2: 'Category',
    sql1DelCol3: 'What It Does',
    sql1DelCol4: 'WHERE Filter &amp; ROLLBACK',
    sql1DelRow1: 'Removes specific rows one-by-one while keeping the table intact.',
    sql1DelRow1b: 'Supports WHERE and can be undone with ROLLBACK before COMMIT (see TCL section below).',
    sql1DelRow2: 'Removes all rows at once very fast while preserving table structure.',
    sql1DelRow2b: 'No WHERE clause; generally not rollback-safe across most engines.',
    sql1DelRow3: 'Deletes the entire table object (structure, rows, and indexes).',
    sql1DelRow3b: 'No WHERE clause; permanently removes the table object.',
    sql1DclH: '2. Data Control Language — DCL',
    sql1DclDesc: 'Controls <strong>user rights and permissions</strong>, typically managed by <strong>DBAs</strong>. Below: <span class="mono">sales.orders</span> means <span class="mono">database.table</span>, and <span class="mono">\'analyst_sara\'@\'localhost\'</span> identifies the user and allowed host.',
    sql1TclH: '3. Transaction Control Language — TCL',
    sql1TclDesc: 'Groups edits into one all-or-nothing <strong>Transaction</strong> (like a bank transfer: debit Account A + credit Account B): <strong>COMMIT</strong> saves permanently, while <strong>ROLLBACK</strong> undoes all steps if anything fails <em>before</em> COMMIT (once committed, it cannot be rolled back!).',
    sql1Ch5Title: 'Relational vs. Non-Relational &amp; Databases vs. Spreadsheets <span class="h-sub-pill">RDBMS vs NoSQL &amp; Excel</span>',
    sql1RelH: 'Relational (RDBMS) vs. Non-Relational (NoSQL) Databases',
    sql1RelDesc: 'The relational model is built on <strong>set theory and relational algebra</strong>—think of linked circles sharing clean keys without redundant copies. Companies rely on <strong>RDBMS</strong> for structure and consistency, while <strong>NoSQL</strong> fits flexible <strong>JSON</strong> documents and <strong>Graph Databases</strong> (networks like social friends).',
    sql1RelWork: '<strong>Why Relational Powers Companies:</strong> Separating Customers and Orders means a customer’s address is stored once instead of duplicated across 500 invoices—updating it in one row keeps every report consistent.',
    sql1VsH: 'Databases vs. Spreadsheets (e.g., Excel)',
    sql1VsC1: 'Dimension',
    sql1VsC2: 'Spreadsheets (e.g., Excel)',
    sql1VsC3: 'Relational Databases (RDBMS)',
    sql1VsR1a: 'Formatting &amp; Calculations',
    sql1VsR1b: 'Built for visual formatting, styling, and cell-by-cell ad-hoc formulas.',
    sql1VsR1c: 'Built for structured storage and set-based analytical queries (processing thousands of rows as one set at once) without cell styling.',
    sql1VsR2a: 'Mixed Data Types in One Field',
    sql1VsR2b: 'Allows mixing text, numbers, and dates in the same column, causing silent bugs.',
    sql1VsR2c: 'Enforces a strict data type per column and rejects invalid values immediately.',
    sql1VsR3a: 'Performance, Lags &amp; Limits',
    sql1VsR3b: 'Lags or crashes on large files and hits hard row limits (~1.04M rows in Excel).',
    sql1VsR3c: 'Handles tens of millions of rows and hundreds of concurrent users smoothly.',
    sql1VsR4a: 'Data Consistency &amp; Integrity',
    sql1VsR4b: 'One accidental edit or copy creates broken formulas and conflicting spreadsheet versions.',
    sql1VsR4c: 'Enforces <strong>Data Consistency</strong> &amp; <strong>Data Integrity</strong> via PK/FK/UK constraints, transactions, and roles.',
    sql1Ch6Title: 'Database Terminology &amp; Management Lifecycle <span class="h-sub-pill">ER Diagram • Relational Schema</span>',
    sql1Life1H: 'Database Design',
    sql1Life1D: 'A Database Designer plots the entire system on a visual canvas as an <strong>ER Diagram</strong>, then translates it into a <strong>Relational Schema</strong>.',
    sql1Life2H: 'Database Creation',
    sql1Life2D: 'Implements the Relational Schema as physical tables and constraints using <strong>DDL</strong> (<code>CREATE</code>, <code>ALTER</code>).',
    sql1Life3H: 'Database Manipulation',
    sql1Life3D: 'Queries, updates, secures, and commits daily business data using <strong>DML / DCL / TCL</strong>.',
    sql1ErH: 'Entity-Relationship Diagram (ER Diagram)',
    sql1ErD: 'A visual conceptual blueprint mapping Entities, their attributes, and relationships before writing any SQL.',
    sql1SchemaH: 'Relational Schema',
    sql1SchemaD: 'The exact logical blueprint of tables, columns, <strong>underlined Primary Keys</strong>, and Foreign Key connectors linking related tables.',
    sql1ErVsSchemaH: 'Visual Comparison: ER Diagram vs. Relational Schema for the Same Two Tables',
    sql1Ch7Title: 'Primary, Foreign &amp; Unique Keys + Relationships &amp; Cardinality <span class="h-sub-pill">Keys &amp; Cardinality Constraints</span>',
    sql1PkH: 'Primary Key (PK)',
    sql1PkD: 'A column—or pair of columns (<strong>Composite PK</strong>)—uniquely identifying each row: <strong>no duplicates, no NULLs</strong>, always <strong>underlined</strong>. A Composite PK is needed when <code>order_id</code> repeats across products and <code>product_id</code> repeats across orders, yet their pair <span class="mono">(order_id, product_id)</span> is unique!',
    sql1FkH: 'Foreign Key (FK)',
    sql1FkD: 'A column pointing to a <strong>Primary Key</strong> in another table to link them (not identify the table itself). Enforces Referential Integrity by blocking "orphan records"—like rejecting an order for non-existent customer <span class="mono">#999</span>!',
    sql1UkH: 'Unique Key (UK)',
    sql1UkD: 'Prevents duplicate values in an important column (e.g., email or national ID). Unlike PK, a Unique Key <strong>can contain NULL values</strong> and a table can have <strong>more than one Unique Key</strong>.',
    sql1CardH: 'Relationships &amp; Cardinality Constraints',
    sql1CardDesc: '<strong>Cardinality Constraints</strong> define both the <strong>minimum</strong> (optional <span class="mono">0</span> vs. mandatory <span class="mono">1</span>, e.g., a new customer may have 0 orders) and <strong>maximum</strong> (<span class="mono">1</span> vs. many <span class="mono">N</span>) number of linked rows via Foreign Keys:',
    sql1Rel1nH: 'One-to-Many (1:N) / Many-to-One (N:1)',
    sql1Rel1nD: 'Most common: 1 Customer can place Many Orders, while each Order belongs to 1 Customer. The Foreign Key always lives on the Many (N) side.',
    sql1Rel11H: 'One-to-One (1:1)',
    sql1Rel11D: 'Each row in Table A matches at most one row in Table B (e.g., 1 Employee &harr; 1 Payroll Profile).',
    sql1RelMnH: 'Many-to-Many (M:N)',
    sql1RelMnD: 'One Order has many Products and one Product appears in many Orders—resolved via a <strong>Bridge Table</strong> (like <span class="mono">order_items</span>) holding each <span class="mono">(order_id, product_id)</span> pair as a Composite PK and two Foreign Keys.',
    sql1SimTitle: 'Interactive Keys Underline &amp; Relationship Simulator <span class="h-sub-pill">Schema &amp; Keys Simulator</span>',
    sql1Pre1n: '1:N (Customers &rarr; Orders)',
    sql1PreMn: 'M:N + Composite PK',
    sql1Pre11: '1:1 + Multiple Unique Keys',
    sql1PreSand: 'Interactive Sandbox',
    sql1BtnConnect: 'Connect FK &rarr; PK',
    sql1BtnCard: 'Cardinality: 1:N',
    sql1BtnReset: 'Reset',
    sql1SimHint: 'Click any column to cycle its key role and observe the <strong>solid underline (PK)</strong>, <strong>dashed underline (FK)</strong>, and <strong>UK badge</strong>. Toggle "Connect FK &rarr; PK" to draw links and auto-update SQL DDL—then <strong>try the 4 integrity test buttons below</strong> to see what the database accepts or rejects!',
    sql1TestH: 'Test Live Data Integrity Constraints:',
    sql1TestDupPk: 'Insert Duplicate PK',
    sql1TestNullPk: 'Insert NULL in PK',
    sql1TestNullUk: 'Insert NULL in Unique',
    sql1TestOrphanFk: 'Insert Orphan FK',
    sql1DdlOutH: 'Live Auto-Generated SQL DDL from Your Schema:',
    sql1ExamSectionTitle: 'SQL Module 01 Exam (8 Applied Questions)',
    sql1ExamTag: 'SQL Module 01 Exam (8 Applied Questions)',
    cmdSearchBtn: 'Search',
    cmdFootNav: '↑↓ Navigate • Enter Open • Esc Close',
    footerBio: 'A personal bilingual self-study notebook covering Excel, Statistics, SQL, and Data Cleaning with interactive simulators and applied quizzes.',
    footerQuickJump: 'Quick jump to any lesson',
    footerTracksH: 'Learning Tracks',
    footerModsH: 'Interactive Modules',
    footerModEx1: 'Excel Interface & Shortcuts',
    footerModM1: 'Descriptive Statistics',
    footerModM2: 'Distributions & Z-Score',
    footerModM3: 'Confidence Intervals & Means',
    footerModSql1: 'SQL Foundations & Keys',
    footerToolsH: 'Tools & Preferences',
    footerToolSearch: 'Quick Search (Ctrl+K)',
    footerToolTutor: 'AI Study Tutor',
    footerToolLang: 'Switch Language (AR / EN)',
    footerToolTheme: 'Toggle Theme (Dark / Paper)',
    footerDisclaimer: 'Personal self-study notes — always verify critical figures against official documentation.'
  }
};

/* =========================================
   MODULE 01 LOGIC (TREE, DISPERSION, CASE, EXAM)
========================================= */
const treeNodes = {
  root: {
    ar: { title: 'أنواع البيانات ومستويات القياس', desc: 'تنقسم إلى فئوية (Nominal, Ordinal) ورقمية (Discrete, Continuous بمستويي Interval و Ratio).', idea: 'تطبيق عملي: تحديد نوع كل عمود في قاعدة البيانات قبل اختيار المعادلة والرسم البياني.' },
    en: { title: 'Types of Data & Measurement Levels', desc: 'Divided into Categorical (Nominal, Ordinal) and Numerical (Discrete, Continuous across Interval & Ratio scales).', idea: 'Practical Application: Classifying every database column before selecting charts or formulas.' },
    excel: '=COUNTA(A2:A100)'
  },
  qual: {
    ar: { title: 'البيانات الفئوية / الوصفية (Categorical)', desc: 'تُعبّر عن صفات أو تصنيفات غير رقمية (Nominal و Ordinal).', idea: 'تطبيق عملي: تصنيف تذاكر الدعم الفني حسب القسم وحساب نسبة كل قسم.' },
    en: { title: 'Categorical / Qualitative Data', desc: 'Non-numeric categories and labels (Nominal & Ordinal).', idea: 'Practical Application: Classifying support tickets by department to allocate staffing.' },
    excel: '=COUNTIF(A2:A100, "Billing")'
  },
  quant: {
    ar: { title: 'البيانات الرقمية / الكمية (Numerical)', desc: 'أرقام حقيقية قابلة للجمع وحساب المتوسط والتشتت (Discrete & Continuous).', idea: 'تطبيق عملي: تحليل قيمة الفاتورة الشهرية ومدة المكالمة بالثواني.' },
    en: { title: 'Numerical / Quantitative Data', desc: 'True numbers supporting arithmetic operations (Discrete & Continuous).', idea: 'Practical Application: Analyzing monthly invoice amounts and call durations.' },
    excel: '=AVERAGE(B2:B100) | =STDEV.S(B2:B100)'
  },
  nominal: {
    ar: { title: 'المستوى الاسمي (Nominal Level) — تصنيف بدون ترتيب', desc: 'أسماء وفئات مستقلة لا يوجد بينها ترتيب رياضي.', idea: 'تطبيق عملي: نوع باقة العميل، المحافظة، أو طريقة الدفع.' },
    en: { title: 'Nominal Level — Categories Without Order', desc: 'Labels and groups with no mathematical ranking.', idea: 'Practical Application: Customer city, payment method, or plan name.' },
    excel: '=COUNTIF(A2:A50, "Alexandria")'
  },
  ordinal: {
    ar: { title: 'المستوى الترتيبي (Ordinal Level) — تصنيف له ترتيب منطقي', desc: 'فئات يمكن ترتيبها تصاعدياً أو تنازلياً بمسافات غير متساوية.', idea: 'تطبيق عملي: استبيان رضا العملاء (غير راضٍ، محايد، راضٍ، راضٍ جداً).' },
    en: { title: 'Ordinal Level — Ranked Categories', desc: 'Categories with meaningful rank order but unequal intervals.', idea: 'Practical Application: Customer satisfaction ratings (Poor, Fair, Good, Excellent).' },
    excel: '=MEDIAN(Rank_Scores)'
  },
  discrete: {
    ar: { title: 'البيانات الرقمية المنفصلة (Discrete)', desc: 'أعداد صحيحة ناتجة عن العدّ بالواحدة ولا تقبل الكسور.', idea: 'تطبيق عملي: عدد الشكاوى المقدمة من العميل أو عدد الأجهزة المبيعة.' },
    en: { title: 'Discrete Numerical Data', desc: 'Whole integers resulting from counting items.', idea: 'Practical Application: Number of customer complaints or units sold per order.' },
    excel: '=SUM(C2:C50) | =COUNT(C2:C50)'
  },
  continuous: {
    ar: { title: 'البيانات الرقمية المتصلة (Continuous)', desc: 'قياسات تقبل الكسور العشرية إلى ما لا نهاية.', idea: 'تطبيق عملي: زمن انتظار العميل بالدقائق والثواني (4.35 دقيقة).' },
    en: { title: 'Continuous Numerical Data', desc: 'Measurements taking any decimal value on a continuous scale.', idea: 'Practical Application: Call wait duration (4.35 mins) or package weight.' },
    excel: '=AVERAGE(D2:D50) | =STDEV.S(D2:D50)'
  },
  interval: {
    ar: { title: 'المستوى الفتري (Interval Scale) — صفر اعتباري', desc: 'ينطبق على البيانات الرقمية (سواء منفصلة أو متصلة): الفروق متساوية لكن الصفر لا يعني انعدام الصفة (مثل 0°C لا يعني انعدام الحرارة).', idea: 'تطبيق عملي: درجات الحرارة المئوية في مخازن الأدوية أو مؤشر NPS (مؤشر صافي رضا العملاء من −100 إلى +100).' },
    en: { title: 'Interval Scale — Arbitrary Zero', desc: 'Applies to numerical data (Discrete or Continuous): equal intervals, but zero does not mean total absence (e.g., 0°C still has heat).', idea: 'Practical Application: Cold-chain warehouse temperature in Celsius or NPS (Net Promoter Score, −100 to +100).' },
    excel: '=AVERAGE(E2:E50) | =STDEV.S(E2:E50)'
  },
  ratio: {
    ar: { title: 'المستوى النسبي (Ratio Scale) — صفر مطلق حقيقي', desc: 'ينطبق على البيانات الرقمية (المنفصلة كعدد الشكاوى أو المتصلة كالإيرادات): الصفر يعني انعدام الكمية تماماً، فتسمح بكل النسب والعمليات.', idea: 'تطبيق عملي: الإيرادات بالجنيه، عدد الطلبات، وتكلفة الاستحواذ على العميل.' },
    en: { title: 'Ratio Scale — True Absolute Zero', desc: 'Applies to numerical data (Discrete like complaint count or Continuous like revenue): zero means total absence, enabling ratios and CV.', idea: 'Practical Application: Revenue in EGP, order counts, and Customer Acquisition Cost.' },
    excel: '=STDEV.S(F2:F50)/AVERAGE(F2:F50)'
  }
};

function selectTreeNode(key) {
  currentTreeKey = key;
  const info = treeNodes[key];
  document.getElementById('treeTitle').textContent = info[currentLang].title;
  document.getElementById('treeDesc').textContent = info[currentLang].desc;
  document.getElementById('treePractical').innerHTML = `<strong>${info[currentLang].idea.split(':')[0]}:</strong>${info[currentLang].idea.split(':').slice(1).join(':')}`;
  document.getElementById('treeExcel').textContent = info.excel;

  document.querySelectorAll('.t-leaf').forEach(el => {
    el.classList.remove('active');
    el.setAttribute('aria-pressed', 'false');
  });
  const leaf = document.getElementById('leaf-' + key);
  if (leaf) {
    leaf.classList.add('active');
    leaf.setAttribute('aria-pressed', 'true');
  }
}

const dispDatasets = { tight: [8, 9, 10, 11, 12], spread: [2, 5, 10, 15, 18] };

function renderDispersionLab(mode) {
  currentDispMode = mode;
  const btnTight = document.getElementById('btnTightData');
  const btnSpread = document.getElementById('btnSpreadData');
  btnTight.classList.toggle('active', mode === 'tight');
  btnTight.setAttribute('aria-pressed', mode === 'tight' ? 'true' : 'false');
  btnSpread.classList.toggle('active', mode === 'spread');
  btnSpread.setAttribute('aria-pressed', mode === 'spread' ? 'true' : 'false');

  const arr = dispDatasets[mode];
  const n = arr.length;
  const mean = arr.reduce((a, b) => a + b, 0) / n;
  const headers = (currentLang === 'ar')
    ? ['القيمة (xᵢ)', 'المتوسط (x̄)', 'الفرق (xᵢ - x̄)', 'مربع الفرق (xᵢ - x̄)²']
    : ['Value (xᵢ)', 'Mean (x̄)', 'Diff (xᵢ - x̄)', 'Squared (xᵢ - x̄)²'];

  let rowsHtml = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>`;
  let sumSq = 0;
  arr.forEach(x => {
    const diff = x - mean;
    const sq = diff * diff;
    sumSq += sq;
    const signed = diff > 0 ? '+' + diff : (diff < 0 ? '-' + Math.abs(diff) : '0');
    rowsHtml += `<tr><td class="num-cell">${x}</td><td class="num-cell">${mean}</td><td class="num-cell">${signed}</td><td class="num-cell" style="color:#6D28D9;">${sq}</td></tr>`;
  });
  const totalLbl = (currentLang === 'ar') ? 'المجموع ∑(xᵢ - x̄)²' : 'Sum ∑(xᵢ - x̄)²';
  rowsHtml += `<tr class="total-row"><td colspan="3" style="text-align:center;">${totalLbl}</td><td class="num-cell" style="color:#6D28D9;">${sumSq}</td></tr></tbody>`;
  document.getElementById('dispTable').innerHTML = rowsHtml;

  const s2 = sumSq / (n - 1);
  const s = Math.sqrt(s2);
  const cv = (s / mean) * 100;
  document.getElementById('varSampleOut').textContent = s2.toFixed(2);
  document.getElementById('stdSampleOut').textContent = s.toFixed(2);
  document.getElementById('cvOut').textContent = cv.toFixed(1) + '%';
}

const m1CaseData = [
  {
    ar: { tool: 'Population vs Sample', action: 'سحب عينة طبقية (Stratified — تمثل كل محافظة بنسبة عملائها) من 2,000 مكالمة من أصل 500,000.', decision: 'توفير 95% من وقت التدقيق مع تمثيل دقيق لكل المحافظات.' },
    en: { tool: 'Population vs Sample', action: 'Drew a stratified sample (representing each region proportionally) of 2,000 calls out of 500,000.', decision: 'Saved 95% of QA audit time while representing all regions.' }
  },
  {
    ar: { tool: 'Pareto Diagram (80/20)', action: 'اكتشاف أن 82% من الشكاوى سببها تأخر تفعيل الراوتر وأخطاء الفاتورة.', decision: 'تركيز ميزانية التطوير لحل السببين الرئيسيين أولاً.' },
    en: { tool: 'Pareto Diagram (80/20)', action: 'Found 82% of complaints stem from router activation delay & billing errors.', decision: 'Focused engineering budget on fixing the top two root causes.' }
  },
  {
    ar: { tool: 'Std Dev & CV', action: 'مقارنة فرع A (CV = 14%) بفرع B (CV = 46%) في زمن حل الشكوى.', decision: 'إعادة تدريب موظفي فرع B لتوحيد جودة الخدمة.' },
    en: { tool: 'Std Dev & CV', action: 'Compared Branch A (CV = 14%) vs Branch B (CV = 46%) resolution times.', decision: 'Retrained Branch B agents to reduce service volatility.' }
  },
  {
    ar: { tool: 'Correlation (r = −0.84)', action: 'إثبات العلاقة العكسية القوية بين وقت الانتظار ورضا العميل.', decision: 'تفعيل معاودة الاتصال التلقائي بعد دقيقتين، مما خفّض الإلغاء 18%.' },
    en: { tool: 'Correlation (r = −0.84)', action: 'Proved strong inverse link between hold time and CSAT.', decision: 'Deployed automated callback after 2 mins, cutting churn by 18%.' }
  }
];

/* =========================================
   MODULE 02 LOGIC (DISTRIBUTIONS, Z, SE, CASE)
========================================= */
const distDetails = {
  normal: {
    ar: {
      title: '1. التوزيع الطبيعي (Normal / Gaussian Distribution • Bell Curve)',
      kid: '<strong>شرح مبسط:</strong> شكل الجرس! معظم القيم في النص وترميزه <span class="mono">N(&mu;, &sigma;&sup2;)</span> (المتوسط <span class="mono">&mu;</span> والتباين <span class="mono">&sigma;&sup2;</span>). تذكّر <strong>القاعدة الذهبية</strong>: تقع <span class="mono">68%</span> من البيانات ضمن <span class="mono">&plusmn;1&sigma;</span>، و<span class="mono">95%</span> ضمن <span class="mono">&plusmn;2&sigma;</span>، و<span class="mono">99.7%</span> ضمن <span class="mono">&plusmn;3&sigma;</span>!',
      work: '<strong>تطبيق في الشركات:</strong> أزمنة التوصيل وأوزان المنتجات تتبع <span class="mono">N(&mu;, &sigma;&sup2;)</span>. <strong>ملاحظة Excel:</strong> نكتب <span class="mono">TRUE</span> في <span class="mono">=NORM.DIST(..., TRUE)</span> لإرجاع الاحتمال التراكمي أن تكون القيمة <span class="mono">&le; x</span>.',
      excel: '=NORM.DIST(x, mean, standard_dev, TRUE)'
    },
    en: {
      title: '1. Normal / Gaussian Distribution (Bell Curve)',
      kid: '<strong>Simple Intuition:</strong> Shaped like a bell! Written <span class="mono">N(&mu;, &sigma;&sup2;)</span> (Mean <span class="mono">&mu;</span> and Variance <span class="mono">&sigma;&sup2;</span>). Remember the <strong>68–95–99.7 Rule</strong>: <span class="mono">68%</span> fall within <span class="mono">&plusmn;1&sigma;</span>, <span class="mono">95%</span> within <span class="mono">&plusmn;2&sigma;</span>, and <span class="mono">99.7%</span> within <span class="mono">&plusmn;3&sigma;</span>!',
      work: '<strong>Business Application:</strong> Delivery times and product weights follow <span class="mono">N(&mu;, &sigma;&sup2;)</span>. <strong>Excel Tip:</strong> passing <span class="mono">TRUE</span> to <span class="mono">=NORM.DIST(..., TRUE)</span> returns cumulative probability <span class="mono">P(X &le; x)</span>.',
      excel: '=NORM.DIST(x, mean, standard_dev, TRUE)'
    }
  },
  binomial: {
    ar: {
      title: '2. توزيع ذي الحدين (Binomial Distribution — خانتين: نجاح أو فشل)',
      kid: '<strong>شرح مبسط:</strong> أي تجربة ليها نتيجتين بس (شراء / عدم شراء): لو دخل <span class="mono">n=3</span> زوار باحتمال شراء <span class="mono">p=0.6</span> (وفشل <span class="mono">1&minus;p=0.4</span>)، فاحتمال شراء زائرين (<span class="mono">k=2</span>) له <span class="mono">C(3,2)=3</span> طرق اختيار (<span class="mono">YYN, YNY, NYY</span>) &larr; <span class="mono">3 &times; 0.6&sup2; &times; 0.4&sup1; = 43.2%</span>!',
      work: '<strong>تطبيق في الشركات:</strong> حساب احتمال شراء 15 عميلاً من أصل 100 زائر. <strong>ملاحظة Excel:</strong> نكتب <span class="mono">FALSE</span> لاحتمال عدد محدد بالضبط (<span class="mono">X = k</span>)، و<span class="mono">TRUE</span> للاحتمال التراكمي (<span class="mono">X &le; k</span>).',
      excel: '=BINOM.DIST(number_s, trials, probability_s, FALSE)'
    },
    en: {
      title: '2. Binomial Distribution (Two Outcomes: Success / Failure)',
      kid: '<strong>Simple Intuition:</strong> Any Yes/No experiment (Buy vs. No Buy): if <span class="mono">n=3</span> visitors arrive with buy chance <span class="mono">p=0.6</span> (fail <span class="mono">1&minus;p=0.4</span>), getting exactly <span class="mono">k=2</span> buyers has <span class="mono">C(3,2)=3</span> combinations (<span class="mono">YYN, YNY, NYY</span>) &rarr; <span class="mono">3 &times; 0.6&sup2; &times; 0.4&sup1; = 43.2%</span>!',
      work: '<strong>Business Application:</strong> Modeling how many of 100 visitors convert into buyers. <strong>Excel Tip:</strong> pass <span class="mono">FALSE</span> for exact probability (<span class="mono">X = k</span>), or <span class="mono">TRUE</span> for cumulative (<span class="mono">X &le; k</span>).',
      excel: '=BINOM.DIST(number_s, trials, probability_s, FALSE)'
    }
  },
  uniform: {
    ar: {
      title: '3. التوزيع المنتظم المتقطع (Discrete Uniform Distribution — فرص متساوية)',
      kid: '<strong>شرح مبسط:</strong> حجر النرد (الزهر) من 1 لـ 6! كل رقم ليه نفس الفرصة بالظبط (<span class="mono">1/6</span>)، مفيش رقم مفضل عن التاني فالأعمدة كلها قد بعض.',
      work: '<strong>تطبيق في الشركات:</strong> أنظمة التوزيع العشوائي العادل (Round-Robin) لتوزيع المكالمات أو العملاء الجدد بالتساوي على موظفي المبيعات.',
      excel: '=RANDBETWEEN(1, 6)'
    },
    en: {
      title: '3. Discrete Uniform Distribution (Equal Probability)',
      kid: '<strong>Simple Intuition:</strong> Rolling a fair 6-sided die! Every number from 1 to 6 has the exact same chance (<span class="mono">1/6</span>), forming flat equal bars.',
      work: '<strong>Business Application:</strong> Fair random assignment (A/B test traffic splitting or distributing incoming sales leads equally across agents).',
      excel: '=RANDBETWEEN(1, 6)'
    }
  }
};

function selectDist(key) {
  currentDistKey = key;
  const d = distDetails[key][currentLang];
  document.getElementById('distTitle').textContent = d.title;
  document.getElementById('distKid').innerHTML = d.kid;
  document.getElementById('distWork').innerHTML = d.work;
  document.getElementById('distExcel').textContent = d.excel;

  ['normal', 'binomial', 'uniform'].forEach(k => {
    const card = document.getElementById('dist-card-' + k);
    card.classList.toggle('active', k === key);
    card.setAttribute('aria-pressed', k === key ? 'true' : 'false');
  });
}

function updateZScore() {
  const x = parseFloat(document.getElementById('zXSlider').value);
  const mu = parseFloat(document.getElementById('zMuSlider').value);
  const sig = parseFloat(document.getElementById('zSigSlider').value);
  document.getElementById('zXOut').textContent = x;
  document.getElementById('zMuOut').textContent = mu;
  document.getElementById('zSigOut').textContent = sig;

  const z = (x - mu) / sig;
  const sign = z > 0 ? '+' : (z < 0 ? '−' : '');
  const valEl = document.getElementById('zResultVal');
  valEl.textContent = `Z = ${sign}${Math.abs(z).toFixed(2)}`;
  valEl.style.color = Math.abs(z) > 2 ? '#B91C1C' : '#0F766E';

  if (currentLang === 'ar') {
    document.getElementById('zInterpret').textContent =
      Math.abs(z) > 2 ? 'قيمة شاذة/استثنائية (تبعد أكثر من انحرافين معياريين عن المتوسط).' :
      z === 0 ? 'تقع على المتوسط تماماً.' :
      z > 0 ? `أعلى من المتوسط بمقدار ${z.toFixed(2)} انحراف معياري.` :
      `أقل من المتوسط بمقدار ${Math.abs(z).toFixed(2)} انحراف معياري.`;
  } else {
    document.getElementById('zInterpret').textContent =
      Math.abs(z) > 2 ? 'Unusual / Outlier (more than 2 standard deviations from the mean).' :
      z === 0 ? 'Exactly at the group mean.' :
      z > 0 ? `${z.toFixed(2)} standard deviations above the mean.` :
      `${Math.abs(z).toFixed(2)} standard deviations below the mean.`;
  }
}

function updateSE() {
  const n = parseFloat(document.getElementById('seSlider').value);
  document.getElementById('seNVal').textContent = `n = ${n}`;
  document.getElementById('seResult').textContent = (20 / Math.sqrt(n)).toFixed(2);
}

const m2CaseData = [
  {
    ar: { tool: 'Normal Distribution N(μ, σ²)', app: 'زمن التوصيل يتبع توزيعاً طبيعياً بمتوسط μ = 45 دقيقة وانحراف σ = 5 دقائق.', dec: 'تحديد وعد التوصيل بـ 50 دقيقة (μ + 1σ) لتغطية 84% من الطلبات في الموعد.' },
    en: { tool: 'Normal Distribution N(μ, σ²)', app: 'Delivery times follow Normal N(45, 5²).', dec: 'Set delivery SLA at 50 mins (μ + 1σ) to cover 84% of orders.' }
  },
  {
    ar: { tool: 'Standardization & Z-Score', app: 'حساب Z = (58 − 45) / 5 = +2.60 لطلب متأخر.', dec: 'إطلاق تنبيه تلقائي للعمليات عند تجاوز Z > +2.0.' },
    en: { tool: 'Standardization & Z-Score', app: 'Computed Z = (58 − 45) / 5 = +2.60 for a delayed order.', dec: 'Triggered automated ops alert whenever Z > +2.0.' }
  },
  {
    ar: { tool: 'CLT & Standard Error', app: 'سحب عينة n = 100 طلب فخفض الخطأ المعياري إلى SE = 5 / √100 = 0.50 دقيقة.', dec: 'الاعتماد على عينة أسبوعية من 100 طلب لمراقبة الجودة بدقة.' },
    en: { tool: 'CLT & Standard Error', app: 'Sampling n = 100 orders reduced SE to 5 / √100 = 0.50 mins.', dec: 'Adopted 100-order weekly QA sample instead of full manual review.' }
  },
  {
    ar: { tool: '95% Confidence Interval', app: 'حساب فترة الثقة: 45 ± 1.96(0.50) = [44.02 , 45.98] دقيقة.', dec: 'إبلاغ الإدارة بثقة 95% أن متوسط التوصيل الحقيقي بين 44 و 46 دقيقة.' },
    en: { tool: '95% Confidence Interval', app: 'Computed 95% CI: 45 ± 1.96(0.50) = [44.02 , 45.98] mins.', dec: 'Reported with 95% confidence that true mean delivery lies in [44.02, 45.98].' }
  }
];

function renderCaseTables() {
  const m1Labels = (currentLang === 'ar')
    ? ['الأداة الإحصائية', 'الإجراء التحليلي المنفذ', 'القرار الإداري الناتج']
    : ['Statistical Tool', 'Analytical Procedure Executed', 'Resulting Business Decision'];
  const t1 = document.getElementById('m1BusinessCaseRows');
  t1.innerHTML = '';
  m1CaseData.forEach(r => {
    const c = r[currentLang];
    t1.innerHTML += `<tr><td data-label="${m1Labels[0]}" style="font-weight:800; color:#0F172A;">${c.tool}</td><td data-label="${m1Labels[1]}" style="color:#334155;">${c.action}</td><td data-label="${m1Labels[2]}" style="color:#14532D; background:#F0FDF4; font-weight:700;">${c.decision}</td></tr>`;
  });

  const m2Labels = (currentLang === 'ar')
    ? ['المفهوم في Module 02', 'التطبيق في الشركة', 'القرار الإداري الناتج']
    : ['Module 02 Concept', 'Company Application', 'Resulting Business Decision'];
  const t2 = document.getElementById('m2BusinessCaseRows');
  t2.innerHTML = '';
  m2CaseData.forEach(r => {
    const c = r[currentLang];
    t2.innerHTML += `<tr><td data-label="${m2Labels[0]}" style="font-weight:800; color:#0F172A;">${c.tool}</td><td data-label="${m2Labels[1]}" style="color:#334155;">${c.app}</td><td data-label="${m2Labels[2]}" style="color:#14532D; background:#F0FDF4; font-weight:700;">${c.dec}</td></tr>`;
  });

  const m3Labels = (currentLang === 'ar')
    ? ['المفهوم في Module 03', 'الحسابات والتطبيق في CartFlow', 'القرار الإداري الناتج']
    : ['Module 03 Concept', 'CartFlow Analysis & Calculation', 'Executive Business Decision'];
  const t3 = document.getElementById('m3BusinessCaseRows');
  if (t3) {
    t3.innerHTML = '';
    m3CaseData.forEach(r => {
      const c = r[currentLang];
      t3.innerHTML += `<tr><td data-label="${m3Labels[0]}" style="font-weight:800; color:#0F172A;">${c.tool}</td><td data-label="${m3Labels[1]}" style="color:#334155;">${c.app}</td><td data-label="${m3Labels[2]}" style="color:#14532D; background:#F0FDF4; font-weight:700;">${c.dec}</td></tr>`;
    });
  }
}

/* =========================================
   MODULE 03 LOGIC (TWO-MEANS TREE, CI SIMULATOR, CASE STUDY)
========================================= */
const m3TwoMeansDetails = {
  paired: {
    badge: 'BRANCH A • PAIRED t (df = n − 1)',
    formulas: `
      <div class="eq-block"><span>d<sub>i</sub> = x<sub>after</sub> &minus; x<sub>before</sub></span></div>
      <div class="eq-block"><span>CI = d&#772; &plusmn; t<sub>n&minus;1, &alpha;/2</sub> &times;</span><span class="frac"><span class="num">s<sub>d</sub></span><span class="den"><span class="sqrt"><span>&radic;</span><span class="sqrt-body">n</span></span></span></span></div>
    `,
    excel: 'ME: =CONFIDENCE.T(0.05, STDEV.S(D2:D26), COUNT(D2:D26))',
    ar: {
      title: 'Branch A — عينات مترابطة (Dependent / Paired Samples)',
      kid: '<strong>شرح مبسط:</strong> نفس الأشخاص بنقيسهم مرتين: <strong>قبل وبعد</strong>! زي لما تقيس سرعة جري 10 أطفال قبل كوتشي جديد، ونفس الـ 10 أطفال بعد الكوتشي الجديد (أو مقارنة عادات <span class="mono">Husband &amp; Wife</span>). بدل ما نقارن المجموعتين ككل، بنطرح رقم كل شخص بعد minus قبل (<span class="mono">d = x<sub>after</sub> &minus; x<sub>before</sub></span>) ونشتغل على عمود الفروق <span class="mono">d</span> كعينة واحدة!',
      work: '<strong>تطبيق في الشركات:</strong> قياس وقت إتمام الدفع لنفس 25 مستخدماً <strong>Before vs. After</strong> تحديث واجهة التطبيق، أو تقييم مبيعات نفس 30 موظفاً قبل وبعد دورة تدريبية — هذا يلغي الفروق الفردية بين الأشخاص ويعطي <span class="mono">Confidence Interval</span> أدق بكثير.'
    },
    en: {
      title: 'Branch A — Dependent (Paired) Samples',
      kid: '<strong>Simple Intuition:</strong> Measuring the exact same people twice—<strong>Before vs. After</strong>! Like timing 10 kids before and after new running shoes (or matched pairs like Husband &amp; Wife habits). Subtract each pair first (<span class="mono">d = x<sub>after</sub> &minus; x<sub>before</sub></span>), turning two columns into one clean difference column!',
      work: '<strong>Corporate Application:</strong> Measuring checkout completion time for the exact same 25 SaaS users Before vs. After a UI redesign, or tracking sales reps before and after training—eliminating person-to-person noise for a much sharper CI.'
    },
    svg: `<svg viewBox="0 0 360 185" direction="ltr" class="w-full h-auto block" role="img" aria-label="Dependent paired samples diagram linking Before and After measurements for the same subjects to compute differences d">
      <rect x="14" y="14" width="95" height="24" rx="6" fill="#EFF6FF" stroke="#93C5FD"/>
      <text x="61" y="30" fill="#1E3A8A" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Before (x1)</text>
      <rect x="132" y="14" width="95" height="24" rx="6" fill="#CCFBF1" stroke="#0F766E"/>
      <text x="179" y="30" fill="#0F766E" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">After (x2)</text>
      <rect x="252" y="14" width="94" height="24" rx="6" fill="#FEF3C7" stroke="#D97706"/>
      <text x="299" y="30" fill="#92400E" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Diff (d = x2-x1)</text>
      <g font-family="IBM Plex Mono" font-size="9.5" font-weight="700">
        <rect x="14" y="50" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="61" y="64" fill="#334155" text-anchor="middle">User 1: 68s</text>
        <line x1="109" y1="61" x2="128" y2="61" stroke="#0F766E" stroke-width="1.8"/><polygon points="131,61 125,57 125,65" fill="#0F766E"/>
        <rect x="132" y="50" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="179" y="64" fill="#0F766E" text-anchor="middle">User 1: 52s</text>
        <line x1="227" y1="61" x2="248" y2="61" stroke="#D97706" stroke-width="1.8"/><polygon points="251,61 245,57 245,65" fill="#D97706"/>
        <rect x="252" y="50" width="94" height="22" rx="5" fill="#FFFBEB" stroke="#FDE68A"/><text x="299" y="64" fill="#B45309" text-anchor="middle">d1 = -16s</text>

        <rect x="14" y="82" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="61" y="96" fill="#334155" text-anchor="middle">User 2: 74s</text>
        <line x1="109" y1="93" x2="128" y2="93" stroke="#0F766E" stroke-width="1.8"/><polygon points="131,93 125,89 125,97" fill="#0F766E"/>
        <rect x="132" y="82" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="179" y="96" fill="#0F766E" text-anchor="middle">User 2: 61s</text>
        <line x1="227" y1="93" x2="248" y2="93" stroke="#D97706" stroke-width="1.8"/><polygon points="251,93 245,89 245,97" fill="#D97706"/>
        <rect x="252" y="82" width="94" height="22" rx="5" fill="#FFFBEB" stroke="#FDE68A"/><text x="299" y="96" fill="#B45309" text-anchor="middle">d2 = -13s</text>

        <rect x="14" y="114" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="61" y="128" fill="#334155" text-anchor="middle">User 3: 62s</text>
        <line x1="109" y1="125" x2="128" y2="125" stroke="#0F766E" stroke-width="1.8"/><polygon points="131,125 125,121 125,129" fill="#0F766E"/>
        <rect x="132" y="114" width="95" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/><text x="179" y="128" fill="#0F766E" text-anchor="middle">User 3: 49s</text>
        <line x1="227" y1="125" x2="248" y2="125" stroke="#D97706" stroke-width="1.8"/><polygon points="251,125 245,121 245,129" fill="#D97706"/>
        <rect x="252" y="114" width="94" height="22" rx="5" fill="#FFFBEB" stroke="#FDE68A"/><text x="299" y="128" fill="#B45309" text-anchor="middle">d3 = -13s</text>
      </g>
      <rect x="24" y="148" width="312" height="26" rx="7" fill="#0F172A"/>
      <text x="180" y="165" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="9.8" font-weight="700" text-anchor="middle">Compute 1-Sample t-CI on d: d̄ ± t(n-1) · (sd / √n)</text>
    </svg>`
  },
  ind_known: {
    badge: 'BRANCH B1 • INDEPENDENT Z',
    formulas: `
      <div class="eq-block"><span>SE<sub>diff</sub> =</span><span class="sqrt"><span>&radic;</span><span class="sqrt-body"><span class="frac"><span class="num">&sigma;<sub>1</sub>&sup2;</span><span class="den">n<sub>1</sub></span></span> + <span class="frac"><span class="num">&sigma;<sub>2</sub>&sup2;</span><span class="den">n<sub>2</sub></span></span></span></span></div>
      <div class="eq-block"><span>CI = (x&#772;<sub>1</sub> &minus; x&#772;<sub>2</sub>) &plusmn; Z<sub>&alpha;/2</sub> &times; SE<sub>diff</sub></span></div>
    `,
    excel: 'ME: =NORM.S.INV(1-alpha/2) * SQRT(sig1^2/n1 + sig2^2/n2)',
    ar: {
      title: 'Branch B1 — Independent Samples بتباينين معلومين (σ₁² و σ₂² Known)',
      kid: '<strong>شرح مبسط:</strong> عندك فصلين مختلفين تماماً (Group A و Group B) — مفيش طالب موجود في الفصلين! وإحنا عارفين من سنين قد إيه الدرجات بتتغيّر في كل فصل (<span class="mono">&sigma;<sub>1</sub>&sup2;</span> و <span class="mono">&sigma;<sub>2</sub>&sup2;</span> معلومين)، فبنستخدم <span class="mono">Z-Score</span> مباشرة ونجمع التباين المقسوم على حجم كل عينة تحت الجذر!',
      work: '<strong>تطبيق في الشركات:</strong> مقارنة متوسط وقت إنتاج خط مصنع القاهرة مقابل الإسكندرية حيث <span class="mono">&sigma;<sub>1</sub>, &sigma;<sub>2</sub></span> معلومان. <strong>ملاحظة Excel:</strong> نكتب <span class="mono">1-alpha/2</span> داخل <span class="mono">NORM.S.INV</span> (لأنها تحسب ذيلاً واحداً، فـ <span class="mono">0.975</span> يعطي <span class="mono">1.96</span>)، بينما <span class="mono">T.INV.2T</span> تقسم <span class="mono">alpha</span> على الذيلين تلقائياً!'
    },
    en: {
      title: 'Branch B1 — Independent Samples (Known Population Variances σ₁² & σ₂²)',
      kid: '<strong>Simple Intuition:</strong> Two totally separate classrooms (Group A vs. Group B)—zero overlap! Because we already know the exact long-run spread (<span class="mono">&sigma;<sub>1</sub>&sup2;</span> and <span class="mono">&sigma;<sub>2</sub>&sup2;</span>) of each room, we plug straight into the <span class="mono">Z</span> formula!',
      work: '<strong>Corporate Application:</strong> Comparing average cycle time between Factory Line A and Line B when historical <span class="mono">&sigma;<sub>1</sub>&sup2;, &sigma;<sub>2</sub>&sup2;</span> are known. <strong>Excel Tip:</strong> <span class="mono">NORM.S.INV</span> is one-sided so we pass <span class="mono">1-alpha/2</span> (<span class="mono">0.975 &rarr; 1.96</span>), while <span class="mono">T.INV.2T</span> auto-splits <span class="mono">alpha</span> across both tails!'
    },
    svg: `<svg viewBox="0 0 360 185" direction="ltr" class="w-full h-auto block" role="img" aria-label="Independent samples with known variances showing two separate groups A and B feeding into Z standard error">
      <rect x="16" y="18" width="144" height="86" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
      <text x="88" y="38" fill="#1E3A8A" font-family="IBM Plex Mono" font-size="11" font-weight="800" text-anchor="middle">Group A (Indep.)</text>
      <text x="88" y="60" fill="#334155" font-family="IBM Plex Mono" font-size="10" font-weight="700" text-anchor="middle">Mean: x̄₁ , Size: n₁</text>
      <rect x="34" y="70" width="108" height="22" rx="6" fill="#DBEAFE"/><text x="88" y="84" fill="#1D4ED8" font-family="IBM Plex Mono" font-size="9.5" font-weight="800" text-anchor="middle">Known: σ₁²</text>

      <rect x="200" y="18" width="144" height="86" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
      <text x="272" y="38" fill="#115E59" font-family="IBM Plex Mono" font-size="11" font-weight="800" text-anchor="middle">Group B (Indep.)</text>
      <text x="272" y="60" fill="#334155" font-family="IBM Plex Mono" font-size="10" font-weight="700" text-anchor="middle">Mean: x̄₂ , Size: n₂</text>
      <rect x="218" y="70" width="108" height="22" rx="6" fill="#99F6E4"/><text x="272" y="84" fill="#0F766E" font-family="IBM Plex Mono" font-size="9.5" font-weight="800" text-anchor="middle">Known: σ₂²</text>

      <text x="180" y="66" fill="#64748B" font-family="IBM Plex Mono" font-size="13" font-weight="800" text-anchor="middle">≠</text>
      <line x1="88" y1="104" x2="145" y2="132" stroke="#475569" stroke-width="1.8"/>
      <line x1="272" y1="104" x2="215" y2="132" stroke="#475569" stroke-width="1.8"/>
      <rect x="22" y="132" width="316" height="38" rx="8" fill="#0F172A"/>
      <text x="180" y="149" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="9.8" font-weight="800" text-anchor="middle">Use Z(α/2) • SE = √( σ₁²/n₁ + σ₂²/n₂ )</text>
      <text x="180" y="163" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="8.6" text-anchor="middle">If 0 is NOT inside CI, true group means differ!</text>
    </svg>`
  },
  ind_pooled: {
    badge: 'BRANCH B2 • POOLED t (df = n₁ + n₂ − 2)',
    formulas: `
      <div class="eq-block"><span>s<sub>p</sub>&sup2; =</span><span class="frac"><span class="num">(n<sub>1</sub>&minus;1)s<sub>1</sub>&sup2; + (n<sub>2</sub>&minus;1)s<sub>2</sub>&sup2;</span><span class="den">n<sub>1</sub> + n<sub>2</sub> &minus; 2</span></span></div>
      <div class="eq-block"><span>SE<sub>diff</sub> =</span><span class="sqrt"><span>&radic;</span><span class="sqrt-body"><span class="frac"><span class="num">s<sub>p</sub>&sup2;</span><span class="den">n<sub>1</sub></span></span> + <span class="frac"><span class="num">s<sub>p</sub>&sup2;</span><span class="den">n<sub>2</sub></span></span></span></span></div>
    `,
    excel: '=T.INV.2T(0.05, n1+n2-2) * SQRT(sp2/n1 + sp2/n2)',
    ar: {
      title: 'Branch B2 — Independent Samples بتباينين مجهولين ومتساويين (Pooled Variance s_p²)',
      kid: '<strong>شرح مبسط:</strong> لو عندك مجموعتين مستقلتين ومش عارف <span class="mono">&sigma;&sup2;</span> بس متأكد إن التشتت في المجموعتين شبه بعض جداً، بتصب تباين العينة الأولى والتانية في «حوض واحد مشترك» اسمه <span class="mono">Pooled Variance (s<sub>p</sub>&sup2;)</span> بوزن كل عينة <span class="mono">(n &minus; 1)</span> عشان تطلع بتقدير أقوى وتستخدم <span class="mono">t-Student</span> بـ <span class="mono">df = n<sub>1</sub> + n<sub>2</sub> &minus; 2</span>!',
      work: '<strong>تطبيق في الشركات:</strong> مقارنة مبيعات منتجين متشابهين في نفس السعر ونفس السوق (مثل فرعين بنفس حجم التذبذب) للحصول على تقدير مشترك أكثر استقراراً للتباين عند صغر حجم العينات.'
    },
    en: {
      title: 'Branch B2 — Independent Samples (Unknown, Assumed Equal Variances → Pooled s_p²)',
      kid: '<strong>Simple Intuition:</strong> When two independent groups have unknown <span class="mono">&sigma;&sup2;</span> but share roughly the same spread, we pour both sample variances into one shared "pool" (<span class="mono">Pooled Variance s<sub>p</sub>&sup2;</span>), weighted by <span class="mono">(n &minus; 1)</span>, giving a steadier estimate with <span class="mono">df = n<sub>1</sub> + n<sub>2</sub> &minus; 2</span>!',
      work: '<strong>Corporate Application:</strong> Comparing average order size across two comparable regional stores with similar variance profiles when sample sizes are modest and equal-variance diagnostics hold.'
    },
    svg: `<svg viewBox="0 0 360 185" direction="ltr" class="w-full h-auto block" role="img" aria-label="Pooled variance diagram combining two independent sample variances weighted by n minus 1 into a single shared sp squared pool">
      <rect x="20" y="14" width="128" height="48" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
      <text x="84" y="34" fill="#1E3A8A" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Sample 1 (n₁, s₁²)</text>
      <text x="84" y="50" fill="#475569" font-family="IBM Plex Mono" font-size="8.8" text-anchor="middle">Weight: (n₁ − 1)</text>

      <rect x="212" y="14" width="128" height="48" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
      <text x="276" y="34" fill="#1E3A8A" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Sample 2 (n₂, s₂²)</text>
      <text x="276" y="50" fill="#475569" font-family="IBM Plex Mono" font-size="8.8" text-anchor="middle">Weight: (n₂ − 1)</text>

      <line x1="84" y1="62" x2="148" y2="86" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="276" y1="62" x2="212" y2="86" stroke="#1D4ED8" stroke-width="2"/>

      <rect x="70" y="84" width="220" height="42" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
      <text x="180" y="103" fill="#1E3A8A" font-family="IBM Plex Mono" font-size="11" font-weight="800" text-anchor="middle">Pooled Variance (s_p²)</text>
      <text x="180" y="118" fill="#1D4ED8" font-family="IBM Plex Mono" font-size="8.8" font-weight="700" text-anchor="middle">Shared Weighted Variance Tank</text>

      <rect x="22" y="138" width="316" height="34" rx="8" fill="#0F172A"/>
      <text x="180" y="159" fill="#5EEAD4" font-family="IBM Plex Mono" font-size="9.6" font-weight="800" text-anchor="middle">t(n₁+n₂−2) • SE = √( s_p²/n₁ + s_p²/n₂ )</text>
    </svg>`
  },
  ind_welch: {
    badge: "BRANCH B3 • WELCH'S t (NO POOLING)",
    formulas: `
      <div class="eq-block"><span>SE<sub>diff</sub> =</span><span class="sqrt"><span>&radic;</span><span class="sqrt-body"><span class="frac"><span class="num">s<sub>1</sub>&sup2;</span><span class="den">n<sub>1</sub></span></span> + <span class="frac"><span class="num">s<sub>2</sub>&sup2;</span><span class="den">n<sub>2</sub></span></span></span></span></div>
      <div class="eq-block"><span>CI = (x&#772;<sub>1</sub> &minus; x&#772;<sub>2</sub>) &plusmn; t<sub>Welch, &alpha;/2</sub> &times; SE<sub>diff</sub></span></div>
    `,
    excel: 'Excel ToolPak: Data Analysis → t-Test: Unequal Variances (outputs df & t Critical) | CI ME: =T.INV.2T(0.05, df) * SQRT(s1^2/n1 + s2^2/n2)',
    ar: {
      title: "Branch B3 — Independent Samples بتباينين مجهولين ومختلفين (Welch's t)",
      kid: '<strong>شرح مبسط:</strong> الحالة الأشهر في شغل الشركات الحقيقي! لو Group A أرقامها هادية ومتقاربة (<span class="mono">s<sub>1</sub>&sup2;</span> صغير) و Group B أرقامها مشتتة أوي (<span class="mono">s<sub>2</sub>&sup2;</span> كبير)، <strong>ممنوع نخلطهم في حوض واحد</strong>! بنسيب كل تباين لوحده بدون <span class="mono">Pooling</span> ونستخدم <span class="mono">Welch\'s t</span> (وقيمة <span class="mono">df</span> يحسبها Excel تلقائياً في أداة <span class="mono">Data Analysis</span> دون حساب يدوي!).',
      work: '<strong>تطبيق في الشركات:</strong> في Excel، استخدم <span class="mono">Data Analysis &rarr; t-Test: Two-Sample Assuming Unequal Variances</span> لاستخراج <span class="mono">df</span> و <span class="mono">t Critical two-tail</span> مباشرة لبناء فترة الثقة (بينما دالة <span class="mono">=T.TEST(range1, range2, 2, 3)</span> — حيث <span class="mono">2</span> = ذيلان و<span class="mono">3</span> = Welch — تُرجع <span class="mono">p-value</span> لاختبار الفرضيات في الوحدة القادمة).'
    },
    en: {
      title: "Branch B3 — Independent Samples (Unknown, Unequal Variances → Welch's t)",
      kid: '<strong>Simple Intuition:</strong> The #1 real-world business default! If Group A has tight numbers (small <span class="mono">s<sub>1</sub>&sup2;</span>) and Group B is widely spread (large <span class="mono">s<sub>2</sub>&sup2;</span>), <strong>never mix them into one pool</strong>! Keep each variance separate with <span class="mono">Welch\'s t</span> (Excel’s <span class="mono">Data Analysis</span> tool computes <span class="mono">df</span> automatically—no hand formula needed!).',
      work: '<strong>Corporate Application:</strong> In Excel, run <span class="mono">Data Analysis &rarr; t-Test: Two-Sample Assuming Unequal Variances</span> to get exact <span class="mono">df</span> and <span class="mono">t Critical two-tail</span> for your CI (note: <span class="mono">=T.TEST(range1, range2, 2, 3)</span>—where <span class="mono">2</span> = two-tailed and <span class="mono">3</span> = Welch—returns a hypothesis-test p-value covered next module).'
    },
    svg: `<svg viewBox="0 0 360 185" direction="ltr" class="w-full h-auto block" role="img" aria-label="Welch t unequal variances diagram showing narrow spread curve for Group A and wide spread curve for Group B kept separate without pooling">
      <rect x="14" y="14" width="154" height="106" rx="10" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.8"/>
      <text x="91" y="32" fill="#0F766E" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Group A (Narrow s₁²)</text>
      <line x1="28" y1="98" x2="154" y2="98" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M 46 98 C 68 98, 76 46, 91 46 C 106 46, 114 98, 136 98" fill="rgba(13,148,136,0.22)" stroke="#0F766E" stroke-width="2.4"/>
      <text x="91" y="112" fill="#475569" font-family="IBM Plex Mono" font-size="8.6" text-anchor="middle">Keep s₁²/n₁ separate</text>

      <rect x="192" y="14" width="154" height="106" rx="10" fill="#FAF5FF" stroke="#7C3AED" stroke-width="1.8"/>
      <text x="269" y="32" fill="#6D28D9" font-family="IBM Plex Mono" font-size="10" font-weight="800" text-anchor="middle">Group B (Wide s₂²)</text>
      <line x1="206" y1="98" x2="332" y2="98" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M 208 98 C 228 96, 244 64, 269 64 C 294 64, 310 96, 330 98" fill="rgba(124,58,237,0.20)" stroke="#7C3AED" stroke-width="2.4"/>
      <text x="269" y="112" fill="#475569" font-family="IBM Plex Mono" font-size="8.6" text-anchor="middle">Keep s₂²/n₂ separate</text>

      <rect x="22" y="132" width="316" height="38" rx="8" fill="#0F172A"/>
      <text x="180" y="149" fill="#C4B5FD" font-family="IBM Plex Mono" font-size="9.6" font-weight="800" text-anchor="middle">NO POOLING • SE = √( s₁²/n₁ + s₂²/n₂ )</text>
      <text x="180" y="163" fill="#CBD5E1" font-family="IBM Plex Mono" font-size="8.6" text-anchor="middle">Default safe choice for A/B Tests (Welch's t)</text>
    </svg>`
  }
};

function selectTwoMeansCase(key) {
  currentM3TwoMeansKey = key;
  const item = m3TwoMeansDetails[key];
  if (!item) return;
  const loc = item[currentLang];
  const titleEl = document.getElementById('m3TmTitle');
  if (!titleEl) return;

  titleEl.textContent = loc.title;
  document.getElementById('m3TmBadge').textContent = item.badge;
  document.getElementById('m3TmFormulas').innerHTML = item.formulas;
  document.getElementById('m3TmKid').innerHTML = loc.kid;
  document.getElementById('m3TmWork').innerHTML = loc.work;
  document.getElementById('m3TmExcel').textContent = item.excel;
  document.getElementById('m3TmSvg').innerHTML = item.svg;

  const btnMap = {
    paired: 'm3BranchPaired',
    ind_known: 'm3BranchIndKnown',
    ind_pooled: 'm3BranchIndPooled',
    ind_welch: 'm3BranchIndWelch'
  };
  Object.keys(btnMap).forEach(k => {
    const b = document.getElementById(btnMap[k]);
    if (b) {
      b.classList.toggle('active', k === key);
      b.setAttribute('aria-pressed', k === key ? 'true' : 'false');
    }
  });
}

/* =========================================
   MODULE 03 INTERACTIVE CI & TRADE-OFF SIMULATOR
========================================= */
const CI_LEVELS = [
  { pct: 90, alpha: 0.10, halfAlpha: 0.05, z: 1.6449 },
  { pct: 95, alpha: 0.05, halfAlpha: 0.025, z: 1.9600 },
  { pct: 99, alpha: 0.01, halfAlpha: 0.005, z: 2.5758 }
];

// Exact two-tailed Student-t critical values for df = 1..30 at [90%, 95%, 99%]
const T_CRIT_TABLE = {
  1: [6.3138, 12.7062, 63.6567],
  2: [2.9200, 4.3027, 9.9248],
  3: [2.3534, 3.1824, 5.8409],
  4: [2.1318, 2.7764, 4.6041],
  5: [2.0150, 2.5706, 4.0321],
  6: [1.9432, 2.4469, 3.7074],
  7: [1.8946, 2.3646, 3.4995],
  8: [1.8595, 2.3060, 3.3554],
  9: [1.8331, 2.2622, 3.2498],
  10: [1.8125, 2.2281, 3.1693],
  11: [1.7959, 2.2010, 3.1058],
  12: [1.7823, 2.1788, 3.0545],
  13: [1.7709, 2.1604, 3.0123],
  14: [1.7613, 2.1448, 2.9768],
  15: [1.7531, 2.1314, 2.9467],
  16: [1.7459, 2.1199, 2.9208],
  17: [1.7396, 2.1098, 2.8982],
  18: [1.7341, 2.1009, 2.8784],
  19: [1.7291, 2.0930, 2.8609],
  20: [1.7247, 2.0860, 2.8453],
  21: [1.7207, 2.0796, 2.8314],
  22: [1.7171, 2.0739, 2.8188],
  23: [1.7139, 2.0687, 2.8073],
  24: [1.7109, 2.0639, 2.7969],
  25: [1.7081, 2.0595, 2.7874],
  26: [1.7056, 2.0555, 2.7787],
  27: [1.7033, 2.0518, 2.7707],
  28: [1.7011, 2.0484, 2.7633],
  29: [1.6991, 2.0452, 2.7564],
  30: [1.6973, 2.0423, 2.7500]
};

function getTCritical(df, confIdx) {
  if (T_CRIT_TABLE[df]) return T_CRIT_TABLE[df][confIdx];
  const z = CI_LEVELS[confIdx].z;
  const z2 = z * z;
  const g1 = (z2 * z + z) / 4;
  const g2 = (5 * z2 * z2 * z + 16 * z2 * z + 3 * z) / 96;
  const g3 = (3 * z2 * z2 * z2 * z + 19 * z2 * z2 * z + 17 * z2 * z - 15 * z) / 384;
  return z + g1 / df + g2 / (df * df) + g3 / (df * df * df);
}

function setCiSimMode(mode) {
  currentCiSimMode = mode === 't' ? 't' : 'z';
  const zBtn = document.getElementById('ciModeZBtn');
  const tBtn = document.getElementById('ciModeTBtn');
  if (zBtn && tBtn) {
    zBtn.classList.toggle('active', currentCiSimMode === 'z');
    zBtn.setAttribute('aria-pressed', currentCiSimMode === 'z' ? 'true' : 'false');
    tBtn.classList.toggle('active', currentCiSimMode === 't');
    tBtn.setAttribute('aria-pressed', currentCiSimMode === 't' ? 'true' : 'false');
  }
  updateCiSimulator();
}

function setCiConfStep(step) {
  const slider = document.getElementById('ciConfSlider');
  if (slider) slider.value = String(step);
  updateCiSimulator();
}

function updateCiSimulator() {
  const confSlider = document.getElementById('ciConfSlider');
  const stdSlider = document.getElementById('ciStdSlider');
  const nSlider = document.getElementById('ciNSlider');
  const meanSlider = document.getElementById('ciMeanSlider');
  if (!confSlider || !nSlider || !meanSlider) return;

  const confIdx = Number(confSlider.value) || 0;
  const level = CI_LEVELS[confIdx] || CI_LEVELS[1];
  const spread = stdSlider ? (Number(stdSlider.value) || 20) : 20; // sigma (in Z mode) or s (in t mode)
  const n = Number(nSlider.value) || 25;
  const mean = Number(meanSlider.value) || 100;
  const df = Math.max(1, n - 1);
  const isT = currentCiSimMode === 't';

  const rf = isT ? getTCritical(df, confIdx) : level.z;
  const se = spread / Math.sqrt(n);
  const me = rf * se;
  const lower = mean - me;
  const upper = mean + me;
  const width = 2 * me;

  // Update slider value readouts & level ticks
  document.getElementById('ciConfOut').textContent = `${level.pct}%`;
  const stdOut = document.getElementById('ciStdOut');
  if (stdOut) stdOut.textContent = isT ? `s = ${spread}` : `σ = ${spread}`;
  document.getElementById('ciNOut').textContent = `n = ${n}`;
  document.getElementById('ciMeanOut').textContent = `x̄ = ${mean}`;
  [0, 1, 2].forEach(idx => {
    const tick = document.getElementById('ciTick' + idx);
    if (tick) {
      tick.classList.toggle('active', idx === confIdx);
      tick.setAttribute('aria-pressed', idx === confIdx ? 'true' : 'false');
    }
  });

  // Update Mode Badge & Live Excel Formula
  const modeBadge = document.getElementById('ciModeBadge');
  if (modeBadge) {
    modeBadge.textContent = isT ? `t-Student (s = ${spread}, df = ${df})` : `Z-Distribution (σ = ${spread})`;
    modeBadge.style.background = isT ? '#EDE9FE' : '#CCFBF1';
    modeBadge.style.color = isT ? '#6D28D9' : '#0F766E';
  }
  const excelEl = document.getElementById('ciLiveExcel');
  if (excelEl) {
    excelEl.textContent = isT
      ? `=CONFIDENCE.T(${level.alpha.toFixed(2)}, ${spread}, ${n})`
      : `=CONFIDENCE.NORM(${level.alpha.toFixed(2)}, ${spread}, ${n})`;
  }

  // Update KPI Readouts
  document.getElementById('ciKpiInterval').textContent = `[${lower.toFixed(2)} , ${upper.toFixed(2)}]`;
  document.getElementById('ciKpiMeWidth').textContent = `±${me.toFixed(2)} (W = ${width.toFixed(2)})`;
  document.getElementById('ciKpiRfSe').textContent = isT
    ? `t(${df}) = ${rf.toFixed(3)} | SE = ${se.toFixed(2)}`
    : `Z = ${rf.toFixed(3)} | SE = ${se.toFixed(2)}`;
  document.getElementById('ciKpiAlpha').textContent = `α = ${level.alpha.toFixed(3)} | α/2 = ${level.halfAlpha.toFixed(3)}`;

  // Map numeric axis [40..160] -> SVG x [30..510] (4px per unit)
  const valToX = (v) => Math.max(30, Math.min(510, 30 + (v - 40) * 4));
  const xCenter = valToX(mean);
  const xLow = valToX(lower);
  const xHigh = valToX(upper);
  const barW = Math.max(4, xHigh - xLow);
  const accentHex = isT ? '#7C3AED' : '#0F766E';
  const fillRgba = isT ? 'rgba(124,58,237,0.20)' : 'rgba(13,148,136,0.22)';

  // Update Horizontal CI Bar & Labels
  const bar = document.getElementById('ciSvgBar');
  bar.setAttribute('x', xLow.toFixed(1));
  bar.setAttribute('width', barW.toFixed(1));
  bar.setAttribute('fill', fillRgba);
  bar.setAttribute('stroke', accentHex);

  document.getElementById('ciSvgCapL').setAttribute('x1', xLow.toFixed(1));
  document.getElementById('ciSvgCapL').setAttribute('x2', xLow.toFixed(1));
  document.getElementById('ciSvgCapL').setAttribute('stroke', accentHex);

  document.getElementById('ciSvgCapR').setAttribute('x1', xHigh.toFixed(1));
  document.getElementById('ciSvgCapR').setAttribute('x2', xHigh.toFixed(1));
  document.getElementById('ciSvgCapR').setAttribute('stroke', accentHex);

  document.getElementById('ciSvgPeDot').setAttribute('cx', xCenter.toFixed(1));

  document.getElementById('ciSvgGuideL').setAttribute('x1', xLow.toFixed(1));
  document.getElementById('ciSvgGuideL').setAttribute('x2', xLow.toFixed(1));
  document.getElementById('ciSvgGuideL').setAttribute('stroke', accentHex);

  document.getElementById('ciSvgGuideC').setAttribute('x1', xCenter.toFixed(1));
  document.getElementById('ciSvgGuideC').setAttribute('x2', xCenter.toFixed(1));

  document.getElementById('ciSvgGuideR').setAttribute('x1', xHigh.toFixed(1));
  document.getElementById('ciSvgGuideR').setAttribute('x2', xHigh.toFixed(1));
  document.getElementById('ciSvgGuideR').setAttribute('stroke', accentHex);

  // Avoid label overlap when interval is very narrow
  const startTxt = document.getElementById('ciSvgStartTxt');
  const endTxt = document.getElementById('ciSvgEndTxt');
  const peTxt = document.getElementById('ciSvgPeTxt');
  const tightGap = (xHigh - xLow) < 58;
  startTxt.setAttribute('x', (tightGap ? Math.max(46, xLow - 18) : xLow).toFixed(1));
  startTxt.setAttribute('fill', accentHex);
  startTxt.textContent = lower.toFixed(2);
  endTxt.setAttribute('x', (tightGap ? Math.min(494, xHigh + 18) : xHigh).toFixed(1));
  endTxt.setAttribute('fill', accentHex);
  endTxt.textContent = upper.toFixed(2);
  peTxt.setAttribute('x', xCenter.toFixed(1));
  peTxt.textContent = `PE=${mean}`;

  // Draw live mini distribution curve above bar (Gaussian vs slightly heavier-tailed Student-t visual)
  const baseY = 92;
  const peakH = isT && df < 20 ? 58 : 66;
  const visualSePx = Math.max(14, Math.min(68, se * 4));
  const densityY = (xPx) => {
    const u = (xPx - xCenter) / visualSePx;
    const val = isT
      ? Math.pow(1 + (u * u) / Math.max(2, df), -(Math.max(2, df) + 1) / 2)
      : Math.exp(-0.5 * u * u);
    return baseY - peakH * val;
  };

  const buildCurvePts = (xStart, xEnd, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = xStart + ((xEnd - xStart) * i) / steps;
      pts.push([x, densityY(x)]);
    }
    return pts;
  };
  const ptsToPath = (pts, closeToBase) => {
    if (!pts.length) return '';
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    }
    if (closeToBase) {
      d += ` L ${pts[pts.length - 1][0].toFixed(1)} ${baseY} L ${pts[0][0].toFixed(1)} ${baseY} Z`;
    }
    return d;
  };

  const fullPts = buildCurvePts(30, 510, 80);
  const centerPts = buildCurvePts(xLow, xHigh, 40);
  const leftPts = buildCurvePts(30, xLow, 24);
  const rightPts = buildCurvePts(xHigh, 510, 24);

  const strokeEl = document.getElementById('ciSvgCurveStroke');
  strokeEl.setAttribute('d', ptsToPath(fullPts, false));
  strokeEl.setAttribute('stroke', accentHex);

  const centerFillEl = document.getElementById('ciSvgCenterFill');
  centerFillEl.setAttribute('d', ptsToPath(centerPts, true));
  centerFillEl.setAttribute('fill', fillRgba);

  document.getElementById('ciSvgLeftTail').setAttribute('d', ptsToPath(leftPts, true));
  document.getElementById('ciSvgRightTail').setAttribute('d', ptsToPath(rightPts, true));

  const pctTxt = document.getElementById('ciSvgCenterPct');
  pctTxt.setAttribute('x', xCenter.toFixed(1));
  pctTxt.setAttribute('fill', accentHex);
  pctTxt.textContent = `${level.pct}%`;

  const leftAlphaTxt = document.getElementById('ciSvgLeftAlpha');
  const rightAlphaTxt = document.getElementById('ciSvgRightAlpha');
  const halfPctStr = (level.halfAlpha * 100).toFixed(1).replace(/\.0$/, '') + '%';
  leftAlphaTxt.setAttribute('x', Math.max(82, xLow - 6).toFixed(1));
  leftAlphaTxt.textContent = `α/2=${halfPctStr}`;
  rightAlphaTxt.setAttribute('x', Math.min(458, xHigh + 6).toFixed(1));
  rightAlphaTxt.textContent = `α/2=${halfPctStr}`;

  // Live Trade-Off Insight Caption
  const insightEl = document.getElementById('ciSimInsight');
  if (insightEl) {
    const zCounterpartMe = level.z * se;
    const diffPct = (((rf - level.z) / level.z) * 100).toFixed(1);
    if (currentLang === 'ar') {
      insightEl.innerHTML = isT
        ? `<strong>ملاحظة حية (<span class="mono">t-Student</span>):</strong> عند <span class="mono">n = ${n}</span> (<span class="mono">df = ${df}</span>) و <span class="mono">s = ${spread}</span>، قيمة <span class="mono">t = ${rf.toFixed(3)}</span> أوسع من <span class="mono">Z = ${level.z.toFixed(3)}</span> بنسبة <span class="mono">+${diffPct}%</span>. جرّب تقليل <span class="mono">s</span> أو زيادة <span class="mono">n</span> لترى <span class="mono">Margin of Error</span> ينكمش ويضيق النطاق!`
        : `<strong>ملاحظة حية (<span class="mono">Z-Distribution</span>):</strong> بثقة <span class="mono">${level.pct}%</span> و <span class="mono">σ = ${spread}</span> و <span class="mono">n = ${n}</span>، يمتد النطاق من <span class="mono">Lower = ${lower.toFixed(2)}</span> إلى <span class="mono">Upper = ${upper.toFixed(2)}</span> (العرض <span class="mono">${width.toFixed(2)}</span>). جرّب تقليل <span class="mono">σ</span> أو زيادة <span class="mono">n</span> لتصغير <span class="mono">ME</span>!`;
    } else {
      insightEl.innerHTML = isT
        ? `<strong>Live Insight (<span class="mono">t-Student</span>):</strong> At <span class="mono">n = ${n}</span> (<span class="mono">df = ${df}</span>) and <span class="mono">s = ${spread}</span>, <span class="mono">t = ${rf.toFixed(3)}</span> is <span class="mono">+${diffPct}%</span> wider than <span class="mono">Z = ${level.z.toFixed(3)}</span> (<span class="mono">ME = ±${me.toFixed(2)}</span> vs. <span class="mono">±${zCounterpartMe.toFixed(2)}</span>). Lower <span class="mono">s</span> or raise <span class="mono">n</span> to shrink the interval!`
        : `<strong>Live Insight (<span class="mono">Z-Distribution</span>):</strong> At <span class="mono">${level.pct}%</span> confidence, <span class="mono">σ = ${spread}</span>, and <span class="mono">n = ${n}</span>, your range runs from <span class="mono">Lower = ${lower.toFixed(2)}</span> to <span class="mono">Upper = ${upper.toFixed(2)}</span> (width <span class="mono">${width.toFixed(2)}</span>). Lower <span class="mono">σ</span> or increase <span class="mono">n</span> to narrow the CI!`;
    }
  }
}

const m3CaseData = [
  {
    ar: {
      tool: '1. متوسط سلة الشراء (95% CI • t-Student)',
      app: 'التباين الحقيقي σ مجهول؛ عينة n = 36 طلباً بمتوسط x̄ = $84.50 و s = $18.00، فكان df = 35 و t = 2.030 و ME = $6.09 → 95% CI = [$78.41 , $90.59].',
      dec: 'اعتمدت المالية الحد الأدنى المحافظ $78.41 كأرضية لتوقع إيرادات الربع القادم وتجنبت عجز السيولة.'
    },
    en: {
      tool: '1. Avg Checkout Value (95% CI • t-Student)',
      app: 'Unknown σ; sampled n = 36 orders (x̄ = $84.50, s = $18.00) → df = 35, t = 2.030, ME = $6.09 → 95% CI = [$78.41 , $90.59].',
      dec: 'Finance anchored Q4 conservative cash-flow projections at the $78.41 lower bound to protect runway.'
    }
  },
  {
    ar: {
      tool: '2. Dependent (Paired) Samples — قبل وبعد التصميم',
      app: 'قياس نفس n = 25 مستخدماً Before vs. After تحديث الواجهة: متوسط الفرق d̄ = −14.2 ثانية (s_d = 8.5s) → 95% CI = [−17.71s , −10.69s].',
      dec: 'الفترة بالكامل سالبة ولا تحتوي على الصفر، مما يثبت بثقة 95% أن الواجهة الجديدة سرّعت إتمام المهمة بـ 10.7 ثانية على الأقل.'
    },
    en: {
      tool: '2. Dependent (Paired) Samples — Before vs. After UI',
      app: 'Measured the same n = 25 SaaS users Before vs. After UI redesign: d̄ = −14.2s (s_d = 8.5s) → 95% CI = [−17.71s , −10.69s].',
      dec: 'Entire interval is below zero (excludes 0), confirming at 95% confidence a true speedup of at least 10.7 seconds per task.'
    }
  },
  {
    ar: {
      tool: "3. Independent Samples — A/B Checkout (Welch's t)",
      app: 'مجموعتان مستقلتان بتباينين غير متساويين (Group B vs. Group A): فرق الإيراد لكل زائر x̄_B − x̄_A = +$6.40 و SE_diff = $2.15 → 95% CI = [+$2.14 , +$10.66].',
      dec: 'تعميم صفحة Checkout B على 100% من الزوار لأن الحد الأدنى للزيادة (+$2.14) ما زال مربحاً بقوة.'
    },
    en: {
      tool: "3. Independent Samples — A/B Checkout (Welch's t)",
      app: 'Two separate groups with unequal variances (Group B vs. A): revenue lift x̄_B − x̄_A = +$6.40, SE_diff = $2.15 → 95% CI = [+$2.14 , +$10.66].',
      dec: 'Rolled out Checkout B to 100% of traffic because even the conservative lower bound (+$2.14/user) clears ROI hurdle.'
    }
  },
  {
    ar: {
      tool: '4. Trade-Off: تقليص عرض الفترة عبر Sample Size (n)',
      app: 'طلب مجلس الإدارة تقليل عرض فترة الثقة لمتوسط السلة إلى النصف دون خفض الثقة عن 95%، فتم رفع العينة 4 أضعاف من n = 36 إلى n = 144.',
      dec: 'انخفض Margin of Error من ±$6.09 إلى ±$2.97 بتكلفة جمع بيانات مدروسة قبل إغلاق ميزانية الإعلانات.'
    },
    en: {
      tool: '4. Trade-Off: Shrinking Width via Sample Size (n)',
      app: 'Leadership requested half the interval width on checkout AOV while keeping 95% confidence → quadrupled n from 36 to 144.',
      dec: 'Cut Margin of Error from ±$6.09 down to ±$2.97, enabling tighter paid-acquisition bidding limits.'
    }
  }
];

/* =========================================
   EXAMS FOR EXCEL 01, STATS 01 & STATS 02
========================================= */
/* =========================================
   EXCEL MODULE 01 LOGIC (SELECTION, SANDBOX, SOP)
========================================= */
const ex1SelectionData = [
  {
    ar: { action: 'توسيع التحديد خلية بخلية', use: 'تحديد نطاق صغير بدقة خلية واحدة في كل ضغطة.' },
    en: { action: 'Extend selection 1 cell', use: 'Highlight a small range precisely one cell at a time.' },
    win: '<kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Arrows</kbd>',
    mac: '<kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Arrows</kbd>'
  },
  {
    ar: { action: 'القفز السريع لحافة البيانات', use: 'الانتقال الفوري لأول أو آخر صف/عمود ممتلئ في الجدول.' },
    en: { action: 'Jump to data edge', use: 'Teleport immediately to the first or last filled cell in a table.' },
    win: '<kbd class="kbd-key">Ctrl</kbd> + <kbd class="kbd-key">Arrows</kbd>',
    mac: '<kbd class="kbd-key">Cmd</kbd> + <kbd class="kbd-key">Arrows</kbd>'
  },
  {
    ar: { action: 'تحديد البيانات حتى نهاية الجدول', use: 'تظليل عمود من 50,000 صف في ثانية واحدة لتنسيقه أو جمعه.' },
    en: { action: 'Select to data edge', use: 'Select a 50,000-row column in one keystroke for formatting or summing.' },
    win: '<kbd class="kbd-key">Ctrl</kbd> + <kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Arrows</kbd>',
    mac: '<kbd class="kbd-key">Cmd</kbd> + <kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Arrows</kbd>'
  },
  {
    ar: { action: 'تحديد الصف بالكامل', use: 'تلوين أو حذف أو إدراج صف كامل فوراً.' },
    en: { action: 'Select entire Row', use: 'Highlight, delete, or insert a complete horizontal row.' },
    win: '<kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Space</kbd>',
    mac: '<kbd class="kbd-key">Shift</kbd> + <kbd class="kbd-key">Space</kbd>'
  },
  {
    ar: { action: 'تحديد العمود بالكامل', use: 'تعديل عرض العمود أو تنسيق أرقامه بالكامل.' },
    en: { action: 'Select entire Column', use: 'Resize column width (e.g. Col A = 1.25) or apply column number format.' },
    win: '<kbd class="kbd-key">Ctrl</kbd> + <kbd class="kbd-key">Space</kbd>',
    mac: '<kbd class="kbd-key">Ctrl</kbd> + <kbd class="kbd-key">Space</kbd>'
  },
  {
    ar: { action: 'تحديد الجدول أو الشيت بالكامل', use: 'ضغطة واحدة تحدد الجدول، وضغطة ثانية تحدد الشيت كله للتنسيق الموحد.' },
    en: { action: 'Select Table / Entire Sheet', use: 'Press once for current table; press twice to select the whole worksheet.' },
    win: '<kbd class="kbd-key">Ctrl</kbd> + <kbd class="kbd-key">A</kbd>',
    mac: '<kbd class="kbd-key">Cmd</kbd> + <kbd class="kbd-key">A</kbd>'
  }
];

function renderEx1SelectionTable() {
  const tbody = document.getElementById('ex1SelectionRows');
  if (!tbody) return;
  const labels = (currentLang === 'ar')
    ? ['الإجراء (Action)', 'اختصار Windows', 'اختصار macOS', 'الاستخدام العملي للمحلل']
    : ['Action', 'Windows Shortcut', 'macOS Shortcut', 'Analyst Use Case'];
  tbody.innerHTML = ex1SelectionData.map(row => {
    const c = row[currentLang];
    return `
      <tr>
        <td data-label="${labels[0]}" style="font-weight:800; color:#0F172A;">${c.action}</td>
        <td data-label="${labels[1]}" class="kbd-td"><div class="kbd-combo">${row.win}</div></td>
        <td data-label="${labels[2]}" class="kbd-td"><div class="kbd-combo">${row.mac}</div></td>
        <td data-label="${labels[3]}" style="color:#334155;">${c.use}</td>
      </tr>
    `;
  }).join('');
}

const EX_SIM_COLS = ['A', 'B', 'C', 'D', 'E'];
const EX_SIM_ROWS = [1, 2, 3, 4, 5, 6, 7, 8];
let exSimCells = {};
let exSimActive = 'E3';
let exSimHistory = [];
let exSimFuture = [];
let exSimLastMsg = null;

function buildInitialExSimCells() {
  const cells = {};
  EX_SIM_ROWS.forEach(r => {
    EX_SIM_COLS.forEach(c => {
      cells[c + r] = { raw: '', fmt: '' };
    });
  });
  cells.B1 = { raw: 'Q1 Branch Sales', fmt: 'fmt-title' };
  cells.C1 = { raw: '2026', fmt: 'fmt-title' };
  cells.B2 = { raw: 'Region', fmt: 'fmt-header' };
  cells.C2 = { raw: 'Units', fmt: 'fmt-header' };
  cells.D2 = { raw: 'Price', fmt: 'fmt-header' };
  cells.E2 = { raw: 'Revenue', fmt: 'fmt-header' };

  cells.B3 = { raw: 'Q1 - Cairo', fmt: '' };
  cells.C3 = { raw: '120', fmt: '' };
  cells.D3 = { raw: '50', fmt: '' };
  cells.E3 = { raw: '=C3*D3', fmt: 'fmt-accent' };

  cells.B4 = { raw: 'Q2 - Alex', fmt: '' };
  cells.C4 = { raw: '95', fmt: '' };
  cells.D4 = { raw: '50', fmt: '' };
  cells.E4 = { raw: '=C4*D4', fmt: '' };

  cells.B5 = { raw: 'Q3 - Giza', fmt: '' };
  cells.C5 = { raw: '140', fmt: '' };
  cells.D5 = { raw: '50', fmt: '' };
  cells.E5 = { raw: '=C5*D5', fmt: '' };

  // Row 6 starts partially ready so AutoFill Series completes Q4 & formula cleanly!
  cells.B6 = { raw: '', fmt: '' };
  cells.C6 = { raw: '110', fmt: '' };
  cells.D6 = { raw: '50', fmt: '' };
  cells.E6 = { raw: '', fmt: '' };

  cells.B7 = { raw: 'Total', fmt: 'fmt-total' };
  cells.C7 = { raw: '=SUM(C3:C6)', fmt: 'fmt-total' };
  cells.D7 = { raw: '', fmt: 'fmt-total' };
  cells.E7 = { raw: '=SUM(E3:E6)', fmt: 'fmt-total' };
  return cells;
}

function cloneExSimCells(src) {
  const out = {};
  Object.keys(src).forEach(k => {
    out[k] = { raw: src[k].raw, fmt: src[k].fmt };
  });
  return out;
}

function pushExSimUndo() {
  exSimHistory.push({ cells: cloneExSimCells(exSimCells), active: exSimActive });
  if (exSimHistory.length > 30) exSimHistory.shift();
  exSimFuture = [];
}

function evalExSimCell(addr, depth = 0) {
  if (depth > 4) return '';
  const cell = exSimCells[addr];
  if (!cell || cell.raw === '') return '';
  const raw = String(cell.raw).trim();
  if (!raw.startsWith('=')) {
    const num = Number(raw);
    return (!Number.isNaN(num) && raw !== '') ? num : raw;
  }
  const expr = raw.slice(1).toUpperCase().replace(/\s+/g, '');
  // Pattern 1: =C3*D3
  const mulMatch = expr.match(/^([A-E][1-8])\*([A-E][1-8])$/);
  if (mulMatch) {
    const a = Number(evalExSimCell(mulMatch[1], depth + 1)) || 0;
    const b = Number(evalExSimCell(mulMatch[2], depth + 1)) || 0;
    return a * b;
  }
  // Pattern 2: =SUM(E3:E6)
  const sumMatch = expr.match(/^SUM\(([A-E])([1-8]):([A-E])([1-8])\)$/);
  if (sumMatch) {
    const c1 = EX_SIM_COLS.indexOf(sumMatch[1]);
    const r1 = Number(sumMatch[2]);
    const c2 = EX_SIM_COLS.indexOf(sumMatch[3]);
    const r2 = Number(sumMatch[4]);
    let total = 0;
    for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        const val = Number(evalExSimCell(EX_SIM_COLS[c] + r, depth + 1));
        if (!Number.isNaN(val)) total += val;
      }
    }
    return total;
  }
  return raw;
}

function formatExSimDisplay(val) {
  if (typeof val === 'number') {
    return val.toLocaleString('en-US');
  }
  return val;
}

function setExOsMode(os) {
  currentOsMode = os;
  const winBtn = document.getElementById('osBtnWin');
  const macBtn = document.getElementById('osBtnMac');
  if (winBtn && macBtn) {
    winBtn.classList.toggle('active', os === 'win');
    winBtn.setAttribute('aria-pressed', os === 'win' ? 'true' : 'false');
    macBtn.classList.toggle('active', os === 'mac');
    macBtn.setAttribute('aria-pressed', os === 'mac' ? 'true' : 'false');
  }
  const map = os === 'win'
    ? {
        AutoFill: 'Drag (+)',
        PasteVal: 'Alt→E→S→V',
        ClrFmt: 'Alt→H→E→F',
        ClrCnt: 'Delete',
        ClrAll: 'Alt→H→E→A',
        Undo: 'Ctrl+Z',
        Redo: 'Ctrl+Y'
      }
    : {
        AutoFill: 'Drag (+)',
        PasteVal: 'Cmd+Ctrl+V',
        ClrFmt: 'Edit→Clear Fmt',
        ClrCnt: 'Delete',
        ClrAll: 'Edit→Clear All',
        Undo: 'Cmd+Z',
        Redo: 'Cmd+Y'
      };
  Object.keys(map).forEach(key => {
    const el = document.getElementById('kbdBadge' + key);
    if (el) el.textContent = map[key];
  });
  renderExSimStatus();
}

function selectExSimCell(addr, focusCell = false) {
  if (!exSimCells[addr]) return;
  exSimActive = addr;
  renderExSimGrid();
  if (focusCell) {
    const td = document.querySelector(`#exSimGrid td[data-addr="${addr}"]`);
    if (td) td.focus();
  }
}

function handleExSimKeydown(e, colIdx, rowNum) {
  let nextC = colIdx;
  let nextR = rowNum;
  if (e.key === 'ArrowRight') nextC = Math.min(EX_SIM_COLS.length - 1, colIdx + 1);
  else if (e.key === 'ArrowLeft') nextC = Math.max(0, colIdx - 1);
  else if (e.key === 'ArrowDown') nextR = Math.min(8, rowNum + 1);
  else if (e.key === 'ArrowUp') nextR = Math.max(1, rowNum - 1);
  else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    exSimClearContents();
    return;
  } else {
    return;
  }
  e.preventDefault();
  selectExSimCell(EX_SIM_COLS[nextC] + nextR, true);
}

function renderExSimGrid() {
  const table = document.getElementById('exSimGrid');
  if (!table) return;
  const activeCol = exSimActive.charAt(0);
  const activeRow = Number(exSimActive.slice(1));

  let html = `
    <colgroup>
      <col style="width:36px;">
      <col style="width:44px;">
      <col style="width:168px;">
      <col style="width:88px;">
      <col style="width:84px;">
      <col style="width:120px;">
    </colgroup>
    <thead><tr><th></th>`;
  EX_SIM_COLS.forEach(c => {
    html += `<th class="${c === activeCol ? 'col-active' : ''}">${c}</th>`;
  });
  html += '</tr></thead><tbody>';

  EX_SIM_ROWS.forEach(r => {
    html += `<tr><td class="row-header ${r === activeRow ? 'row-active' : ''}">${r}</td>`;
    EX_SIM_COLS.forEach((c, ci) => {
      const addr = c + r;
      const cell = exSimCells[addr];
      const evaluated = evalExSimCell(addr);
      const isNum = typeof evaluated === 'number';
      const isActive = addr === exSimActive;
      const classes = [
        'excel-cell',
        cell.fmt || '',
        isNum ? 'cell-num' : '',
        isActive ? 'active-cell' : ''
      ].filter(Boolean).join(' ');
      html += `<td class="${classes}" data-addr="${addr}" role="gridcell" tabindex="${isActive ? '0' : '-1'}" aria-selected="${isActive ? 'true' : 'false'}" onclick="selectExSimCell('${addr}')" onkeydown="handleExSimKeydown(event, ${ci}, ${r})">${formatExSimDisplay(evaluated)}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody>';
  table.innerHTML = html;

  // Update Name Box, Formula Bar, and Cell Type Badge
  const activeObj = exSimCells[exSimActive] || { raw: '' };
  const nb = document.getElementById('exSimNameBox');
  const fb = document.getElementById('exSimFormulaBar');
  const ct = document.getElementById('exSimCellType');
  if (nb) nb.textContent = exSimActive;
  if (fb) fb.textContent = activeObj.raw !== '' ? activeObj.raw : '(empty)';
  if (ct) {
    if (!activeObj.raw) {
      ct.textContent = currentLang === 'ar' ? 'فارغة (EMPTY)' : 'EMPTY';
      ct.style.background = '#E2E8F0';
      ct.style.color = '#334155';
    } else if (String(activeObj.raw).startsWith('=')) {
      ct.textContent = currentLang === 'ar' ? 'معادلة (FORMULA)' : 'FORMULA';
      ct.style.background = '#CCFBF1';
      ct.style.color = '#0F766E';
    } else if (!Number.isNaN(Number(activeObj.raw))) {
      ct.textContent = currentLang === 'ar' ? 'قيمة ثابتة (VALUE)' : 'STATIC VALUE';
      ct.style.background = '#DBEAFE';
      ct.style.color = '#1E3A8A';
    } else {
      ct.textContent = currentLang === 'ar' ? 'نص (TEXT)' : 'TEXT';
      ct.style.background = '#FEF3C7';
      ct.style.color = '#92400E';
    }
  }

  const undoBtn = document.getElementById('exSimUndoBtn');
  const redoBtn = document.getElementById('exSimRedoBtn');
  if (undoBtn) undoBtn.disabled = exSimHistory.length === 0;
  if (redoBtn) redoBtn.disabled = exSimFuture.length === 0;
  renderExSimStatus();
}

function renderExSimStatus() {
  const box = document.getElementById('exSimStatus');
  if (!box) return;
  const osTag = currentOsMode === 'win' ? 'Windows' : 'macOS';
  if (!exSimLastMsg) {
    box.innerHTML = currentLang === 'ar'
      ? `<span>الخلية النشطة: <strong class="mono">${exSimActive}</strong> — جرّب الضغط على AutoFill Series لتكملة الصف 6 أو Paste Values لتجميد المعادلات!</span><span class="mono text-xs bg-white px-2.5 py-0.5 rounded border border-[#99F6E4]">OS: ${osTag}</span>`
      : `<span>Active Cell: <strong class="mono">${exSimActive}</strong> — Try AutoFill Series to complete Row 6, or Paste Values to convert live formulas into static numbers!</span><span class="mono text-xs bg-white px-2.5 py-0.5 rounded border border-[#99F6E4]">OS: ${osTag}</span>`;
    return;
  }
  box.innerHTML = `<span>${exSimLastMsg[currentLang]}</span><span class="mono text-xs bg-white px-2.5 py-0.5 rounded border border-[#99F6E4]">OS: ${osTag}</span>`;
}

function exSimAutoFill() {
  pushExSimUndo();
  exSimCells.B6 = { raw: 'Q4 - Mansoura', fmt: '' };
  exSimCells.C6 = { raw: '110', fmt: '' };
  exSimCells.D6 = { raw: '50', fmt: '' };
  exSimCells.E6 = { raw: '=C6*D6', fmt: 'fmt-accent' };
  exSimActive = 'E6';
  const sc = currentOsMode === 'win' ? 'Fill Handle / Ctrl+D' : 'Fill Handle / Cmd+D';
  exSimLastMsg = {
    ar: `تم تنفيذ <strong>AutoFill Series</strong> (${sc}): أُكمل التسلسل <span class="mono">Q4 - Mansoura</span> وانسحبت المعادلة <span class="mono">=C6*D6</span> في <span class="mono">E6</span> وتحدث الإجمالي تلقائياً!`,
    en: `Executed <strong>AutoFill Series</strong> (${sc}): extended series to <span class="mono">Q4 - Mansoura</span>, filled <span class="mono">=C6*D6</span> into <span class="mono">E6</span>, and updated Total automatically!`
  };
  renderExSimGrid();
}

function exSimPasteValues() {
  pushExSimUndo();
  ['E3', 'E4', 'E5', 'E6', 'E7', 'C7'].forEach(addr => {
    if (exSimCells[addr] && String(exSimCells[addr].raw).startsWith('=')) {
      const val = evalExSimCell(addr);
      exSimCells[addr].raw = String(val);
    }
  });
  exSimActive = 'E3';
  const sc = currentOsMode === 'win' ? 'Alt+E+S+V' : 'Cmd+Ctrl+V';
  exSimLastMsg = {
    ar: `تم تنفيذ <strong>Paste Values</strong> (<span class="mono">${sc}</span>): تحوّلت معادلات <span class="mono">E3:E7</span> إلى أرقام ثابتة! راقب Formula Bar في الخلية <span class="mono">E3</span> الآن.`,
    en: `Executed <strong>Paste Values</strong> (<span class="mono">${sc}</span>): live formulas in <span class="mono">E3:E7</span> are now frozen static numbers! Check the Formula Bar for <span class="mono">E3</span>.`
  };
  renderExSimGrid();
}

function exSimClearFormats() {
  pushExSimUndo();
  const target = exSimActive;
  exSimCells[target].fmt = '';
  const sc = currentOsMode === 'win' ? 'Alt+H+E+F' : 'Edit -> Clear -> Formats';
  exSimLastMsg = {
    ar: `تم تنفيذ <strong>Clear Formats</strong> (<span class="mono">${sc}</span>) على <span class="mono">${target}</span>: أُزيل اللون والتنسيق وبقيت القيمة سليمة تماماً!`,
    en: `Executed <strong>Clear Formats</strong> (<span class="mono">${sc}</span>) on <span class="mono">${target}</span>: colors & styling were stripped while the value stayed intact!`
  };
  renderExSimGrid();
}

function exSimClearContents() {
  pushExSimUndo();
  const target = exSimActive;
  exSimCells[target].raw = '';
  exSimLastMsg = {
    ar: `تم تنفيذ <strong>Clear Contents (Delete)</strong> على <span class="mono">${target}</span>: مُسحت القيمة فقط بينما بقي لون وتنسيق الخلية كما هو!`,
    en: `Executed <strong>Clear Contents (Delete)</strong> on <span class="mono">${target}</span>: value was removed, while the cell’s background color & styling remained!`
  };
  renderExSimGrid();
}

function exSimClearAll() {
  pushExSimUndo();
  const target = exSimActive;
  exSimCells[target] = { raw: '', fmt: '' };
  const sc = currentOsMode === 'win' ? 'Alt+H+E+A' : 'Edit -> Clear -> All';
  exSimLastMsg = {
    ar: `تم تنفيذ <strong>Clear All</strong> (<span class="mono">${sc}</span>) على <span class="mono">${target}</span>: مُسحت القيمة والتنسيق معاً وعادت الخلية بيضاء نظيفة!`,
    en: `Executed <strong>Clear All</strong> (<span class="mono">${sc}</span>) on <span class="mono">${target}</span>: both value and formatting were completely reset!`
  };
  renderExSimGrid();
}

function exSimUndo() {
  if (!exSimHistory.length) return;
  exSimFuture.push({ cells: cloneExSimCells(exSimCells), active: exSimActive });
  const prev = exSimHistory.pop();
  exSimCells = prev.cells;
  exSimActive = prev.active;
  const sc = currentOsMode === 'win' ? 'Ctrl+Z' : 'Cmd+Z';
  exSimLastMsg = {
    ar: `تم التراجع خطوة للخلف (<strong>Undo</strong> • <span class="mono">${sc}</span>).`,
    en: `Rewound one step back (<strong>Undo</strong> • <span class="mono">${sc}</span>).`
  };
  renderExSimGrid();
}

function exSimRedo() {
  if (!exSimFuture.length) return;
  exSimHistory.push({ cells: cloneExSimCells(exSimCells), active: exSimActive });
  const next = exSimFuture.pop();
  exSimCells = next.cells;
  exSimActive = next.active;
  const sc = currentOsMode === 'win' ? 'Ctrl+Y' : 'Cmd+Y';
  exSimLastMsg = {
    ar: `تمت إعادة الخطوة (<strong>Redo</strong> • <span class="mono">${sc}</span>).`,
    en: `Re-applied action (<strong>Redo</strong> • <span class="mono">${sc}</span>).`
  };
  renderExSimGrid();
}

function exSimReset(silent = false) {
  exSimCells = buildInitialExSimCells();
  exSimActive = 'E3';
  exSimHistory = [];
  exSimFuture = [];
  exSimLastMsg = silent ? null : {
    ar: 'تمت إعادة ضبط الشبكة إلى حالتها الافتراضية (<span class="mono">A1:E8</span>).',
    en: 'Reset spreadsheet grid back to initial state (<span class="mono">A1:E8</span>).'
  };
  renderExSimGrid();
}

/* =========================================
   CORPORATE CLEAN SHEET FORMATTING SOP LOGIC
========================================= */
const sopState = { 1: false, 2: false, 3: false, 4: false };

function toggleSopStep(step) {
  sopState[step] = !sopState[step];
  renderSopPreview();
}

function applyAllSop(flag) {
  sopState[1] = flag;
  sopState[2] = flag;
  sopState[3] = flag;
  sopState[4] = flag;
  renderSopPreview();
}

function renderSopPreview() {
  const table = document.getElementById('sopPreviewTable');
  if (!table) return;
  [1, 2, 3, 4].forEach(s => {
    const applied = !!sopState[s];
    table.classList.toggle('sop-s' + s, applied);
    const btn = document.getElementById('sopStepBtn' + s);
    if (btn) {
      btn.classList.toggle('applied', applied);
      btn.setAttribute('aria-pressed', applied ? 'true' : 'false');
    }
  });

  const doneCount = [1, 2, 3, 4].filter(s => sopState[s]).length;
  const badge = document.getElementById('sopPreviewBadge');
  if (badge) {
    if (doneCount === 4) {
      badge.textContent = currentLang === 'ar' ? 'CORPORATE CLEAN STANDARD (4/4)' : 'CORPORATE CLEAN STANDARD (4/4)';
      badge.style.color = '#5EEAD4';
    } else if (doneCount === 0) {
      badge.textContent = currentLang === 'ar' ? 'RAW UNFORMATTED SHEET (0/4)' : 'RAW UNFORMATTED SHEET (0/4)';
      badge.style.color = '#FBBF24';
    } else {
      badge.textContent = `IN PROGRESS (${doneCount}/4 STEPS)`;
      badge.style.color = '#38BDF8';
    }
  }

  const pBg = document.getElementById('sopPillBg');
  const pFont = document.getElementById('sopPillFont');
  const pColA = document.getElementById('sopPillColA');
  if (pBg) pBg.textContent = sopState[1] ? 'Fill: #FFFFFF (Clean)' : 'Gridlines: Visible';
  if (pFont) pFont.textContent = sopState[2] ? 'Arial 9pt' : 'Calibri 11pt';
  if (pColA) pColA.textContent = sopState[3] ? 'Col A: 1.25' : 'Col A: 8.43';
}

const examsStore = {
  ex1: {
    submitted: false,
    answers: new Array(6).fill(null),
    questions: [
      {
        ar: { q: '1. ما الفرق الدقيق بين المصنف (Workbook) وورقة العمل (Worksheet / Sheet)؟', opts: ['Workbook هو ملف .xlsx الكامل و Sheet هي التبويب الداخلي', 'Sheet هي الملف الكامل و Workbook هو خلية واحدة', 'الاثنان نفس الشيء بدون فرق', 'Workbook يحتوي على صف واحد فقط'], why: 'المصنف (Workbook) هو الملف الكامل مثل Q1_Report.xlsx ويمكن أن يحتوي على عدة أوراق عمل (Sheets) ملونة ومرتبة.' },
        en: { q: '1. What is the exact difference between a Workbook and a Worksheet (Sheet)?', opts: ['Workbook is the entire .xlsx file; Worksheet is an individual tab inside it', 'Worksheet is the whole file; Workbook is a single cell', 'They are identical terms', 'A Workbook can hold only one row'], why: 'A Workbook is the entire .xlsx file container, while Worksheets are the individual tabs inside it.' },
        ans: 0
      },
      {
        ar: { q: '2. عند الضغط على خلية تعرض الرقم 4,500، أين تتأكد ما إذا كان ناتج معادلة مثل =B2*B3 أم رقماً مكتوباً يدوياً؟', opts: ['في Name Box', 'في Formula Bar (شريط الصيغة)', 'في تبويب View', 'في شريط التمرير السفلي'], why: 'Name Box يعرض عنوان الخلية (مثل B4)، بينما يكشف Formula Bar المعادلة الحقيقية أو القيمة الخام المخزنة داخلها.' },
        en: { q: '2. When clicking a cell displaying 4,500, where do you inspect whether it is a live formula (=B2*B3) or a hardcoded value?', opts: ['In the Name Box', 'In the Formula Bar', 'In the View tab', 'In the scroll bar'], why: 'The Name Box shows the cell address (e.g., B4), whereas the Formula Bar reveals the actual formula or raw value.' },
        ans: 1
      },
      {
        ar: { q: '3. أي اختصار يُستخدم لتحويل معادلات منسوخة إلى قيم ثابتة (Paste Values) لتجميد الأرقام قبل إرسال التقرير؟', opts: ['Ctrl + N / Cmd + N', 'Shift + Space', 'Alt + E + S + V (Windows) / Cmd + Ctrl + V (macOS)', 'Ctrl + F1'], why: 'لصق القيم (Alt+E+S+V على Windows أو Cmd+Ctrl+V / Cmd+Shift+V على macOS) يزيل المعادلة ويحتفظ بالرقم الثابت فقط.' },
        en: { q: '3. Which shortcut strips copied formulas and keeps only static numbers (Paste Values)?', opts: ['Ctrl + N / Cmd + N', 'Shift + Space', 'Alt + E + S + V (Windows) / Cmd + Ctrl + V (macOS)', 'Ctrl + F1'], why: 'Paste Special -> Values (Alt+E+S+V on Windows; Cmd+Ctrl+V or Cmd+Shift+V on macOS) freezes formula outputs as static numbers.' },
        ans: 2
      },
      {
        ar: { q: '4. ما وظيفة الاختصارين Ctrl + 1 (أو Cmd + 1) و F4 (أو Cmd + Y على ماك) على الترتيب؟', opts: ['حفظ الملف وإغلاق إكسل', 'فتح Format Cells وتكرار آخر إجراء (Repeat Last Action)', 'إضافة ورقة جديدة وحذف عمود', 'تحديد الصف الكامل وتحديد العمود الكامل'], why: 'Ctrl+1 / Cmd+1 يفتح نافذة Format Cells فوراً، و F4 (أو Cmd+Y على ماك) يكرر آخر إجراء تم تنفيذه.' },
        en: { q: '4. What do Ctrl + 1 (Cmd + 1) and F4 (Cmd + Y on macOS) do respectively?', opts: ['Save file & close Excel', 'Open Format Cells dialog & Repeat Last Action', 'Insert new sheet & delete column', 'Select entire row & select entire column'], why: 'Ctrl+1 / Cmd+1 opens Format Cells instantly, and F4 (Win) / Cmd+Y (Mac) repeats your last action.' },
        ans: 1
      },
      {
        ar: { q: '5. ما الفرق بين الضغط على زر Delete مقابل اختيار Clear All من قائمة Clear؟', opts: ['Delete يمسح الألوان فقط ويبقي الأرقام', 'Clear All يحذف العمود بالكامل من الشيت', 'لا يوجد أي فرق بينهما', 'Delete يمسح المحتوى فقط ويبقي الألوان والحدود، بينما Clear All يمسح المحتوى والتنسيق معاً'], why: 'زر Delete يعادل Clear Contents فقط (يبقى لون الخلية وتنسيقها)، بينما Clear All يعيد الخلية فارغة ونظيفة تماماً.' },
        en: { q: '5. How does pressing Delete differ from choosing Clear All?', opts: ['Delete removes colors only and keeps numbers', 'Clear All deletes the entire column from the sheet', 'There is no difference', 'Delete clears contents only and keeps colors/borders; Clear All removes both contents and formatting'], why: 'Pressing Delete only performs Clear Contents, leaving background fills and borders behind; Clear All resets everything.' },
        ans: 3
      },
      {
        ar: { q: '6. في معيار تنسيق الشيت المؤسسي (Corporate Clean Sheet SOP)، ما هي الإعدادات القياسية الصحيحة؟', opts: ['خلفية رمادية داكنة، خط Calibri 14pt، وحذف العمود A', 'إبقاء خطوط الشبكة الافتراضية وتلوين كل الخلايا بالأصفر', 'خلفية بيضاء #FFFFFF، خط Arial 9pt، عرض العمود A = 1.25، وعنوان B2 باللون الأزرق الداكن Arial Bold 12pt', 'كتابة العنوان في A1 بحجم 8pt'], why: 'المعيار المؤسسي: تحديد الكل وتعبئة أبيض نقي، Arial 9pt للجدول، Col A = 1.25 كهامش، وعنوان B2 أزرق داكن Arial Bold 12pt.' },
        en: { q: '6. Which setup matches the Corporate Clean Sheet Formatting Standard (SOP)?', opts: ['Dark gray fill, Calibri 14pt, and deleting Column A', 'Keep default gridlines and highlight all cells yellow', 'Pure White (#FFFFFF) fill, Arial 9pt global font, Column A width 1.25, and B2 Title in Dark Blue Arial Bold 12pt', 'Put the title in A1 at 8pt'], why: 'The SOP uses Pure White fill to hide gridlines, Arial 9pt globally, Column A width 1.25 spacer, and Dark Blue 12pt Arial Bold Title in B2.' },
        ans: 2
      }
    ]
  },
  m1: {
    submitted: false,
    answers: new Array(6).fill(null),
    questions: [
      {
        ar: { q: '1. لحساب عرض الفئة (Interval Width) في المدرج التكراري نستخدم:', opts: ['(L − S) ÷ k', 'L + S', 'f ÷ ∑f', 's ÷ x̄'], why: 'عرض الفئة يساوي المدى مقسوماً على عدد الفئات المرغوب.' },
        en: { q: '1. To compute Interval Width for a Histogram, we use:', opts: ['(L − S) / k', 'L + S', 'f / ∑f', 's / x̄'], why: 'Interval Width = (Largest − Smallest) / k.' },
        ans: 0
      },
      {
        ar: { q: '2. أي مخطط يطبق قاعدة 80/20 بترتيب الأسباب تنازلياً؟', opts: ['Pie Chart', 'Pareto Diagram', 'Scatter Plot', 'Histogram'], why: 'مخطط باريتو يرتب المشاكل تنازلياً مع خط النسبة التراكمية.' },
        en: { q: '2. Which chart applies the 80/20 rule by ranking causes descending?', opts: ['Pie Chart', 'Pareto Diagram', 'Scatter Plot', 'Histogram'], why: 'Pareto Diagram ranks causes descending with a cumulative line.' },
        ans: 1
      },
      {
        ar: { q: '3. لدراسة العلاقة بين متغيرين فئويين (مثل المدينة والباقة) نستخدم:', opts: ['Crosstable', 'Scatter Plot', 'Histogram', 'CORREL'], why: 'الجدول المتقاطع (Crosstable) مصمم للمتغيرات الفئوية.' },
        en: { q: '3. To analyze two Categorical variables (City & Plan), we use:', opts: ['Crosstable', 'Scatter Plot', 'Histogram', 'CORREL'], why: 'Crosstable summarizes joint frequencies of categorical variables.' },
        ans: 0
      },
      {
        ar: { q: '4. ما المقياس الذي يقارن التشتت النسبي بين مجموعتين مختلفتين في الوحدة أو الحجم؟', opts: ['Coefficient of Variation (CV)', 'Variance', 'Median', 'Mode'], why: 'CV = (s / x̄) × 100 يعطي نسبة مئوية مجردة من الوحدات.' },
        en: { q: '4. Which metric compares relative spread between two datasets of different scales?', opts: ['Coefficient of Variation (CV)', 'Variance', 'Median', 'Mode'], why: 'CV = (s / x̄) × 100 expresses spread as a unitless percentage.' },
        ans: 0
      },
      {
        ar: { q: '5. معامل الارتباط (r) يحل مشكلة التغاير (Covariance) عبر حصر النتيجة بين:', opts: ['−1 و +1', '0 و 100', '−∞ و +∞', '0 و 1'], why: 'r = sₓᵧ / (sₓ · sᵧ) يحصر القيمة دائماً بين −1 و +1.' },
        en: { q: '5. Correlation (r) fixes Covariance’s scale issue by bounding values between:', opts: ['−1 and +1', '0 and 100', '−∞ and +∞', '0 and 1'], why: 'r = sₓᵧ / (sₓ · sᵧ) is strictly bounded between −1 and +1.' },
        ans: 0
      },
      {
        ar: { q: '6. عندما يكون المتوسط أكبر من الوسيط (Mean > Median) يكون التوزيع:', opts: ['Right-Skewed (ملتوي لليمين)', 'Left-Skewed', 'Symmetric', 'Uniform'], why: 'القيم المتطرفة المرتفعة تسحب المتوسط ناحية اليمين.' },
        en: { q: '6. When Mean > Median, the distribution is:', opts: ['Right-Skewed', 'Left-Skewed', 'Symmetric', 'Uniform'], why: 'High outliers pull the Mean to the right above the Median.' },
        ans: 0
      }
    ]
  },
  m2: {
    submitted: false,
    answers: new Array(6).fill(null),
    questions: [
      {
        ar: { q: '1. أي توزيع احتمالي يأخذ شكل الجرس المتماثل N(μ, σ²)؟', opts: ['Normal Distribution', 'Binomial Distribution', 'Discrete Uniform', 'Pareto'], why: 'التوزيع الطبيعي (Gaussian) يأخذ شكل الجرس المتماثل.' },
        en: { q: '1. Which probability distribution forms a symmetric Bell Curve N(μ, σ²)?', opts: ['Normal Distribution', 'Binomial Distribution', 'Discrete Uniform', 'Pareto'], why: 'Normal (Gaussian) distribution is a symmetric bell curve.' },
        ans: 0
      },
      {
        ar: { q: '2. عند رمي حجر نرد عادل من 1 إلى 6 (احتمال متساوٍ 1/6)، فهذا مثال على:', opts: ['Discrete Uniform Distribution', 'Normal Distribution', 'Binomial Distribution', 'Right Skew'], why: 'تساوي احتمالات جميع النتائج هو تعريف التوزيع المنتظم.' },
        en: { q: '2. Rolling a fair 6-sided die with equal probability (1/6) follows a:', opts: ['Discrete Uniform Distribution', 'Normal Distribution', 'Binomial Distribution', 'Right Skew'], why: 'Equal probability across discrete outcomes defines Discrete Uniform.' },
        ans: 0
      },
      {
        ar: { q: '3. عملية التوحيد القياسي (Standardization) تحول N(μ, σ²) إلى:', opts: ['N(0, 1)', 'N(1, 0)', 'N(100, 10)', 'Uniform'], why: 'Z = (x − μ) / σ يجعل المتوسط 0 والانحراف المعياري 1.' },
        en: { q: '3. Standardization transforms N(μ, σ²) into:', opts: ['N(0, 1)', 'N(1, 0)', 'N(100, 10)', 'Uniform'], why: 'Z = (x − μ) / σ standardizes to mean 0 and std dev 1.' },
        ans: 0
      },
      {
        ar: { q: '4. إذا كان μ = 70 و σ = 10 وحصل طالب على x = 85، فكم تساوي Z-Score؟', opts: ['+1.5', '−1.5', '+15', '+0.5'], why: 'Z = (85 − 70) / 10 = +1.5.' },
        en: { q: '4. If μ = 70, σ = 10, and x = 85, what is the Z-Score?', opts: ['+1.5', '−1.5', '+15', '+0.5'], why: 'Z = (85 − 70) / 10 = +1.5.' },
        ans: 0
      },
      {
        ar: { q: '5. ماذا يحدث للخطأ المعياري (SE = s / √n) عند زيادة حجم العينة (n)؟', opts: ['يقل الخطأ المعياري وتزداد الدقة', 'يزداد الخطأ المعياري', 'لا يتغير', 'يصبح سالباً'], why: 'زيادة √n في المقام تقلل الخطأ المعياري.' },
        en: { q: '5. What happens to Standard Error (SE = s / √n) as sample size (n) increases?', opts: ['SE decreases and precision improves', 'SE increases', 'Unchanged', 'Becomes negative'], why: 'Larger √n in the denominator reduces SE.' },
        ans: 0
      },
      {
        ar: { q: '6. المقدِّر الإحصائي الكفء (Efficient) هو المقدِّر غير المتحيز الذي يمتلك:', opts: ['أقل تباين (Variance) ممكن', 'أكبر تباين ممكن', 'عينة حجمها 2', 'المنوال فقط'], why: 'الكفاءة تعني أقل تباين وتشتت حول معلمة المجتمع.' },
        en: { q: '6. An unbiased estimator is "Efficient" when it has:', opts: ['The smallest possible variance', 'The largest variance', 'n = 2', 'Only the Mode'], why: 'Efficiency means minimum variance around the true parameter.' },
        ans: 0
      }
    ]
  },
  m3: {
    submitted: false,
    answers: new Array(8).fill(null),
    questions: [
      {
        ar: { q: '1. إذا كان Confidence Level (1 − α) = 95%، فما قيمة α (Alpha) وما مساحة كل ذيل (α/2)؟', opts: ['α = 5% و α/2 = 2.5% في كل طرف', 'α = 95% و α/2 = 47.5%', 'α = 10% و α/2 = 5%', 'α = 1% و α/2 = 0.5%'], why: 'عند 1 − α = 0.95 تكون α = 0.05 (5%)، وتُقسم بالتساوي على الذيلين فتصبح α/2 = 0.025 (2.5%) في اليسار و 2.5% في اليمين.' },
        en: { q: '1. If Confidence Level (1 − α) = 95%, what are α (Alpha) and each tail area (α/2)?', opts: ['α = 5% and α/2 = 2.5% per tail', 'α = 95% and α/2 = 47.5%', 'α = 10% and α/2 = 5%', 'α = 1% and α/2 = 0.5%'], why: 'With 1 − α = 0.95, α = 0.05 (5%), split evenly into α/2 = 0.025 (2.5%) on the left tail and 2.5% on the right tail.' },
        ans: 0
      },
      {
        ar: { q: '2. في الصيغة [Lower Bound , Upper Bound] = [PE − ME , PE + ME]، كيف نحسب Margin of Error (ME)؟', opts: ['Reliability Factor × Standard Error', 'Point Estimate ÷ Sample Size', 'Sample Mean + Variance', 'Alpha × Degrees of Freedom'], why: 'هامش الخطأ هو المقدار المضاف والمطروح حول المتوسط ويساوي ME = Reliability Factor (Z أو t) × Standard Error.' },
        en: { q: '2. In [Lower Bound , Upper Bound] = [PE − ME , PE + ME], how is Margin of Error (ME) calculated?', opts: ['Reliability Factor × Standard Error', 'Point Estimate ÷ Sample Size', 'Sample Mean + Variance', 'Alpha × Degrees of Freedom'], why: 'Margin of Error is the range added to and subtracted from the sample mean: ME = Reliability Factor × Standard Error.' },
        ans: 0
      },
      {
        ar: { q: '3. متى نستخدم t-Student Distribution بدلاً من Z-Score عند بناء Confidence Interval لمتوسط واحد؟', opts: ['عندما يكون Population Variance (σ²) معلوماً', 'عندما يكون Population Variance (σ²) مجهولاً ونستخدم انحراف العينة s', 'فقط عندما يكون Confidence Level = 99%', 'عندما يكون n أكبر من 10,000'], why: 'نستخدم Z عندما يكون σ معروفاً، وننتقل إلى t-Student عند جهل σ والاعتماد على s للتعويض عن عدم اليقين الإضافي.' },
        en: { q: '3. When should you use the t-Student Distribution instead of Z-Score for a single-mean Confidence Interval?', opts: ['When Population Variance (σ²) is known', 'When Population Variance (σ²) is unknown and we estimate it with sample s', 'Only when Confidence Level = 99%', 'Only when n > 10,000'], why: 'Use Z when population σ is known; switch to t-Student whenever σ is unknown and estimated by s.' },
        ans: 1
      },
      {
        ar: { q: '4. في عينة حجمها n = 20 مع تباين مجتمع مجهول، كم تساوي Degrees of Freedom (df)؟ ولماذا أذيال t-Student أثقل من Z؟', opts: ['df = 20، وأذيال t أخف من Z', 'df = 19، والأذيال الأثقل تعوّض عدم اليقين الإضافي من تقدير σ بـ s', 'df = 21، ولا يوجد فرق عن Z', 'df = 10، لأننا نقسم العينة على 2'], why: 'لقيمة عينة واحدة df = n − 1 = 19، وتمتلك t-Student أذيالاً أثقل لتوسيع فترة الثقة قليلاً تعويضاً عن جهل σ.' },
        en: { q: '4. For a sample of n = 20 with unknown σ, what is Degrees of Freedom (df), and why does t-Student have heavier tails?', opts: ['df = 20, and t has thinner tails than Z', 'df = 19, and heavier tails account for extra uncertainty from using s instead of σ', 'df = 21, identical to Z', 'df = 10 because we halve n'], why: 'For one sample, df = n − 1 = 19, and heavier tails widen the interval slightly to account for estimating σ with s.' },
        ans: 1
      },
      {
        ar: { q: '5. أي العوامل التالية تجعل Margin of Error أصغر وتجعل Confidence Interval أضيق وأكثر دقة؟', opts: ['زيادة Sample Size (n) أو انخفاض Standard Deviation (σ / s)', 'رفع Confidence Level من 90% إلى 99% مع ثبات n', 'تقليل Sample Size (n) وزيادة Standard Deviation', 'لا يوجد عامل يؤثر في عرض الفترة'], why: 'زيادة n تصغّر المقام (√n)، وانخفاض الانحراف المعياري يعني تمركز البيانات حول المتوسط، وكلاهما يصغّر ME ويضيّق CI.' },
        en: { q: '5. Which changes reduce the Margin of Error and make the Confidence Interval narrower?', opts: ['Increasing Sample Size (n) or having a smaller Standard Deviation (σ / s)', 'Raising Confidence Level from 90% to 99% with fixed n', 'Decreasing Sample Size (n) while raising Standard Deviation', 'Nothing changes the width of a CI'], why: 'A smaller standard deviation (tighter data) and a larger sample size (larger √n) both reduce Margin of Error and narrow the CI.' },
        ans: 0
      },
      {
        ar: { q: '6. قياس سرعة إتمام المهمة لنفس 25 مستخدماً Before vs. After تحديث واجهة SaaS هو مثال على:', opts: ['Independent Samples بتباين معلوم', 'Dependent (Paired) Samples نطرح فيها الفروق d = x_after − x_before', 'Pooled Variance لمجموعتين منفصلتين', 'Discrete Uniform Distribution'], why: 'لأن القياس تم على نفس الأشخاص مرتين (Before vs. After)، فهي Dependent (Paired) Samples نعمل فيها على الفروق d.' },
        en: { q: '6. Measuring task completion time for the exact same 25 SaaS users Before vs. After a UI redesign is an example of:', opts: ['Independent Samples with known variance', 'Dependent (Paired) Samples using differences d = x_after − x_before', 'Pooled Variance across separate groups', 'Discrete Uniform Distribution'], why: 'Measuring the exact same subjects twice (Before vs. After) produces Dependent (Paired) Samples analyzed via d.' },
        ans: 1
      },
      {
        ar: { q: '7. عند مقارنة Independent Samples (Group A vs. Group B) بتباينين مجهولين ومختلفين، أي منهج نختار؟', opts: ['Pooled Variance (s_p²) بدمج التباينين', "Welch's t بدون دمج التباينين: SE_diff = √(s₁²/n₁ + s₂²/n₂)", 'Z-Score مع σ = 1', 'Paired t-interval'], why: 'عند عدم تساوي التباينين نستخدم Welch’s t بدون Pooling حتى لا نُشوّه تقدير الخطأ المعياري.' },
        en: { q: '7. When comparing Independent Samples (Group A vs. B) with unknown and UNEQUAL variances, which approach is correct?', opts: ['Pooled Variance (s_p²) combining both variances', "Welch's t without pooling: SE_diff = √(s₁²/n₁ + s₂²/n₂)", 'Z-Score with σ = 1', 'Paired t-interval'], why: 'With unequal unknown variances, Welch’s t keeps s₁²/n₁ and s₂²/n₂ separate without pooling.' },
        ans: 1
      },
      {
        ar: { q: '8. ما الفرق الصحيح بين دالتي Excel: =CONFIDENCE.NORM() مقابل =CONFIDENCE.T()؟', opts: ['NORM للتباين المعلوم σ (Z)، و T للتباين المجهول s (t-Student)', 'كلاهما يحسبان المتوسط الحسابي فقط', 'NORM للمجموعات المترابطة فقط و T للنسب المئوية', 'T للتباين المعلوم σ و NORM للتباين المجهول'], why: '=CONFIDENCE.NORM(alpha, sigma, n) تستخدم Z عند معرفة σ، بينما =CONFIDENCE.T(alpha, s, n) تستخدم t-Student عند جهل σ.' },
        en: { q: '8. What is the exact difference between Excel’s =CONFIDENCE.NORM() and =CONFIDENCE.T()?', opts: ['NORM is for known population σ (Z); T is for unknown σ using sample s (t-Student)', 'Both only compute the arithmetic mean', 'NORM is for paired data only; T is for percentages', 'T is for known σ and NORM is for unknown σ'], why: '=CONFIDENCE.NORM() uses the Normal Z distribution (known σ), while =CONFIDENCE.T() uses the t-Student distribution (unknown σ).' },
        ans: 0
      }
    ]
  },
  sql1: {
    submitted: false,
    answers: new Array(8).fill(null),
    questions: [
      {
        ar: { q: '1. لماذا تُصنّف لغة SQL ضمن اللغات التصريحية (Declarative)؟', opts: ['لأنك تصف النتيجة المطلوبة فقط ويتولى الـ Query Optimizer اختيار أسرع خطة تنفيذ', 'لأنها تجبرك على كتابة حلقات for يدوياً للبحث في الصفوف', 'لأنها لا تعمل إلا على جداول Excel', 'لأنها لا تحتوي على كلمات محجوزة'], why: 'في اللغات التصريحية (Declarative) مثل SQL تحدد «ماذا تريد» لا «كيف تنفذه خطوة بخطوة»، ويتولى الـ Optimizer إيجاد أسرع خطة تنفيذ.' },
        en: { q: '1. Why is SQL classified as a Declarative language?', opts: ['You specify WHAT result you want and the Query Optimizer chooses the fastest execution plan', 'It forces you to write manual for-loops over every row', 'It only works inside Excel spreadsheets', 'It has no reserved keywords'], why: 'Declarative languages like SQL let you declare the desired output while the RDBMS Query Optimizer decides how to execute it efficiently.' },
        ans: 0
      },
      {
        ar: { q: '2. في تشريح الجدول العلائقي، ماذا يمثل الصف الواحد (Single Row)؟', opts: ['حقل رأسي (Field)', 'سجل أو حالة واحدة من الكيان (Record / Entity Instance)', 'قاعدة بيانات كاملة', 'مفتاح أجنبي فقط'], why: 'الصف يمثل الكيان الأفقي في الجدول، وكل صف واحد يُسمى Record أو Entity Instance، بينما العمود هو Field.' },
        en: { q: '2. In relational table anatomy, what does a single Row represent?', opts: ['A vertical Field', 'A Record / Entity Instance (one occurrence of the entity)', 'An entire database', 'Only a Foreign Key'], why: 'A row is the horizontal entity representing one Record (Entity Instance), whereas a column is a vertical Field.' },
        ans: 1
      },
      {
        ar: { q: '3. أي مما يلي يصف الفرق الصحيح بين DELETE و TRUNCATE؟', opts: ['DELETE أمر DML يدعم WHERE و ROLLBACK؛ أما TRUNCATE فأمر DDL يفرّغ كل الصفوف دفعة واحدة دون WHERE', 'TRUNCATE يحذف صفاً واحداً فقط بينما DELETE يحذف الجدول بالكامل', 'كلاهما يحذف هيكل الجدول تماماً مثل DROP', 'DELETE أمر DCL خاص بالصلاحيات'], why: 'DELETE (DML) يحذف صفوفاً محددة بشرط WHERE ويمكن التراجع عنه، بينما TRUNCATE (DDL) يفرّغ جميع الصفوف بسرعة مع بقاء هيكل الجدول.' },
        en: { q: '3. What is the exact difference between DELETE and TRUNCATE?', opts: ['DELETE (DML) supports WHERE & ROLLBACK; TRUNCATE (DDL) wipes all rows at once without WHERE', 'TRUNCATE deletes one row while DELETE drops the whole table', 'Both erase the table structure like DROP', 'DELETE is a DCL permissions statement'], why: 'DELETE is DML (row-by-row, supports WHERE & ROLLBACK), whereas TRUNCATE is DDL (empties all rows fast while keeping the table structure).' },
        ans: 0
      },
      {
        ar: { q: '4. ما القسم المسؤول عن أوامر GRANT و REVOKE للتحكم في حقوق المستخدمين؟', opts: ['DDL', 'DML', 'DCL (Data Control Language)', 'TCL'], why: 'لغة التحكم في البيانات (DCL) تضم GRANT و REVOKE ويستخدمها عادةً مديرو قواعد البيانات (DBAs) لإدارة الصلاحيات.' },
        en: { q: '4. Which SQL sub-language contains GRANT and REVOKE for user permissions?', opts: ['DDL', 'DML', 'DCL (Data Control Language)', 'TCL'], why: 'DCL (Data Control Language) manages user rights via GRANT and REVOKE, typically handled by DBAs.' },
        ans: 2
      },
      {
        ar: { q: '5. نفّذت عملية INSERT داخل معاملة (Transaction) ثم اكتشفت خطأً قبل الحفظ النهائي. أي أمر TCL يُلغي التغيير؟', opts: ['ROLLBACK', 'COMMIT', 'TRUNCATE', 'RENAME'], why: 'أمر ROLLBACK يتراجع عن التغييرات غير المثبّتة، بينما COMMIT يحفظها نهائياً في قاعدة البيانات.' },
        en: { q: '5. You ran an INSERT inside a Transaction and spotted a mistake before saving. Which TCL statement undoes it?', opts: ['ROLLBACK', 'COMMIT', 'TRUNCATE', 'RENAME'], why: 'ROLLBACK reverts uncommitted transaction changes, whereas COMMIT permanently saves them.' },
        ans: 0
      },
      {
        ar: { q: '6. لماذا تتفوق قواعد البيانات العلائقية (RDBMS) على Spreadsheets في مشاريع الشركات الكبرى؟', opts: ['تفرض أنواع بيانات صارمة، وتحافظ على Data Consistency و Integrity، وتتعامل مع ملايين الصفوف دون Lags', 'لأنها تسمح بخلط النصوص والأرقام عشوائياً في نفس العمود', 'لأنها مخصصة لتلوين الخلايا وتنسيق الخطوط فقط', 'لأن حدها الأقصى 10,000 صف'], why: 'قواعد البيانات تحمي Data Consistency و Data Integrity عبر القيود والمفاتيح وتفرض أنواع بيانات صارمة وتتعامل بكفاءة مع ملايين السجلات.' },
        en: { q: '6. Why do Relational Databases outperform Spreadsheets for large enterprise systems?', opts: ['Strict column data types, Data Consistency & Integrity, and millions of rows without lags', 'They allow mixing random text and numbers in the same field', 'They are built purely for cell colors and formatting', 'They are capped at 10,000 rows'], why: 'RDBMS enforces strict data types, Data Consistency, and Data Integrity while scaling effortlessly to millions of rows.' },
        ans: 0
      },
      {
        ar: { q: '7. ما الفرق الصحيح بين Primary Key (PK) و Unique Key (UK)؟', opts: ['PK لا يقبل NULL ويوجد واحد فقط بالجدول (مسطّر)، بينما UK يقبل NULL ويمكن وجود أكثر من UK في الجدول', 'PK يقبل قيماً فارغة NULL بينما UK لا يقبلها', 'لا يمكن أن يتكون PK من أكثر من عمود أبداً', 'UK هو نفسه Foreign Key'], why: 'المفتاح الأساسي (PK) فريد ولا يقبل NULL أبداً (وقد يكون Composite من عدة أعمدة)، أما Unique Key فيمنع التكرار لكنه يقبل NULL ويمكن تكراره على أكثر من عمود.' },
        en: { q: '7. What is the key difference between a Primary Key (PK) and a Unique Key (UK)?', opts: ['PK forbids NULL and there is only 1 per table (underlined); UK allows NULL and a table can have multiple UKs', 'PK allows NULL values while UK forbids them', 'A PK can never be made of multiple columns', 'UK is identical to a Foreign Key'], why: 'Primary Keys are unique, NOT NULL, and 1 per table (single or composite), whereas Unique Keys allow NULLs and multiple UKs can exist on one table.' },
        ans: 0
      },
      {
        ar: { q: '8. ما الدور الأساسي للمفتاح الأجنبي (Foreign Key) في المخطط العلائقي؟', opts: ['تعريف الجدول نفسه فقط', 'ربط الجدول بمفتاح أساسي (PK) في جدول آخر لتحديد العلاقة بين الجداول وضمان سلامة المرجع', 'منع كتابة الكلمات المحجوزة في SQL', 'تلوين أعمدة جدول البيانات'], why: 'المفتاح الأجنبي (FK) يحدد العلاقة بين الجداول (لا الجداول نفسها) عبر الإشارة إلى Primary Key في جدول آخر.' },
        en: { q: '8. What is the primary role of a Foreign Key (FK) in a Relational Schema?', opts: ['Identifying a table by itself', 'Linking to a Primary Key in another table to define relationships and enforce referential integrity', 'Blocking SQL reserved keywords', 'Styling spreadsheet headers'], why: 'A Foreign Key identifies the relationship between tables—not the tables themselves—by referencing a Primary Key in another table.' },
        ans: 1
      }
    ]
  }
};

/* =========================================
   SQL MODULE 01 INTERACTIVE KEYS & RELATIONSHIP SIMULATOR
========================================= */
const SQL_SIM_PRESETS = {
  '1n': {
    card: '1:N',
    tables: [
      {
        id: 'customers',
        tag: 'Parent (1)',
        cols: [
          { name: 'customer_id', type: 'INT', role: 'pk' },
          { name: 'full_name', type: 'VARCHAR(100)', role: 'none' },
          { name: 'email', type: 'VARCHAR(120)', role: 'uk' },
          { name: 'city', type: 'VARCHAR(60)', role: 'none' }
        ]
      },
      {
        id: 'orders',
        tag: 'Child (N)',
        cols: [
          { name: 'order_id', type: 'INT', role: 'pk' },
          { name: 'customer_id', type: 'INT', role: 'fk' },
          { name: 'order_date', type: 'DATE', role: 'none' },
          { name: 'total_amount', type: 'DECIMAL(10,2)', role: 'none' }
        ]
      },
      {
        id: 'payments',
        tag: 'Child (N)',
        cols: [
          { name: 'payment_id', type: 'INT', role: 'pk' },
          { name: 'order_id', type: 'INT', role: 'fk' },
          { name: 'method', type: 'VARCHAR(30)', role: 'none' },
          { name: 'receipt_code', type: 'VARCHAR(40)', role: 'uk' }
        ]
      }
    ],
    links: [
      { fromTable: 'orders', fromCol: 'customer_id', toTable: 'customers', toCol: 'customer_id', card: '1:N' },
      { fromTable: 'payments', fromCol: 'order_id', toTable: 'orders', toCol: 'order_id', card: '1:N' }
    ]
  },
  'mn': {
    card: '1:N',
    tables: [
      {
        id: 'orders',
        tag: 'Entity (1)',
        cols: [
          { name: 'order_id', type: 'INT', role: 'pk' },
          { name: 'order_date', type: 'DATE', role: 'none' },
          { name: 'status', type: 'VARCHAR(20)', role: 'none' }
        ]
      },
      {
        id: 'order_items',
        tag: 'Bridge (Composite PK)',
        cols: [
          { name: 'order_id', type: 'INT', role: 'pkfk' },
          { name: 'product_id', type: 'INT', role: 'pkfk' },
          { name: 'quantity', type: 'INT', role: 'none' },
          { name: 'unit_price', type: 'DECIMAL(8,2)', role: 'none' }
        ]
      },
      {
        id: 'products',
        tag: 'Entity (1)',
        cols: [
          { name: 'product_id', type: 'INT', role: 'pk' },
          { name: 'sku_code', type: 'VARCHAR(40)', role: 'uk' },
          { name: 'product_name', type: 'VARCHAR(100)', role: 'none' }
        ]
      }
    ],
    links: [
      { fromTable: 'order_items', fromCol: 'order_id', toTable: 'orders', toCol: 'order_id', card: '1:N' },
      { fromTable: 'order_items', fromCol: 'product_id', toTable: 'products', toCol: 'product_id', card: '1:N' }
    ]
  },
  '11': {
    card: '1:1',
    tables: [
      {
        id: 'employees',
        tag: 'Parent (1)',
        cols: [
          { name: 'emp_id', type: 'INT', role: 'pk' },
          { name: 'work_email', type: 'VARCHAR(120)', role: 'uk' },
          { name: 'national_id', type: 'VARCHAR(20)', role: 'uk' },
          { name: 'dept_id', type: 'INT', role: 'fk' }
        ]
      },
      {
        id: 'payroll_profiles',
        tag: 'Strict 1:1',
        cols: [
          { name: 'emp_id', type: 'INT', role: 'pkfk' },
          { name: 'bank_iban', type: 'VARCHAR(34)', role: 'uk' },
          { name: 'base_salary', type: 'DECIMAL(10,2)', role: 'none' }
        ]
      },
      {
        id: 'departments',
        tag: 'Lookup (1)',
        cols: [
          { name: 'dept_id', type: 'INT', role: 'pk' },
          { name: 'dept_name', type: 'VARCHAR(60)', role: 'uk' },
          { name: 'location', type: 'VARCHAR(60)', role: 'none' }
        ]
      }
    ],
    links: [
      { fromTable: 'payroll_profiles', fromCol: 'emp_id', toTable: 'employees', toCol: 'emp_id', card: '1:1' },
      { fromTable: 'employees', fromCol: 'dept_id', toTable: 'departments', toCol: 'dept_id', card: '1:N' }
    ]
  },
  'sandbox': {
    card: '1:N',
    tables: [
      {
        id: 'students',
        tag: 'Table A',
        cols: [
          { name: 'student_id', type: 'INT', role: 'pk' },
          { name: 'student_name', type: 'VARCHAR(90)', role: 'none' },
          { name: 'email', type: 'VARCHAR(120)', role: 'uk' }
        ]
      },
      {
        id: 'enrollments',
        tag: 'Table B',
        cols: [
          { name: 'enroll_id', type: 'INT', role: 'pk' },
          { name: 'student_id', type: 'INT', role: 'fk' },
          { name: 'course_id', type: 'INT', role: 'fk' },
          { name: 'grade', type: 'VARCHAR(5)', role: 'none' }
        ]
      },
      {
        id: 'courses',
        tag: 'Table C',
        cols: [
          { name: 'course_id', type: 'INT', role: 'pk' },
          { name: 'course_code', type: 'VARCHAR(20)', role: 'uk' },
          { name: 'title', type: 'VARCHAR(100)', role: 'none' }
        ]
      }
    ],
    links: [
      { fromTable: 'enrollments', fromCol: 'student_id', toTable: 'students', toCol: 'student_id', card: '1:N' }
    ]
  }
};

const SQL_ROLE_CYCLE = ['none', 'pk', 'fk', 'uk', 'pkfk'];
const SQL_CARD_CYCLE = ['1:N', '1:1', 'N:1'];
let sqlSimState = {
  preset: '1n',
  tables: [],
  links: [],
  connectMode: false,
  pendingFk: null,
  cardinality: '1:N',
  statusKind: 'info',
  statusAr: '',
  statusEn: ''
};

function cloneSqlPreset(key) {
  const p = SQL_SIM_PRESETS[key] || SQL_SIM_PRESETS['1n'];
  return {
    tables: p.tables.map(t => ({ ...t, cols: t.cols.map(c => ({ ...c })) })),
    links: p.links.map(l => ({ ...l })),
    card: p.card
  };
}

function setSqlSimStatus(kind, arMsg, enMsg) {
  sqlSimState.statusKind = kind;
  sqlSimState.statusAr = arMsg;
  sqlSimState.statusEn = enMsg;
  const el = document.getElementById('sqlSimStatus');
  if (!el) return;
  el.className = `sql-sim-status ${kind}`;
  el.textContent = currentLang === 'ar' ? arMsg : enMsg;
}

function setSqlSimPreset(key) {
  const data = cloneSqlPreset(key);
  sqlSimState.preset = key;
  sqlSimState.tables = data.tables;
  sqlSimState.links = data.links;
  sqlSimState.cardinality = data.card;
  sqlSimState.connectMode = false;
  sqlSimState.pendingFk = null;
  ['1n', 'mn', '11', 'sandbox'].forEach(k => {
    const btn = document.getElementById('sqlPreset-' + k);
    if (btn) btn.classList.toggle('active', k === key);
  });
  if (key === '1n') {
    setSqlSimStatus('info',
      'سيناريو 1:N — لاحظ التسطير المتصل تحت customer_id (PK) وارتباطه بخط علاقة 1:N مع customer_id المسطّر بخط متقطع (FK) في جدول orders.',
      '1:N Preset — Solid underline marks PK (customer_id), linked via a 1:N Crow’s Foot curve to the dashed-underlined FK in orders.');
  } else if (key === 'mn') {
    setSqlSimStatus('info',
      'سيناريو M:N + Composite PK — الجدول الوسيط order_items يحمل زوجاً فريداً مسطّراً معاً (order_id, product_id) كمفتاح أساسي مركب ومفتاحين أجنبيين في آن واحد.',
      'M:N + Composite PK — Bridge table order_items underlines both (order_id, product_id) together as a unique Composite PK + dual Foreign Keys.');
  } else if (key === '11') {
    setSqlSimStatus('info',
      'سيناريو 1:1 + Multiple Unique Keys — جدول employees يحتوي على أكثر من Unique Key (work_email و national_id) وكل منهما يقبل NULL.',
      '1:1 + Multiple UKs — Notice employees defines two Unique Keys (work_email & national_id), both preventing duplicates while allowing NULL.');
  } else {
    setSqlSimStatus('info',
      'وضع البناء الحر: اضغط على أي عمود لتبديل دوره (PK/FK/UK)، أو فعّل «ربط FK → PK» لوصل enrollments.course_id بـ courses.course_id!',
      'Sandbox Mode: Click any column to cycle PK/FK/UK underline, or toggle "Connect FK → PK" to link enrollments.course_id to courses.course_id!');
  }
  renderSqlSimulator();
}

function resetSqlSim() {
  setSqlSimPreset(sqlSimState.preset);
}

function toggleSqlConnectMode() {
  sqlSimState.connectMode = !sqlSimState.connectMode;
  sqlSimState.pendingFk = null;
  const btn = document.getElementById('sqlSimConnectBtn');
  if (btn) btn.setAttribute('aria-pressed', sqlSimState.connectMode ? 'true' : 'false');
  if (sqlSimState.connectMode) {
    setSqlSimStatus('info',
      'وضع الربط مُفعّل: الخطوة 1 — اضغط على عمود Foreign Key (FK) أولاً، ثم الخطوة 2 — اضغط على Primary Key (PK) في جدول آخر.',
      'Connect Mode ON: Step 1 — Click a Foreign Key (FK) column first, then Step 2 — click a Primary Key (PK) in another table.');
  } else {
    setSqlSimStatus('info',
      'تم إيقاف وضع الربط. يمكنك الآن الضغط على أي عمود لتبديل نوع المفتاح والتسطير.',
      'Connect Mode OFF. Click any column to cycle its key role and underline.');
  }
  renderSqlSimulator();
}

function cycleSqlCardinality() {
  const idx = SQL_CARD_CYCLE.indexOf(sqlSimState.cardinality);
  sqlSimState.cardinality = SQL_CARD_CYCLE[(idx + 1) % SQL_CARD_CYCLE.length];
  renderSqlSimulator();
}

function removeSqlLink(idx) {
  sqlSimState.links.splice(idx, 1);
  setSqlSimStatus('info', 'تم حذف خط العلاقة المحدد وتحديث كود SQL DDL.', 'Selected relationship link removed and SQL DDL updated.');
  renderSqlSimulator();
}

function handleSqlColClick(tableId, colName) {
  const tbl = sqlSimState.tables.find(t => t.id === tableId);
  if (!tbl) return;
  const col = tbl.cols.find(c => c.name === colName);
  if (!col) return;

  if (sqlSimState.connectMode) {
    if (!sqlSimState.pendingFk) {
      if (col.role !== 'fk' && col.role !== 'pkfk') {
        setSqlSimStatus('err',
          `العمود ${tableId}.${colName} ليس Foreign Key! اختر عموداً يحمل شارة FK (أو أوقف وضع الربط وحوّله إلى FK أولاً).`,
          `${tableId}.${colName} is not a Foreign Key! Pick an FK column (or turn off Connect Mode to set it as FK first).`);
        return;
      }
      sqlSimState.pendingFk = { tableId, colName };
      setSqlSimStatus('info',
        `تم تحديد المفتاح الأجنبي ${tableId}.${colName} (FK). الآن اضغط على عمود Primary Key (PK) في جدول آخر لإتمام الربط (${sqlSimState.cardinality}).`,
        `Selected FK ${tableId}.${colName}. Now click a Primary Key (PK) column in another table to connect (${sqlSimState.cardinality}).`);
      renderSqlSimulator();
      return;
    }

    const src = sqlSimState.pendingFk;
    if (src.tableId === tableId) {
      sqlSimState.pendingFk = null;
      setSqlSimStatus('err', 'اختر جدولاً مختلفاً لربط المفتاح الأجنبي (FK) بمفتاحه الأساسي (PK).', 'Select a different table to link the Foreign Key to a Primary Key.');
      renderSqlSimulator();
      return;
    }
    if (col.role !== 'pk' && col.role !== 'pkfk') {
      setSqlSimStatus('err',
        `العمود الهدف ${tableId}.${colName} يجب أن يكون Primary Key (PK) مسطّراً!`,
        `Target column ${tableId}.${colName} must be an underlined Primary Key (PK)!`);
      return;
    }

    const dup = sqlSimState.links.findIndex(l =>
      l.fromTable === src.tableId && l.fromCol === src.colName && l.toTable === tableId && l.toCol === colName
    );
    if (dup >= 0) {
      sqlSimState.links[dup].card = sqlSimState.cardinality;
    } else {
      sqlSimState.links.push({
        fromTable: src.tableId,
        fromCol: src.colName,
        toTable: tableId,
        toCol: colName,
        card: sqlSimState.cardinality
      });
    }
    sqlSimState.pendingFk = null;
    setSqlSimStatus('ok',
      `تم الربط بنجاح: ${src.tableId}.${src.colName} (FK) → ${tableId}.${colName} (PK) بعلاقة ${sqlSimState.cardinality}!`,
      `Connected: ${src.tableId}.${src.colName} (FK) → ${tableId}.${colName} (PK) with ${sqlSimState.cardinality} cardinality!`);
    renderSqlSimulator();
    return;
  }

  const nextIdx = (SQL_ROLE_CYCLE.indexOf(col.role) + 1) % SQL_ROLE_CYCLE.length;
  col.role = SQL_ROLE_CYCLE[nextIdx];
  sqlSimState.links = sqlSimState.links.filter(l => {
    const ft = sqlSimState.tables.find(t => t.id === l.fromTable);
    const fc = ft && ft.cols.find(c => c.name === l.fromCol);
    const tt = sqlSimState.tables.find(t => t.id === l.toTable);
    const tc = tt && tt.cols.find(c => c.name === l.toCol);
    return fc && (fc.role === 'fk' || fc.role === 'pkfk') && tc && (tc.role === 'pk' || tc.role === 'pkfk');
  });
  const roleLabels = {
    none: ['عمود عادي (Attribute)', 'Regular Column'],
    pk: ['Primary Key — مسطّر بخط متصل (Unique + NOT NULL)', 'Primary Key — Solid underline (Unique + NOT NULL)'],
    fk: ['Foreign Key — مسطّر بخط متقطع (للربط بـ PK)', 'Foreign Key — Dashed underline (links to PK)'],
    uk: ['Unique Key — يمنع التكرار ويسمح بـ NULL', 'Unique Key — No duplicates, NULL allowed'],
    pkfk: ['Composite PK + FK — تسطير مزدوج للجدول الوسيط', 'Composite PK + FK — Double underline for bridge/1:1 tables']
  };
  setSqlSimStatus('info',
    `${tableId}.${colName} → ${roleLabels[col.role][0]}`,
    `${tableId}.${colName} → ${roleLabels[col.role][1]}`);
  renderSqlSimulator();
}

function runSqlIntegrityTest(testType) {
  if (testType === 'dup_pk') {
    setSqlSimStatus('err',
      'رفض القيد [PRIMARY KEY VIOLATION]: لا يمكن إدخال قيمة مكررة في المفتاح الأساسي — يجب أن يكون كل PK (أو زوج Composite PK) فريداً 100%.',
      'REJECTED [PRIMARY KEY VIOLATION]: Duplicate PK value blocked — every Primary Key (or Composite PK pair) must be strictly unique.');
  } else if (testType === 'null_pk') {
    setSqlSimStatus('err',
      'رفض القيد [NOT NULL VIOLATION]: المفتاح الأساسي (Primary Key) لا يقبل قيماً فارغة NULL أبداً لأنه معرّف الصف الوحيد.',
      'REJECTED [NOT NULL VIOLATION]: Primary Key columns can NEVER contain NULL values.');
  } else if (testType === 'null_uk') {
    setSqlSimStatus('ok',
      'تم القبول [UNIQUE KEY OK]: المفتاح الفريد (Unique Key) يمنع تكرار القيم غير الفارغة، لكنه يسمح بوجود NULL بالتأكيد!',
      'ACCEPTED [UNIQUE KEY OK]: Unique Keys block duplicate values, but NULL values are allowed!');
  } else if (testType === 'orphan_fk') {
    setSqlSimStatus('err',
      'رفض القيد [FOREIGN KEY / REFERENTIAL INTEGRITY]: لا يمكن إدخال customer_id = 999 في جدول orders لأن هذا المفتاح غير موجود في Primary Key جدول customers!',
      'REJECTED [REFERENTIAL INTEGRITY]: Cannot insert FK = 999 because no matching Primary Key exists in the parent table!');
  }
}

function buildSqlSimDdl() {
  const blocks = sqlSimState.tables.map(tbl => {
    const pks = tbl.cols.filter(c => c.role === 'pk' || c.role === 'pkfk').map(c => c.name);
    const fks = sqlSimState.links.filter(l => l.fromTable === tbl.id);
    const colLines = tbl.cols.map(c => {
      let line = `  ${c.name.padEnd(14, ' ')} ${c.type}`;
      if (c.role === 'pk' || c.role === 'pkfk') line += ' NOT NULL';
      if (c.role === 'uk') line += ' UNIQUE';
      return line;
    });
    if (pks.length > 0) {
      colLines.push(`  PRIMARY KEY (${pks.join(', ')})`);
    }
    fks.forEach(l => {
      colLines.push(`  FOREIGN KEY (${l.fromCol}) REFERENCES ${l.toTable}(${l.toCol})`);
    });
    return `CREATE TABLE ${tbl.id} (\n${colLines.join(',\n')}\n);`;
  });
  return blocks.join('\n\n');
}

function drawSqlSimLines() {
  const stage = document.getElementById('sqlSimStage');
  const svg = document.getElementById('sqlSimSvg');
  if (!stage || !svg) return;

  const stageRect = stage.getBoundingClientRect();
  if (stageRect.width < 10 || stageRect.height < 10) return;

  const w = stage.scrollWidth;
  const h = stage.scrollHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.style.width = w + 'px';
  svg.style.height = h + 'px';

  const scrollL = stage.scrollLeft || 0;
  const scrollT = stage.scrollTop || 0;
  const colors = ['#0F766E', '#2563EB', '#D97706', '#7C3AED'];
  let paths = '';

  sqlSimState.links.forEach((link, idx) => {
    const fromEl = stage.querySelector(`[data-sqltbl="${link.fromTable}"][data-sqlcol="${link.fromCol}"]`);
    const toEl = stage.querySelector(`[data-sqltbl="${link.toTable}"][data-sqlcol="${link.toCol}"]`);
    if (!fromEl || !toEl) return;

    const fr = fromEl.getBoundingClientRect();
    const tr = toEl.getBoundingClientRect();
    const fromLeft = fr.left - stageRect.left + scrollL;
    const fromRight = fr.right - stageRect.left + scrollL;
    const fromY = fr.top - stageRect.top + scrollT + fr.height / 2;
    const toLeft = tr.left - stageRect.left + scrollL;
    const toRight = tr.right - stageRect.left + scrollL;
    const toY = tr.top - stageRect.top + scrollT + tr.height / 2;

    const fkIsRight = fromLeft >= toRight - 10;
    const x1 = fkIsRight ? fromLeft : fromRight;
    const x2 = fkIsRight ? toRight : toLeft;
    const dx = Math.max(Math.abs(x2 - x1) * 0.55, 36);
    const c1x = fkIsRight ? x1 - dx : x1 + dx;
    const c2x = fkIsRight ? x2 + dx : x2 - dx;
    const color = colors[idx % colors.length];

    paths += `<path d="M ${x1} ${fromY} C ${c1x} ${fromY}, ${c2x} ${toY}, ${x2} ${toY}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;

    const fkDir = fkIsRight ? -1 : 1;
    if (link.card === '1:1') {
      paths += `<line x1="${x1 + fkDir * 7}" y1="${fromY - 6}" x2="${x1 + fkDir * 7}" y2="${fromY + 6}" stroke="${color}" stroke-width="2.2"/>`;
    } else {
      paths += `<line x1="${x1 + fkDir * 11}" y1="${fromY}" x2="${x1}" y2="${fromY - 6}" stroke="${color}" stroke-width="2"/>`;
      paths += `<line x1="${x1 + fkDir * 11}" y1="${fromY}" x2="${x1}" y2="${fromY + 6}" stroke="${color}" stroke-width="2"/>`;
    }
    const pkDir = fkIsRight ? 1 : -1;
    paths += `<line x1="${x2 + pkDir * 7}" y1="${toY - 6}" x2="${x2 + pkDir * 7}" y2="${toY + 6}" stroke="${color}" stroke-width="2.4"/>`;
    paths += `<circle cx="${x2}" cy="${toY}" r="3.5" fill="${color}"/>`;

    const mx = (x1 + x2) / 2;
    const my = (fromY + toY) / 2 - (idx % 2 === 0 ? 10 : -14);
    paths += `<rect x="${mx - 18}" y="${my - 9}" width="36" height="17" rx="5" fill="#0F172A" stroke="${color}" stroke-width="1.3"/>`;
    paths += `<text x="${mx}" y="${my + 3}" fill="#F8FAFC" font-family="IBM Plex Mono" font-size="8.5" font-weight="800" text-anchor="middle">${link.card}</text>`;
  });

  svg.innerHTML = paths;
}

function renderSqlSimulator() {
  const grid = document.getElementById('sqlSimGrid');
  if (!grid) return;

  const cardBtn = document.getElementById('sqlSimCardBtn');
  if (cardBtn) {
    cardBtn.textContent = currentLang === 'ar'
      ? `التعددية: ${sqlSimState.cardinality}`
      : `Cardinality: ${sqlSimState.cardinality}`;
  }
  const connBtn = document.getElementById('sqlSimConnectBtn');
  if (connBtn) {
    connBtn.textContent = sqlSimState.connectMode
      ? (currentLang === 'ar' ? 'إيقاف وضع الربط ✓' : 'Connecting FK → PK ✓')
      : (currentLang === 'ar' ? 'ربط FK → PK' : 'Connect FK → PK');
  }

  const cards = sqlSimState.tables.map(tbl => {
    const rows = tbl.cols.map(col => {
      const cls = col.role === 'pk'
        ? 'pk-underline'
        : col.role === 'fk'
          ? 'fk-underline'
          : col.role === 'pkfk'
            ? 'pkfk-underline'
            : '';
      const tags = [];
      if (col.role === 'pk' || col.role === 'pkfk') tags.push('<span class="ktag ktag-pk">PK</span>');
      if (col.role === 'fk' || col.role === 'pkfk') tags.push('<span class="ktag ktag-fk">FK</span>');
      if (col.role === 'uk') tags.push('<span class="ktag ktag-uk">UK</span>');
      const isPending = sqlSimState.pendingFk && sqlSimState.pendingFk.tableId === tbl.id && sqlSimState.pendingFk.colName === col.name;
      const isLinked = sqlSimState.links.some(l =>
        (l.fromTable === tbl.id && l.fromCol === col.name) || (l.toTable === tbl.id && l.toCol === col.name)
      );
      return `<button type="button" class="sql-col-btn ${isPending ? 'is-selected' : (isLinked ? 'is-linked' : '')}" data-sqltbl="${tbl.id}" data-sqlcol="${col.name}" onclick="handleSqlColClick('${tbl.id}', '${col.name}')">
        <span class="sql-col-name ${cls}">${col.name}</span>
        <span class="sql-key-tags">${tags.join('')}<span class="text-[0.66rem] text-[#64748B]">${col.type}</span></span>
      </button>`;
    }).join('');
    return `<div class="sql-tbl-card">
      <div class="sql-tbl-head"><span>${tbl.id}</span><span class="sql-tbl-badge">${tbl.tag}</span></div>
      <div>${rows}</div>
    </div>`;
  });
  grid.innerHTML = cards.join('');

  const ddlEl = document.getElementById('sqlSimDdlOutput');
  if (ddlEl) ddlEl.textContent = buildSqlSimDdl();

  const linksEl = document.getElementById('sqlSimLinksList');
  if (linksEl) {
    if (sqlSimState.links.length === 0) {
      linksEl.textContent = currentLang === 'ar'
        ? 'لا توجد علاقات حالياً — فعّل «ربط FK → PK» لإنشاء علاقة.'
        : 'No active relationships — toggle "Connect FK → PK" to link tables.';
    } else {
      linksEl.innerHTML = sqlSimState.links.map((l, i) =>
        `<div class="flex items-center justify-between gap-2 py-1 border-b border-[#E2E8F0] mono text-[0.72rem]" dir="ltr">
          <span><strong>${l.fromTable}.${l.fromCol}</strong> (FK) &rarr; <strong>${l.toTable}.${l.toCol}</strong> (PK) [${l.card}]</span>
          <button type="button" class="text-[#DC2626] font-bold bg-transparent border-0 cursor-pointer" onclick="removeSqlLink(${i})" aria-label="Remove link">&times;</button>
        </div>`
      ).join('');
    }
  }

  const statusEl = document.getElementById('sqlSimStatus');
  if (statusEl && (sqlSimState.statusAr || sqlSimState.statusEn)) {
    statusEl.className = `sql-sim-status ${sqlSimState.statusKind}`;
    statusEl.textContent = currentLang === 'ar' ? sqlSimState.statusAr : sqlSimState.statusEn;
  }

  if (typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(drawSqlSimLines);
  } else {
    drawSqlSimLines();
  }
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('resize', drawSqlSimLines, { passive: true });
}

function renderExam(modKey) {
  const ex = examsStore[modKey];
  const container = document.getElementById(modKey + 'ExamContainer');
  container.innerHTML = '';
  ex.questions.forEach((item, qi) => {
    const c = item[currentLang];
    let optsHtml = '';
    c.opts.forEach((opt, oi) => {
      const isSel = ex.answers[qi] === oi && !ex.submitted;
      optsHtml += `<button type="button" class="ex-opt ${isSel ? 'selected' : ''}" aria-pressed="${isSel ? 'true' : 'false'}" data-mod="${modKey}" data-q="${qi}" data-o="${oi}" onclick="pickExamOpt('${modKey}', ${qi}, ${oi}, this)"><span>${opt}</span></button>`;
    });
    container.innerHTML += `
      <div class="exam-q-block">
        <div class="font-extrabold text-[#0F172A] text-[0.95rem] leading-snug">${c.q}</div>
        <div class="exam-opts-grid">${optsHtml}</div>
        <div id="${modKey}-fb-${qi}" class="hidden mt-3 px-3 py-2 rounded-lg text-[0.86rem] font-bold flex items-start gap-2"></div>
      </div>
    `;
  });
  const count = ex.answers.filter(x => x !== null).length;
  document.getElementById(modKey + 'ExamCounter').textContent = (currentLang === 'ar')
    ? `تمت الإجابة: ${count} / ${ex.questions.length}`
    : `Answered: ${count} / ${ex.questions.length}`;
  saveExamsProgress();
}

function pickExamOpt(modKey, qi, oi, btn) {
  const ex = examsStore[modKey];
  if (ex.submitted) return;
  ex.answers[qi] = oi;
  document.querySelectorAll(`.ex-opt[data-mod="${modKey}"][data-q="${qi}"]`).forEach(b => {
    b.classList.remove('selected');
    b.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('selected');
  btn.setAttribute('aria-pressed', 'true');
  const count = ex.answers.filter(x => x !== null).length;
  document.getElementById(modKey + 'ExamCounter').textContent = (currentLang === 'ar')
    ? `تمت الإجابة: ${count} / ${ex.questions.length}`
    : `Answered: ${count} / ${ex.questions.length}`;
  saveExamsProgress();
}

function submitExam(modKey, silent = false) {
  const ex = examsStore[modKey];
  ex.submitted = true;
  let score = 0;
  ex.questions.forEach((item, qi) => {
    const c = item[currentLang];
    const btns = document.querySelectorAll(`.ex-opt[data-mod="${modKey}"][data-q="${qi}"]`);
    const fb = document.getElementById(`${modKey}-fb-${qi}`);
    btns.forEach((b, oi) => {
      b.disabled = true;
      b.classList.remove('selected');
      if (oi === item.ans) b.classList.add('correct');
      else if (oi === ex.answers[qi]) b.classList.add('wrong');
    });
    fb.classList.remove('hidden');
    if (ex.answers[qi] === item.ans) {
      score++;
      fb.style.color = '#065F46';
      fb.style.backgroundColor = '#ECFDF5';
      fb.style.border = '1px solid #A7F3D0';
      fb.innerHTML = `${SVG_CHECK_CIRCLE}<span>${(currentLang === 'ar' ? 'إجابة صحيحة — ' : 'Correct — ') + c.why}</span>`;
    } else {
      fb.style.color = '#9F1239';
      fb.style.backgroundColor = '#FFF1F2';
      fb.style.border = '1px solid #FECDD3';
      fb.innerHTML = `${SVG_X_CIRCLE}<span>${(currentLang === 'ar' ? 'إجابة غير صحيحة — ' : 'Incorrect — ') + c.why}</span>`;
    }
  });

  const banner = document.getElementById(modKey + 'ExamBanner');
  banner.classList.remove('hidden');
  banner.style.display = 'block';
  document.getElementById(modKey + 'ExamScore').textContent = `${score} / ${ex.questions.length}`;
  const passMark = Math.ceil(ex.questions.length * 0.75);
  document.getElementById(modKey + 'ExamMsg').textContent = (currentLang === 'ar')
    ? (score >= passMark ? 'ممتاز! أتقنت مفاهيم هذه الوحدة بالكامل.' : 'راجع الشرح بالأعلى ثم أعد المحاولة.')
    : (score >= passMark ? 'Excellent! You mastered this module.' : 'Review the explanations above and retry.');

  if (!silent) {
    saveExamsProgress();
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    banner.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  }
}

function resetExam(modKey) {
  const ex = examsStore[modKey];
  ex.submitted = false;
  for (let i = 0; i < ex.answers.length; i++) ex.answers[i] = null;
  const banner = document.getElementById(modKey + 'ExamBanner');
  banner.classList.add('hidden');
  banner.style.display = 'none';
  saveExamsProgress();
  renderExam(modKey);
}

/* =========================================
   LANGUAGE & THEME SWITCHERS
========================================= */
function updateThemeToggleLabel() {
  const isPaper = document.body.classList.contains('day-paper-mode');
  const btn = document.getElementById('eyeCareBtn');
  const label = currentLang === 'ar'
    ? (isPaper ? 'التبديل للوضع الداكن' : 'التبديل للوضع النهاري')
    : (isPaper ? 'Switch to Dark Studio' : 'Switch to Warm Paper');
  if (btn) {
    btn.setAttribute('aria-pressed', isPaper ? 'true' : 'false');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
  const langBtn = document.getElementById('langToggleBtn');
  const langLabel = document.getElementById('langLabel');
  const nextLangText = currentLang === 'ar' ? 'EN' : 'ع';
  const nextLangTitle = currentLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
  if (langLabel) langLabel.textContent = nextLangText;
  if (langBtn) {
    langBtn.setAttribute('aria-label', nextLangTitle);
    langBtn.setAttribute('title', nextLangTitle);
  }
}

function applyLanguage(nextLang, opts = {}) {
  currentLang = (nextLang === 'en') ? 'en' : 'ar';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';

  const dict = i18n[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  renderDirectoryCards();
  if (activeModuleId) {
    ensureModuleRendered(activeModuleId);
  }
  updateThemeToggleLabel();
  syncBilingualControls();
  if (!opts.skipSave) saveUserPrefs();
}

function toggleLanguage() {
  applyLanguage((currentLang === 'ar') ? 'en' : 'ar');
}

function toggleEyeCare(forcePaper) {
  const nextPaper = typeof forcePaper === 'boolean'
    ? forcePaper
    : !document.body.classList.contains('day-paper-mode');
  document.body.classList.toggle('day-paper-mode', nextPaper);
  updateThemeToggleLabel();
  if (typeof ambientCanvasCtrl !== 'undefined') ambientCanvasCtrl.refreshTheme();
  if (typeof aiTutorCtrl !== 'undefined') aiTutorCtrl.syncTheme();
  saveUserPrefs();
}

function syncBilingualControls() {
  const dict = i18n[currentLang];
  const btt = document.getElementById('backToTopBtn');
  if (btt && dict.backToTop) {
    btt.setAttribute('aria-label', dict.backToTop);
    btt.setAttribute('title', dict.backToTop);
  }
  const ambBtn = document.getElementById('ambientToggleBtn');
  if (ambBtn && dict.ambientBg) {
    ambBtn.setAttribute('aria-label', dict.ambientBg);
    ambBtn.setAttribute('title', dict.ambientBg);
  }
  const fab = document.getElementById('aiTutorFab');
  if (fab && dict.tutorFab) {
    fab.setAttribute('aria-label', dict.tutorFab);
    fab.setAttribute('title', dict.tutorFab);
  }
  const closeBtn = document.getElementById('aiTutorCloseBtn');
  if (closeBtn && dict.tutorClose) {
    closeBtn.setAttribute('aria-label', dict.tutorClose);
    closeBtn.setAttribute('title', dict.tutorClose);
  }
  if (typeof aiTutorCtrl !== 'undefined') aiTutorCtrl.syncLanguage();
}

/* =========================================
   BACK-TO-TOP FLOATING BUTTON + PROGRESS RING
========================================= */
const BTT_CIRCUMFERENCE = 2 * Math.PI * 20;

function updateBackToTopUI() {
  const btn = document.getElementById('backToTopBtn');
  const ring = document.getElementById('backToTopRing');
  if (!btn || !ring) return;

  const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight = Math.max(
    document.documentElement.scrollHeight || 0,
    document.body ? (document.body.scrollHeight || 0) : 0
  );
  const winHeight = window.innerHeight || 1;
  const maxScroll = Math.max(docHeight - winHeight, 1);
  const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

  ring.setAttribute('stroke-dasharray', BTT_CIRCUMFERENCE.toFixed(2));
  ring.setAttribute('stroke-dashoffset', (BTT_CIRCUMFERENCE * (1 - progress)).toFixed(2));

  const shouldShow = scrollY > 360;
  btn.classList.toggle('visible', shouldShow);
  if (shouldShow) {
    btn.removeAttribute('aria-hidden');
    btn.setAttribute('tabindex', '0');
  } else {
    btn.setAttribute('aria-hidden', 'true');
    btn.setAttribute('tabindex', '-1');
  }
}

if (typeof window.addEventListener === 'function') {
  window.addEventListener('scroll', updateBackToTopUI, { passive: true });
  window.addEventListener('resize', updateBackToTopUI, { passive: true });
}

/* =========================================
   TRACK-AWARE INTERACTIVE AMBIENT CANVAS
   (Subtle Cursor Spotlight • Zero Idle CPU)
========================================= */
const TRACK_SYMBOL_POOLS = {
  statistics: ['x', 'y', 'z', 'Σ', 'μ', 'σ', 'x̄', 's²', 'r', 'n - 1', '1 - α', 'α/2', 'CI', 't(df)', 'ME', 's_p²', 'σ/√n'],
  excel: ['=XLOOKUP()', '=SUMIFS()', '=CORREL()', '=STDEV.S()', '=AVERAGE()', '=MEDIAN()', '=INDEX()', '=IFERROR()', '=COUNTIFS()', '=VLOOKUP()', '=SKEW()', '=VAR.S()'],
  sql: ['SELECT', 'FROM', 'LEFT JOIN', 'GROUP BY', 'HAVING', 'WHERE', 'ORDER BY', 'OVER()', 'WITH CTE', 'DISTINCT', 'COUNT(*)', 'COALESCE()'],
  cleaning: ['TRIM()', 'ISNULL', 'DEDUP', 'CAST()', 'REGEX', 'NaN', 'UTF-8', 'CLEAN()', 'NORMALIZE', 'OUTLIER', 'IMPUTE', 'SCHEMA']
};

const ambientCanvasCtrl = (() => {
  const canvas = document.getElementById('ambientTrackCanvas');
  const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;

  let enabled = true;
  let activeTrack = 'excel';
  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };
  const SPOTLIGHT_RADIUS = 220;
  const MAX_DISPLACE = 14;
  const LINE_LINK_DIST = 195;

  function isReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isTouchOnlyDevice() {
    if (!window.matchMedia) return false;
    return window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(any-pointer: fine)').matches;
  }

  function seededRand(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function buildNodes() {
    if (!width || !height) return;
    const pool = TRACK_SYMBOL_POOLS[activeTrack] || TRACK_SYMBOL_POOLS.statistics;
    const cols = width >= 1100 ? 6 : (width >= 700 ? 5 : 4);
    const rows = height >= 760 ? 6 : 5;
    const cellW = width / cols;
    const cellH = height / rows;
    const nextNodes = [];
    let idx = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jx = 0.22 + seededRand(idx * 3 + 1) * 0.56;
        const jy = 0.22 + seededRand(idx * 3 + 2) * 0.56;
        const baseX = (c + jx) * cellW;
        const baseY = (r + jy) * cellH;
        const size = 12 + Math.round(seededRand(idx * 3 + 3) * 3);
        const prev = nodes[idx];
        nextNodes.push({
          text: pool[idx % pool.length],
          baseX,
          baseY,
          size,
          glow: prev ? prev.glow * 0.5 : 0,
          dx: prev ? prev.dx * 0.5 : 0,
          dy: prev ? prev.dy * 0.5 : 0
        });
        idx++;
      }
    }
    nodes = nextNodes;
  }

  function resize() {
    if (!canvas || !ctx) return;
    width = window.innerWidth || 1440;
    height = window.innerHeight || 900;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
    requestRender();
  }

  function drawFrame(stepPhysics) {
    if (!ctx) return false;
    ctx.clearRect(0, 0, width, height);
    if (!enabled) return false;

    const isPaper = document.body.classList.contains('day-paper-mode');
    const reduced = isReducedMotion();
    // UI/UX Pro Max contrast calibration: light paper (#F3EEE2) needs higher ink alpha than dark studio (#0B131B)
    const restAlpha = isPaper ? 0.15 : 0.08;
    const peakAlpha = isPaper ? 0.62 : 0.50;
    const restRgb = isPaper ? '15, 23, 42' : '203, 213, 225';
    const litRgb = isPaper ? '13, 108, 100' : '45, 212, 191';

    // Soft ambient spotlight halo around active cursor
    if (pointer.active && !reduced) {
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, SPOTLIGHT_RADIUS);
      grad.addColorStop(0, `rgba(${litRgb}, ${isPaper ? 0.13 : 0.085})`);
      grad.addColorStop(0.55, `rgba(${litRgb}, ${isPaper ? 0.055 : 0.032})`);
      grad.addColorStop(1, `rgba(${litRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, SPOTLIGHT_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }

    let maxDelta = 0;
    const litList = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let targetGlow = 0;
      let targetDx = 0;
      let targetDy = 0;

      if (pointer.active && !reduced) {
        const vx = n.baseX - pointer.x;
        const vy = n.baseY - pointer.y;
        const dist = Math.hypot(vx, vy);
        if (dist < SPOTLIGHT_RADIUS) {
          const norm = 1 - dist / SPOTLIGHT_RADIUS;
          targetGlow = Math.pow(norm, 1.45);
          const push = norm * MAX_DISPLACE;
          const inv = dist > 1 ? 1 / dist : 0;
          targetDx = vx * inv * push;
          targetDy = vy * inv * push;
        }
      }

      if (stepPhysics && !reduced) {
        const ease = 0.16;
        n.glow += (targetGlow - n.glow) * ease;
        n.dx += (targetDx - n.dx) * ease;
        n.dy += (targetDy - n.dy) * ease;
        maxDelta = Math.max(
          maxDelta,
          Math.abs(targetGlow - n.glow),
          Math.abs(targetDx - n.dx) / MAX_DISPLACE,
          Math.abs(targetDy - n.dy) / MAX_DISPLACE
        );
      } else {
        n.glow = reduced ? 0 : targetGlow;
        n.dx = reduced ? 0 : targetDx;
        n.dy = reduced ? 0 : targetDy;
      }

      if (n.glow > 0.10) {
        litList.push({ x: n.baseX + n.dx, y: n.baseY + n.dy, glow: n.glow });
      }
    }

    // Subtle connecting constellation lines between nearby illuminated glyphs
    if (litList.length > 1 && !reduced) {
      ctx.lineWidth = isPaper ? 1.25 : 1;
      for (let i = 0; i < litList.length; i++) {
        for (let j = i + 1; j < litList.length; j++) {
          const d = Math.hypot(litList[i].x - litList[j].x, litList[i].y - litList[j].y);
          if (d < LINE_LINK_DIST) {
            const pairStrength = Math.min(litList[i].glow, litList[j].glow) * (1 - d / LINE_LINK_DIST);
            const lineAlpha = pairStrength * (isPaper ? 0.34 : 0.26);
            if (lineAlpha > 0.01) {
              ctx.strokeStyle = `rgba(${litRgb}, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(litList[i].x, litList[i].y);
              ctx.lineTo(litList[j].x, litList[j].y);
              ctx.stroke();
            }
          }
        }
      }
    }

    // Render spaced IBM Plex Mono track symbols
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const x = n.baseX + n.dx;
      const y = n.baseY + n.dy;
      const g = n.glow;
      const alpha = restAlpha + g * (peakAlpha - restAlpha);
      const fontSize = n.size + g * 1.6;
      ctx.font = `600 ${fontSize.toFixed(1)}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = g > 0.08
        ? `rgba(${litRgb}, ${alpha.toFixed(3)})`
        : `rgba(${restRgb}, ${alpha.toFixed(3)})`;
      ctx.fillText(n.text, x, y);
    }

    return stepPhysics && !reduced && maxDelta > 0.002;
  }

  function tick() {
    rafId = null;
    if (document.hidden || !enabled) return;
    const needsMore = drawFrame(true);
    if (needsMore && typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function requestRender() {
    if (!ctx) return;
    if (!enabled) {
      if (rafId && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
      return;
    }
    if (document.hidden) return;
    if (isReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
      drawFrame(false);
      return;
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function onPointerMove(e) {
    if (!enabled || isReducedMotion() || isTouchOnlyDevice()) return;
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    requestRender();
  }

  function onPointerLeave() {
    if (!pointer.active) return;
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
    requestRender();
  }

  function setTrack(trackKey) {
    if (!TRACK_SYMBOL_POOLS[trackKey]) return;
    activeTrack = trackKey;
    buildNodes();
    requestRender();
  }

  function setEnabled(nextState) {
    enabled = !!nextState;
    document.body.classList.toggle('ambient-off', !enabled);
    const btn = document.getElementById('ambientToggleBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btn.classList.toggle('ambient-active', enabled);
    }
    requestRender();
  }

  if (ctx && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId && typeof window.cancelAnimationFrame === 'function') {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        requestRender();
      }
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestRender());
    }
    resize();
  }

  return {
    setTrack,
    setEnabled,
    isEnabled: () => enabled,
    refreshTheme: () => requestRender()
  };
})();

function toggleAmbientCanvas() {
  ambientCanvasCtrl.setEnabled(!ambientCanvasCtrl.isEnabled());
  saveUserPrefs();
}

/* =========================================
   FLOATING MIZAN AI COMPANION (@nlux/core Streaming + KaTeX)
========================================= */
const AI_TUTOR_MAX_CHARS = 300;
function svgToBase64Uri(svg) {
  if (typeof btoa === 'function') {
    return 'data:image/svg+xml;base64,' + btoa(svg);
  }
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
const TUTOR_AVATAR_AI = svgToBase64Uri(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" rx="13" fill="#0F172A"/><path d="M11 15L15.5 9L19.5 14Z" fill="#0F766E"/><path d="M33 15L28.5 9L24.5 14Z" fill="#0F766E"/><rect x="8" y="12" width="28" height="25" rx="12" fill="#13202C" stroke="#2DD4BF" stroke-width="1.6"/><circle cx="17" cy="23" r="5" fill="#F8FAFC" stroke="#2DD4BF" stroke-width="1.8"/><circle cx="27" cy="23" r="5" fill="#F8FAFC" stroke="#2DD4BF" stroke-width="1.8"/><circle cx="17.3" cy="23" r="2" fill="#0F172A"/><circle cx="27.3" cy="23" r="2" fill="#0F172A"/><path d="M20.2 28.8L22 31.2L23.8 28.8Z" fill="#FBBF24"/></svg>'
);
const TUTOR_AVATAR_USER = svgToBase64Uri(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#1E293B"/><circle cx="20" cy="15" r="5" fill="#2DD4BF"/><path d="M11 30c1.8-4.8 5.2-7 9-7s7.2 2.2 9 7" fill="none" stroke="#2DD4BF" stroke-width="2.4" stroke-linecap="round"/></svg>'
);

const aiTutorCtrl = (() => {
  let chatInstance = null;
  let isOpen = false;
  let mounted = false;
  let currentMood = 'idle';
  let typingTimer = null;

  function setMood(nextMood) {
    currentMood = nextMood || 'idle';
    const drawer = document.getElementById('aiTutorDrawer');
    const loadBar = document.getElementById('mizanLoadBar');
    const moodLabel = document.getElementById('mizanMoodLabel');
    if (drawer) drawer.setAttribute('data-mood', currentMood);
    if (loadBar) loadBar.classList.toggle('active', currentMood === 'thinking' || currentMood === 'speaking');
    if (moodLabel) {
      const labels = currentLang === 'ar'
        ? { idle: 'جاهز', listening: 'يستمع...', thinking: 'يفكر...', speaking: 'يكتب الآن...', guard: 'محمي' }
        : { idle: 'Ready', listening: 'Listening...', thinking: 'Thinking...', speaking: 'Typing...', guard: 'Protected' };
      moodLabel.textContent = labels[currentMood] || labels.idle;
    }
  }

  function getTrackStarters(lang) {
    const isAr = lang === 'ar';
    if (currentTrack === 'sql') {
      return isAr
        ? [
            { label: 'الفرق بين DELETE و TRUNCATE', prompt: 'ما الفرق بين DELETE و TRUNCATE و DROP في SQL؟' },
            { label: 'Primary Key مقابل Foreign Key', prompt: 'اشرح الفرق بين Primary Key و Foreign Key و Unique Key بمثال عملي' },
            { label: 'لماذا SQL لغة Declarative؟', prompt: 'ما معنى أن SQL لغة Declarative وكيف يعمل الـ Query Optimizer؟' }
          ]
        : [
            { label: 'DELETE vs TRUNCATE vs DROP', prompt: 'Explain the exact difference between DELETE, TRUNCATE, and DROP in SQL' },
            { label: 'PK vs FK vs Unique Key', prompt: 'Compare Primary Key, Foreign Key, and Unique Key with a quick example' },
            { label: 'Why SQL Is Declarative', prompt: 'What does Declarative SQL mean and what does the Query Optimizer do?' }
          ];
    }
    if (currentTrack === 'statistics') {
      return isAr
        ? [
            { label: 'التباين والانحراف المعياري', prompt: 'اشرح الفرق بين التباين والانحراف المعياري مع دالة Excel' },
            { label: 'حساب Z-Score وتفسيره', prompt: 'كيف أحسب Z-Score وأفسره عملياً في تحليل البيانات؟' },
            { label: 'الفرق بين Z و t-Student', prompt: 'متى أستخدم Z-Score ومتى أستخدم t-Student في فترات الثقة؟' }
          ]
        : [
            { label: 'Variance vs. Std Dev', prompt: 'Explain Variance vs. Standard Deviation with an Excel formula' },
            { label: 'How Z-Score Works', prompt: 'How do I compute and interpret Z-Score in analytics?' },
            { label: 'Z vs. t-Student CI', prompt: 'When should I use Z vs. t-Student for Confidence Intervals?' }
          ];
    }
    return isAr
      ? [
          { label: 'لصق القيم واختصارات Excel', prompt: 'ما الفرق بين Delete و Clear All، وكيف أستخدم Paste Values؟' },
          { label: 'Workbook مقابل Sheet', prompt: 'ما الفرق بين Workbook و Worksheet وأهم اختصارات التنقل؟' },
          { label: 'الفرق بين PK و FK في SQL', prompt: 'اشرح الفرق بين Primary Key و Foreign Key بمثال سريع' }
        ]
      : [
          { label: 'Excel Paste Values & Clear', prompt: 'Explain Delete vs Clear All and how Paste Values works in Excel' },
          { label: 'Workbook vs. Worksheet', prompt: 'What is the difference between Workbook and Sheet plus top navigation shortcuts?' },
          { label: 'SQL PK vs. FK', prompt: 'Explain Primary Key vs. Foreign Key with a quick example' }
        ];
  }

  function getLocaleConfig() {
    if (currentLang === 'ar') {
      return {
        placeholder: 'اسأل ميزان عن الدرس الحالي (حد أقصى 300 حرف)...',
        assistantName: 'ميزان (Mizan)',
        assistantTagline: 'رد سريع متدفق • مثال من الواقع • تدريب تفاعلي',
        userName: 'أنت',
        starters: getTrackStarters('ar'),
        errTooLong: 'الرسالة تتجاوز الحد الأقصى (300 حرف). يرجى اختصار سؤالك.',
        errFileProtocol: 'ميزان يحتاج تشغيل الخادم المحلي حتى يعمل المسار `/api/chat`.\n\nشغّل الأمر التالي في مجلد المشروع ثم افتح `http://127.0.0.1:3000`:\n```bash\nnpm run dev\n```\nأو انشر المنصة على **Cloudflare Pages** مع إضافة `GEMINI_API_KEY` في إعدادات البيئة.',
        errStaticHost: 'خادم المساعد (`/api/chat`) غير متاح على هذه الاستضافة الثابتة (مثل GitHub Pages).\n\nلتشغيل ميزان أونلاين، استخدم **Cloudflare Pages** مع ضبط `GEMINI_API_KEY`، أو شغّله محلياً عبر `npm run dev`.',
        errTimeout: 'استغرق الرد وقتاً أطول من المعتاد. يرجى إعادة إرسال سؤالك مرة أخرى.',
        errUnavailable: 'تعذّر الاتصال بخادم ميزان (`/api/chat`). تأكد من تشغيل `npm run dev` محلياً أو ضبط `GEMINI_API_KEY` على Cloudflare Pages.'
      };
    }
    return {
      placeholder: 'Ask Mizan about this lesson (max 300 chars)...',
      assistantName: 'Mizan',
      assistantTagline: 'Fast streaming • Everyday analogies • Interactive practice',
      userName: 'You',
      starters: getTrackStarters('en'),
      errTooLong: 'Your message exceeds the 300-character limit. Please shorten it.',
      errFileProtocol: 'Mizan needs a local server so `/api/chat` can run (opening HTML via `file://` cannot run Pages Functions).\n\nRun this in your project folder and open `http://127.0.0.1:3000`:\n```bash\nnpm run dev\n```\nOr deploy on **Cloudflare Pages** with `GEMINI_API_KEY` configured.',
      errStaticHost: 'The `/api/chat` endpoint is not available on static-only hosting (such as GitHub Pages).\n\nUse **Cloudflare Pages** with `GEMINI_API_KEY` configured, or run `npm run dev` locally.',
      errTimeout: 'Mizan took too long to respond. Please try sending your question again.',
      errUnavailable: 'Could not reach `/api/chat`. Run `npm run dev` locally or check `GEMINI_API_KEY` on Cloudflare Pages.'
    };
  }

  function collectActiveLessonContext() {
    const ex1 = document.getElementById('workspace-ex1');
    const m1 = document.getElementById('workspace-m1');
    const m2 = document.getElementById('workspace-m2');
    const m3 = document.getElementById('workspace-m3');
    const sql1 = document.getElementById('workspace-sql1');
    let activeEl = document.getElementById('directory-view');
    let moduleLabel = 'Track Directory';
    let trackLabel = currentTrack;

    if (ex1 && ex1.classList.contains('active')) {
      activeEl = ex1;
      moduleLabel = 'Excel Module 01: Interface, Navigation & Essential Shortcuts';
      trackLabel = 'excel';
    } else if (m1 && m1.classList.contains('active')) {
      activeEl = m1;
      moduleLabel = 'Module 01: Basics of Statistics';
      trackLabel = 'statistics';
    } else if (m2 && m2.classList.contains('active')) {
      activeEl = m2;
      moduleLabel = 'Module 02: Probability Distributions & Estimation';
      trackLabel = 'statistics';
    } else if (m3 && m3.classList.contains('active')) {
      activeEl = m3;
      moduleLabel = 'Module 03: Confidence Intervals & Comparing Two Means';
      trackLabel = 'statistics';
    } else if (sql1 && sql1.classList.contains('active')) {
      activeEl = sql1;
      moduleLabel = 'SQL Module 01: SQL Foundations, Relational Databases & Keys';
      trackLabel = 'sql';
    }

    const headingEl = activeEl && typeof activeEl.querySelector === 'function'
      ? activeEl.querySelector('h1')
      : null;
    const title = headingEl ? headingEl.textContent.trim() : moduleLabel;

    // Pick closest visible chapter section to send lean, high-signal context (faster TTFT)
    let activeSection = title;
    let closestSecEl = null;
    if (activeEl && typeof activeEl.querySelectorAll === 'function') {
      const sections = activeEl.querySelectorAll('section[id]');
      let bestDist = Infinity;
      sections.forEach(sec => {
        if (typeof sec.getBoundingClientRect !== 'function') return;
        const rect = sec.getBoundingClientRect();
        const dist = Math.abs(rect.top - 110);
        if (dist < bestDist) {
          bestDist = dist;
          closestSecEl = sec;
          const h2 = sec.querySelector('h2');
          if (h2) activeSection = h2.textContent.trim();
        }
      });
    }

    const primarySource = closestSecEl || activeEl;
    const rawText = primarySource ? (primarySource.innerText || primarySource.textContent || '') : '';
    const cleanedText = rawText.replace(/\s+/g, ' ').trim().slice(0, 1600);

    return {
      track: trackLabel,
      module: moduleLabel,
      title,
      section: activeSection,
      content: cleanedText
    };
  }

  function updateContextBadge() {
    const badge = document.getElementById('aiTutorContextBadge');
    if (!badge) return;
    const ex1 = document.getElementById('workspace-ex1');
    const m1 = document.getElementById('workspace-m1');
    const m2 = document.getElementById('workspace-m2');
    const m3 = document.getElementById('workspace-m3');
    const sql1 = document.getElementById('workspace-sql1');
    if (ex1 && ex1.classList.contains('active')) {
      badge.textContent = currentLang === 'ar' ? 'السياق: إكسل 01 • الواجهة والاختصارات' : 'Context: Excel 01 • Interface & Shortcuts';
    } else if (m1 && m1.classList.contains('active')) {
      badge.textContent = currentLang === 'ar' ? 'السياق: الوحدة 01 • الإحصاء الوصفي' : 'Context: Module 01 • Descriptive Stats';
    } else if (m2 && m2.classList.contains('active')) {
      badge.textContent = currentLang === 'ar' ? 'السياق: الوحدة 02 • التوزيعات والتقدير' : 'Context: Module 02 • Distributions & CI';
    } else if (m3 && m3.classList.contains('active')) {
      badge.textContent = currentLang === 'ar' ? 'السياق: الوحدة 03 • Confidence Intervals & Two Means' : 'Context: Module 03 • CI & Comparing Two Means';
    } else if (sql1 && sql1.classList.contains('active')) {
      badge.textContent = currentLang === 'ar' ? 'السياق: SQL 01 • الأساسيات والمفاتيح والعلاقات' : 'Context: SQL 01 • Foundations, RDBMS & Keys';
    } else {
      const t = tracksDirectory[currentTrack];
      badge.textContent = t ? t.badge : 'TRACK 01 • MICROSOFT EXCEL';
    }
  }

  const SAFE_HTML_TAGS = new Set([
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'code', 'pre',
    'blockquote', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'a', 'span', 'div',
    'sup', 'sub',
    // KaTeX MathML & SVG elements
    'math', 'semantics', 'mrow', 'mi', 'mo', 'mn', 'msup', 'msub', 'msubsup',
    'mfrac', 'msqrt', 'mroot', 'mtable', 'mtr', 'mtd', 'mtext', 'mspace',
    'mstyle', 'mpadded', 'menclose', 'mover', 'munder', 'munderover', 'annotation',
    'svg', 'path', 'line', 'rect', 'g'
  ]);

  const DROP_SUBTREE_TAGS = new Set([
    'script', 'iframe', 'object', 'embed', 'style', 'link', 'meta',
    'base', 'form', 'input', 'textarea', 'select', 'button', 'noscript'
  ]);

  const SAFE_HTML_ATTRS = new Set([
    'class', 'dir', 'lang', 'aria-hidden', 'aria-label', 'role', 'title',
    'colspan', 'rowspan', 'href', 'rel', 'target', 'style',
    // MathML / SVG attributes used by KaTeX
    'xmlns', 'encoding', 'mathvariant', 'stretchy', 'fence', 'separator',
    'accent', 'lspace', 'rspace', 'columnalign', 'rowspacing', 'columnspacing',
    'viewbox', 'width', 'height', 'preserveaspectratio', 'd', 'x1', 'y1',
    'x2', 'y2', 'x', 'y', 'fill', 'stroke', 'stroke-width'
  ]);

  function isSafeUrl(rawUrl) {
    const cleaned = String(rawUrl || '').trim();
    if (!cleaned) return false;
    if (cleaned.startsWith('#') || cleaned.startsWith('/')) return true;
    try {
      const parsed = new URL(cleaned, window.location.origin);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
    } catch (_) {
      return false;
    }
  }

  function sanitizeStyleValue(rawStyle) {
    const val = String(rawStyle || '');
    if (/url\s*\(|expression\s*\(|@import|javascript:|behavior\s*:|-moz-binding/i.test(val)) {
      return '';
    }
    return val;
  }

  function sanitizeHtml(html) {
    const input = String(html || '');
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
      return input.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    const template = document.createElement('template');
    template.innerHTML = input;

    const cleanNode = (node) => {
      const children = Array.from(node.childNodes);
      for (const child of children) {
        if (child.nodeType === 8) {
          child.remove();
          continue;
        }
        if (child.nodeType !== 1) continue;

        const tag = child.tagName.toLowerCase();
        if (DROP_SUBTREE_TAGS.has(tag)) {
          child.remove();
          continue;
        }

        if (!SAFE_HTML_TAGS.has(tag)) {
          cleanNode(child);
          while (child.firstChild) {
            node.insertBefore(child.firstChild, child);
          }
          child.remove();
          continue;
        }

        for (const attr of Array.from(child.attributes)) {
          const attrName = attr.name.toLowerCase();
          if (attrName.startsWith('on') || !SAFE_HTML_ATTRS.has(attrName)) {
            child.removeAttribute(attr.name);
            continue;
          }
          if (attrName === 'href') {
            if (!isSafeUrl(attr.value)) {
              child.removeAttribute(attr.name);
            } else {
              child.setAttribute('rel', 'noopener noreferrer');
              child.setAttribute('target', '_blank');
            }
          } else if (attrName === 'style') {
            const safeStyle = sanitizeStyleValue(attr.value);
            if (safeStyle) {
              child.setAttribute('style', safeStyle);
            } else {
              child.removeAttribute('style');
            }
          }
        }

        cleanNode(child);
      }
    };

    cleanNode(template.content);
    return template.innerHTML;
  }

  function escapeHtml(raw) {
    return String(raw || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function decodeMathExpr(raw) {
    return String(raw || '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/?em>/gi, '_')
      .replace(/<\/?strong>/gi, '__')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
  }

  function renderKatexFragment(expr, displayMode) {
    const cleanExpr = decodeMathExpr(expr);
    if (!cleanExpr) return '';
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        const rendered = window.katex.renderToString(cleanExpr, {
          displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        });
        return displayMode
          ? `<div class="tutor-math-block">${rendered}</div>`
          : `<span class="tutor-math-inline">${rendered}</span>`;
      } catch (_) {
        return `<code class="mono">${escapeHtml(cleanExpr)}</code>`;
      }
    }
    return `<code class="mono">${escapeHtml(cleanExpr)}</code>`;
  }

  function normalizeLatexDelimiters(mdText) {
    const codeTokens = [];
    let working = String(mdText || '').replace(/```[\s\S]*?```|`[^`\n]+`/g, (match) => {
      const key = `@@MD_CODE_${codeTokens.length}@@`;
      codeTokens.push(match);
      return key;
    });
    working = working.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => `$$${expr}$$`);
    working = working.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => `$${expr}$`);
    return working.replace(/@@MD_CODE_(\d+)@@/g, (_, idx) => codeTokens[Number(idx)] || '');
  }

  function sanitizeAndRenderKatexHtml(html) {
    let safe = sanitizeHtml(html);

    // Protect <pre>...</pre> and <code>...</code> so $ inside Excel formulas (e.g. =SUM($A$1:$A$10)) stays untouched
    const codeHtmlTokens = [];
    safe = safe.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>|<code\b[^>]*>[\s\S]*?<\/code>/gi, (match) => {
      const key = `@@HTML_CODE_${codeHtmlTokens.length}@@`;
      codeHtmlTokens.push(match);
      return key;
    });

    // Render display math ($$...$$ and \[...\]) then inline math (\(...\) and $...$)
    safe = safe.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => renderKatexFragment(expr, true));
    safe = safe.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => renderKatexFragment(expr, true));
    safe = safe.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => renderKatexFragment(expr, false));
    safe = safe.replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (m, lead, expr) => {
      if (!expr.trim()) return m;
      return lead + renderKatexFragment(expr, false);
    });

    // Restore protected <pre> and <code> segments
    safe = safe.replace(/@@HTML_CODE_(\d+)@@/g, (_, idx) => codeHtmlTokens[Number(idx)] || '');
    return safe;
  }

  function updateCharCounter(len) {
    const counter = document.getElementById('aiTutorCharCounter');
    if (!counter) return;
    const clamped = Math.min(Math.max(len || 0, 0), AI_TUTOR_MAX_CHARS);
    counter.textContent = `${clamped} / ${AI_TUTOR_MAX_CHARS}`;
    counter.classList.toggle('warn', clamped >= 260 && clamped < AI_TUTOR_MAX_CHARS);
    counter.classList.toggle('limit', clamped >= AI_TUTOR_MAX_CHARS);
  }

  function enforceComposerLimit() {
    const mountEl = document.getElementById('aiTutorMount');
    if (!mountEl || typeof mountEl.querySelector !== 'function') return;
    const ta = mountEl.querySelector('textarea');
    if (!ta) return;
    if (ta.getAttribute('maxlength') !== String(AI_TUTOR_MAX_CHARS)) {
      ta.setAttribute('maxlength', String(AI_TUTOR_MAX_CHARS));
    }
    if (ta.value && ta.value.length > AI_TUTOR_MAX_CHARS) {
      ta.value = ta.value.slice(0, AI_TUTOR_MAX_CHARS);
    }
    updateCharCounter(ta.value ? ta.value.length : 0);
  }

  function attachComposerListeners() {
    const mountEl = document.getElementById('aiTutorMount');
    if (!mountEl || typeof mountEl.addEventListener !== 'function') return;

    const syncInput = (e) => {
      const target = e.target;
      if (!target || target.tagName !== 'TEXTAREA') return;
      if (target.value.length > AI_TUTOR_MAX_CHARS) {
        target.value = target.value.slice(0, AI_TUTOR_MAX_CHARS);
      }
      updateCharCounter(target.value.length);
      if (currentMood !== 'thinking' && currentMood !== 'speaking') {
        setMood(target.value.trim().length > 0 ? 'listening' : 'idle');
        if (typingTimer) clearTimeout(typingTimer);
        typingTimer = setTimeout(() => {
          if (currentMood === 'listening') setMood('idle');
        }, 2200);
      }
    };

    mountEl.addEventListener('input', syncInput, true);
    mountEl.addEventListener('keyup', syncInput, true);
    mountEl.addEventListener('click', () => {
      setTimeout(enforceComposerLimit, 40);
    }, true);

    if (typeof MutationObserver === 'function') {
      const obs = new MutationObserver(() => enforceComposerLimit());
      obs.observe(mountEl, { childList: true, subtree: true });
    }
  }

  function resolveChatApiEndpoint() {
    if (typeof window !== 'undefined' && typeof window.AI_TUTOR_API_URL === 'string' && window.AI_TUTOR_API_URL.trim()) {
      return window.AI_TUTOR_API_URL.trim();
    }
    const meta = document.querySelector('meta[name="ai-tutor-api-url"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim();
    }
    return '/api/chat';
  }

  function formatTutorNotice(message) {
    const label = currentLang === 'ar' ? '**تنبيه ميزان:** ' : '**Mizan Notice:** ';
    return `${label}${message}`;
  }

  function createAdapter() {
    return {
      streamText: async (message, observer, extras) => {
        const loc = getLocaleConfig();
        const trimmed = String(message || '').trim();
        if (!trimmed) {
          observer.next(formatTutorNotice(currentLang === 'ar' ? 'يرجى كتابة سؤالك أولاً.' : 'Please enter a question first.'));
          observer.complete();
          return;
        }
        if (trimmed.length > AI_TUTOR_MAX_CHARS) {
          observer.next(formatTutorNotice(loc.errTooLong));
          observer.complete();
          return;
        }

        const apiUrl = resolveChatApiEndpoint();
        if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:' && apiUrl.startsWith('/')) {
          observer.next(formatTutorNotice(loc.errFileProtocol));
          observer.complete();
          return;
        }

        const rawHistory = (extras && Array.isArray(extras.conversationHistory))
          ? extras.conversationHistory
          : [];
        const history = rawHistory.slice(-6).map(item => ({
          role: item.role === 'assistant' ? 'assistant' : 'user',
          text: String(item.message || '').slice(-1200)
        }));

        setMood('thinking');
        updateCharCounter(0);

        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), 24000) : null;

        let response;
        try {
          response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller ? controller.signal : undefined,
            body: JSON.stringify({
              message: trimmed,
              lessonContext: collectActiveLessonContext(),
              history,
              lang: currentLang,
              track: currentTrack,
              stream: true
            })
          });
        } catch (err) {
          setMood('idle');
          if (err && err.name === 'AbortError') {
            observer.next(formatTutorNotice(loc.errTimeout));
          } else {
            observer.next(formatTutorNotice(loc.errUnavailable));
          }
          observer.complete();
          return;
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
        }

        if (!response.ok) {
          setMood('idle');
          let data = null;
          try { data = await response.json(); } catch (_) { data = null; }
          if (response.status === 404 || response.status === 405) {
            observer.next(formatTutorNotice(loc.errStaticHost));
          } else {
            const serverMsg = data && (currentLang === 'ar' ? (data.errorAr || data.error) : (data.error || data.errorAr));
            observer.next(formatTutorNotice(serverMsg || loc.errUnavailable));
          }
          observer.complete();
          return;
        }

        const modelHdr = response.headers.get('x-tutor-model');
        const guardHdr = response.headers.get('x-tutor-guard');
        if (modelHdr) {
          const foot = document.getElementById('aiTutorFootnote');
          if (foot) {
            const prefix = currentLang === 'ar' ? 'ميزان مرتبط بالدرس' : 'Mizan • Active lesson';
            foot.textContent = `${prefix} • ${modelHdr.trim()}`;
          }
        }
        if (guardHdr === 'prompt-injection') {
          setMood('guard');
        }

        const ct = (response.headers.get('content-type') || '').toLowerCase();
        if (ct.includes('application/json')) {
          const data = await response.json().catch(() => null);
          const rawReply = (data && typeof data.reply === 'string') ? data.reply : '';
          observer.next(rawReply.trim() ? normalizeLatexDelimiters(rawReply) : formatTutorNotice(loc.errUnavailable));
          observer.complete();
          setTimeout(() => setMood('idle'), guardHdr ? 2400 : 300);
          return;
        }

        if (!response.body || typeof response.body.getReader !== 'function') {
          const fullText = await response.text().catch(() => '');
          observer.next(fullText.trim() ? normalizeLatexDelimiters(fullText) : formatTutorNotice(loc.errUnavailable));
          observer.complete();
          setTimeout(() => setMood('idle'), guardHdr ? 2400 : 300);
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let receivedAny = false;

        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            if (chunk) {
              if (!receivedAny) {
                receivedAny = true;
                if (guardHdr !== 'prompt-injection') setMood('speaking');
              }
              observer.next(chunk);
            }
          }
          const tail = decoder.decode();
          if (tail) {
            receivedAny = true;
            observer.next(tail);
          }
          if (!receivedAny) {
            observer.next(formatTutorNotice(loc.errUnavailable));
          }
          observer.complete();
        } catch (_) {
          if (!receivedAny) {
            observer.next(formatTutorNotice(loc.errUnavailable));
          }
          observer.complete();
        } finally {
          setTimeout(() => setMood('idle'), guardHdr === 'prompt-injection' ? 2400 : 450);
        }
      }
    };
  }

  function resetChat() {
    const mountEl = document.getElementById('aiTutorMount');
    if (chatInstance && typeof chatInstance.unmount === 'function') {
      try { chatInstance.unmount(); } catch (_) {}
    }
    if (mountEl) mountEl.innerHTML = '';
    chatInstance = null;
    mounted = false;
    setMood('idle');
    updateCharCounter(0);
    if (isOpen) mountChat();
  }

  function mountChat() {
    if (mounted) return;
    const mountEl = document.getElementById('aiTutorMount');
    const nluxCore = window['@nlux/core'];
    if (!mountEl || !nluxCore || typeof nluxCore.createAiChat !== 'function') return;

    const loc = getLocaleConfig();
    const isPaper = document.body.classList.contains('day-paper-mode');

    chatInstance = nluxCore.createAiChat()
      .withAdapter(createAdapter())
      .withDisplayOptions({
        themeId: 'nova',
        colorScheme: isPaper ? 'light' : 'dark',
        width: '100%',
        height: '100%'
      })
      .withComposerOptions({
        placeholder: loc.placeholder,
        submitShortcut: 'Enter',
        autoFocus: false
      })
      .withConversationOptions({
        layout: 'bubbles',
        historyPayloadSize: 6,
        autoScroll: true,
        showWelcomeMessage: true,
        conversationStarters: loc.starters
      })
      .withPersonaOptions({
        assistant: {
          name: loc.assistantName,
          avatar: TUTOR_AVATAR_AI,
          tagline: loc.assistantTagline
        },
        user: {
          name: loc.userName,
          avatar: TUTOR_AVATAR_USER
        }
      })
      .withMessageOptions({
        htmlSanitizer: (html) => sanitizeAndRenderKatexHtml(html),
        showCodeBlockCopyButton: true
      });

    chatInstance.mount(mountEl);
    mounted = true;
    attachComposerListeners();
    setTimeout(enforceComposerLimit, 80);
  }

  function syncTheme() {
    if (!chatInstance || typeof chatInstance.updateProps !== 'function') return;
    const isPaper = document.body.classList.contains('day-paper-mode');
    chatInstance.updateProps({
      displayOptions: {
        themeId: 'nova',
        colorScheme: isPaper ? 'light' : 'dark',
        width: '100%',
        height: '100%'
      }
    });
  }

  function syncLanguage() {
    updateContextBadge();
    if (!chatInstance || typeof chatInstance.updateProps !== 'function') return;
    const loc = getLocaleConfig();
    chatInstance.updateProps({
      composerOptions: {
        placeholder: loc.placeholder,
        submitShortcut: 'Enter',
        autoFocus: false
      },
      conversationOptions: {
        layout: 'bubbles',
        historyPayloadSize: 6,
        autoScroll: true,
        showWelcomeMessage: true,
        conversationStarters: loc.starters
      },
      personaOptions: {
        assistant: {
          name: loc.assistantName,
          avatar: TUTOR_AVATAR_AI,
          tagline: loc.assistantTagline
        },
        user: {
          name: loc.userName,
          avatar: TUTOR_AVATAR_USER
        }
      }
    });
    const resetBtn = document.getElementById('aiTutorResetBtn');
    if (resetBtn) {
      const rLbl = currentLang === 'ar' ? 'محادثة جديدة' : 'New chat';
      resetBtn.setAttribute('aria-label', rLbl);
      resetBtn.setAttribute('title', rLbl);
    }
    setMood(currentMood);
    setTimeout(enforceComposerLimit, 60);
  }

  function setOpen(nextState) {
    isOpen = typeof nextState === 'boolean' ? nextState : !isOpen;
    const drawer = document.getElementById('aiTutorDrawer');
    const fab = document.getElementById('aiTutorFab');
    if (!drawer || !fab) return;

    if (isOpen && !mounted) mountChat();
    updateContextBadge();

    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    fab.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (isOpen) {
      setTimeout(() => {
        enforceComposerLimit();
        const mountEl = document.getElementById('aiTutorMount');
        const ta = mountEl && typeof mountEl.querySelector === 'function' ? mountEl.querySelector('textarea') : null;
        if (ta && typeof ta.focus === 'function') ta.focus();
      }, 120);
    } else if (typeof fab.focus === 'function') {
      fab.focus();
    }
  }

  if (typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen && !(typeof cmdPaletteCtrl !== 'undefined' && cmdPaletteCtrl.isOpen())) {
        e.preventDefault();
        setOpen(false);
      }
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        updateContextBadge();
      });
    } else {
      updateContextBadge();
    }
  }

  return {
    toggle: (force) => setOpen(force),
    isOpen: () => isOpen,
    syncTheme,
    syncLanguage,
    setMood,
    resetChat,
    updateContextBadge,
    collectActiveLessonContext,
    sanitizeAndRenderKatexHtml
  };
})();

function toggleAiTutorDrawer(force) {
  aiTutorCtrl.toggle(force);
}
function resetAiTutorChat() {
  aiTutorCtrl.resetChat();
}

/* =========================================
   COMMAND PALETTE (CTRL + K / CMD + K)
========================================= */
const cmdPaletteCtrl = (() => {
  let isOpen = false;
  let activeIdx = 0;
  let filtered = [];
  let lastFocus = null;

  function isMacPlatform() {
    const plat = (typeof navigator !== 'undefined' && (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent)) || '';
    return /mac|iphone|ipad/i.test(plat);
  }

  function buildCatalog() {
    const items = [];
    const isAr = currentLang === 'ar';

    // 1. Learning Tracks
    Object.entries(tracksDirectory).forEach(([trackKey, track]) => {
      items.push({
        group: isAr ? 'المسارات' : 'Tracks',
        title: isAr ? track.arTitle : track.enTitle,
        sub: isAr ? track.arDesc : track.enDesc,
        badge: track.badge.split('•')[1]?.trim() || trackKey.toUpperCase(),
        keywords: `${trackKey} ${track.arTitle} ${track.enTitle} ${track.badge}`,
        run: () => openTrackDirectory(trackKey)
      });

      // 2. Ready Modules
      track.modules.filter(m => m.ready).forEach(m => {
        items.push({
          group: isAr ? 'الوحدات التفاعلية' : 'Interactive Modules',
          title: isAr ? m.arTitle : m.enTitle,
          sub: isAr ? m.arDesc : m.enDesc,
          badge: m.code,
          keywords: `${m.id} ${m.code} ${m.arTitle} ${m.enTitle} ${m.arDesc} ${m.enDesc}`,
          run: () => openModuleWorkspace(m.id)
        });

        // 3. Individual Lesson Sections / Labs / Exams inside each ready module
        const ws = document.getElementById('workspace-' + m.id);
        if (ws && typeof ws.querySelectorAll === 'function') {
          ws.querySelectorAll('section[id]').forEach(sec => {
            const h2 = sec.querySelector('h2');
            if (!h2) return;
            const cleanTitle = h2.textContent.replace(/\s+/g, ' ').trim();
            items.push({
              group: isAr ? 'الدروس والمحاكيات' : 'Lessons & Labs',
              title: cleanTitle,
              sub: isAr ? m.arTitle : m.enTitle,
              badge: m.id.toUpperCase(),
              keywords: `${sec.id} ${cleanTitle} ${m.id} ${m.arTitle} ${m.enTitle}`,
              run: () => {
                openModuleWorkspace(m.id, { skipScroll: true });
                setTimeout(() => {
                  const target = document.getElementById(sec.id);
                  if (target && typeof target.scrollIntoView === 'function') {
                    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
                  }
                }, 40);
              }
            });
          });
        }
      });
    });

    // 4. Quick Actions
    items.push(
      {
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        title: isAr ? 'تبديل اللغة (العربية / English)' : 'Switch Language (English / Arabic)',
        sub: isAr ? 'تغيير اتجاه الواجهة RTL / LTR' : 'Toggle RTL Arabic and LTR English',
        badge: 'LANG',
        keywords: 'language arabic english rtl ltr لغة عربي انجليزي',
        run: () => toggleLanguage()
      },
      {
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        title: isAr ? 'تبديل المظهر (داكن / نهاري)' : 'Toggle Theme (Dark Studio / Warm Paper)',
        sub: isAr ? 'التبديل بين الوضع الداكن والورقي المريح للعين' : 'Switch between Dark Studio and Warm Paper mode',
        badge: 'THEME',
        keywords: 'theme dark light paper eye-care mode مظهر داكن نهاري',
        run: () => toggleEyeCare()
      },
      {
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        title: isAr ? 'فتح المساعد الذكي (AI Tutor)' : 'Open AI Study Tutor',
        sub: isAr ? 'اسأل عن الدرس المفتوح حالياً' : 'Ask questions grounded in the current lesson',
        badge: 'AI',
        keywords: 'ai tutor chat gemini help مساعد ذكي شات',
        run: () => toggleAiTutorDrawer(true)
      },
      {
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        title: isAr ? 'تشغيل / إيقاف الخلفية التفاعلية' : 'Toggle Ambient Moving Background',
        sub: isAr ? 'تفعيل أو تعطيل خلفية الرموز التفاعلية' : 'Enable or pause the cursor spotlight canvas',
        badge: 'BG',
        keywords: 'ambient background canvas motion خلفية تفاعلية',
        run: () => toggleAmbientCanvas()
      }
    );

    return items;
  }

  function escapeCmdText(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderList(query) {
    const listEl = document.getElementById('cmdPaletteList');
    const countEl = document.getElementById('cmdFootCount');
    if (!listEl) return;

    const q = String(query || '').trim().toLowerCase();
    const catalog = buildCatalog();
    filtered = q
      ? catalog.filter(item => item.keywords.toLowerCase().includes(q) || item.title.toLowerCase().includes(q))
      : catalog.slice(0, 16);

    if (activeIdx >= filtered.length) activeIdx = 0;

    if (countEl) {
      countEl.textContent = currentLang === 'ar'
        ? `${filtered.length} نتيجة`
        : `${filtered.length} results`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="cmd-empty">${currentLang === 'ar' ? 'لا توجد نتائج مطابقة لبحثك.' : 'No matching lessons, modules, or actions.'}</div>`;
      return;
    }

    let lastGroup = '';
    const parts = [];
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        parts.push(`<div class="cmd-group-label">${escapeCmdText(item.group)}</div>`);
      }
      parts.push(`<button type="button" role="option" aria-selected="${idx === activeIdx ? 'true' : 'false'}" class="cmd-item ${idx === activeIdx ? 'active' : ''}" data-cmd-idx="${idx}" onclick="runCommandPaletteItem(${idx})">
        <span class="min-w-0">
          <span class="cmd-item-title truncate">${escapeCmdText(item.title)}</span>
          <span class="cmd-item-sub truncate">${escapeCmdText(item.sub)}</span>
        </span>
        <span class="cmd-item-badge">${escapeCmdText(item.badge)}</span>
      </button>`);
    });
    listEl.innerHTML = parts.join('');
  }

  function open() {
    const overlay = document.getElementById('cmdPaletteOverlay');
    const input = document.getElementById('cmdPaletteInput');
    if (!overlay || !input) return;
    lastFocus = document.activeElement;
    isOpen = true;
    activeIdx = 0;
    input.value = '';
    input.placeholder = currentLang === 'ar'
      ? 'ابحث عن درس، محاكي، دالة، أو إجراء...'
      : 'Search lessons, simulators, formulas, or actions...';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    renderList('');
    setTimeout(() => input.focus(), 20);
  }

  function close() {
    const overlay = document.getElementById('cmdPaletteOverlay');
    if (!overlay) return;
    isOpen = false;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function runItem(idx) {
    const item = filtered[idx];
    if (!item) return;
    close();
    item.run();
  }

  function syncShortcutLabels() {
    const kbdText = isMacPlatform() ? '⌘ K' : 'Ctrl K';
    const navKbd = document.getElementById('cmdKbdHint');
    const footKbd = document.getElementById('footerKbdHint');
    if (navKbd) navKbd.textContent = kbdText;
    if (footKbd) footKbd.textContent = kbdText;
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) close();
        else open();
        return;
      }
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length > 0) {
          activeIdx = (activeIdx + 1) % filtered.length;
          renderList(document.getElementById('cmdPaletteInput')?.value || '');
          const activeEl = document.querySelector('#cmdPaletteList .cmd-item.active');
          if (activeEl && typeof activeEl.scrollIntoView === 'function') activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length > 0) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          renderList(document.getElementById('cmdPaletteInput')?.value || '');
          const activeEl = document.querySelector('#cmdPaletteList .cmd-item.active');
          if (activeEl && typeof activeEl.scrollIntoView === 'function') activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        if (filtered.length > 0) {
          e.preventDefault();
          runItem(activeIdx);
        }
      }
    });

    const overlay = document.getElementById('cmdPaletteOverlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
      });
    }
    const input = document.getElementById('cmdPaletteInput');
    if (input) {
      input.addEventListener('input', (e) => {
        activeIdx = 0;
        renderList(e.target.value);
      });
    }
    syncShortcutLabels();
  }

  return { open, close, runItem, renderList, isOpen: () => isOpen };
})();

function openCommandPalette() { cmdPaletteCtrl.open(); }
function closeCommandPalette() { cmdPaletteCtrl.close(); }
function runCommandPaletteItem(idx) { cmdPaletteCtrl.runItem(idx); }

function restoreExamsProgress() {
  const saved = safeStorageGet(EXAMS_STORAGE_KEY);
  if (!saved || typeof saved !== 'object') return;
  for (const [modKey, ex] of Object.entries(examsStore)) {
    const rec = saved[modKey];
    if (!rec || typeof rec !== 'object') continue;
    if (Array.isArray(rec.answers)) {
      for (let i = 0; i < ex.answers.length && i < rec.answers.length; i++) {
        const v = rec.answers[i];
        ex.answers[i] = (typeof v === 'number' && Number.isInteger(v)) ? v : null;
      }
    }
    ex.submitted = Boolean(rec.submitted);
  }
}

function routeFromHash(opts = {}) {
  const rawHash = (typeof window !== 'undefined' && window.location && window.location.hash)
    ? window.location.hash.replace(/^#\/?/, '').trim()
    : '';
  if (!rawHash) {
    openTrackDirectory('excel', { skipHash: true, skipScroll: opts.skipScroll });
    return;
  }
  const parts = rawHash.split('/').filter(Boolean);
  if (parts.length >= 2 && document.getElementById('workspace-' + parts[1])) {
    openModuleWorkspace(parts[1], { skipHash: true, skipScroll: opts.skipScroll });
    return;
  }
  if (parts.length === 1 && document.getElementById('workspace-' + parts[0])) {
    openModuleWorkspace(parts[0], { skipHash: true, skipScroll: opts.skipScroll });
    return;
  }
  const trackKey = tracksDirectory[parts[0]] ? parts[0] : 'excel';
  openTrackDirectory(trackKey, { skipHash: true, skipScroll: opts.skipScroll });
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('hashchange', () => routeFromHash({ skipScroll: false }));
}

// Initial Load: restore saved preferences, exam progress, and URL hash route.
// Heavy module labs & exams initialize lazily via ensureModuleRendered() on first open.
restoreExamsProgress();
const savedPrefs = safeStorageGet(PREFS_STORAGE_KEY);
if (savedPrefs && typeof savedPrefs.paper === 'boolean') {
  document.body.classList.toggle('day-paper-mode', savedPrefs.paper);
}
if (savedPrefs && typeof savedPrefs.ambient === 'boolean') {
  ambientCanvasCtrl.setEnabled(savedPrefs.ambient);
}

if (savedPrefs && savedPrefs.lang === 'en') {
  applyLanguage('en', { skipSave: true });
} else {
  updateThemeToggleLabel();
  syncBilingualControls();
}
routeFromHash({ skipScroll: true });
updateBackToTopUI();
