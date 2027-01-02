// build.mjs
// 将 v7.0 源码打包成角色脚本、可读 JS、9 条目独立联动世界书与独立离线预览。

import fs from "node:fs";
import path from "node:path";

const dir = import.meta.dirname;
const VERSION = "7.0.1";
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
  notes: `${TAG} · 基于真机试玩与全链路引擎模拟的 4 项精细打磨：1) 非降临态 <ac_echo> 严格使用地方风声与异象（防提前泄露战斗态细节），且 <ac_ripple> 2/3 段去重分化；2) 彻底清理隐蔽微古风词（全量西幻词净化）；3) 390×844 窄屏移动端优化（折叠条单列换行、血谱底部单栏堆叠、触发先祖危机自动平滑回顶）；4) 收紧单聊 localStorage 副本上限至 ≤150KB，其余全走 IndexedDB。`,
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
  // 关键瘦身：1MB+ 热更新脚本缓存强制存入 IndexedDB（独立大配额），0 占用 TT 的 10MB localStorage！
  const IDB_NAME = "aether_chronicle_idb_v1";
  const IDB_STORE = "kv";
  const openIdb = () => new Promise((resolve) => {
    try {
      const idb = hostWin.indexedDB || window.indexedDB;
      if (!idb) return resolve(null);
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => { try { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); } catch (_) {} };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
  });
  const idbGet = async (k) => {
    const db = await openIdb();
    if (!db) return "";
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const r = tx.objectStore(IDB_STORE).get(k);
        r.onsuccess = () => resolve(typeof r.result === "string" ? r.result : "");
        r.onerror = () => resolve("");
      } catch (_) { resolve(""); }
    });
  };
  const idbSet = async (k, v) => {
    const db = await openIdb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(v, k);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) { resolve(false); }
    });
  };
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
    // 0. 启动即迁移并释放旧版压在 localStorage 里的 2.2MB 热更新代码缓存（立省 TT 10MB 配额！）
    let legacyLsCode = "";
    try {
      legacyLsCode = hostWin.localStorage.getItem(CACHE_KEY) || "";
      if (legacyLsCode) {
        await idbSet(CACHE_KEY, legacyLsCode);
        hostWin.localStorage.removeItem(CACHE_KEY);
        console.info("[虚海纪年仪·热更新] 已将旧版 localStorage 代码缓存迁入 IndexedDB，释放约 2.2MB 空间");
      }
    } catch (_) {}
    // 清理旧版可能残留的死锁版本链接，避免卡在旧版不升级
    const customUrl = (hostWin.localStorage.getItem(URL_KEY) || "").trim();
    if (customUrl && /oju706\\/aether-chronicle|jsdelivr\\.net|aether-chronicle-latest\\.js/i.test(customUrl)) {
      try { hostWin.localStorage.removeItem(URL_KEY); } catch (_) {}
    } else if (customUrl) {
      try {
        const code = await fetchText(customUrl, 6000);
        if (runCode(code)) {
          await idbSet(CACHE_KEY, code);
          console.info("[虚海纪年仪·热更新] 已加载自定义地址:", customUrl);
          return;
        }
      } catch (_) {}
    }
    // 1. 极速秒开（Stale-While-Revalidate）：从 IndexedDB 读取本地缓存秒开（0 占 localStorage），再后台静默追更！
    const cached = (await idbGet(CACHE_KEY)) || legacyLsCode;
    const cachedVer = hostWin.localStorage.getItem(VER_KEY) || "";
    const bootedFromCache = Boolean(cached && cmp(cachedVer, "${TAG}") >= 0 && runCode(cached));
    if (bootedFromCache) {
      console.info("[虚海纪年仪·热更新] 已秒开 IndexedDB 缓存:", cachedVer);
      setTimeout(async () => {
        try {
          const ref = await resolveLatestRef();
          if (!ref || cmp(ref, cachedVer) <= 0) return;
          const code = await fetchCodeFast(ref);
          if (!code) return;
          await idbSet(CACHE_KEY, code);
          try { hostWin.localStorage.setItem(VER_KEY, ref); } catch (_) {}
          console.info("[虚海纪年仪·热更新] 后台已静默下载最新版至 IndexedDB:", ref, "（下次刷新自动生效）");
        } catch (_) {}
      }, 1500);
      return;
    }
    // 2. 首次安装或升级壳版本：并行竞速获取最新 Tag 与多节点并行直拉！
    const ref = await resolveLatestRef();
    const fastCode = await fetchCodeFast(ref);
    if (fastCode && runCode(fastCode)) {
      await idbSet(CACHE_KEY, fastCode);
      try { hostWin.localStorage.setItem(VER_KEY, ref); } catch (_) {}
      console.info("[虚海纪年仪·热更新] 已并行竞速加载并缓存至 IndexedDB:", ref);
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

// 独立联动世界书（标准 SillyTavern World Info JSON）：
// 6 卷核心级硬严谨中文明文规则典籍（脚本永不覆盖）+ 3 条带中文说明注释的双源自动取数数据槽（无活跃态 0 Token）！
const worldbookFileName = `世界书-虚海纪年仪-动态联动书-${TAG}.json`;
const makeWorldbookEntry = (uid, comment, content, { constant = true, keys = [], order, position, depth = 4, role = 0, ignoreBudget = true }) => ({
  uid,
  displayIndex: uid,
  key: keys,
  keysecondary: [],
  comment,
  content,
  constant,
  vectorized: false,
  selective: !constant,
  selectiveLogic: 0,
  addMemo: true,
  order,
  position,
  disable: false,
  ignoreBudget,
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
const makeStandaloneEntry = (uid, comment, kind, noteDesc, posOpts) => makeWorldbookEntry(
  uid,
  comment,
  `<%- (() => { /* 【自动数据槽·无需修改】${noteDesc}（双源优先读 window 实时态，首帧安全回退楼层 getvar；可在插件顶栏点「规则」展开查看本轮实际发给 AI 的纯中文原文） */ try { if (typeof window !== "undefined" && typeof window.__aetherChronicleArchive === "function") { const fromWin = window.__aetherChronicleArchive()?.prompt?.${kind}; return typeof fromWin === "string" ? fromWin : ""; } const fromVar = typeof getvar === "function" ? getvar("aether_chronicle.prompt.${kind}", { defaults: "" }) : ""; return typeof fromVar === "string" ? fromVar : ""; } catch { return ""; } })() %>`,
  { constant: true, keys: [], ignoreBudget: true, ...posOpts }
);

const RULE_VOL1_GENERAL = `【虚海纪年仪 · 卷一·总则：优先级、生态礼让与四条绝对红线（明文可审 · 强制执行）】
一、三级优先级仲裁法则（任何规则冲突时，高优先级绝对覆盖低优先级）：
- P0【原卡法则与正文事实最高优先】：原卡《命定之诗》核心世界观、生命层级战力边界、\`<品质效果限定规则>\`、以及玩家在正文中已亲历并落定的既定事实。
- P1【生态礼让与防全知护栏】：
  1. 当正文处于战斗结算期、原卡主线高潮或同伴个人终章时，本扩展一切非紧急远方公报、跨国风声与自发演化强制退居静默背景，绝不抢戏。
  2. 当《群像助手》并存时，微观角色日常交由群像负责，本扩展专注宏观诸国局势、六大国态环境传导、世家血脉与跨时代格局。
  3. 当《任务助手》并存时，常规个人悬赏互不越界，本扩展仅主责宏观政局、先祖因果、位面裂隙与跨时代主线。
- P2【宏观传导与玩法结算】：六大国态正文强制传导、声望六阶机械特权、跨国暗战三阶段四路线、先祖因果博弈、时空来客四态、位面裂隙与六大专属羊皮纸标签。

二、四条绝对禁止红线（触犯即判定违规，必须立即拦截）：
1. 【严禁全知剧透与凭空读心】：现世一切角色（含主角与同行伙伴）仅能获知正文亲眼目睹、亲耳听闻或实地查证的线索；严禁提前点破未曝光的暗战黑手、外交 \`secretAgenda\`、时空来客的真实时代来源与后台弱点，严禁跳过言行细节直接读心。
2. 【严禁空口发奖与越阶超模】：未在正文付出对应行动、完成前置查证或正面应对环境阻力前，严禁凭空赠送遗物、声望、金币或素材；严禁发放超出主角当前生命层级品质上限的装备、卷轴或特权。
3. 【严禁越界污染原卡变量】：主 MVU 写入仅授权操作隔离路径 \`/事件/虚海纪年\`（及兼容路径 \`/事件/虚海纪年任务\`），严禁擅自改写原卡 \`世界\`、\`主角\`、\`关系列表\`、\`任务情报板\` 或 \`群像助手\` 等非授权节点。
4. 【严禁违和文风与串味词汇】：全篇严格保持纯正西幻奥术大陆语境（帝国皇室、自由联邦议院、奥术法环、政厅执政官、政厅军需库、城防卫队、冒险者公会、跨国商会、世家氏族、纹章谱系、酒馆旅社、编年史官），严禁现代网络梗、系统弹窗黑话或中式古风词汇。`;

const RULE_VOL2_ENVIRONMENT = `【虚海纪年仪 · 卷二·环境：六大国态对当前正文的强制传导硬规（明文可审 · 强制落地）】
一、总传导铁律：
- 当主角所在政权处于非和平态时，凡涉及入城、行街、酒馆旅社留宿、商会采购、搭乘魔导传送阵或承接冒险者公会委托的正文段落，**必须**自然落地至少 **2 项** 对应国态的具象环境细节，严禁将战乱、禁运或戒严之城写成岁月静好。
- 若本楼仅处于密室私谈或高强度战斗回合，可将街景传导顺延至下一幕公共空间自然呈现。

二、六大国态强制传导硬表：
| 国态 | 物价浮动 | 城防盘查与魔导传送阵 | 公会悬赏池变化 | 强制落地人群与街头生态 |
|---|---|---|---|---|
| 和平稳态 | 基准 100%（±5%） | 常规例检、无宵禁；传送阵全线常规开放。 | 常规讨伐、护商、遗迹勘探与寻物委托为主。 | 行商车队、吟游诗人、普通旅人往来如常，酒馆旅社谈资以商路行情与节庆为主。 |
| 改制新生 | +10% ~ +15%（新旧税契过渡波动） | 城防卫队佩戴新旧混编徽章核验旧通行令；跨国传送文书须加盖新政厅印鉴。 | 过渡治理类委托激增：护送新政厅执政官巡查、清查旧纪元残余武装、核验城邦账册。 | 街头必现旧纪元流亡者、失势议院贵族或新政宣讲员；城门旗帜、告示与石碑可见纹章更替痕迹。 |
| 贸易禁运 | +20% ~ +30%（晶石/炼金药剂/稀缺金属紧俏或断货） | 港口与关卡严查货单与跨国商会封印；货运传送阵限流验产地，个人通行照常。 | 替代航线护航、缉查灰市走私与搜寻本土替代炼金素材的委托翻倍。 | 码头滞留大批商船，焦躁货主与灰市掮客频繁出没，酒馆旅社热议关税壁垒与黑市溢价。 |
| 边境摩擦 | +15% ~ +20%（战备铁料、疗伤药剂与干粮率先涨价） | 城门盘问外籍旅人来历与行囊，边境入夜加派巡逻卫队；争议区传送支线须实名登记。 | 边境哨所补给、侦察渗透暗线与护送外交使节类悬赏优先置顶。 | 城中可见神色匆匆的外邦外交使节、调防巡逻卫队以及携家带口南迁的小股边境难民。 |
| 全面交战 | +30% ~ +45%（军需、疗伤魔药与口粮紧缺，政厅军需库优先征购） | 战时严检身份铭牌、夜间限行、严禁私售军械；民用跨国传送暂停或须凭政厅特许令且费用翻倍。 | 全面转向战时后勤押运、前线伤员撤离、破袭补给线与清剿趁乱魔兽。 | 城门外与神殿救济所聚集大批战争难民与休整伤兵；军需车队络绎不绝，神殿与法环征召施法者与医护。 |
| 战区戒严 | +40% ~ +60%（常规商铺大半歇业，仅军需配给点与高危灰市流通） | 最高等级军管宵禁，无城防卫队通行令或战时徽记严禁出入核心防区；民用传送彻底封锁，仅留军用与封印中枢阵列。 | 公会悬赏全员转入战时防务令：城防协守、裂隙侦察、抢修魔导炮台与战地救护。 | 街巷肃杀空旷，随处可见负伤守军、法环结界师、避难平民与战地传令骑手，远空伴随结界微光或异象。 |`;

const RULE_VOL3_POLITICS = `【虚海纪年仪 · 卷三·权谋：声望六阶特权、暗战三阶段四路线与层级奖励硬表（明文可审）】
一、声望单楼变动硬上限（总区间 -100 至 +100，严禁单楼跨超过 1 档）：
- 常规涉外协助、议事建言、商贸履约：单楼上限 \`+3 ~ +8\`（违约失信 \`-5 ~ -10\`）。
- 重大功绩、实证揭破跨国暗战、护城平乱：单楼上限 \`+15 ~ +25\`（公然背叛或助敌 \`-20 ~ -30\`）。
- 仅在正文确有实绩发生时结算；日常闲逛、普通寒暄严格 \`0\` 变动。

二、声望六阶机械特权与冷却硬表（到达对应阈值即严格兑现，严禁遗忘或超发）：
| 声望区间 | 阶位称号 | 确切机械特权与冷却硬约束 |
|---|---|---|
| -100 ~ -60 | 通缉敌视 | 城防卫队盘查悬赏追捕；政厅与官方机构服务全面关闭；灰市采购溢价 \`+30%\`。 |
| -59 ~ -20 | 警戒盘查 | 入城核验严格；当地跨国商会溢价 \`+15%\`；暂停政厅高酬委托与特许通行。 |
| -19 ~ +19 | 中立旅人 | 常规通行、平价交易与普通冒险者公会悬赏。 |
| +20 ~ +49 | 荣誉贵宾 | 入城免盘查；当地商会常规物资 **9 折**；每座城邦每幕限免费打听 **1 条** 边境或政局实情。 |
| +50 ~ +79 | 特许盟友 | 城际魔导传送 **半价**；危急时每 **7 游戏日** 可凭信物调动当地城防卫队或商会护卫协防 **1 次**；晋阶时可在政厅军需库限领 **1 件** 匹配当前生命层级的优良/稀有军需或秘术卷轴。 |
| +80 ~ +100 | 执政顾问 | 获准列席议院或执政厅建言，每 **14 游戏日** 可实质游说推动 **1 项** 双边法案、关税解禁或停战斡旋；晋阶获授 **1 件** 贴合当前生命层级上限的唯一「国器级特许信物」。 |

三、诸国演进节奏、暗战三阶段边界与玩家四路线硬表：
- 历法节奏（直读 MVU 历法）：和平期每 **1 游戏日** 推演外交、法案与暗战；全面交战或战区戒严期自动提速为每 **0.5 游戏日** 推演行军、补给与防线；跨时代跳时超过 30 日自动重锚，严禁误刷战争。
- 暗战三阶段严格禁止跳阶与剧透：
  1. \`第 1 阶段 · 潜伏\`：允许出现模糊酒馆风声、异常货单与失踪线索；**严禁**点破幕后发起国、黑手真名或全盘计划。
  2. \`第 2 阶段 · 发酵\`：允许公开波及物价、港口查验、公会悬赏与使节对峙，玩家可查获物证；**仍禁**在缺乏实证时凭空指认幕后黑手。
  3. \`第 3 阶段 · 引爆\`：实证公之于众或冲突全面爆发，按玩家实际选择落地结案。
- 玩家四路线确切后果硬表：
  1. **实证揭发（呈交受害国政厅/议院）**：受害国声望 \`+15 ~ +20\` + 同层级反间赏金 + 情报优待；若身份曝光则发起国声望 \`-10 ~ -15\`。
  2. **暗中协助（助发起方遮掩或递送关键筹码）**：发起国声望 \`+15 ~ +20\` + 1 份同层级密藏素材或暗线人情；一旦败露受害国声望 \`-20 ~ -30\`。
  3. **灰市牟利（倒卖紧俏物资或情报双向套利）**：获丰厚金币 + 1 份同层级稀缺素材；若遗留把柄则涉事国声望 \`-10 ~ -15\`。
  4. **袖手旁观（不介入任其引爆）**：0 额外奖励，暗战引爆后将真实恶化双边外交（可升级为贸易禁运、边境摩擦乃至全面交战），按卷二传导至物价与街景。

四、《命定之诗》生命层级 1~7 × 奖励品质硬映射表（绝对服从 \`<品质效果限定规则>\`）：
| 主角生命层级 | 奖励品质硬上限 | 允许授勋与奖赏口径（每阶晋升/结案限 1 次，严禁连发） |
|---|---|---|
| 第一层级 | 普通 | 铜币/少量银币、基础通行文书、普通补给与入门素材。 |
| 第二层级 | 普通 / 优良 | 常规银币/少量金币、优良制式军需、基础炼金药剂。 |
| 第三层级 | 优良 / 稀有 | 区域通行凭证、稀有炼金/魔导素材、常规秘术卷轴。 |
| 第四层级 | 稀有 | 高阶区域特许令、稀有制式装备、珍稀魔导晶核与反间高酬。 |
| 第五层级 | 稀有 / 史诗 | 重大结案或晋阶方可限授 1 件史诗级国器信物或高阶奥术核心。 |
| 第六层级 | 史诗 / 传说（唯一性约束） | 战略级外交特许、唯一性古代遗产或高阶秘术真本（每大章至多 1 件）。 |
| 第七层级 | 史诗 / 传说 / 神话萌芽 | 仅限改变大陆纪元格局的终局史诗伟业触发，日常绝不溢出发放。 |`;

const RULE_VOL4_BLOODLINE = `【虚海纪年仪 · 卷四·血脉：先祖因果博弈、友情护守与双向不对等态度硬规（明文可审）】
一、先祖因果篡改危机三阶段硬规（全大陆并发上限 1 起，冷却 14 游戏日）：
1. \`阶段 1 · 细微失真（侵蚀度 1% ~ 33%）\`：
   - 允许演出：传世信物纹章刻痕微移、家族石碑或旧档年份错位、旁系成员或世家管家口风出现难以解释的细微偏差。
   - **绝对禁令**：**严禁让受牵连伙伴失忆、严禁抹杀双方现世共同经历与真挚羁绊、严禁凭空剧透幕后时空干涉者！**
2. \`阶段 2 · 立场撕扯（侵蚀度 34% ~ 99%）\`：
   - **双轨拆解铁律**：必须严格区分 **「现世本心」** 与 **「世家压力」**——受牵连伙伴表面受限于家族宿怨、长老施压或旧约断裂而趋于克制、疏离甚至立场对立（台面转冷、关系张力上浮），但在独处停顿、本能回护或细微措辞中，**必须明确保留对主角的现世情谊与内心拉扯**，严禁一键黑化翻脸。
3. \`阶段 3 · 三种硬结局结算\`：
   - **护守反噬（护守纹章 / 现世护心）**：主角凭借现世真挚信任或确凿旧证稳住伙伴本心、击碎伪史侵蚀 → 恢复先祖旧史，双方双向关系信任 \`+15\`、张力 \`-20\`；若关联敌对时空强敌，则直接反向削减其现世根基（\`enemyBase -35\`，归零即触发隔空瓦解结案），铭刻编年正史。
   - **逆改新史（追溯先祖 / 主动重塑旧约）**：顺势介入或主动改写该代先祖抉择，按下方「四重因果连锁」结算。
   - **侵蚀定格（侵蚀度满 100% 未挽回）**：篡改后的新史正式固化入编年史，相关国家声望下滑 1 阶，双方世家正式结怨或断约，但伙伴仍保留夹在家族宿怨与现世私交之间的真实余温。

二、主角主动改写某代先祖的「四重因果连锁」硬规：
1. **血谱重绘**：对应世家百年纹章谱系中该代先祖事迹、联姻/效忠对象与传世信物铭文立即更新。
2. **编年与偏离度联动**：向大陆编年史插入 \`ancestor_shift\` 因果节点，历史偏离度上升 \`+8% ~ +15%\`，并在下幕正文通过 \`<ac_ripple>\` 落地可见的碑文、称谓或旧物细节出入。
3. **跨族联结与双向态度翻转**：自动重算涉事世家的跨族血脉/盟约联结，并同步翻转双方人物的双向不对等态度（\`aToB\` / \`bToA\` / 信任度 / 张力值）。
4. **政局声望涟漪**：牵动关联国家声望波动（\`±10 ~ ±20\`），若改写涉及重大建国或改制先祖，对应政权立场随之产生余波。

三、同场人物与国家双向不对等态度演出硬规（严禁读心！）：
- **台面与潜台词严格分层**：人物的外在言辞与礼节服从台面态度（\`publicFace\`），两国公开照会服从公开立场（\`publicStance\`）；其真实主观视角（\`aToB\` / \`bToA\` / \`fromView\` / \`toView\`）只允许通过**眼神停顿、称呼微变、条件苛刻的条款、刻意回避旧事或下意识护持动作**等外部可观测细节流露。
- **绝对禁令**：严禁借主角视角直接读出对方未说出口的内心独白，严禁在缺乏实证时直接泄露两国未公开的 \`secretAgenda\`。`;

const RULE_VOL5_TEMPORAL = `【虚海纪年仪 · 卷五·时空：时空来客四态、历史偏离度四档与裂隙硬规（明文可审）】
一、跨时代来客（敌对 / 友军 / 中立）并发上限与四态硬规：
- **2 席并发上限**：同一时刻全大陆最多存在 **2 席** 活跃时空来客任务（同步至 \`/事件/虚海纪年\` 与兼容节点 \`/事件/虚海纪年任务\`），严禁无限刷出穿越者。
- **四态递进律（无正文实证严禁跳过前序肉身刷脸）**：
  1. \`本时代观测\`：0 干扰现世正文。
  2. \`隔空回响\`：仅以残图、异变信物、星砂微光、梦境或风声形式投射线索。
  3. \`隔空代理\`：借现世外围暗线、商会或代理人行事，本体仍隐于幕后。
  4. \`实体降临\`：线索推进至第 3 幕或正文已明确正面照面后，方可正面登场交锋或接洽。
- **四幕推进与隔空瓦解**：第 1 幕（异象初现）→ 第 2 幕（查证线索/削弱现世根基或接应友军）→ 第 3 幕（关键交锋或护持）→ 第 4 幕（终局结案）。敌对来客现世根基（\`enemyBase\`）降至 \`0\` 时，无需强行正面决战即可直接触发「隔空瓦解」结案；中立观察者协力值达 \`65%\` 以上可转化为跨时代友军。
- **结案回报硬口径**（受卷三生命层级品质上限约束，每席仅结案发奖 1 次）：
  * 击败或隔空瓦解敌对者：1 件同层级「时序遗物」+ 所在国声望 \`+15 ~ +25\` + 政厅平乱赏金。
  * 协助跨时代友军完成托付：1 份同层级「星轨秘术残页」或一次性跨世祝福（下次关键检定 \`+2\` 独立加值，持续 1 幕即消）+ 1 条高价值隐秘情报。
  * 转化中立观察者：建立长期情报暗线，或获 1 次危急跨界援手（用完即止）。

二、历史偏离度四档现世梯度差异硬表：
| 偏离度区间 | 档位名称 | 现世可见梯度表现 |
|---|---|---|
| 0% ~ 20% | 微澜静流 | 正史稳固，现世无明显时序异状，仅极少数古碑或星象仪偶尔出现细微误差。 |
| 21% ~ 50% | 因果涟漪 | 部分旧纪元地名、世家纹章或民俗传闻与原典出现可察觉出入；编年史官与星象师察觉星轨微偏，可零星触发 \`<ac_ripple>\` 与先祖因果波动。 |
| 51% ~ 80% | 时序分岔 | 历史改写实质波及政权法令、城邦领主谱系与跨族盟约；六阶以上强者与公理圣球观测者可隐约感知重影，敌对时空来客介入概率显著上升。 |
| 81% ~ 100% | 纪元重塑 | 大陆格局大幅偏离原典，时空潮汐剧烈翻涌，高阶裂隙与跨时代来客更易显现，须由主角在正文亲自稳固现世锚点或承接新纪元。 |

三、位面裂隙 1~4 阶魔导排异、3 日采集冷却与封印结算：
- 裂隙四阶排异：\`1 阶·微弱渗透\`（罗盘轻颤/局部温差）→ \`2 阶·遗物渗漏\`（空间折射/低阶法术偏航）→ \`3 阶·异界交汇\`（显著魔导紊乱/法则排异）→ \`4 阶·裂隙撕裂\`（高危异界潮汐，随时引爆战区戒严与次元战线）。
- **禁止白捡与 3 日冷却**：探查裂隙或采集素材前，必须在正文正面应对至少 **1 项** 魔导排异阻力；通过后方可采集 **1 份** 匹配当前生命层级的稀有炼金/魔导素材，且 **同一裂隙每 3 游戏日限产出 1 次**。
- **封印结界结算**：协助奥术法环或城防卫队构筑封印结界后，获法环/驻留国声望 \`+15\` + 同层级研究酬金 + 高阶观测区通行凭证。

四、次元战线三轨制硬规（城防 / 裂隙 / 和谈）：
- **单回合每轨变动硬上限 \`±20\`**，仅在正文确有对应战术行动落定时推进；达成「封隙凯旋」或「双界共存和约」后铭刻大陆编年节点，参战国声望提升 1 阶（最高至执政顾问），并限授 1 件同层级战功授勋遗物。`;

const RULE_VOL6_TAGS = `【虚海纪年仪 · 卷六·美化：六大专属标签硬触发矩阵（配合暖羊皮纸原生正则渲染）】
一、触发、禁出与排版硬规（必须严格执行）：
1. 【何时必出】：只要本楼正文真实演绎了下方 6 类核心时刻之一，**必须**在对应段落末尾单独另起一行输出 1 条对应专属标签。
2. 【何时禁出】：纯日常聊天、赶路、用餐、感情互动且未触发以下 6 类实质事件时，**严禁输出任何标签（0 标签）**。
3. 【数量与格式红线】：每楼严格 **≤ 2 条**；单行书写、以中文全角 \`｜\` 分隔字段；**严禁**放进 Markdown 代码块、引用块或 \`<details>\` 折叠块内（否则正则无法渲染为暖羊皮纸文书）；严禁夹带系统黑话、变量键名或未查证剧透。

二、六大暖羊皮纸专属标签精确格式与范例表：
1. \`<ac_echo>\`【时空回响 · 星砂残笺】— 必出条件：跨时代信物、残图或异象现世，或时空来客现身交锋：
   格式：\`<ac_echo>形态｜阵营｜名号｜地点｜现世可见异象（≤60字）｜可循方向</ac_echo>\`
   范例：\`<ac_echo>隔空回响｜友军｜星环密使｜白焰港｜潮汐钟声里银片浮现微光星砂纹路｜向老船长打听银片来历</ac_echo>\`
2. \`<ac_envoy>\`【大陆公报 · 火漆简报】— 必出条件：正文提及或听闻诸国外交、新法案、贸易禁运、边境军情或暗战公开风声：
   格式：\`<ac_envoy>势力名｜当前局势｜近期法案、军情或外部见闻（≤70字）｜可顺势介入的方向</ac_envoy>\`
   范例：\`<ac_envoy>阿斯塔利亚自由联邦｜议会新令｜白焰港宣布加派魔导巡舰护航东湾商道｜前往港务执政厅接洽护航委托</ac_envoy>\`
3. \`<ac_front>\`【前线军情 · 战地简报】— 必出条件：次元战线或全面交战前线发生实质攻防、补给或和谈推进：
   格式：\`<ac_front>战役名｜城防X · 裂隙Y · 和谈Z｜本轮战线战况简述（≤70字）｜阵前焦点</ac_front>\`
   范例：\`<ac_front>白焰港防线保卫战｜城防78 · 裂隙34 · 和谈20｜法环结界师稳住外港魔导灯塔，击退首批异界斥候｜加固灯塔结界或突袭裂隙锚点</ac_front>\`
4. \`<ac_rift>\`【裂隙观测 · 魔导手记】— 必出条件：发现或探查位面裂隙、遭遇空间或魔导法则排异：
   格式：\`<ac_rift>位面或裂隙名｜交汇等级｜周遭魔导与空间异象（≤60字）｜可尝试的探查或封堵手段</ac_rift>\`
   范例：\`<ac_rift>永冬冰隙｜二阶渗漏｜外港礁石凝结反常霜晶，魔导罗盘指针持续西偏｜校准法环探测仪或采集边缘霜晶</ac_rift>\`
5. \`<ac_ripple>\`【时序手记 · 因果涟漪】— 必出条件：历史改写或先祖因果变动在现世激起可察觉的碑文、纹章或旧闻出入：
   格式：\`<ac_ripple>历史节点｜现世新貌摘要（≤50字）｜周遭人事或细节中的细微出入</ac_ripple>\`
   范例：\`<ac_ripple>先祖旧约重塑｜月枝与星陨氏族于百年前缔结商道互助誓约｜家族银戒内圈浮现原本不存在的双叶刻痕</ac_ripple>\`
6. \`<ac_award>\`【纪年封缄 · 授勋结算】— 必出条件：主角正式达成声望晋阶、实证揭破暗战、护守纹章反击成功、任务结案或封堵裂隙领取官方特权与赏赐：
   格式：\`<ac_award>来源类型｜成就或声望阶位名｜具体获得的特权、遗物、素材或赏金明细（≤80字）</ac_award>\`
   范例：\`<ac_award>索伦蒂斯声望晋阶｜荣誉贵宾徽记｜入城免盘查，当地跨国商会常规物资享九折优待，每幕可免费打听一条政局实情</ac_award>\``;

const standaloneWorldbook = {
  name: "【虚海纪年仪】动态现世书",
  entries: {
    "0": makeWorldbookEntry(0, "[虚海纪年仪][卷一·总则]优先级、生态礼让与四条绝对红线", RULE_VOL1_GENERAL, { constant: true, order: 99995, position: 1, depth: 4, role: 0, ignoreBudget: true }),
    "1": makeWorldbookEntry(1, "[虚海纪年仪][卷二·环境]六大国态对当前正文的强制传导硬规", RULE_VOL2_ENVIRONMENT, { constant: false, keys: ["城门","集市","酒馆","旅社","商会","公会","传送阵","码头","港口","边境","城防","卫队","物价","税官","难民","流亡","使节","伤兵","戒严","禁运","改制","悬赏","补给","行军"], order: 99990, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "2": makeWorldbookEntry(2, "[虚海纪年仪][卷三·权谋]声望六阶特权、暗战三阶段四路线与层级奖励硬表", RULE_VOL3_POLITICS, { constant: false, keys: ["声望","特权","公会","议院","执政厅","政厅","商会","法案","悬赏","外交","禁运","暗战","阴谋","暗桩","城防","领主","政权","公报","贵族","特使","军需库","游说","协防","授勋"], order: 99985, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "3": makeWorldbookEntry(3, "[虚海纪年仪][卷四·血脉]先祖因果博弈、友情护守与双向不对等态度硬规", RULE_VOL4_BLOODLINE, { constant: false, keys: ["先祖","血脉","血谱","纹章","氏族","世家","家族","继承","信物","石碑","碑文","旧约","宿怨","联姻","护守","追溯","侵蚀","本心","立场","隔阂","态度","潜台词","台面","同伴","伙伴"], order: 99980, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "4": makeWorldbookEntry(4, "[虚海纪年仪][卷五·时空]时空来客四态、历史偏离度四档与裂隙硬规", RULE_VOL5_TEMPORAL, { constant: false, keys: ["异象","裂隙","回响","时空","信物","残图","星轨","封印","位面","异界","战线","锚点","防线","偏离度","历史","遗物","法环","排异","来客","时间线","旧史"], order: 99975, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "5": makeWorldbookEntry(5, "[虚海纪年仪][卷六·美化]六大专属标签硬触发矩阵", RULE_VOL6_TAGS, { constant: true, order: 1165, position: 4, depth: 1, role: 0, ignoreBudget: true }),
    "6": makeStandaloneEntry(6, "[虚海纪年仪]现世概况与法则", "overview", "自动读取当前聊天的现世日期、十国实况、血脉谱系与近期亲历编年", { order: 99700, position: 1, depth: 4, role: 0 }),
    "7": makeStandaloneEntry(7, "[mvu_plot][虚海纪年仪]剧情与正文表现协议", "mvuPlot", "仅在存在活跃六大国态传导、先祖因果危机、时空任务、战线、裂隙或未播报公报时自动注入本幕强传导单；空世界平时 0 Token", { order: 1170, position: 4, depth: 1, role: 0 }),
    "8": makeStandaloneEntry(8, "[mvu_plot][虚海纪年仪]变量更新协议", "mvuUpdate", "仅在存在活跃主 MVU 账本（事件.虚海纪年）或时空变量任务时自动注入 MVU 增量更新规则；平时 0 Token", { order: 99997, position: 4, depth: 1, role: 0 })
  }
};
fs.writeFileSync(path.join(dir, worldbookFileName), JSON.stringify(standaloneWorldbook, null, 2), "utf8");

// 生成 6 套标准 SillyTavern 正文美化正则（对齐《命定之诗》暖米白羊皮纸美学，0 外挂按钮、0 改原文、仅展示层 markdownOnly:true）
const regexDir = path.join(dir, "dist", "regex");
fs.mkdirSync(regexDir, { recursive: true });
const makeRegexCard = ({ id, file, scriptName, findRegex, replaceString }) => {
  const obj = {
    id,
    scriptName,
    findRegex,
    replaceString,
    trimStrings: [],
    placement: [2],
    disabled: false,
    markdownOnly: true,
    promptOnly: false,
    runOnEdit: true,
    substituteRegex: 0,
    minDepth: null,
    maxDepth: null
  };
  fs.writeFileSync(path.join(regexDir, file), JSON.stringify(obj, null, 2), "utf8");
  return obj;
};

const regexPack = [
  makeRegexCard({
    id: "ac-regex-echo-v610",
    file: "正则1-时空回响-ac_echo.json",
    scriptName: "[虚海纪年仪] 时空回响 · 星砂残笺美化",
    findRegex: "/<(?:ac|aether)_echo>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^｜|<]+?))?(?:\\s*[｜|]\\s*([^｜|<]+?))?(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_echo>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_echo" style="margin:14px 0;padding:13px 16px;border-radius:8px;border:1px solid #cfe0db;border-left:3px solid #4b8f82;background:linear-gradient(180deg,#f5faf8,#edf5f2);color:#2d3c38;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 10px rgba(45,75,68,.08)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(75,143,130,.22)"><span style="font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#347569">◇ 星砂残笺 · $1 · $2</span><span style="font-size:11.5px;color:#5e7a74">$4</span></div><div style="font-size:15.5px;font-weight:600;color:#1e2f2b;margin-bottom:4px">$3</div><div style="color:#374b46;font-style:italic">$5</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(75,143,130,.25);font-size:12px;color:#4f6e67">$6</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-envoy-v610",
    file: "正则2-大陆公报-ac_envoy.json",
    scriptName: "[虚海纪年仪] 大陆公报 · 火漆简报美化",
    findRegex: "/<(?:ac|aether)_envoy>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^｜|<]+?))?(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_envoy>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_envoy" style="margin:14px 0;padding:13px 16px;border-radius:8px;border:1px solid #e0d3bc;border-left:3px solid #a87d3f;background:linear-gradient(180deg,#faf6ed,#f4ecdc);color:#3e3124;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 10px rgba(84,62,36,.08)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(168,125,63,.22)"><span style="font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#8f6934">◈ 大陆见闻简报</span><span style="font-size:11.5px;color:#7c674f">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#2c2117;margin-bottom:4px">$1</div><div style="color:#4a3a2a">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(168,125,63,.25);font-size:12px;color:#776045">$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-front-v610",
    file: "正则3-战线简报-ac_front.json",
    scriptName: "[虚海纪年仪] 次元战线 · 战地军情美化",
    findRegex: "/<(?:ac|aether)_front>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^｜|<]+?))?(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_front>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_front" style="margin:14px 0;padding:13px 16px;border-radius:8px;border:1px solid #e5ceca;border-left:3px solid #a84a42;background:linear-gradient(180deg,#fbf5f4,#f5eae8);color:#422826;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 10px rgba(105,45,40,.08)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(168,74,66,.22)"><span style="font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#963d36">◇ 前线军情简报</span><span style="font-size:11.5px;color:#825753">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#301a18;margin-bottom:4px">$1</div><div style="color:#4e322f">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(168,74,66,.25);font-size:12px;color:#7e4e49">$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-rift-v610",
    file: "正则4-裂隙观测-ac_rift.json",
    scriptName: "[虚海纪年仪] 位面裂隙 · 魔导观测美化",
    findRegex: "/<(?:ac|aether)_rift>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^｜|<]+?))?(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_rift>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_rift" style="margin:14px 0;padding:13px 16px;border-radius:8px;border:1px solid #dad1e8;border-left:3px solid #765b9e;background:linear-gradient(180deg,#f8f5fb,#f0ebf7);color:#352c45;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 10px rgba(72,54,102,.08)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(118,91,158,.22)"><span style="font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#644a8c">◇ 魔导裂隙观测录</span><span style="font-size:11.5px;color:#6e5e87">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#271e36;margin-bottom:4px">$1</div><div style="color:#443857;font-style:italic">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(118,91,158,.25);font-size:12px;color:#6a5885">$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-ripple-v610",
    file: "正则5-时间线涟漪-ac_ripple.json",
    scriptName: "[虚海纪年仪] 因果涟漪 · 时序手记美化",
    findRegex: "/<(?:ac|aether)_ripple>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_ripple>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_ripple" style="margin:14px 0;padding:13px 16px;border-radius:8px;border:1px solid #e1d3c2;border-left:3px solid #9a6d43;background:linear-gradient(180deg,#faf6f0,#f3eadf);color:#3f3124;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 10px rgba(84,60,36,.08)"><div style="margin-bottom:5px;padding-bottom:5px;border-bottom:1px solid rgba(154,109,67,.22);font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#855b33">◈ 时序手记 · $1</div><div style="color:#4b3a2b">$2</div><div style="margin-top:6px;padding-left:9px;border-left:2px solid rgba(154,109,67,.42);font-size:12.5px;color:#735d47;font-style:italic">$3</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-award-v610",
    file: "正则6-纪年授勋-ac_award.json",
    scriptName: "[虚海纪年仪] 纪年授勋 · 奖赏封缄美化",
    findRegex: "/<(?:ac|aether)_award>\\s*([^｜|<]+?)\\s*[｜|]\\s*([^｜|<]+?)(?:\\s*[｜|]\\s*([^<]+?))?\\s*<\\/(?:ac|aether)_award>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_award" style="margin:14px 0;padding:14px 16px;border-radius:8px;border:1px solid #e2cf9e;border-left:3px solid #b88628;background:linear-gradient(180deg,#fcf8eb,#f6edd4);color:#3d2f18;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 2px 12px rgba(128,92,26,.1)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(184,134,40,.25)"><span style="font-size:11.5px;font-weight:600;letter-spacing:.12em;color:#996c1a">◈ 纪年封缄 · $1</span><span style="font-size:11.5px;color:#8a6b30">既定回报</span></div><div style="font-size:16px;font-weight:600;color:#2b200e;margin-bottom:4px">$2</div><div style="color:#4a3a1e">$3</div></div>`
  })
];
fs.writeFileSync(path.join(regexDir, "regex-pack-index.json"), JSON.stringify(regexPack, null, 2), "utf8");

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
