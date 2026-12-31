/* صفحة تحميل التطبيق: ترجمة إنجليزية إذا لغة الموقع إنجليزية */
(function () {
  "use strict";
  if (document.documentElement.lang !== "en") return;
  var EN = {
    back: "Back to home",
    title: "Download the app",
    sub: "Choose your device",
    androidTitle: "Android",
    androidText: "Download the Thanawi BH app and install it on your phone.",
    androidBtn: "Download the app",
    androidNote: "If Android asks to allow installs from an unknown source, allow it once. If Play Protect asks, tap Scan app.",
    iosTitle: "iPhone",
    iosText: "Add it to your Home Screen from Safari:",
    step1: "Open the site in Safari and tap the Share button",
    step2: "Choose “Add to Home Screen”",
    step3: "Tap “Add”",
    chromeNote: "In Chrome you can also install the site as an app from the browser menu: “Install app”."
  };
  document.title = "Download the app | Thanawi BH";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (EN[key]) el.textContent = EN[key];
  });
})();
