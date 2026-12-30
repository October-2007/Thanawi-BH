/* رموز مرسومة نظيفة بطابع الموقع (2026-12-29) — بدال الإيموجيات خارج التقييم.
   خطوط مدوّرة بألوان الموقع (أخضر/أزرق/ذهبي) عبر currentColor. */
(function () {
  "use strict";
  var P = {
    search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.8-3.8\"/>",
    clipboard: "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4a3 3 0 0 1 6 0\"/><path d=\"M9 11h6M9 15h4\"/>",
    calc: "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\"/><path d=\"M8.5 6.5h7\"/><path d=\"M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01\"/>",
    book: "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z\"/><path d=\"M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5\"/>",
    books: "<path d=\"M4 20V5a2 2 0 0 1 2-2h2v17\"/><path d=\"M8 20V3h4v17\"/><path d=\"m13 4 4-1 3.5 16-4 1z\"/><path d=\"M3 20h18\"/>",
    clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>",
    upload: "<path d=\"M12 16V4m0 0 4 4m-4-4L8 8\"/><path d=\"M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"/>",
    download: "<path d=\"M12 4v12m0 0 4-4m-4 4-4-4\"/><path d=\"M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"/>",
    megaphone: "<path d=\"M3 11v3l4 .5V10.5z\"/><path d=\"M7 10.5 20 5v13l-13-3.5\"/><path d=\"M7 14.5V19a2 2 0 0 0 4 0v-3.2\"/>",
    users: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.2a6.5 6.5 0 0 1 3 5.8\"/>",
    chat: "<path d=\"M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z\"/>",
    bell: "<path d=\"M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9\"/><path d=\"M10 20a2.2 2.2 0 0 0 4 0\"/>",
    pencil: "<path d=\"M17 3a2.8 2.8 0 1 1 4 4L8.5 19.5 3 21l1.5-5.5z\"/><path d=\"m14.5 5.5 4 4\"/>",
    spark: "<path d=\"M12 3l1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"/>",
    help: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.3A2.6 2.6 0 1 1 12 12.6V14\"/><path d=\"M12 17.5h.01\"/>",
    plus: "<path d=\"M12 5v14M5 12h14\"/>",
    trash: "<path d=\"M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13\"/><path d=\"M10 11v6M14 11v6\"/>",
    palette: "<path d=\"M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-.8-.6-1.3-.6-2.1 0-.9.7-1.6 1.8-1.6H17a4.5 4.5 0 0 0 4.5-4.5C21.5 6.4 17.2 3 12 3z\"/><circle cx=\"7.5\" cy=\"10.5\" r=\"1\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"7.5\" r=\"1\" fill=\"currentColor\"/><circle cx=\"16.5\" cy=\"10.5\" r=\"1\" fill=\"currentColor\"/>",
    bus: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"14\" rx=\"2.5\"/><path d=\"M4 10h16M8 21l1-4M16 21l-1-4\"/><path d=\"M7.5 13.5h.01M16.5 13.5h.01\"/>",
    tv: "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"m8 3 4 4 4-4\"/>",
    file: "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5\"/>",
    fileText: "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>",
    archive: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4\"/>",
    image: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"8.5\" cy=\"10\" r=\"1.6\"/><path d=\"m5 19 5-5 3 3 3-3 3 3\"/>",
    video: "<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2\"/><path d=\"m16 10.5 5-3v9l-5-3\"/>",
    presentation: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M12 16v3m-4 2 4-2 4 2M8 12l2.5-2.5L13 12l3-3.5\"/>",
    sheet: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M4 9h16M4 15h16M12 3v18\"/>",
    share: "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2\"/>",
    copy: "<rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15V6a2 2 0 0 1 2-2h9\"/>",
    link: "<path d=\"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7\"/><path d=\"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>",
    folder: "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
    school: "<path d=\"m12 4 10 5-10 5L2 9z\"/><path d=\"M6 11.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5M22 9v6\"/>",
    check: "<path d=\"m4.5 12.5 5 5 10-11\"/>",
    x: "<path d=\"M6 6l12 12M18 6L6 18\"/>",
    lock: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
    unlock: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 7.8-1.3\"/>",
    gear: "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" d=\"M9.81 4.62 L10.61 2.10 L13.39 2.10 L14.19 4.62 L15.67 5.23 L18.02 4.01 L19.99 5.98 L18.77 8.33 L19.38 9.81 L21.90 10.61 L21.90 13.39 L19.38 14.19 L18.77 15.67 L19.99 18.02 L18.02 19.99 L15.67 18.77 L14.19 19.38 L13.39 21.90 L10.61 21.90 L9.81 19.38 L8.33 18.77 L5.98 19.99 L4.01 18.02 L5.23 15.67 L4.62 14.19 L2.10 13.39 L2.10 10.61 L4.62 9.81 L5.23 8.33 L4.01 5.98 L5.98 4.01 L8.33 5.23 Z M8.8 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0\"/>",
    calendar: "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"16\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/>",
    star: "<path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z\"/>",
    database: "<ellipse cx=\"12\" cy=\"5.5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13\"/><path d=\"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>",
    phone: "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"/><path d=\"M11 18.5h2\"/>",
    key: "<circle cx=\"8\" cy=\"15.5\" r=\"4.5\"/><path d=\"m11.2 12.3 8.3-8.3M17 6.5l2.5 2.5M14 9.5l2 2\"/>",
    chart: "<path d=\"M4 20V4\"/><path d=\"M4 20h16\"/><path d=\"M8 16v-5M12 16V8M16 16v-8\"/>",
    wrench: "<path d=\"M14.7 6.3a4.5 4.5 0 0 0-6 5.6L3 17.6V21h3.4l5.7-5.7a4.5 4.5 0 0 0 5.6-6L14.5 12l-2.5-2.5z\"/>",
    save: "<path d=\"M5 3h11l5 5v13H5z\"/><path d=\"M8 3v5h8V3M8 21v-7h8v7\"/>",
    ban: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m5.5 5.5 13 13\"/>",
    home: "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M9.5 21v-6h5v6\"/>",
    back: "<path d=\"M4 12h15\"/><path d=\"m13.5 5.5 6.5 6.5-6.5 6.5\"/>",
    heart: "<path d=\"M12 20.5C6 16.5 3 13.3 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.7-3 6.9-9 10.9z\"/>",
    hand: "<path d=\"M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5v-1a1.5 1.5 0 0 1 3 0V11m0-6a1.5 1.5 0 0 1 3 0v7m0-4a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1c-2.8 0-4.5-1.2-6-3.5L4 12.6c-.5-1 .8-2 1.7-1.3L8 13\"/>",
    dot1: "<circle cx=\"12\" cy=\"12\" r=\"7\" fill=\"#d9531e\" stroke=\"none\"/>",
    dot2: "<circle cx=\"12\" cy=\"12\" r=\"7\" fill=\"#0047ab\" stroke=\"none\"/>",
    dot3: "<circle cx=\"12\" cy=\"12\" r=\"7\" fill=\"#00a651\" stroke=\"none\"/>",
    hourglass: "<path d=\"M6 3h12M6 21h12M7 3v4l5 5 5-5V3M7 21v-4l5-5 5 5v4\"/><path class=\"hg-sand-top\" d=\"M8.3 5.1h7.4L12 10.1z\" fill=\"#f5a300\" stroke=\"none\"/><path class=\"hg-stream\" d=\"M12 10.7v5.2\" stroke=\"#f5a300\" stroke-width=\"1.35\" stroke-dasharray=\"1.15 1.05\"/><path class=\"hg-sand-bottom\" d=\"M8.5 19.7h7L12 16.2z\" fill=\"#f5a300\" stroke=\"none\"/>"
  };
  function icon(name, cls) {
    var p = P[name] || P.file;
    return "<svg class=\"ic" + (cls ? " " + cls : "") + "\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + p + "</svg>";
  }
  /* إيموجي قديم -> رمز مرسوم، عشان أي نص محفوظ من قبل يتبدّل عند العرض */
  var BY_EMOJI = {
    "🔎": "search", "📝": "clipboard", "🧮": "calc", "📖": "book", "📚": "books",
    "🕘": "clock", "⏰": "clock", "📤": "upload", "📣": "megaphone", "👥": "users",
    "💬": "chat", "🛎️": "bell", "🛎": "bell", "✏️": "pencil", "✏": "pencil",
    "🤖": "spark", "❓": "help", "➕": "plus", "🗑️": "trash", "🗑": "trash",
    "🎨": "palette", "🚌": "bus", "📺": "tv", "📄": "file", "📕": "fileText",
    "📙": "presentation", "📗": "sheet", "📘": "book", "🗜️": "archive", "🖼️": "image",
    "🎥": "video", "🔗": "link", "📁": "folder", "🏫": "school", "✅": "check",
    "❌": "x", "🔒": "lock", "🔓": "unlock", "⚙️": "gear", "⚙": "gear",
    "📅": "calendar", "🗓️": "calendar", "⭐": "star", "🗄️": "database",
    "📱": "phone", "🔑": "key", "📊": "chart", "🛠️": "wrench", "🛠": "wrench",
    "💾": "save", "🚫": "ban", "🏠": "home", "🤲": "heart", "🙏": "heart",
    "👋": "hand", "🌟": "spark", "🟠": "dot1", "🔵": "dot2", "🟢": "dot3",
    "⏳": "hourglass", "🔐": "lock", "✍️": "pencil", "😄": "spark"
  };
  var EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\u2300-\u23FF\uFE0F\u200D]/gu;
  function stripEmoji(s) {
    return String(s == null ? "" : s).replace(EMOJI_RE, "").replace(/\s{2,}/g, " ").trim();
  }
  /* نص يبدأ بإيموجي -> رمز + بقية النص (لعناوين وأزرار اللوحة) */
  function leadingIcon(text) {
    var t = String(text == null ? "" : text);
    var m = t.match(/^\s*([\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\u2300-\u23FF]\uFE0F?)\s*/u);
    if (!m) return null;
    var name = BY_EMOJI[m[1]] || BY_EMOJI[m[1].replace(/\uFE0F$/, "")];
    if (!name) return null;
    return { icon: icon(name), rest: t.slice(m[0].length) };
  }
  window.SiteIcons = { icon: icon, stripEmoji: stripEmoji, leadingIcon: leadingIcon, byEmoji: BY_EMOJI };
  /* أيقونات ثابتة في الصفحات: <span data-icon="book"></span> */
  function fill() {
    document.querySelectorAll("[data-icon]").forEach(function (n) {
      if (!n.firstChild) n.innerHTML = icon(n.getAttribute("data-icon"));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();
