/* تحميل/تثبيت التطبيق (2026-12-31) — بطلب Sayed: «ابي تحميل من قوقل» و«ومن سفاري»،
   ثم «خلهم زر واحد ينقلهم الى صفحة التحميل»: زر عائم واحد فوق الكاميرا (زر البث)
   ينقل الطالب لصفحة التحميل download.html وفيها خيارا الأندرويد والآيفون.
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

  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }

  var style = document.createElement("style");
  style.textContent =
    ".install-btn{position:fixed;z-index:119;width:3.7rem;height:3.7rem;display:grid;place-items:center;padding:0;" +
    "inset-inline-start:.9rem;bottom:calc(var(--bottom-tabs-h,4.55rem) + 5.15rem);" +
    "border-radius:50%;border:3px solid var(--gold);color:#fff;" +
    "background:linear-gradient(145deg,var(--green),var(--blue));" +
    "font:inherit;text-decoration:none;cursor:pointer;box-sizing:border-box;" +
    "box-shadow:0 10px 26px rgba(0,71,171,.42),0 0 0 4px rgba(240,160,48,.28);" +
    "transition:transform .18s ease;animation:install-pulse 2.2s ease-in-out infinite}" +
    "@keyframes install-pulse{0%,100%{box-shadow:0 10px 26px rgba(0,71,171,.42),0 0 0 3px rgba(240,160,48,.35)}" +
    "50%{box-shadow:0 12px 30px rgba(0,71,171,.5),0 0 0 8px rgba(240,160,48,.12)}}" +
    ".install-btn.no-camera{bottom:calc(var(--bottom-tabs-h,4.55rem) + 1rem)}" +
    ".install-btn.camera-open{visibility:hidden;pointer-events:none}" +
    ".install-btn svg{width:1.85rem;height:1.85rem;flex:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}" +
    ".install-btn:hover{transform:translateY(-3px)}" +
    ".install-btn:active{transform:scale(.96)}" +
    ".install-btn:focus-visible{outline:3px solid var(--gold);outline-offset:2px}" +
    "body.admin-editing .install-btn,body.admin-panel-open .install-btn{display:none}" +
    "@media (max-width:640px){.install-btn{inset-inline-start:auto;inset-inline-end:1rem;" +
    "bottom:calc(var(--bottom-tabs-h,4.35rem) + .8rem + 3.5rem + .75rem + 3.5rem + .75rem)}" +
    ".install-btn.no-camera{bottom:calc(var(--bottom-tabs-h,4.35rem) + .8rem + 3.5rem + .75rem)}}" +
    "@media (prefers-reduced-motion:reduce){.install-btn{transition:none;animation:none}}";
  document.head.appendChild(style);

  var btn = document.createElement("a");
  btn.className = "install-btn";
  btn.href = "download.html";
  btn.innerHTML =
    "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" " +
    "stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" +
    "<path d=\"M12 3v11\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M4 19h16\"/></svg>";
  document.body.appendChild(btn);

  /* مكانه يتبع الكاميرا: فوقها إذا ظاهرة، وفوق سماعة الدعم إذا ما فيه بث،
     ويختفي مؤقتًا إذا انفتحت نافذة البث حتى لا يغطيها */
  function syncCamera() {
    var call = document.getElementById("next-broadcast-call");
    var hasCamera = !!call && !call.hidden && call.innerHTML !== "";
    btn.classList.toggle("no-camera", !hasCamera);
    btn.classList.toggle("camera-open", hasCamera && call.classList.contains("open"));
  }
  syncCamera();
  var callEl = document.getElementById("next-broadcast-call");
  if (callEl) {
    new MutationObserver(syncCamera).observe(callEl, {
      attributes: true, attributeFilter: ["hidden", "class"], childList: true
    });
  }

  function renderText() {
    var label = lang() === "en" ? "Download the app" : "تحميل التطبيق";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }
  renderText();
  new MutationObserver(renderText).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });
})();
