/* تحميل/تثبيت التطبيق (2026-12-31) — بطلب Sayed: «ابي تحميل من قوقل» و«ومن سفاري».
   أندرويد: تنزيل تطبيق Thanawi BH (APK) من الأساسية مباشرة.
   آيفون: خطوات الإضافة للشاشة الرئيسية من Safari (لا تحميل رسمي مجاني للآيفون).
   Chrome: manifest + service worker يخلّيان «تثبيت التطبيق» يظهر في قائمة المتصفح. */
(function () {
  "use strict";

  /* ===== service worker: شرط تثبيت Chrome + عمل دون إنترنت للصفحات المفتوحة ===== */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  var ua = navigator.userAgent || "";
  var inAndroidApp = ua.indexOf("ThanawiBHAndroid") !== -1;
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    navigator.standalone === true;
  var stripHost = document.querySelector(".channel-strip");
  if (!stripHost || inAndroidApp || standalone) return;

  var APK_URL = "https://thanawi-bh.pages.dev/ThanawiBH.apk";
  var isIOS = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);

  var TEXT = {
    android: { ar: "حمّل التطبيق — أندرويد", en: "Download the app — Android" },
    ios: { ar: "أضفه للشاشة — آيفون", en: "Add to Home Screen — iPhone" },
    iosTitle: { ar: "إضافة Thanawi BH للشاشة الرئيسية", en: "Add Thanawi BH to your Home Screen" },
    step1: { ar: "اضغط زر المشاركة في Safari", en: "Tap the Share button in Safari" },
    step2: { ar: "اختر «إضافة إلى الشاشة الرئيسية»", en: "Choose “Add to Home Screen”" },
    step3: { ar: "اضغط «إضافة»", en: "Tap “Add”" },
    notSafari: {
      ar: "افتح الموقع في Safari أولًا، بعدها اضغط زر المشاركة واختر «إضافة إلى الشاشة الرئيسية».",
      en: "Open the site in Safari first, then tap Share and choose “Add to Home Screen”."
    },
    close: { ar: "سكّر", en: "Close" }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function t(key) { return TEXT[key][lang()]; }

  function ico(paths) {
    return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" " +
      "stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + paths + "</svg>";
  }
  var ICON_DOWNLOAD = ico("<path d=\"M12 3v11\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M4 19h16\"/>");
  var ICON_SHARE = ico("<path d=\"M12 15V4\"/><path d=\"m7.5 8 4.5-4.5L16.5 8\"/>" +
    "<path d=\"M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7\"/>");

  /* أزرار التحميل أيقونات عائمة فوق الكاميرا (زر البث) بطلب Sayed 2026-12-31،
     بنفس حجم الكاميرا وسماعة الدعم ومحاذاتها، دون أزرار عريضة تحت القناة. */
  var style = document.createElement("style");
  style.textContent =
    ".install-row{position:fixed;z-index:119;display:flex;flex-direction:column;gap:.75rem;" +
    "inset-inline-start:1rem;bottom:calc(var(--bottom-tabs-h,4.35rem) + 5.45rem)}" +
    ".install-row.no-camera{bottom:calc(var(--bottom-tabs-h,4.35rem) + 1rem)}" +
    ".install-row.camera-open{visibility:hidden;pointer-events:none}" +
    ".install-btn{width:3.5rem;height:3.5rem;display:grid;place-items:center;padding:0;" +
    "border-radius:50%;border:2.5px solid var(--border);background:var(--card);" +
    "font:inherit;text-decoration:none;cursor:pointer;box-sizing:border-box;" +
    "box-shadow:0 8px 22px rgba(0,71,171,.28);transition:transform .18s ease}" +
    ".install-btn svg{width:1.65rem;height:1.65rem;flex:none}" +
    ".install-btn-android{border-color:var(--green);color:var(--green)}" +
    ".install-btn-ios{border-color:var(--blue);color:var(--blue)}" +
    ".install-btn:hover{transform:translateY(-3px)}" +
    ".install-btn:active{transform:scale(.96)}" +
    ".install-btn:focus-visible{outline:3px solid var(--gold);outline-offset:2px}" +
    ".install-dialog-backdrop{position:fixed;inset:0;z-index:400;background:rgba(10,18,28,.55);" +
    "display:grid;place-items:center;padding:1rem;box-sizing:border-box}" +
    ".install-dialog{width:min(24rem,100%);background:var(--card);color:var(--ink);border-radius:22px;" +
    "padding:1.1rem;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.3)}" +
    ".install-dialog h3{margin:0 0 .8rem;font-size:1.05rem;text-align:center}" +
    ".install-steps{margin:0;padding:0;list-style:none;display:grid;gap:.55rem}" +
    ".install-steps li{display:flex;align-items:center;gap:.6rem;font-weight:700;line-height:1.5}" +
    ".install-step-num{flex:none;width:1.7rem;height:1.7rem;border-radius:50%;display:grid;place-items:center;" +
    "background:linear-gradient(135deg,var(--green),var(--blue));color:#fff;font-weight:900}" +
    ".install-steps svg{width:1.2rem;height:1.2rem;flex:none;color:var(--blue)}" +
    ".install-note{margin:0;font-weight:700;line-height:1.7}" +
    ".install-close{margin-top:1rem;width:100%;min-height:46px;border:0;border-radius:14px;cursor:pointer;" +
    "background:linear-gradient(135deg,var(--green),var(--blue));color:#fff;font:inherit;font-weight:900}" +
    "body.admin-editing .install-row,body.admin-panel-open .install-row{display:none}" +
    "@media (max-width:640px){.install-row{inset-inline-start:auto;inset-inline-end:1rem;" +
    "bottom:calc(var(--bottom-tabs-h,4.35rem) + .8rem + 3.5rem + .75rem + 3.5rem + .75rem)}" +
    ".install-row.no-camera{bottom:calc(var(--bottom-tabs-h,4.35rem) + .8rem + 3.5rem + .75rem)}}" +
    "@media (prefers-reduced-motion:reduce){.install-btn{transition:none}}";
  document.head.appendChild(style);

  var row = document.createElement("div");
  row.className = "install-row";
  row.setAttribute("aria-label", "تحميل التطبيق");

  var androidBtn = document.createElement("a");
  androidBtn.className = "install-btn install-btn-android";
  androidBtn.href = APK_URL;
  androidBtn.setAttribute("download", "ThanawiBH.apk");
  androidBtn.innerHTML = ICON_DOWNLOAD;

  var iosBtn = document.createElement("button");
  iosBtn.type = "button";
  iosBtn.className = "install-btn install-btn-ios";
  iosBtn.innerHTML = ICON_SHARE;

  /* الآيفون فوق، والأندرويد تحتها أقرب للكاميرا */
  row.appendChild(iosBtn);
  row.appendChild(androidBtn);
  document.body.appendChild(row);

  /* مكانها يتبع الكاميرا: فوقها إذا ظاهرة، وفوق سماعة الدعم إذا ما فيه بث،
     وتختفي مؤقتًا إذا انفتحت نافذة البث حتى لا تغطيها */
  function syncCamera() {
    var call = document.getElementById("next-broadcast-call");
    var hasCamera = !!call && !call.hidden && call.innerHTML !== "";
    row.classList.toggle("no-camera", !hasCamera);
    row.classList.toggle("camera-open", hasCamera && call.classList.contains("open"));
  }
  syncCamera();
  var callEl = document.getElementById("next-broadcast-call");
  if (callEl) {
    new MutationObserver(syncCamera).observe(callEl, {
      attributes: true, attributeFilter: ["hidden", "class"], childList: true
    });
  }

  /* ===== نافذة خطوات Safari ===== */
  var backdrop = null;
  function closeDialog() {
    if (backdrop) { backdrop.remove(); backdrop = null; }
    document.removeEventListener("keydown", onKey);
  }
  function onKey(ev) { if (ev.key === "Escape") closeDialog(); }
  function openDialog() {
    closeDialog();
    backdrop = document.createElement("div");
    backdrop.className = "install-dialog-backdrop";
    var steps = isSafari
      ? "<ol class=\"install-steps\">" +
        "<li><span class=\"install-step-num\">1</span><span>" + t("step1") + "</span>" + ICON_SHARE + "</li>" +
        "<li><span class=\"install-step-num\">2</span><span>" + t("step2") + "</span></li>" +
        "<li><span class=\"install-step-num\">3</span><span>" + t("step3") + "</span></li></ol>"
      : "<p class=\"install-note\">" + t("notSafari") + "</p>";
    backdrop.innerHTML =
      "<section class=\"install-dialog\" role=\"dialog\" aria-modal=\"true\" aria-label=\"" + t("iosTitle") + "\">" +
      "<h3>" + t("iosTitle") + "</h3>" + steps +
      "<button type=\"button\" class=\"install-close\">" + t("close") + "</button></section>";
    backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) closeDialog(); });
    backdrop.querySelector(".install-close").addEventListener("click", closeDialog);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(backdrop);
    backdrop.querySelector(".install-close").focus();
  }
  iosBtn.addEventListener("click", openDialog);

  function renderText() {
    androidBtn.setAttribute("aria-label", t("android"));
    androidBtn.title = t("android");
    iosBtn.setAttribute("aria-label", t("ios"));
    iosBtn.title = t("ios");
    row.setAttribute("aria-label", lang() === "en" ? "Download the app" : "تحميل التطبيق");
  }
  renderText();
  new MutationObserver(renderText).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });
})();
