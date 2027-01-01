// build.mjs
// 将 v3.0 源码打包成角色脚本、可读 JS 和独立离线预览。

import fs from "node:fs";
import path from "node:path";

const dir = import.meta.dirname;
const dataJs = fs.readFileSync(path.join(dir, "src/data_v434.js"), "utf8");
const engineJs = fs.readFileSync(path.join(dir, "src/engine.js"), "utf8");
const audioJs = fs.readFileSync(path.join(dir, "src/audio_fx.js"), "utf8");
const visualsJs = fs.readFileSync(path.join(dir, "src/visuals_light.js"), "utf8");
const uiJs = fs.readFileSync(path.join(dir, "src/ui.js"), "utf8");
const bootJs = fs.readFileSync(path.join(dir, "src/bootstrap.js"), "utf8");

const banner = [
  "// 【命定之诗】虚海纪年仪 · AETHER CHRONICLE v3.7",
  "// SillyTavern / TavernHelper · 《命定之诗与黄昏之歌》v4.3.4 · 角色视角关系簿 + 每国自动续写国史 + 开局前家史 + 极简直填API",
  "// 总览主线、诸国家国、人物暗流、平行IF分叉树、世界书×剧情全自动编年",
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

const scriptJson = {
  type: "script",
  enabled: true,
  name: "【命定之诗】虚海纪年仪 v3.7 · 角色视角关系簿与每国自动国史",
  id: "f8c3a9d2-4e71-4b28-9c56-3a1e7d8b4340",
  content: bundledJs,
  info: "适配《命定之诗与黄昏之歌》v4.3.4。全新五区解耦导航（总览/诸国/人物/平行IF/编年）；含鲜明诸国公开姿态与私下盘算、国家与个人故事集、NPC双向不对称立体关系与背着主角的幕后暗流、枝上生枝无限分叉树与完全不同异界AU、世界书×剧情全自动编年及 0–12000 Token 场景狙击手级动态路由。",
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

const jsonPath = path.join(dir, "酒馆助手脚本-虚海纪年仪-v3.7.json");
const jsPath = path.join(dir, "aether-chronicle-v3.7.js");
const previewPath = path.join(dir, "preview.html");

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(jsonPath, JSON.stringify(scriptJson, null, 2), "utf8");
fs.writeFileSync(jsPath, bundledJs, "utf8");
fs.writeFileSync(path.join(dir, "dist", "aether-chronicle.js"), bundledJs, "utf8");
fs.writeFileSync(path.join(dir, "aether-chronicle-latest.js"), bundledJs, "utf8");
const REPO = "oju706/aether-chronicle";
const TAG = "v3.8.2";
fs.writeFileSync(path.join(dir, "version.json"), JSON.stringify({
  version: "3.8.2",
  tag: TAG,
  releasedAt: new Date().toISOString().slice(0, 10),
  notes: "v3.8.2：升级「全量防漏 × 防爆 Token」世界书引擎（22,000 字默认 / 3 档可调，绝不炸 30-50 万）：10 国核心 100% 保底 + 全库 797 条按正文/人物/地点关键词精准狙击，剔除 78 万字纯代码与 ACU 噪音，全部 12 项 AI 推演无截断打通。",
  scriptUrl: `https://gcore.jsdelivr.net/gh/${REPO}@${TAG}/dist/aether-chronicle.js`,
  downloadUrl: `https://raw.githubusercontent.com/${REPO}/main/%E9%85%92%E9%A6%86%E5%8A%A9%E6%89%8B%E8%84%9A%E6%9C%AC-%E8%99%9A%E6%B5%B7%E7%BA%AA%E5%B9%B4%E4%BB%AA-v3.7.json`
}, null, 2), "utf8");

// 生成永久免重新下载的「云端多节点自动热更新外壳」（约 3KB，导入一次后自动从 GitHub/jsDelivr 拉取最新 Tag 代码，带本地离线缓存兜底！）
const loaderCode = `// 【命定之诗】虚海纪年仪 · 云端自动热更新外壳（oju706/aether-chronicle）
// 导入此脚本一次即可永久自动获取最新版，无需再反复下载导入 JSON！
(() => {
  "use strict";
  const hostWin = (() => { try { return window.parent && window.parent.document ? window.parent : window; } catch (_) { return window; } })();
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
  const MANIFESTS = [
    \`https://raw.githubusercontent.com/\${REPO}/main/version.json\`,
    \`https://gcore.jsdelivr.net/gh/\${REPO}@main/version.json\`,
    \`https://cdn.jsdelivr.net/gh/\${REPO}@main/version.json\`
  ];
  const getHeaders = () => {
    try { return hostWin.SillyTavern?.getContext?.()?.getRequestHeaders?.() || hostWin.getRequestHeaders?.() || {}; }
    catch (_) { return {}; }
  };
  async function fetchText(url, ms = 7000) {
    const bust = url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
    const fn = typeof hostWin.fetch === "function" ? hostWin.fetch.bind(hostWin) : fetch;
    const tryOne = async (u, init) => {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), ms);
      try {
        const r = await fn(u, { ...init, signal: ctrl.signal });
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
  (async () => {
    const customUrl = (hostWin.localStorage.getItem(URL_KEY) || "").trim();
    if (customUrl) {
      try {
        const code = await fetchText(customUrl, 6000);
        if (runCode(code)) {
          try { hostWin.localStorage.setItem(CACHE_KEY, code); } catch (_) {}
          return;
        }
      } catch (_) {}
    }
    // 1. 先检查 version.json 获取最新 Tag（绕过 @main CDN 缓存延迟，发版即秒更！）
    let ref = "main";
    for (const mUrl of MANIFESTS) {
      try {
        const info = JSON.parse(await fetchText(mUrl, 4500));
        if (info?.tag) { ref = String(info.tag).trim(); break; }
      } catch (_) {}
    }
    const cached = hostWin.localStorage.getItem(CACHE_KEY);
    const cachedVer = hostWin.localStorage.getItem(VER_KEY);
    if (cached && ref !== "main" && cachedVer === ref && runCode(cached)) return;
    // 2. 四节点自动容灾拉取最新版（gcore → cdn → fastly → raw，全支持酒馆 /proxy/ 抗跨域）
    for (const mk of CDNS) {
      try {
        const code = await fetchText(mk(ref), 7000);
        if (runCode(code)) {
          try {
            hostWin.localStorage.setItem(CACHE_KEY, code);
            hostWin.localStorage.setItem(VER_KEY, ref);
          } catch (_) {}
          return;
        }
      } catch (_) {}
    }
    // 3. 离线/弱网秒开兜底：自动执行本地缓存版本
    if (cached && runCode(cached)) return;
    console.warn("[虚海纪年仪·自动热更新] 所有节点暂不可达且暂无本地缓存，请检查网络或导入离线完整包。");
  })();
})();`;
new Function(loaderCode);
const loaderJson = {
  type: "script",
  enabled: true,
  name: "【命定之诗】虚海纪年仪 · 云端自动热更新版（一次导入永久免下）",
  id: "f8c3a9d2-4e71-4b28-9c56-3a1e7d8b4341",
  content: loaderCode,
  info: "轻量云端热更新外壳（约 3KB）。只需导入一次，每次启动自动通过 gcore/cdn/fastly jsDelivr 与 GitHub Raw 四节点容灾拉取 oju706/aether-chronicle 最新正式版，并自带本地离线缓存，断网也可秒开！",
  button: { enabled: true, buttons: [{ name: "虚海纪年仪", visible: true }] },
  data: {},
  export_with: { data: true, button: true }
};
fs.writeFileSync(path.join(dir, "酒馆助手脚本-虚海纪年仪-自动热更新外壳.json"), JSON.stringify(loaderJson, null, 2), "utf8");

const previewHtml = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>虚海纪年仪 v3.7 · 五区示范沙盒</title>
<style>
body { margin:0; min-height:100vh; min-height:100dvh; display:grid; place-content:center; gap:16px; text-align:center; color:#efe6d5; background:radial-gradient(ellipse at top,#162238,#070d19); font-family:"Songti SC",SimSun,serif }
small { font:12px monospace; color:#d6b77c; letter-spacing:.18em }
h1 { margin:0; letter-spacing:.14em }
button { color:#e4c995; font:16px serif; cursor:pointer; padding:14px 28px; border:1px solid #967748; background:transparent }
</style>
</head>
<body>
  <small>AETHER CHRONICLE // 3.7</small>
  <h1>虚海纪年仪</h1>
  <button type="button" id="open">展开纪年仪</button>
  <script>
    window.__aetherPreview = true;
    window.TavernHelper = { getChatId: () => "preview_local_v3", getVariables: () => ({}) };
  </script>
  <script src="./aether-chronicle-v3.7.js"></script>
  <script>
    document.getElementById("open").onclick = () => window.__aetherChronicleOpen();
    window.__aetherChronicleOpen();
  </script>
</body>
</html>`;

fs.writeFileSync(previewPath, previewHtml, "utf8");
console.log("BUILD v3.7 OK:", {
  jsonBytes: Buffer.byteLength(JSON.stringify(scriptJson, null, 2), "utf8"),
  jsChars: bundledJs.length
});
