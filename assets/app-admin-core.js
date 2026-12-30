// 英语学习系统管理核心 v1.3.1：备份/恢复/自动快照/数据修复/语音设置修复/一键回退开关
// 浏览器与 Node 测试共用同一份逻辑（UMD），保证测的就是线上跑的。
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ElsAdmin = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var SNAP_KEY = "els-auto-snapshot-v1";
  var SNAP_AT_KEY = "els-auto-snapshot-at";
  var CONTROL_CACHE = "els-control-v1";
  var ROLLBACK_URL = (typeof location !== "undefined") ? new URL("__els_rollback__", location.href).href : "/__els_rollback__";
  var AUDIO_CACHE = "els-audio-cache-v3";
  var DATA_KEYS = ["xiangmu-guanli-offline-db-v1", "vocab-bank-v1", "daily-words-v1",
    "grammar-module-v1", "formula-state-v1", "modules-v1"];
  var VOICE_KEYS = ["tts-voice-pref", "tts-voice-strategy", "tts-neural-voice",
    "tts-voice-human-v9", "tts-voice-natural-v8"];

  function collectAll(storage) {
    var data = {};
    for (var i = 0; i < storage.length; i++) {
      var k = storage.key(i);
      if (k === SNAP_KEY) continue; // 快照本身不进备份，避免嵌套膨胀
      data[k] = storage.getItem(k);
    }
    return data;
  }
  var APP_VERSION = "1.3.1";
  var SUPPORTED_BACKUP_VERSION = 2;
  function backupFileName(date, version) {
    var d = date || new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return "english-learning-backup-" + d.getFullYear() + pad(d.getMonth() + 1) +
      pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes()) +
      pad(d.getSeconds()) + "-v" + (version || APP_VERSION) + ".json";
  }
  function makeBackup(storage, origin) {
    return JSON.stringify({
      format: "english-learning-system-backup", backupVersion: 2,
      appVersion: APP_VERSION,
      exportedAt: new Date().toISOString(), origin: origin || "",
      localStorage: collectAll(storage)
    }, null, 2);
  }
  // 导入校验：格式/备份版本/软件版本/时间/内容类型，防旧版或损坏文件覆盖现有进度
  function parseBackup(text, opts) {
    opts = opts || {};
    if (typeof text !== "string" || text.length > 20 * 1024 * 1024)
      throw new Error("备份文件太大或不是文本文件，已拒绝导入");
    var obj;
    try { obj = JSON.parse(text); } catch (e) {
      throw new Error("备份文件已损坏（不是完整的 JSON），已拒绝导入，现有数据未改动");
    }
    if (!obj || obj.format !== "english-learning-system-backup" || !obj.localStorage ||
        typeof obj.localStorage !== "object" || Array.isArray(obj.localStorage))
      throw new Error("这不是本软件的备份文件，已拒绝导入");
    if (typeof obj.backupVersion !== "number" || obj.backupVersion < 1)
      throw new Error("备份文件缺少版本信息，已拒绝导入");
    if (obj.backupVersion > SUPPORTED_BACKUP_VERSION)
      throw new Error("这是更新版本软件导出的备份（备份版本 " + obj.backupVersion +
        "），当前软件只支持到 " + SUPPORTED_BACKUP_VERSION + "，请先更新软件再导入");
    if (obj.appVersion) {
      var major = parseInt(String(obj.appVersion).split(".")[0], 10);
      if (isFinite(major) && major > parseInt(APP_VERSION.split(".")[0], 10))
        throw new Error("备份来自更新的大版本 v" + obj.appVersion + "，请先更新软件再导入，避免覆盖出错");
    }
    var exported = Date.parse(obj.exportedAt || "");
    if (!isFinite(exported))
      throw new Error("备份文件缺少有效的导出时间，已拒绝导入");
    if (exported > Date.now() + 24 * 3600 * 1000)
      throw new Error("备份文件的导出时间异常（在未来），已拒绝导入");
    var keys = Object.keys(obj.localStorage);
    if (!keys.length) throw new Error("备份文件是空的，已拒绝导入，避免清空现有进度");
    for (var i = 0; i < keys.length; i++) {
      if (typeof obj.localStorage[keys[i]] !== "string")
        throw new Error("备份内容损坏（" + keys[i] + " 不是文本数据），已拒绝导入");
    }
    // 旧备份防覆盖：比本机上次备份/快照还旧时默认拒绝，确认后 allowOlder 才放行
    if (opts.newerThan && !opts.allowOlder) {
      var newer = Date.parse(opts.newerThan);
      if (isFinite(newer) && exported < newer) {
        var err = new Error("这份备份导出于 " + new Date(exported).toLocaleString() +
          "，比本机现有数据（" + new Date(newer).toLocaleString() +
          "）更旧，导入会覆盖较新的进度。确认要用旧备份再点一次确认。");
        err.code = "OLD_BACKUP";
        throw err;
      }
    }
    return obj;
  }
  // 恢复：先校验，再自动快照当前数据，再写入；校验失败不改动现有数据
  function restoreBackup(storage, text, opts) {
    var obj = parseBackup(text, opts);
    snapshot(storage, "before-restore");
    var keys = Object.keys(obj.localStorage);
    keys.forEach(function (k) { storage.setItem(k, obj.localStorage[k]); });
    return keys.length;
  }
  function snapshot(storage, reason) {
    try {
      storage.setItem(SNAP_KEY, JSON.stringify({
        at: new Date().toISOString(), reason: reason || "auto",
        localStorage: collectAll(storage)
      }));
      storage.setItem(SNAP_AT_KEY, new Date().toISOString());
      return true;
    } catch (e) { return false; }
  }
  function snapshotInfo(storage) {
    try {
      var s = JSON.parse(storage.getItem(SNAP_KEY) || "null");
      if (!s) return null;
      return { at: s.at, reason: s.reason, keys: Object.keys(s.localStorage || {}).length };
    } catch (e) { return null; }
  }
  function restoreSnapshot(storage) {
    var s = JSON.parse(storage.getItem(SNAP_KEY) || "null");
    if (!s || !s.localStorage) throw new Error("没有可恢复的自动快照");
    var keys = Object.keys(s.localStorage);
    keys.forEach(function (k) { storage.setItem(k, s.localStorage[k]); });
    return keys.length;
  }
  // 每天最多自动快照一次（打开学习页时调用）
  function maybeDailySnapshot(storage) {
    var last = storage.getItem(SNAP_AT_KEY) || "";
    if (last.slice(0, 10) === new Date().toISOString().slice(0, 10)) return false;
    return snapshot(storage, "daily");
  }
  // 数据修复：JSON 损坏的键先隔离保存（不直接删），再移除让软件重建
  function repairData(storage) {
    var fixed = [], checked = 0;
    DATA_KEYS.forEach(function (k) {
      var v = storage.getItem(k);
      if (v === null) return;
      checked++;
      try { JSON.parse(v); } catch (e) {
        storage.setItem(k + ".corrupt-backup", v);
        storage.removeItem(k);
        fixed.push(k);
      }
    });
    return { checked: checked, fixed: fixed };
  }
  // 语音设置修复：清掉可能写坏的语音偏好，回到手机默认优质人声
  function repairVoiceSettings(storage) {
    var removed = [];
    VOICE_KEYS.forEach(function (k) {
      if (storage.getItem(k) !== null) { storage.removeItem(k); removed.push(k); }
    });
    Object.keys(collectAll(storage)).forEach(function (k) {
      if (/^tts-voice-migrated/.test(k)) { storage.removeItem(k); removed.push(k); }
    });
    return removed;
  }
  // 一键回退：上一版软件缓存名（els-vX.Y.Z 中除当前版外最新一个）
  function prevVersionCache(cacheNames, current) {
    var vers = cacheNames.filter(function (n) {
      return /^els-v\d+\.\d+\.\d+$/.test(n) && n !== current;
    }).sort(function (a, b) {
      var pa = a.slice(5).split(".").map(Number), pb = b.slice(5).split(".").map(Number);
      return pb[0] - pa[0] || pb[1] - pa[1] || pb[2] - pa[2];
    });
    return vers[0] || null;
  }
  function setRollback(caches, targetCache) {
    return caches.open(CONTROL_CACHE).then(function (c) {
      return c.put(ROLLBACK_URL, new Response(targetCache));
    });
  }
  function clearRollback(caches) {
    return caches.open(CONTROL_CACHE).then(function (c) { return c.delete(ROLLBACK_URL); });
  }
  function getRollback(caches) {
    return caches.open(CONTROL_CACHE)
      .then(function (c) { return c.match(ROLLBACK_URL); })
      .then(function (r) { return r ? r.text() : null; })
      .catch(function () { return null; });
  }
  // 重置全部学习进度：调用方须先二次确认并导出备份；这里先快照再清学习键
  function resetProgress(storage) {
    snapshot(storage, "before-reset");
    var removed = [];
    var all = collectAll(storage);
    Object.keys(all).forEach(function (k) {
      if (DATA_KEYS.indexOf(k) >= 0 || k.indexOf("feed-resume:") === 0 ||
          k.indexOf("exam-draft-") === 0 || k === "feed-project-id" ||
          k === "feed-zsb-subject" || k === BACKUP_DB_KEY) {
        storage.removeItem(k); removed.push(k);
      }
    });
    return removed;
  }
  var BACKUP_DB_KEY = "xiangmu-guanli-offline-db-backup-v1";
  // 本地存储占用（字节，UTF-16 近似）
  function storageUsage(storage) {
    var bytes = 0, keys = 0;
    for (var i = 0; i < storage.length; i++) {
      var k = storage.key(i);
      var v = storage.getItem(k) || "";
      bytes += (k.length + v.length) * 2; keys++;
    }
    return { keys: keys, bytes: bytes };
  }
  // 核心模块自检：数据可解析、关键计数、持久化探针写读
  function coreSelfCheck(storage) {
    var lines = [], ok = true;
    DATA_KEYS.forEach(function (k) {
      var v = storage.getItem(k);
      if (v === null) { lines.push("△ " + k + "：暂无记录（没学到这一块时正常）"); return; }
      try {
        var parsed = JSON.parse(v);
        var extra = "";
        if (k === "xiangmu-guanli-offline-db-v1" && parsed && typeof parsed === "object") {
          extra = "（项目 " + (parsed.projects || []).length + " 个、错题 " +
            (parsed.mistakes || []).length + " 条、完成记录 " +
            (parsed.studyCompletions || []).length + " 条）";
        } else if (Array.isArray(parsed)) extra = "（" + parsed.length + " 项）";
        lines.push("✓ " + k + "：可正常读取" + extra);
      } catch (e) { ok = false; lines.push("✗ " + k + "：数据损坏，可用「修复损坏数据」或导入备份"); }
    });
    try {
      var probe = "els-selfcheck-probe";
      var val = String(Date.now());
      storage.setItem(probe, val);
      var back = storage.getItem(probe);
      storage.removeItem(probe);
      if (back === val) lines.push("✓ 持久化探针：写入后能读回，关浏览器重开数据应保留（清浏览器数据/换设备会丢失，建议定期备份）");
      else { ok = false; lines.push("✗ 持久化探针：写入后读不回，浏览器可能在无痕模式或存储已满"); }
    } catch (e) { ok = false; lines.push("✗ 持久化探针失败：" + e.message); }
    return { ok: ok, lines: lines };
  }
  return {
    APP_VERSION: APP_VERSION, backupFileName: backupFileName,
    resetProgress: resetProgress, storageUsage: storageUsage, coreSelfCheck: coreSelfCheck,
    SNAP_KEY: SNAP_KEY, CONTROL_CACHE: CONTROL_CACHE, ROLLBACK_URL: ROLLBACK_URL,
    AUDIO_CACHE: AUDIO_CACHE, DATA_KEYS: DATA_KEYS, VOICE_KEYS: VOICE_KEYS,
    collectAll: collectAll, makeBackup: makeBackup, parseBackup: parseBackup,
    restoreBackup: restoreBackup, snapshot: snapshot, snapshotInfo: snapshotInfo,
    restoreSnapshot: restoreSnapshot, maybeDailySnapshot: maybeDailySnapshot,
    repairData: repairData, repairVoiceSettings: repairVoiceSettings,
    prevVersionCache: prevVersionCache, setRollback: setRollback,
    clearRollback: clearRollback, getRollback: getRollback
  };
});
