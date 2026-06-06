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

## 🏠 Login តែម្ដង (role-based) នៅទំព័រដើម (Home)

`index.html` មានប៊ូតុង **"🔒 ចូលប្រើ"** → ជ្រើស role (៣ ផ្លូវ)៖
| Role | របៀប login | បន្ទាប់ពី login ឃើញ |
|---|---|---|
| **Admin** | email + password (role=`admin` ក្នុង profiles) | របារ Admin (ឧបករណ៍ទាំងអស់) |
| **គ្រូ** | email + password (role=`teacher`) | របារគ្រូ (បញ្ចូលពិន្ទុ · ចំណាត់ថ្នាក់ · លទ្ធផល · កិត្តិយស) |
| **សិស្ស** | → `student.html` (បញ្ចូលអត្តលេខ + captcha) | លទ្ធផលផ្ទាល់ខ្លួន |
| **ភ្ញៀវ** | គ្មាន login (បន្ត) | home/ព័ត៌មាន public |

- Role មកពីតារាង `profiles` (ជំហាន ៣)។ Session shared គ្រប់ទំព័រ → login ម្ដង។
- ទំព័រ admin enforce role៖ `admin.html`/`table_exam`/`honor4admin` = admin ប៉ុណ្ណោះ; `ranking-table`/`students-result4admin`/`honor.html` = admin ឬ គ្រូ។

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

### ជំហាន ១ — បង្កើតគណនី admin + គ្រូ
Supabase Dashboard → **Authentication → Users → Add user** (ធ្វើម្ដងសម្រាប់ admin, ម្ដងសម្រាប់គ្រូនីមួយៗ)
- បំពេញ **Email** + **Password** · ☑️ គូស **Auto Confirm User**
- (សិស្ស និងភ្ញៀវ **មិនត្រូវការ account** ទេ — សិស្សមើលលទ្ធផលតាមអត្តលេខនៅ `student.html`; ភ្ញៀវ = public)

### ជំហាន ២ — បិទការ signup សាធារណៈ (សំខាន់!)
ឥឡូវ `disable_signup = false` → **អ្នកណាក៏អាចបង្កើតគណនីបាន**។
Dashboard → **Authentication → Sign In / Providers → Email** → បិទ
**"Allow new users to sign up"** → **Save**។

### ជំហាន ៣ — Run SQL ខាងក្រោម (បង្កើត role + RLS)
Dashboard → **SQL Editor** → New query → paste → **Run**។
👉 ប្ដូរ email/ឈ្មោះ/ថ្នាក់ ក្នុង `insert ... profiles` ឲ្យត្រូវនឹង account ជំហាន ១។

```sql
-- =============================================================
-- SalaDigital — Role-based auth + RLS  (roles: admin, teacher)
-- =============================================================

-- 1) តារាង profiles (role ភ្ជាប់នឹង auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'teacher' check (role in ('admin','teacher')),
  homeroom_class text,                 -- ថ្នាក់ទទួលបន្ទុក (សម្រាប់គ្រូ) ឧ. 10A
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
-- user អានបាន profile ផ្ទាល់ខ្លួន (frontend ត្រូវការ role)
drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles for select to authenticated using (id = auth.uid());
-- (កែ profiles តែតាម dashboard/service_role — គ្មាន insert/update policy)

-- 2) assign role៖ ភ្ជាប់ account (ជំហាន ១) ទៅ role  — ប្ដូរតម្លៃឲ្យត្រូវ
insert into public.profiles (id, email, full_name, role, homeroom_class)
select u.id, u.email, 'ឈ្មោះ នាយក', 'admin', null
from auth.users u where u.email = 'admin@your-school.com'
on conflict (id) do update set role=excluded.role, full_name=excluded.full_name, homeroom_class=excluded.homeroom_class;

insert into public.profiles (id, email, full_name, role, homeroom_class)
select u.id, u.email, 'ឈ្មោះ គ្រូ', 'teacher', '10A'   -- ប្ដូរ email + ថ្នាក់
from auth.users u where u.email = 'teacher1@your-school.com'
on conflict (id) do update set role=excluded.role, full_name=excluded.full_name, homeroom_class=excluded.homeroom_class;

-- 3) helpers
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path=public as $$
  select exists (select 1 from public.profiles where id=auth.uid() and role='admin'); $$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path=public as $$
  select exists (select 1 from public.profiles where id=auth.uid() and role in ('admin','teacher')); $$;

-- 4) RLS៖ អានបន្តសាធារណៈ (public pages ត្រូវការ) · សរសេរ = staff (admin/គ្រូ)
do $$
declare t text;
begin
  foreach t in array array[
    'student_scores','semester_scores','annual_scores',
    'config_max_scores','teacher_info','school_data',
    'student_profile','home_content'
  ] loop
    execute format('alter table public.%I enable row level security;', t);
    execute format('drop policy if exists "public_read_%1$s" on public.%1$I;', t);
    execute format('create policy "public_read_%1$s" on public.%1$I for select to anon, authenticated using (true);', t);
    execute format('drop policy if exists "staff_write_%1$s" on public.%1$I;', t);
    execute format('create policy "staff_write_%1$s" on public.%1$I for all to authenticated using (public.is_staff()) with check (public.is_staff());', t);
  end loop;
end $$;
```

> ⚠️ **ពិនិត្យ policies ចាស់៖** Dashboard → Authentication → Policies — បើមាន policy ចាស់ឲ្យ `anon`
> សរសេរ សូមលុបចេញ បើមិនដូច្នោះ lock សរសេរគ្មានប្រសិទ្ធភាព (ឧ. `input.html` ដែលឥឡូវសរសេរដោយ anon)។

### ជំហាន ៤ (ជម្រើស) — ត្រឹមត្រូវជាងៈ គ្រូសរសេរបានតែថ្នាក់ខ្លួន + lock PII
```sql
-- គ្រូ៖ សរសេរ student_scores បានតែ grade = homeroom_class របស់ខ្លួន (admin = គ្រប់)
drop policy if exists "staff_write_student_scores" on public.student_scores;
create policy "staff_write_student_scores" on public.student_scores for all to authenticated
  using ( public.is_admin() or exists (select 1 from public.profiles p where p.id=auth.uid() and p.role='teacher' and p.homeroom_class = student_scores.grade) )
  with check ( public.is_admin() or exists (select 1 from public.profiles p where p.id=auth.uid() and p.role='teacher' and p.homeroom_class = student_scores.grade) );
-- ⚠️ ត្រូវឲ្យ format homeroom_class ត្រូវគ្នានឹង student_scores.grade ពិតប្រាកដ។

-- Lock PII (student_profile) ឲ្យអានបានតែ staff (បើ student.html មិនអានវា)
-- drop policy if exists "public_read_student_profile" on public.student_profile;
-- create policy "staff_read_student_profile" on public.student_profile for select to authenticated using (public.is_staff());
```

បើ lock PII reads៖ ទំព័រ admin/idcard ត្រូវផ្ញើ token (`AdminAuth.authHeaders()`) — ប្រាប់ខ្ញុំ ខ្ញុំប្ដូរឲ្យ។

---

## ⚠️ ត្រូវធ្វើបន្ត (out of scope ឥឡូវ)

- `input.html` និង `bot-admin.html` **សរសេរ** ទៅ DB ដោយ anon key — បន្ទាប់ពី lock writes
  (ជំហាន ៣) ពួកវានឹង **សរសេរលែងបាន**។ ត្រូវ migrate ពួកវាទៅ Supabase Auth ដែរ
  (ប្រើ `admin-auth.js` + `AdminAuth.authHeaders()`)។ ប្រាប់ខ្ញុំ ខ្ញុំធ្វើបាន។
- `input-scores.html` ប្រើ Supabase project ផ្សេង (`jmyfcgtvwlbtzfxgmyai`) — មិនពាក់ព័ន្ធនឹង setup នេះ។
