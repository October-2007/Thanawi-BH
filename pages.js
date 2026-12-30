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
    /* سهم رجوع: في العربي الرجوع لليمين */
    back: ico("<path d=\"M4 12h15\"/><path d=\"m13.5 5.5 6.5 6.5-6.5 6.5\"/>")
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

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "side-menu-btn";
  btn.setAttribute("aria-label", "افتح قائمة تبويبات الموقع");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = ico("<path d=\"M4 6h16M4 12h16M4 18h16\"/>") + "<span>القائمة</span>";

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
    "<nav class=\"side-menu-nav\">" + links + "</nav>";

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
  var BOTTOM_TABS = [
    { id: "subjects", icon: ICONS.subjects, label: "المواد", href: home + "#subjects" },
    { id: "exams", icon: ICONS.exams, label: "الامتحانات القادمة", href: home + "#exams" },
    { id: "vote", icon: ICONS.vote, label: "تقييم امتحانات اليوم", href: home + "#vote" },
    { id: "gpa", icon: ICONS.gpa, label: "حاسبة المعدل", href: "gpa.html" }
  ];
  var bottomTabs = document.querySelector(".main-nav");
  if (bottomTabs) {
    bottomTabs.classList.add("bottom-tabs");
    bottomTabs.querySelectorAll("a").forEach(function (a) {
      var key = a.getAttribute("data-edit") || "";
      var id = key === "nav-subjects" ? "subjects"
        : key === "nav-exams" ? "exams"
        : key === "nav-gpa" ? "gpa"
        : a.id === "nav-vote-shortcut" ? "vote" : "";
      if (!id) return;
      a.setAttribute("data-tab-link", id);
      var tab = BOTTOM_TABS.filter(function (x) { return x.id === id; })[0];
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

  document.body.appendChild(btn);
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
  document.body.appendChild(support);
  if (!bottomTabs.parentNode) document.body.appendChild(bottomTabs);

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
  window.ThanawiSideMenu = { version: V, show: goView, view: function () { return currentView; } };
})();
