// قسم الشكاوى والمساعدة: رد تلقائي فوري من الأسئلة الشائعة بمطابقة كلمات
// (رد آلي بقواعد، مو ذكاء اصطناعي حي)، وزر يرسل الشكوى للأدمن عبر
// Firestore ويشوف الطالب رد الأدمن هنا بهوية جهازه المجهولة.
(function () {
  "use strict";

  // كلمات مفتاحية لكل سؤال شائع (بنفس ترتيب الأسئلة في الصفحة)
  var FAQ_KEYS = [
    ["ملخص", "ملخصات", "مادة", "مواد", "ملف", "ملفات", "كتاب", "دروس مطلوبة", "وين القى", "وين ألقى"],
    ["امتحان", "امتحاني", "حافلة", "حافلات", "باص", "جدول", "وقت", "متى"],
    ["تقييم", "نجوم", "تصويت", "قيّم", "قيم"],
    ["اضيف", "أضيف", "اضافة ملف", "إضافة ملف", "ارفع", "أرفع", "تسليم", "موافقة"],
    ["معدل", "حاسبة", "تراكمي", "فصلي", "درجاتي", "ساعات"],
    ["قروب", "قروبات", "واتساب", "قناة", "انضم"],
    ["رابط", "ما يشتغل", "ما يفتح", "خربان", "ناقص", "ناقصة", "خطأ", "غلط"],
    ["خصوصية", "تطلع", "يشوف", "خاصة", "سرية"]
  ];

  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/\s+/g, " ").trim();
  }

  function faqItems() {
    var items = [];
    document.querySelectorAll("#faq-list .faq-item").forEach(function (d) {
      var q = d.querySelector("summary"), a = d.querySelector("p");
      if (q && a) items.push({ q: q.textContent.trim(), a: a.textContent.trim() });
    });
    return items;
  }

  function autoReply(text) {
    var t = norm(text), best = -1, bestScore = 0;
    FAQ_KEYS.forEach(function (keys, i) {
      var score = 0;
      keys.forEach(function (k) { if (t.indexOf(norm(k)) !== -1) score += k.length; });
      if (score > bestScore) { bestScore = score; best = i; }
    });
    var items = faqItems();
    if (best >= 0 && items[best]) return items[best];
    return null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function fmtTime(ts) {
    try {
      var d = ts && ts.toDate ? ts.toDate() : null;
      if (!d) return "";
      return d.toLocaleString("ar-BH", { day: "numeric", month: "numeric", hour: "numeric", minute: "2-digit" });
    } catch (e) { return ""; }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var textEl = document.getElementById("complaint-text");
    var autoBtn = document.getElementById("complaint-auto");
    var adminBtn = document.getElementById("complaint-admin");
    var replyBox = document.getElementById("complaint-auto-reply");
    var msg = document.getElementById("complaint-msg");
    var mineBox = document.getElementById("complaints-mine");
    if (!textEl || !autoBtn || !adminBtn) return;

    function showAuto(htmlText, isAnswer) {
      replyBox.hidden = false;
      replyBox.innerHTML = "";
      replyBox.appendChild(el("b", null, isAnswer ? "🤖 الرد التلقائي: " : "🤖 "));
      replyBox.appendChild(document.createTextNode(htmlText));
    }

    autoBtn.addEventListener("click", function () {
      var text = textEl.value.trim();
      msg.textContent = "";
      if (!text) { msg.textContent = "اكتب شكواك أو سؤالك أول، بعدين اضغط الرد التلقائي."; textEl.focus(); return; }
      var hit = autoReply(text);
      if (hit) {
        showAuto(hit.a + " — وإذا ما حلّت مشكلتك، اضغط «أبي أدمن يرد عليّ مو AI» وبيرد عليك الأدمن بنفسه.", true);
      } else {
        showAuto("ما لقيت جواب جاهز لسؤالك في الأسئلة الشائعة. اضغط «أبي أدمن يرد عليّ مو AI» وبيشوف شكواك الأدمن ويرد عليك هنا.", false);
      }
    });

    adminBtn.addEventListener("click", function () {
      var text = textEl.value.trim();
      if (!text) { msg.textContent = "اكتب شكواك أول، بعدين أرسلها للأدمن."; textEl.focus(); return; }
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured() || !ThanawiDB.createComplaint) {
        msg.textContent = "إرسال الشكاوى للأدمن يحتاج قاعدة البيانات، وهي مو مربوطة الحين.";
        return;
      }
      adminBtn.disabled = true;
      msg.textContent = "جارٍ إرسال شكواك للأدمن…";
      ThanawiDB.createComplaint(text).then(function () {
        msg.textContent = "وصلت شكواك للأدمن ✅ بيرد عليك هنا في «شكاواي وردود الأدمن» تحت.";
        textEl.value = "";
        replyBox.hidden = true;
      }).catch(function () {
        msg.textContent = "ما وصلت الشكوى — جرّب مرة ثانية بعد شوي.";
      }).then(function () { adminBtn.disabled = false; });
    });

    function renderMine(list) {
      mineBox.innerHTML = "";
      if (!list.length) {
        mineBox.appendChild(el("p", "complaints-empty",
          "ما عندك شكاوى مرسلة للحين. إذا أرسلت شكوى للأدمن بتطلع هنا مع رده."));
        return;
      }
      list.forEach(function (c) {
        var card = el("div", "complaint-card");
        var head = el("div", "complaint-head");
        head.appendChild(el("span", "complaint-status complaint-status-" + (c.status || "pending"),
          c.status === "answered" ? "رد الأدمن ✅" : c.status === "closed" ? "مغلقة 🔒" : "بانتظار رد الأدمن ⏳"));
        var when = fmtTime(c.createdAt);
        if (when) head.appendChild(el("span", "complaint-when", when));
        card.appendChild(head);
        card.appendChild(el("p", "complaint-text", c.message || ""));
        if (c.adminReply) {
          var r = el("div", "complaint-admin-reply");
          r.appendChild(el("b", null, "🙋 رد الأدمن: "));
          r.appendChild(document.createTextNode(c.adminReply));
          card.appendChild(r);
        }
        mineBox.appendChild(card);
      });
    }

    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured() && ThanawiDB.subscribeMyComplaints) {
      ThanawiDB.subscribeMyComplaints(renderMine, function () {
        mineBox.innerHTML = "";
        mineBox.appendChild(el("p", "complaints-empty", "ما قدرنا نجلب شكاواك الحين — حدّث الصفحة بعد شوي."));
      });
    }
  });
})();
