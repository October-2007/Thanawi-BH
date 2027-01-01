// Thanawi BH — حماية قوية: حجب روبوتات الذكاء الاصطناعي وأدوات كشط/سرقة المحتوى والتصميم.
// الطلاب والمتصفحات العادية وتطبيق الأندرويد ومعاينات الروابط (واتساب/تلقرام) ومحركات البحث الكلاسيكية تمر عادي.
const BLOCKED_UA = /GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|CCBot|Google-Extended|GoogleOther|PerplexityBot|Perplexity-User|Bytespider|Amazonbot|Applebot-Extended|cohere-ai|cohere-training-data-crawler|Meta-ExternalAgent|Meta-ExternalFetcher|Diffbot|ImagesiftBot|Omgilibot|Omgili|Timpibot|YouBot|AI2Bot|Scrapy|AhrefsBot|SemrushBot|MJ12bot|DotBot|BLEXBot|DataForSeoBot|serpstatbot|PetalBot|Baiduspider|YandexBot|Sogou|HeadlessChrome|PhantomJS|Puppeteer|Playwright|Selenium|python-requests|python-urllib|aiohttp|httpx|curl\/|Wget|Go-http-client|libwww-perl|HTTrack|WebCopier|SiteSucker|Teleport Pro|Offline Explorer|Internet Download Manager|IDMan|masscan|zgrab|nuclei|sqlmap|nikto/i;
const SENSITIVE = /^\/(firestore\.rules|firebase\.json|\.firebaserc|vercel\.json|README\.md|FIRESTORE-SETUP-AR\.md|\.env(\..*)?|\.git\/.*|\.firebase\/.*|wp-admin\/.*|wp-login\.php|phpmyadmin\/.*)$/i;

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const ua = request.headers.get("user-agent") || "";

  if (SENSITIVE.test(url.pathname)) {
    return new Response("Not found", { status: 404, headers: { "x-robots-tag": "noai, noimageai, noindex" } });
  }
  // لا وكيل مستخدم أصلًا = أداة آلية غالبًا
  if (!ua.trim() || BLOCKED_UA.test(ua)) {
    return new Response("Forbidden — Thanawi BH: AI crawling and scraping are not allowed.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noai, noimageai, noindex", "cache-control": "no-store" },
    });
  }
  // منع تضمين/سرقة ملفات الموقع من مواقع ثانية (hotlink) مع السماح للتنقل المباشر ومعاينات الروابط
  const referer = request.headers.get("referer") || "";
  const dest = request.headers.get("sec-fetch-dest") || "";
  if (referer && ["script", "style", "image", "font"].includes(dest)) {
    try {
      const refHost = new URL(referer).hostname;
      const ok = refHost === url.hostname || refHost.endsWith(".pages.dev") && refHost === "thanawi-bh.pages.dev"
        || refHost === "thanawi-bh.web.app" || refHost === "october-2007.github.io";
      if (!ok) return new Response("Forbidden", { status: 403, headers: { "x-robots-tag": "noai, noimageai" } });
    } catch (e) { /* referer غير صالح: نكمل عادي */ }
  }
  const res = await next();
  const headers = new Headers(res.headers);
  headers.set("x-robots-tag", "noai, noimageai");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}
