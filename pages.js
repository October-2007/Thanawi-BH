/* تبويبات الموقع في قائمة جانبية + زر دعم عائم (2026-12-29).
   المحتوى مقسّم: اختيار تبويب يعرض أقسامه بس ويخفي الباقي،
   في نفس الصفحة دون صفحات منفصلة. وضع المشرف يعرض الكل. */
(function () {
  "use strict";
  var V = "1799373600";
  var isHome = document.body.classList.contains("home");
  var here = /gpa\.html/.test(location.pathname) ? "gpa"
    : /complaints\.html/.test(location.pathname) ? "complaints" : "home";
  var home = isHome ? "" : "index.html";
  /* اختبار سريع للكل (2026-12-31): Sayed طلب إضافة التعديلات كاملة في الأساسي. */
  var isTrial = true;

  /* أيقونات مرسومة نظيفة (SVG) بطابع الموقع — بلا إيموجي */
  function ico(paths) {
    return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" " +
      "stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + paths + "</svg>";
  }
  var ICONS = {
    home: ico("<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M9.5 21v-6h5v6\"/>"),
    subjects: ico("<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z\"/><path d=\"M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5\"/>"),
    exams: ico("<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4a3 3 0 0 1 6 0\"/><path d=\"M9 11h6M9 15h4\"/>"),
    vote: ico("<path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z\"/>"),
    golden: ico("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>"),
    gpa: ico("<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\"/><path d=\"M8.5 6.5h7\"/><path d=\"M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01\"/>"),
    complaints: ico("<path d=\"M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z\"/>"),
    groups: ico("<path d=\"M3 11v3l4 .5V10.5z\"/><path d=\"M7 10.5 20 5v13l-13-3.5\"/><path d=\"M7 14.5V19a2 2 0 0 0 4 0v-3.2\"/>"),
    /* اختبار سريع: ورقة اختبار بعلامة صح وبرق السرعة */
    tech: ico("<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M9 3.5h6\"/><path d=\"m9 10 1.6 1.6L14 8.2\"/><path d=\"M12.8 12.5 10.6 17h2.4l-1.2 4 4-5.2h-2.5l1.1-3.3z\"/>"),
    /* سهم رجوع: في العربي الرجوع لليمين */
    back: ico("<path d=\"M4 12h15\"/><path d=\"m13.5 5.5 6.5 6.5-6.5 6.5\"/>"),
    moon: ico("<path d=\"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z\"/>"),
    globe: ico("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>"),
    settings: ico("<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" d=\"M9.81 4.62 L10.61 2.10 L13.39 2.10 L14.19 4.62 L15.67 5.23 L18.02 4.01 L19.99 5.98 L18.77 8.33 L19.38 9.81 L21.90 10.61 L21.90 13.39 L19.38 14.19 L18.77 15.67 L19.99 18.02 L18.02 19.99 L15.67 18.77 L14.19 19.38 L13.39 21.90 L10.61 21.90 L9.81 19.38 L8.33 18.77 L5.98 19.99 L4.01 18.02 L5.23 15.67 L4.62 14.19 L2.10 13.39 L2.10 10.61 L4.62 9.81 L5.23 8.33 L4.01 5.98 L5.98 4.01 L8.33 5.23 Z M8.8 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0\"/>")
  };
  var TABS = [
    { id: "home", icon: ICONS.home, label: "الرئيسية", href: isHome ? "#top" : "index.html" },
    { id: "subjects", icon: ICONS.subjects, label: "المواد", href: home + "#subjects" },
    { id: "exams", icon: ICONS.exams, label: "الامتحانات القادمة", href: home + "#exams" },
    { id: "vote", icon: ICONS.vote, label: "تقييم امتحانات اليوم", href: home + "#vote", vote: true },
    { id: "golden", icon: ICONS.golden, label: "الساعة الذهبية", href: home + "#golden" },
    { id: "gpa", icon: ICONS.gpa, label: "حاسبة المعدل", href: "gpa.html" },
    { id: "complaints", icon: ICONS.complaints, label: "الشكاوى والمساعدة", href: "complaints.html" },
    { id: "groups", icon: ICONS.groups, label: "القناة والقروبات", href: home + "#links" }
  ];
  if (isTrial) {
    TABS.push({ id: "tech-practice", icon: ICONS.tech,
      label: "اختبار سريع", href: "tech-practice.html" });
  }

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "side-menu-btn";
  btn.setAttribute("aria-label", "افتح قائمة تبويبات الموقع");
  btn.setAttribute("aria-expanded", "false");
  btn.title = "القائمة";
  btn.innerHTML = ico("<path d=\"M15 5 8 12l7 7\"/>");

  var overlay = document.createElement("div");
  overlay.className = "side-menu-overlay";
  overlay.hidden = true;

  var drawer = document.createElement("aside");
  drawer.className = "side-menu";
  drawer.setAttribute("aria-label", "تبويبات الموقع");
  drawer.setAttribute("aria-hidden", "true");
  var links = TABS.map(function (t) {
    var extra = t.vote && isHome
      ? " id=\"side-nav-vote-shortcut\" class=\"side-menu-link nav-vote-shortcut\" hidden"
      : " class=\"side-menu-link\"";
    var badge = t.vote && isHome
      ? "<span id=\"side-nav-vote-badge\" class=\"nav-vote-badge\" hidden></span>" : "";
    return "<a" + extra + " data-tab-link=\"" + t.id + "\" href=\"" + t.href + "\">" +
      "<span class=\"side-menu-icon\" aria-hidden=\"true\">" + t.icon + "</span>" +
      "<span class=\"side-menu-label\">" + t.label + "</span>" + badge + "</a>";
  }).join("");
  drawer.innerHTML =
    "<div class=\"side-menu-head\">" +
    "<img class=\"side-menu-logo\" src=\"logo-transparent.svg?v=1799845200\" alt=\"\" width=\"1151\" height=\"509\">" +
    "<span class=\"side-menu-name\" dir=\"ltr\">Thanawi BH</span>" +
    "<button type=\"button\" class=\"side-menu-close\" aria-label=\"سكّر القائمة\">" +
    ico("<path d=\"M6 6l12 12M18 6L6 18\"/>") + "</button></div>" +
    "<nav class=\"side-menu-nav\">" + links + "</nav>" +
    "<div class=\"side-menu-settings\">" +
    "<button type=\"button\" class=\"side-menu-setting\" id=\"settings-open\">" +
    "<span class=\"side-menu-icon\" aria-hidden=\"true\">" + ICONS.settings + "</span>" +
    "<span class=\"side-menu-label\">الإعدادات</span></button></div>";

  /* زر الدعم الدائري العائم أسفل الشاشة — يفتح المساعدة */
  var support = document.createElement("a");
  support.className = "support-fab";
  support.href = here === "complaints" ? "#complaints" : "complaints.html";
  support.setAttribute("aria-label", "المساعدة والدعم");
  support.title = "المساعدة والدعم";
  support.innerHTML =
    "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" " +
    "stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" +
    "<path d=\"M4 13a8 8 0 0 1 16 0\"/>" +
    "<rect x=\"2.6\" y=\"13\" width=\"4.4\" height=\"6.4\" rx=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>" +
    "<rect x=\"17\" y=\"13\" width=\"4.4\" height=\"6.4\" rx=\"2.2\" fill=\"currentColor\" stroke=\"none\"/>" +
    "<path d=\"M19.4 19.4v.6a2.6 2.6 0 0 1-2.6 2.6h-2.2\"/></svg>";

  /* شريط التبويبات الثابت تحت الشاشة في كل الصفحات (2026-12-30):
     تبويبات الرئيسية نفسها تنتقل من الصفحة للشريط،
     والحاسبة والمساعدة ياخذان نفس الشريط. */
  /* ترتيب الشريط: المواد، الامتحانات، اختبار سريع، الرئيسية، التقييم، الحاسبة.
     تبويب الامتحانات رجع بطلب Sayed (2026-12-30) وينشال من التلفون بس
     بقاعدة CSS، فيبقى في الآيباد والكمبيوتر وترتيب التلفون ما يتغير.
     اختبار سريع في الشريط. */
  var BOTTOM_TABS = [
    { id: "subjects", icon: ICONS.subjects, label: "المواد", href: home + "#subjects" },
    { id: "exams", icon: ICONS.exams, label: "الامتحانات", href: home + "#exams" }
  ];
  if (isTrial) BOTTOM_TABS.push(
    { id: "tech-practice", icon: ICONS.tech, label: "اختبار سريع", href: "tech-practice.html" });
  BOTTOM_TABS.push(
    { id: "home", icon: ICONS.home, label: "الرئيسية", href: isHome ? "#top" : "index.html" },
    { id: "vote", icon: ICONS.vote, label: "التقييم", href: home + "#vote" },
    { id: "gpa", icon: ICONS.gpa, label: "الحاسبة", href: "gpa.html" }
  );
  var bottomTabs = document.querySelector(".main-nav");
  if (bottomTabs) {
    bottomTabs.classList.add("bottom-tabs");
    var homeBottomTab = BOTTOM_TABS.filter(function (x) { return x.id === "home"; })[0];
    var homeTab = document.createElement("a");
    homeTab.href = homeBottomTab.href;
    homeTab.setAttribute("data-tab-link", "home");
    homeTab.innerHTML = "<span class=\"bottom-tab-icon\" aria-hidden=\"true\">" +
      homeBottomTab.icon + "</span><span class=\"bottom-tab-label\">" +
      homeBottomTab.label + "</span>";
    bottomTabs.insertBefore(homeTab, bottomTabs.firstChild);
    bottomTabs.querySelectorAll("a").forEach(function (a) {
      var key = a.getAttribute("data-edit") || "";
      var id = key === "nav-subjects" ? "subjects"
        : key === "nav-exams" ? "exams"
        : key === "nav-gpa" ? "gpa"
        : a.id === "nav-vote-shortcut" ? "vote" : "";
      if (!id) return;
      a.hidden = false;
      a.removeAttribute("hidden");
      a.setAttribute("data-tab-link", id);
      var tab = BOTTOM_TABS.filter(function (x) { return x.id === id; })[0];
      if (tab) a.setAttribute("aria-label", tab.label);
      if (tab && !a.querySelector(".bottom-tab-icon")) {
        var icon = document.createElement("span");
        icon.className = "bottom-tab-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = tab.icon;
        a.insertBefore(icon, a.firstChild);
      }
    });
  } else {
    bottomTabs = document.createElement("nav");
    bottomTabs.className = "main-nav bottom-tabs";
    bottomTabs.setAttribute("aria-label", "أقسام الموقع");
    bottomTabs.innerHTML = BOTTOM_TABS.map(function (t) {
      return "<a data-tab-link=\"" + t.id + "\" href=\"" + t.href + "\">" +
        "<span class=\"bottom-tab-icon\" aria-hidden=\"true\">" + t.icon + "</span>" +
        "<span class=\"bottom-tab-label\">" + t.label + "</span></a>";
    }).join("");
  }

  /* الشريط خارج main حتى لا يخفيه تقسيم العروض أو وضع المشرف،
     ويبقى ثابتًا نهاية الشاشة في كل صفحة. */
  bottomTabs.removeAttribute("data-section");
  if (isTrial) bottomTabs.classList.add("has-tech");
  bottomTabs.setAttribute("aria-label", "أقسام الموقع");
  bottomTabs.querySelectorAll("a").forEach(function (a) {
    var tab = BOTTOM_TABS.filter(function (x) {
      return x.id === a.getAttribute("data-tab-link");
    })[0];
    var label = a.querySelector(".bottom-tab-label, .nav-vote-label");
    if (!label) {
      label = document.createElement("span");
      Array.prototype.slice.call(a.childNodes).forEach(function (node) {
        if (node.nodeType === 3 && node.textContent.trim()) label.appendChild(node);
      });
      a.appendChild(label);
    }
    label.className = "bottom-tab-label";
    if (tab) label.textContent = tab.label;
  });
  /* أي تبويب مو في ترتيب الشريط (مثل الامتحانات) ينحذف من الشريط نفسه. */
  bottomTabs.querySelectorAll("a").forEach(function (a) {
    var keep = BOTTOM_TABS.some(function (x) {
      return x.id === a.getAttribute("data-tab-link");
    });
    if (!keep) a.remove();
  });
  /* ترتيب ثابت مهما كان مصدر التبويبات، وإنشاء أي تبويب ناقص (اختبار سريع). */
  BOTTOM_TABS.forEach(function (tab) {
    var a = bottomTabs.querySelector("[data-tab-link=\"" + tab.id + "\"]");
    if (!a) {
      a = document.createElement("a");
      a.href = tab.href;
      a.setAttribute("data-tab-link", tab.id);
      a.innerHTML = "<span class=\"bottom-tab-icon\" aria-hidden=\"true\">" + tab.icon +
        "</span><span class=\"bottom-tab-label\">" + tab.label + "</span>";
    }
    bottomTabs.appendChild(a);
  });
  /* الشريط العلوي (2026-12-30): زر القائمة والبحث في صف واحد منفصلين،
     البحث طويل نحيف فوق اللوقو ولا يغطيه زر القائمة. */
  var topBar = document.createElement("div");
  topBar.className = "top-bar";
  var topSearch = document.querySelector("body > .ai-search");
  topBar.appendChild(btn);
  if (topSearch) {
    topBar.classList.add("has-search");
    topBar.appendChild(topSearch);
  }
  document.body.insertBefore(topBar, document.body.firstChild);
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
  document.body.appendChild(support);
  document.body.appendChild(bottomTabs);

  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    overlay.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("side-menu-open", open);
  }
  btn.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
  overlay.addEventListener("click", function () { setDrawer(false); });
  drawer.querySelector(".side-menu-close").addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") setDrawer(false);
  });
  /* ===== تقسيم المحتوى: كل تبويب يعرض أقسامه بس ===== */
  var VIEWS = {
    /* الرئيسية: البحث، القناة، القروبات، البث الجاي، الجدول الجاي، المواد */
    home: ["aisearch", "tabs", "channel", "levels", "banner", "buses"],
    subjects: ["aisearch", "tabs", "levels", "subjects", "lessons", "submit"],
    exams: ["tabs", "buses", "exams"],
    golden: ["tabs", "banner", "golden"],
    vote: ["tabs", "vote"],
    groups: ["tabs", "channel", "levels", "links"]
  };
  var HASH_VIEW = { "": "home", top: "home", subjects: "subjects", lessons: "subjects",
    "submit-file": "subjects", exams: "exams", buses: "exams", golden: "golden",
    vote: "vote", groups: "groups", links: "groups" };
  var VIEW_HASH = { home: "#top", subjects: "#subjects", exams: "#exams",
    golden: "#golden", vote: "#vote", groups: "#links" };
  var currentView = "home";
  var viewHead = null, viewTitle = null;
  if (isHome) {
    viewHead = document.createElement("div");
    viewHead.className = "view-head";
    viewHead.hidden = true;
    viewHead.innerHTML = "<h2 class=\"view-title\"></h2>" +
      "<a class=\"view-home-link\" href=\"#top\" aria-label=\"عودة للصفحة الرئيسية\">" + ICONS.back + "<span>عودة للرئيسية</span></a>";
    viewTitle = viewHead.querySelector(".view-title");
    var mainEl = document.querySelector("main");
    if (mainEl) mainEl.insertBefore(viewHead, mainEl.firstChild);
  }
  function tabLabel(id) {
    var t = TABS.filter(function (x) { return x.id === id; })[0];
    return t ? t.label : "";
  }
  function applyView(tab, scroll) {
    if (!isHome || !VIEWS[tab]) return;
    if (tab === "vote") {
      var vs = document.getElementById("vote");
      if (vs && vs.hidden && !document.body.classList.contains("admin-editing")) tab = "home";
    }
    currentView = tab;
    var show = VIEWS[tab];
    document.querySelectorAll("main > [data-section]").forEach(function (sec) {
      sec.classList.toggle("view-hidden", show.indexOf(sec.getAttribute("data-section")) === -1);
    });
    /* الأقسام المطوية في العرض المختار تنفتح على طول */
    ["golden", "exams", "links"].forEach(function (id) {
      var d = document.getElementById(id);
      if (d && show.indexOf(id) !== -1) d.open = true;
    });
    if (viewHead) {
      viewHead.hidden = tab === "home";
      if (viewTitle) viewTitle.textContent = tabLabel(tab);
    }
    document.body.setAttribute("data-view", tab);
    markActive();
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function goView(tab) {
    if (!isHome || !VIEWS[tab]) return;
    try { history.pushState(null, "", VIEW_HASH[tab]); } catch (e) {}
    applyView(tab, true);
  }

  drawer.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a");
    if (!a) return;
    setDrawer(false);
    var tab = a.getAttribute("data-tab-link");
    if (isHome && VIEWS[tab]) {
      ev.preventDefault();
      goView(tab);
    }
  });
  /* أي رابط داخلي لقسم (اللوقو، أزرار سريعة، نتائج البحث) يبدّل العرض */
  if (isHome) {
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!a || drawer.contains(a)) return;
      var h = (a.getAttribute("href") || "").slice(1);
      if (!(h in HASH_VIEW)) return;
      ev.preventDefault();
      goView(HASH_VIEW[h]);
    });
  }

  function markActive() {
    var active = isHome ? currentView : here;
    document.querySelectorAll(".side-menu [data-tab-link], .bottom-tabs [data-tab-link]").forEach(function (a) {
      var on = a.getAttribute("data-tab-link") === active;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  if (isHome) applyView(HASH_VIEW[location.hash.replace("#", "")] || "home", false);
  else markActive();
  window.addEventListener("hashchange", function () {
    if (isHome) applyView(HASH_VIEW[location.hash.replace("#", "")] || "home", true);
    else markActive();
  });
  window.addEventListener("popstate", function () {
    if (isHome) applyView(HASH_VIEW[location.hash.replace("#", "")] || "home", false);
  });

  /* تبويب التقييم يظهر بس لما قسم التقييم ظاهر (امتحانات اليوم أو المشرف) */
  if (isHome) {
    var voteLink = drawer.querySelector("[data-tab-link=\"vote\"]");
    var voteSection = document.getElementById("vote");
    function syncVote() {
      if (voteLink && voteSection) voteLink.hidden = voteSection.hidden;
    }
    syncVote();
    if (voteSection) {
      new MutationObserver(syncVote).observe(voteSection, { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  /* ===== الوضع الليلي واللغة الإنجليزية (2026-12-30) ===== */
  var EN = {
    "القائمة":"Menu","الامتحانات":"Exams","التقييم":"Ratings","الحاسبة":"GPA","الرئيسية":"Home","المواد":"Subjects","الامتحانات القادمة":"Upcoming exams",
    "تقييم امتحانات اليوم":"Today's exam ratings","الساعة الذهبية":"Golden Hour","حاسبة المعدل":"GPA calculator",
    "الشكاوى والمساعدة":"Help & support","القناة والقروبات":"Channel & groups",
    "اختبار سريع":"Quick test","الوضع الليلي":"Dark mode",
    "الوضع النهاري":"Light mode","عودة للرئيسية":"Back to home","رجوع للرئيسية":"Back to home",
    "القناة على واتساب":"WhatsApp channel","اختر مستواك الدراسي":"Choose your level",
    "أول ثانوي":"Grade 10","ثاني ثانوي":"Grade 11","ثالث ثانوي":"Grade 12","قروب الواتساب":"WhatsApp group",
    "جدول الامتحانات":"Exam schedule","مواعيد بثوث الساعة الذهبية":"Golden Hour live sessions",
    "حصص مراجعة أونلاين عبر Microsoft Teams — الفصل الدراسي الأول 2026-2027":"Online revision sessions on Microsoft Teams — Semester 1, 2026–2027",
    "ابحث برقم المادة أو صفِّ حسب السنة والفصل الدراسي. اضغط المادة لعرض موعد امتحانها وروابط الملخصات والامتحانات.":"Search by subject code or filter by grade and semester. Open a subject for its exam time, summaries and past exams.",
    "ابحث عن مادتك":"Find your subject","الكل":"All","كل الفصول":"All semesters","الفصل الأول":"Semester 1","الفصل الثاني":"Semester 2",
    "عرض كل المواد":"Show all subjects","الدروس المطلوبة":"Required lessons",
    "اضغط أي مادة في قسم المواد وتظهر لك دروسها المطلوبة من الخطة الدراسية الرسمية: الدرس وصفحاته وأسبوعه.":"Open any subject to see its required lessons from the official study plan: lesson, pages and week.",
    "الامتحانات الماضية":"Past exams","ماضية":"Past","أقرب امتحان":"Next exam","عودة الحافلات":"Buses return",
    "الفترة الأولى":"Period 1","الفترة الثانية":"Period 2","الفترة الثالثة":"Period 3",
    "البث الجاي":"Next live session","كل البثوث":"All live sessions","انضم للقاء":"Join session","يُبث الآن":"Live now",
    "البث القادم":"Upcoming live session","البثوث الماضية":"Past live sessions","لا توجد بثوث قادمة":"No upcoming live sessions",
    "ملخصات":"Summaries","امتحانات سابقة":"Past exams","تسجيلات الدروس":"Lesson recordings","الكتاب":"Textbook",
    "فتح":"Open","مشاركة":"Share","نسخ الرابط":"Copy link","مشاركة واتساب":"Share on WhatsApp","مشاركة أخرى":"More sharing options","تلقرام":"Telegram","إكس":"X","فيسبوك":"Facebook","البريد":"Email","رسالة نصية":"Text message",
    "إضافة ملف للمادة":"Add a file to this subject","سلّم ملفًا للمشرف":"Submit a file to the admin","سلّم الملف للمشرف":"Submit file to admin",
    "عنوان الملف":"File title","اسمك (اختياري)":"Your name (optional)","ملاحظة للمشرف (اختياري)":"Note for the admin (optional)",
    "الملف (PDF أو صورة)":"File (PDF or image)","أو رابط الملف":"Or file link","ضيف":"Add","زيدها":"Add it",
    "المصادر والروابط":"Sources & links","خطط الدروس على موقع المناهج البحريني":"Lesson plans on Bahrain's curriculum site",
    "خطط دروس المقررات":"Course lesson plans","خطط دروس المقررات (edunet)":"Course lesson plans (EduNet)",
    "الدروس المطلوبة من بوابة EduNet":"Required lessons from the EduNet portal","الخطط الدراسية في المناهج":"Study plans in the curriculum",
    "قوانين القروب":"Group rules","القروب للدراسة فقط.":"The group is for studying only.","الاحترام المتبادل.":"Mutual respect.",
    "عدم نشر الإشاعات.":"No rumours.","يُمنع مراسلة الأعضاء على الخاص.":"Do not message members privately.",
    "عدم التعدي على الملخصات المدفوعة.":"Do not infringe paid summaries.","عدم التسويق للقروبات بغير تصريح.":"No promoting groups without permission.",
    "انضم لقروب المستوى الأول":"Join the Grade 10 group","انضم لقروب المستوى الثاني":"Join the Grade 11 group","انضم لقروب المستوى الثالث":"Join the Grade 12 group",
    "قروب أول ثانوي":"Grade 10 group","قروب ثاني ثانوي":"Grade 11 group","قروب ثالث ثانوي":"Grade 12 group",
    "قناة Thanawi BH":"Thanawi BH channel","أدمن واتساب":"WhatsApp admin","تواصل مباشر عبر واتساب":"Contact directly on WhatsApp",
    "الأدمن بيضيف أرقام الواتساب هنا قريبًا.":"Admins will add WhatsApp numbers here soon.",
    "مرحبًا بكم في دعم Thanawi BH":"Welcome to Thanawi BH support","الأسئلة الشائعة (FAQ)":"Frequently asked questions (FAQ)",
    "هل عندك استفسار ثاني؟ اكتب سؤالك هنا":"Have another question? Write it here","اسأل":"Ask","اليوم":"Today",
    "رابط ملف ما يشتغل أو مادة ناقصة، شنو أسوي؟":"A file link is broken or a subject is missing — what do I do?",
    "وين ألقى ملخصات مادتي؟":"Where do I find my subject summaries?","متى امتحاني وشنو أوقات الحافلات؟":"When is my exam and what are the bus times?",
    "شلون أضيف ملف ملخص أو امتحان؟":"How do I add a summary or exam file?","ليش ما يطلع لي تقييم الامتحان؟":"Why can't I see the exam rating?",
    "شلون أحسب معدلي الفصلي والتراكمي؟":"How do I calculate my semester and cumulative GPA?",
    "وين قروبات الواتساب وقناة ملخصات الثانوي؟":"Where are the WhatsApp groups and channel?","شلون أتواصل مع الأدمن؟":"How do I contact an admin?",
    "اختر مستواك":"Choose your level","اختر فصلك وتخصصك":"Choose your semester and track","حط درجتك في كل مادة":"Enter your grade in each subject",
    "اختر مستواك وفصلك، وحط درجاتك.":"Choose your level and semester, then enter your grades.",
    "المادة اللي ما تاخذها خلّ درجتها فاضية.":"Leave the grade blank for subjects you do not take.",
    "درجاتك تنحفظ على جهازك بس.":"Your grades are stored only on your device.","المادة":"Subject","ساعات ذا الفصل":"This semester's credit hours",
    "مجموع ساعاتك":"Your total credit hours","معدلك الفصلي":"Your semester GPA","معدلك التراكمي":"Your cumulative GPA",
    "فصول سابقة":"Previous semesters","زيد فصل سابق":"Add a previous semester","امسح الكل":"Clear all",
    "شنو تقييمك للامتحان؟":"How was the exam?","الامتحان اللي خلّصته":"The exam you finished","اختر مادتك":"Choose your subject",
    "وش صار معاك؟ اختر وحدة بس":"How did it go? Choose one","تبي تقول شي زيادة؟ (اختياري)":"Anything else to say? (optional)",
    "أرسل تقييمي":"Send my rating","⭐ قيّم امتحانك":"⭐ Rate your exam","💬 تعليقات الطلاب":"💬 Student comments",
    "ايزييي 😎":"Easy 😎","يمشّي الحال 😅":"It was okay 😅","خلّصت قبل الوقت 🔥":"Finished early 🔥",
    "ابي الستر بس 🙏":"Just hoping to pass 🙏","متى الإعادة؟ 😭":"When is the retake? 😭",
    "ما فيه مواد في ذا التقسيم للحين.":"There are no subjects in this division yet.","مادة ناقصة؟ زيدها":"Missing a subject? Add it",
    "— وفقنا الله وإياكم":"— May God grant us all success","حاسبة المعدل | Thanawi BH":"GPA calculator | Thanawi BH",
    "الشكاوى والمساعدة | Thanawi BH":"Help & support | Thanawi BH",
    "ابحث عن مادة، امتحان، ملخص…":"Search for a subject, exam, summary…","ابحث… مثال: ريض364 أو انج":"Search… e.g. MATH364 or ENG",
    "بحث":"Search","أقسام الموقع":"Site sections","افتح قائمة تبويبات الموقع":"Open site menu","سكّر القائمة":"Close menu",
    "تبويبات الموقع":"Site tabs","المساعدة والدعم":"Help & support","عودة للصفحة الرئيسية":"Back to home page",
    "سكّر تفاصيل البث":"Close live session details","خيارات البثوث الجاية":"Upcoming live session options",
    "تفاصيل البث الجاي":"Next live session details","درجتك %":"Your grade %","ساعتين":"2 hours","ساعة":"1 hour",
    "المسار العلمي":"Science track","المسار الأدبي":"Arts track","المسار التجاري":"Commercial track","التخصص":"Track",
    "لا توجد امتحانات في هذه القائمة.":"There are no exams in this list.","لا توجد نتائج":"No results",
    "الإعدادات":"Settings","المظهر والتفضيلات":"Appearance & preferences","المظهر الحالي للموقع":"Current site appearance",
    "لغة الواجهة":"Interface language","العربية أو English":"Arabic or English","المساعدة والدعم":"Help & support",
    "الأسئلة الشائعة والمساعد وأرقام الأدمنز":"FAQ, assistant and admin numbers","قناة ملخصات الثانوي":"Thanawi summaries channel",
    "آخر التحديثات والبثوث على واتساب":"Latest updates and live sessions on WhatsApp",
    "حالة الخدمات والتخزين المحلي":"Service status & local storage","الموقع":"Website","مساعد الذكاء":"AI assistant",
    "التخزين على جهازك":"Storage on your device","التفضيلات ودرجات الحاسبة بس":"Preferences and GPA grades only",
    "الوضع الليلي واللغة ودرجات الحاسبة تنحفظ على جهازك بس، وما تنرسل لأحد.":"Dark mode, language and GPA grades are stored only on your device and are not sent to anyone.",
    "مسح تفضيلاتي المحلية":"Clear my local preferences","سكّر الإعدادات":"Close settings","جارٍ الفحص…":"Checking…",
    "تقييم الامتحان":"Exam rating","بدون تقييم":"No ratings yet","تعليق":"comment","تعليقات":"comments","صوت":"vote","أصوات":"votes"    ,"اسم المستخدم":"Username","الإشعارات":"Notifications","حسابك":"Your account","إنشاء حساب":"Create account",
    "إنشاء حساب / تسجيل الدخول":"Create account / Sign in","احفظ مستوياتك وتخصصاتك وتوصلك بس الإشعارات اللي تخصك":"Save your levels and tracks to get only the alerts that matter to you",
    "قناة الواتساب":"WhatsApp channel","اللافتة الإعلانية":"Announcement banner","روابط سريعة":"Quick links","إحصائيات الموقع":"Site statistics",
    "تصفية حسب السنة":"Filter by grade","تصفية حسب الفصل الدراسي":"Filter by semester",
    "لا توجد مواد مطابقة لبحثك. جرّب رقمًا آخر أو غيّر المستوى.":"No subjects match your search. Try another code or change the level.",
    "خلّصت امتحانك؟ شاركنا تقييمك واختر اللي يعبّر عنك 😄":"Finished your exam? Share your rating and pick what fits you 😄",
    "اختر الامتحان":"Choose the exam","🔒 التقييمات موقوفة الحين من الأدمن":"🔒 Ratings are paused by the admin",
    "5 نجوم":"5 stars","4 نجوم":"4 stars","3 نجوم":"3 stars","2 نجوم":"2 stars","1 نجوم":"1 star",
    "قول اللي في خاطرك…":"Say what is on your mind…","اختر إيموجي":"Pick an emoji","إيموجي":"Emoji",
    "🔒 سكّر التعليقات":"🔒 Close comments","🔒 وقّف التقييمات":"🔒 Pause ratings",
    "🚫 كلمات محظورة في التعليقات":"🚫 Blocked words in comments","اكتب كلمة":"Type a word","كلمة محظورة جديدة":"New blocked word",
    "🔒 التعليقات مسكّرة الحين من الأدمن":"🔒 Comments are closed by the admin",
    "جدول الامتحانات من اليوم فصاعدًا، مرتبًا بالأيام والفترات.":"The exam schedule from today onward, sorted by day and period.",
    "عندك ملخص أو امتحان أو ملف يفيد الطلاب؟ سلّمه هنا — يظهر في الموقع بعد مراجعة المشرف واعتماده.":"Have a summary, exam or file that helps students? Submit it here — it appears on the site after admin review and approval.",
    "اختر المادة":"Choose the subject","جداول الامتحانات والملخصات أول بأول على واتساب":"Exam schedules and summaries as they come, on WhatsApp",
    "في حال رصدكم لأحد الحالات تواصلوا مع Admin — مخالفتين = طرد.":"If you spot any of these, contact an Admin — two violations = removal.",
    "إغلاق":"Close","امتحانات اليوم المفتوح تقييمها":"Today's exams open for rating",
    "اختر فصلك الدراسي":"Choose your semester","اختر تخصصك":"Choose your track","اسم المادة / الرمز":"Subject name / code",
    "اسم المادة":"Subject name","ساعاتها":"Its credit hours","ساعات المادة":"Subject credit hours","ساعاتها؟":"Credit hours?",
    "حط معدل كل فصل سابق وساعاته عشان يطلع التراكمي.":"Enter each previous semester's GPA and hours to get your cumulative GPA.",
    "الفصل الثالث":"Semester 3","الفصل الرابع":"Semester 4","الفصل الخامس":"Semester 5","الفصل":"Semester",
    "يمكنكم التواصل معنا مباشرة عبر واتساب أو تصفّح الأسئلة الشائعة، أو اكتب سؤالك تحت واضغط «اسأل» وبيطلع لك الرد":"Contact us directly on WhatsApp, browse the FAQ, or write your question below and press Ask to get a reply.",
    "من قسم «المواد» في الرئيسية اختر مادتك، وبتطلع لك ملخصاتها قائمة وحدة داخل بطاقتها، مع امتحاناتها السابقة والدروس المطلوبة وكتابها.":"From the Subjects section on the home page, pick your subject to see its summaries in one list inside its card, with its past exams, required lessons and textbook.",
    "أقرب امتحان يطلع فوق في الرئيسية بفتراته الثلاث وأوقات عودة الحافلات، وجدول الامتحانات الكامل في قسم «الامتحانات القادمة».":"The next exam appears at the top of the home page with its three periods and bus return times; the full schedule is in Upcoming exams.",
    "التقييم يفتح في نص وقت الامتحان، ويختفي كاملًا إذا اليوم ما فيه امتحانات. وكل طالب يقيّم كل امتحان مرة وحدة بس.":"Rating opens halfway through the exam and is hidden when there are no exams today. Each student rates each exam once.",
    "افتح بطاقة المادة وانزل لقسم «إضافة ملف للمادة»، وحط اسم الملف واسم المعلم وارفع الملف من جهازك (حتى 5MB) أو حط رابطه، واختر نوعه. الملف ما يظهر للطلاب إلا بعد ما يوافق عليه الأدمن.":"Open the subject card, go to Add a file to this subject, enter the file title and teacher name, upload the file (up to 5MB) or paste its link, and choose its type. It appears to students only after admin approval.",
    "من «حاسبة المعدل»: اختر سنتك وفصلك وتخصصك وحط درجاتك، ويطلع معدلك الفصلي فورًا. التراكمي يطلع من الفصل الثاني بعد ما تزيد معدلاتك الفصلية القديمة.":"In the GPA calculator, pick your grade, semester and track and enter your grades to see your semester GPA instantly. The cumulative GPA appears once you add previous semesters.",
    "زر قناة الواتساب في لافتة الإعلانات فوق الرئيسية، وقروب مستواك يطلع في بطاقة كل مستوى وداخل بطاقة المادة بعد.":"The WhatsApp channel button is in the banner at the top of the home page; your level group is on each level card and inside the subject card.",
    "اكتب مشكلتك تحت واذكر اسم المادة والملف، وإذا الرد ما حلّها تواصل مع الأدمنز على واتساب فوق واذكر اسم المادة والملف عشان يصلحونه.":"Write your problem below with the subject and file name. If the reply does not fix it, contact the admins on WhatsApp above with the subject and file name.",
    "تواصل مع الأدمنز على واتساب من الأزرار فوق، واذكر مشكلتك واسم المادة إن وجدت.":"Contact the admins on WhatsApp using the buttons above, mentioning your problem and the subject if any.",
    "كتابة السؤال أو الاستفسار هنا… اذكر المادة إن وجدت":"Write your question here… mention the subject if any",
    "اكتب رسالتك هنا…":"Write your message here…","إرسال":"Send",
    "إذا ما انحلت مشكلتك، تواصل مع الأدمنز على واتساب من الأزرار فوق.":"If your problem is not solved, contact the admins on WhatsApp using the buttons above.",
    "تحميل التطبيق":"Download the app","شارة الدقائق المضافة":"Added-minutes badge","الفترة":"Period","عرض أقل":"Show less",
    "تم نسخ الرابط":"Link copied","المناهج":"Curriculum","أضافه المشرف":"Added by admin","صورة":"Image","فيديو":"Video",
    "عرض":"Presentation","جدول":"Table","مستند":"Document","ملف":"File","رابط":"Link",
    "كتاب المادة":"Subject textbook","كتاب التمارين":"Exercise book","كتاب النشاط":"Activity book",
    "ملخصات المادة":"Subject summaries","لا توجد ملخصات مسجلة لهذه المادة بعد.":"No summaries for this subject yet.",
    "إضافة ملف ملخص":"Add a summary file","امتحاناتها السابقة":"Its past exams",
    "لا توجد امتحانات سابقة مسجلة لهذه المادة بعد.":"No past exams for this subject yet.","إضافة ملف امتحان":"Add an exam file",
    "لا توجد تسجيلات دروس مسجلة لهذه المادة بعد.":"No lesson recordings for this subject yet.","مجلد المادة":"Subject folder",
    "ارفع ملف من جهازك (PDF أو صورة أو مستند، حتى 5MB)":"Upload a file from your device (PDF, image or document, up to 5MB)",
    "تم النسخ ✓":"Copied ✓","اكتب اسم الملف أولًا":"Enter the file title first",
    "ارفع ملف من جهازك أو حط رابطه اللي يبدأ بـ https://":"Upload a file or paste its https:// link",
    "نوع الملف غير مدعوم — ارفع PDF أو صورة أو مستند":"Unsupported file type — upload a PDF, image or document",
    "الملف أكبر من 5MB — ارفعه على Drive وحط رابطه هنا":"File is over 5MB — upload it to Drive and paste its link here",
    "التسليم غير متاح الحين — جرّب مرة ثانية بعد شوي":"Submission is unavailable right now — try again shortly",
    "وصل ملفك ✓ بيظهر في المادة بعد موافقة الأدمن.":"Your file arrived ✓ It will appear in the subject after admin approval.",
    "ما وصل التسليم الحين — جرّب مرة ثانية بعد شوي":"Submission did not go through — try again shortly",
    "جارٍ الآن":"Live now","انتهى الامتحان":"Exam ended","انتهى البث":"Broadcast ended","بقيّم":"Rate it","بعدين":"Later","لاحقًا":"Later",
    "اختار مادتك وخبرنا شصار وياك":"Pick your subject and tell us how it went","خبرنا شصار وياك":"Tell us how it went",
    "(معاينة)":"(Preview)","تقييمك":"Your rating",
    "التصويت والتعليقات مسكّرة، والتقييم والتعليقات محفوظة":"Voting and comments are closed; ratings and comments are saved",
    "التصويت مسكّر الحين، والتقييم محفوظ":"Voting is closed; ratings are saved",
    "التعليقات مسكّرة الحين، والتعليقات محفوظة":"Comments are closed; existing comments are saved",
    "كل التعليقات":"All comments","التعليقات":"Comments",
    "🔓 افتح التعليقات":"🔓 Open comments","🔓 افتح التقييمات":"🔓 Open ratings",
    "مسكّرة":"Closed","مفتوحة":"Open","موقوفة":"Paused","(معاينة محلية)":"(Local preview)","على الموقع كله":"Site-wide",
    "سجّل دخولك بحساب Google من لوحة المشرف عشان توقف التعليقات/التقييمات وتمحيها":"Sign in with the admin Google account from the admin panel to pause or delete comments/ratings",
    "الحين":"Now","طالب":"Student","تفاعل بإيموجي":"React with an emoji","عدد الأصوات":"Votes","المجموع":"Total",
    "ما فيه تعليقات للحين، كن أول واحد يعلّق 😄":"No comments yet — be the first to comment 😄",
    "ما فيه تقييمات للحين، كن أول واحد يقيّم 😄":"No ratings yet — be the first to rate 😄",
    "وجوه ومشاعر":"Faces & feelings","تفاعلات":"Reactions","دراسة وامتحانات":"Study & exams","أكل وطبيعة":"Food & nature","رياضة ولعب":"Sports & play",
    "اليوم ما فيه امتحانات":"No exams today","أقرب يوم امتحانات":"Next exam day",
    "ما فيه أيام امتحانات جاية في الجدول.":"No upcoming exam days in the schedule.",
    "اختر نجومك أولًا ⭐":"Pick your stars first ⭐","اختر وحدة من العبارات أولًا 😄":"Pick one of the phrases first 😄",
    "🚫 تعليقك فيه كلمة ما تنقبل هنا، عدّله وحاول مرة ثانية":"🚫 Your comment contains a word that is not allowed here — edit it and try again",
    "قيّمت ذا الامتحان من قبل، صوتك محسوب وما ينحسب مرة ثانية ✅":"You already rated this exam — your vote counts once ✅",
    "ما انحفظ تقييمك — تأكد من النت واضغط «أرسل تقييمي» مرة ثانية":"Your rating was not saved — check your connection and press Send my rating again",
    "اكتب عنوان الملف أولًا":"Enter the file title first","ارفع الملف أو ضع رابطه أولًا":"Upload the file or paste its link first",
    "رابط الملف لازم يبدأ بـ https://":"The file link must start with https://",
    "الملف كبير شوي — ارفعه على Drive وحط رابطه هنا عشان يوصل المشرف":"The file is a bit large — upload it to Drive and paste its link so it reaches the admin",
    "افتح محتوى المادة":"Open subject content","الدروس المطلوبة":"Required lessons","آخر تحديث":"Last updated",
    "اضغط الشريحة لتكبيرها":"Tap a slide to enlarge it","الجدول النصي للدروس":"Lessons table",
    "الدرس":"Lesson","الصفحات":"Pages","الأسبوع":"Week","نسخ الدروس":"Copy lessons","مصدر الخطة":"Plan source",
    "الدروس المطلوبة في الخطة الدراسية":"Required lessons in the study plan",
    "ابحث في ملفات المادة…":"Search this subject's files…","يفتح من بوابة edunet: اختر المرحلة الثانوية وصفك ومادتك":"Opens on the EduNet portal: choose secondary stage, your grade and subject",
    "عندك ملخص أو امتحان سابق لهذه المادة؟ ارفع الملف من جهازك أو حط رابطه، ويظهر للكل بعد موافقة الأدمن.":"Have a summary or past exam for this subject? Upload it or paste its link; it appears for everyone after admin approval.",
    "اسم المعلم":"Teacher name","راسل واتساب":"Message on WhatsApp","الأدبي":"Literary","التجاري":"Commercial",
    "فيز - ريض":"Phys-Math","كيم - حيا":"Chem-Bio","مستوياتك الدراسية (تقدر تختار أكثر من مستوى)":"Your levels (pick more than one)",
    "تخصصاتك (تقدر تختار أكثر من تخصص)":"Your tracks (pick more than one)",
    "إشعارات البثوث والامتحانات":"Broadcast & exam notifications","مفعّلة على ذا الجهاز":"On for this device",
    "طافية — اضغط للتفعيل":"Off — tap to enable","جارٍ التفعيل…":"Enabling…","ما ضبط التفعيل، جرّب مرة ثانية.":"Enabling failed, please try again.",
    "انحفظ اختيارك، والإشعارات الجاية على مستوياتك وتخصصاتك بس.":"Saved — upcoming alerts will match your levels and tracks only.",
    "ما لقيت نتيجة أكيدة، جرّب رمز المادة مثل انج101، أو اكتب مشكلتك في الشكاوى والمساعدة.":"No exact result — try a subject code like انج101, or write your problem in Help & support.",
    "رد فوري وأرقام الأدمنز على واتساب":"Instant reply and admin numbers on WhatsApp"
  };
  /* عبارات واجهة بس: أيام وشهور وأوقات وعدّ تنازلي ومستويات وفصول.
     أسماء المواد والملفات والمحتوى ما تترجم أبدًا (طلب Sayed 2027-01-01). */
  var EN_PHRASES = [
    ["الأحد","Sunday"],["الاثنين","Monday"],["الثلاثاء","Tuesday"],["الأربعاء","Wednesday"],["الخميس","Thursday"],["الجمعة","Friday"],["السبت","Saturday"],
    ["يناير","January"],["فبراير","February"],["مارس","March"],["أبريل","April"],["مايو","May"],["يونيو","June"],["يوليو","July"],["أغسطس","August"],["سبتمبر","September"],["أكتوبر","October"],["نوفمبر","November"],["ديسمبر","December"],
    ["جارٍ الآن · ينتهي بعد","Live now · ends in"],["صباحًا","AM"],["مساءً","PM"],["ظهرًا","PM"],["عصرًا","PM"],["ليلًا","PM"],
    ["يومين","2 days"],["أيام","days"],["دقيقتين","2 minutes"],["دقائق","minutes"],["دقيقة","minute"],
    ["ساعتين","2 hours"],["ساعات","hours"],["ساعة","hour"],["ثوانٍ","seconds"],["ثانية","second"],["يوم","day"],
    ["من 5","out of 5"]
  ];
  var originalText = new WeakMap(), originalAttrs = new WeakMap(), trackedText = [], trackedAttrs = [];
  function translateString(value) {
    var trimmed = value.trim();
    if (EN[trimmed]) return value.replace(trimmed, EN[trimmed]);
    var out = value.replace(/ و(?=\d)/g, " and ");
    EN_PHRASES.slice().sort(function (a,b){return b[0].length-a[0].length;}).forEach(function (pair) {
      out = out.split(pair[0]).join(pair[1]);
    });
    return out;
  }
  function skipNode(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    /* أسماء المواد والملفات والدروس والمحتوى والتعليقات تضل كما هي */
    return !el || !!el.closest("script,style,.wa-bubble-text,.comment-text,.admin-panel,[data-no-translate]," +
      ".subject-chip,.exam-code,.golden-code,.next-chip-code,.vote-prompt-chip-code,.subject-rating-exam," +
      ".subject-file-title,.subject-file-meta,.golden-teacher,.lessons-table tbody,.ai-search-result," +
      ".vote-comment-name,#dialog-title,[data-open-subject]");
  }
  function translateRoot(root) {
    if (!root || skipNode(root)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [], node;
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(function (textNode) {
      if (skipNode(textNode) || !/[\u0600-\u06FF]/.test(textNode.nodeValue)) return;
      if (!originalText.has(textNode)) { originalText.set(textNode, textNode.nodeValue); trackedText.push(textNode); }
      var translated = translateString(originalText.get(textNode));
      if (textNode.nodeValue !== translated) textNode.nodeValue = translated;
    });
    var elements = root.nodeType === 1 ? [root].concat(Array.from(root.querySelectorAll("*"))) : [];
    elements.forEach(function (el) {
      if (skipNode(el)) return;
      ["placeholder","title","aria-label"].forEach(function (attr) {
        if (!el.hasAttribute(attr) || !/[\u0600-\u06FF]/.test(el.getAttribute(attr))) return;
        var saved = originalAttrs.get(el);
        if (!saved) { saved = {}; originalAttrs.set(el, saved); trackedAttrs.push(el); }
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
        var translated = translateString(saved[attr]);
        if (el.getAttribute(attr) !== translated) el.setAttribute(attr, translated);
      });
    });
  }
  function restoreArabic() {
    trackedText.forEach(function (node) { if (node.isConnected) node.nodeValue = originalText.get(node); });
    trackedAttrs.forEach(function (el) {
      var saved = originalAttrs.get(el) || {};
      Object.keys(saved).forEach(function (attr) { el.setAttribute(attr, saved[attr]); });
    });
  }
  var currentLang = "ar", langObserver = null;
  function applyLanguage(lang, save) {
    currentLang = lang === "en" ? "en" : "ar";
    document.documentElement.lang = currentLang;
    /* عنوان الصفحة يتبع لغة الواجهة */
    var TITLES = { "Thanawi BH | ملخصات وامتحانات": "Thanawi BH | Summaries & exams",
      "حاسبة المعدل | Thanawi BH": "GPA calculator | Thanawi BH",
      "الشكاوى والمساعدة | Thanawi BH": "Help & support | Thanawi BH" };
    if (!document.documentElement.dataset.arTitle) document.documentElement.dataset.arTitle = document.title;
    document.title = currentLang === "en"
      ? (TITLES[document.documentElement.dataset.arTitle] || document.documentElement.dataset.arTitle)
      : document.documentElement.dataset.arTitle;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
    document.body.classList.toggle("lang-en", currentLang === "en");
    if (save) { try { localStorage.setItem("thanawi-lang", currentLang); } catch (e) {} }
    var label = null;
    var button = null;
    if (currentLang === "en") {
      translateRoot(document.body);
      if (!langObserver) {
        langObserver = new MutationObserver(function (records) {
          if (document.body.classList.contains("admin-editing") || document.body.classList.contains("admin-panel-open")) {
            langObserver.disconnect(); restoreArabic();
            new MutationObserver(function (classRecords, obs) {
              if (!document.body.classList.contains("admin-editing") && !document.body.classList.contains("admin-panel-open")) {
                obs.disconnect(); if (currentLang === "en") applyLanguage("en", false);
              }
            }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
            return;
          }
          records.forEach(function (record) {
            record.addedNodes.forEach(function (added) {
              if (added.nodeType === 1) translateRoot(added);
              else if (added.nodeType === 3 && added.parentElement) translateRoot(added.parentElement);
            });
            if (record.type === "characterData" && record.target.parentElement) translateRoot(record.target.parentElement);
          });
        });
      }
      langObserver.disconnect();
      langObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
    } else {
      if (langObserver) langObserver.disconnect();
      restoreArabic();
    }
    if (label) label.textContent = currentLang === "en" ? "العربية" : "English";
    if (button) button.setAttribute("aria-pressed", currentLang === "en" ? "true" : "false");
    updateThemeLabel();
  }
  function updateThemeLabel() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var label = document.getElementById("theme-toggle-label");
    var button = document.getElementById("theme-toggle");
    if (label) label.textContent = currentLang === "en" ? (dark ? "Light mode" : "Dark mode") : (dark ? "الوضع النهاري" : "الوضع الليلي");
    if (button) button.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  function applyTheme(theme, save) {
    var dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.body.classList.toggle("dark-mode", dark);
    if (save) { try { localStorage.setItem("thanawi-theme", dark ? "dark" : "light"); } catch (e) {} }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0d1520" : "#c4c4c4");
    updateThemeLabel();
  }
  var savedTheme = null, savedLang = null;
  try { savedTheme = localStorage.getItem("thanawi-theme"); savedLang = localStorage.getItem("thanawi-lang"); } catch (e) {}
  /* الوضع النهاري هو أساس الموقع وافتراضي كل طالب جديد؛ الليلي اختياري من الإعدادات فقط، ولا يُفرض من وضع الجهاز. اختيار من بدّل بنفسه محفوظ في thanawi-theme. */
  applyTheme(savedTheme === "dark" ? "dark" : "light", false);
  applyLanguage(savedLang || "ar", false);

  /* ===== قسم الإعدادات (2026-12-30) ===== */
  var settingsBackdrop = document.createElement("div");
  settingsBackdrop.className = "settings-backdrop";
  settingsBackdrop.hidden = true;
  settingsBackdrop.innerHTML =
    '<section class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">' +
    '<div class="settings-head"><h2 id="settings-title"><span class="settings-title-icon" aria-hidden="true">' + ICONS.settings + '</span>الإعدادات</h2>' +
    '<button type="button" class="settings-close" aria-label="سكّر الإعدادات">' + ico("<path d=\"M6 6l12 12M18 6L6 18\"/>") + '</button></div>' +
    '<div class="settings-section"><h3>المظهر والتفضيلات</h3>' +
    '<button type="button" class="settings-row" id="theme-toggle" aria-pressed="false">' +
    '<span class="settings-row-icon" aria-hidden="true">' + ICONS.moon + '</span>' +
    '<span class="settings-row-text"><strong id="theme-toggle-label">الوضع الليلي</strong><small>المظهر الحالي للموقع</small></span>' +
    '<span class="settings-switch" aria-hidden="true"></span></button>' +
    '<div class="settings-row settings-lang-row"><span class="settings-row-icon" aria-hidden="true">' + ICONS.globe + '</span>' +
    '<span class="settings-row-text"><strong>لغة الواجهة</strong><small>العربية أو English</small></span>' +
    '<span class="settings-segmented" role="group" aria-label="لغة الواجهة">' +
    '<button type="button" id="lang-ar">العربية</button><button type="button" id="lang-en">English</button></span></div></div>' +
    '<div class="settings-section"><h3>المساعدة والدعم</h3>' +
    '<a class="settings-row" href="complaints.html"><span class="settings-row-icon" aria-hidden="true">' + ICONS.complaints + '</span>' +
    '<span class="settings-row-text"><strong>الشكاوى والمساعدة</strong><small>الأسئلة الشائعة والمساعد وأرقام الأدمنز</small></span></a>' +
    '<a class="settings-row" href="https://whatsapp.com/channel/0029VbDcZgk5q08ltaKJAf0Z" target="_blank" rel="noopener">' +
    '<span class="settings-row-icon" aria-hidden="true">' + ICONS.groups + '</span>' +
    '<span class="settings-row-text"><strong>قناة ملخصات الثانوي</strong><small>آخر التحديثات والبثوث على واتساب</small></span></a></div>' +
    '<div class="settings-section"><h3>حالة الخدمات والتخزين المحلي</h3>' +
    '<div class="settings-status"><span>الموقع</span><strong id="settings-site-status">جارٍ الفحص…</strong></div>' +
    '<div class="settings-status"><span>مساعد الذكاء</span><strong id="settings-ai-status">جارٍ الفحص…</strong></div>' +
    '<div class="settings-status"><span>التخزين على جهازك</span><strong id="settings-storage-status">التفضيلات ودرجات الحاسبة بس</strong></div>' +
    '<p class="settings-note">الوضع الليلي واللغة ودرجات الحاسبة تنحفظ على جهازك بس، وما تنرسل لأحد.</p>' +
    '<button type="button" class="settings-clear" id="settings-clear">مسح تفضيلاتي المحلية</button></div>' +
    '</section>';
  document.body.appendChild(settingsBackdrop);
  function settingsText(ar, en) { return currentLang === "en" ? en : ar; }
  function refreshSettings() { updateThemeLabel();
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.classList.toggle("is-on", dark);
    ["ar","en"].forEach(function (lang) {
      var b = document.getElementById("lang-" + lang);
      if (b) { b.classList.toggle("active", currentLang === lang); b.setAttribute("aria-pressed", currentLang === lang ? "true" : "false"); }
    });
    var site = document.getElementById("settings-site-status");
    if (site) site.textContent = navigator.onLine ? settingsText("متصل","Online") : settingsText("غير متصل","Offline");
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (est) {
        var el = document.getElementById("settings-storage-status");
        if (el && est && est.usage != null) {
          var kb = Math.max(1, Math.round(est.usage / 1024));
          el.textContent = settingsText("التفضيلات ودرجات الحاسبة بس · نحو " + kb + " KB",
            "Preferences and GPA grades only · about " + kb + " KB");
        }
      }).catch(function () {});
    }
  }
  function checkAiStatus() {
    var el = document.getElementById("settings-ai-status");
    if (!el) return;
    el.textContent = settingsText("جارٍ الفحص…","Checking…");
    var endpoint = /thanawi-bh\.web\.app$/.test(location.hostname)
      ? "https://thanawi-chat-ai-test.smurtadha2007sr.workers.dev"
      : "https://thanawi-chat-ai-prod.smurtadha2007sr.workers.dev";
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "health" }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        el.textContent = res.ok && res.j && res.j.ok
          ? settingsText("شغال","Working")
          : settingsText("غير متاح حاليًا، والمحلي يكمل","Unavailable now; local answers continue");
      })
      .catch(function () { el.textContent = settingsText("تعذّر الفحص، والمحلي يكمل","Could not check; local answers continue"); });
  }
  function setSettings(open) {
    settingsBackdrop.hidden = !open;
    document.body.classList.toggle("settings-open", open);
    if (open) { refreshSettings(); checkAiStatus(); }
  }
  document.getElementById("settings-open").addEventListener("click", function () {
    setDrawer(false); setSettings(true);
  });
  settingsBackdrop.querySelector(".settings-close").addEventListener("click", function () { setSettings(false); });
  settingsBackdrop.addEventListener("click", function (ev) { if (ev.target === settingsBackdrop) setSettings(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setSettings(false); });
  document.getElementById("theme-toggle").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    refreshSettings();
  });
  document.getElementById("lang-ar").addEventListener("click", function () { applyLanguage("ar", true); refreshSettings(); });
  document.getElementById("lang-en").addEventListener("click", function () { applyLanguage("en", true); refreshSettings(); });
  document.getElementById("settings-clear").addEventListener("click", function () {
    try { localStorage.removeItem("thanawi-theme"); localStorage.removeItem("thanawi-lang"); } catch (e) {}
    applyTheme("light", false); applyLanguage("ar", false); refreshSettings();
  });
  window.ThanawiSideMenu = { version: V, show: goView, view: function () { return currentView; } };
})();
