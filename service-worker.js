// 英语学习系统 service worker v1.3.8 —— 离线缓存、保留上一版、一键回退
// 学习数据在 localStorage，缓存清理/回退/更新都不会动它。
const CACHE_VERSION = "els-v1.3.8";
const AUDIO_CACHE = "els-audio-cache-v3"; // 高清音频缓存(v3起只存高清, 旧低清v1/v2激活时删除)
const CONTROL_CACHE = "els-control-v1";   // 回退开关
const ROLLBACK_URL = new URL("__els_rollback__", self.registration.scope).href;
const CORE = [
  "./", "./index.html", "./admin.html", "./install.html", "./manifest.webmanifest",
  "./version.json", "./icon.webp", "./icon-192.png", "./icon-512.png",
  "./content/index.json",
  "./assets/app-main.js", "./assets/app-grammar.js", "./assets/app-formulas.js",
  "./assets/app-daily-words.js", "./assets/app-modules.js", "./assets/app-smart.js",
  "./assets/app-voice.js", "./assets/app-admin-core.js"
];
function versionCmp(a, b) {
  const pa = a.slice(5).split(".").map(Number), pb = b.slice(5).split(".").map(Number);
  return pa[0] - pb[0] || pa[1] - pb[1] || pa[2] - pb[2];
}
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION).then((c) => c.addAll(CORE)) /* 不静默强刷：等用户在更新提示条点「立即更新」(SKIP_WAITING) */
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      // 保留：当前版 + 上一版（一键回退用）+ 音频缓存 + 控制缓存；更旧的才删
      const vers = keys.filter((k) => /^els-v\d+\.\d+\.\d+$/.test(k) && k !== CACHE_VERSION)
        .sort(versionCmp);
      const keepPrev = vers[vers.length - 1];
      const keep = new Set([CACHE_VERSION, AUDIO_CACHE, CONTROL_CACHE, keepPrev]);
      return Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)));
    }).then(() => self.clients.claim())
  );
});
function rollbackTarget() {
  return caches.open(CONTROL_CACHE)
    .then((c) => c.match(ROLLBACK_URL))
    .then((r) => (r ? r.text() : null))
    .catch(() => null);
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/tts-") || url.pathname.startsWith("/api/") ||
      url.pathname.startsWith("/__els_audio__/") || url.href === ROLLBACK_URL) return;
  if (url.pathname.endsWith("/version.json")) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(
    rollbackTarget().then((target) => {
      if (target && target !== CACHE_VERSION) {
        // 回退模式：优先上一版缓存，缺文件再走网络/当前版，保证能打开
        return caches.open(target)
          .then((c) => c.match(e.request, { ignoreSearch: true }))
          .then((hit) => hit || fetch(e.request).catch(() => caches.match(e.request)));
      }
      return caches.open(CACHE_VERSION).then((c) => c.match(e.request)).then((hit) => {
        const net = fetch(e.request).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(e.request, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || net;
      });
    })
  );
});
self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});
