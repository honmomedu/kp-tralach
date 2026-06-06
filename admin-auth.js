/*
 * admin-auth.js — ការចូលរដ្ឋបាលរួម (Shared Admin Login) ដោយ Supabase Auth
 * --------------------------------------------------------------------------
 * ជំនួសពាក្យសម្ងាត់ hardcode (H@nm@m64) ដែលជា "ការពារក្លែងក្លាយ"
 * ដោយ Supabase Auth ពិតប្រាកដ (email/password, ដកហូត/កែបាន, គ្មាន secret ក្នុង source)។
 *
 * សម្គាល់សុវត្ថិភាព៖ anon key ខាងក្រោម ត្រូវបានរចនាឲ្យ "public" ដោយ Supabase
 *   — security ពិតប្រាកដមកពី RLS policies (មើល SECURITY-SETUP.sql) មិនមែនការលាក់ key ទេ។
 *
 * របៀបប្រើ (ដាក់ scripts តាមលំដាប់នេះ)៖
 *   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
 *   <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
 *   <script src="admin-auth.js"></script>
 *   ...
 *   AdminAuth.protect({ onReady: initPage });
 *   ឬ កំណត់ element ដែលត្រូវបង្ហាញ៖ AdminAuth.protect({ reveal: ['admin-controls'], onReady: initPage })
 */
(function (global) {
  "use strict";

  // Project មេ (កន្លែងផ្ទុក data admin)។ config មកពី window.ENV (env.js បង្កើតពី Vercel env vars)
  // — fallback = anon key public ដោយចេតនា (ការពារពិតប្រាកដ = RLS)។
  var _env = global.ENV || {};
  var SUPABASE_URL = _env.SUPABASE_URL || "https://bcezphbxnimyhtylkvrx.supabase.co";
  var SUPABASE_ANON_KEY = _env.SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjZXpwaGJ4bmlteWh0eWxrdnJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4OTA2ODYsImV4cCI6MjA4ODQ2NjY4Nn0.lFzwMvdmyRXfWq1ZbJVoM6EwkLeJXXuoVGoHGjukRQc";

  if (!global.supabase || !global.supabase.createClient) {
    console.error("[AdminAuth] supabase-js មិនទាន់ load។ ត្រូវដាក់ <script src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'> មុន admin-auth.js");
  }
  if (!global.Swal) {
    console.error("[AdminAuth] SweetAlert2 មិនទាន់ load។ ត្រូវដាក់ <script src='https://cdn.jsdelivr.net/npm/sweetalert2@11'> មុន admin-auth.js");
  }

  var _sb = global.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  var _session = null;

  function _reveal(ids) {
    (ids || ["main-ui"]).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.classList.remove("hidden"); el.style.display = "block"; }
    });
  }

  // បង្ហាញផ្ទាំង login។ cancellable=true => មានប៊ូតុងបោះបង់ (សម្រាប់ home);
  // cancellable=false => បង្ខំ login (សម្រាប់ទំព័រ admin protect)
  async function _login(cancellable) {
    var res = await Swal.fire({
      title: "🔒 ចូលផ្ទាំងរដ្ឋបាល",
      html:
        '<input id="aa-email" class="swal2-input" type="email" autocomplete="username" placeholder="អ៊ីមែល">' +
        '<input id="aa-pass" class="swal2-input" type="password" autocomplete="current-password" placeholder="ពាក្យសម្ងាត់">',
      focusConfirm: false,
      allowOutsideClick: !!cancellable,
      allowEscapeKey: !!cancellable,
      showCancelButton: !!cancellable,
      cancelButtonText: "បោះបង់",
      confirmButtonText: "ចូល",
      confirmButtonColor: "#2563eb",
      showLoaderOnConfirm: true,
      preConfirm: async function () {
        var email = (document.getElementById("aa-email").value || "").trim();
        var password = document.getElementById("aa-pass").value || "";
        if (!email || !password) { Swal.showValidationMessage("សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់"); return false; }
        var out = await _sb.auth.signInWithPassword({ email: email, password: password });
        if (out.error) { Swal.showValidationMessage("ចូលមិនបាន៖ " + out.error.message); return false; }
        return out.data.session;
      }
    });
    return res.value || null;
  }

  // ការពារទំព័រ៖ បើមាន session រួច → បន្ត; បើអត់ → សុំ login
  async function protect(opts) {
    opts = opts || {};
    try {
      var got = await _sb.auth.getSession();
      _session = got.data.session;
    } catch (e) { _session = null; }

    while (!_session) {
      _session = await _login();
    }

    _reveal(opts.reveal || ["main-ui"]);
    if (typeof opts.onReady === "function") opts.onReady(_session);
    return _session;
  }

  // access_token របស់ user ដែលចូល (ឬ anon key បើមិនទាន់ចូល) — ប្រើពេល RLS ត្រូវការ token
  // ពិនិត្យ session ដែលមានស្រាប់ (មិន prompt) — សម្រាប់ home page បង្ហាញ/លាក់ menu admin
  async function currentSession() {
    try { var got = await _sb.auth.getSession(); _session = got.data.session; }
    catch (e) { _session = null; }
    return _session;
  }

  // បើកផ្ទាំង login ដោយផ្ទាល់ (សម្រាប់ប៊ូតុង "ចូលរដ្ឋបាល" នៅ home, cancel បាន) — ត្រឡប់ session ឬ null
  async function promptLogin() {
    var s = await _login(true);
    if (s) _session = s;
    return s;
  }

  function token() { return (_session && _session.access_token) || SUPABASE_ANON_KEY; }

  // headers សម្រាប់ហៅ Supabase REST ក្នុងនាមជា admin (apikey=anon, Bearer=user token)
  function authHeaders(extra) {
    var base = { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + token(), "Content-Type": "application/json" };
    if (extra) { for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) base[k] = extra[k]; } }
    return base;
  }

  async function logout() {
    try { await _sb.auth.signOut(); } finally { location.href = "index.html"; }
  }

  function user() { return _session && _session.user ? _session.user : null; }

  global.AdminAuth = {
    protect: protect,
    currentSession: currentSession,
    promptLogin: promptLogin,
    token: token,
    authHeaders: authHeaders,
    logout: logout,
    user: user,
    client: _sb,
    SUPABASE_URL: SUPABASE_URL,
    SUPABASE_ANON_KEY: SUPABASE_ANON_KEY
  };
})(window);
