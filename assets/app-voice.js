// 项目管理离线版 · app-voice.js
// 与 index.html 同文件夹的 assets/ 里, 保持在一起打开; 拆出来是为了让开屏先显示, 不再白屏等全部脚本。
/* ===== 朗读声音 v11: 默认 优质人声（缓存）, 离线神经语音作断网备选 =====
   离线模型: Kokoro-82M v1.0 量化 ONNX (82M 参数, Apache-2.0), 24kHz,
   美式男女 6 音色 (af_heart/af_bella/af_aoede/am_michael/am_fenrir/am_puck)。
   (v10 的 KittenTTS Micro 40M 用户反馈电音已消失但想再精进, 故换 Kokoro
    大模型: 实测直流偏移与尾部杂音比小模型低一个量级, 更像真人;
    代价是模型更大、首次加载与生成更慢。Edge 在线自然语音仍最像真人,
    默认真人优先不变, 离线只作断网备选。)
   引擎: ONNX Runtime Web 1.23.2 (MIT) WASM 单线程 SIMD
   音素: phonemizer / eSpeak NG (Apache-2.0)
   模型与引擎放在同文件夹 assets/ 里, 首次朗读才加载解码, 断网可用。
   通过拦截 speechSynthesis.speak 接管全部朗读入口(刷课/每日单词/搜索),
   失败自动回退到原来的真人优先/流畅优先语音并提示。 */
(function () {
  "use strict";
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  /* v7 首次打开: 默认切到离线神经语音(用户可在设置里切回) */
  if (!lsGet("tts-neural-migrated", "")) {
    lsSet("tts-voice-strategy", "neural");
    lsSet("tts-neural-migrated", "1");
  }
  /* v8: 默认换最自然音色(女声柔和, 基频更稳、噪声更低); 英式选项与美式输出相同, 统一美式 */
  if (!lsGet("tts-voice-natural-v8", "")) {
    if (lsGet("tts-voice-pref", "") === "kokoro-gb") { lsSet("tts-voice-pref", "kokoro-female"); lsSet("tts-neural-voice", "4f"); }
    else if (lsGet("tts-neural-voice", "") === "5f") lsSet("tts-neural-voice", "4f");
    lsSet("tts-voice-natural-v8", "1");
  }
  /* v9: 用户反馈离线小模型太机械, 默认改回 优质人声（缓存）(在线自然语音最像真人);
     离线神经语音保留作断网备选, 设置里可同一句一键对比切换。只迁移一次。 */
  if (!lsGet("tts-voice-human-v9", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-voice-human-v9", "1");
  }
  /* v11: 离线模型换 Kokoro-82M 大模型, 音色键不变(4f/5f/2m/4m 自动对应新音色,
     新增 6f/3m), 已选音色与朗读模式都保留, 不动学习进度。 */
  if (!lsGet("tts-kokoro-v11", "")) lsSet("tts-kokoro-v11", "1");
  function mode() { return lsGet("tts-voice-strategy", "human"); }
  /* v1.0.2 手机修复: 小米等手机浏览器没有 Edge 在线自然语音, human 模式会静默没声。
     手机端(触屏窄屏或移动 UA, 且非 Edge)默认优先离线神经, 失败再切系统语音。 */
  function isMobile() {
    var ua = navigator.userAgent || "";
    if (/EdgA|EdgiOS/.test(ua)) return true; /* Edge手机版也是手机, 不能当电脑走系统语音 */
    if (/Android|iPhone|iPad|MiuiBrowser|XiaoMi|Mobile/i.test(ua)) return true;
    return ("ontouchstart" in window) && Math.min(window.innerWidth || 9999, window.innerHeight || 9999) < 820;
  }
  var MOBILE = isMobile();
  if (MOBILE && !lsGet("tts-mobile-neural-v102", "")) {
    if (mode() === "human") lsSet("tts-voice-strategy", "neural");
    lsSet("tts-mobile-neural-v102", "1");
  }
  /* v1.0.4 手机实测: 小米浏览器离线大模型也跑不起来/太慢, 系统无英文语音。
     手机默认改在线人声(百度翻译语音接口, 国内直连), 失败切离线神经, 再失败系统语音。
     只迁移一次: 手机上已选的 neural/human 都切到 human(=手机在线人声), smooth 保留。 */
  if (MOBILE && !lsGet("tts-mobile-online-v104", "")) {
    if (mode() !== "smooth") lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-online-v104", "1");
  }
  /* v1.0.5: 用户手机仍停在②离线且没声, 手机强制切①在线人声一次 */
  if (MOBILE && !lsGet("tts-mobile-online-v105", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-online-v105", "1");
  }
  /* v1.0.6: 手机默认①优质人声(在线优质音源+本地音频缓存, 听过/预取过离线秒播);
     不在手机现算 82M 离线模型。只迁移一次, 之后用户选择保留。 */
  if (MOBILE && !lsGet("tts-mobile-quality-v106", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-quality-v106", "1");
  }
  /* v1.0.7: 手机播放修复(手势内同步直连播放), 手机再强制①一次 */
  if (MOBILE && !lsGet("tts-mobile-play-v107", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-play-v107", "1");
  }
  /* v1.0.8: 有声优先。手机实测只有百度同源代理原生能播, 先保持它默认;
     高清源(函数代理补齐长度/分段)排第二, 管理页原生验证能播后再调前。 */
  if (MOBILE && !lsGet("tts-mobile-sound-v109", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-sound-v109", "1");
  }
  if (MOBILE && !lsGet("tts-mobile-compat-v112", "")) {
    lsSet("tts-voice-strategy", "human");
    lsSet("tts-mobile-compat-v112", "1");
  }
  /* EdgeOne 精简版 v1.3.8: 未包含离线神经大模型(减小部署包), 优质人声+缓存不变。
     原先选②的自动切①, 只迁移一次; 之后手动选②会即时提示并切优质人声, 不卡等加载。 */
  if (!lsGet("tts-edgeone-lite-v138", "")) {
    if (mode() === "neural") lsSet("tts-voice-strategy", "human");
    lsSet("tts-edgeone-lite-v138", "1");
  }
  /* 错误提示一律通俗中文, 不把英文技术报错甩给用户 */
  function friendlyError(err) {
    var m = String((err && err.message) || err || "");
    if (m.indexOf("没找到语音文件") >= 0 || m.indexOf("assets") >= 0)
      return "离线语音文件没找全，assets 文件夹要和网页文件放在同一个文件夹里";
    if (m.indexOf("超时") >= 0) return "离线语音生成太久了";
    if (m.indexOf("解压") >= 0 || m.indexOf("浏览器太旧") >= 0 || m.indexOf("不支持") >= 0)
      return "这个浏览器不支持离线语音，已自动切到系统语音";
    if (m.indexOf("没识别出英文") >= 0) return "这句没有可朗读的英文";
    if (m.indexOf("拦截") >= 0 || m.indexOf("NotAllowedError") >= 0) return "浏览器拦截了播放，请再点一次播放";
    if (m.indexOf("格式") >= 0 || m.indexOf("NotSupportedError") >= 0) return "这个浏览器不支持这种音频格式";
    if (m.indexOf("解码") >= 0) return "音频解码失败";
    if (m.indexOf("网络") >= 0) return "网络没能加载音频";
    if (/^[\x00-\x7F\s.,:;!?()\[\]'"/-]+$/.test(m)) return "离线语音暂时没能生成";
    return m.slice(0, 60);
  }
  function pref() { return lsGet("tts-voice-pref", "kokoro-female"); }

  var VOICE_ORDER = ["4f", "5f", "6f", "2m", "3m", "4m"];
  var voiceStyles = null; /* Kokoro 音色矩阵: 6 音色 x 510 行 x 256, 按音素长度选行, assets/voice-voices.js 懒加载 */
  var VOICE_LABEL = { "4f": "女声 · 柔和（推荐）", "5f": "女声 · 清晰", "6f": "女声 · 明亮", "2m": "男声 · 明快", "3m": "男声 · 有力", "4m": "男声 · 年轻" };
  function currentVoiceKey() {
    var p = pref(), sel = lsGet("tts-neural-voice", "");
    if (p === "kokoro-male") return (sel === "2m" || sel === "3m" || sel === "4m") ? sel : "2m";
    return (sel === "4f" || sel === "5f" || sel === "6f") ? sel : "4f";
  }
  function voiceStyle(key, textLen) {
    if (!voiceStyles) throw new Error("离线音色还没加载好");
    var vi = VOICE_ORDER.indexOf(key);
    if (vi < 0) vi = 0;
    /* Kokoro 官方用法: style 行号 = 音素串长度-1(上限 509), 长短句音色更稳 */
    var row = Math.min(Math.max((textLen || 1) - 1, 0), 509);
    var off = (vi * 510 + row) * 256;
    return voiceStyles.slice(off, off + 256);
  }
  function decodeFp16(bytes) {
    var out = new Float32Array(bytes.length / 2);
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    for (var i = 0; i < out.length; i++) {
      var h = dv.getUint16(i * 2, true);
      var sign = (h >> 15) & 1, exp = (h >> 10) & 31, frac = h & 1023, val;
      if (exp === 0) val = frac / 1024 * Math.pow(2, -14);
      else if (exp === 31) val = frac ? NaN : Infinity;
      else val = (1 + frac / 1024) * Math.pow(2, exp - 15);
      out[i] = sign ? -val : val;
    }
    return out;
  }

  var state = {
    ready: false, loading: false, failed: false, failReason: "",
    generated: 0, cacheHits: 0, last: null, loadMs: null, playing: false, failCount: 0
  };
  window.__neuralTts = state;

  /* ---------- 提示条 ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg, sticky) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "nt-toast";
      toastEl.setAttribute("role", "status");
      toastEl.innerHTML = '<span id="nt-toast-text"></span><button type="button" id="nt-toast-stop">停止</button>';
      document.body.appendChild(toastEl);
      toastEl.querySelector("#nt-toast-stop").addEventListener("click", function () {
        stopAll();
        try { if (window.speechSynthesis) origCancel(); } catch (e) {}
        hideToast();
      });
    }
    toastEl.querySelector("#nt-toast-text").textContent = msg;
    toastEl.classList.add("open");
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (!sticky) toastTimer = setTimeout(hideToast, 3600);
  }
  function hideToast() { if (toastEl) toastEl.classList.remove("open"); }

  /* ---------- 加载同文件夹的离线语音文件 ----------
     模型与引擎放在 assets/ 文件夹里(与本网页同一文件夹), 首次朗读才加载:
     网页打开不卡, 断网也能读。解压后请保持 assets 文件夹和网页文件在一起。 */
  function loadScript(src, attempt) {
    attempt = attempt || 1;
    return new Promise(function (resolve, reject) {
      var el = document.createElement("script");
      /* 模型分片每片约 7MB, 慢网下一次没下完很常见: 自动重试,
         换带时间戳的链接绕开下了一半的坏缓存, 3 次不行才报错。 */
      el.src = attempt > 1 ? src + "?retry=" + attempt + "-" + Date.now() : src;
      el.onload = function () { resolve(); };
      el.onerror = function () {
        if (attempt < 3) {
          setTimeout(function () { loadScript(src, attempt + 1).then(resolve, reject); }, 800 * attempt);
        } else {
          reject(new Error("没找到语音文件 " + src + ", 请确认 assets 文件夹和网页文件放在同一个文件夹里, 不要只复制网页文件"));
        }
      };
      document.head.appendChild(el);
    });
  }
  function decodeGzB64(b64) {
    var bin = atob(String(b64).replace(/\s+/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (typeof DecompressionStream === "undefined") {
      return Promise.reject(new Error("浏览器太旧, 不支持解压语音模型, 请用新版 Edge 打开"));
    }
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  /* 模型分片逐片解码: 每片长度是 4 的倍数可独立 atob, 解完一片释放一片,
     避免把 12 片拼成一根超大字符串再复制, 大模型加载时内存峰值低得多 */
  function decodeGzB64Parts(parts) {
    if (typeof DecompressionStream === "undefined") {
      return Promise.reject(new Error("浏览器太旧, 不支持解压语音模型, 请用新版 Edge 打开"));
    }
    var chunks = [];
    for (var i = 0; i < parts.length; i++) {
      var bin = atob(String(parts[i] || "").replace(/\s+/g, ""));
      parts[i] = null;
      var bytes = new Uint8Array(bin.length);
      for (var j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
      chunks.push(bytes);
    }
    var stream = new Blob(chunks).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  var enginePromise = null, session = null, phonemizeFn = null;
  function ensureEngine() {
    /* 精简版无离线大模型文件: 立即失败走优质人声兜底, 不重试加载不存在的文件 */
    state.failed = true;
    state.failReason = "精简版未包含离线神经大模型，已自动用优质人声（听过/预取过的断网可播缓存）";
    return Promise.reject(new Error(state.failReason));
    if (state.ready) return Promise.resolve();
    if (enginePromise) return enginePromise;
    state.loading = true;
    var t0 = Date.now();
    toast("正在加载离线语音…", true);
    enginePromise = loadScript("assets/voice-engine.js")
      .then(function () {
        if (!window.ort || !window.__ntWasmB64) throw new Error("语音引擎没加载上");
        var wasmB64 = window.__ntWasmB64;
        window.__ntWasmB64 = null;
        return decodeGzB64(wasmB64);
      })
      .then(function (wasmBytes) {
        window.ort.env.wasm.numThreads = 1;
        window.ort.env.wasm.simd = true;
        window.ort.env.wasm.proxy = false;
        window.ort.env.wasm.wasmBinary = wasmBytes;
        window.__ntModelParts = [];
        var chain = Promise.resolve();
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach(function (n) {
          chain = chain.then(function () {
            toast("正在加载离线语音模型… 模型文件 " + n + "/12", true);
            return loadScript("assets/voice-model-" + n + ".js");
          });
        });
        return chain;
      })
      .then(function () {
        toast("正在加载离线语音模型… 解码模型中", true);
        return decodeGzB64Parts(window.__ntModelParts || []);
      })
      .then(function (modelBytes) {
        window.__ntModelParts = null;
        toast("正在加载离线语音模型… 初始化中", true);
        return window.ort.InferenceSession.create(modelBytes, {
          executionProviders: ["wasm"],
          graphOptimizationLevel: "all"
        }).then(function (sess) {
          modelBytes = null; /* 大模型字节已进引擎, 释放这份副本省内存 */
          return sess;
        });
      })
      .then(function (sess) {
        session = sess;
        toast("正在加载离线语音模型… 加载音色中", true);
        return loadScript("assets/voice-voices.js");
      })
      .then(function () {
        if (!window.__ntVoicesB64) throw new Error("离线音色文件没加载上");
        return decodeGzB64(window.__ntVoicesB64);
      })
      .then(function (voiceBytes) {
        voiceStyles = decodeFp16(voiceBytes);
        window.__ntVoicesB64 = null;
        if (voiceStyles.length !== 6 * 510 * 256) throw new Error("离线音色文件不完整");
        return loadScript("assets/voice-phonemizer.js");
      })
      .then(function () {
        phonemizeFn = window.__loadPhonemizer();
        return phonemizeFn("hello", "en-us");
      })
      .then(function () {
        state.ready = true;
        state.loading = false;
        state.loadMs = Date.now() - t0;
        toast("离线语音已就绪（Kokoro 大模型），断网也能读");
      })
      .catch(function (err) {
        state.loading = false;
        state.failed = true;
        state.failReason = friendlyError(err); state.failReasonTech = String((err && err.message) || err);
        enginePromise = null;
        throw err;
      });
    return enginePromise;
  }

  /* ---------- 文本 -> 音素 -> token ---------- */
  var SYMBOLS = (function () {
    var pad = "$";
    var punctuation = ";:,.!?¡¿—…\"«»\"' ";
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    var lettersIpa = "ɑɐɒæɓʙβɔɕçɗɖðʤəɘɚɛɜɝɞɟʄɡɠɢʛɦɧħɥʜɨɪʝɭɬɫɮʟɱɯɰŋɳɲɴøɵɸθœɶʘɹɺɾɻʀʁɽʂʃʈʧʉʊʋⱱʌɣɤʍχʎʏʑʐʒʔʡʕʢǀǁǂǃˈˌːˑʼʴʰʱʲʷˠˤ˞↓↑→↗↘'̩'ᵻ";
    var all = [pad].concat(punctuation.split(""), letters.split(""), lettersIpa.split(""));
    var map = {};
    all.forEach(function (c, i) { map[c] = i; });
    return map;
  })();

  function cleanText(text, forOnline) {
    var t = String(text || "")
      .replace(/_{2,}/g, " blank ")
      .replace(/[“”"]/g, "")
      .replace(/[‘’]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
    /* 数字/缩写读法修正: 金额顺序、No.、i.e.、vs. 等 */
    t = t.replace(/\$\s*(\d+(?:\.\d+)?)/g, function (m, n) { return n + (n === "1" ? " dollar" : " dollars"); })
      .replace(/£\s*(\d+(?:\.\d+)?)/g, function (m, n) { return n + (n === "1" ? " pound" : " pounds"); })
      .replace(/\bNo\.\s*(?=\d)/g, "number ")
      .replace(/\bi\.e\./gi, "that is")
      .replace(/\bvs\./gi, "versus")
      .replace(/\bapprox\./gi, "approximately");
    /* 中文拼音人名: 显示不变, 只改送TTS的拼写, 避免 Li 读成 laiming 一类。
       内容里实际出现的人名全覆盖, 在线/离线都改。 */
    t = t.replace(/\bLi Ming\b/g, "Lee Ming")
      .replace(/\bLi Hua\b/g, "Lee Hwah")
      .replace(/\bWang Lei\b/g, "Wahng Lay")
      .replace(/\bWang Fang\b/g, "Wahng Fahng")
      .replace(/\bChen Wei\b/g, "Chen Way")
      .replace(/\bXiao Hua\b/g, "Shyow Hwah")
      .replace(/\bLu Xun\b/g, "Loo Shoon");
    /* 异读词按语境改拼写只给离线音素转换; 在线TTS自己懂语境, 改拼写反而读错 */
    if (!forOnline) {
    t = t.replace(/\bclose(?=\s+(the|your|my|his|her|their|our|it|this|that|a|an)\b)/gi, "cloze")
      .replace(/\b(please|to|and|then)\s+close\b/gi, "$1 cloze")
      .replace(/\btear(?=\s+(the|up|apart|off|into|it|this)\b)/gi, "tare")
      .replace(/\bbow(?=\s+(to|before|down)\b)/gi, "bau")
      .replace(/\bwind(?=\s+(the|up|it)\b)/gi, "wined")
      .replace(/\bwound(?=\s+(the|up|it)\b)/gi, "wownd")
      .replace(/\bseparate(?=\s+(the|them|it|these|those|into)\b)/gi, "seperate")
      .replace(/\bminute(?=\s+(details|detail|amount|changes|differences)\b)/gi, "my-noot")
      .replace(/\blead(?=\s+is\s+a\s+metal\b)/gi, "led")
      .replace(/\bbass(?=\s+is\s+a\s+fish\b)/gi, "bas");
    if (/\b(yesterday|last\s+(night|week|month|year))\b/i.test(t)) {
      t = t.replace(/\bread\b/gi, "red");
    }
    }
    return t;
  }
  function splitClauses(text) {
    /* 按标点切分, 保留标点作为停顿 token。
       小数(3.5)、缩写(Dr./Mr./e.g./a.m.)、字母缩写(U.S.A.)里的点不是句号,
       先保护起来, 否则会被切成两句读错。 */
    var PH = "\u0001";
    var t = String(text).replace(/\.{3,}/g, "…");
    t = t.replace(/(\d)\.(\d)/g, "$1" + PH + "$2").replace(/(\d)\.(\d)/g, "$1" + PH + "$2");
    t = t.replace(/\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St|Ave|Dept|Fig|Vol|Ch|etc)\./g, "$1" + PH);
    t = t.replace(/\b(e\.g|a\.m|p\.m)\./gi, function (m) { return m.replace(/\./g, PH); });
    t = t.replace(/(?:\b[A-Z]\.){2,}/g, function (m) { return m.replace(/\./g, PH); });
    var parts = [], re = /([^.!?;:,]+)([.!?;:,])?/g, m;
    while ((m = re.exec(t)) !== null) {
      var frag = m[1].split(PH).join(".").trim();
      if (frag) parts.push({ frag: frag, punct: m[2] || "" });
      if (m.index === re.lastIndex) re.lastIndex++;
    }
    return parts.length ? parts : [{ frag: text, punct: "." }];
  }
  function phonemesToTokens(phonemeStr) {
    var spaced = phonemeStr.replace(/(\w+|[^\w\s])/g, "$1 ").replace(/\s+/g, " ").trim();
    /* 上面按词切分会把 IPA 连写拆开, 改为逐字: 空格本身是 token */
    spaced = phonemeStr;
    var tokens = [0];
    for (var i = 0; i < spaced.length; i++) {
      var c = spaced[i];
      if (Object.prototype.hasOwnProperty.call(SYMBOLS, c)) tokens.push(SYMBOLS[c]);
    }
    /* Kokoro 官方结尾: 音素后直接 pad; 实测尾部静音干净, 不需要省略号 token 压尾 */
    tokens.push(0);
    return tokens;
  }
  /* 单词朗读发音词典: 音素转换读不准/异读的高频词, 直接给美式音标 */
  var PRON = {
    live: "lˈɪv", close: "klˈoʊz", secretary: "sˈɛkɹəˌtɛɹi", vegetable: "vˈɛdʒtəbəl",
    experience: "ɪkspˈɪɹiəns", advertisement: "ˌædvɚˈtaɪzmənt", temperature: "tˈɛmpɹətʃɚ",
    february: "fˈɛbjuˌɛɹi", interesting: "ˈɪntɹəstɪŋ", family: "fˈæməli", history: "hˈɪstəɹi",
    comfortable: "kˈʌmftɚbəl", coup: "kˈuː", buffet: "bəfˈeɪ", brochure: "bɹoʊʃˈʊɹ",
    vehicle: "vˈiɪkəl", cupboard: "kˈʌbɚd", raspberry: "ɹˈæzˌbɛɹi", almond: "ˈɑːmənd",
    mnemonic: "nɪmˈɑːnɪk", liaison: "lˈiːəzɑːn", entrepreneur: "ˌɑːntɹəpɹənˈɜː",
    species: "spˈiːʃiːz", forehead: "fˈɔːɹəd", waistcoat: "wˈɛskət",
    laboratory: "lˈæbɹəˌtɔːɹi", dictionary: "dˈɪkʃəˌnɛɹi", necessary: "nˈɛsəˌsɛɹi",
    library: "lˈaɪˌbɹɛɹi", usually: "jˈuːʒəli", education: "ˌɛdʒəˈkeɪʃən",
    information: "ˌɪnfɚˈmeɪʃən", environment: "ɪnˈvaɪɹənmənt", important: "ɪmˈpɔːɹtənt",
    available: "əˈveɪləbəl", analysis: "əˈnæləsɪs", phenomenon: "fɪˈnɑːmɪnɑːn",
    criterion: "kɹaɪˈtɪɹiən", garage: "ɡəˈɹɑːʒ"
  };
  function textToPhonemes(text, lang) {
    var single = String(text).trim().match(/^([A-Za-z][A-Za-z'-]*)([.!?])?$/);
    if (single && PRON[single[1].toLowerCase()]) {
      return Promise.resolve(PRON[single[1].toLowerCase()] + " " + (single[2] || "."));
    }
    var clauses = splitClauses(text);
    var chain = Promise.resolve("");
    clauses.forEach(function (cl) {
      chain = chain.then(function (acc) {
        return phonemizeFn(cl.frag, lang).then(function (lines) {
          var ipa = (lines || []).join(" ").trim();
          var punct = cl.punct || "";
          if (!punct && acc === "" && clauses.length === 1) punct = ".";
          return (acc ? acc + " " : "") + ipa + (punct ? " " + punct : "");
        });
      });
    });
    return chain;
  }

  /* ---------- 合成 + 缓存 ---------- */
  var audioCtx = null;
  function ensureCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) throw new Error("浏览器不支持音频播放");
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") { try { audioCtx.resume(); } catch (e) {} }
    return audioCtx;
  }
  /* ---------- 音频后处理: 去电音/尾杂音 ----------
     实测模型输出: 语音段带明显直流偏移/低频能量(电流声来源),
     语音结束后隔一段静音还有一小段填充杂音(多余的音),
     峰值不削波但各音色响度不一。处理链:
     硬裁剪到语音真正结束点 -> 高通去直流/低频 -> 轻低通 ->
     静音段噪声门 -> 慢速保调拉伸(WSOLA) -> 响度归一化防削波 -> 淡入淡出 */
  var MODEL_SR = 24000;
  function frameRms(w, fr) {
    var n = Math.floor(w.length / fr), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var sum = 0;
      for (var j = 0; j < fr; j++) { var v = w[i * fr + j]; sum += v * v; }
      out[i] = Math.sqrt(sum / fr);
    }
    return out;
  }
  function trimBounds(w) {
    var fr = 240, rms = frameRms(w, fr), n = rms.length;
    if (!n) return [0, w.length];
    var peak = 0, i;
    for (i = 0; i < n; i++) if (rms[i] > peak) peak = rms[i];
    var thr = Math.max(0.010, 0.055 * peak);
    var segs = [];
    i = 0;
    while (i < n) {
      if (rms[i] > thr) {
        var last = i, gap = 0, j = i;
        while (j < n) {
          if (rms[j] > thr) { last = j; gap = 0; }
          else { gap++; if (gap >= 16) break; }
          j++;
        }
        segs.push([i, last]);
        i = last + 16;
      } else i++;
    }
    if (!segs.length) return [0, w.length];
    /* 尾部填充杂音段: 与语音隔一段静音、时长短、且贴着音频末尾被截断
       (正常语音后面模型会留衰减和静音, 不会贴到末尾), 直接丢弃 */
    while (segs.length > 1) {
      var ls = segs[segs.length - 1], ps = segs[segs.length - 2];
      var gapF = ls[0] - ps[1] - 1, durF = ls[1] - ls[0] + 1, segPeak = 0;
      for (var kk = ls[0]; kk <= ls[1]; kk++) if (rms[kk] > segPeak) segPeak = rms[kk];
      if (gapF >= 12 && durF <= 40 && (n - 1 - ls[1]) <= 3 && rms[ls[1]] >= 0.25 * segPeak) segs.pop();
      else break;
    }
    function isReal(seg) {
      var dur = (seg[1] - seg[0] + 1) * 0.01, pk = 0;
      for (var k = seg[0]; k <= seg[1]; k++) if (rms[k] > pk) pk = rms[k];
      return dur >= 0.25 || pk >= 0.35 * peak;
    }
    var realIdx = [];
    segs.forEach(function (seg, idx) { if (isReal(seg)) realIdx.push(idx); });
    if (!realIdx.length) realIdx = [0];
    var first = segs[realIdx[0]][0], lastF = segs[realIdx[realIdx.length - 1]][1];
    /* 尾部杂音常与语音只隔一小段低能量区: 从最后强语音段向后,
       若能量先降到很低又重新升起(杂音段), 在低谷处硬裁 */
    /* 尾杂音与语音粘连时(中间只隔一小段低谷): 找末尾低谷后又升起的弱短段, 在低谷硬裁 */
    var dipThr = Math.max(0.02, 0.07 * peak), dipCut = false;
    for (var d = Math.max(first + 10, lastF - 40); d <= lastF - 5; d++) {
      if (rms[d] > dipThr) continue;
      var afterPeak = 0;
      for (var q = d; q <= lastF; q++) if (rms[q] > afterPeak) afterPeak = rms[q];
      var truncated = (n - 1 - lastF) <= 3 && lastF - d <= 40;
      var weakTail = afterPeak <= 0.30 * peak && lastF - d <= 28 && (n - 1 - lastF) <= 12;
      if (weakTail || truncated) { lastF = d - 1; dipCut = true; break; }
    }
    var low = Math.max(0.004, 0.02 * peak);
    var b = lastF;
    if (!dipCut) while (b < n - 1 && b - lastF < 8 && rms[b + 1] > low) b++;
    var a = first;
    while (a > 0 && first - a < 8 && rms[a - 1] > low) a--;
    var start = Math.max(0, a * fr - Math.floor(0.03 * MODEL_SR));
    var end = Math.min(w.length, (b + 1) * fr + Math.floor((dipCut ? 0.03 : 0.06) * MODEL_SR));
    if (end - start < MODEL_SR * 0.08) return [0, w.length];
    return [start, end];
  }
  function biquad(w, type, fc, q) {
    var w0 = 2 * Math.PI * fc / MODEL_SR, alpha = Math.sin(w0) / (2 * q), c = Math.cos(w0);
    var b0, b1, b2;
    if (type === "highpass") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    var a0 = 1 + alpha, a1 = -2 * c, a2 = 1 - alpha;
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var out = new Float32Array(w.length), x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < w.length; i++) {
      var x = w[i], y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y; x2 = x1; x1 = x; y2 = y1; y1 = y;
    }
    return out;
  }
  function noiseGate(w) {
    var fr = 240, rms = frameRms(w, fr), out = new Float32Array(w.length);
    var gain = 1, atk = 1 - Math.exp(-1 / (0.004 * MODEL_SR)), rel = 1 - Math.exp(-1 / (0.05 * MODEL_SR));
    for (var i = 0; i < w.length; i++) {
      var r = rms[Math.min(rms.length - 1, Math.floor(i / fr))] || 0;
      var target = r <= 0.0025 ? 0.12 : r >= 0.010 ? 1 : 0.12 + 0.88 * (r - 0.0025) / 0.0075;
      gain += (target - gain) * (target > gain ? atk : rel);
      out[i] = w[i] * gain;
    }
    return out;
  }
  /* WSOLA 保调拉伸: factor>1 变慢不变调, <1 变快不变调 */
  function timeStretch(x, factor) {
    if (factor > 0.97 && factor < 1.03) return x;
    var frame = 1024, synHop = 256, anaHop = synHop / factor, tol = 256;
    var overlap = frame - synHop;
    var outLen = Math.floor(x.length * factor);
    var out = new Float32Array(outLen + frame), winSum = new Float32Array(outLen + frame);
    var win = new Float32Array(frame);
    for (var i = 0; i < frame; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (frame - 1));
    var inPos = 0, outPos = 0, first = true;
    while (outPos + frame <= out.length && inPos < x.length) {
      var nominal = Math.round(inPos), bestD = 0;
      if (!first) {
        var bestScore = -Infinity;
        for (var pass = 0; pass < 2; pass++) {
          var from = pass === 0 ? -tol : bestD - 7, to = pass === 0 ? tol : bestD + 7, step = pass === 0 ? 8 : 1;
          for (var d = from; d <= to; d += step) {
            var src = nominal + d;
            if (src < 0 || src + overlap >= x.length) continue;
            var dot = 0, e1 = 0, e2 = 0;
            for (var k = 0; k < overlap; k += 2) {
              var ref = winSum[outPos + k] > 0.05 ? out[outPos + k] / winSum[outPos + k] : 0;
              var cand = x[src + k];
              dot += ref * cand; e1 += ref * ref; e2 += cand * cand;
            }
            var score = dot / (Math.sqrt(e1 * e2) + 1e-9);
            if (score > bestScore) { bestScore = score; bestD = d; }
          }
        }
      }
      var srcPos = Math.max(0, Math.min(x.length - 1, nominal + bestD));
      for (var m = 0; m < frame; m++) {
        var v = srcPos + m < x.length ? x[srcPos + m] : 0;
        out[outPos + m] += v * win[m];
        winSum[outPos + m] += win[m];
      }
      first = false;
      inPos += anaHop;
      outPos += synHop;
    }
    var result = new Float32Array(outLen);
    for (var n = 0; n < outLen; n++) result[n] = winSum[n] > 0.05 ? out[n] / winSum[n] : out[n];
    return result;
  }
  function processWave(wave, stretch, tokenDur) {
    /* Kokoro 量化模型只输出波形、没有 token 时长, tokenDur 为空时
       完全靠 trimBounds 能量裁剪定位语音结束点; 有时长输出时以它为硬上界 */
    var durEnd = null, durStart = null;
    if (tokenDur && tokenDur.tokens && tokenDur.durations &&
        tokenDur.tokens.length === tokenDur.durations.length) {
      var acc = 0, lastPhonemeEnd = 0, firstPhonemeStart = null;
      for (var ti = 0; ti < tokenDur.tokens.length; ti++) {
        var dFrames = Number(tokenDur.durations[ti]); /* duration 是 int64 张量, 读出来是 BigInt, 必须先转 Number 才能和普通数字相加 */
        if (!isFinite(dFrames) || dFrames < 0) dFrames = 0;
        if (tokenDur.tokens[ti] > 16) {
          if (firstPhonemeStart === null) firstPhonemeStart = acc;
          lastPhonemeEnd = acc + dFrames;
        }
        acc += dFrames;
      }
      if (lastPhonemeEnd > 0) durEnd = Math.round(lastPhonemeEnd * 600) + 1200;
      if (firstPhonemeStart !== null) durStart = Math.max(0, Math.round(firstPhonemeStart * 600) - 1200);
    }
    var bounds = trimBounds(wave), start = bounds[0], end = bounds[1];
    if (durEnd !== null && durEnd > start + MODEL_SR * 0.15 && durEnd < end) end = durEnd;
    if (durStart !== null && durStart > start && durStart < end - MODEL_SR * 0.15) start = durStart;
    var x = wave.slice(start, end);
    var dcBefore = 0, peakBefore = 0, i;
    for (i = 0; i < wave.length; i++) { dcBefore += wave[i]; if (Math.abs(wave[i]) > peakBefore) peakBefore = Math.abs(wave[i]); }
    dcBefore /= Math.max(1, wave.length);
    x = biquad(x, "highpass", 75, 0.7071);
    x = biquad(x, "lowpass", 9500, 0.5);
    x = noiseGate(x);
    x = timeStretch(x, stretch || 1);
    /* 响度归一化: 语音段 RMS 拉到统一水平, 峰值封顶防削波 */
    var fr = 240, rms = frameRms(x, fr), actSum = 0, actN = 0, peak = 0;
    for (i = 0; i < rms.length; i++) if (rms[i] > 0.02) { actSum += rms[i] * rms[i]; actN++; }
    for (i = 0; i < x.length; i++) if (Math.abs(x[i]) > peak) peak = Math.abs(x[i]);
    var actRms = actN ? Math.sqrt(actSum / actN) : 0.1;
    var gain = Math.min(0.92 / Math.max(peak, 1e-6), 0.13 / Math.max(actRms, 1e-6), 2.2);
    gain = Math.max(0.5, gain);
    var dcAfter = 0, peakAfter = 0, clip = 0;
    for (i = 0; i < x.length; i++) {
      x[i] *= gain;
      if (x[i] > 0.98) { x[i] = 0.98; clip++; }
      if (x[i] < -0.98) { x[i] = -0.98; clip++; }
      dcAfter += x[i];
      if (Math.abs(x[i]) > peakAfter) peakAfter = Math.abs(x[i]);
    }
    dcAfter /= Math.max(1, x.length);
    /* 淡入淡出消咔哒声 */
    var fi = Math.min(x.length, Math.floor(0.008 * MODEL_SR)), fo = Math.min(x.length, Math.floor(0.045 * MODEL_SR));
    for (i = 0; i < fi; i++) x[i] *= 0.5 - 0.5 * Math.cos(Math.PI * i / fi);
    for (i = 0; i < fo; i++) x[x.length - 1 - i] *= 0.5 - 0.5 * Math.cos(Math.PI * i / fo);
    var tailN = Math.min(x.length, Math.floor(0.06 * MODEL_SR)), tailSum = 0, tailPeak = 0;
    for (i = x.length - tailN; i < x.length; i++) { tailSum += x[i] * x[i]; if (Math.abs(x[i]) > tailPeak) tailPeak = Math.abs(x[i]); }
    var removedSum = 0;
    for (i = end; i < wave.length; i++) removedSum += wave[i] * wave[i];
    return {
      samples: x,
      stats: {
        origDur: +(wave.length / MODEL_SR).toFixed(2),
        cutStart: +(start / MODEL_SR).toFixed(2), cutEnd: +(end / MODEL_SR).toFixed(2),
        dur: +(x.length / MODEL_SR).toFixed(2), stretch: +(stretch || 1).toFixed(2),
        dcBefore: +dcBefore.toFixed(4), dcAfter: +dcAfter.toFixed(5),
        peakBefore: +peakBefore.toFixed(3), peakAfter: +peakAfter.toFixed(3),
        gain: +gain.toFixed(2), clip: clip,
        tailRms: +Math.sqrt(tailSum / Math.max(1, tailN)).toFixed(5),
        tailPeak: +tailPeak.toFixed(4),
        removedTailRms: end < wave.length ? +Math.sqrt(removedSum / (wave.length - end)).toFixed(4) : 0
      }
    };
  }
  state.processWave = processWave;
  /* 重采样到设备采样率(浏览器高质量重采样), 避免 24k 与设备率不一致的混叠 */
  function renderAtDeviceRate(samples) {
    var ctx = ensureCtx(), rate = ctx.sampleRate;
    if (!rate || rate === MODEL_SR || typeof OfflineAudioContext === "undefined") {
      var buf = ctx.createBuffer(1, samples.length, MODEL_SR);
      buf.copyToChannel(samples, 0);
      return Promise.resolve(buf);
    }
    var off = new OfflineAudioContext(1, Math.ceil(samples.length * rate / MODEL_SR), rate);
    var srcBuf = off.createBuffer(1, samples.length, MODEL_SR);
    srcBuf.copyToChannel(samples, 0);
    var src = off.createBufferSource();
    src.buffer = srcBuf;
    src.connect(off.destination);
    src.start();
    return off.startRendering();
  }
  var cache = new Map();
  function generate(text, voiceKey, speed, lang) {
    var key = voiceKey + "|" + lang + "|" + speed.toFixed(2) + "|" + text;
    if (cache.has(key)) { state.cacheHits++; return cache.get(key); }
    var p = ensureEngine().then(function () {
      return textToPhonemes(text, lang);
    }).then(function (ipa) {
      var tokens = phonemesToTokens(ipa);
      if (tokens.length <= 2) throw new Error("这句没识别出英文发音");
      /* 模型速度只在自然区间内调, 更慢/更快用保调拉伸, 避免电音加重 */
      var modelSpeed = Math.min(1.12, Math.max(0.88, speed));
      var stretch = modelSpeed / speed;
      var feeds = {
        input_ids: new window.ort.Tensor("int64", BigInt64Array.from(tokens.map(function (t) { return BigInt(t); })), [1, tokens.length]),
        style: new window.ort.Tensor("float32", voiceStyle(voiceKey, ipa.length), [1, 256]),
        speed: new window.ort.Tensor("float32", new Float32Array([modelSpeed]), [1])
      };
      var t0 = Date.now();
      return session.run(feeds).then(function (out) {
        var wave = out.waveform.data;
        var tokenDur = null;
        try {
          if (out.duration && out.duration.data) {
            tokenDur = { tokens: tokens, durations: Array.from(out.duration.data, function (d) { return Number(d); }) };
          }
        } catch (e) {}
        var processed = processWave(wave, stretch, tokenDur);
        var slice = processed.samples;
        var rms = 0;
        for (var i = 0; i < slice.length; i += 16) rms += slice[i] * slice[i];
        rms = Math.sqrt(rms / Math.ceil(slice.length / 16));
        state.generated++;
        state.last = {
          text: text, voice: voiceKey, speed: speed, modelSpeed: modelSpeed,
          samples: slice.length, duration: +(slice.length / MODEL_SR).toFixed(2),
          rms: +rms.toFixed(4), genMs: Date.now() - t0, ipa: ipa, dsp: processed.stats
        };
        return renderAtDeviceRate(slice);
      });
    });
    cache.set(key, p);
    if (cache.size > 28) {
      var oldest = cache.keys().next().value;
      if (oldest !== key) cache.delete(oldest);
    }
    p.catch(function () { cache.delete(key); });
    return p;
  }
  function withTimeout(p, ms, label) {
    return Promise.race([
      p,
      new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error(label + "超时")); }, ms);
      })
    ]);
  }

  /* ---------- 播放队列(接管 speechSynthesis) ---------- */
  /* v1.1.2 兼容垫片: 百度/小米等浏览器可能没有 speechSynthesis,
     原先接管逻辑因此不安装, 点朗读直接无声(只有 Edge 有声)。
     缺失时装一个最小垫片, speak 走优质人声在线播放, 不依赖系统语音。 */
  if (!window.SpeechSynthesisUtterance) {
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text || ""; this.rate = 1; this.pitch = 1; this.volume = 1;
      this.lang = "en-US"; this.voice = null;
      this.onstart = null; this.onend = null; this.onerror = null;
    };
  }
  var synthIsShim = !window.speechSynthesis;
  if (synthIsShim) {
    window.speechSynthesis = {
      speaking: false, pending: false, paused: false,
      getVoices: function () { return []; },
      speak: function () {}, cancel: function () {}, pause: function () {}, resume: function () {},
      addEventListener: function () {}, removeEventListener: function () {}
    };
  }
  var synth = window.speechSynthesis || null;
  var origSpeak = (synth && !synthIsShim) ? synth.speak.bind(synth) : null;
  var origCancel = (synth && !synthIsShim) ? synth.cancel.bind(synth) : null;
  var queue = [], gen = 0, running = false, currentSource = null, currentFinish = null, currentAudio = null;

  function fire(u, type) {
    try {
      var ev = { type: type, utterance: u };
      var handler = u["on" + type];
      if (typeof handler === "function") handler.call(u, ev);
    } catch (e) {}
  }
  function stopAll() {
    gen++;
    queue.length = 0;
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} } /* 共享播放器不销毁, 保留已解锁状态 */
    if (currentSource) { try { currentSource.stop(); } catch (e) {} currentSource = null; }
    if (typeof currentNodes !== "undefined" && currentNodes) {
      currentNodes.forEach(function (node) { if (node) { try { node.disconnect(); } catch (e) {} } });
      currentNodes = null;
    }
    if (currentFinish) { var f = currentFinish; currentFinish = null; f(); }
    state.playing = false;
    running = false;
  }
  function speakSystem(items, reason) {
    if (!synth || !origSpeak) {
      toast("语音播放失败：" + friendlyError(reason) + "。这个浏览器也没有系统语音，请换 Chrome 打开再试", true);
      items.forEach(function (it) { fire(it.u, "end"); });
      return;
    }
    toast("前面的语音没能读出来（" + friendlyError(reason) + "），已自动切到系统语音继续读", true);
    var voices = [];
    try { voices = synth.getVoices() || []; } catch (e) {}
    var enVoice = null, defVoice = null;
    voices.forEach(function (v) {
      if (!enVoice && /^en/i.test(v.lang || "")) enVoice = v;
      if (!defVoice && v.default) defVoice = v;
    });
    items.forEach(function (it, idx) {
      var u = it.u, started = false, ended = false;
      try {
        if (enVoice) u.voice = enVoice;
        else if (!u.voice && defVoice) u.voice = defVoice;
        u.lang = enVoice ? (enVoice.lang || "en-US") : "en-US";
        u.volume = 1;
      } catch (e) {}
      var oldStart = u.onstart, oldEnd = u.onend, oldErr = u.onerror;
      u.onstart = function (ev) {
        started = true;
        toast("系统语音朗读中");
        if (typeof oldStart === "function") { try { oldStart.call(u, ev); } catch (e) {} }
      };
      u.onend = function (ev) {
        ended = true;
        if (typeof oldEnd === "function") { try { oldEnd.call(u, ev); } catch (e) {} }
      };
      u.onerror = function (ev) {
        var err = ev && ev.error ? String(ev.error) : "";
        if (err === "canceled" || err === "interrupted") return;
        if (!started) toast("系统语音也没能出声，请检查手机音量，或换 Chrome 打开再试", true);
        if (typeof oldErr === "function") { try { oldErr.call(u, ev); } catch (e) {} }
      };
      try { origSpeak(u); } catch (e) {
        toast("系统语音启动失败，请检查手机音量，或换 Chrome 打开再试", true);
        fire(u, "end");
        return;
      }
      if (idx === 0) {
        setTimeout(function () {
          if (!started && !ended) {
            var busy = false;
            try { busy = !!(synth.speaking || synth.pending); } catch (e) {}
            if (!busy) toast("点了播放但手机没有出声，请检查音量和静音键，或换 Chrome 打开再试", true);
            else toast("系统语音朗读中");
          }
        }, 3000);
      }
    });
  }
/* ---------- 在线高清人声(手机默认) ----------
     只用高清源(女声Google/男声高清竞速), 失败提示重试不降低清。 */
  function splitOnline(text) {
    var parts = String(text || "").replace(/\s+/g, " ").trim()
      .match(/[^.!?;:]+[.!?;:]?/g) || [];
    var out = [];
    parts.forEach(function (part) {
      while (part.length > (out.length ? 90 : 58)) { /* v1.3.6: 第一段更短先播, 后段并行预取 */
        var lim = out.length ? 90 : 58;
        var cut = part.lastIndexOf(", ", lim);
        if (cut < 28) cut = part.lastIndexOf(" ", lim);
        if (cut < 22) cut = lim;
        out.push(part.slice(0, cut + 1).trim());
        part = part.slice(cut + 1).trim();
      }
      if (part) out.push(part);
    });
    return out.length ? out : [String(text || "")];
  }
  /* v1.0.7 手机播放修复: 诊断能 fetch 到音频 != 能播放。
     百度等浏览器会拦截"异步 fetch 完才新建 Audio 再 play()"。
     改法: 全程复用同一个挂在页面里的 <audio> 元素; 点击手势内同步
     设置 src 并立刻 play() 同源代理直连地址, 不先 await 任何东西;
     播放成功后才后台抓音频入缓存。 */
  var sharedAudio = null, lastPlayError = "";
  function getSharedAudio() {
    if (sharedAudio) return sharedAudio;
    var a = document.createElement("audio");
    a.id = "els-shared-audio";
    a.preload = "auto";
    a.setAttribute("playsinline", "");
    a.setAttribute("webkit-playsinline", "");
    a.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0.01;pointer-events:none;"; /* 不能display:none: 部分国产浏览器不播隐藏音频 */
    (document.body || document.documentElement).appendChild(a);
    sharedAudio = a;
    currentAudio = a;
    return a;
  }
  function playErrorZh(err) {
    var name = (err && err.name) || "";
    if (name === "NotAllowedError") return "浏览器拦截了播放（自动播放策略）";
    if (name === "NotSupportedError") return "浏览器不支持这种音频格式或地址";
    if (name === "AbortError") return "播放被打断";
    var m = String((err && err.message) || err || "");
    if (m) return friendlyError(m) + (name ? "（" + name + "）" : "");
    return "播放失败" + (name ? "（" + name + "）" : "");
  }
  state.lastPlayError = function () { return lastPlayError; };
  /* 同步启动播放: 调用方必须在点击手势内直接调用, 中间不能 await。
     返回 Promise 在播完时 resolve, 失败 reject(中文原因)。 */
  function playAudioUrl(url, rate, myGen, label, loadTimeoutMs, onStarted, suppressToast) {
    var audio = getSharedAudio();
    currentAudio = audio;
    return new Promise(function (resolve, reject) {
      var myToken = (audio._elsPlayToken || 0) + 1; audio._elsPlayToken = myToken;
      var settled = false, started = false, timers = [];
      function isCurrent() { return audio._elsPlayToken === myToken; }
      function cleanup() {
        timers.forEach(clearTimeout); timers = [];
        audio.onplaying = null; audio.onended = null; audio.onerror = null; audio.oncanplay = null;
        audio.onwaiting = null; audio.onstalled = null;
      }
      function ok() { if (!settled) { settled = true; cleanup(); resolve(); } }
      function bad(msg) {
        if (!settled) {
          settled = true; cleanup();
          if (!isCurrent()) { reject(new Error("播放已被新一句接管")); return; } /* 旧直连超时不能 pause 正在播的新音频 */
          lastPlayError = msg;
          try { audio.pause(); } catch (e) {}
          reject(new Error(msg));
        }
      }
      audio.referrerPolicy = "no-referrer";
      audio.volume = 1;
      audio.muted = false;
      try { audio.playbackRate = rate < 0.8 ? 0.75 : 1; } catch (e) {}
      try { audio.preservesPitch = true; } catch (e) {}
      audio.onplaying = function () {
        started = true;
        if (onStarted) { try { onStarted(); } catch (e) {} }
        if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
        if (!suppressToast) toast((label || "优质人声") + (rate < 0.8 ? "慢速朗读中" : "朗读中"), true); else hideToast();
      };
      audio.onended = ok;
      audio.onerror = function () {
        var code = audio.error && audio.error.code;
        var why = code === 2 ? "网络没能加载音频" : code === 3 ? "音频解码失败" :
                  code === 4 ? "浏览器不支持这种音频格式或地址" : "音频加载失败";
        bad(why + "（错误码 " + (code || "?") + "）");
      };
      /* v1.1.3 卡住检测: 默认4秒没开始播就快速换兜底(旧版9秒x多源最久近1分钟);
         已开始播但中途缓冲停滞6秒也换源, 不无限等。 */
      timers.push(setTimeout(function () {
        if (!settled && !started) bad("音频加载超时，正在自动换备用语音");
      }, loadTimeoutMs || 4000));
      var stallTimer = null;
      function armStall() {
        if (stallTimer) clearTimeout(stallTimer);
        stallTimer = setTimeout(function () {
          if (!settled && started && !audio.ended) bad("播放中途卡住，正在自动换备用语音");
        }, 6000);
        timers.push(stallTimer);
      }
      audio.onwaiting = armStall;
      audio.onstalled = armStall;
      timers.push(setTimeout(function () { if (!settled) bad("播放超时"); }, 45000));
      if (myGen !== gen) { bad("已停止"); return; }
      audio.src = url;
      var pr;
      try { pr = audio.play(); } catch (e) { bad(playErrorZh(e)); return; }
      if (pr && pr.catch) pr.catch(function (e) {
        /* AbortError 常因紧接着换 src/暂停, 已开始播则不算失败 */
        if (started) return;
        bad(playErrorZh(e));
      });
    });
  }
  /* 诊断用: 程序播放测试(手势内同步 play, 报告 play() 结果中文) */
  state.testPlay = function (url, label, cb) {
    var p = playAudioUrl(url, 0.97, gen, label || "诊断播放");
    p.then(function () { if (cb) cb("✓ " + (label || "播放") + "：play() 成功，已播完"); })
     .catch(function (e) { if (cb) cb("✗ " + (label || "播放") + "：play() 失败，" + playErrorZh(e)); });
    return p;
  };
  /* v1.3.6 优质人声只留高清: 女声 Google 24kHz/64kbps, 男声两条高清男声竞速。
     百度低清/有道/旧代理全部删除; 高清失败中文提示重试, 不静默降糊音。 */
  function humanGender() { return lsGet("tts-human-gender", "female") === "male" ? "male" : "female"; }
  state.humanGender = humanGender;
  state.setHumanGender = function (g) { lsSet("tts-human-gender", g === "male" ? "male" : "female"); };
  /* GitHub Pages 静态版: 本站无函数, 语音直连现有 Netlify 函数(主)/EdgeOne 函数(备)。
     两函数均未返回 Access-Control-Allow-Origin(2026-12-30 实测), fetch 跨域读 blob 会被 CORS 拦;
     但 <audio> 跨域播放不需要 CORS。故本版走直连播放+失败逐源切换, 不做 fetch 预取/入缓存,
     靠函数 Cache-Control 一周的浏览器 HTTP 缓存加速重播。 */
  var TTS_NETLIFY = "https://calm-gnome-53f310.netlify.app/.netlify/functions/tts";
  var TTS_EDGEONE = "https://deploy-edgeone-v138-ealjbhkk.edgeone.dev/api/tts";
  var TTS_CROSS_ORIGIN = true;
  function onlineSources(chunk, rate, gender) {
    var q = encodeURIComponent(chunk);
    if ((gender || humanGender()) === "male") return [
      { name: "优质男声·高清(Netlify)", slow: true, url: TTS_NETLIFY + "?src=male&q=" + q },
      { name: "优质男声·高清(EdgeOne备)", slow: true, url: TTS_EDGEONE + "?src=male&q=" + q },
      { name: "优质男声·高清2(Netlify)", slow: true, url: TTS_NETLIFY + "?src=male-alt&q=" + q },
      { name: "优质男声·高清2(EdgeOne备)", slow: true, url: TTS_EDGEONE + "?src=male-alt&q=" + q }
    ];
    return [
      { name: "优质女声·Google高清(Netlify)", url: TTS_NETLIFY + "?src=google&q=" + q },
      { name: "优质女声·Google高清(EdgeOne备)", url: TTS_EDGEONE + "?src=google&q=" + q },
      { name: "优质女声·高清2(Netlify)", url: TTS_NETLIFY + "?src=female-alt&q=" + q },
      { name: "优质女声·高清2(EdgeOne备)", url: TTS_EDGEONE + "?src=female-alt&q=" + q }
    ];
  }
  /* ---------- 优质人声音频缓存(Cache Storage, 独立于软件缓存) ----------
     键 = 文本 + 常速(慢速派生); 命中本地秒播、断网可用。
     file:// 或不支持 Cache Storage 时退内存缓存(本次打开内有效)。 */
  var AUDIO_CACHE = "els-audio-cache-v3";
  if ("caches" in window) { caches.delete("els-audio-cache-v1").catch(function () {}); caches.delete("els-audio-cache-v2").catch(function () {}); } /* v1.3.6 清旧低清缓存, 只留高清 */
  var memAudio = new Map(), audioStatsCache = null, audioStatsAt = 0;
  function canonChunk(chunk) {
    /* 预加载与点读统一键: 大小写/多空格/弯引号/句末标点差异不再算两条;
       常速慢速共用同一条(慢速靠 playbackRate)。保留 v136 前缀, 已缓存的不失效。 */
    return String(chunk || "").replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim().toLowerCase().replace(/[.!?。！？]+$/, "");
  }
  function audioCacheKey(chunk, gender) {
    var base = (location.origin && location.origin !== "null") ? location.origin : "https://els-audio.local";
    return base + "/__els_audio__/v136/" + ((gender || humanGender()) === "male" ? "male" : "female") + "/normal/" + encodeURIComponent(canonChunk(chunk));
  }
  function audioCacheKeyLegacy(chunk, gender) {
    var base = (location.origin && location.origin !== "null") ? location.origin : "https://els-audio.local";
    return base + "/__els_audio__/v136/" + ((gender || humanGender()) === "male" ? "male" : "female") + "/normal/" + encodeURIComponent(String(chunk).trim());
  }
  function getCachedAudio(chunk, gender) {
    var key = audioCacheKey(chunk, gender);
    if (memAudio.has(key)) return Promise.resolve(memAudio.get(key));
    /* 旧键兼容: v1.3.6 以原文入键, importance 与 importance. 是两条; 都查, 命中归一 */
    var legacy = [audioCacheKeyLegacy(chunk, gender),
                  audioCacheKeyLegacy(String(chunk).trim() + ".", gender),
                  audioCacheKeyLegacy(canonChunk(chunk), gender)];
    for (var i = 0; i < legacy.length; i++) if (memAudio.has(legacy[i])) { memAudio.set(key, memAudio.get(legacy[i])); return Promise.resolve(memAudio.get(key)); }
    if (!("caches" in window)) return Promise.resolve(null);
    var keys = [key].concat(legacy);
    return caches.open(AUDIO_CACHE).then(function (c) {
      var chain = Promise.resolve(null);
      keys.forEach(function (k) { chain = chain.then(function (r) { return r || c.match(k); }); });
      return chain;
    }).then(function (r) { return r ? r.blob() : null; })
      .then(function (b) { if (b && b.size >= 500) { memAudio.set(key, b); return b; } return null; })
      .catch(function () { return null; });
  }
  function putCachedAudio(chunk, blob, sourceName, gender) {
    var key = audioCacheKey(chunk, gender), isNew = !memAudio.has(key);
    memAudio.set(key, blob);
    if (memAudio.size > 120) memAudio.delete(memAudio.keys().next().value);
    if (audioStatsCache && isNew) { audioStatsCache.count++; audioStatsCache.bytes += blob.size; }
    if (!("caches" in window)) return Promise.resolve(false);
    return caches.open(AUDIO_CACHE).then(function (c) {
      return c.put(key, new Response(blob, { headers: {
        "Content-Type": blob.type || "audio/mpeg",
        "X-Els-Source": encodeURIComponent(sourceName || ""), "X-Els-Bytes": String(blob.size)
      } }));
    }).then(function () { return true; }).catch(function () { return false; });
  }
  function audioCacheStats() {
    if (audioStatsCache && Date.now() - audioStatsAt < 20000) return Promise.resolve(audioStatsCache);
    if (!("caches" in window)) {
      var bytes = 0; memAudio.forEach(function (b) { bytes += b.size; });
      audioStatsCache = { count: memAudio.size, bytes: bytes, persistent: false };
      audioStatsAt = Date.now(); return Promise.resolve(audioStatsCache);
    }
    return caches.open(AUDIO_CACHE).then(function (c) { return c.keys(); })
      .then(function (keys) {
        return caches.open(AUDIO_CACHE).then(function (c) {
          return Promise.all(keys.map(function (k) {
            return c.match(k).then(function (r) {
              var n = r && r.headers.get("X-Els-Bytes");
              if (n) return Number(n) || 0;
              return r ? r.blob().then(function (b) { return b.size; }) : 0;
            }).catch(function () { return 0; });
          })).then(function (sizes) {
            var total = sizes.reduce(function (a, b) { return a + b; }, 0);
            audioStatsCache = { count: keys.length, bytes: total, persistent: true };
            audioStatsAt = Date.now(); return audioStatsCache;
          });
        });
      }).catch(function () {
        audioStatsCache = { count: memAudio.size, bytes: 0, persistent: false };
        audioStatsAt = Date.now(); return audioStatsCache;
      });
  }
  function fmtBytes(n) {
    if (!n) return "0 KB";
    if (n < 1024 * 1024) return Math.max(1, Math.round(n / 1024)) + " KB";
    return (n / 1024 / 1024).toFixed(1) + " MB";
  }
  state.audioCacheStats = audioCacheStats;
  state.clearAudioCache = function () {
    memAudio.clear(); audioStatsCache = { count: 0, bytes: 0, persistent: ("caches" in window) };
    audioStatsAt = Date.now();
    if (!("caches" in window)) return Promise.resolve(true);
    return caches.delete(AUDIO_CACHE).then(function () { return true; }).catch(function () { return false; });
  };
  /* v1.1.3 缓存优先: 打开页面后把已存音频预热进内存(限80条/12MB, 逐条慢慢读),
     这样重开后第一下点读也能同步命中本地缓存秒播, 不必再走网络。
     旧版只查内存, 持久缓存形同虚设, 每次重开都重新加载容易卡。 */
  (function hydrateAudioCache() {
    if (!("caches" in window)) return;
    setTimeout(function () {
      caches.open(AUDIO_CACHE).then(function (c) { return c.keys().then(function (keys) { return { c: c, keys: keys }; }); }).then(function (o) { var c = o.c, keys = o.keys;
        var list = keys.slice(-200), total = 0, i = 0;
        (function step() {
          if (i >= list.length || total > 24 * 1024 * 1024) return;
          var batch = list.slice(i, i + 12); i += batch.length;
          Promise.all(batch.map(function (req) {
            return c.match(req).then(function (r) { return r ? r.blob() : null; })
              .then(function (b) {
                if (b && b.size >= 500) {
                  memAudio.set(req.url, b); total += b.size;
                  try { var seg = decodeURIComponent(req.url.split("/normal/")[1] || ""); if (seg) memAudio.set(audioCacheKey(seg, /\/male\//.test(req.url) ? "male" : "female"), b); } catch (e) {}
                }
              }).catch(function () {});
          })).then(function () { setTimeout(step, 0); });
        })();
      }).catch(function () {});
    }, 100);
  })();
  function fetchAudioBlob(url, timeoutMs, raceCtrl) {
    return new Promise(function (resolve, reject) {
      var done = false, ctrl = null;
      try { ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null; if (raceCtrl) raceCtrl.ctrl = ctrl; } catch (e) {}
      var timer = setTimeout(function () {
        if (!done) { done = true; try { if (ctrl) ctrl.abort(); } catch (e) {} reject(new Error("加载超时")); }
      }, timeoutMs || 5000);
      var opts = { referrerPolicy: "no-referrer", credentials: "omit" };
      if (ctrl) opts.signal = ctrl.signal;
      fetch(url, opts).then(function (r) {
        if (!r.ok) throw new Error("接口返回 " + r.status);
        return r.blob();
      }).then(function (b) {
        if (done) return; done = true; clearTimeout(timer);
        if (!b || b.size < 500) reject(new Error("接口没返回声音"));
        else resolve(b);
      }).catch(function (e) { if (!done) { done = true; clearTimeout(timer); reject(e); } });
    });
  }
  /* 高清竞速: 女声两条高清源并行取最快, 输的立刻取消; 女声单高清源直取。 */
  function fetchHdRaceOnce(chunk, gender, timeoutMs) {
    var sources = onlineSources(chunk, 0.97, gender);
    return new Promise(function (resolve, reject) {
      var left = sources.length, lastErr = null, done = false, ctrls = [];
      sources.forEach(function (src) {
        var rc = {}; ctrls.push(rc);
        fetchAudioBlob(src.url, timeoutMs || 7000, rc).then(function (blob) {
          if (done) return; done = true;
          ctrls.forEach(function (c) { if (c !== rc && c.ctrl) { try { c.ctrl.abort(); } catch (e) {} } });
          resolve({ blob: blob, name: src.name });
        }).catch(function (e) {
          lastErr = e;
          if (!done && --left <= 0) reject(lastErr || new Error("高清语音加载失败"));
        });
      });
    });
  }
  function fetchHdRace(chunk, gender, timeoutMs) {
    /* 男女高清都多源竞速; 整组失败自动重试一轮, 整篇连读不因一源抖动中断 */
    return fetchHdRaceOnce(chunk, gender, timeoutMs).catch(function (e) {
      return new Promise(function (r) { setTimeout(r, 400); }).then(function () {
        return fetchHdRaceOnce(chunk, gender, timeoutMs);
      });
    });
  }
  /* 函数预热: 打开页面/点按前先唤醒语音函数, 第一次点读少等冷启动 */
  var lastWarmAt = 0;
  function warmVoice() {
    if (mode() !== "human" || navigator.onLine === false) return;
    if (Date.now() - lastWarmAt < 240000) return;
    lastWarmAt = Date.now();
    try { fetch(TTS_NETLIFY + "?src=warm", { credentials: "omit", cache: "no-store", mode: "no-cors" }).catch(function () {}); } catch (e) {}
  }
  state.warmVoice = warmVoice;
  setTimeout(warmVoice, 400);
  document.addEventListener("pointerdown", warmVoice, { passive: true });
  /* 预取: 后台把文本音频抓进缓存(不播放), 点读时本地秒播 */
  var activeOnlineLoads = 0; /* 用户正在点读加载时, 预取让路不抢带宽 */
  var prefetchQueue = [], prefetching = false, prefetchedSeen = {}, prefetchedCount = 0;
  var pendingAudio = new Map();
  function fetchChunkToCache(chunk, gender) {
    var key = audioCacheKey(chunk, gender);
    if (memAudio.has(key)) return Promise.resolve(memAudio.get(key));
    if (pendingAudio.has(key)) return pendingAudio.get(key); /* 预加载进行中, 点读复用同一请求 */
    var p = getCachedAudio(chunk, gender).then(function (hit) {
      if (hit) return hit;
      return fetchHdRace(chunk, gender, 7000).then(function (r) {
        return putCachedAudio(chunk, r.blob, r.name, gender).then(function () { return r.blob; });
      });
    });
    pendingAudio.set(key, p);
    p.then(function () { pendingAudio.delete(key); }, function () { pendingAudio.delete(key); });
    return p;
  }
  function prefetchTexts(texts, priority, gender, urgent) {
    if (TTS_CROSS_ORIGIN) return; /* Pages版无CORS: 不预取, 点读直连播放 */
    if (mode() !== "human") return;
    try {
      var conn = navigator.connection || {};
      if (document.hidden || navigator.onLine === false || conn.saveData) return;
      if (/^(slow-2g|2g)$/.test(conn.effectiveType || "")) return; /* 慢网不预取, 带宽留给点读 */
    } catch (e) {}
    var add = [];
    (texts || []).forEach(function (t) {
      var g = (t && typeof t === "object") ? t.gender : gender;
      var txt = (t && typeof t === "object") ? t.text : t;
      splitOnline(cleanText(txt, true)).forEach(function (chunk) {
        var key = (g || humanGender()) + "|" + chunk;
        if (!/[A-Za-z]/.test(chunk) || prefetchedSeen[key]) return;
        if (memAudio.has(audioCacheKey(chunk, g))) return; /* 已缓存不占队列 */
        if (++prefetchedCount > 600) { prefetchedSeen = {}; prefetchedCount = 0; }
        add.push({ chunk: chunk, gender: g, seenKey: key, urgent: !!urgent });
      });
    });
    add = add.slice(0, urgent ? 28 : 10);
    var merged = priority ? add.concat(prefetchQueue) : prefetchQueue.concat(add);
    /* 去重保序: 已在队列的同句不重复占位 */
    var seenQ = {}; merged = merged.filter(function (it) {
      var k = (it.gender || "") + "|" + it.chunk;
      if (seenQ[k]) return false; seenQ[k] = 1; return true;
    });
    prefetchQueue = merged.slice(0, 32);
    prefetchQueue.forEach(function (it) { if (it.seenKey) prefetchedSeen[it.seenKey] = 1; }); /* 被截掉的不标记, 下次还能预取 */
    if (prefetching) return;
    prefetching = true;
    var workers = 0;
    function next() {
      if (document.hidden) { setTimeout(next, 600); return; }
      /* 整篇连读的后续句(urgent)播放中也要预取, 否则轮到男声才现加载必卡;
         普通预取仍给点读让路 */
      var idx = -1;
      for (var qi = 0; qi < prefetchQueue.length; qi++) if (prefetchQueue[qi].urgent) { idx = qi; break; }
      if (activeOnlineLoads > 0 && idx < 0) { setTimeout(next, 600); return; }
      var item = idx >= 0 ? prefetchQueue.splice(idx, 1)[0] : prefetchQueue.shift();
      if (!item) { if (--workers <= 0) prefetching = false; return; }
      fetchChunkToCache(item.chunk, item.gender).then(
        function () { setTimeout(next, 60); },
        function () { if (item.seenKey) delete prefetchedSeen[item.seenKey]; setTimeout(next, 60); });
    }
    workers = 3; next(); next(); next(); /* 整篇预取三路并行, 打开听力几秒备齐 */
  }
  state.prefetch = prefetchTexts;
  /* 扫描当前页朗读按钮(每日单词/模块例句), 预取当前及接下来几张 */
  function scanPrefetch() {
    /* 打开界面/卡片出现即后台预加载当前卡语音(静默), 点播秒出; 后续文本顺带预取 */
    try {
      if (mode() !== "human") return;
      var texts = [];
      function push(t, g) {
        t = String(t || "").replace(/\s+/g, " ").trim();
        if (!t || texts.some(function (x) { return x.text === t && x.gender === g; })) return;
        texts.push({ text: t, gender: g });
      }
      /* 1) 当前学习卡: 提取英文行(单词/例句/短文首句), 跳过中文/音标/UI */
      var card = document.querySelector(".animate-card-in");
      if (card) {
        String(card.innerText || "").split("\n").forEach(function (line) {
          if (texts.length >= 4) return;
          line = line.trim();
          if (line.length < 2 || line.length > 180) return;
          if (/[\u4e00-\u9fff]/.test(line)) return;
          if (/^\//.test(line) || /\b(XP|Lv\.|progress)\b/i.test(line)) return;
          var letters = (line.match(/[A-Za-z]/g) || []).length;
          if (letters < 2 || letters / line.length < 0.55) return;
          push(line);
        });
      }
      /* 2) 可见朗读按钮(每日单词/模块/听力分角色), 当前与接下来几条 */
      var nodes = document.querySelectorAll("[data-mod-line],[data-dw-speak],[data-mod-say]");
      nodes.forEach(function (n) {
        if (texts.length >= 20) return;
        if (n.offsetParent === null && n.getClientRects().length === 0) return;
        push(n.getAttribute("data-dw-speak") || n.getAttribute("data-mod-say") || n.getAttribute("data-mod-line"),
             n.getAttribute("data-mod-gender") || undefined);
      });
      if (texts.length) prefetchTexts(texts, true, null, texts.some(function (x) { return x.gender; }));
    } catch (e) {}
  }
  /* v1.0.8 播法顺序(第一种必须在点击手势内同步启动):
     1) 内存缓存命中 -> objectURL 同步 play(本地秒播/离线)
     2) 高清函数代理直连 src 同步 play + 并行下载竞速入缓存
     3) 失败 -> 中文提示检查网络后重试, 不降低清 */
  function playOnlineChunk(chunk, rate, myGen, allowAsyncCache, gender) {
    var key = audioCacheKey(chunk, gender);
    if (!memAudio.has(key) && allowAsyncCache) {
      /* 后续分句不在点击手势内, 可先查持久缓存再决定走不走网络 */
      return getCachedAudio(chunk, gender).then(function () {
        if (myGen !== gen) throw new Error("已停止");
        return playOnlineChunk(chunk, rate, myGen, false, gender);
      });
    }
    if (memAudio.has(key)) {
      try { window.__elsCacheHitAt = Date.now(); } catch (e) {}
      hideToast();
      var objUrl0 = URL.createObjectURL(memAudio.get(key));
      return playAudioUrl(objUrl0, rate, myGen, "优质人声（本地缓存）", 3000, null, true).then(
        function () { URL.revokeObjectURL(objUrl0); },
        function (e) {
          URL.revokeObjectURL(objUrl0);
          if (myGen !== gen) throw e;
          toast("本地缓存播放失败（" + playErrorZh(e) + "），改直连优质人声…", true);
          return playOnlineDirect(chunk, rate, myGen, gender);
        });
    }
    return playOnlineDirect(chunk, rate, myGen, gender);
  }
  function playOnlineDirect(chunk, rate, myGen, gender) {
    /* v1.3.6 竞速: 点击手势内同步直连高清源播放, 同时并行下载高清音频入缓存;
       直连1.6秒还没出声且下载已到 -> 切本地高清音频播; 任一先出声就用它。
       只用高清源, 失败中文提示重试, 不降低清。 */
    var sources = onlineSources(chunk, rate, gender);
    var isMale = (gender || humanGender()) === "male";
    activeOnlineLoads++;
    var loadToastTimer = setTimeout(function () { if (!started && !finished) toast("正在加载高清语音…可点停止", true); }, 700);
    var started = false, switched = false, directSettled = false, blobReady = null, blobErr = null;
    var finishResolve, finishReject;
    var out = new Promise(function (res, rej) { finishResolve = res; finishReject = rej; });
    var finished = false;
    function finish(ok, err) {
      if (finished) return; finished = true; activeOnlineLoads--; clearTimeout(loadToastTimer);
      if (ok) finishResolve(); else finishReject(err);
    }
    function failMsg() {
      return "高清语音加载失败（" + playErrorZh(blobErr) + "），请检查网络后点一次重试。不会自动换糊音。";
    }
    function playBlob(blob) {
      if (switched || started || finished) return;
      switched = true;
      var objUrl = URL.createObjectURL(blob);
      playAudioUrl(objUrl, rate, myGen, "优质人声·高清", 3000, function () { started = true; clearTimeout(loadToastTimer); })
        .then(function () { URL.revokeObjectURL(objUrl); finish(true); },
              function (e) { URL.revokeObjectURL(objUrl); blobErr = e; if (directSettled) finish(false, new Error(failMsg())); });
    }
    /* 并行下载竞速(女声两源取最快), 到手先入缓存;
       预加载进行中/持久缓存已有时复用, 不重复下载(二次播放秒出) */
    if (!TTS_CROSS_ORIGIN) fetchChunkToCache(chunk, gender).then(function (blob) {
      blobReady = blob;
      if (memAudio.has(audioCacheKey(chunk, gender))) { try { window.__elsCacheHitAt = Date.now(); } catch (e) {} }
      if (myGen !== gen) return;
      if (directSettled && !started) playBlob(blob);
    }).catch(function (e) {
      blobErr = e;
      if (directSettled && !started && !switched) finish(false, new Error(failMsg()));
    });
    /* 1.6秒直连还没出声、下载已到手 -> 切本地播, 不干等 */
    setTimeout(function () {
      if (myGen === gen && !started && blobReady) playBlob(blobReady);
    }, 1600);
    /* 手势内同步直连第一高清源; Pages版失败逐源切换(Netlify->EdgeOne->备源) */
    (function tryDirect(i) {
      if (i >= sources.length) {
        directSettled = true;
        if (blobReady) { playBlob(blobReady); return; }
        finish(false, new Error(failMsg())); return;
      }
      playAudioUrl(sources[i].url, rate, myGen, "优质人声·高清", isMale ? 6500 : 4000,
        function () { started = true; clearTimeout(loadToastTimer); }).then(function () {
          directSettled = true;
          if (!switched) finish(true);
        }).catch(function (err) {
          if (myGen !== gen) { directSettled = true; finish(false, err); return; }
          if (switched || started) { directSettled = true; return; }
          if (blobReady) { directSettled = true; playBlob(blobReady); return; }
          if (i + 1 < sources.length) { toast("当前语音源慢，正在切换备用高清源…", true); tryDirect(i + 1); return; }
          directSettled = true;
          if (blobErr || TTS_CROSS_ORIGIN) { finish(false, new Error(failMsg())); return; }
          toast("高清语音还在加载…可点停止", true);
        });
    })(0);
    return out;
  }
  /* 点击手势内解锁音频, 避免浏览器拦截后续异步播放 */
  var audioUnlocked = false;
  function unlockAudio() {
    /* 只恢复 AudioContext, 不再用静音 data 音频抢占点击手势:
       百度/小米浏览器里那次 play 与紧接着的真播放竞态, 会 AbortError 后无声。
       真播放本身就在手势内同步 play, 不需要预解锁。 */
    try { var c = ensureCtx(); if (c && c.resume) c.resume(); } catch (e) {}
    audioUnlocked = true;
  }
  document.addEventListener("pointerdown", unlockAudio);
  document.addEventListener("touchstart", unlockAudio, { passive: true });
  /* 语音诊断: 管理页/设置调用, 中文逐项结果 */
  state.diagnose = function (cb) {
    var lines = [];
    var ua0 = navigator.userAgent || "";
    var bname = /EdgA|EdgiOS|Edg\//.test(ua0) ? "Edge" : /MiuiBrowser|XiaoMi/.test(ua0) ? "小米浏览器" : /Baidu|baidubrowser/i.test(ua0) ? "百度浏览器" : /MicroMessenger/.test(ua0) ? "微信内置浏览器" : /Chrome\//.test(ua0) ? "Chrome/国产浏览器" : "其他浏览器";
    lines.push("浏览器：" + bname + "（" + ua0.slice(0, 80) + "）");
    lines.push("系统语音接口：" + (window.speechSynthesis ? "有" : "无（已用优质人声兼容垫片，不影响①）") + "；音频缓存接口：" + (("caches" in window) ? "有" : "无（临时缓存）") + "；离线缓存(SW)：" + (("serviceWorker" in navigator) ? "支持" : "不支持"));
    lines.push("当前模式：" + mode() + (MOBILE ? "（手机端）" : "（电脑端）"));
    var voices = [];
    try { voices = synth ? synth.getVoices() : []; } catch (e) {}
    var en = voices.filter(function (v) { return /^en/i.test(v.lang || ""); });
    lines.push("系统语音：" + voices.length + " 个，英文 " + en.length + " 个" + (en.length ? "（" + en[0].name + "）" : "（无英文语音）"));
    lines.push("离线神经：" + (state.ready ? "已加载" : state.failed ? "已停用（" + state.failReason + "）" : "未加载"));
    lines.push("当前模式说明：①优质人声（缓存）②离线神经（电脑推荐，手机慢）③系统语音");
    var sources = onlineSources("Hello, this is a voice test.", 0.97);
    var chain = audioCacheStats().then(function (st) {
      lines.push("优质人声缓存：" + st.count + " 条，约 " + fmtBytes(st.bytes) +
        (st.persistent ? "（已存手机，断网可播听过的）" : "（本浏览器只能临时缓存）"));
    }).catch(function () {});
    if (TTS_CROSS_ORIGIN) lines.push("语音走跨域直连播放(Netlify主/EdgeOne备); 函数无CORS头, 本版不做fetch缓存, 重播靠浏览器HTTP缓存。");
    (TTS_CROSS_ORIGIN ? sources.slice(0, 2) : sources).forEach(function (s) {
      chain = chain.then(function () {
        var probe = TTS_CROSS_ORIGIN ? new Promise(function (res, rej) {
          var a = new Audio(); var t = setTimeout(function () { rej(new Error("加载超时")); }, 8000);
          a.preload = "metadata";
          a.onloadedmetadata = function () { clearTimeout(t); res(); };
          a.onerror = function () { clearTimeout(t); rej(new Error("音频加载失败")); };
          a.src = s.url;
        }) : fetchAudioBlob(s.url);
        return probe.then(function () {
          lines.push("✓ " + s.name + " 能拿到声音");
        }).catch(function (e) {
          lines.push("✗ " + s.name + " 拿不到声音（" + friendlyError(e) + "）");
        });
      });
    });
    chain.then(function () {
      lines.push("说明：上面是「能拿到声音」，不等于「能播放」。请再点下面原生播放器的播放键，和程序播放测试对比。");
      lines.push("最近一次播放失败原因：" + (lastPlayError || "无记录（还没失败过，或失败在播放前）"));
      if (cb) cb(lines.join("\n"));
    });
    return lines.join("\n");
  };
  function speakOnline(items, reason) {
    var myGen = gen;
    items.forEach(function (it) { it.onlineTried = true; });
    if (reason) toast("离线语音没能读出来（" + friendlyError(reason) + "），已自动切优质人声继续读", true);
    /* 整篇连读: 先把全部句子按角色拆段排队, 第一句手势内同步启动,
       其余句 urgent 预取(播放中也抓), 轮到时多已缓存无缝衔接;
       单句失败自动重试一次, 还失败跳过继续读后面, 不中断整篇。 */
    var entries = [];
    items.forEach(function (it, itemIdx) {
      var chunks = splitOnline(it.onlineText || cleanText(it.u && it.u.text, true));
      chunks.forEach(function (chunk, chunkIdx) {
        entries.push({ it: it, itemIdx: itemIdx, chunk: chunk, chunkIdx: chunkIdx,
          chunksInItem: chunks.length, gender: it.gender, rate: it.rate || 0.97 });
      });
    });
    if (!entries.length) { hideToast(); return; }
    var failed = 0;
    function playEntry(entry, isFirst) {
      if (myGen !== gen) return Promise.resolve();
      if (entry.chunkIdx === 0) fire(entry.it.u, "start");
      /* 始终预取后面3段(带性别), 与整篇预取队列去重 */
      var ahead = entries.slice(entries.indexOf(entry) + 1, entries.indexOf(entry) + 4)
        .map(function (e) { return { text: e.chunk, gender: e.gender }; });
      if (ahead.length) prefetchTexts(ahead, true, null, true);
      var attempt = function () {
        return playOnlineChunk(entry.chunk, entry.rate, myGen, !isFirst, entry.gender);
      };
      return attempt().catch(function (err) {
        if (myGen !== gen) throw err;
        toast("这一句加载慢，正在自动重试…", true);
        return new Promise(function (r) { setTimeout(r, 400); }).then(attempt);
      }).catch(function (err) {
        if (myGen !== gen) throw err;
        failed++;
        lastPlayError = friendlyError(err);
        toast("这一句没读出来，已跳过继续读后面（可单独点朗读重试）", true);
      }).then(function () {
        if (myGen === gen && entry.chunkIdx === entry.chunksInItem - 1) fire(entry.it.u, "end");
      });
    }
    var chain = playEntry(entries[0], true); /* 同步启动第一句 */
    /* 第一句已启动后立刻整篇预取剩余句(男女按角色), 不等逐句轮到 */
    prefetchTexts(entries.slice(1).map(function (e) { return { text: e.chunk, gender: e.gender }; }), true, null, true);
    entries.slice(1).forEach(function (entry) {
      chain = chain.then(function () { return playEntry(entry, false); });
    });
    chain.then(function () {
      if (myGen !== gen) return;
      if (failed) toast("整篇读完了，有 " + failed + " 句没读出来，可单独点那句朗读重试。", true);
      else hideToast();
    }).catch(function (err) {
      if (myGen !== gen) return;
      toast("高清语音没能读出来（" + friendlyError(err) + "），请检查网络后点一次重试。", true);
      items.forEach(function (it) { fire(it.u, "end"); });
    });
  }
  function fallbackQueue(items, reason) {
    /* 离线失败/超时: 先切在线人声(没试过时), 在线也失败再系统语音 */
    if (items.some(function (it) { return !it.onlineTried; })) speakOnline(items, reason);
    else speakSystem(items, reason);
  }
  var currentNodes = null;
  function playBuffer(buf, myGen) {
    return new Promise(function (resolve) {
      var ctx = ensureCtx();
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var gainNode = ctx.createGain();
      gainNode.gain.value = 0.95;
      var limiter = null;
      try {
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -6;
        limiter.knee.value = 3;
        limiter.ratio.value = 12;
        limiter.attack.value = 0.003;
        limiter.release.value = 0.25;
        src.connect(gainNode);
        gainNode.connect(limiter);
        limiter.connect(ctx.destination);
      } catch (e) {
        try { src.connect(gainNode); gainNode.connect(ctx.destination); } catch (e2) {}
      }
      currentSource = src;
      currentNodes = [src, gainNode, limiter];
      var done = false;
      function finish() {
        if (done) return; done = true;
        if (currentSource === src) currentSource = null;
        if (currentFinish === finish) currentFinish = null;
        if (currentNodes && currentNodes[0] === src) currentNodes = null;
        [src, gainNode, limiter].forEach(function (node) {
          if (node) { try { node.disconnect(); } catch (e) {} }
        });
        resolve();
      }
      currentFinish = finish;
      src.onended = finish;
      try {
        src.start();
        /* 播放结束立即停止并释放节点, 不残留尾音 */
        try { src.stop(ctx.currentTime + buf.duration + 0.05); } catch (e) {}
      } catch (e) { finish(); return; }
      /* 兜底: 音频上下文被挂起时 onended 可能不触发 */
      setTimeout(finish, buf.duration * 1000 + 2500);
    });
  }
  function runQueue(myGen) {
    if (running) return;
    running = true;
    function step() {
      if (myGen !== gen || queue.length === 0) {
        running = false; state.playing = false;
        if (myGen === gen) hideToast();
        return;
      }
      var item = queue[0];
      var timeoutMs = state.ready ? 30000 : (MOBILE ? 30000 : 120000); /* 手机离线加载最多等30秒, 超时切在线 */
      withTimeout(generate(item.text, item.voiceKey, item.speed, item.lang), timeoutMs, "语音生成")
        .then(function (buf) {
          if (myGen !== gen) { running = false; return; }
          /* 预生成下一段, 长文连读不卡 */
          if (queue[1]) { try { generate(queue[1].text, queue[1].voiceKey, queue[1].speed, queue[1].lang); } catch (e) {} }
          state.playing = true;
          state.failCount = 0;
          var ctxNow = ensureCtx();
          if (ctxNow.state === "suspended" && ctxNow.resume) {
            return ctxNow.resume().then(function () {
              if (ctxNow.state === "suspended") throw new Error("浏览器拦截了声音，请再点一次播放");
              toast("离线神经语音朗读中 · " + VOICE_LABEL[item.voiceKey] + (item.speed < 0.8 ? " · 慢速" : ""), true);
              return playBuffer(buf, myGen);
            });
          }
          toast("离线神经语音朗读中 · " + VOICE_LABEL[item.voiceKey] + (item.speed < 0.8 ? " · 慢速" : ""), true);
          return playBuffer(buf, myGen);
        })
        .then(function () {
          if (myGen !== gen) { running = false; return; }
          queue.shift();
          fire(item.u, "end");
          step();
        })
        .catch(function (err) {
          if (myGen !== gen) { running = false; return; }
          var rest = queue.splice(0, queue.length);
          running = false; state.playing = false;
          state.failCount = (state.failCount || 0) + 1;
          if (state.failCount >= 2) {
            /* 连着失败就先停用离线, 后面直接用 优质人声（缓存）, 不每句都等它失败;
               想再试离线, 去设置点「② 试听离线神经」即可重新启用。 */
            state.failed = true;
            state.failReason = friendlyError(err);
          }
          fallbackQueue(rest, err);
        });
    }
    step();
  }
  function enqueue(u, fromOnline) {
    var text = cleanText(u.text);
    var rate = (typeof u.rate === "number" && u.rate > 0) ? u.rate : 0.97;
    var speed = Math.min(1.2, Math.max(0.55, rate / 0.97));
    var item = {
      u: u, text: text, onlineText: cleanText(u.text, true), speed: speed, rate: rate,
      voiceKey: currentVoiceKey(),
      lang: "en-us", neuralTried: true, onlineTried: !!fromOnline
    };
    queue.push(item);
    toast(state.ready ? "正在准备离线语音…" : "正在加载离线语音…", true);
    try { var c = ensureCtx(); if (c.resume) c.resume(); } catch (e) {}
    fire(u, "start"); /* 先报开始, 避免上层误判没声而回退 */
    runQueue(gen);
  }
  if (synth) {
    synth.speak = function (u) {
      var text = cleanText(u && u.text);
      if (!/[A-Za-z]/.test(text)) { if (origSpeak) return origSpeak(u); return; }
      var m = mode();
      /* 手机端: ①human=在线人声(默认) ②neural=离线大模型(超时切在线) ③smooth=系统语音 */
      if ((MOBILE || synthIsShim) && m === "human") {
        var rate0 = (typeof u.rate === "number" && u.rate > 0) ? u.rate : 0.97;
        speakOnline([{ u: u, onlineText: cleanText(u && u.text, true), rate: rate0 }]);
        return;
      }
      if (m !== "neural") {
        if (origSpeak) { toast("正在准备语音…"); return origSpeak(u); }
        /* 无系统语音的浏览器: ③也走优质人声, 保证有声 */
        speakOnline([{ u: u, onlineText: cleanText(u && u.text, true), rate: (typeof u.rate === "number" && u.rate > 0) ? u.rate : 0.97 }]);
        return;
      }
      if (state.failed) {
        if (MOBILE) speakOnline([{ u: u, onlineText: cleanText(u && u.text, true), rate: (typeof u.rate === "number" && u.rate > 0) ? u.rate : 0.97 }], state.failReason || "离线语音暂时不可用");
        else speakSystem([{ u: u }], state.failReason || "离线语音暂时不可用");
        return;
      }
      try { ensureCtx(); } catch (e) {
        speakSystem([{ u: u }], e);
        return;
      }
      enqueue(u);
    };
    synth.cancel = function () {
      stopAll();
      hideToast();
      if (origCancel) return origCancel();
    };
  }
  state.stop = stopAll;
  state.speakText = function (text, rate) {
    var u = new SpeechSynthesisUtterance(text);
    u.rate = rate || 0.97;
    if (synth) synth.speak(u);
  };
  /* 男女声对照: 指定性别朗读(听力分角色/对照组), 走优质人声通道 */
  state.speakGender = function (text, rate, gender) {
    gen++; stopAll();
    var u = { text: text, rate: rate || 0.95 };
    speakOnline([{ u: u, onlineText: cleanText(text, true), rate: rate || 0.95, gender: gender === "male" ? "male" : "female" }]);
  };
  state.speakLines = function (lines, rate) {
    gen++; stopAll();
    var items = (lines || []).map(function (l) {
      return { u: { text: l[1], rate: rate || 0.95 }, onlineText: cleanText(l[1], true),
               rate: rate || 0.95, gender: l[0] === "M" ? "male" : "female" };
    });
    if (items.length) speakOnline(items);
  };
  state.test = function () {
    var u = new SpeechSynthesisUtterance("Learning English step by step, you will understand more every day.");
    u.rate = 0.97;
    if (synth) synth.speak(u);
    return state;
  };

  /* 设置页的三种声音选择(①优质人声（缓存） ②离线神经 ③流畅优先)直接做在
     React 设置组件里, 这里不再往 React 管理的 DOM 里插入/改写节点:
     之前注入卡片 + 改按钮文字会在切换模式时让 React removeChild 崩溃。 */
  /* 每日单词页的语音说明同步(三种模式都同步, 切回来也对) */
  function syncDwNote() {
    var notes = document.querySelectorAll("#dw-overlay .dw-note");
    notes.forEach(function (n) {
      var t = n.textContent || "";
      if (t.indexOf("朗读") !== 0) return;
      if (t.indexOf("默认用自然语音像真人") < 0 && t.indexOf("离线神经语音") < 0 &&
          t.indexOf("Edge 在线自然语音") < 0 && t.indexOf("本地系统语音") < 0 && t.indexOf("在线人声") < 0 && t.indexOf("手机系统语音") < 0 && t.indexOf("优质人声") < 0 && t.indexOf("系统语音") < 0) return;
      var want = MOBILE
        ? (mode() === "neural"
          ? "朗读：②离线神经（电脑推荐，手机慢）。手机上建议切回「设置 → 朗读声音」①优质人声（缓存，听过离线秒播）。"
          : mode() === "smooth"
            ? "朗读：③系统语音（不走网络）。想换更像真人的声音，在「设置 → 朗读声音」里点 ①优质人声（缓存）。"
            : "朗读：①优质人声（缓存，手机推荐），听过和预取过的断网也能秒播。换声音、调语速在「设置 → 朗读声音」里。")
        : mode() === "neural"
        ? "朗读：②离线神经（电脑推荐，断网可用）· " + VOICE_LABEL[currentVoiceKey()] + "。想换更像真人的 Edge 在线语音，在「设置 → 朗读声音」里点 ① 对比切换。"
        : mode() === "smooth"
          ? "朗读：③系统语音（不走网络，但更机械）。想换更像真人的声音，在「设置 → 朗读声音」里点 ① 对比切换。"
          : "朗读：①Edge 在线自然语音（像真人 · 需联网），断网自动切本地。换声音、调语速在「设置 → 朗读声音」里。";
      if (t !== want) n.textContent = want;
    });
  }
  /* 设置页缓存面板(React 静态节点, 这里只更新文字) */
  function syncCachePanel() {
    var el = document.getElementById("els-audio-cache-panel");
    if (!el) return;
    audioCacheStats().then(function (st) {
      var want = "优质人声缓存：已缓存 " + st.count + " 条音频，约 " + fmtBytes(st.bytes) +
        "。听过和预取过的断网也能秒播；清空缓存不会删学习进度。";
      if (el.textContent !== want) el.textContent = want;
    }).catch(function () {});
  }
  var tickTimer = null;
  function tick() {
    if (tickTimer) return;
    tickTimer = setTimeout(function () {
      tickTimer = null;
      try { syncDwNote(); scanPrefetch(); syncCachePanel(); } catch (e) {}
    }, 250);
  }
  setInterval(tick, 3000);
  tick();
  /* 当前/下一卡一出现就预取, 不等3秒轮询 */
  try {
    var moTimer = null;
    new MutationObserver(function () {
      if (moTimer) return;
      moTimer = setTimeout(function () { moTimer = null; try { scanPrefetch(); } catch (e) {} }, 350);
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
