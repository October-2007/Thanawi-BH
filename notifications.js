/* إشعارات Thanawi BH (2026-12-31) — بطلب Sayed: «ضيف ميزة الاشعارات»،
   ثم «شيل زر الاشعارات، خل اعدادات الاشعارات موجودة في الاعدادات»:
   لا زر جرس عائم؛ إعدادات الإشعارات قسم داخل الإعدادات.
   الطالب يفعّلها من الإعدادات، وتوصله إشعارات البثوث (قبل 15 دقيقة وعند البدء)
   والامتحانات (مساء اليوم اللي قبلها وقبل ساعة) حتى والموقع مسكّر، عبر Web Push
   مجاني من خدمة thanawi-notify على Cloudflare. داخل تطبيق الأندرويد تُفعَّل
   الإشعارات المحلية من التطبيق نفسه عبر الجسر. */
(function () {
  "use strict";
  var WORKER = "https://thanawi-notify.smurtadha2007sr.workers.dev";
  var VAPID_PUBLIC = "BJLrlfx3kakowGyCmBppElJXAh3HfgPvIFM47ry2KjKAzJJXVhF5G981PYBP_EfhFoXIRvvqvwq9qx-zxE5nUZk";
  var ua = navigator.userAgent || "";
  var inAndroidApp = ua.indexOf("ThanawiBHAndroid") !== -1;
  var isIOS = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    navigator.standalone === true;
  var pushSupported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  var TEXT = {
    heading: { ar: "الإشعارات", en: "Notifications" },
    title: { ar: "إشعارات البثوث والامتحانات", en: "Broadcast & exam notifications" },
    desc: {
      ar: "فعّلها ويوصلك تنبيه قبل كل بث بـ15 دقيقة وعند بدايته، وتنبيه بامتحانات باجر وقبل الامتحان بساعة — حتى والموقع مسكّر.",
      en: "Turn them on to get an alert 15 minutes before each broadcast and when it starts, plus exam alerts the evening before and an hour before — even when the site is closed."
    },
    on: { ar: "مفعّلة على ذا الجهاز", en: "On for this device" },
    off: { ar: "طافية — اضغط للتفعيل", en: "Off — tap to enable" },
    denied: {
      ar: "الإشعارات محظورة من إعدادات المتصفح. افتح إعدادات الموقع في المتصفح واسمح بالإشعارات، بعدها ارجع فعّلها من هنا.",
      en: "Notifications are blocked in your browser settings. Allow notifications for this site there, then come back and enable them here."
    },
    iosFirst: {
      ar: "في الآيفون: ضيف الموقع للشاشة الرئيسية من Safari أولًا، بعدها افتحه من أيقونته وفعّل الإشعارات من الإعدادات.",
      en: "On iPhone: add the site to your Home Screen from Safari first, then open it from its icon and enable notifications in Settings."
    },
    unsupported: {
      ar: "ذا المتصفح ما يدعم الإشعارات. جرّب Chrome في الأندرويد، أو ضيف الموقع للشاشة الرئيسية في الآيفون وافتحه من أيقونته.",
      en: "This browser does not support notifications. Try Chrome on Android, or add the site to your Home Screen on iPhone and open it from its icon."
    },
    appDesc: {
      ar: "إشعارات التطبيق تنبيهات محلية من تلفونك قبل البثوث والامتحانات. فعّلها واسمح بالإشعارات إذا طلبها التطبيق.",
      en: "App notifications are local alerts from your phone before broadcasts and exams. Enable them and allow notifications if the app asks."
    },
    levelLabel: { ar: "مستوياتك الدراسية (تقدر تختار أكثر من مستوى)", en: "Your levels (pick more than one)" },
    trackLabel: { ar: "تخصصاتك (تقدر تختار أكثر من تخصص)", en: "Your tracks (pick more than one)" },
    all: { ar: "الكل", en: "All" },
    prefsNote: {
      ar: "اختر مستوياتك وتخصصاتك عشان توصلك بس إشعارات البثوث والامتحانات اللي تهمك. «الكل» يعني كل الإشعارات. أول ثانوي: الخياران نفس المواد الأساسية، والفرق المواد الشاذة المكتوبة في كل خيار، وتتبدل في الفصل اللي بعده. تقن107 للفصل الأول مشترك، وتقن108 للفصل الثاني مشترك.",
      en: "Pick your levels and tracks so you only get broadcast and exam alerts that matter to you. \u201cAll\u201d means every alert. Grade 10: both options share the core subjects; they differ in the subjects written on each option, which swap next semester."
    },
    saved: { ar: "انحفظ اختيارك، والإشعارات الجاية على مستوياتك وتخصصاتك بس.", en: "Saved — upcoming alerts will match your levels and tracks only." },
    working: { ar: "جارٍ التفعيل…", en: "Enabling…" },
    failed: { ar: "ما ضبط التفعيل، جرّب مرة ثانية.", en: "Enabling failed, please try again." }
  };
  function t(k) { return TEXT[k][lang()]; }

  /* اختيار المستوى والتخصص (2026-12-31 بطلب Sayed): توصله بس اللي يهمه */
  var TRACKS = {
    1: [["a", { ar: "فيز102 · حيا102 · قصد101 · تقن107 · تقن108", en: "فيز102 · حيا102 · قصد101 · تقن107 · تقن108" }], ["b", { ar: "كيم102 · اسر102 · تقن107 · تقن108", en: "كيم102 · اسر102 · تقن107 · تقن108" }]],
    2: [["lit", { ar: "الأدبي", en: "Literary" }], ["chem", { ar: "كيم - حيا", en: "Chem-Bio" }],
        ["phys", { ar: "فيز - ريض", en: "Phys-Math" }], ["com", { ar: "التجاري", en: "Commercial" }]],
    3: [["lit", { ar: "الأدبي", en: "Literary" }], ["chem", { ar: "كيم - حيا", en: "Chem-Bio" }],
        ["phys", { ar: "فيز - ريض", en: "Phys-Math" }], ["com", { ar: "التجاري", en: "Commercial" }]]
  };
  var LEVELS = [[0, { ar: "الكل", en: "All" }], [1, { ar: "أول ثانوي", en: "Grade 10" }],
    [2, { ar: "ثاني ثانوي", en: "Grade 11" }], [3, { ar: "ثالث ثانوي", en: "Grade 12" }]];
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
  function normalizePrefs(raw) {
    raw = raw || {};
    var levels = cleanLevels(raw.levels);
    if (!Array.isArray(raw.levels) && !levels.length && [1, 2, 3].indexOf(raw.level) !== -1) levels = [raw.level];
    var tracks = cleanTracks(raw.tracks);
    if (!Array.isArray(raw.tracks) && !tracks.length && typeof raw.track === "string" && raw.track) tracks = cleanTracks([raw.track]);
    return { levels: levels, tracks: tracks,
             level: levels[0] || 0, track: tracks[0] || "" };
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
  function loadPrefs() {
    try {
      return normalizePrefs(JSON.parse(localStorage.getItem("thanawi-notify-prefs") || "{}"));
    } catch (e) { return normalizePrefs(null); }
  }
  var prefs = loadPrefs();
  function savePrefs() {
    localStorage.setItem("thanawi-notify-prefs", JSON.stringify(prefs));
  }

  var panel = document.querySelector(".settings-panel");
  if (!panel) return;

  var BELL = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" " +
    "stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" +
    "<path d=\"M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6\"/><path d=\"M10 20a2.2 2.2 0 0 0 4 0\"/></svg>";

  var section = document.createElement("div");
  section.className = "settings-section";
  section.id = "notify-settings";
  section.setAttribute("data-no-translate", "");
  section.innerHTML =
    "<h3 id=\"notify-heading\"></h3>" +
    "<button type=\"button\" class=\"settings-row\" id=\"notify-toggle\" aria-pressed=\"false\">" +
    "<span class=\"settings-row-icon\" aria-hidden=\"true\">" + BELL + "</span>" +
    "<span class=\"settings-row-text\"><strong id=\"notify-title\"></strong>" +
    "<small id=\"notify-status\"></small></span>" +
    "<span class=\"settings-switch\" aria-hidden=\"true\"></span></button>" +
    "<p class=\"settings-note\" id=\"notify-note\"></p>" +
    "<div class=\"notify-prefs\">" +
    "<span class=\"notify-prefs-label\" id=\"notify-level-label\"></span>" +
    "<div class=\"notify-chips\" id=\"notify-levels\" role=\"group\"></div>" +
    "<span class=\"notify-prefs-label\" id=\"notify-track-label\"></span>" +
    "<div class=\"notify-chips\" id=\"notify-tracks\" role=\"group\"></div>" +
    "<p class=\"settings-note\" id=\"notify-prefs-note\"></p></div>";
  var firstSection = panel.querySelector(".settings-section");
  if (firstSection && firstSection.nextSibling) {
    panel.insertBefore(section, firstSection.nextSibling);
  } else {
    panel.appendChild(section);
  }

  var toggle = section.querySelector("#notify-toggle");
  var headingEl = section.querySelector("#notify-heading");
  var titleEl = section.querySelector("#notify-title");
  var statusEl = section.querySelector("#notify-status");
  var noteEl = section.querySelector("#notify-note");
  var levelsEl = section.querySelector("#notify-levels");
  var tracksEl = section.querySelector("#notify-tracks");
  var levelLabelEl = section.querySelector("#notify-level-label");
  var trackLabelEl = section.querySelector("#notify-track-label");
  var prefsNoteEl = section.querySelector("#notify-prefs-note");
  var prefsSaved = false;
  var isOn = false;
  var busy = false;
  var noteOverride = "";

  function blocked() {
    return !inAndroidApp && (!pushSupported ||
      (typeof Notification !== "undefined" && Notification.permission === "denied"));
  }
  function noteText() {
    if (noteOverride) return noteOverride;
    if (inAndroidApp) return t("appDesc");
    if (!pushSupported) return isIOS && !standalone ? t("iosFirst") : t("unsupported");
    if (Notification.permission === "denied") return t("denied");
    return t("desc");
  }
  function render(on) {
    isOn = !!on;
    headingEl.textContent = t("heading");
    titleEl.textContent = t("title");
    statusEl.textContent = busy ? t("working") : (isOn ? t("on") : t("off"));
    noteEl.textContent = noteText();
    toggle.classList.toggle("is-on", isOn);
    toggle.setAttribute("aria-pressed", isOn ? "true" : "false");
    toggle.disabled = busy || blocked();
    renderPrefs();
  }
  function chip(label, active, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "notify-chip" + (active ? " active" : "");
    b.textContent = label;
    b.setAttribute("aria-pressed", active ? "true" : "false");
    b.addEventListener("click", onClick);
    return b;
  }
  function renderPrefs() {
    levelLabelEl.textContent = t("levelLabel");
    trackLabelEl.textContent = t("trackLabel");
    prefsNoteEl.textContent = prefsSaved ? t("saved") : t("prefsNote");
    levelsEl.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var active = lv[0] === 0 ? !prefs.levels.length : prefs.levels.indexOf(lv[0]) !== -1;
      levelsEl.appendChild(chip(lv[1][lang()], active, function () {
        if (lv[0] === 0) { prefs.levels = []; prefs.tracks = []; }
        else {
          var i = prefs.levels.indexOf(lv[0]);
          if (i === -1) prefs.levels.push(lv[0]); else prefs.levels.splice(i, 1);
          prefs.levels.sort();
        }
        var avail = availableTracks(prefs.levels).map(function (x) { return x[0]; });
        prefs.tracks = prefs.tracks.filter(function (x) { return avail.indexOf(x) !== -1; });
        prefs = normalizePrefs(prefs);
        prefsChanged();
      }));
    });
    tracksEl.innerHTML = "";
    tracksEl.appendChild(chip(t("all"), !prefs.tracks.length, function () {
      prefs.tracks = [];
      prefs = normalizePrefs(prefs);
      prefsChanged();
    }));
    availableTracks(prefs.levels).forEach(function (tr) {
      tracksEl.appendChild(chip(tr[1][lang()], prefs.tracks.indexOf(tr[0]) !== -1, function () {
        var i = prefs.tracks.indexOf(tr[0]);
        if (i === -1) prefs.tracks.push(tr[0]); else prefs.tracks.splice(i, 1);
        prefs = normalizePrefs(prefs);
        prefsChanged();
      }));
    });
    trackLabelEl.style.display = "";
    tracksEl.style.display = "";
  }
  function prefsChanged() {
    savePrefs();
    prefsSaved = true;
    render(isOn);
    syncPrefs();
  }
  function syncPrefs() {
    if (inAndroidApp) {
      if (window.ThanawiApp && window.ThanawiApp.setNotificationPrefsMulti) {
        window.ThanawiApp.setNotificationPrefsMulti(
          prefs.levels.join(","), prefs.tracks.join(","));
      } else if (window.ThanawiApp && window.ThanawiApp.setNotificationPrefs) {
        window.ThanawiApp.setNotificationPrefs(prefs.level, prefs.track);
      }
      return;
    }
    if (!pushSupported || Notification.permission !== "granted") return;
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) return;
      return fetch(WORKER + "/prefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint: sub.endpoint, prefs: prefs })
      });
    }).catch(function () {});
  }
  /* حساب الطالب يحدّث المستوى والتخصص، فتنربط الإشعارات به فورًا */
  document.addEventListener("thanawi-prefs-changed", function (ev) {
    if (ev.detail) {
      prefs = normalizePrefs(ev.detail);
      savePrefs();
      prefsSaved = true;
      render(isOn);
      syncPrefs();
    }
  });
  render(localStorage.getItem("thanawi-notify") === "on");
  new MutationObserver(function () { render(isOn); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  function refreshState() {
    noteOverride = "";
    if (inAndroidApp || blocked()) {
      render(localStorage.getItem("thanawi-notify") === "on" && !blocked());
      return;
    }
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      render(!!sub && Notification.permission === "granted");
    }).catch(function () {
      render(localStorage.getItem("thanawi-notify") === "on");
    });
  }
  var settingsOpen = document.getElementById("settings-open");
  if (settingsOpen) settingsOpen.addEventListener("click", function () {
    setTimeout(refreshState, 0);
  });

  function b64uToBytes(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function enable() {
    return Notification.requestPermission().then(function (perm) {
      if (perm !== "granted") throw new Error("denied");
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      return reg.pushManager.getSubscription().then(function (existing) {
        return existing || reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: b64uToBytes(VAPID_PUBLIC)
        });
      });
    }).then(function (sub) {
      return fetch(WORKER + "/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription: sub.toJSON(), prefs: prefs })
      });
    }).then(function (res) {
      if (!res.ok) throw new Error("subscribe " + res.status);
      localStorage.setItem("thanawi-notify", "on");
    });
  }

  function disable() {
    localStorage.setItem("thanawi-notify", "off");
    if (!pushSupported) return Promise.resolve();
    return navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) return;
      var endpoint = sub.endpoint;
      return fetch(WORKER + "/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint: endpoint })
      }).catch(function () {}).then(function () { return sub.unsubscribe(); });
    }).catch(function () {});
  }

  toggle.addEventListener("click", function () {
    if (busy || blocked()) return;
    noteOverride = "";
    if (inAndroidApp) {
      if (isOn) {
        localStorage.setItem("thanawi-notify", "off");
        if (window.ThanawiApp && window.ThanawiApp.disableNotifications) window.ThanawiApp.disableNotifications();
        render(false);
      } else {
        localStorage.setItem("thanawi-notify", "on");
        if (window.ThanawiApp && window.ThanawiApp.enableNotifications) window.ThanawiApp.enableNotifications();
        syncPrefs();
        render(true);
      }
      return;
    }
    busy = true;
    render(isOn);
    var action = isOn ? disable() : enable();
    action.then(function () {
      busy = false;
      render(!isOn);
    }).catch(function () {
      busy = false;
      noteOverride = t("failed");
      render(isOn);
      refreshStateSoon();
    });
  });
  function refreshStateSoon() {
    setTimeout(function () { noteOverride = ""; refreshState(); }, 4000);
  }

  /* الإشعارات تتفعل تلقائيًا (بطلب Sayed): في التطبيق على طول،
     وفي المتصفح إذا الإذن موجود أو عند أول ضغطة. إطفاؤها يدويًا يبقى محترمًا. */
  function autoEnable() {
    if (localStorage.getItem("thanawi-notify") === "off") return;
    if (inAndroidApp) {
      localStorage.setItem("thanawi-notify", "on");
      if (window.ThanawiApp && window.ThanawiApp.enableNotifications) window.ThanawiApp.enableNotifications();
      syncPrefs();
      render(true);
      return;
    }
    if (!pushSupported || Notification.permission === "denied") return;
    if (Notification.permission === "granted") {
      enable().then(function () { render(true); }).catch(function () {});
      return;
    }
    if (localStorage.getItem("thanawi-notify-prompt") === "seen") return;
    document.addEventListener("pointerdown", function once() {
      document.removeEventListener("pointerdown", once);
      localStorage.setItem("thanawi-notify-prompt", "seen");
      if (localStorage.getItem("thanawi-notify") !== "off") {
        enable().then(function () { render(true); }).catch(function () {});
      }
    });
  }
  document.addEventListener("thanawi-prefs-changed", function () { autoEnable(); });
  autoEnable();

  /* إذا الاشتراك تغيّر من المتصفح، نحدّثه عند الخادم دون إزعاج الطالب */
  if (pushSupported && Notification.permission === "granted" &&
      localStorage.getItem("thanawi-notify") === "on") {
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) return;
      render(true);
      return fetch(WORKER + "/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription: sub.toJSON(), prefs: prefs })
      });
    }).catch(function () {});
  }
})();
