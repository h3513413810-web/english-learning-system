// 英语学习系统 v1.3.8 · Render 单个 Node Web Service（零依赖，Node >=18）
// 静态文件在 public/；高清语音代理 GET /api/tts?src=google|female-alt|male|male-alt|warm&q=文本
// 逻辑与 EdgeOne/Netlify/Vercel 版一致：只用高清源，补 Content-Length/Range 206。
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 10000;
const PUBLIC = path.join(__dirname, "public");
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".md": "text/markdown; charset=utf-8",
  ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
};

function isMp3(b) {
  return b && b.length > 500 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) ||
    (b[0] === 0xff && (b[1] & 0xe0) === 0xe0));
}
async function fetchAudio(url, opts) {
  const r = await fetch(url, opts);
  if (!r.ok) throw new Error("upstream " + r.status);
  const b = Buffer.from(await r.arrayBuffer());
  if (!isMp3(b)) throw new Error("upstream not audio");
  return b;
}
const malePrimary = (q) => fetchAudio(
  "https://texttospeech.responsivevoice.org/v1/text:synthesize?text=" +
  encodeURIComponent(q) + "&lang=en-US&engine=g1&gender=male",
  { signal: AbortSignal.timeout(6500), headers: { "User-Agent": "Mozilla/5.0", Accept: "audio/mpeg,*/*" } });
async function maleAlt(q) {
  const form = new URLSearchParams({ msg: q, lang: "Matthew", source: "ttsmp3" });
  const r = await fetch("https://ttsmp3.com/makemp3_new.php", {
    method: "POST", signal: AbortSignal.timeout(7500),
    headers: { "Content-Type": "application/x-www-form-urlencoded", Referer: "https://ttsmp3.com/", "User-Agent": "Mozilla/5.0" },
    body: form.toString(),
  });
  if (!r.ok) throw new Error("male-alt upstream " + r.status);
  const j = await r.json();
  if (!j || !j.URL) throw new Error("male-alt upstream no url");
  return fetchAudio(j.URL, { signal: AbortSignal.timeout(7500), headers: { "User-Agent": "Mozilla/5.0", Accept: "audio/mpeg,*/*" } });
}
const femaleAlt = (q) => fetchAudio(
  "https://texttospeech.responsivevoice.org/v1/text:synthesize?text=" +
  encodeURIComponent(q) + "&lang=en-US&engine=g1&gender=female",
  { signal: AbortSignal.timeout(6500), headers: { "User-Agent": "Mozilla/5.0", Accept: "audio/mpeg,*/*" } });
const google = (q) => fetchAudio(
  "https://translate.google.com/translate_tts?ie=UTF-8&q=" + encodeURIComponent(q) + "&tl=en&client=tw-ob",
  { signal: AbortSignal.timeout(6500), headers: {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36",
    Accept: "audio/mpeg,*/*" } });

async function handleTts(req, res, url) {
  const src = ["male", "male-alt", "female-alt", "edge-male", "warm"].includes(url.searchParams.get("src"))
    ? url.searchParams.get("src") : "google";
  if (src === "warm") { res.writeHead(200, { "Cache-Control": "no-store", "Content-Type": "text/plain" }); return res.end("warm"); }
  const q = String(url.searchParams.get("q") || url.searchParams.get("text") || "").slice(0, 200).trim();
  if (!q) { res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("missing q"); }
  let buf;
  try {
    if (src === "male" || src === "edge-male") {
      try { buf = await Promise.any([malePrimary(q), maleAlt(q)]); }
      catch (e) { buf = await malePrimary(q); }
    } else if (src === "male-alt") buf = await maleAlt(q);
    else if (src === "female-alt") buf = await femaleAlt(q);
    else buf = await google(q);
  } catch (e) {
    res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("upstream fetch failed");
  }
  if (!buf || buf.length < 500) { res.writeHead(502); return res.end("upstream empty audio"); }
  const headers = {
    "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400",
    "X-Els-Tts-Source": src,
  };
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || "").trim());
  if (m && (m[1] !== "" || m[2] !== "")) {
    let start, end;
    if (m[1] === "") { start = Math.max(0, buf.length - parseInt(m[2], 10)); end = buf.length - 1; }
    else { start = parseInt(m[1], 10); end = m[2] === "" ? buf.length - 1 : Math.min(parseInt(m[2], 10), buf.length - 1); }
    if (start > end || start >= buf.length) {
      res.writeHead(416, { "Content-Range": "bytes */" + buf.length }); return res.end();
    }
    const slice = buf.subarray(start, end + 1);
    res.writeHead(206, { ...headers, "Content-Length": slice.length, "Content-Range": `bytes ${start}-${end}/${buf.length}` });
    return res.end(req.method === "HEAD" ? undefined : slice);
  }
  res.writeHead(200, { ...headers, "Content-Length": buf.length });
  res.end(req.method === "HEAD" ? undefined : buf);
}

function serveStatic(req, res, url) {
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end("bad request"); }
  if (pathname === "/") pathname = "/index.html";
  const file = path.normalize(path.join(PUBLIC, pathname));
  if (file !== PUBLIC && !file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end("forbidden"); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("not found"); }
    const ext = path.extname(file).toLowerCase();
    const noCache = pathname.endsWith("/version.json") || pathname.endsWith("/service-worker.js") || ext === ".html";
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": st.size,
      "Cache-Control": noCache ? "no-cache" : "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/healthz") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("ok"); }
  if (url.pathname === "/api/tts") {
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end("method not allowed"); }
    return handleTts(req, res, url).catch(() => { if (!res.headersSent) res.writeHead(502); res.end("upstream fetch failed"); });
  }
  // 兼容旧地址（前端已用 /api/tts，仅兜底）
  if (url.pathname === "/.netlify/functions/tts") { url.pathname = "/api/tts"; return handleTts(req, res, url).catch(() => { if (!res.headersSent) res.writeHead(502); res.end("upstream fetch failed"); }); }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end("method not allowed"); }
  serveStatic(req, res, url);
});
server.listen(PORT, () => console.log("english-learning-system v1.3.8 listening on " + PORT));
