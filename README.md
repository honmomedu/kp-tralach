# SalaDigital — វិទ្យាល័យ ហ៊ុន សែន កំពង់ត្រឡាច

គេហទំព័រគ្រប់គ្រងលទ្ធផលសិក្សា៖ បញ្ចូលពិន្ទុ លទ្ធផលសិស្ស តារាងកិត្តិយស ប័ណ្ណសម្គាល់សិស្ស និងរបាយការណ៍សាលា។

## ស្ថាបត្យកម្ម (Architecture)

- **Frontend** — គេហទំព័រ static (multi-page HTML) ប្រើ **Tailwind CSS** (build មិនមែន CDN)។ ទំព័រ `input-scores*` ប្រើ Bootstrap។
- **Backend** — [Supabase](https://supabase.com) (REST + Auth) និង Google Apps Script (មើល [`api.js`](api.js))។
- **Auth** — ការបញ្ចូលពិន្ទុ (`input-scores.html`) ប្រើ Supabase Auth ពិតប្រាកដ។ ការការពារទិន្នន័យពឹងលើ **RLS policies** របស់ Supabase។

## តម្រូវការ (Prerequisites)

- [Node.js](https://nodejs.org) ≥ 18

## ការដំឡើង (Setup)

```bash
npm install
```

## ការអភិវឌ្ឍ (Development)

ដំណើរការ Tailwind watcher + local server ក្នុងពេលតែមួយ៖

```bash
npm run dev
```

បើក http://localhost:8080 — CSS rebuild ស្វ័យប្រវត្តិពេលកែ HTML។

## Build (Production)

```bash
npm run build
```

បង្កើត `dist/tailwind.css` (minified)។ ឯកសារ HTML ភ្ជាប់ទៅ `dist/tailwind.css` ដោយ៖

```html
<link href="dist/tailwind.css" rel="stylesheet">
```

> **សំខាន់៖** បន្ទាប់ពីបន្ថែម/កែ class Tailwind ថ្មីក្នុង HTML ត្រូវ run `npm run build` ឡើងវិញ មុននឹង deploy។
> ពណ៌ និង font កំណត់ក្នុង [`tailwind.config.js`](tailwind.config.js) (`main-blue`, `main-red`, `font-moul`, `font-battambang`…)។

## Deploy — Vercel (មេ)

គម្រោងភ្ជាប់ទៅ Vercel តាមរយៈ GitHub។ ការកំណត់នៅក្នុង [`vercel.json`](vercel.json)៖ Vercel run `npm run build` (rebuild `dist/tailwind.css`) រួច serve ឯកសារ static ពី root។ រាល់ការ `git push` ទៅ `main` នឹង deploy ស្វ័យប្រវត្តិ។

```bash
git add -A
git commit -m "..."
git push          # Vercel deploy ស្វ័យប្រវត្តិ
```

## Deploy — GitHub Pages (ជម្រើស)

គេហទំព័រនេះ deploy លើ GitHub Pages (មាន `.nojekyll`)។ ដោយសារ `dist/tailwind.css` ត្រូវ commit ចូល repo, GitHub Pages serve វាដោយផ្ទាល់ ដោយមិនត្រូវការ build step លើ server ទេ។

ដំណើរការ deploy៖

```bash
npm run build          # rebuild CSS បើមានការផ្លាស់ប្តូរ
git add -A
git commit -m "..."
git push
```

GitHub Pages នឹង serve ពី branch ដែលបានកំណត់ (`main` ឬ `gh-pages`) → Settings → Pages។

## រចនាសម្ព័ន្ធគម្រោង (Project structure)

```
saladigital-main/
├── *.html              # ទំព័រនីមួយៗ (index, student, admin, honor, report…)
├── api.js              # Google Apps Script endpoint URL
├── src/input.css       # Tailwind entry (@tailwind base/components/utilities)
├── dist/tailwind.css   # CSS ដែល build រួច (committed)
├── tailwind.config.js  # ពណ៌/font/content globs
└── package.json        # scripts + devDependencies
```

## ⚠️ កំណត់ចំណាំសុវត្ថិភាព (Security notes)

- ទំព័រ admin មួយចំនួន (`admin.html`, `honor*.html`, `ranking-table.html`, `students-result4admin.html`) ប្រើ password ដែល hardcode ក្នុង client-side JS — នេះគ្រាន់តែលាក់ UI ប៉ុណ្ណោះ មិនមែនជាសុវត្ថិភាពពិតប្រាកដទេ។ ការការពារពិតប្រាកដត្រូវពឹងលើ **Supabase RLS**។
- ត្រូវប្រាកដថា RLS policies បានចាក់សោការ INSERT/UPDATE/DELETE សម្រាប់ `anon` role។
- កុំ commit `service_role` key ចូល repo ឡើយ។
