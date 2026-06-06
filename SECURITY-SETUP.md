# 🔒 SECURITY SETUP — SalaDigital (Supabase project `bcezphbxnimyhtylkvrx`)

ឯកសារនេះពន្យល់ពីការផ្លាស់ប្ដូរ security និងជំហានដែល **អ្នកត្រូវធ្វើនៅ Supabase dashboard**
ដើម្បីឲ្យការ login ថ្មីការពារ data បានពិតប្រាកដ។

---

## ✅ អ្វីដែលបានផ្លាស់ប្ដូររួច (កូដ — frontend)

ទំព័រ admin ទាំងអស់បានប្ដូរពីពាក្យសម្ងាត់ hardcode `H@nm@m64` (ការពារក្លែងក្លាយ)
ទៅ **Supabase Auth ពិតប្រាកដ** (email/password) តាមរយៈ module រួម `admin-auth.js`៖

| ទំព័រ | Login | ចាកចេញ |
|---|---|---|
| `admin.html` | ✅ Supabase Auth | ✅ |
| `ranking-table.html` | ✅ Supabase Auth | ✅ |
| `students-result4admin.html` | ✅ Supabase Auth | ✅ |
| `honor4admin.html` | ✅ Supabase Auth | ✅ |
| `honor.html` | ✅ Supabase Auth | ✅ |
| `table_exam (1).html` | ✅ Supabase Auth | (gate only) |

ឥឡូវ៖ គ្មានពាក្យសម្ងាត់ក្នុង source ទៀតទេ · គណនីដកហូត/កែបាន · session នៅ login ពេល reload។

> **ចំណាំ៖ anon key គឺ public ដោយចេតនា** (Supabase រចនាបែបនេះ)។
> ការដាក់វានៅ Vercel env var **ក៏មិនលាក់បានដែរ** (static site បញ្ជូនទៅ browser ដដែល)។
> 👉 Security ពិតប្រាកដមកពី **RLS policies ខាងក្រោម** មិនមែនការលាក់ key ទេ។

## 🏠 Login នៅទំព័រដើម (Home)

`index.html` ឥឡូវមានប៊ូតុង **"🔒 រដ្ឋបាល"** (nav)។ ចុច → login (Supabase Auth)។
- មិនទាន់ login៖ public ឃើញ home ធម្មតា (មុខងារ admin លាក់)។
- Login ជា admin៖ លេច **របារឧបករណ៍រដ្ឋបាល** (links ទៅ admin tools ទាំងអស់) + ប៊ូតុង "ចាកចេញ"។
- Session ត្រូវ share រវាងគ្រប់ទំព័រ (Supabase localStorage) → login ម្ដង ប្រើបានគ្រប់ទំព័រ admin ដោយមិនសុំ login ម្ដងទៀត។

## 🌫️ Environment Variables នៅ Vercel

Config Supabase មកពី `env.js` ដែល **បង្កើតស្វ័យប្រវត្តិពេល build** (`generate-env.js`) ពី Vercel env vars។

**ដាក់នៅ Vercel** → Project → **Settings → Environment Variables** → បន្ថែម៖
| Name | Value |
|---|---|
| `SUPABASE_URL` | `https://bcezphbxnimyhtylkvrx.supabase.co` |
| `SUPABASE_ANON_KEY` | (anon key របស់ project មេ) |

រួច **Redeploy**។ ពេល build, Vercel រត់ `npm run build` → `generate-env.js` យកតម្លៃទាំងនេះសរសេរ `env.js`។
បើមិនកំណត់ env vars → ប្រើ fallback (តម្លៃ public ដែលមានស្រាប់) ដូច្នេះមិនខូចឡើយ។
(`env.js` ត្រូវ gitignore — មិន commit; បង្កើតពេល build/dev។)

---

## 🟥 ជំហានដែលអ្នកត្រូវធ្វើ (ខ្ញុំចូល dashboard របស់អ្នកមិនបាន)

### ជំហាន ១ — បង្កើតគណនី admin
Supabase Dashboard → **Authentication → Users → Add user**
- បំពេញ **Email** + **Password**
- ☑️ គូស **Auto Confirm User** (ដើម្បីចូលបានភ្លាម ដោយមិនបាច់ confirm email)

### ជំហាន ២ — បិទការ signup សាធារណៈ (សំខាន់!)
ឥឡូវ `disable_signup = false` → **អ្នកណាក៏អាចបង្កើតគណនីបាន**។
Dashboard → **Authentication → Sign In / Providers → Email** → បិទ
**"Allow new users to sign up"** → **Save**។

### ជំហាន ៣ — Run SQL ខាងក្រោម
Dashboard → **SQL Editor** → New query → paste ទាំងអស់ → **Run**។
(កុំភ្លេចប្ដូរ email នៅ `insert into public.app_admins` ឲ្យត្រូវនឹង email admin ជំហាន ១)

```sql
-- =============================================================
-- SalaDigital — RLS Security Setup
-- =============================================================

-- 1) តារាងកំណត់ admin (តាម email)
create table if not exists public.app_admins (
  email text primary key,
  created_at timestamptz default now()
);
alter table public.app_admins enable row level security;
-- គ្មាន policy => anon/authenticated អានមិនបាន (តែ dashboard/service_role ប៉ុណ្ណោះ)

-- 👉 ប្ដូរ email នេះឲ្យត្រូវនឹង admin របស់អ្នក (ជំហាន ១)
insert into public.app_admins (email) values ('admin@your-school.com')
on conflict (email) do nothing;

-- 2) helper៖ តើ user បច្ចុប្បន្នជា admin?
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.app_admins a
    where a.email = (auth.jwt() ->> 'email')
  );
$$;

-- 3) RLS៖ អានបន្តសាធារណៈ (ទំព័រ public ត្រូវការ) · សរសេរ = admin ប៉ុណ្ណោះ
do $$
declare t text;
begin
  foreach t in array array[
    'student_scores','semester_scores','annual_scores',
    'config_max_scores','teacher_info','school_data',
    'student_profile','home_content'
  ] loop
    execute format('alter table public.%I enable row level security;', t);

    -- READ៖ បន្តឲ្យសាធារណៈអាន
    execute format('drop policy if exists "public_read_%1$s" on public.%1$I;', t);
    execute format(
      'create policy "public_read_%1$s" on public.%1$I for select to anon, authenticated using (true);', t);

    -- WRITE (insert/update/delete)៖ admin ប៉ុណ្ណោះ
    execute format('drop policy if exists "admin_write_%1$s" on public.%1$I;', t);
    execute format(
      'create policy "admin_write_%1$s" on public.%1$I for all to authenticated using (public.is_admin()) with check (public.is_admin());', t);
  end loop;
end $$;
```

> ⚠️ **ពិនិត្យ policies ចាស់៖** Dashboard → Authentication → Policies។
> បើមាន policy ចាស់ដែលអនុញ្ញាត `anon` សរសេរ (insert/update/delete) សូម **លុបវាចេញ**
> បើមិនដូច្នោះ ការ lock សរសេរខាងលើនឹងគ្មានប្រសិទ្ធភាព។

### ជំហាន ៤ (ជម្រើស) — Lock PII (`student_profile`) ឲ្យអានបានតែ admin
`student_profile` មាន PII (អាសយដ្ឋាន, ឈ្មោះ/មុខរបរ ឪពុកម្ដាយ)។ បើចង់ការពារ៖

```sql
-- ប្ដូរការអាន student_profile ទៅ admin ប៉ុណ្ណោះ
drop policy if exists "public_read_student_profile" on public.student_profile;
create policy "admin_read_student_profile" on public.student_profile
  for select to authenticated using (public.is_admin());
```

បើអនុវត្តជំហាន ៤៖ ទំព័រ admin ត្រូវ **ផ្ញើ token** (មិនមែន anon) ពេលអាន។ ប្រាប់ខ្ញុំ ខ្ញុំនឹង
ប្ដូរ `student_idcard.html` (និងទំព័រដែលអាន student_profile) ឲ្យប្រើ `AdminAuth.authHeaders()`។
⚠️ ត្រូវផ្ទៀងផ្ទាត់ជាមុនថា ទំព័រ public (`student.html`) មិនអាន `student_profile` ទេ បើមិនដូច្នោះវានឹងខូច។

---

## ⚠️ ត្រូវធ្វើបន្ត (out of scope ឥឡូវ)

- `input.html` និង `bot-admin.html` **សរសេរ** ទៅ DB ដោយ anon key — បន្ទាប់ពី lock writes
  (ជំហាន ៣) ពួកវានឹង **សរសេរលែងបាន**។ ត្រូវ migrate ពួកវាទៅ Supabase Auth ដែរ
  (ប្រើ `admin-auth.js` + `AdminAuth.authHeaders()`)។ ប្រាប់ខ្ញុំ ខ្ញុំធ្វើបាន។
- `input-scores.html` ប្រើ Supabase project ផ្សេង (`jmyfcgtvwlbtzfxgmyai`) — មិនពាក់ព័ន្ធនឹង setup នេះ។
