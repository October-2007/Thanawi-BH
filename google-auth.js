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
    /* GoogleAuthProvider.credentialFromResult يحذف الـnonce من النتيجة،
       وOAuthProvider.credentialFromResult يبقيه. رمز Google مربوط بـnonce
       وبدونه يرفض Firebase الدخول في التطبيق
       (auth/missing-or-invalid-nonce)، فنجيب الاعتماد منه هو. */
    var oauthCred = null;
    try {
      oauthCred = firebase.auth.OAuthProvider.credentialFromResult(result);
    } catch (e) {}
    var idToken = (cred && cred.idToken) || (oauthCred && oauthCred.idToken);
    var accessToken = (cred && cred.accessToken) ||
      (oauthCred && oauthCred.accessToken) || "";
    var nonce = (oauthCred && oauthCred.nonce) || (cred && cred.nonce) || "";
    if (!idToken && !accessToken) throw new Error("no-id-token");
    /* نلصق الـnonce ورمز الوصول بالرمز بعد ~ عشان التطبيق المثبّت
       يمرره كما هو ونفصله هناك: idToken~nonce~accessToken.
       رمز الوصول احتياط: دخول Google فيه ما يحتاج nonce. */
    idToken = (idToken || "") + "~" + nonce + "~" + accessToken;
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
      : "ما ضبط تسجيل Google (" + ((err && err.code) || "unknown") + ")، جرّب مرة ثانية.";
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
