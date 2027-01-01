/* إنشاء حساب Thanawi BH (2026-12-31) — بطلب Sayed: «ضيف انشاء حساب و
   لاتنسى تطلب المستوى الدراسي من كل طالب بشكل انيق عشان يوصلهم
   الاشعارات اللي تخصهم بس». الحساب ببريد وكلمة مرور أو Google عبر
   Firebase Auth، والمستوى والتخصص ينحفظان في ملف الطالب وينربطان
   بتفضيلات الإشعارات فورًا. */
(function () {
  "use strict";
  /* بطلب Sayed: «بس في التطبيق» — إنشاء الحساب وطلب المستوى في تطبيق
     الأندرويد بس، وما يطلع في المتصفح لا نافذة ولا زر ولا قسم إعدادات. */
  if ((navigator.userAgent || "").indexOf("ThanawiBHAndroid") === -1) return;
  var TRACKS = {
    1: [["a", "فيز102 · حيا102 · قصد101 · تقن107 · تقن108", "فيز102 · حيا102 · قصد101 · تقن107 · تقن108"], ["b", "كيم102 · اسر102 · تقن107 · تقن108", "كيم102 · اسر102 · تقن107 · تقن108"]],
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
  var ALL_TRACKS = ["a", "b", "lit", "chem", "phys", "com"];
  function cleanLevels(v) {
    var out = [];
    (Array.isArray(v) ? v : []).forEach(function (x) {
      if ([1, 2, 3].indexOf(x) !== -1 && out.indexOf(x) === -1) out.push(x);
    });
    return out.sort();
  }
  function cleanTracks(v) {
    var out = [];
    (Array.isArray(v) ? v : []).forEach(function (x) {
      if (ALL_TRACKS.indexOf(x) !== -1 && out.indexOf(x) === -1) out.push(x);
    });
    return out;
  }
  function loadPrefs() {
    try {
      var raw = JSON.parse(localStorage.getItem("thanawi-notify-prefs") || "{}");
      var levels = cleanLevels(raw.levels);
      if (!Array.isArray(raw.levels) && !levels.length && [1, 2, 3].indexOf(raw.level) !== -1) levels = [raw.level];
      var tracks = cleanTracks(raw.tracks);
      if (!Array.isArray(raw.tracks) && !tracks.length && typeof raw.track === "string" && raw.track) tracks = cleanTracks([raw.track]);
      return { levels: levels, tracks: tracks };
    } catch (e) { return { levels: [], tracks: [] }; }
  }
  function availableTracks(levels) {
    var seen = {}, out = [];
    (levels.length ? levels : [1, 2, 3]).forEach(function (lv) {
      (TRACKS[lv] || []).forEach(function (tr) {
        if (!seen[tr[0]]) { seen[tr[0]] = 1; out.push(tr); }
      });
    });
    return out;
  }
  var sel = loadPrefs();
  var mode = "signup"; /* signup | login */
  var busy = false;
  var currentUser = null;
  var profile = null;
  var pendingGoogleUser = null; // دخل بـGoogle ولسا ما اختار مستواه (طالب)
  var pendingRegisteredUser = null; // سجّل حسابه بالبريد أولًا ولسا ما اختار تفضيلاته
  var pendingName = "";
  var pendingUsername = "";
  var pendingPhone = "";
  var pendingPhoto = "";
  var step = 1; // 1 تسجيل الحساب، 2 التفضيلات، 3 استئذان الإشعارات
  var editingPrefs = false;
  var editIdentity = null; // بيانات صريحة من صفحة تعديل معلومات الحساب
  var applyingUsernameChange = false;
  var pendingUsernameChangeRequest = false;
  var afterSignup = false;
  function isAdminEmail(email) {
    return !!(window.ThanawiDB && ThanawiDB.isAdminEmailAddress &&
      ThanawiDB.isAdminEmailAddress(email));
  }
  function isAdmin(user) {
    return !!(user && window.ThanawiDB && ThanawiDB.isAdminUser(user));
  }
  /* الأدمنز اللي أرقامهم في التطبيق (LINKS في data.js): أول ما يسجل
     ويكتب رقمه يتعرف عليه التطبيق ويميّزه بشارة أدمن. التمييز بس —
     التعديل على التطبيق ما يفتح إلا بالحركة السرية مثل قبل، لأن الرقم
     مكتوب يدويًا ومو موثّق، فما يعطي أي صلاحية تعديل. */
  function normalizePhone(v) {
    var d = String(v || "")
      .replace(/[٠-٩]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".indexOf(c); })
      .replace(/[^0-9]/g, "");
    if (d.indexOf("00973") === 0) d = d.slice(5);
    else if (d.indexOf("973") === 0 && d.length > 8) d = d.slice(3);
    return d;
  }
  function adminPhones() {
    var list = [];
    try {
      if (typeof LINKS !== "undefined") {
        [LINKS.adminWhats1, LINKS.adminWhats2, LINKS.adminWhats3].forEach(function (n) {
          var d = normalizePhone(n);
          if (d && list.indexOf(d) === -1) list.push(d);
        });
      }
    } catch (e) {}
    return list.length ? list : ["39190923", "32110068", "36938747"];
  }
  function isPhoneAdmin(phone) {
    var d = normalizePhone(phone);
    return !!d && adminPhones().indexOf(d) !== -1;
  }
  function cleanUsername(v) {
    return String(v || "").trim().replace(/^@+/, "").toLowerCase().slice(0, 20);
  }
  function timestampMs(v) {
    if (!v) return 0;
    if (typeof v.toMillis === "function") return v.toMillis();
    if (typeof v.toDate === "function") return v.toDate().getTime();
    if (typeof v.seconds === "number") return v.seconds * 1000;
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }
  function usernameChangeDate(v) {
    var ms = timestampMs(v);
    if (!ms) return "";
    try {
      return new Intl.DateTimeFormat(lang() === "en" ? "en-GB" : "ar-BH", {
        timeZone: "Asia/Bahrain", day: "numeric", month: "long", year: "numeric"
      }).format(new Date(ms));
    } catch (e) { return new Date(ms).toLocaleDateString(); }
  }
  function pendingUsernameText(data) {
    var pending = cleanUsername(data && data.pendingUsername);
    if (!pending) return "";
    var date = usernameChangeDate(data.usernameChangeEffectiveAt);
    return L("اسم المستخدم الجديد @" + pending + " بيتفعّل بعد أسبوعين من الطلب" +
      (date ? "، بتاريخ " + date : "") + ".",
      "Your new username @" + pending + " activates two weeks after the request" +
      (date ? ", on " + date : "") + ".");
  }
  function typedAdminEmail() {
    var input = backdrop.querySelector("#account-email");
    return !!(input && isAdminEmail(input.value));
  }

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
    '<div class="account-avatar-field" id="account-avatar-field">' +
    '<label class="account-avatar-picker" id="account-avatar-picker">' +
    '<span class="account-avatar-preview" id="account-avatar-preview">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>' +
    '<img id="account-avatar-img" alt="" hidden></span>' +
    '<span class="account-avatar-text"><strong id="account-avatar-label"></strong><small id="account-avatar-hint"></small></span>' +
    '<button type="button" class="account-avatar-remove" id="account-avatar-remove" hidden></button>' +
    '<input class="account-avatar-input" id="account-avatar" type="file" accept="image/*"></label></div>' +
    '<label class="account-field" id="account-name-field"><span id="account-name-label"></span>' +
    '<span class="account-input"><input id="account-name" type="text" autocomplete="name" maxlength="60">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></span></label>' +
    '<label class="account-field" id="account-username-field"><span id="account-username-label"></span>' +
    '<span class="account-input account-input-ltr"><input id="account-username" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" dir="ltr" maxlength="20" placeholder="username">' +
    '<span class="account-at" aria-hidden="true">@</span></span>' +
    '<span class="account-field-hint" id="account-username-hint"></span></label>' +
    '<label class="account-field" id="account-phone-field"><span id="account-phone-label"></span>' +
    '<span class="account-input account-input-ltr"><input id="account-phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr" maxlength="20" placeholder="+973 3XXX XXXX"></span></label>' +
    '<p class="account-admin-hint" id="account-admin-hint" hidden></p>' +
    '<label class="account-field"><span id="account-email-label"></span>' +
    '<span class="account-input account-input-ltr"><input id="account-email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" dir="ltr" placeholder="name@example.com">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></span></label>' +
    '<label class="account-field"><span id="account-pass-label"></span>' +
    '<span class="account-input account-input-ltr"><input id="account-pass" type="password" autocomplete="new-password" minlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" dir="ltr" placeholder="••••••••">' +
    '<button type="button" class="account-eye" id="account-eye" aria-label="إظهار كلمة المرور">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/></svg></button></span>' +
    '<span class="account-field-hint" id="account-pass-hint"></span></label>' +
    '<div class="account-levels-wrap" id="account-levels-wrap">' +
    '<span class="account-levels-label" id="account-level-label"></span>' +
    '<div class="account-levels" id="account-levels" role="group"></div>' +
    '<span class="account-levels-label" id="account-track-label"></span>' +
    '<div class="account-tracks" id="account-tracks" role="group"></div>' +
    '<p class="account-level-note" id="account-level-note"></p></div>' +
    '<p class="account-error" id="account-error" role="alert" hidden></p>' +
    '<button type="button" class="account-later" id="account-back" hidden></button>' +
    '<button type="submit" class="account-submit" id="account-submit"></button>' +
    '</form>' +
    '<div class="account-or" id="account-or"></div>' +
    '<button type="button" class="account-google" id="account-google">' +
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9Z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16 44 24 44Z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9Z"/></svg>' +
    '<span id="account-google-label"></span></button>' +
    '<button type="button" class="account-later" id="account-email-link"></button>' +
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
    el("account-level-label").textContent = L("مستوياتك الدراسية (تقدر تختار أكثر من مستوى)", "Your levels (pick more than one)");
    el("account-track-label").textContent = L("تخصصاتك (تقدر تختار أكثر من تخصص)", "Your tracks (pick more than one)");
    el("account-level-note").textContent = L(
      "عشان توصلك بس إشعارات البثوث والامتحانات اللي تخص مستوياتك وتخصصاتك. أول ثانوي: الخياران نفس المواد الأساسية، والفرق المواد الشاذة المكتوبة في كل خيار، وتتبدل في الفصل اللي بعده. تقن107 للفصل الأول مشترك، وتقن108 للفصل الثاني مشترك.",
      "So you only get broadcast and exam alerts for your levels and tracks. Grade 10: both options share the core subjects; they differ in the subjects written on each option, which swap next semester.");
    var box = el("account-levels");
    box.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var b = document.createElement("button");
      b.type = "button";
      var active = sel.levels.indexOf(lv[0]) !== -1;
      b.className = "account-level lv" + lv[0] + (active ? " active" : "");
      b.setAttribute("aria-pressed", active ? "true" : "false");
      b.innerHTML = '<span class="account-level-num">' + lv[0] + '</span><span>' + esc(L(lv[1], lv[2])) + "</span>";
      b.addEventListener("click", function () {
        var i = sel.levels.indexOf(lv[0]);
        if (i === -1) sel.levels.push(lv[0]); else sel.levels.splice(i, 1);
        sel.levels.sort();
        var avail = availableTracks(sel.levels).map(function (x) { return x[0]; });
        sel.tracks = sel.tracks.filter(function (x) { return avail.indexOf(x) !== -1; });
        renderLevels();
      });
      box.appendChild(b);
    });
    var tbox = el("account-tracks");
    tbox.innerHTML = "";
    availableTracks(sel.levels).forEach(function (tr) {
      var b = document.createElement("button");
      b.type = "button";
      var active = sel.tracks.indexOf(tr[0]) !== -1;
      b.className = "notify-chip" + (active ? " active" : "");
      b.textContent = L(tr[1], tr[2]);
      b.setAttribute("aria-pressed", active ? "true" : "false");
      b.addEventListener("click", function () {
        var i = sel.tracks.indexOf(tr[0]);
        if (i === -1) sel.tracks.push(tr[0]); else sel.tracks.splice(i, 1);
        renderLevels();
      });
      tbox.appendChild(b);
    });
    el("account-track-label").style.display = sel.levels.length ? "" : "none";
    tbox.style.display = sel.levels.length ? "" : "none";
  }

  function render() {
    var signup = mode === "signup";
    var prefsStep = signup && (step === 2 || pendingGoogleUser || pendingRegisteredUser || editingPrefs);
    var notifyStep = step === 3;
    el("account-title").textContent = notifyStep
      ? L("الإشعارات", "Notifications")
      : prefsStep
      ? L("بياناتك وتفضيلاتك", "Your details and preferences")
      : signup
        ? L("أنشئ حسابك في Thanawi BH", "Create your Thanawi BH account")
        : L("سجّل دخولك", "Sign in");
    el("account-sub").textContent = notifyStep
      ? L("اسمح بالإشعارات عشان يوصلك تنبيه قبل البثوث والامتحانات اللي تخصك، حتى والتطبيق مسكّر.",
          "Allow notifications so you get alerts before your broadcasts and exams, even when the app is closed.")
      : prefsStep
      ? L("اكتب اسمك واسم المستخدم ورقم تلفونك، واختر مستوياتك وتخصصاتك.",
          "Enter your name, username and phone number, then pick your levels and tracks.")
      : L("سجّل حسابك أولًا، وبعدها تختار تفضيلاتك.",
          "Register your account first, then pick your preferences.");
    el("account-back").hidden = !prefsStep || editingPrefs || pendingRegisteredUser || notifyStep;
    el("account-back").textContent = L("رجوع لتسجيل الحساب", "Back to registration");
    backdrop.querySelector(".account-tabs").style.display = prefsStep || notifyStep ? "none" : "";
    el("account-tab-signup").textContent = L("إنشاء حساب جديد", "Create account");
    el("account-tab-login").textContent = L("تسجيل الدخول", "Sign in");
    el("account-tab-signup").classList.toggle("active", signup);
    el("account-tab-login").classList.toggle("active", !signup);
    var identityStep = signup && step === 2 &&
      (!!(pendingGoogleUser || pendingRegisteredUser) || editingPrefs);
    el("account-avatar-field").style.display = identityStep ? "" : "none";
    el("account-name-field").style.display = identityStep ? "" : "none";
    el("account-username-field").style.display = identityStep ? "" : "none";
    el("account-phone-field").style.display = identityStep ? "" : "none";
    // أول شي تسجيل الحساب، بعدين التفضيلات. حساب الأدمن ما له تفضيلات.
    el("account-levels-wrap").style.display =
      signup && step !== 3 && (step === 2 || pendingGoogleUser || pendingRegisteredUser || editingPrefs) &&
      !isAdmin(pendingGoogleUser || pendingRegisteredUser || (editingPrefs ? currentUser : null)) ? "" : "none";
    el("account-email").closest(".account-field").style.display =
      step !== 1 || pendingGoogleUser || pendingRegisteredUser || editingPrefs ? "none" : "";
    el("account-pass").closest(".account-field").style.display =
      step !== 1 || pendingGoogleUser || pendingRegisteredUser || editingPrefs ? "none" : "";
    el("account-google").style.display =
      step !== 1 || pendingGoogleUser || pendingRegisteredUser || editingPrefs ? "none" : "";
    el("account-or").style.display =
      step !== 1 || pendingGoogleUser || pendingRegisteredUser || editingPrefs ? "none" : "";
    el("account-avatar-label").textContent = L("الأفاتار (اختياري)", "Avatar (optional)");
    el("account-avatar-hint").textContent = pendingPhoto ? L("اضغط لتغيير الصورة", "Tap to change photo") : L("اضغط لإضافة صورة", "Tap to add a photo");
    el("account-avatar-img").hidden = !pendingPhoto;
    if (pendingPhoto) el("account-avatar-img").src = pendingPhoto;
    el("account-avatar-remove").hidden = !pendingPhoto;
    el("account-avatar-remove").textContent = L("إزالة الصورة", "Remove photo");
    el("account-name-label").textContent = L("الاسم", "Name");
    el("account-name").placeholder = L("الاسم الأول والثاني والأخير", "First, second and last name");
    el("account-username-label").textContent = L("اسم المستخدم", "Username");
    var usernameHint = el("account-username-hint");
    if (usernameHint) {
      usernameHint.textContent = editingPrefs && profile && profile.username
        ? (isAdmin(currentUser) || profile.role === "admin"
          ? L("الأدمن يقدر يضع اسم المستخدم ويتفعّل مباشرة دون انتظار أسبوعين.",
              "Admins can set their username and it activates immediately, without the two-week wait.")
          : (pendingUsernameText(profile) ||
            L("إذا غيّرت اسم المستخدم، بيتغيّر بعد أسبوعين من الطلب وبيضل الحالي شغال لين ذاك الوقت.",
              "If you change your username, it changes two weeks after the request; your current one stays active until then.")))
        : "";
      usernameHint.style.display = usernameHint.textContent ? "" : "none";
    }
    el("account-phone-label").textContent = L("رقم التلفون (اختياري)", "Phone number (optional)");
    var adminHint = el("account-admin-hint");
    if (adminHint) {
      var phoneAdminNow = identityStep && isPhoneAdmin(el("account-phone").value);
      adminHint.hidden = !phoneAdminNow;
      adminHint.textContent = phoneAdminNow
        ? L("تعرفنا عليك — ذا رقم أدمن، وبتتميّز بشارة أدمن في حسابك. بس اسم المستخدم إلزامي عليك.",
            "We recognize you — that is an admin number, and your account will carry an admin badge. Only a username is required.")
        : "";
    }
    el("account-email-label").textContent = L("البريد الإلكتروني", "Email");
    el("account-pass-label").textContent = L("كلمة المرور", "Password");
    el("account-pass").placeholder = "••••••••";
    el("account-pass-hint").textContent = signup
      ? L("6 أحرف على الأقل — حروف وأرقام ورموز مثل ! @ # $",
          "At least 6 characters — letters, numbers and symbols like ! @ # $")
      : "";
    el("account-pass-hint").style.display = signup ? "" : "none";
    el("account-pass").autocomplete = signup ? "new-password" : "current-password";
    el("account-submit").textContent = busy
      ? L("جارٍ…", "Working…")
      : step === 3 ? L("تفعيل الإشعارات", "Enable notifications")
      : editingPrefs ? L("حفظ معلومات الحساب", "Save account details")
      : pendingGoogleUser || pendingRegisteredUser ? L("بدا الحساب", "Start account")
      : signup && step === 1 && !typedAdminEmail() ? L("تسجيل", "Register")
      : (signup ? L("إنشاء الحساب", "Create account") : L("تسجيل", "Sign in"));
    el("account-submit").disabled = busy;
    el("account-google").disabled = busy;
    el("account-or").textContent = L("أو", "or");
    el("account-google-label").textContent = L("المتابعة بحساب Google", "Continue with Google");
    el("account-email-link").textContent = L("أرسل لي رابط تسجيل الدخول على بريدي", "Email me a sign-in link");
    el("account-email-link").style.display = (!signup && step === 1) ? "" : "none";
    el("account-email-link").disabled = busy;
    el("account-later").textContent = L("بعدين", "Later");
    renderLevels();
    renderSettingsSection();
  }

  function showError(msg, ok) {
    errorEl.textContent = msg || "";
    errorEl.hidden = !msg;
    errorEl.classList.toggle("success", !!ok);
  }
  function open(m) {
    mode = m || "signup";
    step = pendingRegisteredUser ? 2 : 1; editingPrefs = false;
    showError("");
    render();
    backdrop.hidden = false;
    document.body.classList.add("account-open");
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
  el("account-tab-signup").addEventListener("click", function () { mode = "signup"; step = 1; showError(""); render(); });
  el("account-tab-login").addEventListener("click", function () { mode = "login"; step = 1; showError(""); render(); });
  el("account-back").addEventListener("click", function () {
    step = 1; pendingGoogleUser = null; showError(""); render();
  });
  el("account-email").addEventListener("input", function () { render(); });
  el("account-phone").addEventListener("input", function () { render(); });
  el("account-eye").addEventListener("click", function () {
    var p = el("account-pass");
    p.type = p.type === "password" ? "text" : "password";
  });

  el("account-avatar-picker").addEventListener("click", function (ev) {
    if (ev.target === el("account-avatar") ||
        ev.target === el("account-avatar-remove")) return;
    ev.preventDefault();
    el("account-avatar").click();
  });
  el("account-avatar-remove").addEventListener("click", function (ev) {
    ev.preventDefault(); ev.stopPropagation();
    pendingPhoto = ""; showError(""); render();
  });
  el("account-avatar").addEventListener("change", function () {
    var file = this.files && this.files[0];
    this.value = "";
    if (!file) return;
    /* بعض أجهزة أندرويد ترسل الصورة دون نوع، أو بصيغة HEIC من المعرض */
    var looksImage = /^image\//.test(file.type || "") ||
      /\.(jpe?g|png|gif|webp|bmp|heic|heif|avif)$/i.test(file.name || "");
    if (!looksImage) return showError(L("اختر صورة للأفاتار.", "Choose an image for your avatar."));
    showError(L("جارٍ قراءة الصورة…", "Reading the image…"));
    function fail() {
      showError(L("ما قدرنا نقرأ الصورة، جرّب صورة ثانية.", "Could not read that image — try another one."));
    }
    function draw(source, w, h) {
      if (!w || !h) throw new Error("empty image");
      var size = 256;
      var canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, size, size);
      var side = Math.min(w, h);
      ctx.drawImage(source, (w - side) / 2, (h - side) / 2, side, side, 0, 0, size, size);
      pendingPhoto = canvas.toDataURL("image/jpeg", 0.82);
      [0.72, 0.62, 0.52, 0.42].forEach(function (q) {
        if (pendingPhoto.length > 110000) {
          pendingPhoto = canvas.toDataURL("image/jpeg", q);
        }
      });
      if (!pendingPhoto || pendingPhoto.length < 100 ||
          pendingPhoto.length > 120000) throw new Error("photo too large");
      showError(L("انرفقت الصورة، اضغط حفظ عشان تثبت في حسابك.",
        "Photo attached — tap save to keep it on your account."), true);
      render();
    }
    function viaImage(src, done) {
      var img = new Image();
      img.onload = function () {
        try { draw(img, img.naturalWidth, img.naturalHeight); done(true); }
        catch (e) { done(false); }
      };
      img.onerror = function () { done(false); };
      img.src = src;
    }
    /* 1) فكّ ترميز الجهاز نفسه (يعالج HEIC واتجاه الصورة في أندرويد) */
    function viaBitmap(next) {
      if (typeof createImageBitmap !== "function") return next();
      var p;
      try { p = createImageBitmap(file, { imageOrientation: "from-image" }); }
      catch (e) { try { p = createImageBitmap(file); } catch (e2) { return next(); } }
      p.then(function (bmp) {
        try { draw(bmp, bmp.width, bmp.height); if (bmp.close) bmp.close(); }
        catch (e) { next(); }
      }).catch(function () { next(); });
    }
    /* 2) رابط مؤقت، ثم 3) قراءة الملف كنص مشفّر — بدائل لويب فيو التطبيق */
    viaBitmap(function () {
      var url = null;
      try { url = URL.createObjectURL(file); } catch (e) {}
      function viaReader() {
        var reader = new FileReader();
        reader.onload = function () {
          viaImage(String(reader.result || ""), function (ok) { if (!ok) fail(); });
        };
        reader.onerror = fail;
        try { reader.readAsDataURL(file); } catch (e) { fail(); }
      }
      if (!url) return viaReader();
      viaImage(url, function (ok) {
        URL.revokeObjectURL(url);
        if (!ok) viaReader();
      });
    });
  });

  /* ---------- ربط المستوى بالإشعارات ---------- */
  function applyPrefs(levels, tracks) {
    var prefs = { levels: cleanLevels(levels), tracks: cleanTracks(tracks) };
    prefs.level = prefs.levels[0] || 0;
    prefs.track = prefs.tracks[0] || "";
    try { localStorage.setItem("thanawi-notify-prefs", JSON.stringify(prefs)); } catch (e) {}
    sel = { levels: prefs.levels.slice(), tracks: prefs.tracks.slice() };
    document.dispatchEvent(new CustomEvent("thanawi-prefs-changed", { detail: prefs }));
  }

  function fullNameFromForm() {
    return el("account-name").value.trim().replace(/\s+/g, " ");
  }
  function validIdentity() {
    var name = fullNameFromForm();
    var username = cleanUsername(el("account-username").value);
    var phone = el("account-phone").value.trim();
    /* الأدمن برقمه مو مجبور يكتب اسم (طلب Sayed 2027-01-01) */
    var phoneAdmin = isPhoneAdmin(phone);
    var emailAdmin = isAdmin(currentUser) || isAdmin(pendingGoogleUser) ||
      isAdmin(pendingRegisteredUser) || (profile && profile.role === "admin");
    if (!phoneAdmin && !emailAdmin && name.split(" ").filter(Boolean).length < 3) return { error: L("اكتب الاسم الأول والثاني والأخير في سطر واحد.", "Enter your first, second and last name on one line.") };
    if ((phoneAdmin || emailAdmin) && !name) name = L("أدمن", "Admin");
    if (!/^[a-z0-9_.]{3,20}$/.test(username)) return { error: L("اسم المستخدم من 3 إلى 20 حرفًا — حروف إنجليزية وأرقام و _ و . بس.", "Username must be 3-20 characters — English letters, numbers, _ and . only.") };
    if (phone && !/^[+0-9][0-9\s-]{6,18}$/.test(phone)) return { error: L("رقم التلفون مو صحيح، أو خلّه فاضي لأنه اختياري.", "That phone number looks invalid — or leave it empty, it is optional.") };
    return { name: name, username: username, phone: phone, photo: pendingPhoto, phoneAdmin: phoneAdmin };
  }
  function cacheAccountProfile(user, data) {
    try {
      if (!user || user.isAnonymous || !data) localStorage.removeItem("thanawi-account-profile");
      else localStorage.setItem("thanawi-account-profile", JSON.stringify({
        uid: user.uid || "", name: data.name || user.displayName || "",
        username: data.username || "", photo: data.photo || ""
      }));
    } catch (e) {}
  }
  function saveProfile(user, name) {
    return window.ThanawiDB.init().then(function (ctx) {
      var ref = ctx.db.collection("students").doc(user.uid);
      return ctx.db.runTransaction(function (tx) {
        return tx.get(ref).then(function (snap) {
          var old = snap.exists ? snap.data() : {};
          var oldUsername = cleanUsername(old.username);
          var oldPendingUsername = cleanUsername(old.pendingUsername);
          var oldEffectiveMs = timestampMs(old.usernameChangeEffectiveAt);
          var explicitIdentity = !!editIdentity;
          var desiredUsername = cleanUsername(
            explicitIdentity ? editIdentity.username
              : (pendingUsername || oldUsername));
          var username = oldUsername;
          var pendingChange = oldPendingUsername;
          var requestedAt = old.usernameChangeRequestedAt || null;
          var effectiveAt = old.usernameChangeEffectiveAt || null;
          var changedAt = old.usernameChangedAt || null;
          var nowDate = new Date();
          var serverNow = window.firebase.firestore.FieldValue.serverTimestamp();
          var applyingDueChange = !!(oldUsername && oldPendingUsername &&
            oldEffectiveMs && oldEffectiveMs <= nowDate.getTime());

          if (applyingDueChange) {
            username = oldPendingUsername;
            pendingChange = "";
            requestedAt = null;
            effectiveAt = null;
            changedAt = serverNow;
          }
          if (!oldUsername && desiredUsername) {
            /* أول اسم مستخدم عند إنشاء الحساب يتفعّل مباشرة. */
            username = desiredUsername;
            pendingChange = "";
            requestedAt = null;
            effectiveAt = null;
            if (!changedAt) changedAt = serverNow;
          } else if (isAdmin(user) && explicitIdentity &&
              desiredUsername && desiredUsername !== username) {
            /* الأدمن يستطيع وضع اسم المستخدم (طلب Sayed 2027-01-01):
               يتفعّل مباشرة دون انتظار أسبوعين، وينلغي أي طلب معلّق. */
            username = desiredUsername;
            pendingChange = "";
            requestedAt = null;
            effectiveAt = null;
            changedAt = serverNow;
          } else if ((explicitIdentity || pendingUsernameChangeRequest) &&
              desiredUsername && desiredUsername !== username) {
            if (desiredUsername === pendingChange) {
              /* نفس الطلب السابق: ما يتصفّر عدّاد الأسبوعين. */
            } else {
              /* طلب تغيير اسم مستخدم موجود: الحالي يضل شغال، والجديد
                 ينحجز وبيتفعّل بعد أسبوعين من الطلب. الدقيقة الإضافية
                 تحمي من فرق بسيط بين ساعة الجهاز ووقت الخادم. */
              pendingChange = desiredUsername;
              requestedAt = serverNow;
              effectiveAt = new Date(nowDate.getTime() +
                14 * 24 * 60 * 60 * 1000 + 60 * 1000);
            }
          } else if (explicitIdentity && desiredUsername === username) {
            /* رجع لاسمه الحالي في صفحة التعديل: يلغي طلب التغيير. */
            pendingChange = "";
            requestedAt = null;
            effectiveAt = null;
          }

          var reserveNames = [];
          [username, pendingChange].forEach(function (n) {
            if (n && reserveNames.indexOf(n) === -1) reserveNames.push(n);
          });
          var releaseNames = [];
          [oldUsername, oldPendingUsername].forEach(function (n) {
            if (n && reserveNames.indexOf(n) === -1 &&
                releaseNames.indexOf(n) === -1) releaseNames.push(n);
          });
          var reads = reserveNames.concat(releaseNames).map(function (n) {
            return tx.get(ctx.db.collection("usernames").doc(n));
          });
          return Promise.all(reads).then(function (snaps) {
            var reserveSnaps = snaps.slice(0, reserveNames.length);
            var releaseSnaps = snaps.slice(reserveNames.length);
            reserveSnaps.forEach(function (usernameSnap) {
              if (usernameSnap.exists &&
                  usernameSnap.data().uid !== user.uid) {
                throw { code: "thanawi/username-taken" };
              }
            });
            var admin = isAdmin(user);
            var phoneValue = explicitIdentity ? editIdentity.phone
              : (pendingPhone || old.phone || "");
            var photoValue = explicitIdentity ? editIdentity.photo
              : (pendingPhoto || old.photo || "");
            var phoneAdmin = !admin && isPhoneAdmin(phoneValue);
            var data = {
              name: (explicitIdentity ? editIdentity.name
                : (name || user.displayName || old.name || "")).slice(0, 60),
              email: (user.email || "").slice(0, 120),
              username: username,
              pendingUsername: pendingChange,
              usernameChangeRequestedAt: requestedAt,
              usernameChangeEffectiveAt: effectiveAt,
              usernameChangedAt: changedAt,
              phone: String(phoneValue || "").slice(0, 20),
              photo: String(photoValue || "").slice(0, 120000),
              role: admin ? "admin" : "student",
              // الأدمن بلا مستوى ولا تخصص معيّن (فاضي = كل الإشعارات)
              /* أدمن الرقم: بس اسم المستخدم إلزامي، الصف والتخصص اختياريان */
              levels: admin ? [] : (sel.levels.length ? sel.levels.slice()
                : phoneAdmin ? []
                : cleanLevels(old.levels).length
                  ? cleanLevels(old.levels)
                  : [old.level ? old.level : 1]),
              tracks: admin ? [] : sel.tracks.slice(),
              level: admin ? 0 : (sel.levels[0] || old.level || 1),
              track: admin ? "" : (sel.tracks[0] || ""),
              updatedAt: serverNow
            };
            if (!snap.exists) data.createdAt = serverNow;
            else if (old.createdAt) data.createdAt = old.createdAt;
            reserveNames.forEach(function (n, i) {
              if (!reserveSnaps[i].exists) {
                tx.set(ctx.db.collection("usernames").doc(n), {
                  uid: user.uid, createdAt: serverNow, updatedAt: serverNow
                });
              }
            });
            releaseNames.forEach(function (n, i) {
              if (releaseSnaps[i].exists &&
                  releaseSnaps[i].data().uid === user.uid) {
                tx.delete(ctx.db.collection("usernames").doc(n));
              }
            });
            tx.set(ref, data);
            /* التاريخ المحلي للعرض الفوري؛ Firestore يحفظه Timestamp. */
            if (effectiveAt instanceof Date) {
              data.usernameChangeEffectiveAt = effectiveAt;
            }
            return data;
          });
        });
      }).then(function (data) {
        cacheAccountProfile(user, data);
        return data;
      });
    });
  }

  /* إرسال رابط توثيق بريد الأدمن: ما ندّعي إنه انرسل إلا بعد نجاح
     Firebase فعليًا (قبل كان الخطأ ينبلع وتطلع رسالة «أرسلنا» حتى لو
     فشل). وفيه تهدئة دقيقة بين كل إرسال وإرسال عشان تكرار المحاولات
     ما يوقف الإرسال (auth/too-many-requests) ولا يودّي الرسالة
     للرسائل غير المرغوبة. */
  function sendVerificationEmail(user) {
    if (!user || user.emailVerified) return Promise.resolve(false);
    if (!user.sendEmailVerification) {
      return Promise.reject({ code: "thanawi/admin-verify-failed" });
    }
    var key = "thanawi-verify-sent-" + user.uid;
    var last = 0;
    try { last = Number(localStorage.getItem(key) || 0) || 0; } catch (e) {}
    if (Date.now() - last < 60000) {
      return Promise.reject({ code: "thanawi/admin-verify-recent" });
    }
    try {
      if (window.firebase && firebase.auth) firebase.auth().languageCode = lang();
    } catch (e) {}
    var settings = { url: "https://thanawi-bh.pages.dev/", handleCodeInApp: false };
    return user.sendEmailVerification(settings).catch(function (err) {
      var code = (err && err.code) || "";
      /* إذا نطاق الرجوع مو مصرّح في Firebase، نعيد الإرسال بالإعداد
         الافتراضي بدل ما يفشل التوثيق كله. */
      if (code === "auth/unauthorized-continue-uri" ||
          code === "auth/invalid-continue-uri" ||
          code === "auth/missing-continue-uri") {
        return user.sendEmailVerification();
      }
      throw err;
    }).then(function () {
      try { localStorage.setItem(key, String(Date.now())); } catch (e) {}
      return true;
    });
  }

  /* إذا Firestore رفض الحفظ لحصة/ازدحام (resource-exhausted) بعد ما
     نجح تسجيل الدخول نفسه، ما ينحبس الطالب برا حسابه: يدخل بملف
     محلي من بياناته وتفضيلاته، وتنحفظ نية المزامنة عشان تنعاد أول
     ما ترجع الخدمة. اسم مستخدم مأخوذ يضل ينرفض مثل ما هو. */
  function localProfile(user, name) {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem("thanawi-account-profile") || "null"); } catch (e) {}
    if (!cached || cached.uid !== user.uid) cached = {};
    var admin = isAdmin(user);
    var prefs = loadPrefs();
    var levels = admin ? [] : (sel.levels.length ? sel.levels.slice() : prefs.levels);
    var tracks = admin ? [] : (sel.tracks.length ? sel.tracks.slice() : prefs.tracks);
    var desiredLocalUsername = cleanUsername(
      editIdentity ? editIdentity.username : pendingUsername);
    var currentLocalUsername = cleanUsername(cached.username);
    return {
      name: (name || pendingName || cached.name || user.displayName || "").slice(0, 60),
      email: (user.email || "").slice(0, 120),
      /* الأدمن يضع اسم المستخدم ويتفعّل مباشرة حتى في الملف المحلي */
      username: admin && desiredLocalUsername ? desiredLocalUsername
        : (currentLocalUsername || desiredLocalUsername),
      pendingUsername: !admin && currentLocalUsername && desiredLocalUsername &&
        desiredLocalUsername !== currentLocalUsername ? desiredLocalUsername : "",
      usernameChangeEffectiveAt: !admin && currentLocalUsername && desiredLocalUsername &&
        desiredLocalUsername !== currentLocalUsername
        ? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) : null,
      phone: String(editIdentity ? editIdentity.phone : (pendingPhone || "")).slice(0, 20),
      photo: editIdentity ? editIdentity.photo : (pendingPhoto || cached.photo || ""),
      role: admin ? "admin" : "student",
      levels: levels, tracks: tracks,
      level: admin ? 0 : (levels[0] || 0),
      track: admin ? "" : (tracks[0] || "")
    };
  }
  function finish(user, name) {
    if (isAdminEmail(user.email) && !user.emailVerified) {
      // ما نعطي صلاحية أدمن لبريد غير موثّق عشان ما أحد ينتحل بريد Sayed.
      return sendVerificationEmail(user).then(function () {
        currentUser = user; profile = null;
        renderSettingsSection(); renderMenuEntry();
        throw { code: "thanawi/admin-verify" };
      }, function (err) {
        currentUser = user; profile = null;
        renderSettingsSection(); renderMenuEntry();
        throw err && err.code ? err : { code: "thanawi/admin-verify-failed" };
      });
    }
    return saveProfile(user, name).catch(function (err) {
      var code = (err && err.code) || "";
      if (["resource-exhausted", "unavailable", "deadline-exceeded",
           "aborted", "internal"].indexOf(code) === -1) throw err;
      var data = localProfile(user, name);
      try {
        localStorage.setItem("thanawi-profile-pending-sync", JSON.stringify({
          uid: user.uid, name: data.name,
          username: editIdentity ? editIdentity.username : data.username,
          usernameChangeRequest: !!editIdentity,
          phone: data.phone, levels: data.levels, tracks: data.tracks
        }));
      } catch (e) {}
      cacheAccountProfile(user, data);
      return data;
    }).then(function (data) {
      profile = data;
      applyPrefs(data.levels, data.tracks);
      if (afterSignup) {
        afterSignup = false;
        try {
          if (localStorage.getItem("thanawi-notify") !== "off") {
            localStorage.setItem("thanawi-notify", "on");
            if (window.ThanawiApp && ThanawiApp.enableNotifications) ThanawiApp.enableNotifications();
          }
        } catch (e) {}
        document.dispatchEvent(new CustomEvent("thanawi-prefs-changed", { detail: loadPrefs() }));
        close();
      } else {
        close();
      }
      renderSettingsSection();
    });
  }

  function friendlyError(err) {
    var code = (err && err.code) || "";
    var map = {
      "auth/email-already-in-use": L("ذا البريد عنده حساب من قبل، سجّل دخولك.", "This email already has an account — sign in instead."),
      "auth/invalid-email": L("البريد مو صحيح، تأكد منه.", "That email looks invalid."),
      "auth/weak-password": L("كلمة المرور قصيرة، خلها 6 أحرف على الأقل — حروف وأرقام ورموز.", "Password is too short — at least 6 characters, letters, numbers and symbols allowed."),
      "auth/wrong-password": L("كلمة المرور غلط.", "Wrong password."),
      "auth/user-not-found": L("ما لقينا حساب بذا البريد، أنشئ حساب جديد.", "No account with this email — create one."),
      "auth/invalid-credential": L("البريد أو كلمة المرور غلط.", "Email or password is incorrect."),
      "auth/too-many-requests": L("محاولات واجد، انتظر شوي وجرّب مرة ثانية.", "Too many attempts — wait a bit and try again."),
      "auth/network-request-failed": L("ما فيه اتصال، تأكد من الإنترنت وجرّب مرة ثانية.", "No connection — check your internet and retry."),
      "auth/missing-or-invalid-nonce": L("انتهت جلسة تسجيل Google، جرّب مرة ثانية.", "The Google session expired — try again."),
      "auth/unauthorized-domain": L("تسجيل Google مو مصرّح من ذا النطاق، جرّب من الموقع الأساسي.", "Google sign-in is not authorized from this domain."),
      "auth/account-exists-with-different-credential": L("ذا البريد عنده حساب بطريقة ثانية، سجّل دخولك بالبريد وكلمة المرور.", "This email already has an account with another method — sign in with email and password."),
      "auth/credential-already-in-use": L("حساب Google ذا مربوط بحساب ثاني، سجّل دخولك فيه.", "This Google account is linked to another account — sign in with it."),
      "auth/popup-closed-by-user": L("سكّرت نافذة Google قبل ما تكمل.", "The Google window was closed before finishing."),
      "auth/operation-not-allowed": L("إنشاء الحساب بالبريد مو مفعّل للحين، استخدم Google.", "Email sign-up is not enabled yet — use Google."),
      "thanawi/admin-verify": L("أرسلنا رابط توثيق لبريدك، شيّك على البريد الوارد والرسائل غير المرغوبة (Spam)، وثّقه ثم سجّل دخولك وبيتفعّل حساب الأدمن.", "We sent a verification link to your email — check your inbox and spam folder, verify it, sign in again, and the admin account activates."),
      "thanawi/admin-verify-recent": L("رابط التوثيق انرسل قبل شوي، شيّك على البريد الوارد والرسائل غير المرغوبة (Spam) وانتظر دقيقة قبل إعادة الإرسال.", "The verification link was just sent — check your inbox and spam folder, and wait a minute before resending."),
      "thanawi/admin-verify-failed": L("ما قدرنا نرسل رابط التوثيق، جرّب مرة ثانية.", "We could not send the verification link — please try again."),
      "resource-exhausted": L("الخدمة مشغولة الحين، جرّب بعد شوي.", "The service is busy right now — try again shortly."),
      "thanawi/username-taken": L("ذا اسم المستخدم مستخدم من طالب ثاني، اختر اسم مستخدم ثاني.", "That Username is already taken by another student — choose a different Username.")
    };
    if (map[code]) return map[code];
    return code
      ? L("ما ضبط (" + code + ")، جرّب مرة ثانية.",
          "Something went wrong (" + code + "), please try again.")
      : L("ما ضبط، جرّب مرة ثانية.", "Something went wrong, please try again.");
  }

  function createEmailAccount(name, email, pass) {
    return window.ThanawiDB.init().then(function (ctx) {
      var auth = ctx.auth;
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
          .then(function () { return user; });
      });
    });
  }

  el("account-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (busy) return;
    if (step === 3) {
      // استئذان الإشعارات في التطبيق بس
      try { localStorage.setItem("thanawi-notify", "on"); } catch (e) {}
      if (window.ThanawiApp && ThanawiApp.enableNotifications) ThanawiApp.enableNotifications();
      var prefs = loadPrefs();
      document.dispatchEvent(new CustomEvent("thanawi-prefs-changed", { detail: prefs }));
      step = 1; close(); renderSettingsSection(); renderMenuEntry();
      return;
    }
    var identity = validIdentity();
    var name = identity.name || fullNameFromForm();
    var email = el("account-email").value.trim();
    var pass = el("account-pass").value;
    if (mode === "signup" && step === 1 && !pendingGoogleUser && !editingPrefs) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError(L("اكتب بريدك الإلكتروني صح، مثل name@example.com.", "Enter a valid email, like name@example.com."));
      if (pass.length < 6) return showError(L("كلمة المرور 6 أحرف على الأقل — حروف وأرقام ورموز مثل ! @ # $.", "Password must be at least 6 characters — letters, numbers and symbols like ! @ # $ are allowed."));
      busy = true; showError(""); render();
      return createEmailAccount("", email, pass).then(function (user) {
        pendingRegisteredUser = user; pendingName = ""; pendingUsername = ""; pendingPhone = ""; pendingPhoto = ""; currentUser = user;
        step = 2; busy = false; showError(""); render();
        renderSettingsSection(); renderMenuEntry();
      }).catch(function (err) {
        busy = false; showError(friendlyError(err)); render();
      });
    }
    if (pendingGoogleUser || pendingRegisteredUser || editingPrefs) {
      if (identity.error) return showError(identity.error);
      pendingName = identity.name; pendingUsername = identity.username; pendingPhone = identity.phone; pendingPhoto = identity.photo || "";
      editIdentity = editingPrefs ? identity : null;
      if (!sel.levels.length && !identity.phoneAdmin && !(profile && isPhoneAdmin(profile.phone)) && !isAdmin(pendingGoogleUser || pendingRegisteredUser || currentUser)) return showError(L("اختر مستوى دراسي واحد على الأقل عشان توصلك الإشعارات اللي تخصك بس.", "Pick at least one level so you only get alerts that matter to you."));
      busy = true; showError(""); render();
      var pending = pendingGoogleUser || pendingRegisteredUser || currentUser;
      if (pendingGoogleUser || pendingRegisteredUser) afterSignup = true;
      return finish(pending, pendingName).then(function () {
        pendingGoogleUser = null; pendingRegisteredUser = null; pendingName = ""; pendingUsername = ""; pendingPhone = ""; pendingPhoto = ""; editIdentity = null; editingPrefs = false; if (step !== 3) step = 1; busy = false; render();
      }).catch(function (err) {
        busy = false; showError(friendlyError(err)); render();
      });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError(L("اكتب بريدك الإلكتروني صح، مثل name@example.com.", "Enter a valid email, like name@example.com."));
    if (pass.length < 6) return showError(L("كلمة المرور 6 أحرف على الأقل — حروف وأرقام ورموز مثل ! @ # $.", "Password must be at least 6 characters — letters, numbers and symbols like ! @ # $ are allowed."));
    busy = true; showError(""); render();
    if (mode === "signup") afterSignup = true;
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
      busy = false; afterSignup = false;
      showError(friendlyError(err));
      render();
    });
  });

  /* تسجيل الدخول برابط على البريد (بطلب Sayed: «تطرش ليي رابط»):
     يضغط الزر فيوصله رابط على بريده، وضغطته تفتح التطبيق وتدخّله
     حسابه دون كلمة مرور. */
  el("account-email-link").addEventListener("click", function () {
    if (busy) return;
    var email = el("account-email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showError(L("اكتب بريدك الإلكتروني صح عشان نرسل لك رابط تسجيل الدخول.", "Enter your email so we can send you a sign-in link."));
    }
    busy = true; showError(""); render();
    window.ThanawiDB.init().then(function (ctx) {
      try { firebase.auth().languageCode = lang(); } catch (e) {}
      return ctx.auth.sendSignInLinkToEmail(email, {
        url: "https://thanawi-bh.pages.dev/?email-signin=1",
        handleCodeInApp: true
      });
    }).then(function () {
      try { localStorage.setItem("thanawi-email-link-email", email); } catch (e) {}
      busy = false;
      showError(L("أرسلنا رابط تسجيل الدخول لبريدك، شيّك على الوارد والرسائل غير المرغوبة (Spam) واضغط الرابط.", "We emailed you a sign-in link — check your inbox and spam folder and tap the link."));
      render();
    }).catch(function (err) {
      busy = false; showError(friendlyError(err)); render();
    });
  });

  function handleGoogleUser(user, forMode) {
    currentUser = user;
    if (forMode === "signup") {
      // سجّل بـGoogle: الحساب بدا، والحين يكتب بياناته ويختار تفضيلاته
      pendingGoogleUser = user; step = 2; busy = false;
      el("account-name").value = String(user.displayName || "").trim();
      showError(""); render(); renderSettingsSection(); renderMenuEntry();
      return Promise.resolve();
    }
    afterSignup = forMode === "signup";
    return finish(user, "").then(function () { busy = false; render(); });
  }
  function googleFail(err) {
    busy = false; afterSignup = false;
    if (!err || err.code !== "auth/cancelled-popup-request") showError(friendlyError(err));
    render();
  }
  var googleBridgePending = false;
  document.addEventListener("thanawi-google-id-token", function (ev) {
    var detail = ev.detail || {};
    if (!detail.idToken) return;
    googleBridgePending = false;
    mode = detail.mode === "login" ? "login" : "signup";
    open(mode);
    busy = true; showError(""); render();
    window.ThanawiDB.init().then(function (ctx) {
      /* الراجع من Chrome: idToken~nonce~accessToken. الـnonce لازم يوصل
         كـrawNonce عبر OAuthProvider، وGoogleAuthProvider.credential
         ما يقبله. رمز الوصول احتياط ثانٍ: دخوله ما يحتاج nonce. */
      var parts = String(detail.idToken).split("~");
      var idToken = parts[0] || "";
      var nonce = detail.nonce || parts[1] || "";
      var accessToken = detail.accessToken || parts[2] || "";
      /* كل محاولة تبني اعتمادًا جديدًا: إعادة استعمال نفس الاعتماد بعد
         محاولة ربط فاشلة على الحساب المجهول كانت ترجع
         auth/internal-error. حساب Google أنشأته صفحة Chrome أصلًا،
         فالدخول هنا مباشر بـsignInWithCredential دون ربط بالمجهول. */
      var factories = [];
      if (accessToken) {
        factories.push(function () {
          return window.firebase.auth.GoogleAuthProvider
            .credential(null, accessToken);
        });
      }
      if (idToken && nonce) {
        factories.push(function () {
          return new window.firebase.auth.OAuthProvider("google.com")
            .credential({ idToken: idToken, rawNonce: nonce });
        });
      }
      if (idToken && accessToken) {
        factories.push(function () {
          return window.firebase.auth.GoogleAuthProvider
            .credential(idToken, accessToken);
        });
      }
      if (idToken) {
        factories.push(function () {
          return window.firebase.auth.GoogleAuthProvider.credential(idToken);
        });
      }
      if (!factories.length) throw { code: "auth/invalid-credential" };
      var job = ctx.auth.signInWithCredential(factories[0]());
      factories.slice(1).forEach(function (makeCred) {
        job = job.catch(function () {
          return ctx.auth.signInWithCredential(makeCred());
        });
      });
      return job.then(function (res) { return handleGoogleUser(res.user, mode); });
    }).catch(googleFail);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible" || !googleBridgePending) return;
    setTimeout(function () {
      if (!googleBridgePending) return;
      googleBridgePending = false; busy = false;
      showError(L("ما كمل تسجيل Google، جرّب مرة ثانية.", "Google sign-in did not finish — try again."));
      render();
    }, 2500);
  });

  el("account-google").addEventListener("click", function () {
    if (busy) return;
    showError("");
    /* داخل التطبيق: نافذة Google المنبثقة ما تشتغل في WebView،
       فالتسجيل يصير في Chrome ويرجع للتطبيق بروحه. */
    if (window.ThanawiApp && typeof ThanawiApp.openGoogleAuth === "function") {
      busy = true; googleBridgePending = true; render();
      try { ThanawiApp.openGoogleAuth(mode); }
      catch (e) { googleBridgePending = false; googleFail(e); }
      return;
    }
    busy = true; render();
    window.ThanawiDB.init().then(function (ctx) {
      var provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      var anon = ctx.auth.currentUser && ctx.auth.currentUser.isAnonymous ? ctx.auth.currentUser : null;
      var job = anon
        ? anon.linkWithPopup(provider).catch(function (err) {
            if (err && (err.code === "auth/credential-already-in-use" || err.code === "auth/email-already-in-use")) {
              return ctx.auth.signInWithPopup(provider);
            }
            throw err;
          })
        : ctx.auth.signInWithPopup(provider);
      return job.then(function (res) { return handleGoogleUser(res.user, mode); })
        .catch(function (err) {
          if (err && (err.code === "auth/popup-blocked" ||
                      err.code === "auth/cancelled-popup-request" ||
                      err.code === "auth/operation-not-supported-in-this-environment")) {
            try { localStorage.setItem("thanawi-google-mode", mode); } catch (e) {}
            return anon ? anon.linkWithRedirect(provider) : ctx.auth.signInWithRedirect(provider);
          }
          throw err;
        });
    }).catch(googleFail);
  });

  /* رجوع من تسجيل Google بالتحويل (redirect) */
  try {
    var googleMode = localStorage.getItem("thanawi-google-mode");
    if (googleMode && window.ThanawiDB && ThanawiDB.googleRedirectResult) {
      localStorage.removeItem("thanawi-google-mode");
      mode = googleMode === "login" ? "login" : "signup";
      open(mode); busy = true; render();
      ThanawiDB.googleRedirectResult().then(function (result) {
        if (result && result.user) return handleGoogleUser(result.user, mode);
        busy = false;
        var code = "";
        try { code = sessionStorage.getItem("thanawi-google-auth-error") || ""; } catch (e) {}
        if (code) showError(friendlyError({ code: code }));
        render();
      }).catch(googleFail);
    }
  } catch (e) {}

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
      var admin = isAdmin(currentUser) || (profile && profile.role === "admin");
      var phoneAdmin = !admin && profile && isPhoneAdmin(profile.phone);
      var unverifiedAdmin = isAdminEmail(currentUser.email) && !currentUser.emailVerified;
      var nm = (profile && profile.name) || currentUser.displayName ||
        (admin || unverifiedAdmin ? L("حساب الأدمن", "Admin account") : "");
      var lvList = profile ? cleanLevels(profile.levels) : [];
      if (!lvList.length && profile && profile.level) lvList = [profile.level];
      var trList = profile ? cleanTracks(profile.tracks) : [];
      if (!trList.length && profile && profile.track) trList = [profile.track];
      var lv = lvList.map(levelName).join("، ");
      var tr = trList.map(function (x) {
        return trackName(lvList.indexOf(1) !== -1 && (x === "a" || x === "b") ? 1 : 2, x);
      }).join("، ");
      var sub = admin ? L("حساب الأدمن", "Admin account")
        : phoneAdmin ? L("حساب أدمن", "Admin account") + ([lv, tr].filter(Boolean).length ? " · " + [lv, tr].filter(Boolean).join(" · ") : "")
        : unverifiedAdmin ? L("وثّق بريدك عشان يتفعّل حساب الأدمن", "Verify your email to activate the admin account")
        : [lv, tr].filter(Boolean).join(" · ");
      settingsSection.innerHTML =
        "<h3>" + esc(L("حسابك", "Your account")) + "</h3>" +
        '<div class="settings-row account-row"><span class="settings-row-icon account-settings-avatar" aria-hidden="true">' +
        (profile && /^data:image\/(jpeg|png|webp);base64,/.test(profile.photo || "")
          ? '<img src="' + esc(profile.photo) + '" alt="">' : USER_ICON) + "</span>" +
        '<span class="settings-row-text"><strong>' + esc(nm) +
        ((admin || phoneAdmin) ? ' <span class="account-admin-badge">' + esc(L("أدمن", "Admin")) + "</span>" : "") +
        "</strong><small>" +
        esc(sub + (profile && profile.username ? " · @" + profile.username : "")) + "</small>" +
        (profile && profile.pendingUsername
          ? "<small>" + esc(pendingUsernameText(profile)) + "</small>" : "") +
        "</span></div>" +
        '<div class="account-settings-actions">' +
        (admin
          ? '<button type="button" class="account-mini" id="account-open-admin">' + esc(L("فتح لوحة المشرف", "Open admin panel")) + "</button>"
          : unverifiedAdmin
            ? '<button type="button" class="account-mini" id="account-resend-verify">' + esc(L("إعادة إرسال رابط التوثيق", "Resend verification link")) + "</button>"
            : "") +
        (!unverifiedAdmin
          ? '<button type="button" class="account-mini" id="account-edit-level">' + esc(L("عدّل معلومات حسابك", "Edit account details")) + "</button>"
          : "") +
        '<button type="button" class="account-mini danger" id="account-signout">' + esc(L("تسجيل الخروج", "Sign out")) + "</button></div>";
      var openAdminBtn = settingsSection.querySelector("#account-open-admin");
      if (openAdminBtn) openAdminBtn.addEventListener("click", function () {
        if (window.SiteAdmin && SiteAdmin.openAdmin) SiteAdmin.openAdmin();
      });
      var resendBtn = settingsSection.querySelector("#account-resend-verify");
      if (resendBtn) resendBtn.addEventListener("click", function () {
        resendBtn.disabled = true;
        resendBtn.textContent = L("جارٍ الإرسال…", "Sending…");
        sendVerificationEmail(currentUser).then(function () {
          resendBtn.textContent = L("انرسل، شيّك على الوارد وغير المرغوبة (Spam)", "Sent — check inbox and spam");
        }).catch(function (err) {
          resendBtn.disabled = false;
          resendBtn.textContent = friendlyError(err);
        });
      });
      var editLevelBtn = settingsSection.querySelector("#account-edit-level");
      if (editLevelBtn) editLevelBtn.addEventListener("click", function () {
        if (profile) sel = { levels: cleanLevels(profile.levels).length ? cleanLevels(profile.levels)
          : (profile.level ? [profile.level] : []),
          tracks: cleanTracks(profile.tracks).length ? cleanTracks(profile.tracks)
          : (profile.track ? [profile.track] : []) };
        pendingPhoto = (profile && profile.photo) || "";
        el("account-name").value = (profile && profile.name) || currentUser.displayName || "";
        el("account-username").value =
          (profile && (profile.pendingUsername || profile.username)) || "";
        el("account-phone").value = (profile && profile.phone) || "";
        open("signup");
        step = 2; editingPrefs = true; render();
      });
      settingsSection.querySelector("#account-signout").addEventListener("click", function () {
        window.ThanawiDB.init().then(function (ctx) { return ctx.auth.signOut(); })
          .then(function () {
            currentUser = null; profile = null; cacheAccountProfile(null, null); pendingGoogleUser = null; pendingRegisteredUser = null; pendingName = ""; pendingUsername = ""; pendingPhone = ""; pendingPhoto = ""; editIdentity = null;
            document.dispatchEvent(new CustomEvent("thanawi-admin-signout"));
            renderSettingsSection(); renderMenuEntry();
          })
          .catch(function () {});
      });
    } else {
      settingsSection.innerHTML =
        "<h3>" + esc(L("حسابك", "Your account")) + "</h3>" +
        '<button type="button" class="settings-row" id="account-open-settings">' +
        '<span class="settings-row-icon" aria-hidden="true">' + USER_ICON + "</span>" +
        '<span class="settings-row-text"><strong>' + esc(L("إنشاء حساب / تسجيل الدخول", "Create account / Sign in")) + "</strong><small>" +
        esc(L("احفظ مستوياتك وتخصصاتك وتوصلك بس الإشعارات اللي تخصك", "Save your levels and tracks and only get alerts that matter to you")) +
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
      ? ((profile && profile.name) || currentUser.displayName ||
         (isAdmin(currentUser) ? L("حساب الأدمن", "Admin account") : L("حسابك", "Your account")))
      + ((profile && isPhoneAdmin(profile.phone) && !isAdmin(currentUser))
          ? " · " + L("أدمن", "Admin") : "")
      : L("إنشاء حساب", "Create account");
    menuBtn.innerHTML = '<span class="side-menu-icon" aria-hidden="true">' + USER_ICON + "</span>" +
      '<span class="side-menu-label">' + esc(label) + "</span>";
  }

  function applyDueUsernameChange(user, data) {
    if (!user || !data || applyingUsernameChange) return Promise.resolve(data);
    var pending = cleanUsername(data.pendingUsername);
    var effectiveMs = timestampMs(data.usernameChangeEffectiveAt);
    if (!pending || !effectiveMs || effectiveMs > Date.now()) {
      return Promise.resolve(data);
    }
    applyingUsernameChange = true;
    return saveProfile(user, "").then(function (saved) {
      applyingUsernameChange = false;
      return saved;
    }).catch(function () {
      applyingUsernameChange = false;
      return data;
    });
  }

  /* ---------- حالة الدخول ---------- */
  if (window.ThanawiDB && window.ThanawiDB.onAuth) {
    window.ThanawiDB.onAuth(function (user) {
      currentUser = user;
      if (user && !user.isAnonymous) {
        /* مزامنة معلّقة من دخول سابق فشل حفظه لحصة Firestore:
           تنعاد مرة وحدة هنا، وإذا نجحت تنمسح. */
        var pendingSync = null;
        try { pendingSync = JSON.parse(localStorage.getItem("thanawi-profile-pending-sync") || "null"); } catch (e) {}
        var syncJob = Promise.resolve();
        if (pendingSync && pendingSync.uid === user.uid) {
          pendingName = pendingSync.name || "";
          pendingUsername = pendingSync.username || "";
          pendingPhone = pendingSync.phone || "";
          pendingUsernameChangeRequest = !!pendingSync.usernameChangeRequest;
          sel = { levels: cleanLevels(pendingSync.levels), tracks: cleanTracks(pendingSync.tracks) };
          syncJob = saveProfile(user, pendingName).then(function () {
            try { localStorage.removeItem("thanawi-profile-pending-sync"); } catch (e) {}
            pendingName = ""; pendingUsername = ""; pendingPhone = "";
            pendingUsernameChangeRequest = false;
          }).catch(function () { pendingUsernameChangeRequest = false; });
        }
        syncJob.then(function () {
          return window.ThanawiDB.init();
        }).then(function (ctx) {
          return ctx.db.collection("students").doc(user.uid).get();
        }).then(function (snap) {
          if (snap.exists && cleanUsername(snap.data().pendingUsername) &&
              timestampMs(snap.data().usernameChangeEffectiveAt) &&
              timestampMs(snap.data().usernameChangeEffectiveAt) <= Date.now()) {
            return applyDueUsernameChange(user, snap.data()).then(function () {
              return window.ThanawiDB.init().then(function (ctx) {
                return ctx.db.collection("students").doc(user.uid).get();
              });
            });
          }
          return snap;
        }).then(function (snap) {
          if (isAdmin(user)) {
            // أول دخول بالتطبيق بحساب الأدمن: ينحفظ كأدمن بلا مستوى/تخصص
            if (!snap.exists || snap.data().role !== "admin" || snap.data().level !== 0 || cleanLevels(snap.data().levels).length) {
              return saveProfile(user, "").then(function (data) {
                profile = data; applyPrefs([], []);
                renderSettingsSection(); renderMenuEntry();
              });
            }
            profile = snap.data(); applyPrefs([], []);
          } else if (snap.exists) {
            profile = snap.data();
            if (isPhoneAdmin(profile.phone) && !cleanLevels(profile.levels).length) {
              applyPrefs([], []);
            } else if (cleanLevels(profile.levels).length || profile.level) {
              applyPrefs(cleanLevels(profile.levels).length ? profile.levels : [profile.level],
                cleanTracks(profile.tracks).length ? profile.tracks : (profile.track ? [profile.track] : []));
            }
          }
          if (profile) cacheAccountProfile(user, profile);
          renderSettingsSection(); renderMenuEntry();
        }).catch(function () { renderSettingsSection(); renderMenuEntry(); });
      } else {
        profile = null; cacheAccountProfile(null, null);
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

  /* إكمال تسجيل الدخول من رابط البريد: ضغطة الرابط تفتح التطبيق
     هنا، فيدخل حسابه مباشرة دون كلمة مرور. */
  if (window.ThanawiDB) {
    window.ThanawiDB.init().then(function (ctx) {
      if (!ctx.auth.isSignInWithEmailLink(location.href)) return;
      var email = "";
      try { email = localStorage.getItem("thanawi-email-link-email") || ""; } catch (e) {}
      if (!email) email = window.prompt(L("اكتب بريدك الإلكتروني عشان نكمل تسجيل دخولك", "Enter your email to finish signing in")) || "";
      if (!email) return;
      open("login"); busy = true; showError(""); render();
      return ctx.auth.signInWithEmailLink(email.trim(), location.href)
        .then(function (res) {
          try { localStorage.removeItem("thanawi-email-link-email"); } catch (e) {}
          try { history.replaceState(null, "", location.pathname); } catch (e) {}
          return finish(res.user, "");
        })
        .then(function () { busy = false; render(); })
        .catch(function (err) { busy = false; showError(friendlyError(err)); render(); });
    }).catch(function () {});
  }

  /* طلب أنيق أول مرة: إذا الطالب ما اختار مستواه بعد، نطلب منه مرة وحدة */
  setTimeout(function () {
    try {
      var accountParam = new URLSearchParams(location.search).get("account");
      var wantsAccount = accountParam === "signup" || accountParam === "login";
      if (!wantsAccount && localStorage.getItem("thanawi-account-prompt") === "seen") return;
      if (currentUser && !currentUser.isAnonymous) return;
      if (!wantsAccount && loadPrefs().levels.length) return;
      if (document.body.classList.contains("admin-editing")) return;
      var vote = document.getElementById("vote-prompt");
      if (vote && !vote.hidden) return;
      open(accountParam === "login" ? "login" : "signup");
    } catch (e) {}
  }, 1400);

  window.ThanawiAccount = { open: open, close: close };
})();
