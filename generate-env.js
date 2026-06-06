/*
 * generate-env.js — បង្កើតឯកសារ env.js ពី environment variables (Vercel)
 * ------------------------------------------------------------------
 * Vercel រត់ `npm run build` ពេល deploy → script នេះអាន process.env
 * (SUPABASE_URL, SUPABASE_ANON_KEY ដែលអ្នកដាក់ក្នុង Vercel → Settings → Environment Variables)
 * រួចសរសេរ env.js ដែលកំណត់ window.ENV ឲ្យ frontend ប្រើ។
 *
 * បើ env var មិនបានកំណត់ (ឧ. local dev) → ប្រើ fallback (anon key public ដែលមានស្រាប់)។
 * env.js ត្រូវ gitignore (មិន commit) — វាបង្កើតស្វ័យប្រវត្តិពេល build/dev។
 */
const fs = require('fs');
const path = require('path');

const SUPABASE_URL =
  process.env.SUPABASE_URL || 'https://bcezphbxnimyhtylkvrx.supabase.co';
const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjZXpwaGJ4bmlteWh0eWxrdnJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4OTA2ODYsImV4cCI6MjA4ODQ2NjY4Nn0.lFzwMvdmyRXfWq1ZbJVoM6EwkLeJXXuoVGoHGjukRQc';

const out =
  '// AUTO-GENERATED at build by generate-env.js — DO NOT EDIT / DO NOT COMMIT.\n' +
  '// Values come from Vercel Environment Variables (fallback = main project public anon key).\n' +
  'window.ENV = Object.assign(window.ENV || {}, {\n' +
  '  SUPABASE_URL: ' + JSON.stringify(SUPABASE_URL) + ',\n' +
  '  SUPABASE_ANON_KEY: ' + JSON.stringify(SUPABASE_ANON_KEY) + '\n' +
  '});\n';

fs.writeFileSync(path.join(__dirname, 'env.js'), out);
console.log('[generate-env] env.js written (SUPABASE_URL=' + SUPABASE_URL + ')');
