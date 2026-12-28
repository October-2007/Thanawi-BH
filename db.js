// ربط Firestore لموقع Thanawi BH — أصوات التقييم، التعليقات، تسليمات
// الملفات، وتعديلات المشرف. يعمل فقط إذا امتلأ firebase-config.js؛
// غير ذلك يبقى الموقع على الحفظ المحلي (localStorage) كما هو.
(function () {
  "use strict";

  var SDK_VERSION = "10.14.1";
  var cfg = (typeof window !== "undefined" && window.THANAWI_FIREBASE_CONFIG) || {};
  var adminEmail = (typeof window !== "undefined" && window.THANAWI_ADMIN_EMAIL) || "";

  function isPlaceholder(v) {
    return !v || typeof v !== "string" || v.indexOf("PUT_") === 0;
  }
  function isConfigured() {
    return !isPlaceholder(cfg.apiKey) && !isPlaceholder(cfg.appId) &&
      !isPlaceholder(cfg.projectId) && !isPlaceholder(cfg.authDomain);
  }

  var app = null, auth = null, db = null;
  var initPromise = null;
  var authListeners = [];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("تعذّر تحميل مكتبة Firebase")); };
      document.head.appendChild(s);
    });
  }

  function init() {
    if (!isConfigured()) return Promise.reject(new Error("إعداد Firebase ناقص في firebase-config.js"));
    if (initPromise) return initPromise;
    var base = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";
    initPromise = loadScript(base + "firebase-app-compat.js")
      .then(function () { return loadScript(base + "firebase-auth-compat.js"); })
      .then(function () { return loadScript(base + "firebase-firestore-compat.js"); })
      .then(function () {
        app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(cfg);
        auth = window.firebase.auth();
        db = window.firebase.firestore();
        auth.onAuthStateChanged(function (user) {
          authListeners.forEach(function (cb) { try { cb(user); } catch (e) {} });
        });
        return { app: app, auth: auth, db: db };
      })
      .catch(function (err) { initPromise = null; throw err; });
    return initPromise;
  }

  function serverTime() { return window.firebase.firestore.FieldValue.serverTimestamp(); }

  // هوية مجهولة لهذا المتصفح/الجهاز (للعدّاد والحماية)؛ كل إرسال تقييم صوت جديد
  function ensureUser() {
    return init().then(function () {
      if (auth.currentUser) return auth.currentUser;
      return auth.signInAnonymously().then(function (cred) { return cred.user; });
    });
  }


  // ---------- أصوات تقييم الامتحان (نتائجها عامة) ----------
  function subscribeVotes(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("votes").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function submitVote(vote) {
    return ensureUser().then(function (user) {
      return Promise.all([
        db.collection("siteSettings").doc("comments").get(),
        db.collection("siteSettings").doc("votes").get()
      ]).then(function (snaps) {
        if (snaps[1].exists && snaps[1].data() && snaps[1].data().closed === true) {
          var e = new Error("votes-closed"); e.code = "votes-closed"; throw e;
        }
        if (snaps[0].exists && snaps[0].data() && snaps[0].data().closed === true) {
          vote = Object.assign({}, vote, { comment: "" });
        }
      }).then(function () { return user; });
    }).then(function (user) {
      // صوت واحد لكل شخص/جهاز لكل امتحان: مستند ثابت، والإرسال الثاني لا يُحتسب
      var id = vote.examDate + "_" + vote.examCode + "__" + user.uid;
      var ref = db.collection("votes").doc(id);
      return db.runTransaction(function (tx) {
        return tx.get(ref).then(function (snap) {
          if (snap.exists) {
            var e = new Error("already-voted"); e.code = "already-voted"; throw e;
          }
          tx.set(ref, {
            examKey: vote.examKey, examCode: vote.examCode, examDate: vote.examDate,
            uid: user.uid, stars: vote.stars, mood: vote.mood,
            createdAt: serverTime(), updatedAt: serverTime()
          });
          var comment = (vote.comment || "").trim();
          if (comment) {
            tx.set(db.collection("voteComments").doc(id), {
              examKey: vote.examKey, examCode: vote.examCode, examDate: vote.examDate,
              uid: user.uid, comment: comment.slice(0, 1000),
              stars: vote.stars, mood: vote.mood,
              createdAt: serverTime(), updatedAt: serverTime()
            });
          }
        });
      });
    });
  }


  // ---------- تعليقات الطلاب العامة + لايك/دس لايك ----------
  function subscribeComments(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("voteComments").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function subscribeReactions(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("commentReactions").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // لايك/دس لايك واحد لكل شخص على كل تعليق، قابل للتبديل أو الإلغاء (reaction=null)
  function setReaction(commentId, examKey, reaction) {
    return ensureUser().then(function (user) {
      var ref = db.collection("commentReactions").doc(commentId + "__" + user.uid);
      if (!reaction) return ref.delete();
      return ref.get().then(function (snap) {
        if (snap.exists) {
          return ref.update({ reaction: reaction, updatedAt: serverTime() });
        }
        return ref.set({
          commentId: commentId, examKey: examKey, uid: user.uid,
          reaction: reaction, createdAt: serverTime(), updatedAt: serverTime()
        });
      });
    });
  }

  // تفاعل إيموجي واحد بس لكل شخص على كل تعليق، بمستند ثابت
  // <commentId>__<uid>: اختيار إيموجي ثانٍ يبدّل الأول، والضغط على نفسه
  // يلغيه. المستندات القديمة المتعددة <commentId>__<uid>__<emoji> تُمحى
  // عند أول تفاعل جديد لصاحبها، والعرض يحسب واحدًا بس لكل شخص.
  function subscribeEmojiReactions(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("commentEmojiReactions").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // on=true يحط ذا الإيموجي (يبدّل أي إيموجي سابق له على نفس التعليق)،
  // وon=false يلغيه
  function setEmojiReaction(commentId, examKey, emoji, on) {
    return ensureUser().then(function (user) {
      var col = db.collection("commentEmojiReactions");
      var ref = col.doc(commentId + "__" + user.uid);
      return col.where("commentId", "==", commentId).get().then(function (snap) {
        var batch = db.batch();
        snap.forEach(function (doc) {
          var d = doc.data();
          if (d && d.uid === user.uid && doc.id !== ref.id) batch.delete(doc.ref);
        });
        if (!on) {
          batch.delete(ref);
        } else {
          batch.set(ref, {
            commentId: commentId, examKey: examKey, uid: user.uid,
            emoji: emoji, createdAt: serverTime(), updatedAt: serverTime()
          }, { merge: true });
        }
        return batch.commit();
      });
    });
  }

  // حذف تعليق (للأدمن بحساب Google فقط) مع تفاعلاته (لايك/دس لايك وإيموجي)
  function deleteComment(commentId) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("حذف التعليقات للأدمن بحساب Google فقط");
      return Promise.all([
        db.collection("commentReactions").where("commentId", "==", commentId).get(),
        db.collection("commentEmojiReactions").where("commentId", "==", commentId).get()
      ]).then(function (snaps) {
        var batch = db.batch();
        snaps.forEach(function (snap) {
          snap.forEach(function (doc) { batch.delete(doc.ref); });
        });
        batch.delete(db.collection("voteComments").doc(commentId));
        return batch.commit();
      });
    });
  }

  // حذف تقييم كامل (للأدمن بحساب Google فقط) مع تعليقه وتفاعلاته؛
  // ينعكس الحذف على كل الطلاب من اشتراكات Firestore مباشرة.
  function deleteVote(voteId) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("حذف التقييمات للأدمن بحساب Google فقط");
      return Promise.all([
        db.collection("commentReactions").where("commentId", "==", voteId).get(),
        db.collection("commentEmojiReactions").where("commentId", "==", voteId).get()
      ]).then(function (snaps) {
        var batch = db.batch();
        snaps.forEach(function (snap) {
          snap.forEach(function (doc) { batch.delete(doc.ref); });
        });
        batch.delete(db.collection("voteComments").doc(voteId));
        batch.delete(db.collection("votes").doc(voteId));
        return batch.commit();
      });
    });
  }

  // إغلاق/فتح التعليقات أو التقييمات على الموقع كله (حالة عامة في Firestore)
  function subscribeSetting(docId, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("siteSettings").doc(docId).onSnapshot(function (snap) {
        onData(snap.exists && snap.data() && snap.data().closed === true);
      }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }
  function subscribeCommentSettings(onData, onError) {
    return subscribeSetting("comments", onData, onError);
  }
  function subscribeVoteSettings(onData, onError) {
    return subscribeSetting("votes", onData, onError);
  }

  function setSettingClosed(docId, closed, label) {
    return init().then(function () {
      var user = auth.currentUser;
      if (!isAdminUser(user)) throw new Error(label + " للأدمن بحساب Google فقط");
      return db.collection("siteSettings").doc(docId).set({
        closed: !!closed, updatedAt: serverTime(), updatedBy: user.uid
      });
    });
  }
  function setCommentsClosed(closed) {
    return setSettingClosed("comments", closed, "تسكير التعليقات");
  }
  function setVotesClosed(closed) {
    return setSettingClosed("votes", closed, "إيقاف التقييمات");
  }

  function myUid() {
    return ensureUser().then(function (user) { return user.uid; });
  }

  // ---------- عدّاد الزوار الحقيقي (زيارات + زوار فريدين لكل جهاز) ----------
  function recordVisit() {
    return ensureUser().then(function (user) {
      var visitorRef = db.collection("visitors").doc(user.uid);
      var statsRef = db.collection("siteStats").doc("main");
      return db.runTransaction(function (tx) {
        return Promise.all([tx.get(visitorRef), tx.get(statsRef)]).then(function (snaps) {
          var vSnap = snaps[0], sSnap = snaps[1];
          var now = serverTime();
          if (vSnap.exists) {
            tx.update(visitorRef, { visits: (vSnap.data().visits || 0) + 1, lastSeen: now });
          } else {
            tx.set(visitorRef, { uid: user.uid, visits: 1, firstSeen: now, lastSeen: now });
          }
          if (sSnap.exists) {
            var s = sSnap.data();
            tx.update(statsRef, {
              visits: (s.visits || 0) + 1,
              uniqueVisitors: (s.uniqueVisitors || 0) + (vSnap.exists ? 0 : 1),
              updatedAt: now
            });
          } else {
            tx.set(statsRef, { visits: 1, uniqueVisitors: 1, updatedAt: now });
          }
        });
      });
    });
  }

  function subscribeVisitorStats(onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("siteStats").doc("main").onSnapshot(function (snap) {
        onData(snap.exists ? snap.data() : { visits: 0, uniqueVisitors: 0 });
      }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // ---------- تسليمات ملفات الزوار (يقرأها المشرف فقط) ----------
  function createSubmission(sub) {
    return ensureUser().then(function (user) {
      var data = {
        title: sub.title.slice(0, 200),
        subjectCode: sub.subjectCode || "",
        kind: (sub.kind === "summary" || sub.kind === "exam") ? sub.kind : "",
        level: sub.level || 0,
        url: sub.url || "",
        fileName: sub.fileName || "",
        fileSize: sub.fileSize || 0,
        fileDataUrl: sub.fileDataUrl || "",
        senderName: (sub.senderName || "").slice(0, 100),
        teacherName: (sub.teacherName || "").slice(0, 100),
        note: (sub.note || "").slice(0, 1000),
        status: "pending",
        uid: user.uid,
        createdAt: serverTime()
      };
      return db.collection("submissions").add(data).then(function (ref) { return ref.id; });
    });
  }

  function listSubmissions() {
    return init().then(function () {
      return db.collection("submissions").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) {
            var d = doc.data(); d.id = doc.id; list.push(d);
          });
          return list;
        });
    });
  }

  function updateSubmission(id, status) {
    return init().then(function () {
      return db.collection("submissions").doc(id).update({
        status: status,
        reviewedAt: serverTime(),
        reviewedBy: auth.currentUser ? auth.currentUser.uid : ""
      });
    });
  }


  // ---------- ملفات مرفوعة من الطلاب (أجزاء في Firestore، حد 5MB) ----------
  // الملف معلّق (pending) ولا يقرأ أجزاءه إلا الأدمن أو صاحبه، وبعد اعتماد
  // الأدمن تصير الأجزاء عامة فينزّله الكل من بطاقة المادة.
  var UPLOAD_CHUNK = 600000;
  function createUploadedFile(meta, base64) {
    return ensureUser().then(function (user) {
      var chunks = [];
      for (var i = 0; i < base64.length; i += UPLOAD_CHUNK) chunks.push(base64.slice(i, i + UPLOAD_CHUNK));
      var data = {
        title: String(meta.title || "").slice(0, 200),
        subjectCode: meta.subjectCode || "",
        kind: (meta.kind === "summary" || meta.kind === "exam") ? meta.kind : "summary",
        teacherName: String(meta.teacherName || "").slice(0, 100),
        fileName: String(meta.fileName || "").slice(0, 200),
        fileType: meta.fileType || "application/octet-stream",
        fileSize: meta.fileSize || 0,
        chunks: chunks.length,
        status: "pending",
        uid: user.uid,
        createdAt: serverTime()
      };
      return db.collection("uploadedFiles").add(data).then(function (ref) {
        var batch = db.batch();
        chunks.forEach(function (part, idx) {
          batch.set(ref.collection("chunks").doc(String(idx)), { uid: user.uid, idx: idx, data: part });
        });
        return batch.commit().then(function () { return ref.id; });
      });
    });
  }

  function listUploadedFiles() {
    return init().then(function () {
      return db.collection("uploadedFiles").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var d = doc.data(); d.id = doc.id; list.push(d); });
          return list;
        });
    });
  }

  function updateUploadedFile(id, status) {
    return init().then(function () {
      return db.collection("uploadedFiles").doc(id).update({
        status: status,
        reviewedAt: serverTime(),
        reviewedBy: auth.currentUser ? auth.currentUser.uid : ""
      });
    });
  }

  function downloadUploadedFile(id) {
    return init().then(function () {
      var ref = db.collection("uploadedFiles").doc(id);
      return ref.get().then(function (snap) {
        if (!snap.exists) throw new Error("الملف غير موجود");
        var meta = snap.data();
        return ref.collection("chunks").orderBy("idx").get().then(function (qs) {
          var b64 = "";
          qs.forEach(function (doc) { b64 += doc.data().data || ""; });
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return { blob: new Blob([bytes], { type: meta.fileType || "application/octet-stream" }),
                   fileName: meta.fileName || meta.title || "file", title: meta.title || "" };
        });
      });
    });
  }

  // ---------- شكاوى الطلاب (خاصة: صاحبها والأدمن فقط) ----------
  function createComplaint(message) {
    return ensureUser().then(function (user) {
      return db.collection("complaints").add({
        uid: user.uid,
        message: String(message || "").trim().slice(0, 2000),
        status: "pending",
        adminReply: "",
        createdAt: serverTime(),
        updatedAt: serverTime()
      }).then(function (ref) { return ref.id; });
    });
  }

  function subscribeMyComplaints(onData, onError) {
    var unsub = null, cancelled = false;
    ensureUser().then(function (user) {
      if (cancelled) return;
      unsub = db.collection("complaints").where("uid", "==", user.uid)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          list.sort(function (a, b) {
            var ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
            var tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
            return tb - ta;
          });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function listComplaints() {
    return init().then(function () {
      return db.collection("complaints").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var d = doc.data(); d.id = doc.id; list.push(d); });
          return list;
        });
    });
  }

  function replyComplaint(id, reply, status) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("الرد على الشكاوى للأدمن بحساب Google فقط");
      return db.collection("complaints").doc(id).update({
        adminReply: String(reply || "").trim().slice(0, 2000),
        status: status || "answered",
        repliedBy: auth.currentUser.uid,
        updatedAt: serverTime()
      });
    });
  }

  // ---------- تعديلات المشرف (قراءة عامة، كتابة للمشرف فقط) ----------
  function loadContent() {
    return init().then(function () {
      return db.collection("siteContent").doc("main").get().then(function (snap) {
        if (!snap.exists) return null;
        var d = snap.data();
        return d && d.content ? d.content : null;
      });
    });
  }

  function isAdminUser(user) {
    return !!(user && !user.isAnonymous && user.emailVerified &&
      !isPlaceholder(adminEmail) &&
      String(user.email || "").toLowerCase() === adminEmail.toLowerCase());
  }

  function saveContent(content) {
    return init().then(function () {
      var user = auth.currentUser;
      if (!isAdminUser(user)) {
        throw new Error("نشر التعديلات للكل يحتاج دخول المشرف بحساب Google من لوحة المشرف");
      }
      if (JSON.stringify(content).length > 800000) {
        throw new Error("حجم التعديلات كبير جدًا للنشر");
      }
      return db.collection("siteContent").doc("main").set({
        content: content,
        updatedAt: serverTime(),
        updatedBy: user.uid
      });
    });
  }

  // ---------- دخول المشرف بحساب Google ----------
  function adminSignIn() {
    return init().then(function () {
      var provider = new window.firebase.auth.GoogleAuthProvider();
      if (!isPlaceholder(adminEmail)) provider.setCustomParameters({ login_hint: adminEmail });
      return auth.signInWithPopup(provider).then(function (cred) { return cred.user; });
    });
  }

  function signOut() {
    return init().then(function () { return auth.signOut(); });
  }

  function onAuth(cb) {
    authListeners.push(cb);
    if (auth) cb(auth.currentUser);
  }

  function currentUser() { return auth ? auth.currentUser : null; }

  window.ThanawiDB = {
    isConfigured: isConfigured,
    init: init,
    subscribeVotes: subscribeVotes,
    submitVote: submitVote,
    subscribeComments: subscribeComments,
    deleteComment: deleteComment,
    deleteVote: deleteVote,
    subscribeCommentSettings: subscribeCommentSettings,
    setCommentsClosed: setCommentsClosed,
    subscribeVoteSettings: subscribeVoteSettings,
    setVotesClosed: setVotesClosed,
    subscribeReactions: subscribeReactions,
    setReaction: setReaction,
    subscribeEmojiReactions: subscribeEmojiReactions,
    setEmojiReaction: setEmojiReaction,
    myUid: myUid,
    recordVisit: recordVisit,
    subscribeVisitorStats: subscribeVisitorStats,
    createSubmission: createSubmission,
    listSubmissions: listSubmissions,
    updateSubmission: updateSubmission,
    createUploadedFile: createUploadedFile,
    listUploadedFiles: listUploadedFiles,
    updateUploadedFile: updateUploadedFile,
    downloadUploadedFile: downloadUploadedFile,
    createComplaint: createComplaint,
    subscribeMyComplaints: subscribeMyComplaints,
    listComplaints: listComplaints,
    replyComplaint: replyComplaint,
    loadContent: loadContent,
    saveContent: saveContent,
    adminSignIn: adminSignIn,
    signOut: signOut,
    onAuth: onAuth,
    currentUser: currentUser,
    isAdminUser: isAdminUser,
    adminEmailConfigured: function () { return !isPlaceholder(adminEmail); }
  };
})();
