/* تسجيل Google من متصفح الجهاز ثم الرجوع للتطبيق (2027-01-01):
   نافذة Google المنبثقة ما تشتغل داخل WebView التطبيق، فالتسجيل يصير
   هنا في Chrome وبعدها يرجع رمز الدخول للتطبيق برابط موثّق. */
(function () {
  "use strict";
  var params = new URLSearchParams(location.search);
  var mode = params.get("mode") === "login" ? "login" : "signup";
  var btn = document.getElementById("google-btn");
  var status = document.getElementById("status");
  firebase.initializeApp(window.THANAWI_FIREBASE_CONFIG);
  var auth = firebase.auth();

  function done(result) {
    var cred = result && result.credential;
    if (!cred && result && firebase.auth.GoogleAuthProvider.credentialFromResult) {
      cred = firebase.auth.GoogleAuthProvider.credentialFromResult(result);
    }
    var idToken = cred && cred.idToken;
    if (!idToken) throw new Error("no-id-token");
    /* رمز Google من نافذة Firebase مربوط بـnonce؛ بدونه يرفض Firebase
       الدخول في التطبيق (auth/missing-or-invalid-nonce). نلصقه بالرمز
       بعد ~ عشان التطبيق المثبّت يمرره كما هو ونفصله هناك. */
    if (cred.nonce) idToken = idToken + "~" + cred.nonce;
    status.className = "";
    status.textContent = "تم، نرجّعك للتطبيق…";
    location.replace("https://thanawi-bh.pages.dev/google-auth-done.html" +
      "#idToken=" + encodeURIComponent(idToken) + "&mode=" + mode);
  }
  function fail(err) {
    btn.disabled = false;
    status.className = "error";
    status.textContent = err && err.code === "auth/popup-closed-by-user"
      ? "سكّرت نافذة Google قبل ما تكمل، جرّب مرة ثانية."
      : "ما ضبط تسجيل Google، جرّب مرة ثانية.";
  }

  auth.getRedirectResult().then(function (result) {
    if (result && result.user) done(result);
  }).catch(function () {});

  btn.addEventListener("click", function () {
    btn.disabled = true;
    status.className = "";
    status.textContent = "جارٍ فتح Google…";
    var provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    auth.signInWithPopup(provider).then(done).catch(function (err) {
      if (err && (err.code === "auth/popup-blocked" ||
                  err.code === "auth/cancelled-popup-request" ||
                  err.code === "auth/operation-not-supported-in-this-environment")) {
        return auth.signInWithRedirect(provider);
      }
      fail(err);
    }).catch(fail);
  });
})();
