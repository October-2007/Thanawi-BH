/* إنشاء حساب Thanawi BH (2026-12-31) — بطلب Sayed: «ضيف انشاء حساب و
   لاتنسى تطلب المستوى الدراسي من كل طالب بشكل انيق عشان يوصلهم
   الاشعارات اللي تخصهم بس». الحساب ببريد وكلمة مرور أو Google عبر
   Firebase Auth، والمستوى والتخصص ينحفظان في ملف الطالب وينربطان
   بتفضيلات الإشعارات فورًا. */
(function () {
  "use strict";
  var TRACKS = {
    1: [["a", "المستوى الأول أ", "Level 1 A"], ["b", "المستوى الأول ب", "Level 1 B"]],
    2: [["lit", "الأدبي", "Literary"], ["chem", "كيم - حيا", "Chem-Bio"],
        ["phys", "فيز - ريض", "Phys-Math"], ["com", "التجاري", "Commercial"]],
    3: [["lit", "الأدبي", "Literary"], ["chem", "كيم - حيا", "Chem-Bio"],
        ["phys", "فيز - ريض", "Phys-Math"], ["com", "التجاري", "Commercial"]]
  };
  var LEVELS = [[1, "أول ثانوي", "Grade 10"], [2, "ثاني ثانوي", "Grade 11"], [3, "ثالث ثانوي", "Grade 12"]];
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function L(ar, en) { return lang() === "en" ? en : ar; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function loadPrefs() {
    try {
      var raw = JSON.parse(localStorage.getItem("thanawi-notify-prefs") || "{}");
      return { level: [1, 2, 3].indexOf(raw.level) !== -1 ? raw.level : 0,
               track: typeof raw.track === "string" ? raw.track : "" };
    } catch (e) { return { level: 0, track: "" }; }
  }
  var sel = loadPrefs();
  var mode = "signup"; /* signup | login */
  var busy = false;
  var currentUser = null;
  var profile = null;

  /* ---------- نافذة الحساب ---------- */
  var backdrop = document.createElement("div");
  backdrop.className = "account-backdrop";
  backdrop.hidden = true;
  backdrop.innerHTML =
    '<section class="account-card" role="dialog" aria-modal="true" aria-labelledby="account-title" data-no-translate>' +
    '<button type="button" class="account-close" id="account-close" aria-label="إغلاق">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<img class="account-logo" src="logo-transparent.svg?v=1799845200" alt="" width="1151" height="509">' +
    '<h2 id="account-title"></h2>' +
    '<p class="account-sub" id="account-sub"></p>' +
    '<div class="account-tabs" role="tablist">' +
    '<button type="button" id="account-tab-signup" role="tab"></button>' +
    '<button type="button" id="account-tab-login" role="tab"></button></div>' +
    '<form id="account-form" novalidate>' +
    '<label class="account-field" id="account-name-field"><span id="account-name-label"></span>' +
    '<span class="account-input"><input id="account-name" type="text" autocomplete="name" maxlength="60">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></span></label>' +
    '<label class="account-field"><span id="account-email-label"></span>' +
    '<span class="account-input"><input id="account-email" type="email" autocomplete="email" dir="ltr" placeholder="name@example.com">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></span></label>' +
    '<label class="account-field"><span id="account-pass-label"></span>' +
    '<span class="account-input"><input id="account-pass" type="password" autocomplete="new-password" minlength="6">' +
    '<button type="button" class="account-eye" id="account-eye" aria-label="إظهار كلمة المرور">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label>' +
    '<div class="account-levels-wrap" id="account-levels-wrap">' +
    '<span class="account-levels-label" id="account-level-label"></span>' +
    '<div class="account-levels" id="account-levels" role="group"></div>' +
    '<span class="account-levels-label" id="account-track-label"></span>' +
    '<div class="account-tracks" id="account-tracks" role="group"></div>' +
    '<p class="account-level-note" id="account-level-note"></p></div>' +
    '<p class="account-error" id="account-error" role="alert" hidden></p>' +
    '<button type="submit" class="account-submit" id="account-submit"></button>' +
    '</form>' +
    '<div class="account-or" id="account-or"></div>' +
    '<button type="button" class="account-google" id="account-google">' +
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9Z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16 44 24 44Z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9Z"/></svg>' +
    '<span id="account-google-label"></span></button>' +
    '<button type="button" class="account-later" id="account-later"></button>' +
    '</section>';
  document.body.appendChild(backdrop);

  function el(id) { return backdrop.querySelector("#" + id); }
  var errorEl = el("account-error");

  function levelName(lv) {
    var f = LEVELS.filter(function (x) { return x[0] === lv; })[0];
    return f ? L(f[1], f[2]) : "";
  }
  function trackName(lv, tr) {
    var f = (TRACKS[lv] || []).filter(function (x) { return x[0] === tr; })[0];
    return f ? L(f[1], f[2]) : "";
  }

  function renderLevels() {
    el("account-level-label").textContent = L("مستواك الدراسي", "Your level");
    el("account-track-label").textContent = L("تخصصك", "Your track");
    el("account-level-note").textContent = L(
      "عشان توصلك بس إشعارات البثوث والامتحانات اللي تخص مستواك وتخصصك.",
      "So you only get broadcast and exam alerts for your level and track.");
    var box = el("account-levels");
    box.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "account-level lv" + lv[0] + (sel.level === lv[0] ? " active" : "");
      b.setAttribute("aria-pressed", sel.level === lv[0] ? "true" : "false");
      b.innerHTML = '<span class="account-level-num">' + lv[0] + '</span><span>' + esc(L(lv[1], lv[2])) + "</span>";
      b.addEventListener("click", function () {
        sel.level = lv[0];
        if (!(TRACKS[sel.level] || []).some(function (x) { return x[0] === sel.track; })) sel.track = "";
        renderLevels();
      });
      box.appendChild(b);
    });
    var tbox = el("account-tracks");
    tbox.innerHTML = "";
    (TRACKS[sel.level] || []).forEach(function (tr) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "notify-chip" + (sel.track === tr[0] ? " active" : "");
      b.textContent = L(tr[1], tr[2]);
      b.setAttribute("aria-pressed", sel.track === tr[0] ? "true" : "false");
      b.addEventListener("click", function () {
        sel.track = sel.track === tr[0] ? "" : tr[0];
        renderLevels();
      });
      tbox.appendChild(b);
    });
    el("account-track-label").style.display = sel.level ? "" : "none";
    tbox.style.display = sel.level ? "" : "none";
  }

  function render() {
    var signup = mode === "signup";
    el("account-title").textContent = signup
      ? L("أنشئ حسابك في Thanawi BH", "Create your Thanawi BH account")
      : L("سجّل دخولك", "Sign in");
    el("account-sub").textContent = L(
      "احفظ مستواك وتخصصك، وتوصلك بس الإشعارات اللي تخصك.",
      "Save your level and track, and only get alerts that matter to you.");
    el("account-tab-signup").textContent = L("إنشاء حساب جديد", "Create account");
    el("account-tab-login").textContent = L("تسجيل الدخول", "Sign in");
    el("account-tab-signup").classList.toggle("active", signup);
    el("account-tab-login").classList.toggle("active", !signup);
    el("account-name-field").style.display = signup ? "" : "none";
    el("account-levels-wrap").style.display = signup ? "" : "none";
    el("account-name-label").textContent = L("الاسم الكامل", "Full name");
    el("account-name").placeholder = L("مثال: سارة أحمد", "e.g. Sara Ahmed");
    el("account-email-label").textContent = L("البريد الإلكتروني", "Email");
    el("account-pass-label").textContent = L("كلمة المرور", "Password");
    el("account-pass").placeholder = L("أحرف على الأقل 6", "At least 6 characters");
    el("account-pass").autocomplete = signup ? "new-password" : "current-password";
    el("account-submit").textContent = busy
      ? L("جارٍ…", "Working…")
      : (signup ? L("إنشاء الحساب", "Create account") : L("تسجيل الدخول", "Sign in"));
    el("account-submit").disabled = busy;
    el("account-google").disabled = busy;
    el("account-or").textContent = L("أو", "or");
    el("account-google-label").textContent = L("المتابعة بحساب Google", "Continue with Google");
    el("account-later").textContent = L("بعدين", "Later");
    renderLevels();
    renderSettingsSection();
  }

  function showError(msg) {
    errorEl.textContent = msg || "";
    errorEl.hidden = !msg;
  }
  function open(m) {
    mode = m || "signup";
    showError("");
    render();
    backdrop.hidden = false;
    document.body.classList.add("account-open");
    setTimeout(function () { el(mode === "signup" ? "account-name" : "account-email").focus(); }, 60);
  }
  function close() {
    backdrop.hidden = true;
    document.body.classList.remove("account-open");
    try { localStorage.setItem("thanawi-account-prompt", "seen"); } catch (e) {}
  }
  el("account-close").addEventListener("click", close);
  el("account-later").addEventListener("click", close);
  backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) close(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !backdrop.hidden) close(); });
  el("account-tab-signup").addEventListener("click", function () { mode = "signup"; showError(""); render(); });
  el("account-tab-login").addEventListener("click", function () { mode = "login"; showError(""); render(); });
  el("account-eye").addEventListener("click", function () {
    var p = el("account-pass");
    p.type = p.type === "password" ? "text" : "password";
    p.focus();
  });

  /* ---------- ربط المستوى بالإشعارات ---------- */
  function applyPrefs(level, track) {
    if (!level) return;
    var prefs = { level: level, track: track || "" };
    try { localStorage.setItem("thanawi-notify-prefs", JSON.stringify(prefs)); } catch (e) {}
    sel = { level: level, track: track || "" };
    document.dispatchEvent(new CustomEvent("thanawi-prefs-changed", { detail: prefs }));
  }

  function saveProfile(user, name) {
    return window.ThanawiDB.init().then(function (ctx) {
      var ref = ctx.db.collection("students").doc(user.uid);
      return ref.get().then(function (snap) {
        var now = window.firebase.firestore.FieldValue.serverTimestamp();
        var data = {
          name: (name || user.displayName || "").slice(0, 60),
          email: (user.email || "").slice(0, 120),
          level: sel.level || (snap.exists ? snap.data().level : 0) || 1,
          track: sel.track || "",
          updatedAt: now
        };
        if (!snap.exists) data.createdAt = now;
        else if (snap.data().createdAt) data.createdAt = snap.data().createdAt;
        return ref.set(data).then(function () { return data; });
      });
    });
  }

  function finish(user, name) {
    return saveProfile(user, name).then(function (data) {
      profile = data;
      applyPrefs(data.level, data.track);
      close();
      renderSettingsSection();
    });
  }

  function friendlyError(err) {
    var code = (err && err.code) || "";
    var map = {
      "auth/email-already-in-use": L("ذا البريد عنده حساب من قبل، سجّل دخولك.", "This email already has an account — sign in instead."),
      "auth/invalid-email": L("البريد مو صحيح، تأكد منه.", "That email looks invalid."),
      "auth/weak-password": L("كلمة المرور قصيرة، خلها 6 أحرف على الأقل.", "Password is too short — at least 6 characters."),
      "auth/wrong-password": L("كلمة المرور غلط.", "Wrong password."),
      "auth/user-not-found": L("ما لقينا حساب بذا البريد، أنشئ حساب جديد.", "No account with this email — create one."),
      "auth/invalid-credential": L("البريد أو كلمة المرور غلط.", "Email or password is incorrect."),
      "auth/too-many-requests": L("محاولات واجد، انتظر شوي وجرّب مرة ثانية.", "Too many attempts — wait a bit and try again."),
      "auth/network-request-failed": L("ما فيه اتصال، تأكد من الإنترنت وجرّب مرة ثانية.", "No connection — check your internet and retry."),
      "auth/popup-closed-by-user": L("سكّرت نافذة Google قبل ما تكمل.", "The Google window was closed before finishing."),
      "auth/operation-not-allowed": L("إنشاء الحساب بالبريد مو مفعّل للحين، استخدم Google.", "Email sign-up is not enabled yet — use Google.")
    };
    return map[code] || L("ما ضبط، جرّب مرة ثانية.", "Something went wrong, please try again.");
  }

  el("account-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (busy) return;
    var name = el("account-name").value.trim();
    var email = el("account-email").value.trim();
    var pass = el("account-pass").value;
    if (mode === "signup") {
      if (!name) return showError(L("اكتب اسمك الكامل.", "Enter your full name."));
      if (!sel.level) return showError(L("اختر مستواك الدراسي عشان توصلك الإشعارات اللي تخصك بس.", "Pick your level so you only get alerts that matter to you."));
    }
    if (!email || email.indexOf("@") === -1) return showError(L("اكتب بريدك الإلكتروني.", "Enter your email."));
    if (pass.length < 6) return showError(L("كلمة المرور 6 أحرف على الأقل.", "Password must be at least 6 characters."));
    busy = true; showError(""); render();
    window.ThanawiDB.init().then(function (ctx) {
      var auth = ctx.auth;
      if (mode === "login") {
        return auth.signInWithEmailAndPassword(email, pass).then(function (cred) {
          return finish(cred.user, "");
        });
      }
      var cred = window.firebase.auth.EmailAuthProvider.credential(email, pass);
      var anon = auth.currentUser && auth.currentUser.isAnonymous ? auth.currentUser : null;
      var job = anon
        ? anon.linkWithCredential(cred).catch(function (err) {
            if (err && err.code === "auth/email-already-in-use") {
              return auth.signInWithEmailAndPassword(email, pass);
            }
            throw err;
          })
        : auth.createUserWithEmailAndPassword(email, pass);
      return job.then(function (res) {
        var user = res.user;
        return user.updateProfile({ displayName: name }).catch(function () {})
          .then(function () { return finish(user, name); });
      });
    }).then(function () {
      busy = false; render();
    }).catch(function (err) {
      busy = false;
      showError(friendlyError(err));
      render();
    });
  });

  el("account-google").addEventListener("click", function () {
    if (busy) return;
    if (mode === "signup" && !sel.level) {
      return showError(L("اختر مستواك الدراسي أولًا عشان توصلك الإشعارات اللي تخصك بس.", "Pick your level first so you only get alerts that matter to you."));
    }
    busy = true; showError(""); render();
    window.ThanawiDB.init().then(function (ctx) {
      var provider = new window.firebase.auth.GoogleAuthProvider();
      var anon = ctx.auth.currentUser && ctx.auth.currentUser.isAnonymous ? ctx.auth.currentUser : null;
      var job = anon
        ? anon.linkWithPopup(provider).catch(function (err) {
            if (err && (err.code === "auth/credential-already-in-use" || err.code === "auth/email-already-in-use")) {
              return ctx.auth.signInWithPopup(provider);
            }
            throw err;
          })
        : ctx.auth.signInWithPopup(provider);
      return job.then(function (res) { return finish(res.user, ""); });
    }).then(function () {
      busy = false; render();
    }).catch(function (err) {
      busy = false;
      if (!err || err.code !== "auth/cancelled-popup-request") showError(friendlyError(err));
      render();
    });
  });

  /* ---------- قسم الحساب في الإعدادات + القائمة الجانبية ---------- */
  var USER_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';
  var settingsSection = null;
  function renderSettingsSection() {
    var panel = document.querySelector(".settings-panel");
    if (!panel) return;
    if (!settingsSection) {
      settingsSection = document.createElement("div");
      settingsSection.className = "settings-section";
      settingsSection.id = "account-settings";
      settingsSection.setAttribute("data-no-translate", "");
      var head = panel.querySelector(".settings-head");
      if (head && head.nextSibling) panel.insertBefore(settingsSection, head.nextSibling);
      else panel.appendChild(settingsSection);
    }
    if (currentUser && !currentUser.isAnonymous) {
      var nm = (profile && profile.name) || currentUser.displayName || currentUser.email || "";
      var lv = profile && profile.level ? levelName(profile.level) : "";
      var tr = profile && profile.track ? trackName(profile.level, profile.track) : "";
      settingsSection.innerHTML =
        "<h3>" + esc(L("حسابك", "Your account")) + "</h3>" +
        '<div class="settings-row account-row"><span class="settings-row-icon" aria-hidden="true">' + USER_ICON + "</span>" +
        '<span class="settings-row-text"><strong>' + esc(nm) + "</strong><small>" +
        esc([lv, tr].filter(Boolean).join(" · ") || currentUser.email || "") + "</small></span></div>" +
        '<div class="account-settings-actions">' +
        '<button type="button" class="account-mini" id="account-edit-level">' + esc(L("غيّر مستواك وتخصصك", "Change level & track")) + "</button>" +
        '<button type="button" class="account-mini danger" id="account-signout">' + esc(L("تسجيل الخروج", "Sign out")) + "</button></div>";
      settingsSection.querySelector("#account-edit-level").addEventListener("click", function () {
        if (profile) sel = { level: profile.level || 0, track: profile.track || "" };
        open("signup");
        el("account-title").textContent = L("مستواك وتخصصك", "Your level & track");
      });
      settingsSection.querySelector("#account-signout").addEventListener("click", function () {
        window.ThanawiDB.init().then(function (ctx) { return ctx.auth.signOut(); })
          .then(function () { currentUser = null; profile = null; renderSettingsSection(); renderMenuEntry(); })
          .catch(function () {});
      });
    } else {
      settingsSection.innerHTML =
        "<h3>" + esc(L("حسابك", "Your account")) + "</h3>" +
        '<button type="button" class="settings-row" id="account-open-settings">' +
        '<span class="settings-row-icon" aria-hidden="true">' + USER_ICON + "</span>" +
        '<span class="settings-row-text"><strong>' + esc(L("إنشاء حساب / تسجيل الدخول", "Create account / Sign in")) + "</strong><small>" +
        esc(L("احفظ مستواك وتوصلك بس الإشعارات اللي تخصك", "Save your level and only get alerts that matter to you")) +
        "</small></span></button>";
      settingsSection.querySelector("#account-open-settings").addEventListener("click", function () { open("signup"); });
    }
  }

  var menuBtn = null;
  function renderMenuEntry() {
    var box = document.querySelector(".side-menu-settings");
    if (!box) return;
    if (!menuBtn) {
      menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.className = "side-menu-setting";
      menuBtn.id = "account-open-menu";
      menuBtn.setAttribute("data-no-translate", "");
      menuBtn.addEventListener("click", function () { open(currentUser && !currentUser.isAnonymous ? "login" : "signup"); });
      box.insertBefore(menuBtn, box.firstChild);
    }
    var label = currentUser && !currentUser.isAnonymous
      ? ((profile && profile.name) || currentUser.displayName || L("حسابك", "Your account"))
      : L("إنشاء حساب", "Create account");
    menuBtn.innerHTML = '<span class="side-menu-icon" aria-hidden="true">' + USER_ICON + "</span>" +
      '<span class="side-menu-label">' + esc(label) + "</span>";
  }

  /* ---------- حالة الدخول ---------- */
  if (window.ThanawiDB && window.ThanawiDB.onAuth) {
    window.ThanawiDB.onAuth(function (user) {
      currentUser = user;
      if (user && !user.isAnonymous) {
        window.ThanawiDB.init().then(function (ctx) {
          return ctx.db.collection("students").doc(user.uid).get();
        }).then(function (snap) {
          if (snap.exists) {
            profile = snap.data();
            if (profile.level) applyPrefs(profile.level, profile.track || "");
          }
          renderSettingsSection(); renderMenuEntry();
        }).catch(function () { renderSettingsSection(); renderMenuEntry(); });
      } else {
        profile = null;
        renderSettingsSection(); renderMenuEntry();
      }
    });
    /* تهيئة Firebase عشان نعرف حالة الدخول ونعرض الحساب */
    window.ThanawiDB.init().catch(function () {});
  }
  renderSettingsSection();
  renderMenuEntry();
  new MutationObserver(function () { render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* طلب أنيق أول مرة: إذا الطالب ما اختار مستواه بعد، نطلب منه مرة وحدة */
  setTimeout(function () {
    try {
      if (localStorage.getItem("thanawi-account-prompt") === "seen") return;
      if (currentUser && !currentUser.isAnonymous) return;
      if (loadPrefs().level) return;
      if (document.body.classList.contains("admin-editing")) return;
      var vote = document.getElementById("vote-prompt");
      if (vote && !vote.hidden) return;
      open("signup");
    } catch (e) {}
  }, 1400);

  window.ThanawiAccount = { open: open, close: close };
})();
