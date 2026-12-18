# Data Analytic Notes | دفتر ملاحظاتي في تحليل البيانات

**Live Site | الموقع المباشر:** https://my-analytic-notes.pages.dev/

---

## About | عن المنصة

This is my personal bilingual study notebook for **Data Analytics**. Whenever I study a topic in **Microsoft Excel**, **Statistics**, or **SQL**, I organize what I understood here with interactive labs, visual diagrams, and practice quizzes so I can review actively online.

> **Disclaimer:** Everything here comes from my own self-study. I am still learning, so some notes may be incomplete or contain mistakes. Please do not treat this as an official reference and always double-check critical details.

هذا دفتري الشخصي ثنائي اللغة لتعلّم **تحليل البيانات (Data Analytics)**. كلما درست موضوعاً جديداً في **الإكسل (Microsoft Excel)** أو **الإحصاء (Statistics)** أو **قواعد البيانات (SQL)**، أقوم بتلخيصه هنا بأسلوب عملي يجمع بين الشرح المبسط، المحاكيات التفاعلية (**Interactive Labs**)، والاختبارات التطبيقية (**Practice Quizzes**) للمراجعة السريعة أونلاين.

> **تنبيه مهم:** كل المحتوى هنا ناتج عن تعلّم ذاتي شخصي. ما زلت في مرحلة التعلّم، لذلك قد تكون بعض الملاحظات غير مكتملة أو تحتوي على أخطاء؛ يُرجى عدم اعتبارها مرجعاً رسمياً ومراجعة التوثيق الرسمي عند الحاجة.

---

## Available Modules | الوحدات المتاحة حالياً

| Track / المسار | Available Modules / الوحدات المتاحة |
| --- | --- |
| **Microsoft Excel** | **Module 01:** Interface, Navigation & Essential Shortcuts (Windows & macOS)<br>**الوحدة الأولى:** واجهة إكسل (**Workbook vs. Worksheet**)، التنقل، واختصارات **Windows & macOS** والتنسيق الاحترافي |
| **Statistics / الإحصاء** | **Module 01:** Descriptive Statistics (`Mean`, `Median`, `Variance`, `CV`, `Correlation`) — أساسيات الإحصاء الوصفي<br>**Module 02:** Probability Distributions & Estimation (`Normal`, `Z-Score`, `CLT`, `Standard Error`) — التوزيعات الاحتمالية والتقدير<br>**Module 03:** Confidence Intervals & Comparing Two Means (`Z` vs. `t-Student`, `Dependent` vs. `Independent`) — فترات الثقة ومقارنة متوسطين |
| **SQL / قواعد البيانات** | **Module 01:** SQL Foundations, Relational Databases (`RDBMS`), `DDL / DML / DCL / TCL`, Keys (`PK`, `FK`, `UK`) & Relationships (`1:1`, `1:N`, `M:N`) — أساسيات SQL، قواعد البيانات العلائقية، والمفاتيح والعلاقات<br>**Module 02 (`#sql/sql2`):** MySQL Workbench, Data Types (`CHAR`, `VARCHAR`, `DECIMAL`, `DATE`), Constraints (`PK`, `FK`, `ON DELETE CASCADE`, `UNIQUE`, `DEFAULT`, `NOT NULL`) & Clean SQL — بيئة MySQL Workbench، أنواع البيانات، القيود، وقواعد كتابة SQL النظيفة |

---

## Key Features | أبرز المميزات

- **Bilingual AR / EN (`RTL` & `LTR`) — ثنائي اللغة بالكامل:**
  Switch instantly between Arabic and English while preserving key industry terminology, saved preferences (`localStorage`), and shareable module links (`#sql/sql1`, `#statistics/m2`).
  التبديل الفوري بين العربية والإنجليزية مع الاحتفاظ بالمصطلحات الإنجليزية المهمة، وحفظ تفضيلاتك وإجابات اختباراتك تلقائياً في المتصفح.

- **Reading Themes & Quick Search (`Ctrl + K`) — أوضاع القراءة والبحث السريع:**
  Toggle between **Dark Studio** and **Warm Day Paper** themes, or press **`Ctrl + K`** (`⌘ + K`) to jump directly to any track, lesson, simulator, or setting.
  يدعم الوضع الداكن (**Dark Studio**) ووضع الورق النهاري المريح للعين (**Warm Day Paper**)، مع نافذة البحث السريع **`Ctrl + K`** للانتقال الفوري لأي درس أو محاكي.

- **Interactive Labs & Graded Quizzes — محاكيات تفاعلية واختبارات فورية:**
  Practice directly inside lessons using the **Excel Navigation & Formatting Simulator**, **Statistics Calculators** (`Dispersion`, `Z-Score`, `Standard Error`, `Confidence Interval`), and the **SQL Keys Underline & Relationship Simulator** (live `PK` / `FK` / `UK` linking & auto-generated `DDL`), plus graded bilingual quizzes.
  تطبيق عملي داخل كل وحدة عبر محاكيات حية (جدول إكسل، حاسبات الإحصاء، ومحاكي ربط وتسطير مفاتيح **SQL** مع توليد كود `CREATE TABLE` تلقائياً) بالإضافة إلى اختبارات قصيرة بتصحيح فوري وشرح لكل إجابة.

- **Mizan (`ميزان`) — AI Study Tutor | المعلم الذكي:**
  Built-in lesson-aware AI tutor powered by streaming responses (**Streaming**), rendered math (**KaTeX**), and an interactive animated mascot to clarify formulas, SQL syntax, and quiz concepts on demand.
  مساعد دراسي ذكي مرتبط بالدرس المفتوح حالياً؛ يرد بشكل متدفق سريع (**Streaming**) مع عرض المعادلات الرياضية (**KaTeX**) ومصمم لشرح المفاهيم والأمثلة داخل المنهج.

---

## A Quick Look Around | جولة سريعة داخل الموقع

### Arabic Dark Studio & Warm Day Paper | الواجهة العربية (الوضع الداكن والوضع النهاري)

![Arabic dark mode directory](assets/screenshots/01-directory-arabic-dark.png)

![Warm day paper mode](assets/screenshots/02-day-paper-mode.png)

### English LTR View (`SQL Track`) | الواجهة الإنجليزية ومسار SQL&rlm;

![English LTR directory](assets/screenshots/03-directory-english-ltr.png)

### Quick Jump Command Palette (`Ctrl + K`) | نافذة البحث والانتقال السريع

![Ctrl+K command palette](assets/screenshots/07-command-palette.png)

### Lesson Formula Cards & Interactive Labs | أوراق القوانين والمحاكيات التفاعلية

![Statistics Module 01 formula sheet](assets/screenshots/04-m1-dispersion-lab.png)

![SQL Keys Underline & Relationship Simulator](assets/screenshots/05-sql1-schema-simulator.png)

### Graded Practice Quizzes | الاختبارات التفاعلية بالتصحيح الفوري

![Graded interactive quiz](assets/screenshots/06-m2-interactive-exam-graded.png)

### Mizan (`ميزان`) — AI Study Tutor | المساعد الدراسي الذكي

![Mizan AI Study Tutor drawer](assets/screenshots/08-ai-tutor-chat-widget.png)

---

## Local Development & Testing | التشغيل المحلي والاختبارات

Requires **Node.js `>= 20.0.0`**. Install dependencies with `npm ci`, then copy `.dev.vars.example` to `.dev.vars` and set `GEMINI_API_KEY` to enable the `/api/chat` Mizan AI Tutor endpoint locally (never commit `.dev.vars` or `.env*` files).

يتطلب **Node.js `>= 20.0.0`**. ثبّت الحزم عبر `npm ci`، ثم انسخ ملف `.dev.vars.example` إلى `.dev.vars` وأضف مفتاح `GEMINI_API_KEY` لتفعيل المساعد الذكي محلياً عبر `/api/chat` (لا ترفع ملفات `.dev.vars` أو `.env*` إلى Git أبداً).

```bash
cp .dev.vars.example .dev.vars   # Add GEMINI_API_KEY locally (git-ignored)
npm run dev                      # Start local dev server (static SPA + /api/chat)
npm run build:css                # Rebuild minified assets/css/tailwind.css
npm test                         # Run API & frontend security/unit tests
npm run security:check           # Run secret & static code hygiene checks
```

- **`npm run dev` vs. `npm run dev:wrangler`:** `npm run dev` runs the lightweight Node local server (`scripts/dev-server.mjs`), while `npm run dev:wrangler` emulates Cloudflare Pages Functions via Wrangler.
- **Deployment Note | ملاحظة النشر:** Canonical production runs on **Cloudflare Pages** (`_headers` + `/api/chat` Function); static-only mirrors (such as GitHub Pages) serve the notebook UI without `/api/chat`.

