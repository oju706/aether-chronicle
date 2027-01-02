// build.mjs
// 将 v6.0 源码打包成角色脚本、可读 JS 和独立离线预览。

import fs from "node:fs";
import path from "node:path";

const dir = import.meta.dirname;
const VERSION = "6.0.1";
const TAG = `v${VERSION}`;
const REPO = "oju706/aether-chronicle";

// 每次发版自动清理旧版本号文件名，防止用户误选旧文件！
for (const f of fs.readdirSync(dir)) {
  if (/^(?:酒馆助手脚本-虚海纪年仪-(?:v[\d.]+|离线完整包-v[\d.]+|云端热更新外壳-v[\d.]+|自动热更新外壳)\.json|世界书-虚海纪年仪-动态联动书-v[\d.]+\.json|aether-chronicle-v[\d.]+\.js)$/.test(f)) {
    try { fs.unlinkSync(path.join(dir, f)); } catch (_) {}
  }
}

const dataJs = fs.readFileSync(path.join(dir, "src/data_v434.js"), "utf8");
const engineJs = fs.readFileSync(path.join(dir, "src/engine.js"), "utf8");
const audioJs = fs.readFileSync(path.join(dir, "src/audio_fx.js"), "utf8");
const visualsJs = fs.readFileSync(path.join(dir, "src/visuals_light.js"), "utf8");
const uiJs = fs.readFileSync(path.join(dir, "src/ui.js"), "utf8");
const bootJs = fs.readFileSync(path.join(dir, "src/bootstrap.js"), "utf8");

const banner = [
  `// 【命定之诗】虚海纪年仪 · AETHER CHRONICLE ${TAG}`,
  "// SillyTavern / TavernHelper · 《命定之诗与黄昏之歌》v4.3.4 · 10国原典与分桶世界书 + 诸族百年血谱树 + 国家/角色双视角簿",
  "// 全自动托管、次元战争与时空因果、双向人物关系、平行 IF / AU 和未来逆流",
  ""
].join("\n");

const bundledJs = [
  banner,
  "(() => {",
  '  "use strict";',
  dataJs,
  engineJs,
  audioJs,
  visualsJs,
  uiJs,
  bootJs,
  "})();"
].join("\n\n");

// 语法预检
new Function(bundledJs);

const offlineFileName = `酒馆助手脚本-虚海纪年仪-离线完整包-${TAG}.json`;
const loaderFileName = `酒馆助手脚本-虚海纪年仪-云端热更新外壳-${TAG}.json`;
const versionedJsName = `aether-chronicle-${TAG}.js`;

const scriptJson = {
  type: "script",
  enabled: true,
  name: `【命定之诗】虚海纪年仪 ${TAG} · 离线完整包`,
  id: "f8c3a9d2-4e71-4b28-9c56-3a1e7d8b4340",
  content: bundledJs,
  info: `适配《命定之诗与黄昏之歌》v4.3.4（${TAG}）。内置十国、42 座城邦、三万年因果树与百年血谱。支持改制、亡国、复国、原创国家和楼层回退。默认主世界书动态反哺，可切纯内存。按新回复托管编年，优先独立 API，其次酒馆主连接。支持平行入侵、位面时差、回溯与未来逆流。`,
  button: {
    enabled: true,
    buttons: [
      {
        name: "虚海纪年仪",
        visible: true
      }
    ]
  },
  data: {},
  export_with: {
    data: true,
    button: true
  }
};

const jsonPath = path.join(dir, offlineFileName);
const jsPath = path.join(dir, versionedJsName);
const previewPath = path.join(dir, "preview.html");

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(jsonPath, JSON.stringify(scriptJson, null, 2), "utf8");
fs.writeFileSync(jsPath, bundledJs, "utf8");
fs.writeFileSync(path.join(dir, "dist", "aether-chronicle.js"), bundledJs, "utf8");
fs.writeFileSync(path.join(dir, "aether-chronicle-latest.js"), bundledJs, "utf8");
fs.writeFileSync(path.join(dir, "version.json"), JSON.stringify({
  version: VERSION,
  tag: TAG,
  releasedAt: new Date().toISOString().slice(0, 10),
  notes: `${TAG} · 紧急修复 v6.0.0 三项运行隐患：① 修复诸国阴谋缺省字段触发 ReferenceError(secretAgenda is not defined)；② 重构正文星轨铭牌增量预检与重入护栏（仅扫最近 6 楼、绝不盲读超大状态栏 innerHTML），彻底根治长对话/手机端卡顿；③ 加固 MVU 多源探测、3.5 秒重试与生成启动去重。`,
  scriptUrl: `https://gcore.jsdelivr.net/gh/${REPO}@${TAG}/dist/aether-chronicle.js`,
  downloadUrl: `https://raw.githubusercontent.com/${REPO}/main/${encodeURIComponent(offlineFileName)}`
}, null, 2), "utf8");

// 生成永久免重新下载的「云端多节点自动热更新外壳」（约 3.8KB，并行测速 + 抗 CORS/CSP 原生 <script> 双引擎 + 离线缓存兜底！）
const loaderCode = `// 【命定之诗】虚海纪年仪 · 云端自动热更新外壳（oju706/aether-chronicle）
// 导入此脚本一次即可永久自动获取最新版，请停用/删除旧版离线包避免冲突！
(() => {
  "use strict";
  const hostWin = (() => { try { return window.parent && window.parent.document ? window.parent : window; } catch (_) { return window; } })();
  hostWin.__aetherChronicleFromLoader = true;
  const REPO = "${REPO}";
  const URL_KEY = "aether_chronicle_loader_url";
  const CACHE_KEY = "aether_chronicle_loader_cache";
  const VER_KEY = "aether_chronicle_loader_ver";
  const CDNS = [
    ref => \`https://gcore.jsdelivr.net/gh/\${REPO}@\${ref}/dist/aether-chronicle.js\`,
    ref => \`https://cdn.jsdelivr.net/gh/\${REPO}@\${ref}/dist/aether-chronicle.js\`,
    ref => \`https://fastly.jsdelivr.net/gh/\${REPO}@\${ref}/dist/aether-chronicle.js\`,
    ref => \`https://raw.githubusercontent.com/\${REPO}/\${ref}/dist/aether-chronicle.js\`
  ];
  const getHeaders = () => {
    try { return hostWin.SillyTavern?.getContext?.()?.getRequestHeaders?.() || hostWin.getRequestHeaders?.() || {}; }
    catch (_) { return {}; }
  };
  const cmp = (a, b) => {
    const pa = String(a || "0").replace(/^v/i, "").split(".").map(n => parseInt(n, 10) || 0);
    const pb = String(b || "0").replace(/^v/i, "").split(".").map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  };
  // 关键修复：fetch 与 AbortController 必须严格同域，彻底杜绝跨 iframe 抛出 TypeError！
  async function fetchText(url, ms = 6000) {
    const bust = url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
    const fetchWin = typeof hostWin.fetch === "function" ? hostWin : window;
    const AC = fetchWin.AbortController || AbortController;
    const tryOne = async (u, init) => {
      const ctrl = new AC();
      const t = setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, ms);
      try {
        const r = await fetchWin.fetch(u, { ...init, signal: ctrl.signal });
        if (!r.ok) throw new Error("HTTP " + r.status);
        return await r.text();
      } finally { clearTimeout(t); }
    };
    try { return await tryOne(bust, { cache: "no-store" }); } catch (_) {}
    return await tryOne("/proxy/" + encodeURIComponent(bust), { headers: getHeaders() });
  }
  function runCode(code) {
    if (!code || !code.includes("AETHER_UI_MODULE")) return false;
    (new Function(code))();
    return true;
  }
  async function loadViaScriptTag(url, ms = 8500) {
    const bust = url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
    try {
      await Promise.race([
        import(bust),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))
      ]);
      return true;
    } catch (_) {}
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      let done = false;
      const fin = (ok) => { if (done) return; done = true; clearTimeout(t); ok ? resolve(true) : reject(new Error("script failed")); };
      const t = setTimeout(() => { s.remove(); fin(false); }, ms);
      s.async = true;
      s.src = bust;
      s.onload = () => fin(true);
      s.onerror = () => { s.remove(); fin(false); };
      (document.head || document.documentElement || document.body).appendChild(s);
    });
  }
  async function resolveLatestRef() {
    const probes = [
      async () => {
        const d = JSON.parse(await fetchText(\`https://data.jsdelivr.net/v1/packages/gh/\${REPO}\`, 3800));
        const vers = (d?.versions || []).map(v => String(v?.version || "").replace(/^v/i, "")).filter(Boolean).sort((a, b) => cmp(b, a));
        if (!vers.length) throw new Error("empty");
        return "v" + vers[0];
      },
      async () => {
        const d = JSON.parse(await fetchText(\`https://gcore.jsdelivr.net/gh/\${REPO}@main/version.json\`, 3800));
        if (!d?.tag && !d?.version) throw new Error("empty");
        return String(d.tag || ("v" + d.version)).trim();
      },
      async () => {
        const d = JSON.parse(await fetchText(\`https://cdn.jsdelivr.net/gh/\${REPO}@main/version.json\`, 3800));
        if (!d?.tag && !d?.version) throw new Error("empty");
        return String(d.tag || ("v" + d.version)).trim();
      },
      async () => {
        const d = JSON.parse(await fetchText(\`https://raw.githubusercontent.com/\${REPO}/main/version.json\`, 3800));
        if (!d?.tag && !d?.version) throw new Error("empty");
        return String(d.tag || ("v" + d.version)).trim();
      }
    ];
    try {
      // 最快节点返回即止，绝不傻等死节点超时拖慢启动！
      const fast = await Promise.any(probes.map(fn => fn()));
      return cmp(fast, "${TAG}") >= 0 ? fast : "${TAG}";
    } catch (_) {
      return "${TAG}";
    }
  }
  async function fetchCodeFast(ref) {
    try {
      const code = await Promise.any(CDNS.map(async mk => {
        const txt = await fetchText(mk(ref), 5500);
        if (!txt || !txt.includes("AETHER_UI_MODULE")) throw new Error("invalid");
        return txt;
      }));
      return code;
    } catch (_) {
      return "";
    }
  }
  (async () => {
    // 清理旧版可能残留的死锁版本链接，避免卡在旧版不升级
    const customUrl = (hostWin.localStorage.getItem(URL_KEY) || "").trim();
    if (customUrl && /oju706\\/aether-chronicle|jsdelivr\\.net|aether-chronicle-latest\\.js/i.test(customUrl)) {
      try { hostWin.localStorage.removeItem(URL_KEY); } catch (_) {}
    } else if (customUrl) {
      try {
        const code = await fetchText(customUrl, 6000);
        if (runCode(code)) {
          try { hostWin.localStorage.setItem(CACHE_KEY, code); } catch (_) {}
          console.info("[虚海纪年仪·热更新] 已加载自定义地址:", customUrl);
          return;
        }
      } catch (_) {}
    }
    // 1. 极速秒开（Stale-While-Revalidate）：有本地缓存 0ms 立即启动，再后台静默追更！
    const cached = hostWin.localStorage.getItem(CACHE_KEY);
    const cachedVer = hostWin.localStorage.getItem(VER_KEY) || "";
    const bootedFromCache = Boolean(cached && cmp(cachedVer, "${TAG}") >= 0 && runCode(cached));
    if (bootedFromCache) {
      console.info("[虚海纪年仪·热更新] 已 0ms 秒开本地缓存:", cachedVer);
      setTimeout(async () => {
        try {
          const ref = await resolveLatestRef();
          if (!ref || cmp(ref, cachedVer) <= 0) return;
          const code = await fetchCodeFast(ref);
          if (!code) return;
          try {
            hostWin.localStorage.setItem(CACHE_KEY, code);
            hostWin.localStorage.setItem(VER_KEY, ref);
          } catch (_) {}
          console.info("[虚海纪年仪·热更新] 后台已静默下载最新版:", ref, "（下次刷新自动生效）");
        } catch (_) {}
      }, 1500);
      return;
    }
    // 2. 首次安装或升级壳版本：并行竞速获取最新 Tag 与多节点并行直拉！
    const ref = await resolveLatestRef();
    const fastCode = await fetchCodeFast(ref);
    if (fastCode && runCode(fastCode)) {
      try {
        hostWin.localStorage.setItem(CACHE_KEY, fastCode);
        hostWin.localStorage.setItem(VER_KEY, ref);
      } catch (_) {}
      console.info("[虚海纪年仪·热更新] 已并行竞速加载:", ref);
      return;
    }
    // 3. 通道 B（终极抗 CORS / CSP 兜底）：原生 <script src> 标签直载
    for (const mk of CDNS.slice(0, 3)) {
      try {
        await loadViaScriptTag(mk(ref), 8500);
        try { hostWin.localStorage.setItem(VER_KEY, ref); } catch (_) {}
        console.info("[虚海纪年仪·热更新] 已通过原生脚本通道加载:", ref);
        return;
      } catch (_) {}
    }
    // 4. 离线/弱网兜底：运行旧缓存版本
    if (cached && runCode(cached)) {
      console.info("[虚海纪年仪·热更新] 离线兜底已启用本地缓存:", cachedVer || "cache");
      return;
    }
    console.warn("[虚海纪年仪·自动热更新] 所有云端节点暂不可达且暂无本地缓存，请检查网络或导入离线完整包。");
  })();
})();`;
new Function(loaderCode);
const loaderJson = {
  type: "script",
  enabled: true,
  name: `【命定之诗】虚海纪年仪 ${TAG} · 云端自动热更新外壳`,
  id: "f8c3a9d2-4e71-4b28-9c56-3a1e7d8b4341",
  content: loaderCode,
  info: `轻量云端热更新外壳（引导基线 ${TAG}，约 4KB）。只需导入一次并停用旧版脚本，每次启动自动通过 jsDelivr 实时标签 + 原生 import() 双引擎拉取 oju706/aether-chronicle 最新正式版，并自带离线缓存兜底！`,
  button: { enabled: true, buttons: [{ name: "虚海纪年仪", visible: true }] },
  data: {},
  export_with: { data: true, button: true }
};
fs.writeFileSync(path.join(dir, loaderFileName), JSON.stringify(loaderJson, null, 2), "utf8");

// 独立联动世界书（标准 SillyTavern World Info JSON）：导入后仅绑定给目标角色卡（附加世界书），原卡主世界书 0 修改、切其他卡绝不误启动！
const worldbookFileName = `世界书-虚海纪年仪-动态联动书-${TAG}.json`;
const makeStandaloneEntry = (uid, comment, kind, { order, position, depth, role = 0 }) => ({
  uid,
  key: [],
  keysecondary: [],
  comment,
  content: `<%- (() => { try { if (typeof window !== "undefined" && typeof window.__aetherChronicleArchive === "function") { const fromWin = window.__aetherChronicleArchive()?.prompt?.${kind}; return typeof fromWin === "string" ? fromWin : ""; } const fromVar = typeof getvar === "function" ? getvar("aether_chronicle.prompt.${kind}", { defaults: "" }) : ""; return typeof fromVar === "string" ? fromVar : ""; } catch { return ""; } })() %>`,
  constant: true,
  vectorized: false,
  selective: false,
  selectiveLogic: 0,
  addMemo: true,
  order,
  position,
  disable: false,
  ignoreBudget: true,
  excludeRecursion: true,
  preventRecursion: true,
  delayUntilRecursion: false,
  probability: 100,
  useProbability: true,
  depth,
  group: "",
  groupOverride: false,
  groupWeight: 100,
  scanDepth: null,
  caseSensitive: null,
  matchWholeWords: null,
  useGroupScoring: null,
  automationId: "",
  role,
  sticky: 0,
  cooldown: 0,
  delay: 0
});
const standaloneWorldbook = {
  name: "【虚海纪年仪】动态现世书",
  entries: {
    "0": makeStandaloneEntry(0, "[虚海纪年仪]现世概况与法则", "overview", { order: 99700, position: 1, depth: 4, role: 0 }),
    "1": makeStandaloneEntry(1, "[mvu_plot][虚海纪年仪]剧情与正文表现协议", "mvuPlot", { order: 1170, position: 4, depth: 1, role: 0 }),
    "2": makeStandaloneEntry(2, "[mvu_plot][虚海纪年仪]变量更新协议", "mvuUpdate", { order: 99997, position: 4, depth: 1, role: 0 })
  }
};
fs.writeFileSync(path.join(dir, worldbookFileName), JSON.stringify(standaloneWorldbook, null, 2), "utf8");

const previewHtml = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>虚海纪年仪 ${TAG} · 五区示范沙盒</title>
<style>
body { margin:0; min-height:100vh; min-height:100dvh; display:grid; place-content:center; gap:16px; text-align:center; color:#efe6d5; background:radial-gradient(ellipse at top,#162238,#070d19); font-family:"Songti SC",SimSun,serif }
small { font:12px monospace; color:#d6b77c; letter-spacing:.18em }
h1 { margin:0; letter-spacing:.14em }
button { color:#e4c995; font:16px serif; cursor:pointer; padding:14px 28px; border:1px solid #967748; background:transparent }
</style>
</head>
<body>
  <small>AETHER CHRONICLE // ${TAG}</small>
  <h1>虚海纪年仪</h1>
  <button type="button" id="open">展开纪年仪</button>
  <script>
    window.__aetherPreview = true;
    window.TavernHelper = { getChatId: () => "preview_local_v3", getVariables: () => ({}) };
  </script>
  <script src="./${versionedJsName}"></script>
  <script>
    document.getElementById("open").onclick = () => window.__aetherChronicleOpen();
    window.__aetherChronicleOpen();
  </script>
</body>
</html>`;

fs.writeFileSync(previewPath, previewHtml, "utf8");
console.log(`BUILD ${TAG} OK:`, {
  offlineFile: offlineFileName,
  loaderFile: loaderFileName,
  worldbookFile: worldbookFileName,
  jsonBytes: Buffer.byteLength(JSON.stringify(scriptJson, null, 2), "utf8"),
  jsChars: bundledJs.length
});
