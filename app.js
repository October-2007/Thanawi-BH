// منطق موقع Thanawi BH — يعمل بالكامل داخل المتصفح
(function () {
  "use strict";
  var LEVEL_NAMES = { 1: "أول ثانوي", 2: "ثاني ثانوي", 3: "ثالث ثانوي" };
  // نصوص وروابط قابلة للتعديل من وضع المشرف (admin.js)
  function L(key, fallback) {
    return (typeof SiteAdmin !== "undefined") ? SiteAdmin.label(key, fallback) : fallback;
  }
  function levelName(lv) { return L("level" + lv, LEVEL_NAMES[lv]); }
  function linkFor(key, fallback) {
    return (typeof SiteAdmin !== "undefined") ? SiteAdmin.link(key, fallback) : fallback;
  }
  // جدول الامتحانات بعد تعديلات المشرف المباشرة على الشاشة الرئيسية
  function examsDataRaw() {
    var edits = (typeof SiteAdmin !== "undefined" && SiteAdmin.examEdits) ? SiteAdmin.examEdits() : {};
    var deleted = (typeof SiteAdmin !== "undefined" && SiteAdmin.examDeleted) ? SiteAdmin.examDeleted() : [];
    var extra = (typeof SiteAdmin !== "undefined" && SiteAdmin.examExtra) ? SiteAdmin.examExtra() : [];
    var base = EXAMS.map(function (e, i) {
      var c = e.slice();
      c._idx = i;
      var ed = edits[i];
      if (ed) {
        if (ed.date) c[0] = ed.date;
        if (ed.day != null) c[1] = ed.day;
        if (ed.code != null) c[2] = ed.code;
        if (ed.start != null) c[3] = ed.start;
        if (ed.end != null) c[4] = ed.end;
        if (ed.ext != null) c[5] = ed.ext;
        if (ed.bus != null) c[6] = ed.bus;
        if (ed.color) c.color = ed.color;
      }
      return c;
    }).filter(function (c) { return deleted.indexOf(c._idx) === -1; });
    extra.forEach(function (g) {
      var c = [g.date, g.day, g.code, g.start, g.end, g.ext, g.bus];
      c._idx = "x:" + g.id;
      if (g.color) c.color = g.color;
      base.push(c);
    });
    var seenExam = {};
    base = base.filter(function (e) {
      var key = [e[0], e[2], e[3], e[4]].join("|");
      if (seenExam[key]) return false;
      seenExam[key] = true;
      return true;
    });
    return base.sort(function (x, y) {
      if (x[0] !== y[0]) return x[0] < y[0] ? -1 : 1;
      return x[3] < y[3] ? -1 : x[3] > y[3] ? 1 : String(x._idx) < String(y._idx) ? -1 : 1;
    });
  }
  // الحافلات واسم اليوم يخصان اليوم كله: أي تعديل على صف ينطبق على بقية يومه
  function examsData() {
    var list = examsDataRaw();
    var byDate = {};
    list.forEach(function (e) {
      var ed = (typeof SiteAdmin !== "undefined" && SiteAdmin.examEdits) ? SiteAdmin.examEdits()[e._idx] : null;
      if (ed && (ed.bus != null || ed.day != null)) {
        byDate[e[0]] = byDate[e[0]] || {};
        if (ed.bus != null) byDate[e[0]].bus = ed.bus;
        if (ed.day != null) byDate[e[0]].day = ed.day;
      }
    });
    list.forEach(function (e) {
      var o = byDate[e[0]];
      if (o) { if (o.bus != null) e[6] = o.bus; if (o.day != null) e[1] = o.day; }
    });
    return list;
  }
  function subjectDisplay(code) {
    return (typeof SiteAdmin !== "undefined" && SiteAdmin.subjectName && SiteAdmin.subjectName(code)) || code;
  }
  // نص عنوان قابل للتعديل بالضغط عليه في وضع المشرف
  function stripEmojiText(t) {
    return (typeof SiteIcons !== "undefined") ? SiteIcons.stripEmoji(t) : String(t || "");
  }
  function ico(name, cls) {
    return (typeof SiteIcons !== "undefined") ? SiteIcons.icon(name, cls) : "";
  }
  function EL(key, fallback, icon) {
    return (icon ? ico(icon, "ic-inline") : "") +
      '<span data-edit-label="' + key + '">' + L(key, fallback) + "</span>";
  }
  var state = { query: "", level: 0, sem: 0, expanded: false };
  var PER_LEVEL = 6; // مواد ظاهرة لكل مستوى في العرض المطوي

  function normalize(s) {
    return String(s || "")
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  // دالة بحث/تصفية نقية (قابلة للاختبار)
  // لكل مادة تصنيف واحد في SUBJECT_PLACEMENTS (data.js) من تقسيمة المرجع
  // ومجلدات الملفات وجدول امتحانات الفصل الأول، لا من أول رقم في الرمز:
  // اجا103 ثالث وادر111 ثاني وبدن201 أول. الظهور الاختياري الإضافي في
  // مسار آخر لا ينقل المادة لبطاقة مستوى ثانٍ ولا يكررها في الفلتر.
  function subjectPlacements(code) {
    return (typeof SUBJECT_PLACEMENTS !== "undefined" && SUBJECT_PLACEMENTS[code]) || [];
  }
  function primaryLevel(code) {
    var placements = subjectPlacements(code);
    return placements.length ? placements[0][0] : levelOf(code);
  }
  function filterSubjects(codes, query, level, sem) {
    var q = normalize(query);
    return codes.filter(function (code) {
      var placements = subjectPlacements(code);
      if ((level || sem) && !placements.some(function (p) {
        return (!level || p[0] === level) && (!sem || p[1] === sem);
      })) return false;
      if (q && normalize(code).indexOf(q) === -1) return false;
      return true;
    });
  }


  // رمز المادة بترتيبه الصحيح: الاسم ثم الرقم (انج102) دون انقلاب bidi
  function codeHTML(code) {
    var m = String(code).match(/^(\D+?)(\d+)$/);
    if (!m) return '<span class="code-text">' + code + "</span>";
    return '<span class="code-text"><span>' + m[1] + '</span><span class="code-num" dir="ltr">' + m[2] + "</span></span>";
  }
  function codeText(code) { return "\u2067" + code + "\u2069"; }

  // شارة الدقائق المضافة: ساعة خطية صغيرة نظيفة، والقوس الذهبي يرسم مقدار
  // التمديد (ربع ساعة للـ15 ونص ساعة للـ30). دون إيموجي.
  function extClockSVG(mins) {
    var cx = 12, cy = 12, r = 8.5;
    var ang = (-90 + mins * 6) * Math.PI / 180;
    var ex = (cx + r * Math.cos(ang)).toFixed(2), ey = (cy + r * Math.sin(ang)).toFixed(2);
    var hx = (cx + 4.8 * Math.cos(ang)).toFixed(2), hy = (cy + 4.8 * Math.sin(ang)).toFixed(2);
    var large = mins > 30 ? 1 : 0;
    return '<svg class="ext-clock" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round">' +
      '<circle cx="12" cy="12" r="8.5" stroke="#12263f" stroke-width="1.8"/>' +
      '<path d="M12 3.5 A8.5 8.5 0 ' + large + ' 1 ' + ex + ' ' + ey + '" stroke="#e39a1f" stroke-width="2.8"/>' +
      '<path d="M12 12V7.4M12 12L' + hx + ' ' + hy + '" stroke="#12263f" stroke-width="1.8"/></svg>';
  }
  function extensionBadge(e) {
    var attrs = ' data-exam-field="ext" data-exam-index="' + e._idx + '" title="شارة الدقائق المضافة"';
    if (!e[5]) return '<span class="badge badge-noext"' + attrs + ">" + L("noExtension", "بدون تمديد") + "</span>";
    var m = String(e[5]).match(/(\d+)\s*(.*)/);
    if (!m) return '<span class="badge badge-ext"' + attrs + ">+" + esc(e[5]) + "</span>";
    var mins = parseInt(m[1], 10), unit = (m[2] || "دقيقة").trim() || "دقيقة";
    return '<span class="badge badge-ext badge-ext-' + mins + '"' + attrs + '>' +
      '<span class="ext-emblem" aria-hidden="true">' + extClockSVG(mins) + '</span>' +
      '<span class="ext-num" dir="ltr">+' + mins + '</span> ' +
      '<span class="ext-unit">' + esc(unit) + '</span></span>';
  }

  // أدوات المشرف على كل امتحان (لون/حذف): مخفية عن الزوار، تظهر في وضع المشرف بس
  function examColorStyle(e) {
    return e.color ? ' style="color:' + e.color + ';border-color:' + e.color + '"' : "";
  }
  function examAdminTools(e) {
    var lvColors = { 1: "#e8761a", 2: "#0047ab", 3: "#00a651" };
    var current = e.color || lvColors[primaryLevel(e[2])] || "#c99700";
    return '<span class="exam-admin-tools">' +
      '<label class="exam-color-label" title="لون المادة">' + ico("palette") + '<input type="color" class="exam-color-input" data-exam-color="' + e._idx + '" value="' + current + '"></label>' +
      '<button type="button" class="exam-delete-btn" data-exam-delete="' + e._idx + '" data-code="' + escAttr(e[2]) + '" data-date="' + fmtDate(e[0]) + '" title="حذف الاختبار">' + ico("trash") + '</button></span>';
  }
  function examAddBtn(date, day, bus, start) {
    return '<button type="button" class="exam-admin-add" data-add-exam="1" data-date="' + escAttr(date || "") +
      '" data-day="' + escAttr(day || "") + '" data-bus="' + escAttr(bus || "") + '" data-start="' + escAttr(start || "") +
      '">' + ico("plus") + ' إضافة اختبار</button>';
  }

  // تقسيم امتحانات اليوم إلى الفترات الثلاث الثابتة
  var PERIODS = [
    { start: "7:30", key: "period1", fallback: "الفترة الأولى" },
    { start: "9:45", key: "period2", fallback: "الفترة الثانية" },
    { start: "12:00", key: "period3", fallback: "الفترة الثالثة" }
  ];
  function periodGroups(items) {
    var groups = PERIODS.map(function (p) {
      return { start: p.start, key: p.key, title: L(p.key, p.fallback),
        items: items.filter(function (e) { return e[3] === p.start; }) };
    });
    var known = PERIODS.map(function (p) { return p.start; });
    items.forEach(function (e) {
      if (known.indexOf(e[3]) === -1) {
        var g = groups.filter(function (x) { return x.start === e[3]; })[0];
        if (!g) { g = { start: e[3], key: "period", title: L("period", "الفترة"), items: [] }; groups.push(g); }
        g.items.push(e);
      }
    });
    return groups;
  }

  function examFor(code) {
    var list = examsData();
    for (var i = 0; i < list.length; i++) if (list[i][2] === code) return list[i];
    return null;
  }

  // تاريخ اليوم بتوقيت البحرين (UTC+3) مهما كانت منطقة جهاز الزائر
  function bahrainTodayISO(nowMs) {
    var d = new Date((nowMs == null ? Date.now() : nowMs) + 3 * 3600000);
    var m = String(d.getUTCMonth() + 1).padStart(2, "0");
    var day = String(d.getUTCDate()).padStart(2, "0");
    return d.getUTCFullYear() + "-" + m + "-" + day;
  }
  function todayISO() { return bahrainTodayISO(); }

  function fmtDate(iso) {
    var p = iso.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  function renderStats() {
    var upcoming = examsData().filter(function (e) { return e[0] >= todayISO(); }).length;
    document.getElementById("stats").innerHTML =
      '<div class="stat"><b>' + SUBJECT_CODES.length + '</b>' + EL("statSubjects", "مادة") + "</div>" +
      '<div class="stat"><b>' + upcoming + '</b>' + EL("statExams", "امتحان قادم") + "</div>" +
      '<div class="stat"><b>3</b>' + EL("statLevels", "مستويات دراسية") + "</div>";
  }

  // خطة عرض المواد: مطوية حسب المستوى افتراضيًا، وكاملة عند البحث/الفلتر/التوسيع
  function planSubjects(codes, query, level, expanded, sem) {
    var list = filterSubjects(codes, query, level, sem);
    var partial = !query && !level && !sem && !expanded;
    var groups = [1, 2, 3].map(function (lv) {
      var inLevel = list.filter(function (c) { return primaryLevel(c) === lv; });
      return { level: lv, total: inLevel.length, codes: partial ? inLevel.slice(0, PER_LEVEL) : inLevel };
    }).filter(function (g) { return g.codes.length > 0; });
    var shown = groups.reduce(function (n, g) { return n + g.codes.length; }, 0);
    return { groups: groups, shown: shown, total: list.length, partial: partial };
  }

  function subjectCardHTML(code, groupLevel) {
    var lv = groupLevel || primaryLevel(code);
    return '<button type="button" class="subject-card subject-chip level-' + lv + '" data-code="' + code +
      '" title="' + code + " — " + levelName(lv) + '">' +
      '<span class="code" data-subject-name="' + code + '" title="اسم المادة">' + codeHTML(subjectDisplay(code)) + '</span>' +
      '<span class="chip-arrow" aria-hidden="true">‹</span></button>';
  }


  function renderSubjects() {
    var plan = planSubjects(SUBJECT_CODES, state.query, state.level, state.expanded, state.sem);
    var grid = document.getElementById("subject-grid");
    document.getElementById("result-count").textContent =
      L("resultCount", "عرض {n} من {total} مادة")
        .replace("{n}", plan.shown).replace("{total}", SUBJECT_CODES.length);
    document.getElementById("no-results").hidden = plan.total > 0;
    grid.innerHTML = plan.groups.map(function (g) {
      return '<div class="level-shelf level-' + g.level + '">' +
        '<h3 class="level-head level-' + g.level + '"><span class="level-badge">' + g.level + '</span>' +
        '<span class="level-title" data-edit-label="level' + g.level + '">' + levelName(g.level) + '</span>' +
        ' <span class="count">' + g.total + " " + EL("statSubjects", "مادة") + "</span></h3>" +
        '<div class="subject-grid">' + g.codes.map(function (c) { return subjectCardHTML(c, g.level); }).join("") + "</div></div>";
    }).join("");
    Array.prototype.forEach.call(grid.querySelectorAll(".subject-card"), function (btn) {
      btn.addEventListener("click", function () { openSubject(btn.getAttribute("data-code")); });
    });
    var toggle = document.getElementById("toggle-subjects");
    var filtering = !!(state.query || state.level || state.sem);
    toggle.hidden = filtering || plan.total <= plan.shown && !state.expanded;
    toggle.textContent = state.expanded
      ? L("showFewerSubjects", "عرض أقل")
      : L("showAllSubjects", "عرض كل المواد") + " (" + SUBJECT_CODES.length + ")";
  }


  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function escAttr(s){return esc(s).replace(/"/g,"&quot;");}

  /* مشاركة برابط مباشر: المادة أو ملفها أو البث يفتح على طول عند الطالب */
  function deepLink(params, hash) {
    var base = location.origin + location.pathname;
    var q = Object.keys(params).filter(function(k){return params[k];})
      .map(function(k){return encodeURIComponent(k)+"="+encodeURIComponent(params[k]);}).join("&");
    return base + (q ? "?" + q : "") + (hash ? "#" + hash : "");
  }
  function shareBtnHTML(kind, title, url) {
    return '<button type="button" class="share-btn" data-share-kind="' + escAttr(kind) +
      '" data-share-title="' + escAttr(title) + '" data-share-url="' + escAttr(url) +
      '" aria-label="مشاركة ' + escAttr(title) + '" title="مشاركة">' + ico("share") + "</button>";
  }
  function subjectShareBtn(code) {
    return shareBtnHTML("subject", code, deepLink({subject: code}));
  }
  function fileShareBtn(code, f) {
    var key = f.fileId ? "id:" + f.fileId : (f.url || "");
    return shareBtnHTML("file", code + " — " + stripEmojiText(f.title),
      deepLink({subject: code, file: key}));
  }
  function broadcastKey(g) { return [g.date, g.code, goldenStartMinutes(g.time)].join("|"); }
  function broadcastShareBtn(g) {
    return shareBtnHTML("broadcast",
      "بث " + g.code + " — " + g.day + " " + fmtDate(g.date) + " " + goldenStartTimeEN(g.time),
      deepLink({broadcast: broadcastKey(g)}, "golden"));
  }
  function openShareSheet(title, url) {
    closeShareSheet();
    var text = title + "\n" + url;
    var sheet = document.createElement("div");
    sheet.id = "share-sheet"; sheet.className = "share-sheet-backdrop";
    sheet.innerHTML = '<div class="share-sheet" role="dialog" aria-modal="true" aria-label="مشاركة الرابط">' +
      '<button type="button" class="share-sheet-close" aria-label="إغلاق">' + ico("x", "ic-inline") + "</button>" +
      '<p class="share-sheet-title">' + ico("share", "ic-inline") + " " + esc(title) + "</p>" +
      '<p class="share-sheet-url" dir="ltr">' + esc(url) + "</p>" +
      '<div class="share-sheet-actions">' +
      '<button type="button" class="btn btn-blue share-copy">' + ico("copy", "ic-inline") + " نسخ الرابط</button>" +
      '<a class="btn share-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text=' +
        encodeURIComponent(text) + '">' + ico("chat", "ic-inline") + " مشاركة واتساب</a>" +
      '<button type="button" class="btn btn-outline share-native" aria-expanded="false">' + ico("share", "ic-inline") + " مشاركة أخرى</button>" +
      "</div>" +
      '<div class="share-more" hidden>' +
      '<a class="btn share-more-btn share-telegram" target="_blank" rel="noopener" href="https://t.me/share/url?url=' +
        encodeURIComponent(url) + "&text=" + encodeURIComponent(title) + '">تلقرام</a>' +
      '<a class="btn share-more-btn share-x" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' +
        encodeURIComponent(text) + '">إكس</a>' +
      '<a class="btn share-more-btn share-facebook" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' +
        encodeURIComponent(url) + '">فيسبوك</a>' +
      '<a class="btn share-more-btn share-email" href="mailto:?subject=' + encodeURIComponent(title) +
        "&body=" + encodeURIComponent(text) + '">البريد</a>' +
      '<a class="btn share-more-btn share-sms" href="sms:?&body=' + encodeURIComponent(text) + '">رسالة نصية</a>' +
      "</div>" +
      '<p class="share-sheet-msg" role="status"></p></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener("click", function(ev){
      if (ev.target === sheet || ev.target.closest(".share-sheet-close")) closeShareSheet();
    });
    sheet.querySelector(".share-copy").addEventListener("click", function(){
      var msg = sheet.querySelector(".share-sheet-msg");
      function done(){ msg.textContent = "تم نسخ الرابط"; }
      function fallback(){
        var ta=document.createElement("textarea"); ta.value=url; ta.style.position="fixed"; ta.style.opacity="0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch(e){ msg.textContent = url; }
        ta.remove();
      }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(url).then(done).catch(fallback);
      else fallback();
    });
    var nativeBtn = sheet.querySelector(".share-native");
    var moreBox = sheet.querySelector(".share-more");
    function toggleMore(){
      var open = moreBox.hidden;
      moreBox.hidden = !open;
      nativeBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    nativeBtn.addEventListener("click", function(){
      if (navigator.share) {
        navigator.share({title: title, text: title, url: url}).catch(function(err){
          if (!err || err.name !== "AbortError") toggleMore();
        });
      } else toggleMore();
    });
    var first = sheet.querySelector(".share-copy"); if (first) first.focus();
  }
  function closeShareSheet() {
    var old = document.getElementById("share-sheet"); if (old) old.remove();
  }
  document.addEventListener("click", function(ev){
    var btn = ev.target.closest ? ev.target.closest("[data-share-url]") : null;
    if (!btn) return;
    ev.preventDefault(); ev.stopPropagation();
    openShareSheet(btn.getAttribute("data-share-title") || "Thanawi BH",
      btn.getAttribute("data-share-url") || location.href);
  });
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape") closeShareSheet();
  });
  function highlightDeepTarget(el) {
    if (!el) return false;
    el.classList.add("deep-link-highlight");
    setTimeout(function(){ el.scrollIntoView({behavior:"smooth", block:"center"}); }, 120);
    setTimeout(function(){ el.classList.remove("deep-link-highlight"); }, 6000);
    return true;
  }

  // ملفات المادة نفسها فقط (files.js): ملخصاتها وامتحاناتها السابقة ومجلدها
  function subjectFilesHTML(code,lessons){
    var drive=(typeof SUBJECT_FILES!=="undefined")?SUBJECT_FILES.filter(function(f){return f[0]===code;}):[];
    var folders=(typeof SUBJECT_FOLDERS!=="undefined")?SUBJECT_FOLDERS.filter(function(f){return f[0]===code;}):[];
    var alm=(typeof ALMANAHJ_FILES!=="undefined")?ALMANAHJ_FILES.filter(function(f){return f.code===code;}):[];
    // كل ملف في مكانه حسب مجموعته/نوعه في البيانات: امتحانات/اختبارات سابقة
    // في قسم الامتحانات، تسجيلات الدروس في قسمها، والباقي ملخصات.
    function isExamGroup(g){return /امتحان|اختبار|final exam/i.test(g||"");}
    function isRecordingGroup(g){return /^دروس(\s|$)/.test((g||"").trim());}
    function isExamType(t){return /امتحان|إجابة|محاكاة/.test(t||"");}
    var recordings=drive.filter(function(f){return isRecordingGroup(f[3]);})
      .map(function(f){return {title:f[1],url:f[2],tag:f[3]};})
      .sort(function(a,b){return a.title.localeCompare(b.title,"ar");});
    var summaries=drive.filter(function(f){return !isExamGroup(f[3])&&!isRecordingGroup(f[3]);})
      .map(function(f){return {title:f[1],url:f[2],tag:f[3]};})
      .concat(alm.filter(function(f){return !isExamType(f.type);})
        .map(function(f){return {title:f.title,url:f.url,tag:f.type+" · "+L("almanahjSource","المناهج")};}));
    var pastExams=drive.filter(function(f){return isExamGroup(f[3]);})
      .map(function(f){return {title:f[1],url:f[2],tag:f[3]};})
      .concat(alm.filter(function(f){return isExamType(f.type);})
        .map(function(f){return {title:f.title,url:f.url,tag:f.type+" · "+L("almanahjSource","المناهج")};}));
    // الملخصات قائمة واحدة موحدة: بلا تقسيم بالمجموعات/المسارات/المصدر،
    // مكررات نفس الملف محذوفة ومرتبة أبجديًا.
    // نفس الملف مكرر في مجلدات مسارات مختلفة يظهر مرة وحدة في كل قسم
    function dedupeByTitle(items){
      var seen={};
      return items.filter(function(f){
        var key=normalize(f.title);
        if(seen[key])return false;
        seen[key]=true;return true;
      });
    }
    summaries=dedupeByTitle(summaries);
    pastExams=dedupeByTitle(pastExams);
    // ملفات أضافها المشرف من بطاقة المادة (تننشر للكل عبر Firestore)
    if(typeof SiteAdmin!=="undefined"&&SiteAdmin.subjectFilesExtra){
      summaries=summaries.concat(SiteAdmin.subjectFilesExtra(code,"summary")
        .map(function(g){return {title:g.title,url:g.url,tag:"",adminId:g.id,teacher:g.teacherName||"",fileId:g.fileId||""};}));
      pastExams=pastExams.concat(SiteAdmin.subjectFilesExtra(code,"exam")
        .map(function(g){return {title:g.title,url:g.url,tag:L("subjectAdminFileTag","أضافه المشرف"),adminId:g.id,teacher:g.teacherName||"",fileId:g.fileId||""};}));
    }
    summaries.sort(function(a,b){return a.title.localeCompare(b.title,"ar");});
    recordings=dedupeByTitle(recordings);
    function listHTML(items,emptyKey,emptyText,showTag){
      if(!items.length)return '<p class="subject-files-empty">'+L(emptyKey,emptyText)+"</p>";
      function fileKind(f){
        var s=((f.title||"")+" "+(f.url||"")).toLowerCase();
        if(/\.pdf(\?|$|\s)|pdf/.test(s))return ["PDF","fileText","pdf"];
        if(/\.(zip|rar)(\?|$|\s)/.test(s))return ["ZIP","archive","zip"];
        if(/\.(png|jpe?g|webp|gif)(\?|$|\s)/.test(s))return ["صورة","image","img"];
        if(/\.(mp4|mov|webm)(\?|$|\s)|تسجيل|فيديو/.test(s))return ["فيديو","video","vid"];
        if(/\.(pptx?)(\?|$|\s)|بوربوينت|عرض/.test(s))return ["عرض","presentation","ppt"];
        if(/\.(xlsx?)(\?|$|\s)/.test(s))return ["جدول","sheet","xls"];
        if(/\.(docx?|txt)(\?|$|\s)/.test(s))return ["مستند","fileText","doc"];
        if(f.fileId)return ["ملف","file","doc"];
        return ["رابط","link","link"];
      }
      return '<div class="subject-files-scroll"><div class="subject-files-list">'+items.map(function(f){
        var kind=fileKind(f);
        var inner='<span class="subject-file-icon subject-file-icon-'+kind[2]+'" aria-hidden="true">'+ico(kind[1])+'</span>'+
          '<span class="subject-file-main"><span class="subject-file-title">'+esc(stripEmojiText(f.title))+'</span>'+
          '<span class="subject-file-meta"><span class="subject-file-kind">'+kind[0]+'</span>'+
          (f.teacher?'<span class="subject-file-tag">'+esc(L("subjectTeacherTag","المعلم"))+": "+esc(f.teacher)+"</span>":"")+
          (showTag&&f.tag?'<span class="subject-file-tag">'+esc(stripEmojiText(f.tag))+"</span>":"")+
          '</span></span>'+
          '<span class="subject-file-open">'+(f.fileId?ico("download")+" تنزيل":"فتح ↗")+'</span>';
        if(f.adminId){
          var link=f.fileId
            ? '<button type="button" class="subject-file-link subject-file-download" data-download-uploaded="'+escAttr(f.fileId)+'" data-title="'+escAttr(f.title)+'">'+inner+"</button>"
            : '<a class="subject-file-link" href="'+escAttr(f.url)+'" target="_blank" rel="noopener">'+inner+"</a>";
          return '<div class="subject-file subject-file-admin" data-file-key="'+escAttr(f.fileId?"id:"+f.fileId:(f.url||""))+'" data-search="'+escAttr(normalize(f.title+" "+f.tag+" "+(f.teacher||"")))+'">'+
            link+fileShareBtn(code,f)+
            '<button type="button" class="file-admin-delete" data-delete-file="'+escAttr(f.adminId)+
            '" data-title="'+escAttr(f.title)+'" title="حذف الملف">'+ico("trash")+'</button></div>';
        }
        return '<div class="subject-file-wrap" data-file-key="'+escAttr(f.url||"")+'" data-search="'+escAttr(normalize(f.title+" "+f.tag))+'">'+
          '<a class="subject-file" href="'+escAttr(f.url)+'" target="_blank" rel="noopener">'+inner+"</a>"+fileShareBtn(code,f)+"</div>";
      }).join("")+"</div></div>";
    }
    pastExams.sort(function(a,b){return a.title.localeCompare(b.title,"ar");});
    var total=summaries.length+pastExams.length+recordings.length;
    var h='<div class="subject-files">';
    var bookTitle=(typeof SUBJECT_BOOKS!=="undefined"&&SUBJECT_BOOKS[code])?SUBJECT_BOOKS[code]:null;
    var directBook=(typeof SUBJECT_BOOK_LINKS!=="undefined"&&SUBJECT_BOOK_LINKS[code]&&SUBJECT_BOOK_LINKS[code].book)?SUBJECT_BOOK_LINKS[code]:null;
    var official=[{title:L("subjectBookPortal","كتاب المادة")+(bookTitle?" — "+bookTitle:"")+" ("+code+")",url:(directBook?directBook.book:(typeof EDUNET_PORTAL!=="undefined"?EDUNET_PORTAL:"https://www.edunet.bh/Econtent/Eduecontent_P")),tag:"edunet"}];
    if(directBook&&directBook.workbook){
      official.push({title:(directBook.workbookKind==="exercises"?L("subjectBookExercises","كتاب التمارين"):L("subjectBookActivity","كتاب النشاط"))+" ("+code+")",url:directBook.workbook,tag:"edunet"});
    }
    h+='<section class="subject-files-section"><h3>'+EL("subjectOfficialTitle","كتاب المادة","school")+
      "</h3>"+listHTML(official,"","","")+
      (directBook?"":'<p class="subject-files-empty">'+L("subjectBookHint","يفتح من بوابة edunet: اختر المرحلة الثانوية وصفك ومادتك")+"</p>")+"</section>";
    if(lessons)h+=lessons;
    if(total>8)h+='<input type="search" id="subject-files-search" class="subject-files-search" placeholder="'+escAttr(L("subjectFilesSearch","ابحث في ملفات المادة…"))+'" aria-label="'+escAttr(L("subjectFilesSearch","ابحث في ملفات المادة…"))+'">';
    function addFileBtn(kind,label){
      return '<button type="button" class="file-admin-add" data-add-file="1" data-code="'+escAttr(code)+
        '" data-kind="'+kind+'">'+ico("plus")+' '+label+"</button>";
    }
    h+='<section class="subject-files-section"><h3>'+EL("subjectSummariesTitle","ملخصات المادة","books")+
      ' <span class="count">'+summaries.length+"</span></h3>"+
      listHTML(summaries,"subjectNoSummaries","لا توجد ملخصات مسجلة لهذه المادة بعد.",false)+
      addFileBtn("summary",L("subjectAddSummaryFile","إضافة ملف ملخص"))+"</section>";
    h+='<section class="subject-files-section"><h3>'+EL("subjectPastExamsTitle","امتحاناتها السابقة","clipboard")+
      ' <span class="count">'+pastExams.length+"</span></h3>"+
      listHTML(pastExams,"subjectNoPastExams","لا توجد امتحانات سابقة مسجلة لهذه المادة بعد.",true)+
      addFileBtn("exam",L("subjectAddExamFile","إضافة ملف امتحان"))+"</section>";
    if(recordings.length){
      h+='<section class="subject-files-section"><h3>'+EL("subjectRecordingsTitle","تسجيلات الدروس","video")+
        ' <span class="count">'+recordings.length+"</span></h3>"+
        listHTML(recordings,"subjectNoRecordings","لا توجد تسجيلات دروس مسجلة لهذه المادة بعد.",false)+"</section>";
    }
    if(folders.length){
      h+='<div class="subject-folders">'+folders.map(function(f){
        return '<a class="btn btn-outline" href="'+escAttr(f[3])+'" target="_blank" rel="noopener">'+
          ico("folder")+" "+L("subjectFolderBtn","مجلد المادة")+(folders.length>1?" — "+esc(f[2]):"")+
          ' <span class="count">'+f[4]+"</span></a>";
      }).join("")+"</div>";
    }
    h+='<p class="subject-files-empty" id="subject-files-none" hidden>'+L("subjectFilesNone","لا توجد ملفات مطابقة لبحثك في هذه المادة.")+"</p>";
    // نموذج إضافة الملف مخفي، ويطلع بس لما يضغط الطالب «إضافة ملف للمادة»
    h+='<section class="subject-files-section subject-submit"><details class="subject-submit-fold"><summary>'+EL("subjectSubmitTitle","إضافة ملف للمادة","plus")+"</summary>"+
      '<p class="subject-files-empty">'+L("subjectSubmitHint","عندك ملخص أو امتحان سابق لهذه المادة؟ ارفع الملف من جهازك أو حط رابطه، ويظهر للكل بعد موافقة الأدمن.")+"</p>"+
      '<form id="subject-submit-form" data-code="'+escAttr(code)+'">'+
      '<input type="text" id="subject-submit-title" maxlength="200" placeholder="'+escAttr(L("subjectSubmitName","اسم الملف"))+'" aria-label="'+escAttr(L("subjectSubmitName","اسم الملف"))+'">'+
      '<input type="text" id="subject-submit-teacher" maxlength="100" placeholder="'+escAttr(L("subjectSubmitTeacher","اسم المعلم"))+'" aria-label="'+escAttr(L("subjectSubmitTeacher","اسم المعلم"))+'">'+
      '<label class="subject-submit-file">'+L("subjectSubmitFile","ارفع ملف من جهازك (PDF أو صورة أو مستند، حتى 5MB)")+
      '<input type="file" id="subject-submit-file" accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt"></label>'+
      '<input type="url" id="subject-submit-url" dir="ltr" placeholder="'+escAttr(L("subjectSubmitUrlOr","أو رابط الملف https://…"))+'" aria-label="'+escAttr(L("subjectSubmitUrl","رابط الملف"))+'">'+
      '<select id="subject-submit-kind" aria-label="'+escAttr(L("subjectSubmitKind","نوع الملف"))+'">'+
      '<option value="summary">'+L("subjectSubmitSummary","ملخص")+'</option>'+
      '<option value="exam">'+L("subjectSubmitExam","امتحان سابق")+'</option></select>'+
      '<button type="submit" class="btn btn-gold">'+L("subjectSubmitBtn","إرسال للأدمن")+"</button>"+
      '<p class="subject-submit-msg" id="subject-submit-msg" role="status"></p></form></details></section>';
    return h+"</div>";
  }
  function lessonsHTML(code){
    var plan=(typeof LESSON_PLANS!=="undefined")?LESSON_PLANS[code]:null;
    var h='<div class="lessons"><h3>'+EL("lessonsTitle","الدروس المطلوبة","book")+"</h3>";
    if(plan&&plan.lessons&&plan.lessons.length){
      h+='<p class="lessons-meta">'+esc(plan.planLabel)+" · "+L("lessonsUpdated","آخر تحديث")+" "+fmtDate(LESSON_PLAN_SEED_DATE)+"</p>";
      var slides=(typeof PLAN_IMAGES!=="undefined")?PLAN_IMAGES[code]:null;
      if(slides&&slides.length){
        h+='<div class="plan-slides">'+slides.map(function(src,i){
          return '<a class="plan-slide" href="'+escAttr(src)+'" target="_blank" rel="noopener"><img src="'+escAttr(src)+'" alt="'+escAttr(code)+" — "+L("lessonsTitle","الدروس المطلوبة")+(slides.length>1?" ("+(i+1)+"/"+slides.length+")":"")+'" loading="lazy"></a>';
        }).join("")+'</div><p class="plan-slide-hint">'+L("lessonsSlideHint","اضغط الشريحة لتكبيرها")+"</p>";
      }
      h+='<details class="lessons-fold"><summary>'+L("lessonsTableFold","الجدول النصي للدروس")+'</summary>';
      h+='<div class="lessons-scroll"><table class="lessons-table"><thead><tr><th>'+L("lessonsLesson","الدرس")+"</th><th>"+L("lessonsPages","الصفحات")+"</th><th>"+L("lessonsWeek","الأسبوع")+"</th></tr></thead><tbody>";
      var lastUnit=null;
      plan.lessons.forEach(function(r){
        if(r.unit&&r.unit!==lastUnit){lastUnit=r.unit;h+='<tr class="lessons-unit"><td colspan="3">'+esc(r.unit)+"</td></tr>";}
        h+="<tr><td>"+esc(r.title)+'</td><td dir="ltr">'+esc(r.pages)+'</td><td dir="ltr">'+esc(r.week)+"</td></tr>";
      });
      h+="</tbody></table></div></details>";
      h+='<div class="lessons-actions"><button type="button" class="btn btn-outline" id="copy-lessons">'+L("lessonsCopy","نسخ الدروس")+'</button><a class="btn btn-blue" href="'+plan.sourceUrl+'" target="_blank" rel="noopener">'+L("lessonsSource","مصدر الخطة")+"</a></div>";
    }else{
      h+="<p>"+L("lessonsNone","الدروس المطلوبة في الخطة الدراسية")+"</p>";
      h+='<a class="btn btn-blue" href="'+linkFor("lessonPlans",LINKS.lessonPlans)+'" target="_blank" rel="noopener">'+L("lessonsPlansBtn","خطط دروس المقررات (edunet)")+"</a>";
    }
    return h+"</div>";
  }

  var currentSubjectCode = null, currentSubjectFromUrl = false;
  // قسم واحد للتقييم، وداخله تحت رمز 💬 يفتح التعليقات المخفية
  var subjectCommentsOpen = false, subjectRatingOpen = false;
  function openSubject(code, fromUrl) {
    currentSubjectFromUrl = !!fromUrl;
    if (code !== currentSubjectCode ||
        document.getElementById("subject-dialog").hidden) {
      subjectCommentsOpen = false; subjectRatingOpen = false;
    }
    currentSubjectCode = code;
    var lv = primaryLevel(code);
    var exam = examFor(code);
    document.getElementById("dialog-title").innerHTML =
      '<span data-subject-name="' + code + '">' + codeHTML(subjectDisplay(code)) + "</span> — " +
      '<span data-edit-label="level' + lv + '">' + levelName(lv) + "</span>";
    var html = '<div class="subject-share-row">' + subjectShareBtn(code) + '<span>مشاركة المادة</span></div>';
    if (exam) {
      html += "<p>" + ico("clipboard","ic-inline ic-blue") + " <strong>" + EL("examDate", "موعد الامتحان") + ':</strong> <span data-exam-field="day" data-exam-index="' + exam._idx + '">' + esc(exam[1]) + '</span> <span data-exam-field="date" data-exam-index="' + exam._idx + '">' + fmtDate(exam[0]) + "</span>" +
        "<br>" + EL("from", "من") + ' <span data-exam-field="start" data-exam-index="' + exam._idx + '">' + esc(exam[3]) + "</span> " + EL("to", "إلى") + ' <span data-exam-field="end" data-exam-index="' + exam._idx + '">' + esc(exam[4]) + "</span>" +
        " " + extensionBadge(exam) +
        "<br>" + ico("bus","ic-inline ic-blue") + " " + EL("busReturn", "عودة الحافلات") + ': <span data-exam-field="bus" data-exam-index="' + exam._idx + '">' + esc(exam[6]) + "</span></p>";
    } else {
      html += "<p>" + EL("noExam", "لا يوجد موعد امتحان مسجل لهذه المادة حاليًا.") + "</p>";
    }
    // تقييم المادة داخل نافذتها ويبقى محفوظًا بعد ما يتقفل التصويت
    // والتعليقات (نهاية اليوم أو إغلاق الأدمن). زر واحد مدمج للتقييم،
    // وداخل قسمه تحت رمز 💬 يفتح التعليقات المخفية لين يضغطه الطالب
    var hasRating = subjectRatingExamsFor(code).length > 0;
    if (hasRating) {
      html += '<div class="subject-toggle-row">' +
        '<button type="button" class="subject-toggle-btn" id="subject-rating-toggle" aria-expanded="' + subjectRatingOpen + '">' +
        subjectRatingButtonHTML(0, 0, true) + "</button>" +
        "</div>" +
        '<section class="subject-rating" id="subject-rating" aria-label="تقييم الامتحان وتعليقات الطلاب"></section>';
    }
    html += subjectFilesHTML(code, lessonsHTML(code)) +
      '<a class="level-group subject-group subject-group-' + lv + '" href="' + linkFor("group" + lv, LINKS.groups[lv]) + '" target="_blank" rel="noopener">' + EL("groupBtnPrefix", "قروب") + " " + levelName(lv) + "</a>";
    document.getElementById("dialog-body").innerHTML = html;
    document.getElementById("subject-dialog").hidden = false;
    mountSubjectRating(code);
    var ratingToggle = document.getElementById("subject-rating-toggle");
    if (ratingToggle) {
      ratingToggle.classList.toggle("is-open", subjectRatingOpen);
      ratingToggle.addEventListener("click", function () {
        subjectRatingOpen = !subjectRatingOpen;
        Array.prototype.forEach.call(
          document.querySelectorAll(".subject-rating-content-wrap"),
          function (w) { w.hidden = !subjectRatingOpen; });
        ratingToggle.setAttribute("aria-expanded", String(subjectRatingOpen));
        ratingToggle.classList.toggle("is-open", subjectRatingOpen);
        syncSubjectRatingVisibility();
      });
    }
    var fileSearch=document.getElementById("subject-files-search");
    if(fileSearch)fileSearch.addEventListener("input",function(){
      var q=normalize(fileSearch.value),shown=0;
      Array.prototype.forEach.call(document.querySelectorAll("#dialog-body .subject-file-wrap, #dialog-body .subject-file-admin"),function(row){
        var match=!q||row.getAttribute("data-search").indexOf(q)!==-1;
        row.hidden=!match;if(match)shown++;
      });
      document.getElementById("subject-files-none").hidden=shown>0;
    });
    var copyBtn=document.getElementById("copy-lessons");
    if(copyBtn)copyBtn.addEventListener("click",function(){
      var plan=LESSON_PLANS[code];
      var text=code+" — "+L("lessonsTitle","الدروس المطلوبة")+"\n"+plan.lessons.map(function(r){return "- "+r.title+(r.pages?" (ص "+r.pages+")":"")+(r.week?" — أسبوع "+r.week:"");}).join("\n");
      if(navigator.clipboard)navigator.clipboard.writeText(text).then(function(){copyBtn.textContent=L("lessonsCopied","تم النسخ ✓");});
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-download-uploaded]"),function(btn){
      btn.addEventListener("click",function(){
        if(typeof ThanawiDB==="undefined"||!ThanawiDB.downloadUploadedFile)return;
        btn.disabled=true;
        ThanawiDB.downloadUploadedFile(btn.getAttribute("data-download-uploaded")).then(function(r){
          var a=document.createElement("a");
          a.href=URL.createObjectURL(r.blob);a.download=r.fileName;
          document.body.appendChild(a);a.click();a.remove();btn.disabled=false;
        }).catch(function(){btn.disabled=false;});
      });
    });
    var subForm=document.getElementById("subject-submit-form");
    if(subForm)subForm.addEventListener("submit",function(ev){
      ev.preventDefault();
      var msg=document.getElementById("subject-submit-msg");
      var title=document.getElementById("subject-submit-title").value.trim();
      var teacher=document.getElementById("subject-submit-teacher").value.trim();
      var url=document.getElementById("subject-submit-url").value.trim();
      var kind=document.getElementById("subject-submit-kind").value;
      var fileInput=document.getElementById("subject-submit-file");
      var file=fileInput&&fileInput.files&&fileInput.files[0];
      if(!title&&file)title=file.name.replace(/\.[^.]+$/,"");
      if(!title){msg.textContent=L("submitNoTitle","اكتب اسم الملف أولًا");return;}
      if(!file&&url.indexOf("https://")!==0){msg.textContent=L("subjectSubmitNoFile","ارفع ملف من جهازك أو حط رابطه اللي يبدأ بـ https://");return;}
      var TYPES={pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",
        doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",
        xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",txt:"text/plain"};
      var ext=file?String(file.name.split(".").pop()||"").toLowerCase():"";
      if(file&&!TYPES[ext]){msg.textContent=L("subjectSubmitBadType","نوع الملف غير مدعوم — ارفع PDF أو صورة أو مستند");return;}
      if(file&&file.size>5242880){msg.textContent=L("subjectSubmitTooBig","الملف أكبر من 5MB — ارفعه على Drive وحط رابطه هنا");return;}
      if(typeof ThanawiDB==="undefined"||!ThanawiDB.isConfigured()){msg.textContent=L("subjectSubmitOffline","التسليم غير متاح الحين — جرّب مرة ثانية بعد شوي");return;}
      var btn=subForm.querySelector("button[type=submit]");btn.disabled=true;
      function done(){msg.textContent=L("subjectSubmitDone","وصل ملفك ✓ بيظهر في المادة بعد موافقة الأدمن.");subForm.reset();btn.disabled=false;}
      function fail(){btn.disabled=false;msg.textContent=L("subjectSubmitOffline","ما وصل التسليم الحين — جرّب مرة ثانية بعد شوي");}
      if(file){
        var reader=new FileReader();
        reader.onload=function(){
          var b64=String(reader.result||"").split(",")[1]||"";
          ThanawiDB.createUploadedFile({title:title,subjectCode:code,kind:kind,teacherName:teacher,
            fileName:file.name,fileType:TYPES[ext],fileSize:file.size},b64).then(done).catch(fail);
        };
        reader.onerror=fail;
        reader.readAsDataURL(file);
      }else{
        ThanawiDB.createSubmission({title:title,subjectCode:code,kind:kind,level:primaryLevel(code),url:url,teacherName:teacher}).then(done).catch(fail);
      }
    });
    // تنبيه التقييم مرة وحدة إذا المادة امتحانها اليوم وتقييمها فتح
    maybePromptVoteForSubject(code);
  }

  function groupByDay(exams) {
    var days = [], map = {};
    exams.forEach(function (e) {
      if (!map[e[0]]) { map[e[0]] = { date: e[0], day: e[1], bus: e[6], items: [] }; days.push(map[e[0]]); }
      map[e[0]].items.push(e);
    });
    return days;
  }

  // كل يوم سطر واحد (اليوم والتاريخ بس)، والضغط عليه يطلع جدوله والضغط مرة ثانية يسكّره
  var openExamDays = {};
  document.addEventListener("toggle", function (ev) {
    var t = ev.target;
    if (t && t.classList && t.classList.contains("exam-day")) {
      var date = t.getAttribute("data-exam-date");
      if (date) openExamDays[date] = !!t.open;
    }
  }, true);

  function examDaysHTML(exams, isPast) {
    if (!exams.length) return '<p class="empty">' + EL("emptyExams", "لا توجد امتحانات في هذه القائمة.") + "</p>";
    return groupByDay(exams).map(function (d) {
      var firstIdx = d.items[0]._idx;
      var rows = periodGroups(d.items).map(function (p) {
        var items = p.items.length ? p.items.map(function (e) {
          return '<div class="exam-row"><button type="button" class="exam-code exam-subject-link level-' + primaryLevel(e[2]) + '"' + examColorStyle(e) + ' data-exam-field="code" data-exam-index="' + e._idx + '" data-open-subject="' + escAttr(e[2]) + '" title="افتح محتوى المادة">' + codeHTML(e[2]) + "</button>" +
            '<span class="exam-time">' + EL("from", "من") + ' <span data-exam-field="start" data-exam-index="' + e._idx + '">' + esc(e[3]) + "</span> " + EL("to", "إلى") + ' <span data-exam-field="end" data-exam-index="' + e._idx + '">' + esc(e[4]) + "</span></span>" +
            extensionBadge(e) + examAdminTools(e) + "</div>";
        }).join("") : '<p class="period-empty">' + EL("noPeriodExams", "لا يوجد امتحان في هذه الفترة") + "</p>";
        return '<div class="exam-period"><h4><span data-edit-label="' + p.key + '">' + p.title + '</span> <span class="exam-period-time">' + p.start + "</span></h4>" + items +
          examAddBtn(d.date, d.day, d.bus, p.start) + "</div>";
      }).join("");
      return '<details class="exam-day' + (isPast ? ' exam-day-past' : '') + '" data-exam-date="' + esc(d.date) + '"' + (openExamDays[d.date] ? " open" : "") + '>' +
        '<summary class="exam-day-head"><span class="exam-day-title">' + (isPast ? '<span class="past-exams-badge">ماضية</span> ' : '') + '<span data-exam-field="day" data-exam-index="' + firstIdx + '">' + esc(d.day) + '</span> <span data-exam-field="date" data-exam-index="' + firstIdx + '">' + fmtDate(d.date) + '</span></span>' +
        '<span class="exam-day-chevron" aria-hidden="true">▾</span></summary>' +
        '<div class="exam-day-body">' + rows +
        '<p class="bus-line">' + ico("bus","ic-inline ic-blue") + ' ' + EL("busReturn", "عودة الحافلات") + ': <span data-exam-field="bus" data-exam-index="' + firstIdx + '">' + esc(d.bus) + "</span></p></div></details>";
    }).join("");
  }

  function renderExams() {
    var today = todayISO();
    var allExams = examsData();
    var upcoming = allExams.filter(function (e) { return e[0] >= today; });
    var past = allExams.filter(function (e) { return e[0] < today; });
    // قائمة الامتحانات القادمة تشمل كل الأيام من أقرب يوم، وكل يوم مرة وحدة
    document.getElementById("exam-list").innerHTML = examDaysHTML(upcoming) +
      '<p class="exam-admin-add-day">' + examAddBtn("", "", "", "") + "</p>";
    document.getElementById("past-exams").innerHTML = examDaysHTML(past, true);
    var nowMs = Date.now();
    var next = upcoming.filter(function (e) { return examEndsAt(e) > nowMs; })[0];
    if (next) {
      var dayExams = upcoming.filter(function (e) { return e[0] === next[0]; });
      var chips = periodGroups(dayExams).map(function (p) {
        var items = p.items.length ? p.items.map(function (e) {
          return '<span class="next-chip level-' + primaryLevel(e[2]) + '"' + examColorStyle(e) + '><button type="button" class="exam-subject-link next-chip-code" data-exam-field="code" data-exam-index="' + e._idx + '" data-open-subject="' + escAttr(e[2]) + '" title="افتح محتوى المادة">' + codeHTML(e[2]) + "</button>" +
            ' <span class="t"><span data-exam-field="start" data-exam-index="' + e._idx + '">' + esc(e[3]) + '</span>–<span data-exam-field="end" data-exam-index="' + e._idx + '">' + esc(e[4]) + "</span></span> " + extensionBadge(e) + examAdminTools(e) + "</span>";
        }).join("") : '<span class="period-empty">' + EL("noPeriodExams", "لا يوجد امتحان في هذه الفترة") + "</span>";
        return '<div class="next-period"><h4><span data-edit-label="' + p.key + '">' + p.title + '</span> <span class="exam-period-time">' + p.start + "</span></h4>" +
          '<div class="next-exams">' + items + "</div>" + examAddBtn(next[0], next[1], next[6], p.start) + "</div>";
      }).join("");
      document.getElementById("bus-card").innerHTML =
        '<div class="merged-exam"><aside class="merged-date-panel">' +
        '<span class="merged-exam-badge">' + ico("clipboard","ic-inline") + ' ' + EL("busNext", "أقرب امتحان") + "</span>" +
        '<span class="merged-exam-day" data-exam-field="day" data-exam-index="' + next._idx + '">' + esc(next[1]) + "</span>" +
        '<span class="merged-exam-date" data-exam-field="date" data-exam-index="' + next._idx + '">' + fmtDate(next[0]) + "</span>" +
        '<p class="countdown exam-countdown" data-countdown data-kind="exam" data-start="' + examStartsAt(next) + '" data-end="' + examEndsAt(next) + '">' + countdownHTML(examStartsAt(next), examEndsAt(next), "exam") + "</p>" +
        '<div class="merged-bus">' + ico("bus","ic-inline") + '<span><small>' + EL("busReturn", "عودة الحافلات") + '</small><strong data-exam-field="bus" data-exam-index="' + next._idx + '">' + esc(next[6]) + "</strong></span></div>" +
        "</aside>" +
        '<div class="merged-periods-wrap"><div class="next-periods">' + chips + "</div></div></div>";
    } else {
      document.getElementById("bus-card").innerHTML =
        "<p>" + EL("noUpcoming", "لا توجد أيام امتحانات قادمة مسجلة حاليًا.") + "</p>" + examAddBtn("", "", "", "");
    }
  }


  // ---------- بثوث الساعة الذهبية ----------
  var GOLDEN_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  function goldenStartMinutes(timeText) {
    var m = String(timeText || "").match(/(\d{1,2}):(\d{2})/);
    if (!m) return 0;
    var h = Number(m[1]);
    if (/ظهرًا|عصرًا|مساءً|ليلًا/.test(timeText) && h < 12) h += 12;
    return h * 60 + Number(m[2]);
  }
  /* وقت بدء البث بس بالإنجليزي (AM/PM) لزر البث الجاي العائم */
  function goldenStartTimeEN(timeText) {
    var text = String(timeText || "");
    var m = text.match(/(\d{1,2}):(\d{2})/);
    if (!m) return text;
    var h = Number(m[1]), mins = m[2];
    var pm = /ظهرًا|عصرًا|مساءً|ليلًا|\bPM\b/i.test(text);
    var am = /صباحًا|\bAM\b/i.test(text);
    if (pm && h < 12) h += 12;
    if (!pm && am && h === 12) h = 0;
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 || 12;
    return h12 + ":" + mins + " " + suffix;
  }
  /* مدى وقت البث بالإنجليزي لنافذة البث القادم: 10:00–11:00 AM */
  function goldenTimeRangeEN(g) {
    var t = goldenTimes(g);
    if (!t) return goldenStartTimeEN(g && g.time);
    function fmt(ms) {
      var d = new Date(ms + 3 * 3600000), h = d.getUTCHours();
      return { text: (h % 12 || 12) + ":" + String(d.getUTCMinutes()).padStart(2, "0"), suffix: h >= 12 ? "PM" : "AM" };
    }
    var a = fmt(t.start), b = fmt(t.end);
    return a.suffix === b.suffix ? a.text + "–" + b.text + " " + b.suffix : a.text + " " + a.suffix + "–" + b.text + " " + b.suffix;
  }
  // ---------- عد تنازلي حي (امتحانات وبثوث) بتوقيت البحرين ----------
  function fmtCountdown(ms) {
    var sec = Math.max(0, Math.floor(ms / 1000));
    var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600),
        m = Math.floor(sec % 3600 / 60), ss = sec % 60, parts = [];
    if (d) parts.push(d === 1 ? "يوم" : d === 2 ? "يومين" : d + " أيام");
    if (h) parts.push(h === 1 ? "ساعة" : h === 2 ? "ساعتين" : h + " ساعات");
    if (m) parts.push(m === 1 ? "دقيقة" : m === 2 ? "دقيقتين" : m + " دقائق");
    if (!d && !h && (ss || !m)) parts.push(ss === 1 ? "ثانية" : ss + " ثوانٍ");
    return parts.join(" و");
  }
  function countdownState(start, end, now) {
    var t = now == null ? Date.now() : now;
    return t < start ? "before" : t < end ? "live" : "ended";
  }
  function countdownText(start, end, kind, now) {
    var t = now == null ? Date.now() : now, st = countdownState(start, end, t);
    if (st === "before") return fmtCountdown(start - t);
    if (st === "live") return "جارٍ الآن · ينتهي بعد " + fmtCountdown(end - t);
    return kind === "exam" ? "انتهى الامتحان" : "انتهى البث";
  }
  function goldenTimes(g) {
    var text = String(g.time || "");
    var times = [], re = /(\d{1,2}):(\d{2})/g, m;
    while ((m = re.exec(text))) times.push([Number(m[1]), Number(m[2])]);
    if (!times.length || !g.date) return null;
    var pm = /ظهرًا|عصرًا|مساءً|ليلًا/.test(text);
    function at(pair) {
      var h = pair[0];
      if (pm && h < 12) h += 12;
      if (!pm && h === 12) h = 0;
      var p = g.date.split("-").map(Number);
      return Date.UTC(p[0], p[1] - 1, p[2], h - 3, pair[1]); // البحرين UTC+3
    }
    var start = at(times[0]);
    var end = times.length > 1 ? at(times[1]) : start + 3600000; // بلا نهاية مكتوبة: ساعة وحدة
    if (end <= start) end += 3600000;
    return { start: start, end: end };
  }
  function countdownHTML(start, end, kind) {
    var st = countdownState(start, end);
    var sym = st === "live" ? '<span class="live-dot" aria-hidden="true"></span>'
      : st === "before" ? ico("hourglass", "ic-inline") : ico("check", "ic-inline");
    return sym + " " + countdownText(start, end, kind);
  }
  function goldenCountdownHTML(g, cls, hideAfter) {
    var t = goldenTimes(g); if (!t) return "";
    return '<span class="countdown ' + (cls || "") + '" data-countdown data-kind="broadcast" data-start="' + t.start + '" data-end="' + t.end + '"' +
      (hideAfter ? ' data-hide-after="' + hideAfter + '"' : "") + ">" +
      countdownHTML(t.start, t.end, "broadcast") + "</span>";
  }
  function joinBtnHTML(g, lv, style) {
    if (!g.url) return "";
    var t = goldenTimes(g);
    // البث المنتهي يبقى رابطه شغالًا وزرّه «انضم» مثل الباقي عشان الطلاب يوصلون له
    if (t && countdownState(t.start, t.end) === "ended")
      return '<a class="join-btn join-ended level-' + lv + '" href="' + escAttr(g.url) +
        '" target="_blank" rel="noopener" title="انتهى البث">' + EL("joinBroadcast", "انضم للقاء") + "</a>";
    return '<a class="join-btn level-' + lv + '"' + (style || "") + ' href="' + escAttr(g.url) +
      '" target="_blank" rel="noopener">' + EL("joinBroadcast", "انضم للقاء") + "</a>";
  }
  var countdownTimer = null;
  function tickCountdowns() {
    var rerender = false;
    Array.prototype.forEach.call(document.querySelectorAll("[data-countdown]"), function (node) {
      var start = Number(node.getAttribute("data-start")), end = Number(node.getAttribute("data-end"));
      var kind = node.getAttribute("data-kind") || "broadcast";
      var st = countdownState(start, end);
      node.innerHTML = countdownHTML(start, end, kind);
      node.classList.toggle("is-live", st === "live");
      node.classList.toggle("is-ended", st === "ended");
      if (node.getAttribute("data-state") && node.getAttribute("data-state") !== st) rerender = true;
      var hideAfter = Number(node.getAttribute("data-hide-after") || 0);
      if (hideAfter && Date.now() >= hideAfter) rerender = true;
      node.setAttribute("data-state", st);
    });
    // عند عبور البداية/النهاية: إعادة رسم عشان حالة البث وزر الانضمام يتحدثان فورًا
    if (rerender && !document.body.classList.contains("admin-editing")) { renderExams(); renderGolden(); tickCountdowns(); }
  }
  function startCountdowns() {
    tickCountdowns();
    if (!countdownTimer) countdownTimer = setInterval(tickCountdowns, 1000);
  }
  // البثوث القادمة ظاهرة كما هي، وبس الماضية مخفية بسطر مسكّر والضغط يفتحها
  var openGoldenPast = false;
  var nextCallWindowTimer = null;
  document.addEventListener("toggle", function (ev) {
    var t = ev.target;
    if (!t || !t.classList) return;
    if (t.classList.contains("golden-past-fold")) openGoldenPast = !!t.open;
  }, true);

  function renderGolden() {
    var box = document.getElementById("golden-list");
    if (!box || typeof GOLDEN === "undefined") return;
    var today = todayISO();
    var goldenEdits = (typeof SiteAdmin !== "undefined" && SiteAdmin.goldenEdits) ? SiteAdmin.goldenEdits() : {};
    var all = GOLDEN.map(function (g, i) {
      var item = { date: g[0], day: g[1], code: g[2], teacher: g[3], time: g[4], url: g[5], color: "", _idx: i };
      var ed = goldenEdits[i];
      if (ed) ["date", "day", "code", "teacher", "time"].forEach(function (f) {
        if (ed[f] != null) item[f] = ed[f];
      });
      return item;
    });
    if (typeof SiteAdmin !== "undefined" && SiteAdmin.goldenExtra) {
      SiteAdmin.goldenExtra().forEach(function (g) {
        var p = g.date.split("-").map(Number);
        all.push({ date: g.date, day: GOLDEN_DAYS[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()],
          code: g.code, teacher: g.teacher, time: g.time, url: g.url, color: g.color });
      });
    }
    all.sort(function (x, y) {
      if (x.date !== y.date) return x.date < y.date ? -1 : 1;
      return goldenStartMinutes(x.time) - goldenStartMinutes(y.time);
    });
    // بثوث اليوم والقادمة ظاهرة كما هي، والماضية داخل سطر مسكّر
    function isEnded(g) { var t = goldenTimes(g); return t ? countdownState(t.start, t.end) === "ended" : g.date < today; }
    var active = all.filter(function (g) { return !isEnded(g); });
    var todayBroadcasts = all.filter(function (g) { return g.date === today; });
    var upcomingBroadcasts = all.filter(function (g) { return g.date > today; });
    var pastBroadcasts = all.filter(function (g) { return g.date < today; });
    var upcoming = active.length;
    /* البث الجاي زر اتصال عائم على طرف الشاشة: الضغط يبين تفاصيله وزر انضم */
    var nextBox = document.getElementById("ad-next-broadcast");
    if (nextBox) nextBox.innerHTML = "";
    var callBox = document.getElementById("next-broadcast-call");
    if (!callBox) {
      callBox = document.createElement("div");
      callBox.id = "next-broadcast-call";
      callBox.className = "next-call";
      document.body.appendChild(callBox);
      var nextCallResizeTimer = null;
      window.addEventListener("resize", function () {
        if (!window.__nextCallOpen) return;
        clearTimeout(nextCallResizeTimer);
        nextCallResizeTimer = setTimeout(function () { renderGolden(); tickCountdowns(); }, 150);
      });
      callBox.addEventListener("click", function (ev) {
        if (ev.target.closest(".next-call-shortcut")) {
          window.__nextCallOpen = false;
          callBox.classList.remove("open");
          return;
        }
        var option = ev.target.closest(".next-call-option");
        if (option) {
          window.__nextCallSelectedKey = option.getAttribute("data-next-call-key") || "";
          window.__nextCallShowOptions = false;
          window.__nextCallOpen = true;
          renderGolden();
          tickCountdowns();
        } else if (ev.target.closest(".next-call-back")) {
          window.__nextCallShowOptions = true;
          window.__nextCallOpen = true;
          renderGolden();
        } else if (ev.target.closest(".next-call-btn")) {
          /* اتصال واحد على الجوال واللابتوب: الضغط يطلع خيارات البثوث */
          window.__nextCallOpen = !window.__nextCallOpen;
          if (window.__nextCallOpen) window.__nextCallShowOptions = true;
          renderGolden();
          tickCountdowns();
        } else if (ev.target.closest(".next-call-close")) {
          window.__nextCallOpen = false;
          renderGolden();
        }
      });
    }
    /* أزرار/خيارات البث الجاي: بس البثوث اللي تبدأ خلال يومين من الآن
       (goldenTimes بتوقيت البحرين)، والجارية تبقى ظاهرة لين تنتهي */
    var callNow = Date.now(), callWindowEnd = callNow + 2 * 24 * 60 * 60 * 1000;
    var callActive = active.filter(function (g) {
      var t = goldenTimes(g);
      return !!t && t.start <= callWindowEnd;
    });
    /* لما يدخل بث جديد نافذة اليومين يظهر زرّه دون تحديث الصفحة */
    if (nextCallWindowTimer) { clearTimeout(nextCallWindowTimer); nextCallWindowTimer = null; }
    var entering = active.filter(function (g) {
      var t = goldenTimes(g);
      return !!t && t.start > callWindowEnd;
    })[0];
    if (entering) {
      var enterIn = goldenTimes(entering).start - 2 * 24 * 60 * 60 * 1000 - callNow + 1000;
      if (enterIn > 0 && enterIn < 2147483647) {
        nextCallWindowTimer = setTimeout(function () {
          if (!document.body.classList.contains("admin-editing")) { renderGolden(); tickCountdowns(); }
        }, enterIn);
      }
    }
    var nxt = callActive[0] || null;
    if (nxt) {
      function nextCallKey(g) { return [g.date, g.code, g.time, g.url].join("|"); }
      /* اتصال واحد يطلع خيارات البثوث على الجوال واللابتوب */
      var phoneOnlyOptions = true;
      var selected = callActive.filter(function (g) { return nextCallKey(g) === window.__nextCallSelectedKey; })[0] || nxt;
      var showOptions = phoneOnlyOptions && callActive.length > 1 && window.__nextCallShowOptions !== false;
      var nlv = primaryLevel(selected.code);
      var nxtT = goldenTimes(nxt), nxtLive = nxtT ? countdownState(nxtT.start, nxtT.end) === "live" : false;
      var selectedT = goldenTimes(selected), selectedLive = selectedT ? countdownState(selectedT.start, selectedT.end) === "live" : false;
      var panelHTML;
      if (showOptions) {
        panelHTML =
          '<span class="next-broadcast-badge">' + ico("tv", "ic-inline") + "اختر البث</span>" +
          '<div class="next-call-options" role="listbox" aria-label="خيارات البثوث الجاية">' +
          callActive.map(function (g) {
            var gt = goldenTimes(g), live = gt ? countdownState(gt.start, gt.end) === "live" : false;
            var isSelected = nextCallKey(g) === nextCallKey(selected);
            return '<button type="button" class="next-call-option' + (isSelected ? " is-selected" : "") + '" role="option" aria-selected="' + (isSelected ? "true" : "false") + '" data-next-call-key="' + escAttr(nextCallKey(g)) + '">' +
              '<span class="next-call-option-main"><strong class="golden-code level-' + primaryLevel(g.code) + '">' + codeHTML(esc(g.code)) + "</strong>" +
              (live ? '<span class="next-call-live">يُبث الآن</span>' : "") + "</span>" +
              '<span class="next-call-option-when">' + esc(g.day) + " " + fmtDate(g.date) + ' · <span dir="ltr">' + esc(goldenStartTimeEN(g.time)) + "</span></span>" +
              (g.teacher ? '<span class="next-call-option-teacher">' + esc(g.teacher) + "</span>" : "") +
            "</button>";
          }).join("") + "</div>" +
          '<a class="next-call-shortcut" href="#golden">' + ico("clock", "ic-inline") + "كل البثوث</a>";
      } else {
        panelHTML =
          (callActive.length > 1 ? '<button type="button" class="next-call-back">' + ico("back", "ic-inline") + "كل البثوث</button>" : "") +
          '<span class="next-broadcast-badge">' + ico("tv", "ic-inline") + (selectedLive ? "يُبث الآن" : "البث القادم") + "</span>" +
          '<p class="next-call-code golden-code level-' + nlv + '">' + codeHTML(esc(selected.code)) + "</p>" +
          '<p class="next-call-meta"><span>' + esc(selected.day) + " " + fmtDate(selected.date) + '</span><span class="next-call-time" dir="ltr">' + esc(goldenTimeRangeEN(selected)) + "</span></p>" +
          (selected.teacher ? '<p class="next-call-teacher">' + esc(selected.teacher) + "</p>" : "") +
          '<p class="next-call-count">' + goldenCountdownHTML(selected, "ad-countdown") + "</p>" +
          joinBtnHTML(selected, nlv) + broadcastShareBtn(selected) +
          '<a class="next-call-shortcut" href="#golden">' + ico("clock", "ic-inline") + "كل البثوث</a>";
      }
      function callBtnHTML(g, withKey) {
        var gt = goldenTimes(g), live = gt ? countdownState(gt.start, gt.end) === "live" : false;
        var isSel = nextCallKey(g) === nextCallKey(selected);
        var expanded = !!window.__nextCallOpen;
        return '<button type="button" class="next-call-btn' + (live ? " is-live" : "") +
          (isSel && window.__nextCallOpen ? " is-selected" : "") + '" aria-expanded="' + (expanded ? "true" : "false") + '"' +
          (withKey ? ' data-next-call-key="' + escAttr(nextCallKey(g)) + '"' : "") +
          ' aria-label="' + escAttr((callActive.length > 1 ? "خيارات البثوث الجاية، أقربها: " : "بث ") + g.code + " " + g.day + " " + goldenStartTimeEN(g.time)) + '">' +
          '<span class="next-call-ring" aria-hidden="true"></span>' +
          '<span class="next-call-icon">' + ico("video") + "</span>" +
          '<span class="next-call-count-badge" aria-hidden="true">' + callActive.length + "</span>" +
           '<span class="next-call-label"><strong>' + (live ? "يُبث الآن" : "البث الجاي") + "</strong></span>" +
        "</button>";
      }
      /* زر اتصال واحد بأقرب بث، والضغط يطلع خيارات البثوث كلها */
      var buttonsHTML = callBtnHTML(nxt, false);
      callBox.hidden = false;
      callBox.className = "next-call" + (nxtLive ? " is-live" : "") + (window.__nextCallOpen ? " open" : "") +
        (callActive.length > 1 ? " has-many" : "");
      callBox.innerHTML =
        '<div class="next-call-panel" role="dialog" aria-label="' + (showOptions ? "خيارات البثوث الجاية" : "تفاصيل البث الجاي") + '">' +
          '<button type="button" class="next-call-close" aria-label="سكّر تفاصيل البث">' + ico("x", "ic-inline") + "</button>" +
          panelHTML +
        "</div>" +
        '<div class="next-call-buttons">' + buttonsHTML + "</div>";
    } else { callBox.hidden = true; callBox.innerHTML = ""; }
    document.getElementById("golden-count").innerHTML = "(" + upcoming + ")";
    var nextBroadcast = active[0] || null;
    var cardHTML = function (g) {
      var isNextBroadcast = !!nextBroadcast && g === nextBroadcast;
      var lv = primaryLevel(g.code);
      var gt = goldenTimes(g), gState = gt ? countdownState(gt.start, gt.end) : (g.date < today ? "ended" : "before");
      var past = gState === "ended", isToday = g.date === today, isLive = gState === "live", isUpcoming = gState === "before";
      var colored = /^#[0-9a-fA-F]{6}$/.test(g.color || "");
      var cardStyle = colored ? ' style="border-inline-start:6px solid ' + g.color + '"' : "";
      var codeStyle = colored ? ' style="color:' + g.color + '"' : "";
      var btnStyle = colored ? ' style="background:' + g.color + '"' : "";
      var gf = function (field) {
        return g._idx != null ? ' data-golden-field="' + field + '" data-golden-index="' + g._idx + '"' : "";
      };
      return '<article data-broadcast-key="' + escAttr(broadcastKey(g)) + '" class="golden-card' + (past ? " past" : "") + (isToday ? " today" : "") + (isLive ? " live" : "") + (isUpcoming ? " upcoming" : "") + (isNextBroadcast ? " is-next-broadcast" : "") + '"' + (past ? "" : cardStyle) + '>' +
        (isNextBroadcast ? '<p class="next-broadcast-flag"><span class="next-broadcast-badge">' + ico("tv", "ic-inline") + (isLive ? "يُبث الآن" : "البث القادم") + "</span></p>" : "") +
        '<p class="golden-meta"><span' + gf("day") + ">" + esc(g.day) + '</span> · <span' + gf("date") + ">" + fmtDate(g.date) + '</span> · <span' + gf("time") + ">" + esc(g.time) + "</span>" +
        (isToday ? ' <span class="today-badge" data-edit-label="todayBadge">' + L("todayBadge", "اليوم") + "</span>" : "") +
        (isLive ? ' <span class="live-badge"><span class="live-dot" aria-hidden="true"></span> بدأ</span>' : "") +
        (past ? ' <span class="past-badge" data-edit-label="pastBadge">' + L("pastBadge", "انتهى") + "</span>" : "") + "</p>" +
        '<div class="golden-row"><span class="golden-code level-' + lv + '"' + codeStyle + gf("code") + ">" + codeHTML(esc(g.code)) + "</span>" +
        joinBtnHTML(g, lv, past ? "" : btnStyle) + broadcastShareBtn(g) + "</div>" +
        '<p class="golden-countdown">' + goldenCountdownHTML(g) + "</p>" +
        (g.teacher ? '<p class="golden-teacher"><span' + gf("teacher") + ">" + esc(g.teacher) + "</span></p>" : "") + "</article>";
    };
    var visibleBroadcasts = all.filter(function (g) { return g.date >= today; });
    box.innerHTML =
      (visibleBroadcasts.length
        ? '<div class="golden-visible-list">' + visibleBroadcasts.map(cardHTML).join("") + "</div>"
        : '<p class="golden-empty">ما فيه بثوث قادمة الحين</p>') +
      (pastBroadcasts.length
        ? '<details class="golden-past-fold"' + (openGoldenPast ? " open" : "") + ">" +
          '<summary class="golden-past-head"><span class="past-exams-title">' +
          '<span class="past-exams-icon ic-wrap ic-gold" aria-hidden="true">' + ico("clock") + "</span>" +
          '<span data-edit-label="pastBroadcasts">' + L("pastBroadcasts", "البثوث الماضية") + "</span>" +
          '<span class="past-exams-badge">ماضية</span></span>' +
          '<span class="golden-day-chevron" aria-hidden="true">▾</span></summary>' +
          '<div class="golden-past-body"><div class="golden-past-list">' +
          pastBroadcasts.map(cardHTML).join("") + "</div></div></details>"
        : "");
  }

  // ---------- إحصائيات محلية للمشرف ----------
  function bumpStat(key) {
    try {
      var st = JSON.parse(localStorage.getItem("thanawi-stats") || "{}");
      st[key] = (st[key] || 0) + 1;
      localStorage.setItem("thanawi-stats", JSON.stringify(st));
    } catch (e) {}
  }

  // ---------- تقييم الامتحان بالنجوم وخيارات عفوية (محلي) ----------
  function examEndsAt(e) {
    var p = e[0].split("-").map(Number), t = e[4].split(":").map(Number);
    var ext = Number((e[5].match(/\d+/) || [0])[0]);
    var hour = t[0] < 7 ? t[0] + 12 : t[0]; // نهاية 1:30 ظهرًا لا فجرًا
    return Date.UTC(p[0], p[1] - 1, p[2], hour - 3, t[1]) + ext * 60000; // توقيت البحرين UTC+3
  }
  function finishedExams() {
    var now = Date.now();
    return examsData().filter(function (e) { return examEndsAt(e) <= now; }).slice().reverse();
  }
  function examStartsAt(e) {
    var p = e[0].split("-").map(Number), t = e[3].split(":").map(Number);
    var hour = t[0] < 7 ? t[0] + 12 : t[0]; // بداية 12:00 ظهرًا كما هي
    return Date.UTC(p[0], p[1] - 1, p[2], hour - 3, t[1]); // توقيت البحرين UTC+3
  }
  // يفتح التقييم في منتصف وقت الامتحان (بين البداية والنهاية مع التمديد) لأن فيه طلاب يخلصون قبل الوقت
  function examVoteOpensAt(e) { return examStartsAt(e) + (examEndsAt(e) - examStartsAt(e)) / 2; }
  // مواد التقييم: امتحانات اليوم التي وصلت لمنتصف وقتها
  function voteExamsForDay(iso, now) {
    var t = now == null ? Date.now() : now;
    return examsData().filter(function (e) {
      return e[0] === iso && e[2] && !/^\d+:\d+$/.test(e[2]) && examVoteOpensAt(e) <= t;
    });
  }
  // حارس الإعلان نفسه: لا يظهر قبل منتصف امتحان المادة (مع التمديد)
  // ولا بعد نهاية يومها بتوقيت البحرين. المعاينة وحدها مستثناة للتجربة.
  function isVoteExamOpenNow(e, now) {
    var t = now == null ? Date.now() : now;
    return !!e && e[0] === bahrainTodayISO(t) && e[2] &&
      !/^\d+:\d+$/.test(e[2]) && examVoteOpensAt(e) <= t;
  }
  // أقرب منتصف امتحان اليوم لم يفتح تقييمه بعد (للتحديث التلقائي عنده)
  function nextVoteOpenAt(iso, now) {
    var t = now == null ? Date.now() : now;
    var starts = examsData().filter(function (e) { return e[0] === iso && e[2]; })
      .map(examVoteOpensAt).filter(function (x) { return x > t; }).sort(function (a, b) { return a - b; });
    return starts.length ? starts[0] : null;
  }
  function nextExamDay(iso) {
    var days = examsData().filter(function (e) { return e[0] > iso && e[2] && !/^\d+:\d+$/.test(e[2]); })
      .map(function (e) { return e[0]; }).sort();
    if (!days.length) return null;
    var first = examsData().filter(function (e) { return e[0] === days[0]; })[0];
    return { date: days[0], day: first ? first[1] : "" };
  }
  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function voteKey(e) { return e[0] + "|" + e[2]; }
  // ---------- تنبيه التقييم عند دخول الموقع + اختصار التبويب ----------
  // الطلب يظهر أول ما يدخل الطالب الموقع إذا فيه امتحان اليوم تقييمه فتح
  // (من منتصف الوقت) وما قيّم بعد. «بقيّم» يودّيه لمكان التقييم، وإذا
  // ضغط «بعدين» يرجع الإعلان كل ما يدخل الموقع لين يقيّم، وبعد التقييم
  // ما يطلع له مرة ثانية ذاك اليوم.
  function myVotes() {
    // المعاينة تحفظ على الجهاز بمفتاح منفصل عشان ما تلوّث صوت الامتحان الحقيقي
    return loadJSON(votePreviewMode ? "thanawi-vote-preview-votes" : "thanawi-votes", {});
  }
  function hasVotedExam(key) {
    return !!(myVotes()[key] ||
      (typeof votedRemote !== "undefined" && votedRemote && votedRemote[key]));
  }
  // المعاينة لها مفتاح «شاف الطلب» منفصل، عشان «بعدين»/التقييم فيها ما
  // يمنع إعلان الامتحان الحقيقي باجر على نفس الجهاز
  function votePromptSeenKey() {
    return votePreviewMode ? "thanawi-vote-preview-prompt-seen" : "thanawi-vote-prompt-seen";
  }
  function votePromptSeen() { return loadJSON(votePromptSeenKey(), {}); }
  function markVotePromptSeen(keys) {
    var seen = votePromptSeen();
    (Array.isArray(keys) ? keys : [keys]).forEach(function (key) { if (key) seen[key] = 1; });
    try { localStorage.setItem(votePromptSeenKey(), JSON.stringify(seen)); } catch (e) {}
  }
  // «بعدين»: يسكّر الإعلان لهذا الدخول بس، ويرجع يطلع كل ما يدخل
  // الموقع مرة ثانية لين يقيّم
  var votePromptDismissedThisEntry = false, votePromptDismissedAt = 0;
  function dismissVotePromptLater(ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    var box = document.getElementById("vote-prompt");
    votePromptDismissedThisEntry = true;
    votePromptDismissedAt = Date.now();
    if (box) box.hidden = true;
    // «بعدين» يسكّر الإعلان بس وما يفتح أي مادة: إذا المادة كانت
    // مفتوحة تلقائيًا من رابط ?subject= ورا الإعلان، تتسكّر معه
    // عشان ما تبين كأن «بعدين» هو اللي فتحها
    if (currentSubjectFromUrl) {
      var dialog = document.getElementById("subject-dialog");
      if (dialog) dialog.hidden = true;
      cleanupSubjectRating();
      currentSubjectFromUrl = false;
      try {
        var url = new URL(location.href);
        url.searchParams.delete("subject");
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {}
    }
  }
  // امتحان المادة المفتوح تقييمه اليوم إن وجد
  function openVoteExamForSubject(code, now) {
    var list = voteExamsForDay(bahrainTodayISO(now), now);
    for (var i = 0; i < list.length; i++) if (list[i][2] === code) return list[i];
    return null;
  }
  // هل نطلب التقييم من الطالب الحين لهذه المادة؟
  // قيّم أي امتحان اليوم وخلّص: النافذة ما ترجع له مرة ثانية أبدًا ذاك
  // اليوم، ويروح بنفسه من اختصار التبويب لباقي المواد
  function votedAnyOpenExam() {
    return openVoteExams().some(function (e) { return hasVotedExam(voteKey(e)); });
  }
  function shouldPromptVote(code, now) {
    if (votesClosed || votedAnyOpenExam()) return null;
    var exam = openVoteExamForSubject(code, now);
    if (!exam) return null;
    var key = voteKey(exam);
    if (hasVotedExam(key) || votePromptDismissedThisEntry) return null;
    return exam;
  }
  function goToVote(key) {
    var prompt = document.getElementById("vote-prompt");
    if (prompt) prompt.hidden = true;
    var dialog = document.getElementById("subject-dialog");
    if (dialog) dialog.hidden = true;
    cleanupSubjectRating();
    initVote();
    var sel = document.getElementById("vote-exam");
    if (sel && key && Array.prototype.some.call(sel.options, function (o) { return o.value === key; })) {
      sel.value = key;
      fillVoteForm();
    }
    if (window.ThanawiSideMenu) ThanawiSideMenu.show("vote");
    var section = document.getElementById("vote");
    if (section && !section.hidden) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      var firstStar = document.getElementById("star-5");
      if (firstStar) setTimeout(function () { firstStar.focus({ preventScroll: true }); }, 450);
    }
  }
  // معاينة شكل التنبيه والاختصار قبل ما يفتح أي تقييم: ?vote-preview
  // نفس سلوك الحقيقي: «بعدين» يرجّع الإعلان كل دخول لين يقيّم،
  // بس الحفظ محلي بمفاتيح منفصلة ما تلوّث صوت الامتحان الحقيقي
  var votePreviewMode = typeof location !== "undefined" && /[?&]vote-preview\b/.test(location.search || "");
  var votesClosed = false, voteTodayCount = 0;
  function nextUpcomingExam() {
    var today = bahrainTodayISO();
    var list = examsData().filter(function (e) {
      return e[0] >= today && e[2] && !/^\d+:\d+$/.test(e[2]);
    }).sort(function (a, b) { return examStartsAt(a) - examStartsAt(b); });
    return list[0] || null;
  }
  // معاينة الشكل: 3 مواد من أقرب يوم امتحانات عشان يبين إن التقييم مو محصور بمادة وحدة
  function previewVoteExams() {
    var today = bahrainTodayISO();
    var list = examsData().filter(function (e) {
      return e[0] >= today && e[2] && !/^\d+:\d+$/.test(e[2]);
    }).sort(function (a, b) { return examStartsAt(a) - examStartsAt(b); });
    if (!list.length) return [];
    var day = list[0][0], seen = {}, out = [];
    list.forEach(function (e) {
      if (e[0] === day && !seen[e[2]] && out.length < 3) { seen[e[2]] = 1; out.push(e); }
    });
    return out;
  }
  // كل امتحانات اليوم المفتوح تقييمها (أو مواد المعاينة)
  function openVoteExams() {
    return votePreviewMode ? previewVoteExams() : voteExamsForDay(bahrainTodayISO());
  }
  var votePromptKey = "", voteEntryPromptShown = false, votePromptDay = "";
  function maybePromptVoteForSubject(code) {
    var exam = shouldPromptVote(code);
    if (!exam) return;
    showVotePrompt(exam, true);
  }
  function showVotePrompt(exam, markSeen) {
    var box = document.getElementById("vote-prompt");
    if (!box) return;
    // ما تظهر النافذة إذا قيّم أي امتحان اليوم وخلّص، أو ضغط «بعدين»
    // في هذا الدخول — وترجع في الدخول الجاي لين يقيّم
    var pending = openVoteExams().filter(function (e) {
      return !hasVotedExam(voteKey(e)) && (votePreviewMode || isVoteExamOpenNow(e));
    });
    if (votesClosed || !pending.length || votedAnyOpenExam() || votePromptDismissedThisEntry) { box.hidden = true; return; }
    if (!exam || hasVotedExam(voteKey(exam)) || (!votePreviewMode && !isVoteExamOpenNow(exam))) exam = pending[0];
    if (!exam) { box.hidden = true; return; }
    votePromptKey = voteKey(exam);
    updateVotePromptTitle(exam);
    var rateLabel = L("votePromptRate", "بقيّم");
    if (rateLabel === "يقيّم الحين" || rateLabel === "يقيم الحين") rateLabel = "بقيّم";
    document.getElementById("vote-prompt-rate").textContent = rateLabel;
    var laterLabel = L("votePromptLater", "بعدين");
    if (laterLabel === "لاحقًا" || laterLabel === "لاحقا") laterLabel = "بعدين";
    document.getElementById("vote-prompt-later").textContent = laterLabel;
    // شرائح كل امتحانات اليوم المفتوحة: الطالب يقدر يقيّم كل وحدة على حدة،
    // وكل شريحة توري متوسط نجوم مادتها من 5 نفس الفنادق
    subscribeVoteAverages(openVoteExams());
    renderVotePromptChips();
    if (!box.dataset.bound) {
      box.dataset.bound = "1";
      // الانتقال لمكان التقييم فقط عند ضغط «بقيّم»، مو عند اختيار المادة
      document.getElementById("vote-prompt-rate").addEventListener("click", function () {
        votePromptDismissedThisEntry = true; // يرجع الدخول الجاي إذا ما قيّم
        goToVote(votePromptKey);
      });
      document.getElementById("vote-prompt-later").addEventListener("click", dismissVotePromptLater);
      box.addEventListener("click", function (ev) { if (ev.target === box) dismissVotePromptLater(ev); });
      // ضغطة «بعدين» ما تمر للي تحت الإعلان وتفتح مادة بالغلط
      document.addEventListener("click", function (ev) {
        if (!votePromptDismissedAt || Date.now() - votePromptDismissedAt > 500) return;
        if (ev.target.closest && ev.target.closest("[data-open-subject], [data-code]")) {
          ev.preventDefault(); ev.stopPropagation();
        }
      }, true);
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !box.hidden) { ev.stopPropagation(); dismissVotePromptLater(); }
      }, true);
    }
    box.hidden = false;
    document.getElementById("vote-prompt-rate").focus();
  }
  // شارة الاختصار: عدد امتحانات اليوم المفتوحة اللي ما قيّمها الطالب بعد
  function updateVoteShortcut() {
    var badges = document.querySelectorAll(".nav-vote-badge");
    if (!badges.length) return;
    var pending = votesClosed ? 0 : openVoteExams()
      .filter(function (e) { return !hasVotedExam(voteKey(e)); }).length;
    badges.forEach(function (badge) {
      badge.hidden = !pending;
      badge.textContent = pending;
    });
  }
  function bindVoteShortcut() {
    var link = document.getElementById("nav-vote-shortcut");
    if (!link || link.dataset.bound) return;
    link.dataset.bound = "1";
    link.addEventListener("click", function (ev) {
      ev.preventDefault();
      var open = openVoteExams();
      var firstPending = open.filter(function (e) { return !hasVotedExam(voteKey(e)); })[0];
      goToVote(voteKey(firstPending || open[0] || { 0: "", 2: "" }));
    });
  }
  function starsText(n) {
    n = Math.max(0, Math.min(5, Number(n) || 0));
    return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  }
  // متوسط التقييم كنجوم من 5 نفس الفنادق: نجوم ذهبية ممتلئة بنسبة المتوسط
  // (ممتلئة/نصف/فارغة) مع الرقم وعدد المقيّمين، من أصوات Firestore الحقيقية
  function hotelStarsHTML(avg, count, small) {
    avg = Math.max(0, Math.min(5, Number(avg) || 0));
    count = Number(count) || 0;
    var pct = (avg / 5 * 100).toFixed(1);
    var stars = '<span class="hotel-stars' + (small ? " small" : "") + '" dir="ltr" role="img" aria-label="' +
      (count ? avg.toFixed(1) + " من 5" : "بدون تقييم") + '">' +
      '<span class="hotel-stars-empty" aria-hidden="true">★★★★★</span>' +
      '<span class="hotel-stars-fill" aria-hidden="true" style="width:' + pct + '%">★★★★★</span></span>';
    // شرائح النافذة (small): بس النجوم، بلا «من 5 (مقيّم)»
    if (!count || small) return stars;
    return stars + ' <b class="hotel-stars-num" dir="ltr">' + avg.toFixed(1) + '</b> من 5' +
      ' <span class="hotel-stars-count">(' + count + (count === 1 ? " مقيّم" : " مقيّمين") + ")</span>";
  }
  // زر التقييم في نافذة المادة: «تقييم الامتحان» ومتوسط نجومه بس، بلا «من 5»
  function subjectRatingButtonHTML(avg, count, loading) {
    avg = Math.max(0, Math.min(5, Number(avg) || 0));
    count = Number(count) || 0;
    return "<span>" + esc(L("subjectExamRatingBtn", "تقييم الامتحان")) + "</span> " +
      hotelStarsHTML(avg, count, true) + " " +
      (loading ? '<span class="subject-rating-btn-avg">…</span>'
        : count ? '<span class="subject-rating-btn-avg"><b class="hotel-stars-num" dir="ltr">' +
            avg.toFixed(1) + "</b></span>"
        : '<span class="subject-rating-btn-avg">بدون تقييم</span>');
  }
  // متوسط نجوم كل امتحان مفتوح اليوم (لشرائح النافذة ومكان التقييم)
  var voteAvgCache = {}, voteAvgUnsubs = {};
  function subscribeVoteAverages(exams) {
    if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
    var wanted = {};
    (exams || []).forEach(function (e) { wanted[voteKey(e)] = 1; });
    Object.keys(voteAvgUnsubs).forEach(function (key) {
      if (!wanted[key]) { voteAvgUnsubs[key](); delete voteAvgUnsubs[key]; }
    });
    Object.keys(wanted).forEach(function (key) {
      if (voteAvgUnsubs[key]) return;
      voteAvgUnsubs[key] = ThanawiDB.subscribeVotes(key, function (list) {
        var st = voteStats(list, []);
        voteAvgCache[key] = { avg: st.avgStars, count: st.starsCount };
        var prompt = document.getElementById("vote-prompt");
        if (prompt && !prompt.hidden) renderVotePromptChips();
        var sel = document.getElementById("vote-exam");
        if (sel && sel.value === key) renderVoteStats();
      }, function () {});
    });
  }
  function updateVotePromptTitle(exam) {
    var title = document.getElementById("vote-prompt-title");
    if (title && exam) {
      var t = L("votePromptTitle", "اختار مادتك وخبرنا شصار وياك");
      if (t === "خبرنا شصار وياك") t = "اختار مادتك وخبرنا شصار وياك";
      // المعاينة للتجربة بس، وتتميّز عن إعلان الطلاب الحقيقي
      title.textContent = votePreviewMode ? t + " (معاينة)" : t;
    }
  }
  // اختيار المادة داخل النافذة يبدّل المادة المختارة بس، دون أي انتقال
  function selectVotePromptExam(key) {
    var exam = openVoteExams().filter(function (e) { return voteKey(e) === key; })[0];
    if (!exam) return;
    votePromptKey = key;
    updateVotePromptTitle(exam);
    renderVotePromptChips();
  }
  function renderVotePromptChips() {
    var chipsBox = document.getElementById("vote-prompt-exams");
    if (!chipsBox) return;
    chipsBox.innerHTML = openVoteExams().map(function (e) {
      var k = voteKey(e), done = hasVotedExam(k);
      var cached = voteAvgCache[k];
      if (votePreviewMode && myVotes()[k]) {
        var pst = voteStats([myVotes()[k]], []);
        cached = { avg: pst.avgStars, count: pst.starsCount };
      }
      var avgLine = cached
        ? hotelStarsHTML(cached.avg, cached.count, true)
        : hotelStarsHTML(0, 0, true);
      return '<button type="button" class="vote-prompt-chip level-' + primaryLevel(e[2]) +
        (k === votePromptKey ? " current" : "") + (done ? " done" : "") +
        '" aria-pressed="' + (k === votePromptKey) + '" data-vote-key="' + k + '">' +
        '<span class="vote-prompt-chip-code">' + (done ? "✓ " : "") + codeText(e[2]) + "</span>" +
        '<span class="vote-prompt-chip-avg">' + avgLine + "</span></button>";
    }).join("");
    Array.prototype.forEach.call(chipsBox.querySelectorAll("[data-vote-key]"), function (chip) {
      chip.addEventListener("click", function () { selectVotePromptExam(chip.getAttribute("data-vote-key")); });
    });
  }
  function renderVoteResult() {
    var sel = document.getElementById("vote-exam");
    var box = document.getElementById("vote-result");
    if (!sel || !box) return;
    var votes = myVotes();
    var mine = votes[sel.value];
    if (!mine) { box.innerHTML = ""; return; }
    var parts = [];
    if (mine.stars) parts.push('<span class="vote-stars-shown" dir="ltr">' + starsText(mine.stars) + "</span>");
    var savedMood = mine.mood || (mine.moods && mine.moods[0]);
    if (savedMood) parts.push(String(savedMood.label || savedMood).replace(/</g, "&lt;"));
    // تقييمات قديمة بالشكل السابق تظهر كما هي
    [mine.difficultyLabel, mine.timeLabel, mine.lessonsLabel].forEach(function (x) { if (x) parts.push(x); });
    box.innerHTML = '<p class="ok">' + L("voteDone", "وصل تقييمك ✅ يعطيك العافية") + "</p>" +
      "<p>" + L("voteMine", "تقييمك") + ": " + parts.join(" · ") +
      (mine.comment ? "<br>💬 " + String(mine.comment).replace(/</g, "&lt;") : "") + "</p>";
  }
  // نتائج التقييم للكل: نسبة كل خيار من مجموع الأصوات (المجموع 100%)
  // الأصوات الحالية محلية على الجهاز؛ عند ربط قاعدة بيانات تُجمع بنفس الشكل
  function voteStats(list, optionValues) {
    var counts = optionValues.map(function () { return 0; });
    var starsSum = 0, starsCount = 0;
    list.forEach(function (v) {
      if (!v) return;
      var m = v.mood || (v.moods && v.moods[0]);
      var val = m ? (m.value || m) : "";
      var i = optionValues.indexOf(val);
      if (i >= 0) counts[i]++;
      if (Number(v.stars) > 0) { starsSum += Number(v.stars); starsCount++; }
    });
    var moodTotal = counts.reduce(function (s, c) { return s + c; }, 0);
    var pcts = counts.map(function () { return 0; });
    if (moodTotal > 0) {
      var raw = counts.map(function (c) { return c * 100 / moodTotal; });
      pcts = raw.map(function (r) { return Math.floor(r); });
      var rest = 100 - pcts.reduce(function (s, x) { return s + x; }, 0);
      raw.map(function (r, i) { return [r - Math.floor(r), i]; })
        .sort(function (x, y) { return y[0] - x[0]; })
        .slice(0, rest).forEach(function (pair) { pcts[pair[1]]++; });
    }
    return { counts: counts, pcts: pcts, moodTotal: moodTotal,
      total: list.length, starsCount: starsCount,
      avgStars: starsCount ? starsSum / starsCount : 0 };
  }
  // ---------- تقييم المادة داخل نافذتها: مختصر + كل التعليقات ----------
  // التصويت والتعليقات محفوظة في Firestore وما تنمسح لما يتقفل
  // التصويت والتعليقات (نهاية يوم الامتحان أو إغلاق الأدمن)؛ بس
  // الجديد يتقفل، والمحفوظ يبقى يطلع للطالب لما يدخل على المادة.
  function subjectRatingExamsFor(code, now) {
    var t = now == null ? Date.now() : now;
    // التقييمات الحقيقية المحفوظة تطلع دائمًا، حتى في رابط المعاينة:
    // المعاينة للتجربة في التصويت بس، وما تخفي أصوات الطلاب الحقيقية
    var real = examsData().filter(function (e) {
      return e[2] === code && examVoteOpensAt(e) <= t;
    });
    if (!votePreviewMode || real.length) return real;
    return previewVoteExams().filter(function (e) { return e[2] === code; });
  }
  var subjectRatingUnsubs = [], subjectRatingData = {}, subjectRatingExams = [];
  function cleanupSubjectRating() {
    subjectRatingUnsubs.forEach(function (u) { try { u(); } catch (e) {} });
    subjectRatingUnsubs = []; subjectRatingData = {}; subjectRatingExams = [];
  }
  function mountSubjectRating(code) {
    cleanupSubjectRating();
    var box = document.getElementById("subject-rating");
    if (!box) return;
    subjectRatingExams = subjectRatingExamsFor(code);
    if (!subjectRatingExams.length) { box.remove(); return; }
    subjectRatingExams.forEach(function (e) {
      var key = voteKey(e);
      subjectRatingData[key] = { votes: null, comments: null, reactions: [], emoji: [] };
      // صوت المعاينة المحلي احتياط للشكل بس إذا ما فيه أصوات حقيقية
      // بعد؛ الأصوات والتعليقات الحقيقية من Firestore هي اللي تطلع
      var previewMine = votePreviewMode ? myVotes()[key] : null;
      var previewVotes = previewMine ? [{ stars: previewMine.stars,
        mood: previewMine.mood && (previewMine.mood.value || previewMine.mood) }] : [];
      var previewComments = previewMine && previewMine.comment ? [Object.assign({
        id: "preview__" + key, uid: "preview-me", comment: previewMine.comment,
        stars: previewMine.stars,
        mood: previewMine.mood && (previewMine.mood.value || previewMine.mood),
        createdAt: { seconds: Math.floor(Date.parse(previewMine.at || new Date().toISOString()) / 1000) }
      }, myAccountIdentity())] : [];
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
        subjectRatingData[key].votes = previewVotes;
        subjectRatingData[key].comments = previewComments;
        return;
      }
      subjectRatingUnsubs.push(
        ThanawiDB.subscribeVotes(key, function (list) {
          if (subjectRatingData[key]) {
            subjectRatingData[key].votes = list.length ? list : previewVotes;
            renderSubjectRating();
          }
        }, function () {
          if (subjectRatingData[key]) { subjectRatingData[key].votes = previewVotes; renderSubjectRating(); }
        }),
        ThanawiDB.subscribeComments(key, function (list) {
          if (subjectRatingData[key]) {
            subjectRatingData[key].comments = list.length ? list : previewComments;
            renderSubjectRating();
          }
        }, function () {
          if (subjectRatingData[key]) { subjectRatingData[key].comments = previewComments; renderSubjectRating(); }
        }),
        ThanawiDB.subscribeReactions(key, function (list) {
          if (subjectRatingData[key]) { subjectRatingData[key].reactions = list; renderSubjectRating(); }
        }, function () {}),
        ThanawiDB.subscribeEmojiReactions(key, function (list) {
          if (subjectRatingData[key]) { subjectRatingData[key].emoji = list; renderSubjectRating(); }
        }, function () {})
      );
    });
    renderSubjectRating();
  }
  function syncSubjectRatingVisibility() {
    var box = document.getElementById("subject-rating");
    if (box) box.hidden = !subjectRatingOpen;
  }
  function renderSubjectRating() {
    var box = document.getElementById("subject-rating");
    if (!box || !subjectRatingExams.length) return;
    var moodInputs = Array.prototype.slice.call(
      document.querySelectorAll('#vote-form input[name="mood"]'));
    var moodValues = moodInputs.map(function (i) { return i.value; });
    var totalComments = 0;
    // متوسط النجوم على زر «تقييم الامتحان» نفسه، من كل امتحانات المادة
    var btnStarsSum = 0, btnStarsCount = 0, btnLoading = false;
    subjectRatingExams.forEach(function (e) {
      var d = subjectRatingData[voteKey(e)] || {};
      if (d.votes == null) { btnLoading = true; return; }
      var s = voteStats(d.votes, moodValues);
      btnStarsSum += s.avgStars * s.starsCount;
      btnStarsCount += s.starsCount;
    });
    var ratingToggle = document.getElementById("subject-rating-toggle");
    if (ratingToggle) {
      ratingToggle.innerHTML = subjectRatingButtonHTML(
        btnStarsCount ? btnStarsSum / btnStarsCount : 0,
        btnStarsCount, btnLoading && !btnStarsCount);
    }
    box.innerHTML = subjectRatingExams.map(function (e) {
      var key = voteKey(e), data = subjectRatingData[key] || {};
      var head = '<h3 class="subject-rating-title">⭐ ' +
        esc(L("subjectRatingTitle", "تقييم الامتحان")) +
        ' <span class="subject-rating-date">' + esc(e[1]) + " " + fmtDate(e[0]) + "</span></h3>";
      if (data.votes == null || data.comments == null) {
        return '<div class="subject-rating-exam"><div class="subject-rating-content-wrap"' +
          (subjectRatingOpen ? "" : " hidden") + ">" + head +
          '<p class="subject-rating-loading">جاري تحميل التقييم والتعليقات…</p></div></div>';
      }
      var st = voteStats(data.votes, moodValues);
      var summary = '<div class="subject-rating-summary">' +
        hotelStarsHTML(st.avgStars, st.starsCount, false) +
        (st.total ? ' <span class="subject-rating-votes">' + st.total +
          (st.total === 1 ? " صوت" : " أصوات") + "</span>"
          : ' <span class="subject-rating-votes">ما فيه تقييمات للحين</span>') +
        "</div>";
      var moods = moodValues.map(function (v, i) {
        if (!st.counts[i]) return "";
        return '<span class="subject-rating-mood">' + esc(moodLabel(v)) +
          ' <b dir="ltr">' + st.pcts[i] + "%</b></span>";
      }).join("");
      if (moods) summary += '<div class="subject-rating-moods">' + moods + "</div>";
      summary += ratersHTML(data.votes);
      var dayEnded = e[0] < bahrainTodayISO();
      var closedNote = "";
      if (dayEnded || votesClosed || commentsClosed) {
        closedNote = '<p class="subject-rating-closed">🔒 ' + esc(
          dayEnded || (votesClosed && commentsClosed)
            ? "التصويت والتعليقات مسكّرة، والتقييم والتعليقات محفوظة"
            : votesClosed ? "التصويت مسكّر الحين، والتقييم محفوظ"
            : "التعليقات مسكّرة الحين، والتعليقات محفوظة") + "</p>";
      }
      var likeCounts = {}, emojiCounts = {}, latestEmoji = {};
      (data.reactions || []).forEach(function (r) {
        if (!r || !r.commentId) return;
        likeCounts[r.commentId] = likeCounts[r.commentId] || { like: 0, dislike: 0 };
        if (r.reaction === "like") likeCounts[r.commentId].like++;
        else if (r.reaction === "dislike") likeCounts[r.commentId].dislike++;
      });
      (data.emoji || []).forEach(function (r) {
        if (!r || !r.commentId || !r.emoji || !r.uid) return;
        var k = r.commentId + "__" + r.uid;
        var t = (r.updatedAt && r.updatedAt.seconds) || (r.createdAt && r.createdAt.seconds) || 0;
        if (!latestEmoji[k] || t >= latestEmoji[k].t) latestEmoji[k] = { r: r, t: t };
      });
      Object.keys(latestEmoji).forEach(function (k) {
        var r = latestEmoji[k].r;
        emojiCounts[r.commentId] = emojiCounts[r.commentId] || {};
        emojiCounts[r.commentId][r.emoji] = (emojiCounts[r.commentId][r.emoji] || 0) + 1;
      });
      var comments = (data.comments || []).slice().sort(function (x, y) {
        var tx = x.createdAt && x.createdAt.seconds ? x.createdAt.seconds : 0;
        var ty = y.createdAt && y.createdAt.seconds ? y.createdAt.seconds : 0;
        return ty - tx;
      });
      totalComments += comments.length;
      var commentsHTML = '<h4 class="subject-rating-comments-title">💬 ' +
        esc(L("subjectRatingComments", "كل التعليقات")) +
        ' <span class="vote-comments-count">' + comments.length + "</span></h4>";
      if (!comments.length) {
        commentsHTML += '<p class="vote-comments-none">ما فيه تعليقات للحين</p>';
      } else {
        commentsHTML += '<div class="subject-rating-comments">' + comments.map(function (c) {
          var mood = moodLabel(c.mood);
          var cnt = likeCounts[c.id] || { like: 0, dislike: 0 };
          var emMap = emojiCounts[c.id] || {};
          var chips = Object.keys(emMap).sort(function (a, b) { return emMap[b] - emMap[a]; })
            .map(function (em) {
              return '<span class="emoji-chip">' + esc(em) + " <b>" + emMap[em] + "</b></span>";
            }).join("");
          var actions = (cnt.like || cnt.dislike || chips)
            ? '<div class="vote-comment-actions"><span class="subject-rating-react">👍 <b>' +
              cnt.like + '</b></span><span class="subject-rating-react">👎 <b>' +
              cnt.dislike + "</b></span>" + chips + "</div>" : "";
          return '<article class="vote-comment">' +
            '<div class="vote-comment-head">' + commentIdentityHTML(c) +
            (c.stars ? '<span class="vote-stars-shown" dir="ltr">' + starsText(c.stars) + "</span>" : "") +
            (mood ? '<span class="vote-comment-mood">' + esc(mood) + "</span>" : "") +
            '<span class="vote-comment-time">' + esc(commentTime(c.createdAt)) + "</span></div>" +
            '<p class="vote-comment-text">' + esc(c.comment) + "</p>" + actions + "</article>";
        }).join("") + "</div>";
      }
      var commentsSymbol = '<div class="subject-comments-symbol-row">' +
        '<button type="button" class="subject-comments-symbol-toggle' +
        (subjectCommentsOpen ? " is-open" : "") +
        '" aria-expanded="' + subjectCommentsOpen +
        '" aria-label="' + escAttr(L("subjectCommentsBtn", "التعليقات")) +
        '" title="' + escAttr(L("subjectCommentsBtn", "التعليقات")) + '">💬' +
        (comments.length ? ' <span class="vote-comments-count">' + comments.length + "</span>" : "") +
        "</button></div>";
      return '<div class="subject-rating-exam">' +
        '<div class="subject-rating-content-wrap"' + (subjectRatingOpen ? "" : " hidden") + ">" +
        head + summary + closedNote + commentsSymbol +
        '<div class="subject-comments-wrap"' + (subjectCommentsOpen ? "" : " hidden") + ">" +
        commentsHTML + "</div></div></div>";
    }).join("");
    Array.prototype.forEach.call(
      box.querySelectorAll(".subject-comments-symbol-toggle"),
      function (btn) {
        btn.addEventListener("click", function () {
          subjectCommentsOpen = !subjectCommentsOpen;
          Array.prototype.forEach.call(
            box.querySelectorAll(".subject-comments-wrap"),
            function (w) { w.hidden = !subjectCommentsOpen; });
          Array.prototype.forEach.call(
            box.querySelectorAll(".subject-comments-symbol-toggle"),
            function (b) {
              b.setAttribute("aria-expanded", String(subjectCommentsOpen));
              b.classList.toggle("is-open", subjectCommentsOpen);
            });
        });
      });
    syncSubjectRatingVisibility();
  }
  var remoteVotes = null, remoteVotesKey = "", unsubRemoteVotes = null;
  var remoteComments = null, remoteReactions = null, remoteEmojiReactions = null;
  var openEmojiFor = ""; // تعليق لوحة إيموجي التفاعل المفتوحة حاليًا
  var commentsOpen = false;
  var commentsClosed = false, googleAdmin = false, adminUiState = "";
  function adminModeOn() {
    try { return sessionStorage.getItem("mlakhasat-admin-session") === "1"; } catch (e) { return false; }
  }
  function canModerateComments() { return adminModeOn() && (googleAdmin || votePreviewMode); }
  // المعاينة: إيقاف التعليقات/التقييمات محلي على الجهاز بس، عشان التجربة
  // ما توقف شي على الطلاب الحقيقيين
  function previewVoteSettings() { return loadJSON("thanawi-vote-preview-settings", {}); }
  function savePreviewVoteSettings(patch) {
    var next = Object.assign({}, previewVoteSettings(), patch);
    try { localStorage.setItem("thanawi-vote-preview-settings", JSON.stringify(next)); } catch (e) {}
    return next;
  }

  // قائمة حظر كلمات التعليقات: بداية جاهزة من db.js ما تظهر للطلاب،
  // والأدمن يضيف/يحذف منها من شريط المشرف وتنعكس على الكل عبر Firestore.
  // في المعاينة تنحفظ محليًا على الجهاز بس مثل باقي أدوات التجربة.
  var blockedWords = (typeof ThanawiDB !== "undefined" && ThanawiDB.defaultBlockedWords)
    ? ThanawiDB.defaultBlockedWords.slice() : [];
  var blockedWordsUiState = "";
  function commentBlocked(text) {
    return !!(text && typeof ThanawiDB !== "undefined" && ThanawiDB.containsBlockedWord &&
      ThanawiDB.containsBlockedWord(text, blockedWords));
  }
  function saveBlockedWords(words) {
    var prev = blockedWords.slice();
    blockedWords = words.slice();
    blockedWordsUiState = "";
    if (votePreviewMode) {
      savePreviewVoteSettings({
        blockedWords: blockedWords,
        blockedWordsVersion: (typeof ThanawiDB !== "undefined" &&
          ThanawiDB.blockedWordsVersion) || 2
      });
      updateCommentsAdminBar();
      return Promise.resolve();
    }
    return ThanawiDB.setBlockedWords(blockedWords).then(updateCommentsAdminBar)
      .catch(function (e) {
        blockedWords = prev; blockedWordsUiState = ""; updateCommentsAdminBar();
        throw e;
      });
  }
  function renderBlockedWordsAdmin() {
    var list = document.getElementById("vote-blocked-words-list");
    var input = document.getElementById("vote-blocked-word-input");
    var addBtn = document.getElementById("vote-blocked-word-add");
    if (!list || !input || !addBtn) return;
    var canEdit = canModerateComments();
    input.disabled = !canEdit;
    addBtn.disabled = !canEdit;
    var state = (canEdit ? "1" : "0") + "|" + blockedWords.join("\u0001");
    if (state !== blockedWordsUiState) {
      blockedWordsUiState = state;
      list.innerHTML = blockedWords.length
        ? blockedWords.map(function (w, i) {
            return '<span class="vote-blocked-word">' + esc(w) +
              '<button type="button" data-remove-blocked="' + i + '"' +
              (canEdit ? "" : " disabled") + ' aria-label="احذف الكلمة">×</button></span>';
          }).join("")
        : '<span class="vote-comments-admin-note">ما فيه كلمات محظورة</span>';
      list.querySelectorAll("[data-remove-blocked]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var next = blockedWords.slice();
          next.splice(Number(btn.getAttribute("data-remove-blocked")), 1);
          btn.disabled = true;
          saveBlockedWords(next).catch(function () {
            blockedWordsUiState = ""; updateCommentsAdminBar();
            window.alert("ما انحذفت الكلمة — تأكد أنك داخل بحساب Google حق الأدمن");
          });
        });
      });
    }
    if (!addBtn.dataset.bound) {
      addBtn.dataset.bound = "1";
      function addWord() {
        var word = input.value.trim().slice(0, 40);
        if (!word) return;
        if (blockedWords.indexOf(word) >= 0) { input.value = ""; return; }
        addBtn.disabled = true;
        saveBlockedWords(blockedWords.concat(word)).then(function () {
          input.value = "";
        }).catch(function () {
          blockedWordsUiState = ""; updateCommentsAdminBar();
          window.alert("ما انضافت الكلمة — تأكد أنك داخل بحساب Google حق الأدمن");
        });
      }
      addBtn.addEventListener("click", addWord);
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") { ev.preventDefault(); addWord(); }
      });
    }
  }
  // شريط الأدمن: إيقاف/فتح التعليقات والتقييمات في أي وقت، وحذف أي
  // تعليق أو تقييم. يظهر في وضع المشرف، ويشتغل بعد دخول Google، وينعكس
  // على كل الطلاب عبر Firestore. في المعاينة يشتغل محليًا على الجهاز بس.
  function updateCommentsAdminBar() {
    var bar = document.getElementById("vote-comments-admin");
    var btn = document.getElementById("vote-comments-close-btn");
    var votesBtn = document.getElementById("vote-ratings-close-btn");
    var note = document.getElementById("vote-comments-admin-note");
    var closedNote = document.getElementById("vote-comments-closed-note");
    var votesClosedNote = document.getElementById("vote-closed-note");
    var ta = document.getElementById("vote-comment");
    if (closedNote) {
      closedNote.hidden = !commentsClosed;
      closedNote.textContent = L("voteCommentsClosed", "🔒 التعليقات مسكّرة الحين من الأدمن");
    }
    if (votesClosedNote) votesClosedNote.hidden = !votesClosed || !voteTodayCount;
    var emojiBtn = document.getElementById("emoji-btn");
    if (emojiBtn) {
      emojiBtn.disabled = commentsClosed || votesClosed;
      if (commentsClosed || votesClosed) {
        var emojiPanel = document.getElementById("emoji-panel");
        if (emojiPanel) emojiPanel.hidden = true;
        emojiBtn.classList.remove("open");
        emojiBtn.setAttribute("aria-expanded", "false");
      }
    }
    if (ta) {
      ta.disabled = commentsClosed || votesClosed;
      ta.placeholder = commentsClosed
        ? L("voteCommentsClosed", "🔒 التعليقات مسكّرة الحين من الأدمن")
        : "قول اللي في خاطرك…";
    }
    // إيقاف التقييمات يجمّد الإرسال بس؛ النتائج والتعليقات تبقى ظاهرة
    // لنهاية يوم الامتحان بتوقيت البحرين، وبعدها يختفي القسم من العرض
    // دون حذف فعلي من قاعدة البيانات.
    var form = document.getElementById("vote-form");
    if (form) {
      form.querySelectorAll('input[name="stars"], input[name="mood"]').forEach(function (input) {
        input.disabled = votesClosed;
      });
    }
    var submitBtn = document.getElementById("vote-submit-btn");
    if (submitBtn && votesClosed) submitBtn.disabled = true;
    else if (submitBtn && !submitBtn.dataset.sending) submitBtn.disabled = false;
    if (votesClosed) {
      var prompt = document.getElementById("vote-prompt");
      if (prompt) prompt.hidden = true;
    }
    updateVoteShortcut();
    // الأدمن يقدر يوصل لأدوات الإيقاف في أي وقت حتى لو ما فيه امتحان اليوم
    var voteSection = document.getElementById("vote");
    if (voteSection) voteSection.hidden = !(voteTodayCount || adminModeOn());
    var voteNav = document.querySelector('.main-nav a[href="#vote"]');
    if (voteNav) voteNav.hidden = !(voteTodayCount || adminModeOn());
    var mounted = mountVoteAdminTools();
    ensureAdminVoteSubscriptions();
    renderAdminVoteGroups();
    if (!bar || !btn || !votesBtn) return;
    bar.hidden = true; // أدوات التقييم في المساحة الجانبية بس، مو اليدوية
    renderBlockedWordsAdmin();
    btn.textContent = commentsClosed
      ? L("voteCommentsOpenBtn", "🔓 افتح التعليقات")
      : L("voteCommentsCloseBtn", "🔒 سكّر التعليقات");
    votesBtn.textContent = votesClosed
      ? L("voteRatingsOpenBtn", "🔓 افتح التقييمات")
      : L("voteRatingsCloseBtn", "🔒 وقّف التقييمات");
    btn.disabled = !canModerateComments();
    votesBtn.disabled = !canModerateComments();
    if (note) note.textContent = canModerateComments()
      ? "التعليقات " + (commentsClosed ? "مسكّرة" : "مفتوحة") +
        " · التقييمات " + (votesClosed ? "موقوفة" : "مفتوحة") +
        (votePreviewMode ? " (معاينة محلية)" : " على الموقع كله")
      : "سجّل دخولك بحساب Google من لوحة المشرف عشان توقف التعليقات/التقييمات وتمحيها";
    if (!btn.dataset.bound) {
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        if (votePreviewMode) {
          commentsClosed = savePreviewVoteSettings({ commentsClosed: !commentsClosed }).commentsClosed;
          updateCommentsAdminBar(); renderComments(); return;
        }
        if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
        btn.disabled = true;
        ThanawiDB.setCommentsClosed(!commentsClosed)
          .catch(function () { updateCommentsAdminBar(); });
      });
    }
    if (!votesBtn.dataset.bound) {
      votesBtn.dataset.bound = "1";
      votesBtn.addEventListener("click", function () {
        if (votePreviewMode) {
          votesClosed = savePreviewVoteSettings({ votesClosed: !votesClosed }).votesClosed;
          updateCommentsAdminBar(); return;
        }
        if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
        votesBtn.disabled = true;
        ThanawiDB.setVotesClosed(!votesClosed)
          .catch(function () { updateCommentsAdminBar(); });
      });
    }
    var state = (adminModeOn() ? "1" : "0") + (googleAdmin ? "1" : "0") +
      (commentsClosed ? "1" : "0") + (votesClosed ? "1" : "0") + voteTodayCount;
    if (state !== adminUiState) {
      adminUiState = state; renderComments(); renderAdminRatings();
    }
  }
  var commentSettingsBound = false;
  function bindCommentSettings() {
    if (commentSettingsBound) { updateCommentsAdminBar(); return; }
    commentSettingsBound = true;
    if (votePreviewMode) {
      var previewSettings = previewVoteSettings();
      commentsClosed = !!previewSettings.commentsClosed;
      votesClosed = !!previewSettings.votesClosed;
      if (Array.isArray(previewSettings.blockedWords)) {
        blockedWords = previewSettings.blockedWords.slice();
        // قائمة معاينة محفوظة قبل إضافة السبات الهندية: تنضم لها الجديدة
        if (typeof ThanawiDB !== "undefined" && ThanawiDB.mergeDefaultBlockedWords &&
            !(previewSettings.blockedWordsVersion >= ThanawiDB.blockedWordsVersion)) {
          blockedWords = ThanawiDB.mergeDefaultBlockedWords(blockedWords);
        }
      }
    }
    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      if (!votePreviewMode) {
        ThanawiDB.subscribeCommentSettings(function (closed) {
          commentsClosed = !!closed; updateCommentsAdminBar(); renderComments(); renderSubjectRating();
        }, function () {});
        ThanawiDB.subscribeVoteSettings(function (closed) {
          votesClosed = !!closed; updateCommentsAdminBar(); renderSubjectRating();
          if (votesClosed) {
            var promptBox = document.getElementById("vote-prompt");
            if (promptBox) promptBox.hidden = true;
          }
        }, function () {});
        ThanawiDB.subscribeBlockedWords(function (words) {
          blockedWords = words.slice(); updateCommentsAdminBar();
        }, function () {});
      }
      ThanawiDB.onAuth(function (user) {
        googleAdmin = ThanawiDB.isAdminUser(user); updateCommentsAdminBar();
      });
      ThanawiDB.init().then(function () {
        googleAdmin = ThanawiDB.isAdminUser(ThanawiDB.currentUser());
        updateCommentsAdminBar();
      }).catch(function () {});
    }
    // أداة البلاك لست في اللوحة تعدّل قائمة المعاينة المحلية، فنلتقطها هنا
    window.addEventListener("thanawi-blocked-words-changed", function (ev) {
      if (ev.detail && Array.isArray(ev.detail.words)) {
        blockedWords = ev.detail.words.slice();
        blockedWordsUiState = ""; updateCommentsAdminBar();
      }
    });
    // وضع المشرف قد يبدأ بعد تحميل الصفحة دون تحديثها
    setInterval(updateCommentsAdminBar, 1500);
    updateCommentsAdminBar();
  }
  // التعليقات مخفية افتراضيًا، وزر 💬 يظهرها ويخفيها
  function updateCommentsToggle() {
    var btn = document.getElementById("vote-comments-toggle");
    var box = document.getElementById("vote-comments");
    var title = document.getElementById("vote-comments-title-text");
    var count = document.getElementById("vote-comments-count");
    if (!btn || !box) return;
    if (title) title.textContent = L("voteCommentsTitle", "💬 تعليقات الطلاب");
    if (count) {
      if (remoteComments == null) { count.hidden = true; }
      else { count.hidden = false; count.textContent = remoteComments.length; }
    }
    box.hidden = !commentsOpen;
    btn.setAttribute("aria-expanded", commentsOpen ? "true" : "false");
    btn.classList.toggle("open", commentsOpen);
    if (!btn.dataset.bound) {
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        commentsOpen = !commentsOpen;
        updateCommentsToggle();
      });
    }
  }
  var unsubComments = null, unsubReactions = null, unsubEmojiReactions = null;
  var myUidCache = "", votedRemote = {};
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function commentTime(ts) {
    var d = null;
    if (ts && typeof ts.toDate === "function") d = ts.toDate();
    else if (ts && ts.seconds) d = new Date(ts.seconds * 1000);
    if (!d || isNaN(d)) return "";
    var mins = Math.floor((Date.now() - d.getTime()) / 60000);
    if (mins < 1) return "الحين";
    if (mins < 60) return "قبل " + mins + " دقيقة";
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return "قبل " + hrs + " ساعة";
    return d.toLocaleDateString("ar-BH", { day: "numeric", month: "numeric", year: "numeric" });
  }
  /* لما الطالب يرسل رسالة/تعليق يظهر اسم المستخدم وصورته، ولما
     يقيّم تطلع للكل (طلب Sayed 2027-01-01). بلا حساب يضل
     «طالب» مع 🎓 مثل قبل. */
  function commentIdentityHTML(c, extra) {
    var username = String((c && c.username) || "").trim().toLowerCase();
    var photo = c && /^data:image\/(jpeg|png|webp);base64,/.test(c.photo || "")
      ? c.photo : "";
    var avatar = photo
      ? '<span class="vote-comment-avatar"><img src="' + esc(photo) + '" alt=""></span>'
      : '<span class="vote-comment-avatar" aria-hidden="true">🎓</span>';
    var name = /^[a-z0-9_.]{3,20}$/.test(username)
      ? '<span class="vote-comment-name" dir="ltr">@' + esc(username) + "</span>"
      : '<span class="vote-comment-name">' + esc(L("voteCommentStudent", "طالب")) + "</span>";
    return avatar + name + (extra || "");
  }
  function myAccountIdentity() {
    try {
      var cached = JSON.parse(localStorage.getItem("thanawi-account-profile") || "null");
      if (cached && /^[a-z0-9_.]{3,20}$/.test(String(cached.username || "").toLowerCase())) {
        return { username: String(cached.username).toLowerCase(),
          photo: /^data:image\/(jpeg|png|webp);base64,/.test(cached.photo || "") ? cached.photo : "" };
      }
    } catch (e) {}
    return { username: "", photo: "" };
  }
  function ratersHTML(list) {
    var seen = {}, chips = [];
    (list || []).forEach(function (v) {
      var u = String((v && v.username) || "").toLowerCase();
      if (!/^[a-z0-9_.]{3,20}$/.test(u) || seen[u]) return;
      seen[u] = 1;
      chips.push('<span class="vote-rater">' + commentIdentityHTML(v) + "</span>");
    });
    return chips.length
      ? '<div class="vote-raters">' + chips.join("") + "</div>" : "";
  }
  function moodLabel(value) {
    var input = document.querySelector('#vote-form input[name="mood"][value="' + value + '"]');
    var el = input && input.closest(".poll-option").querySelector(".poll-text");
    return el ? el.textContent.trim() : "";
  }
  // زر الإرسال يختفي بعد التصويت عشان ما ينضغط مرة ثانية
  function updateVoteButton() {
    var sel = document.getElementById("vote-exam");
    var btn = document.getElementById("vote-submit-btn");
    if (!sel || !btn) return;
    var mine = myVotes()[sel.value];
    btn.style.display = (mine || votedRemote[sel.value]) ? "none" : "";
  }
  // المعاينة: تعليقك وتفاعلاتك تنحفظ على الجهاز بس، عشان تقدر تقرأ
  // التعليق وتحط إيموجي وتختبر الحفظ دون ما تتلوث بيانات الامتحان الحقيقي
  function previewReactions() { return loadJSON("thanawi-vote-preview-reactions", {}); }
  function savePreviewReaction(commentId, patch) {
    var all = previewReactions();
    all[commentId] = Object.assign({}, all[commentId] || {}, patch);
    try { localStorage.setItem("thanawi-vote-preview-reactions", JSON.stringify(all)); } catch (e) {}
  }
  function loadPreviewComments() {
    var sel = document.getElementById("vote-exam");
    var mine = sel ? myVotes()[sel.value] : null;
    myUidCache = "preview-me";
    remoteComments = []; remoteReactions = []; remoteEmojiReactions = [];
    if (mine && mine.comment) {
      var cid = "preview__" + sel.value;
      var at = mine.at ? Math.floor(Date.parse(mine.at) / 1000) : Math.floor(Date.now() / 1000);
      remoteComments = [Object.assign({ id: cid, uid: "preview-me", comment: mine.comment,
        stars: mine.stars, mood: mine.mood && (mine.mood.value || mine.mood),
        createdAt: { seconds: at } }, myAccountIdentity())];
      var r = previewReactions()[cid] || {};
      if (r.reaction) remoteReactions = [{ commentId: cid, uid: "preview-me", reaction: r.reaction }];
      if (r.emoji) remoteEmojiReactions = [{ commentId: cid, uid: "preview-me", emoji: r.emoji,
        updatedAt: { seconds: r.emojiAt || at } }];
    }
    renderComments();
  }
  function clearMyLocalVote(key) {
    var votes = myVotes();
    if (votes[key]) {
      delete votes[key];
      try {
        localStorage.setItem(votePreviewMode ? "thanawi-vote-preview-votes" : "thanawi-votes",
          JSON.stringify(votes));
      } catch (e) {}
    }
    delete votedRemote[key];
    if (voteFormFilledKey === key) voteFormFilledKey = null;
  }
  // إذا محى الأدمن تقييمي، ينشال من جهازي بعد عشان ما يبقى وهميًا
  function syncMyVoteWithRemote(key, list) {
    if (votePreviewMode || !myUidCache || !Array.isArray(list)) return;
    if (list.some(function (v) { return v && v.uid === myUidCache; })) {
      votedRemote[key] = true; return;
    }
    var mine = myVotes()[key];
    if (!mine) { delete votedRemote[key]; return; }
    var at = mine.at ? Date.parse(mine.at) : 0;
    if (at && Date.now() - at < 10000) return; // مهلة وصول الصوت الجديد للخادم
    clearMyLocalVote(key);
    var sel = document.getElementById("vote-exam");
    if (sel && sel.value === key) fillVoteForm();
    updateVoteButton(); updateVoteShortcut();
  }
  // قائمة تقييمات الامتحان المختار للأدمن: يقدر يمحي أي تقييم في أي وقت،
  // حتى اللي بلا تعليق، وينعكس الحذف على كل الطلاب عبر Firestore.
  function renderAdminRatings() {
    // قائمة التقييمات والتعليقات في تبويب التقييم بالمساحة الجانبية بس
    renderAdminVoteGroups();
  }
  // ---------- تبويب التقييم في ساحة الأدمن: التعليقات كاملة حسب المادة ----------
  // كل مواد اليوم (أو مواد المعاينة) مجمعة تحت مادتها، مع حذف التعليق
  // أو التقييم. أزرار إيقاف التعليقات والتقييمات تنتقل من قسم التقييم
  // إلى قسمها في تبويب الأدمن أول ما تنبني اللوحة. أداة البلاك لست
  // مستقلة داخل اللوحة نفسها (admin.js) وتشتغل في كل الصفحات، فما
  // ننقل نسخة قسم التقييم فوقها عشان ما تتكرر.
  function mountVoteAdminTools() {
    var toolsHost = document.getElementById("admin-vote-comments-tools");
    if (!toolsHost) return false;
    ["vote-comments-close-btn", "vote-ratings-close-btn", "vote-comments-admin-note"]
      .forEach(function (id) {
        var n = document.getElementById(id);
        if (n && n.parentNode !== toolsHost) toolsHost.appendChild(n);
      });
    return true;
  }
  function adminVoteExams() {
    if (votePreviewMode) return previewVoteExams();
    var today = bahrainTodayISO(), seen = {}, out = [];
    examsData().filter(function (e) {
      return e[0] === today && e[2] && !/^\d+:\d+$/.test(e[2]);
    }).forEach(function (e) {
      if (!seen[e[2]]) { seen[e[2]] = 1; out.push(e); }
    });
    return out;
  }
  var adminVotesByKey = {}, adminCommentsByKey = {}, adminVoteUnsubs = {};
  var adminGroupsSig = "";
  function ensureAdminVoteSubscriptions() {
    var host = document.getElementById("admin-vote-groups");
    if (!host) return;
    if (!adminModeOn() || votePreviewMode ||
        typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
      Object.keys(adminVoteUnsubs).forEach(function (k) {
        adminVoteUnsubs[k].forEach(function (u) { u(); });
        delete adminVoteUnsubs[k];
      });
      return;
    }
    var wanted = {};
    adminVoteExams().forEach(function (e) { wanted[voteKey(e)] = 1; });
    Object.keys(adminVoteUnsubs).forEach(function (k) {
      if (!wanted[k]) {
        adminVoteUnsubs[k].forEach(function (u) { u(); });
        delete adminVoteUnsubs[k];
        delete adminVotesByKey[k]; delete adminCommentsByKey[k];
      }
    });
    Object.keys(wanted).forEach(function (k) {
      if (adminVoteUnsubs[k]) return;
      adminVoteUnsubs[k] = [
        ThanawiDB.subscribeVotes(k, function (list) {
          adminVotesByKey[k] = list; renderAdminVoteGroups();
        }, function () { adminVotesByKey[k] = []; renderAdminVoteGroups(); }),
        ThanawiDB.subscribeComments(k, function (list) {
          adminCommentsByKey[k] = list; renderAdminVoteGroups();
        }, function () { adminCommentsByKey[k] = []; renderAdminVoteGroups(); })
      ];
    });
  }
  function adminGroupList(exam) {
    var key = voteKey(exam);
    if (votePreviewMode) {
      var mine = myVotes()[key];
      return mine ? [Object.assign({ id: "preview__" + key, uid: "preview-me", key: key,
        stars: mine.stars, mood: mine.mood && (mine.mood.value || mine.mood),
        comment: mine.comment || "",
        createdAt: mine.at ? { seconds: Math.floor(Date.parse(mine.at) / 1000) } : null },
        myAccountIdentity())] : [];
    }
    var commentsById = {};
    (adminCommentsByKey[key] || []).forEach(function (c) {
      if (c && c.id) commentsById[c.id] = c;
    });
    var seen = {}, out = [];
    (adminVotesByKey[key] || []).forEach(function (v) {
      var c = commentsById[v.id] || {};
      seen[v.id] = 1;
      out.push(Object.assign({}, v, { key: key, comment: c.comment || "",
        username: c.username || v.username || "", photo: c.photo || v.photo || "",
        commentId: c.id || "", createdAt: c.createdAt || v.createdAt }));
    });
    // تعليق بلا تقييم مقابل (حالة نادرة) يظهر بعد، ما يضيع
    (adminCommentsByKey[key] || []).forEach(function (c) {
      if (c && c.id && !seen[c.id]) {
        out.push(Object.assign({}, c, { key: key, commentId: c.id, orphan: true }));
      }
    });
    return out.sort(function (a, b) {
      var ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
      var tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
      return tb - ta;
    });
  }
  function renderAdminVoteGroups(force) {
    var host = document.getElementById("admin-vote-groups");
    if (!host) return;
    ensureAdminVoteSubscriptions();
    var exams = adminVoteExams();
    var groups = exams.map(function (e) { return { exam: e, list: adminGroupList(e) }; });
    var sig = (canModerateComments() ? "1" : "0") + "|" + groups.map(function (g) {
      return voteKey(g.exam) + ":" + g.list.map(function (v) {
        return [v.id, v.stars, v.mood, v.comment, v.username,
          v.photo ? v.photo.length : 0].join("~");
      }).join(",");
    }).join("|");
    if (!force && sig === adminGroupsSig) return;
    adminGroupsSig = sig;
    if (!exams.length) {
      host.innerHTML = '<p class="admin-note">اليوم ما فيه امتحانات.</p>';
      return;
    }
    host.innerHTML = groups.map(function (g) {
      var comments = g.list.filter(function (v) { return v.comment; }).length;
      var head = '<div class="admin-vote-group-head"><b>' + esc(codeText(g.exam[2])) +
        '</b><span>' + g.list.length + " تقييم · " + comments + " تعليق</span></div>";
      if (!g.list.length) {
        return '<section class="admin-vote-group">' + head +
          '<p class="admin-note">ما فيه تقييمات للحين.</p></section>';
      }
      return '<section class="admin-vote-group">' + head + g.list.map(function (v) {
        var mood = moodLabel(v.mood);
        return '<div class="vote-admin-rating"><span class="vote-admin-rating-text">' +
          '<span class="vote-comment-head">' + commentIdentityHTML(v) + "</span> " +
          '<span class="vote-stars-shown" dir="ltr">' + starsText(v.stars) + "</span>" +
          (mood ? " · " + esc(mood) : "") +
          (v.createdAt ? ' <span class="vote-comment-time">' + esc(commentTime(v.createdAt)) + "</span>" : "") +
          (v.comment ? "<br>💬 " + esc(v.comment) : "") +
          '</span>' +
          (v.comment ? '<button type="button" class="rating-delete-btn" data-admin-delete-comment="' +
            esc(v.commentId || v.id || "") + '" data-admin-key="' + esc(v.key) + '"' +
            (canModerateComments() ? "" : " disabled") + '>🗑️ امسح التعليق</button>' : "") +
          (!v.orphan ? '<button type="button" class="rating-delete-btn" data-admin-delete-rating="' +
            esc(v.id || "") + '" data-admin-key="' + esc(v.key) + '"' +
            (canModerateComments() ? "" : " disabled") + '>🗑️ امسح التقييم</button>' : "") +
          "</div>";
      }).join("") + "</section>";
    }).join("");
    host.querySelectorAll("[data-admin-delete-comment]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var commentId = btn.getAttribute("data-admin-delete-comment");
        var key = btn.getAttribute("data-admin-key");
        if (!commentId || !window.confirm("تمحي ذا التعليق نهائيًا من عند الكل؟")) return;
        btn.disabled = true;
        if (votePreviewMode) {
          var votes = myVotes();
          if (votes[key]) {
            votes[key].comment = "";
            try { localStorage.setItem("thanawi-vote-preview-votes", JSON.stringify(votes)); } catch (e) {}
          }
          var reactions = previewReactions();
          delete reactions[commentId];
          try { localStorage.setItem("thanawi-vote-preview-reactions", JSON.stringify(reactions)); } catch (e) {}
          adminGroupsSig = ""; renderVoteResult(); loadPreviewComments(); renderAdminVoteGroups(true);
          return;
        }
        ThanawiDB.deleteComment(commentId).then(function () {
          adminCommentsByKey[key] = (adminCommentsByKey[key] || [])
            .filter(function (c) { return c.id !== commentId; });
          remoteComments = (remoteComments || []).filter(function (c) { return c.id !== commentId; });
          adminGroupsSig = ""; renderComments(); renderAdminVoteGroups(true);
        }).catch(function () {
          btn.disabled = false;
          window.alert("ما انمحى التعليق — تأكد أنك داخل بحساب Google حق الأدمن");
        });
      });
    });
    host.querySelectorAll("[data-admin-delete-rating]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var voteId = btn.getAttribute("data-admin-delete-rating");
        var key = btn.getAttribute("data-admin-key");
        if (!voteId || !window.confirm("تمحي ذا التقييم وتعليقه نهائيًا من عند الكل؟")) return;
        btn.disabled = true;
        if (votePreviewMode) {
          clearMyLocalVote(key);
          var reactions = previewReactions();
          delete reactions[voteId];
          try { localStorage.setItem("thanawi-vote-preview-reactions", JSON.stringify(reactions)); } catch (e) {}
          adminGroupsSig = ""; fillVoteForm(); updateVoteShortcut();
          loadPreviewComments(); renderAdminVoteGroups(true);
          return;
        }
        var target = (adminVotesByKey[key] || [])
          .filter(function (v) { return v.id === voteId; })[0];
        ThanawiDB.deleteVote(voteId).then(function () {
          adminVotesByKey[key] = (adminVotesByKey[key] || [])
            .filter(function (v) { return v.id !== voteId; });
          adminCommentsByKey[key] = (adminCommentsByKey[key] || [])
            .filter(function (c) { return c.id !== voteId; });
          remoteVotes = (remoteVotes || []).filter(function (v) { return v.id !== voteId; });
          remoteComments = (remoteComments || []).filter(function (c) { return c.id !== voteId; });
          if (target && myUidCache && target.uid === myUidCache) clearMyLocalVote(key);
          adminGroupsSig = ""; fillVoteForm(); renderVoteStats(); renderComments();
          updateVoteButton(); updateVoteShortcut(); renderAdminVoteGroups(true);
        }).catch(function () {
          btn.disabled = false;
          window.alert("ما انمحى التقييم — تأكد أنك داخل بحساب Google حق الأدمن");
        });
      });
    });
  }
  function renderComments() {
    var sel = document.getElementById("vote-exam");
    var box = document.getElementById("vote-comments");
    if (!sel || !box) return;
    updateCommentsToggle();
    renderAdminRatings();
    var list = remoteComments || [];
    if (!list.length) {
      box.innerHTML = '<p class="vote-comments-none">' +
        esc(L("voteCommentsNone", "ما فيه تعليقات للحين، كن أول واحد يعلّق 😄")) + "</p>";
      return;
    }
    var votesByUid = {};
    (remoteVotes || []).forEach(function (v) { if (v && v.uid) votesByUid[v.uid] = v; });
    var counts = {}, mine = {};
    (remoteReactions || []).forEach(function (r) {
      if (!r || !r.commentId) return;
      counts[r.commentId] = counts[r.commentId] || { like: 0, dislike: 0 };
      if (r.reaction === "like") counts[r.commentId].like++;
      else if (r.reaction === "dislike") counts[r.commentId].dislike++;
      if (myUidCache && r.uid === myUidCache) mine[r.commentId] = r.reaction;
    });
    // تفاعل إيموجي واحد بس لكل شخص على كل تعليق: التفاعلات القديمة
    // المتعددة لنفس الشخص تُحسب واحدًا (الأحدث)، واختيار ثانٍ يبدّل الأول
    var emojiCounts = {}, myEmoji = {};
    var latestEmoji = {};
    (remoteEmojiReactions || []).forEach(function (r) {
      if (!r || !r.commentId || !r.emoji || !r.uid) return;
      var key = r.commentId + "__" + r.uid;
      var t = (r.updatedAt && r.updatedAt.seconds) || (r.createdAt && r.createdAt.seconds) || 0;
      if (!latestEmoji[key] || t >= latestEmoji[key].t) latestEmoji[key] = { r: r, t: t };
    });
    Object.keys(latestEmoji).forEach(function (key) {
      var r = latestEmoji[key].r;
      emojiCounts[r.commentId] = emojiCounts[r.commentId] || {};
      emojiCounts[r.commentId][r.emoji] = (emojiCounts[r.commentId][r.emoji] || 0) + 1;
      if (myUidCache && r.uid === myUidCache) {
        myEmoji[r.commentId] = {};
        myEmoji[r.commentId][r.emoji] = true;
      }
    });
    var sorted = list.slice().sort(function (x, y) {
      var cx = counts[x.id] || { like: 0, dislike: 0 };
      var cy = counts[y.id] || { like: 0, dislike: 0 };
      var sx = cx.like - cx.dislike, sy = cy.like - cy.dislike;
      if (sy !== sx) return sy - sx;
      var tx = x.createdAt && x.createdAt.seconds ? x.createdAt.seconds : 0;
      var ty = y.createdAt && y.createdAt.seconds ? y.createdAt.seconds : 0;
      return ty - tx;
    });
    box.innerHTML = sorted.map(function (c) {
      var v = votesByUid[c.uid] || {};
      var stars = c.stars || v.stars;
      var mood = moodLabel(c.mood || v.mood);
      var cnt = counts[c.id] || { like: 0, dislike: 0 };
      var isMine = myUidCache && c.uid === myUidCache;
      var my = mine[c.id] || "";
      var myEm = myEmoji[c.id] || {};
      var emMap = emojiCounts[c.id] || {};
      var chips = Object.keys(emMap).sort(function (a, b) { return emMap[b] - emMap[a]; })
        .map(function (e) {
          return '<button type="button" class="emoji-chip' + (myEm[e] ? " emoji-chip-on" : "") +
            '" data-emoji-chip="' + esc(e) + '" data-comment="' + esc(c.id) + '"' + (commentsClosed ? " disabled" : "") +
            ' aria-label="' + esc(L("voteEmojiReact", "تفاعل بإيموجي")) + " " + esc(e) + '">' +
            esc(e) + " <b>" + emMap[e] + "</b></button>";
        }).join("");
      var panel = "";
      if (openEmojiFor === c.id) {
        panel = '<div class="comment-emoji-panel" data-emoji-panel="' + esc(c.id) + '">' +
          EMOJI_CATS.map(function (cat) {
            return '<p class="emoji-cat">' + cat[0] + '</p><div class="emoji-grid">' +
              cat[1].split(" ").map(function (e) {
                return '<button type="button" class="emoji-item' + (myEm[e] ? " emoji-item-on" : "") +
                  '" data-emoji-pick="' + esc(e) + '" data-comment="' + esc(c.id) +
                  '" aria-label="' + esc(e) + '">' + esc(e) + "</button>";
              }).join("") + "</div>" ;
          }).join("") + "</div>" ;
      }
      return '<article class="vote-comment">' +
        '<div class="vote-comment-head">' + commentIdentityHTML(c,
          isMine ? ' <span class="vote-comment-mine">' + esc(L("voteCommentMine", "تعليقك")) + "</span>" : "") +
        (stars ? '<span class="vote-stars-shown" dir="ltr">' + starsText(stars) + "</span>" : "") +
        (mood ? '<span class="vote-comment-mood">' + esc(mood) + "</span>" : "") +
        '<span class="vote-comment-time">' + esc(commentTime(c.createdAt)) + "</span></div>" +
        '<p class="vote-comment-text">' + esc(c.comment) + "</p>" +
        '<div class="vote-comment-actions">' +
        '<button type="button" class="react-btn' + (my === "like" ? " react-on" : "") + '" data-react="like" data-comment="' + esc(c.id) + '"' + (commentsClosed ? " disabled" : "") + ' aria-label="' + esc(L("voteLike", "لايك")) + '">👍 <b>' + cnt.like + "</b></button>" +
        '<button type="button" class="react-btn' + (my === "dislike" ? " react-on react-on-down" : "") + '" data-react="dislike" data-comment="' + esc(c.id) + '"' + (commentsClosed ? " disabled" : "") + ' aria-label="' + esc(L("voteDislike", "دس لايك")) + '">👎 <b>' + cnt.dislike + "</b></button>" +
        chips +
        '<button type="button" class="emoji-add-btn' + (openEmojiFor === c.id ? " open" : "") +
        '" data-emoji-add="' + esc(c.id) + '"' + (commentsClosed ? " disabled" : "") +
        ' aria-expanded="' + (openEmojiFor === c.id ? "true" : "false") +
        '" aria-label="' + esc(L("voteEmojiReact", "تفاعل بإيموجي")) + '" title="' +
        esc(L("voteEmojiReact", "تفاعل بإيموجي")) + '">😊<span aria-hidden="true">+</span></button>' +
        (canModerateComments()
          ? '<button type="button" class="comment-delete-btn" data-delete-comment="' + esc(c.id) + '">' + esc(L("voteCommentDelete", "🗑️ امحِ التعليق")) + "</button>"
          : "") +
        "</div>" + panel + "</article>";
    }).join("");
    box.querySelectorAll(".comment-delete-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var commentId = btn.getAttribute("data-delete-comment");
        if (!window.confirm("تمحي ذا التعليق نهائيًا من عند الكل؟")) return;
        btn.disabled = true;
        if (votePreviewMode) {
          var votes = myVotes();
          if (votes[sel.value]) {
            votes[sel.value].comment = "";
            try { localStorage.setItem("thanawi-vote-preview-votes", JSON.stringify(votes)); } catch (e) {}
          }
          var reactions = previewReactions();
          delete reactions[commentId];
          try { localStorage.setItem("thanawi-vote-preview-reactions", JSON.stringify(reactions)); } catch (e) {}
          renderVoteResult(); loadPreviewComments();
          return;
        }
        ThanawiDB.deleteComment(commentId).then(function () {
          remoteComments = (remoteComments || []).filter(function (c) { return c.id !== commentId; });
          remoteReactions = (remoteReactions || []).filter(function (r) { return r.commentId !== commentId; });
          remoteEmojiReactions = (remoteEmojiReactions || []).filter(function (r) { return r.commentId !== commentId; });
          renderComments();
        }).catch(function () {
          btn.disabled = false;
          window.alert("ما انمحى التعليق — تأكد أنك داخل بحساب Google حق الأدمن");
        });
      });
    });
    box.querySelectorAll(".react-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (commentsClosed) return;
        var commentId = btn.getAttribute("data-comment");
        var want = btn.getAttribute("data-react");
        var current = mine[commentId] || "";
        if (votePreviewMode) {
          savePreviewReaction(commentId, { reaction: current === want ? "" : want });
          loadPreviewComments(); return;
        }
        if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
        btn.disabled = true;
        ThanawiDB.setReaction(commentId, sel.value, current === want ? null : want)
          .catch(function () { btn.disabled = false; });
      });
    });
    // زر 😊+ يفتح لوحة إيموجي التفاعل على ذا التعليق ويسكّرها
    box.querySelectorAll(".emoji-add-btn").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var commentId = btn.getAttribute("data-emoji-add");
        openEmojiFor = openEmojiFor === commentId ? "" : commentId;
        renderComments();
      });
    });
    // الضغط على شريحة إيموجي أو من اللوحة: إيموجي واحد بس لي على التعليق،
    // اختيار ثانٍ يبدّل الأول، ونفسه مرة ثانية يلغيه
    function pickEmoji(commentId, emoji, btn) {
      if (commentsClosed) return;
      var on = !(myEmoji[commentId] && myEmoji[commentId][emoji]);
      if (votePreviewMode) {
        // إيموجي واحد بس: ثانٍ يبدّل الأول، ونفسه يلغيه، وينحفظ على الجهاز
        savePreviewReaction(commentId, { emoji: on ? emoji : "", emojiAt: Math.floor(Date.now() / 1000) });
        openEmojiFor = "";
        loadPreviewComments(); return;
      }
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
      btn.disabled = true;
      ThanawiDB.setEmojiReaction(commentId, sel.value, emoji, on)
        .catch(function () { btn.disabled = false; });
    }
    box.querySelectorAll(".emoji-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickEmoji(btn.getAttribute("data-comment"), btn.getAttribute("data-emoji-chip"), btn);
      });
    });
    box.querySelectorAll("[data-emoji-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickEmoji(btn.getAttribute("data-comment"), btn.getAttribute("data-emoji-pick"), btn);
      });
    });
    if (!document.documentElement.dataset.emojiReactBound) {
      document.documentElement.dataset.emojiReactBound = "1";
      document.addEventListener("click", function (ev) {
        if (openEmojiFor && !ev.target.closest(".comment-emoji-panel") &&
            !ev.target.closest(".emoji-add-btn")) {
          openEmojiFor = ""; renderComments();
        }
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && openEmojiFor) { openEmojiFor = ""; renderComments(); }
      });
    }
  }
  function subscribeRemoteComments() {
    if (votePreviewMode) { loadPreviewComments(); return; }
    var sel = document.getElementById("vote-exam");
    if (!sel || !sel.value || typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
      remoteComments = []; remoteReactions = []; remoteEmojiReactions = []; renderComments(); return;
    }
    if (unsubComments) unsubComments();
    if (unsubReactions) unsubReactions();
    if (unsubEmojiReactions) unsubEmojiReactions();
    commentsOpen = false;
    openEmojiFor = "";
    remoteComments = null; remoteReactions = null; remoteEmojiReactions = null;
    ThanawiDB.myUid().then(function (uid) {
      myUidCache = uid;
      if (remoteVotes && remoteVotesKey === sel.value) syncMyVoteWithRemote(sel.value, remoteVotes);
      renderComments(); updateVoteButton(); updateVoteShortcut();
    }).catch(function () {});
    unsubComments = ThanawiDB.subscribeComments(sel.value, function (list) {
      remoteComments = list; renderComments();
    }, function () { remoteComments = []; renderComments(); });
    unsubReactions = ThanawiDB.subscribeReactions(sel.value, function (list) {
      remoteReactions = list; renderComments();
    }, function () { remoteReactions = []; renderComments(); });
    unsubEmojiReactions = ThanawiDB.subscribeEmojiReactions(sel.value, function (list) {
      remoteEmojiReactions = list; renderComments();
    }, function () { remoteEmojiReactions = []; renderComments(); });
  }
  function subscribeRemoteVotes() {
    var sel = document.getElementById("vote-exam");
    if (!sel || !sel.value || typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
      if (unsubRemoteVotes) unsubRemoteVotes();
      remoteVotes = null; remoteVotesKey = ""; return;
    }
    if (unsubRemoteVotes) unsubRemoteVotes();
    remoteVotes = null; remoteVotesKey = sel.value;
    unsubRemoteVotes = ThanawiDB.subscribeVotes(sel.value, function (list) {
      remoteVotes = list; remoteVotesKey = sel.value;
      syncMyVoteWithRemote(sel.value, list);
      renderVoteStats(); updateVoteButton(); renderComments(); renderAdminRatings();
    }, function () { remoteVotes = null; renderVoteStats(); });
  }
  function renderVoteStats() {
    var sel = document.getElementById("vote-exam");
    var body = document.getElementById("vote-stats-body");
    var form = document.getElementById("vote-form");
    if (!sel || !body || !form) return;
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input[name="mood"]'));
    var values = inputs.map(function (i) { return i.value; });
    var raw = myVotes()[sel.value];
    var localList = Array.isArray(raw) ? raw : (raw ? [raw] : []);
    // النسب من كل الطلاب إذا وصلت أصوات Firestore، وإلا من هذا الجهاز
    var list = (!votePreviewMode && remoteVotes && remoteVotesKey === sel.value) ? remoteVotes : localList;
    var st = voteStats(list, values);
    // استطلاع واتساب: النسبة صوب كل خيار وشريط تحتها، في نفس قائمة الاختيار
    inputs.forEach(function (input, i) {
      var row = input.closest(".poll-option");
      if (!row) return;
      var pct = row.querySelector(".poll-pct");
      var fill = row.querySelector(".poll-fill");
      if (pct) pct.textContent = st.pcts[i] + "%";
      if (fill) fill.style.width = st.pcts[i] + "%";
      row.classList.toggle("poll-has-votes", st.counts[i] > 0);
    });
    body.innerHTML = (st.total
      ? EL("voteStatsVotes", "عدد الأصوات") + ": <b>" + st.total + "</b>" +
        (st.moodTotal ? " · " + EL("voteStatsTotal", "المجموع") + ": <b dir=\"ltr\">100%</b>" : "")
      : EL("voteStatsNone", "ما فيه تقييمات للحين، كن أول واحد يقيّم 😄")) +
      ratersHTML(list);
    // متوسط النجوم من 5 نفس الفنادق فوق مكان التقييم
    var avgBox = document.getElementById("vote-avg-stars");
    if (avgBox) {
      var cached = votePreviewMode ? null : voteAvgCache[sel.value];
      var avg = cached ? cached.avg : st.avgStars;
      var count = cached ? cached.count : st.starsCount;
      avgBox.innerHTML = '<span class="vote-avg-label">' + EL("voteStatsAvg", "متوسط النجوم") + "</span> " +
        hotelStarsHTML(avg, count, false);
    }
  }
  var voteFormFilledKey = null;
  function fillVoteForm() {
    var sel = document.getElementById("vote-exam");
    var form = document.getElementById("vote-form");
    if (!sel || !form) return;
    var mine = myVotes()[sel.value];
    if (voteFormFilledKey === sel.value && !mine) {
      // إعادة تهيئة لنفس الامتحان: لا تمسح اختيار الطالب قبل ما يرسل
      renderVoteResult(); renderVoteStats(); updateVoteButton(); return;
    }
    voteFormFilledKey = sel.value;
    form.querySelectorAll('input[name="stars"]').forEach(function (r) {
      r.checked = !!(mine && Number(mine.stars) === Number(r.value));
    });
    var savedMood = mine && (mine.mood || (mine.moods && mine.moods[0]));
    var chosenValue = savedMood ? (savedMood.value || savedMood) : "";
    form.querySelectorAll('input[name="mood"]').forEach(function (c) { c.checked = c.value === chosenValue; });
    document.getElementById("vote-comment").value = mine && mine.comment ? mine.comment : "";
    renderVoteResult();
    renderVoteStats();
    updateVoteButton();
    subscribeRemoteVotes();
    subscribeRemoteComments();
  }

  // منتقي إيموجي لخانة التعليق: زر 😊 يفتح لوحة، والضغط يدخل الإيموجي مكان المؤشر
  var EMOJI_CATS = [
    ["وجوه ومشاعر", "😀 😁 😂 🤣 😊 😍 🤩 😎 🥳 😴 🤔 😐 😑 🙄 😬 😅 😆 😉 😋 😜 🤪 😏 😌 😔 😢 😭 😤 😡 🤯 😱 🥵 🥶 🤒 🤕 😷 🤠 🥸 🤫 🤭 🫡 🫠 🙃 😇 🥹 😮 😲 🥱 😪 🤤 😵 🥴"],
    ["تفاعلات", "👍 👎 👏 🙌 🙏 💪 👌 ✌️ 🤞 🫶 ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💯 🔥 ⭐ 🌟 ✨ 🎉 🎊 🏆 🥇 👑 💎 🚀 ⚡ 💥 👀 💬"],
    ["دراسة وامتحانات", "📚 📖 📝 ✏️ 🖊️ 📐 📏 🧮 🔬 🧪 🌍 🎓 🏫 ⏰ ⌛ 📅 💡 🧠 🤓 📓 📒 📄 📌 📎 ✂️ 🗂️ 💻 📱 🎧 ☕ 🍵"],
    ["أكل وطبيعة", "🍕 🍔 🍟 🌮 🍩 🍰 🍫 🍿 🧋 🥤 🍎 🍌 🍓 🌙 ☀️ 🌧️ ❄️ 🌈 🌸 🌴 🐱 🐶 🦁 🐼 🦋 🐢"],
    ["رياضة ولعب", "⚽ 🏀 🎮 🎲 🎯 🎸 🎵 🎧 🎬 📸 🚗 ✈️ 🏖️ 🎢 🛝 🧩 ♟️ 🥊 🏋️ 🚴 🏊"]
  ];
  function initEmojiPicker() {
    var btn = document.getElementById("emoji-btn");
    var panel = document.getElementById("emoji-panel");
    var ta = document.getElementById("vote-comment");
    if (!btn || !panel || !ta || btn.dataset.bound) return;
    btn.dataset.bound = "1";
    panel.innerHTML = EMOJI_CATS.map(function (cat) {
      return '<p class="emoji-cat">' + cat[0] + '</p><div class="emoji-grid">' +
        cat[1].split(" ").map(function (e) {
          return '<button type="button" class="emoji-item" aria-label="' + e + '">' + e + "</button>";
        }).join("") + "</div>";
    }).join("");
    function setOpen(open) {
      panel.hidden = !open;
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (!btn.disabled) setOpen(panel.hidden);
    });
    panel.addEventListener("click", function (ev) {
      var item = ev.target.closest(".emoji-item");
      if (!item) return;
      var emoji = item.textContent;
      var start = ta.selectionStart == null ? ta.value.length : ta.selectionStart;
      var end = ta.selectionEnd == null ? ta.value.length : ta.selectionEnd;
      ta.value = ta.value.slice(0, start) + emoji + ta.value.slice(end);
      var pos = start + emoji.length;
      ta.focus();
      try { ta.setSelectionRange(pos, pos); } catch (e) {}
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      // اللوحة تبقى مفتوحة عشان يقدر يضيف أكثر من إيموجي
    });
    document.addEventListener("click", function (ev) {
      if (!panel.hidden && !ev.target.closest(".emoji-field")) setOpen(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !panel.hidden) setOpen(false);
    });
  }
  var voteDayRendered = "", voteDayTimer = null, voteDayWatcher = null, voteOpenTimer = null;
  function scheduleVoteDayRollover() {
    if (voteDayTimer) clearTimeout(voteDayTimer);
    // التقييم يفتح في منتصف وقت الامتحان: مؤقّت عند أقرب منتصف امتحان اليوم
    if (voteOpenTimer) clearTimeout(voteOpenTimer);
    var openAt = nextVoteOpenAt(bahrainTodayISO());
    if (openAt) voteOpenTimer = setTimeout(initVote, Math.max(1000, openAt - Date.now() + 500));
    // التعليقات والتقييمات وتفاعلاتها تبقى ظاهرة لنهاية يوم الامتحان
    // بتوقيت البحرين، وعند منتصف الليل تختفي من العرض دون حذف من القاعدة
    var shifted = Date.now() + 3 * 3600000;
    var nextMidnightShifted = Math.floor(shifted / 86400000) * 86400000 + 86400000;
    voteDayTimer = setTimeout(initVote, Math.max(1000, nextMidnightShifted - shifted + 1000));
    if (!voteDayWatcher) {
      // احتياط إذا نام الجهاز أو تغيّرت الساعة: فحص خفيف كل نصف دقيقة
      voteDayWatcher = setInterval(function () {
        if (bahrainTodayISO() !== voteDayRendered) { initVote(); return; }
        var sel = document.getElementById("vote-exam");
        var shown = sel ? sel.querySelectorAll("option[value]:not([value=''])").length : 0;
        if (openVoteExams().length !== shown) initVote();
      }, 30000);
    }
  }
  function initVote() {
    var sel = document.getElementById("vote-exam");
    if (!sel) return;
    var today = bahrainTodayISO();
    voteDayRendered = today;
    scheduleVoteDayRollover();
    var previous = sel.value;
    var todays = voteExamsForDay(today);
    // معاينة الشكل: نعرض أقرب امتحان جاي كمثال، والإرسال معطّل
    if (votePreviewMode) todays = previewVoteExams();
    voteTodayCount = todays.length;
    // إذا اليوم ما فيه امتحانات: قسم التقييم ما يظهر أصلًا، ويظهر أول ما يبدأ يوم فيه امتحانات
    var voteSection = document.getElementById("vote");
    if (voteSection) voteSection.hidden = !(todays.length || adminModeOn());
    var voteNav = document.querySelector('.main-nav a[href="#vote"]');
    if (voteNav) voteNav.hidden = !(todays.length || adminModeOn());
    bindVoteShortcut();
    updateVoteShortcut();
    sel.innerHTML = todays.length ? todays.map(function (e) {
      return '<option value="' + voteKey(e) + '">' + codeText(e[2]) + " — " + e[1] + " " + fmtDate(e[0]) + "</option>";
    }).join("") : '<option value="">' + L("voteNoExamsToday", "اليوم ما فيه امتحانات") + "</option>";
    if (previous && todays.some(function (e) { return voteKey(e) === previous; })) sel.value = previous;
    sel.disabled = !todays.length;
    var note = document.getElementById("vote-day-note");
    if (note) {
      if (todays.length) {
        note.hidden = true; note.textContent = "";
      } else {
        var nxt = nextExamDay(today);
        note.hidden = false;
        note.textContent = L("voteNoExamsToday", "اليوم ما فيه امتحانات") + " 😄" + (nxt
          ? " — " + L("voteNextExamDay", "أقرب يوم امتحانات") + ": " + nxt.day + " " + fmtDate(nxt.date) +
            "، ومواده تظهر هنا أول ما يبدأ يومه."
          : " — " + L("voteNoMoreExams", "ما فيه أيام امتحانات جاية في الجدول."));
      }
    }
    subscribeVoteAverages(todays);
    ["vote-avg-stars", "vote-stars-field", "vote-poll-field", "vote-comment-field", "vote-submit-btn", "vote-result", "vote-comments-wrap"]
      .forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.hidden = !todays.length;
      });
    if (votePreviewMode) {
      var previewBtn = document.getElementById("vote-submit-btn");
      if (previewBtn) previewBtn.disabled = false;
    }
    bindCommentSettings();
    // إذا تغيّر اليوم والصفحة مفتوحة: يختفي إعلان أمس فورًا، وحالة
    // «بعدين»/الظهور تتصفّر لليوم الجديد
    if (votePromptDay !== today) {
      votePromptDay = today;
      voteEntryPromptShown = false;
      votePromptDismissedThisEntry = false;
      var stalePrompt = document.getElementById("vote-prompt");
      if (stalePrompt) stalePrompt.hidden = true;
    }
    if (!todays.length) {
      var emptyPrompt = document.getElementById("vote-prompt");
      if (emptyPrompt) emptyPrompt.hidden = true;
    }
    // أول ما يدخل الموقع يطلع إعلان التقييم إذا فيه امتحان فتح تقييمه
    // وما قيّم — مرة وحدة في كل دخول، و«بعدين» يرجّعه الدخول الجاي
    // لين يقيّم، وبعد التقييم ما يطلع ذاك اليوم. المعاينة مثل الحقيقي.
    if (!voteEntryPromptShown && todays.length) {
      var firstPending = todays.filter(function (e) { return !hasVotedExam(voteKey(e)); })[0];
      showVotePrompt(firstPending || todays[0], false);
      var promptBox = document.getElementById("vote-prompt");
      if (promptBox && !promptBox.hidden) voteEntryPromptShown = true;
    }
    initEmojiPicker();
    var form = document.getElementById("vote-form");
    if (form.dataset.bound) { fillVoteForm(); return; }
    form.dataset.bound = "1";
    sel.addEventListener("change", fillVoteForm);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = document.getElementById("vote-error");
      if (votesClosed) {
        err.textContent = "🔒 التقييمات موقوفة الحين من الأدمن";
        return;
      }
      if (!sel.value) {
        err.textContent = L("voteNoExamsToday", "اليوم ما فيه امتحانات") + " 😄";
        return;
      }
      var star = form.querySelector('input[name="stars"]:checked');
      if (!star) {
        err.textContent = L("voteIncomplete", "اختر نجومك أولًا ⭐");
        return;
      }
      var moodInput = form.querySelector('input[name="mood"]:checked');
      if (!moodInput) {
        err.textContent = L("voteIncompleteMood", "اختر وحدة من العبارات أولًا 😄");
        return;
      }
      err.textContent = "";
      var moodLabelEl = moodInput.closest(".poll-option").querySelector(".poll-text");
      var mood = { value: moodInput.value, label: moodLabelEl ? moodLabelEl.textContent.trim() : moodInput.value };
      var commentText = commentsClosed ? "" : document.getElementById("vote-comment").value.trim();
      if (commentBlocked(commentText)) {
        err.textContent = "🚫 تعليقك فيه كلمة ما تنقبل هنا، عدّله وحاول مرة ثانية";
        return;
      }
      function saveLocal() {
        var votes = myVotes();
        if (votes[sel.value]) return false;
        votes[sel.value] = { stars: Number(star.value), mood: mood, comment: commentText, at: new Date().toISOString() };
        try { localStorage.setItem(votePreviewMode ? "thanawi-vote-preview-votes" : "thanawi-votes", JSON.stringify(votes)); } catch (e) {}
        bumpStat("votes"); renderVoteResult(); renderVoteStats(); updateVoteButton(); updateVoteShortcut();
        // قيّم أي امتحان اليوم: النافذة ما ترجع له مرة ثانية ذاك اليوم
        var promptBox = document.getElementById("vote-prompt");
        if (promptBox) promptBox.hidden = true;
        markVotePromptSeen(openVoteExams().map(voteKey));
        return true;
      }
      if (!votePreviewMode && typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
        var submitBtn = document.getElementById("vote-submit-btn");
        if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.sending = "1"; }
        var parts = sel.value.split("|");
        ThanawiDB.submitVote({
          examKey: sel.value, examDate: parts[0], examCode: parts.slice(1).join("|"),
          stars: Number(star.value), mood: mood.value, comment: commentText
        }).then(function () {
          if (submitBtn) delete submitBtn.dataset.sending;
          votedRemote[sel.value] = true;
          saveLocal(); updateVoteButton(); subscribeRemoteVotes(); subscribeRemoteComments();
        }).catch(function (e) {
          if (submitBtn) { delete submitBtn.dataset.sending; submitBtn.disabled = votesClosed; }
          if (e && e.code === "already-voted") {
            votedRemote[sel.value] = true; updateVoteButton();
            err.textContent = L("voteAlready", "قيّمت ذا الامتحان من قبل، صوتك محسوب وما ينحسب مرة ثانية ✅");
            subscribeRemoteVotes(); subscribeRemoteComments();
          } else if (e && e.code === "blocked-word") {
            err.textContent = "🚫 تعليقك فيه كلمة ما تنقبل هنا، عدّله وحاول مرة ثانية";
          } else if (e && e.code === "votes-closed") {
            votesClosed = true; updateCommentsAdminBar();
            err.textContent = "🔒 التقييمات موقوفة الحين من الأدمن";
          } else {
            // لا نحفظ محليًا كأنه انحسب: الصوت ما وصل، واختيارك باقي عشان تعيد الإرسال
            err.textContent = "ما انحفظ تقييمك — تأكد من النت واضغط «أرسل تقييمي» مرة ثانية";
          }
        });
      } else if (saveLocal()) {
        // المعاينة: تعليقك يظهر على طول في تعليقات الطلاب عشان تقراه وتتفاعل
        commentsOpen = true; subscribeRemoteComments();
      } else {
        updateVoteButton();
        err.textContent = L("voteAlready", "قيّمت ذا الامتحان من قبل، صوتك محسوب وما ينحسب مرة ثانية ✅");
      }
    });
    fillVoteForm();
  }

  // ---------- تسليم ملف للمشرف (محلي) ----------
  function initSubmit() {
    var sel = document.getElementById("submit-subject");
    if (!sel) return;
    sel.innerHTML = '<option value="">' + L("submitGeneral", "عام — يظهر في المصادر") + "</option>" +
      SUBJECT_CODES.map(function (c) {
        return '<option value="' + c + '">' + codeText(c) + " · " + levelName(primaryLevel(c)) + "</option>";
      }).join("");
    var submitForm = document.getElementById("submit-form");
    if (submitForm.dataset.bound) return;
    submitForm.dataset.bound = "1";
    submitForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = document.getElementById("submit-error");
      var title = document.getElementById("submit-title-input").value.trim();
      var url = document.getElementById("submit-url").value.trim();
      var fileInput = document.getElementById("submit-file-input");
      var file = fileInput.files && fileInput.files[0];
      if (!title) { err.textContent = L("submitNoTitle", "اكتب عنوان الملف أولًا"); return; }
      if (!url && !file) { err.textContent = L("submitNoFile", "ارفع الملف أو ضع رابطه أولًا"); return; }
      if (url && !/^https?:\/\//i.test(url)) { err.textContent = L("submitBadUrl", "رابط الملف لازم يبدأ بـ https://"); return; }
      err.textContent = "";
      var record = {
        title: title, subjectCode: sel.value,
        level: sel.value ? primaryLevel(sel.value) : 0,
        url: url, fileName: file ? file.name : "", fileSize: file ? file.size : 0,
        senderName: document.getElementById("submit-sender").value.trim(),
        note: document.getElementById("submit-note").value.trim(),
        status: "pending", at: new Date().toISOString()
      };
      var dbReady = typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured();
      // الملف الصغير (حتى ~600KB) يوصل المشرف داخل قاعدة البيانات نفسها؛
      // الأكبر يحتاج رابطًا لأن تخزين الملفات غير مفعّل.
      if (dbReady && file && !url && file.size > 600000) {
        err.textContent = "الملف كبير شوي — ارفعه على Drive وحط رابطه هنا عشان يوصل المشرف";
        return;
      }
      function finish(remoteOk) {
        var subs = loadJSON("thanawi-submissions", []);
        subs.push(record);
        try { localStorage.setItem("thanawi-submissions", JSON.stringify(subs)); } catch (e) {}
        bumpStat("submissions");
        document.getElementById("submit-result").innerHTML =
          '<p class="ok">' + L("submitDone", "وصل ملفك ✓ بيظهر في الموقع بعد مراجعة المشرف واعتماده.") + "</p>" +
          (dbReady && !remoteOk ? "<p>انحفظ على جهازك بس، ما وصل المشرف الحين — جرّب مرة ثانية بعد شوي</p>" : "");
        ev.target.reset();
      }
      if (!dbReady) { finish(false); return; }
      function send(fileDataUrl) {
        record.fileDataUrl = fileDataUrl || "";
        ThanawiDB.createSubmission(record).then(function (id) {
          record.remoteId = id; finish(true);
        }).catch(function () { finish(false); });
      }
      if (file && !url) {
        var reader = new FileReader();
        reader.onload = function () { send(String(reader.result || "")); };
        reader.onerror = function () { finish(false); };
        reader.readAsDataURL(file);
      } else {
        send("");
      }
    });
  }

  function initLevels() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-pick-level]"), function (btn) {
      btn.addEventListener("click", function () {
        var lv = Number(btn.getAttribute("data-pick-level"));
        state.level = lv; state.query = "";
        document.getElementById("search").value = "";
        document.querySelectorAll(".year-filter .chip").forEach(function (c) {
          c.classList.toggle("active", Number(c.getAttribute("data-level")) === lv);
        });
        renderSubjects();
        if (window.ThanawiSideMenu) ThanawiSideMenu.show("subjects");
        else document.getElementById("subjects").scrollIntoView({ behavior: "smooth" });
      });
    });
  }


  // عدّاد زوار حقيقي عبر Firestore: زيارة واحدة لكل جلسة متصفح،
  // وزائر فريد لكل جهاز. بلا إعداد قاعدة بيانات يبقى الرقم «—» دون أرقام وهمية.
  function initVisitorCounter() {
    // الأرقام للأدمن بس في لوحة المشرف، مو مكشوفة للزوار في التذييل.
    if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
    ThanawiDB.subscribeVisitorStats(function (s) {
      window.__thanawiVisitorStats = { visits: Number(s.visits || 0), uniqueVisitors: Number(s.uniqueVisitors || 0) };
      try { window.dispatchEvent(new Event("thanawi-visitor-stats")); } catch (e) {}
    }, function () {});
    var counted = false;
    try { counted = sessionStorage.getItem("thanawi-visit-counted") === "1"; } catch (e) {}
    if (!counted) {
      ThanawiDB.recordVisit().then(function () {
        try { sessionStorage.setItem("thanawi-visit-counted", "1"); } catch (e) {}
      }).catch(function () {});
    }
  }

  function initExamsFold() {
    var exams = document.getElementById("exams");
    if (!exams) return;
    try {
      var saved = localStorage.getItem("thanawi-exams-open");
      if (saved === "0") exams.open = false;
      else if (saved === "1") exams.open = true;
    } catch (e) {}
    exams.addEventListener("toggle", function () {
      try { localStorage.setItem("thanawi-exams-open", exams.open ? "1" : "0"); } catch (e) {}
    });
  }

  function init() {
    initExamsFold();
    renderStats(); renderSubjects(); renderExams(); renderGolden(); startCountdowns(); initLevels(); initVote(); initSubmit(); bumpStat("visits"); initVisitorCounter();
    document.getElementById("search").addEventListener("input", function (ev) {
      state.query = ev.target.value; renderSubjects();
    });
    Array.prototype.forEach.call(document.querySelectorAll(".year-filter .chip"), function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".year-filter .chip").forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        state.level = Number(chip.getAttribute("data-level"));
        renderSubjects();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".sem-filter .chip"), function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".sem-filter .chip").forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        state.sem = Number(chip.getAttribute("data-sem"));
        renderSubjects();
      });
    });
    var deepParams = new URLSearchParams(location.search);
    var subjectParam = deepParams.get("subject");
    var fileParam = deepParams.get("file");
    var broadcastParam = deepParams.get("broadcast");
    if (subjectParam && SUBJECT_CODES.indexOf(subjectParam) !== -1) {
      openSubject(subjectParam, true);
      if (fileParam) {
        var fileEl = null;
        Array.prototype.forEach.call(document.querySelectorAll("#dialog-body [data-file-key]"), function(el){
          if (!fileEl && el.getAttribute("data-file-key") === fileParam) fileEl = el;
        });
        highlightDeepTarget(fileEl);
      }
    }
    if (broadcastParam) {
      if (window.ThanawiSideMenu) ThanawiSideMenu.show("golden");
      var cardEl = null;
      Array.prototype.forEach.call(document.querySelectorAll("[data-broadcast-key]"), function(el){
        if (!cardEl && el.getAttribute("data-broadcast-key") === broadcastParam) cardEl = el;
      });
      if (cardEl) {
        var fold = cardEl.closest ? cardEl.closest("details") : null;
        if (fold) fold.open = true;
        highlightDeepTarget(cardEl);
      }
    }
    document.getElementById("toggle-subjects").addEventListener("click", function () {
      state.expanded = !state.expanded; renderSubjects();
    });
    var pastBox = document.getElementById("past-exams");
    document.getElementById("toggle-past").addEventListener("click", function () {
      pastBox.hidden = !pastBox.hidden;
      this.setAttribute("aria-expanded", pastBox.hidden ? "false" : "true");
    });
    var dialog = document.getElementById("subject-dialog");
    function closeSubjectDialog() { dialog.hidden = true; cleanupSubjectRating(); }
    document.getElementById("dialog-close").addEventListener("click", closeSubjectDialog);
    dialog.addEventListener("click", function (ev) { if (ev.target === dialog) closeSubjectDialog(); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !dialog.hidden) closeSubjectDialog(); });
    // وصلة جدول الامتحانات بالمواد: ضغط المادة في الجدول (أقرب امتحان
    // والقادمة والماضية) ينقل الطالب لمحتوى المادة. في وضع تحرير
    // المشرف الضغطة للتحرير، فما تفتح النافذة.
    document.addEventListener("click", function (ev) {
      var link = ev.target.closest ? ev.target.closest("[data-open-subject]") : null;
      if (!link || document.body.classList.contains("admin-editing")) return;
      var code = link.getAttribute("data-open-subject");
      if (code) openSubject(code);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.main-nav a[href^="#"]'), function (a) {
      a.addEventListener("click", function () {
        var target = document.querySelector(a.getAttribute("href"));
        if (target && target.tagName === "DETAILS") target.open = true;
        if (target && target.closest && target.closest("details")) target.closest("details").open = true;
      });
    });
    if (typeof SiteAdmin !== "undefined") {
      SiteAdmin.onLabelsChanged = function () {
        renderStats(); renderSubjects(); renderExams(); renderGolden(); startCountdowns(); initLevels(); initVote(); initSubmit(); bumpStat("visits");
        if (currentSubjectCode && !document.getElementById("subject-dialog").hidden) openSubject(currentSubjectCode);
        var pastLabel = document.querySelector("#toggle-past [data-edit-label]");
        if (pastLabel) pastLabel.textContent = L("pastExams", "الامتحانات الماضية");
      };
    }
  }

  if (typeof document !== "undefined" && document.getElementById("subject-grid")) init();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { filterSubjects: filterSubjects, subjectPlacements: subjectPlacements, primaryLevel: primaryLevel, normalize: normalize, planSubjects: planSubjects, finishedExams: finishedExams, examEndsAt: examEndsAt, voteStats: voteStats, bahrainTodayISO: bahrainTodayISO, voteExamsForDay: voteExamsForDay, examStartsAt: examStartsAt, examVoteOpensAt: examVoteOpensAt, nextVoteOpenAt: nextVoteOpenAt, nextExamDay: nextExamDay, goldenTimes: goldenTimes, countdownText: countdownText, countdownState: countdownState, shouldPromptVote: shouldPromptVote, openVoteExamForSubject: openVoteExamForSubject, subjectRatingExamsFor: subjectRatingExamsFor };
  }
})();
