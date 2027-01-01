// حاسبة المعدل الفصلي والتراكمي — معدل موزون بالساعات
// المواد من SUBJECT_CODES في data.js (بيانات الموقع نفسها) حسب المستوى من مئات الرمز.
// الساعات من جدول «الكتب الدراسية المقررة على التعليم الثانوي 2026-2027» الرسمي (edunet.bh/manual/books2026/books2.pdf) عمود «عدد الساعات»،
// وتوزيع المقررات المزدوجة (4+2) من خطة الطلاب: الكامل 4 والجزئي 2. مواد غير موثقة: انر215، تلم211، حيا210، حيا311، اجا212 (ساعاتها فاضية يدخلها الطالب).
// الفصلي = مجموع (الدرجة × الساعات) ÷ مجموع ساعات المواد المدرجة درجتها
// التراكمي = مجموع (معدل كل فصل قديم × ساعاته) + نقاط الفصل الحالي، مقسومًا على مجموع الساعات.
// أول فصل (ما فيه فصول قديمة): ما فيه معدل تراكمي، بس الفصلي.
(function () {
  "use strict";
  var KEY = "thanawi-gpa-v2";
  var DEFAULT_HOURS = 2;
  var SUBJECT_HOURS = {};
  "عرب101 عرب102 عرب201 عرب221 انج101 انج102 انج201 انج217 انج218 انج301 ريض151 ريض152 ريض364 قصد101 مال111 كيم211 كيم315 حيا211 حيا316 فيز217 فيز312 بنك211 محا212".split(" ").forEach(function (c) { SUBJECT_HOURS[c] = 4; });
  "اجا102 اجا103 اجا210 اجا221 اجا312 ادر111 ادر215 اسر102 اسر211 بدن101 بدن201 بدن301 بدن313 تقن107 تقن108 تقن221 حيا102 حيا215 دين101 دين201 دين301 دين302 ريض253 ريض261 ريض362 ريض365 عرب213 عرب301 فيز102 فيز210 فيز311 قصد211 قصد312 كيم102 كيم317 وطن101 وطن201 وطن301 انس211 انس311 تام211 فنو211 جود210".split(" ").forEach(function (c) { SUBJECT_HOURS[c] = 2; });

  var PLAN = (typeof SubjectDivision!=="undefined") ? SubjectDivision.PLAN : {};
  var TYPE_LABEL = (typeof SubjectDivision!=="undefined") ? SubjectDivision.TYPE_LABEL : {};
  function planSubjects(level,sem,track){ return (typeof SubjectDivision!=="undefined") ? SubjectDivision.planSubjects(level,sem,track) : []; }
  function hoursOf(code) { return SUBJECT_HOURS[code] !== undefined ? SUBJECT_HOURS[code] : ""; }
  function calc(rows, oldSemesters) {
    var points = 0, hours = 0;
    (rows || []).forEach(function (r) {
      if (r.grade === "" || r.grade === null || r.grade === undefined) return;
      var h = Number(r.hours), g = Number(r.grade);
      if (isFinite(h) && isFinite(g) && h > 0 && g >= 0 && g <= 100) { points += g * h; hours += h; }
    });
    var sem = hours ? points / hours : null;
    // الفصول القديمة: كل فصل بمعدله الفصلي وساعاته
    var oldPoints = 0, oldHours = 0, oldCount = 0;
    (oldSemesters || []).forEach(function (o) {
      if (!o || o.gpa === "" || o.gpa === null || o.gpa === undefined ||
          o.hours === "" || o.hours === null || o.hours === undefined) return;
      var h = Number(o.hours), g = Number(o.gpa);
      if (isFinite(h) && isFinite(g) && h > 0 && g >= 0 && g <= 100) { oldPoints += g * h; oldHours += h; oldCount++; }
    });
    // أول فصل (ما فيه فصل قديم): ما فيه تراكمي أصلًا
    var cum = null, totalHours = hours;
    if (sem !== null && oldCount > 0) {
      cum = (oldPoints + points) / (oldHours + hours);
      totalHours = oldHours + hours;
    }
    return { semester: sem, cumulative: cum, hours: hours, totalHours: totalHours, points: points, oldCount: oldCount, oldHours: oldHours };
  }
  function levelOf(code) {
    var m = String(code).match(/(\d)/);
    return m ? Number(m[1]) : 0;
  }
  function subjectsOf(level) {
    if (typeof SUBJECT_CODES === "undefined") return [];
    return SUBJECT_CODES.filter(function (c) { return levelOf(c) === level; });
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { calc: calc, levelOf: levelOf, hoursOf: hoursOf, planSubjects: planSubjects, PLAN: PLAN };
  if (typeof document === "undefined") return;
  var list = document.getElementById("gpa-rows");
  if (!list) return;
  var oldList = document.getElementById("gpa-old-list");
  var KEY3 = "thanawi-gpa-v3";
  var OLD_NAMES = ["الفصل الأول", "الفصل الثاني", "الفصل الثالث", "الفصل الرابع", "الفصل الخامس"];
  var state = { level: 1, sem: 1, track: "a", levels: {}, oldSemesters: [{ gpa: "", hours: "" }] };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY3) || "null");
    if (saved && saved.levels) {
      state = saved;
      if (!Array.isArray(state.oldSemesters)) {
        // ترحيل من النسخة السابقة: المعدل السابق وساعاته يصيران فصلًا قديمًا واحدًا
        state.oldSemesters = (state.prevGpa || state.prevHours)
          ? [{ gpa: state.prevGpa || "", hours: state.prevHours || "" }] : [{ gpa: "", hours: "" }];
      }
      delete state.prevGpa; delete state.prevHours; delete state.wantCum;
      if (!state.oldSemesters.length) state.oldSemesters = [{ gpa: "", hours: "" }];
      state.oldSemesters = state.oldSemesters.slice(0, OLD_NAMES.length);
    }
    else {
      // ترحيل من النسخة السابقة: المواد اللي فيها درجة تصير مختارة
      var old = JSON.parse(localStorage.getItem(KEY) || "null");
      if (old && old.levels) {
        state.level = old.level || 1;
        state.oldSemesters = (old.prevGpa || old.prevHours)
          ? [{ gpa: old.prevGpa || "", hours: old.prevHours || "" }] : [{ gpa: "", hours: "" }];
        Object.keys(old.levels).forEach(function (lv) {
          state.levels[lv] = (old.levels[lv] || []).filter(function (r) {
            return r.name && r.grade !== "" && r.grade !== null && r.grade !== undefined;
          });
        });
      }
    }
  } catch (e) {}
  // إصلاح حالة محفوظة خربانة: ضغط زر الفصل كان يحوّل المستوى إلى NaN وينحفظ null،
  // فتنهار الحاسبة قبل الرسم وتطلع فاضية. نرجّع أي قيمة غير صالحة لافتراضيها.
  state.level = [1, 2, 3].indexOf(Number(state.level)) >= 0 ? Number(state.level) : 1;
  state.sem = [1, 2].indexOf(Number(state.sem)) >= 0 ? Number(state.sem) : 1;
  if (!state.levels || typeof state.levels !== "object") state.levels = {};
  if (!state.seeded || typeof state.seeded !== "object") state.seeded = {};
  if (!state.deletedAll || typeof state.deletedAll !== "object") state.deletedAll = {};
  if (!Array.isArray(state.oldSemesters) || !state.oldSemesters.length) state.oldSemesters = [{ gpa: "", hours: "" }];
  function tracksOf(level) { return (PLAN[level] && PLAN[level].tracks) || []; }
  function trackValid() { return tracksOf(state.level).some(function (t) { return t[0] === state.track; }); }
  if (!trackValid() && tracksOf(state.level).length) state.track = tracksOf(state.level)[0][0];
  function comboKey() { return state.level + "-" + state.sem + "-" + state.track; }
  // ترحيل صفوف النسخة السابقة (حسب المستوى بس) لأول تقسيم من ذاك المستوى
  [1,2,3].forEach(function (lv) {
    if (Array.isArray(state.levels[lv]) && state.levels[lv].length && tracksOf(lv).length) {
      var k = lv + "-1-" + tracksOf(lv)[0][0];
      if (!state.levels[k]) state.levels[k] = state.levels[lv];
    }
    delete state.levels[lv];
  });
  // تصحيح أول ثانوي 2027-01-02: تقن107 فصل أول مشترك ساعتين، تقن108 فصل ثانٍ مشترك ساعتين،
  // وتقن106 مو موجودة. القوائم المحفوظة عند الطلاب من قبل التصحيح تنعاد من الخطة مع حفظ درجاتهم،
  // وتنشال منها تقن106 ومواد الفصل الغلط (وطن/اجا/تقن108 من الأول، تقن107 من الثاني).
  if (state.planVersion !== "2027-01-02-grade1-taqan") {
    var wrongSem = { 1: ["تقن106", "تقن108", "اجا102", "وطن101"], 2: ["تقن106", "تقن107"] };
    [1, 2].forEach(function (sem) {
      ["a", "b"].forEach(function (track) {
        var k = "1-" + sem + "-" + track;
        var prev = state.levels[k] || [];
        var byName = {};
        prev.forEach(function (r) { byName[r.name] = r; });
        var plan = planSubjects(1, sem, track);
        var merged = plan.map(function (item) {
          var old = byName[item.code];
          return { name: item.code, hours: item.hours, type: item.type, grade: old ? old.grade : "" };
        });
        prev.forEach(function (r) {
          if (wrongSem[sem].indexOf(r.name) >= 0) return;
          if (!plan.some(function (item) { return item.code === r.name; })) merged.push(r);
        });
        state.levels[k] = merged;
        state.seeded[k] = true;
        delete state.deletedAll[k];
      });
    });
    state.planVersion = "2027-01-02-grade1-taqan";
    save();
  }
  function rows() {
    var k = comboKey();
    if (!state.seeded) state.seeded = {};
    var plan = planSubjects(state.level, state.sem, state.track);
    if (!plan.length) plan = subjectsOf(state.level).map(function (c) { return { code: c, hours: hoursOf(c), type: "" }; });
    // تقسيم انزرع فاضيًا من حالة خربانة يرجع ينزرع، إلا إذا الطالب حذف مواده كلها بنفسه
    if (!state.seeded[k] || (!state.deletedAll[k] && !(state.levels[k] || []).length && plan.length)) {
      var prev = state.levels[k] || [];
      var byName = {};
      prev.forEach(function (r) { byName[r.name] = r; });
      var merged = plan.map(function (item) {
        var old = byName[item.code];
        return { name: item.code, hours: item.hours, type: item.type, grade: old ? old.grade : "" };
      });
      prev.forEach(function (r) {
        if (!plan.some(function (item) { return item.code === r.name; })) merged.push(r);
      });
      state.levels[k] = merged;
      state.seeded[k] = true;
    }
    return state.levels[k] || (state.levels[k] = []);
  }
  function isPicked(code) { return rows().some(function (r) { return r.name === code; }); }
  function hoursLabel(h) {
    if (h === "" || h === null || h === undefined) return "ساعاتها؟";
    return Number(h) === 2 ? "ساعتين" : Number(h) + " ساعات";
  }
  function fmt(n) { return n === null ? "—" : (Math.round(n * 100) / 100).toFixed(2) + "%"; }
  function save() { try { localStorage.setItem(KEY3, JSON.stringify(state)); } catch (e) {} }
  function update() {
    var r = calc(rows(), state.oldSemesters);
    document.getElementById("gpa-semester").textContent = fmt(r.semester);
    document.getElementById("gpa-hours-total").textContent = r.hours ? String(r.hours) : "—";
    document.getElementById("gpa-empty").hidden = rows().length > 0;
    document.getElementById("gpa-add-old").hidden = state.oldSemesters.length >= OLD_NAMES.length;
    // التراكمي يظهر بس إذا فيه فصل قديم مكتمل وفصل حالي محسوب
    var showCum = r.cumulative !== null;
    document.getElementById("gpa-cum-results").hidden = !showCum;
    document.getElementById("gpa-cumulative").textContent = fmt(r.cumulative);
    document.getElementById("gpa-all-hours").textContent = showCum ? String(r.totalHours) : "—";
  }
  function renderOld() {
    oldList.innerHTML = "";
    state.oldSemesters.forEach(function (o, i) {
      var row = document.createElement("div");
      row.className = "gpa-row gpa-old-row";
      row.innerHTML =
        '<span class="gpa-old-name"></span>' +
        '<input class="gpa-old-gpa" type="number" inputmode="decimal" min="0" max="100" step="0.01" placeholder="معدله الفصلي %" aria-label="معدل الفصل السابق">' +
        '<input class="gpa-old-hours" type="number" inputmode="decimal" min="0" step="0.5" placeholder="ساعاته" aria-label="ساعات الفصل السابق">' +
        '<button type="button" class="gpa-del" aria-label="احذف الفصل السابق">✕</button>';
      row.querySelector(".gpa-old-name").textContent = OLD_NAMES[i] || ("الفصل " + (i + 1));
      var gpa = row.querySelector(".gpa-old-gpa");
      var hrs = row.querySelector(".gpa-old-hours");
      gpa.value = o.gpa; hrs.value = o.hours;
      gpa.addEventListener("input", function () { state.oldSemesters[i].gpa = gpa.value; save(); update(); });
      hrs.addEventListener("input", function () { state.oldSemesters[i].hours = hrs.value; save(); update(); });
      row.querySelector(".gpa-del").addEventListener("click", function () {
        state.oldSemesters.splice(i, 1); save(); render();
      });
      oldList.appendChild(row);
    });
  }
  function render() {
    document.querySelectorAll(".gpa-level[data-level]").forEach(function (b) {
      b.classList.toggle("active", Number(b.dataset.level) === state.level);
    });
    document.querySelectorAll(".gpa-sem[data-sem]").forEach(function (b) {
      b.classList.toggle("active", Number(b.dataset.sem) === state.sem);
    });
    var trackBox = document.getElementById("gpa-tracks");
    if (trackBox) {
      trackBox.innerHTML = "";
      tracksOf(state.level).forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "gpa-level" + (t[0] === state.track ? " active" : "");
        b.textContent = t[1];
        b.addEventListener("click", function () { state.track = t[0]; save(); render(); });
        trackBox.appendChild(b);
      });
    }
    list.innerHTML = "";
    rows().forEach(function (r, i) {
      var row = document.createElement("div");
      row.className = "gpa-row gpa-picked-row";
      var known = r.hours !== "" && r.hours !== null && r.hours !== undefined;
      row.innerHTML =
        '<a class="gpa-picked-name" href="index.html?subject=' + encodeURIComponent(r.name) + '#subjects" title="شوف محتوى المادة"></a>' +
        (known
          ? '<span class="gpa-hours-badge"></span>'
          : '<input class="gpa-hours" type="number" inputmode="decimal" min="0" step="0.5" placeholder="ساعاتها" aria-label="ساعات المادة">') +
        '<input class="gpa-grade" type="number" inputmode="decimal" min="0" max="100" step="0.01" placeholder="درجتك %" aria-label="الدرجة">' +
        '<button type="button" class="gpa-del" aria-label="احذف المادة">✕</button>';
      row.querySelector(".gpa-picked-name").textContent = r.name;
      if (known) {
        row.querySelector(".gpa-hours-badge").textContent = hoursLabel(r.hours) + (r.type ? " · " + r.type : "");
      } else {
        var hours = row.querySelector(".gpa-hours");
        hours.value = r.hours;
        hours.addEventListener("input", function () { rows()[i].hours = hours.value; save(); update(); });
      }
      var grade = row.querySelector(".gpa-grade");
      grade.value = r.grade;
      grade.addEventListener("input", function () { rows()[i].grade = grade.value; save(); update(); });
      row.querySelector(".gpa-del").addEventListener("click", function () {
        rows().splice(i, 1);
        if (!rows().length) state.deletedAll[comboKey()] = true;
        save(); render();
      });
      list.appendChild(row);
    });
    renderOld();
    update();
  }
  // أزرار المستوى بس: أزرار الفصل تحمل نفس الكلاس، وربطها هنا كان يخرب المستوى
  document.querySelectorAll(".gpa-level[data-level]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.level = Number(b.dataset.level);
      if (!trackValid() && tracksOf(state.level).length) state.track = tracksOf(state.level)[0][0];
      save(); render();
    });
  });
  document.querySelectorAll(".gpa-sem[data-sem]").forEach(function (b) {
    b.addEventListener("click", function () { state.sem = Number(b.dataset.sem); save(); render(); });
  });
  document.getElementById("gpa-add").addEventListener("click", function () {
    var nameEl = document.getElementById("gpa-custom-name");
    var hoursEl = document.getElementById("gpa-custom-hours");
    var name = nameEl.value.trim();
    if (!name || isPicked(name)) { nameEl.focus(); return; }
    delete state.deletedAll[comboKey()];
    rows().push({ name: name, hours: SUBJECT_HOURS[name] !== undefined ? SUBJECT_HOURS[name] : hoursEl.value, grade: "" });
    nameEl.value = ""; hoursEl.value = "";
    save(); render();
    var grades = list.querySelectorAll(".gpa-grade");
    if (grades.length) grades[grades.length - 1].focus();
  });
  document.getElementById("gpa-clear").addEventListener("click", function () {
    if (state.seeded) delete state.seeded[comboKey()];
    if (state.deletedAll) delete state.deletedAll[comboKey()];
    state.levels[comboKey()] = [];
    state.oldSemesters = [{ gpa: "", hours: "" }];
    save(); render();
  });
  document.getElementById("gpa-add-old").addEventListener("click", function () {
    if (state.oldSemesters.length >= OLD_NAMES.length) return;
    state.oldSemesters.push({ gpa: "", hours: "" });
    save(); render();
    var inputs = oldList.querySelectorAll(".gpa-old-gpa");
    if (inputs.length) inputs[inputs.length - 1].focus();
  });
  render();
})();
