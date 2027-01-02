// build.mjs
// 将 v6.0 源码打包成角色脚本、可读 JS 和独立离线预览。

import fs from "node:fs";
import path from "node:path";

const dir = import.meta.dirname;
const VERSION = "6.1.0";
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
  notes: `${TAG} · 规则全面明文化与原生正则美化重做：① 全部玩法设定指导、6阶声望特权、分层级奖励口径与专属标签协议直接写入独立世界书 4 条明文词条（可读、可改、可单独开关，脚本绝不覆盖）；② 配套推出 6 套零外挂感西幻书信/公报/观测录风格酒馆正文美化正则（专属标签 <ac_echo>/<ac_envoy>/<ac_front>/<ac_rift>/<ac_ripple>/<ac_award>）；③ 面板新增「规则与机制透视」实时仪表盘，彻底告别黑箱。`,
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

// 独立联动世界书（标准 SillyTavern World Info JSON）：
// 4 条明文可读可改规则条（脚本永不覆盖）+ 3 条动态状态槽（仅填活数据，无事件 0 Token）！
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
const makeStandaloneEntry = (uid, comment, kind, posOpts) => makeWorldbookEntry(
  uid,
  comment,
  `<%- (() => { try { if (typeof window !== "undefined" && typeof window.__aetherChronicleArchive === "function") { const fromWin = window.__aetherChronicleArchive()?.prompt?.${kind}; return typeof fromWin === "string" ? fromWin : ""; } const fromVar = typeof getvar === "function" ? getvar("aether_chronicle.prompt.${kind}", { defaults: "" }) : ""; return typeof fromVar === "string" ? fromVar : ""; } catch { return ""; } })() %>`,
  { constant: true, keys: [], ignoreBudget: true, ...posOpts }
);

const RULE_OVERVIEW = `【虚海纪年仪 · 玩法总则与防全知铁律（明文可改）】
1. 世界观定位：本扩展围绕阿斯塔利亚大陆十国演进、跨国情报暗战、跨时代时空回响、异界位面裂隙与次元战线展开，所有演出须贴合《命定之诗》西幻奥术大陆风格（帝国皇室、自由联邦议院、奥术法环、海上城邦议会、冒险者公会、跨国商会、城防卫队），严禁现代出戏词或中式古风腔。
2. 严格防全知铁律：
   - 现世角色（含主角与同伴）仅能知晓已亲眼目睹、亲耳听闻或查证属实的线索；严禁凭空读心、提前点破未证实的身份来历、攻略弱点或跨国阴谋的幕后黑手。
   - 跨时代来客默认遵循四态递进（观测暂不现身 → 隔空回响仅留信物/残图/风声 → 隔空代理借暗线行动 → 实体降临后方正面照面），严禁强行突兀刷脸。
3. 生态礼让原则：当正文正处于原卡战斗面板流程、原卡主线大事件或同伴核心情感高潮期时，本扩展的日常风声与远方公报自动退居背景，绝不打断当前核心叙事。`;

const RULE_POLITY_REWARDS = `【虚海纪年仪 · 诸国声望特权、外交与暗战奖励规则（明文可改）】
一、诸国声望六阶待遇（范围 -100 至 +100，由正文实际作为推动，严格兑现）：
- 通缉敌视（-60 以下）：入城易遭城防卫队盘查或通缉，官方机构拒绝往来，黑市需加价通行。
- 警戒盘查（-59 至 -20）：关口检查从严、商会溢价约 15%，官方委托暂不开放。
- 中立旅人（-19 至 +19）：常规通行、市价交易与普通冒险者公会委托。
- 荣誉贵宾（+20 至 +49）：进出城门免盘查；当地跨国商会常规采购享 9 折优待；在公会或港口酒馆每幕可免费打听 1 条边境或政局实情。
- 特许盟友（+50 至 +79）：危急时可凭证调动当地城防卫队或商会护卫协防一次；城际魔导传送阵享半价通行；可在官方库房按主角当前生命层级兑换 1 件「优良/稀有」特许军需或秘术卷轴。
- 执政顾问（+80 至 +100）：享有议院或执政厅列席建言权，可实质游说推动 1 项双边法案、解禁或停战斡旋；晋阶时获赠 1 件贴合主角当前生命层级上限的「国器级特许信物」。

二、跨国情报暗战（3 阶段：潜伏 → 发酵 → 全面引爆）介入回报：
- 查获暗桩并向受害国官方揭发：受害国声望大幅提升（+20）+ 按生命层级发放反间悬赏金 + 解锁当地情报网优待。
- 顺势利用暗战在灰市周旋牟利：换取 1 份稀缺魔导或炼金素材与发起方暗线人情（若暴露则受害国声望下降 -15 至 -25）。

三、奖励平衡铁律：所有物品、装备与悬赏金额须严格匹配主角当前生命层级与原卡 <品质效果限定规则>，写入原卡 MVU 背包或金币时不得超模越阶。`;

const RULE_TEMPORAL_RIFT_REWARDS = `【虚海纪年仪 · 时空任务、位面裂隙与次元战线奖励规则（明文可改）】
一、跨时代来客（敌对 / 友军 / 中立）四幕推进与结案奖励：
- 推进节奏：第 1 幕现世异象或隔空信物 → 第 2 幕查探线索、削弱敌方根基或接应友军通道 → 第 3 幕关键阻击或护持 → 第 4 幕终局结案（敌对者根基在现世被彻底断绝时，无需正面决战亦可隔空瓦解）。
- 击败或隔空瓦解敌对者：获得 1 件与主角当前生命层级相称的「时序遗物」（按原卡品质规则生成）+ 所在国声望（+15 至 +25）+ 官方平乱悬赏。
- 协助跨时代友军完成彼岸托付：获赠「星轨秘术残页」或一次性跨世祝福（后续关键检定 +2 独立加值，持续 1 幕）+ 1 条高价值隐秘情报。
- 说服或感化中立观察者：建立长期情报暗线，或在后续危机关头获得 1 次跨界援手。

二、位面裂隙探索与封堵回报：
- 测试法则或深入探索裂隙边缘：按主角当前生命层级采集 1 件异界稀有炼金/魔导素材（须先应对 1 项环境排异阻力，不白送）。
- 协助奥术法环或城防构筑封印结界：获得法环或驻留国声望（+15）+ 奥术研究酬金与高阶区通行凭证。

三、次元战线攻防回报（城防 / 裂隙 / 停战三轨）：
- 达成封隙凯旋或双界共存和约：写入大陆重大编年节点，参战国声望直接跃升一阶，获授 1 件战功授勋遗物（严格遵循当前生命层级上限）。`;

const RULE_IN_STORY_TAGS = `【虚海纪年仪 · 六大玩法专属正文标签协议（配合配套正则自动美化）】
触发铁律：平时日常对话、赶路、休整时严禁输出任何标签（保持纯净小说正文）。仅当本楼正文真实演绎到以下对应时刻时，紧跟在对应剧情段落之后单独另起一行输出 1 条专属标签（内容须保持纯正西幻叙事文风，严禁出现系统术语或剧透）：
1. 收到跨时代隔空信物/残图/风声，或时空来客现身交锋时：
   <ac_echo>形态｜阵营｜名号｜地点｜现世可见异象（≤60字）｜自然行动方向1 / 自然行动方向2</ac_echo>
2. 听闻远方列强同盟、禁运、宣战、新法案或暗战公开传闻传抵当地时：
   <ac_envoy>势力名｜当前局势｜近期法案或外部见闻（≤70字）｜可顺势介入的方向</ac_envoy>
3. 处于次元战线前线攻防并发生战况推进时：
   <ac_front>战役名｜城防X · 裂隙Y · 和谈Z｜本轮战线战况简述（≤70字）｜下步战术焦点</ac_front>
4. 发现或探查异界位面裂隙、感受周遭魔导法则排异时：
   <ac_rift>位面或裂隙名｜交汇等级｜周遭魔导与空间异象（≤60字）｜可尝试的探查或封堵手段</ac_rift>
5. 历史节点改写或因果分支在现世激起可察觉的细微差异时：
   <ac_ripple>历史节点｜现世新貌摘要（≤50字）｜周遭人事或记忆中的细微出入</ac_ripple>
6. 主角达成国家声望晋阶、时空任务结案、揭穿跨国阴谋、封堵裂隙或领取战功赏赐时：
   <ac_award>来源类型｜成就或声望阶位名｜具体获得的特权、遗物、素材或赏金明细（≤80字）</ac_award>`;

const standaloneWorldbook = {
  name: "【虚海纪年仪】动态现世书",
  entries: {
    "0": makeWorldbookEntry(0, "[虚海纪年仪][总则]玩法设定指导与防全知铁律", RULE_OVERVIEW, { constant: true, order: 99680, position: 1, depth: 4, role: 0, ignoreBudget: true }),
    "1": makeWorldbookEntry(1, "[虚海纪年仪][规则]诸国声望特权、外交与暗战奖励", RULE_POLITY_REWARDS, { constant: false, keys: ["声望","公会","议院","执政厅","市政厅","商会","法案","委托","悬赏","外交","禁运","阴谋","暗桩","城防","领主","政权","公报","贵族","特使"], order: 99685, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "2": makeWorldbookEntry(2, "[虚海纪年仪][规则]时空来客四态、位面裂隙与战线奖励", RULE_TEMPORAL_RIFT_REWARDS, { constant: false, keys: ["异象","裂隙","回响","时空","信物","残图","星轨","封印","位面","异界","战线","锚点","防线","授勋","遗物","法环"], order: 99690, position: 1, depth: 4, role: 0, ignoreBudget: false }),
    "3": makeWorldbookEntry(3, "[虚海纪年仪][美化]六大玩法专属标签触发协议", RULE_IN_STORY_TAGS, { constant: true, order: 1165, position: 4, depth: 1, role: 0, ignoreBudget: true }),
    "4": makeStandaloneEntry(4, "[虚海纪年仪]现世概况与法则", "overview", { order: 99700, position: 1, depth: 4, role: 0 }),
    "5": makeStandaloneEntry(5, "[mvu_plot][虚海纪年仪]剧情与正文表现协议", "mvuPlot", { order: 1170, position: 4, depth: 1, role: 0 }),
    "6": makeStandaloneEntry(6, "[mvu_plot][虚海纪年仪]变量更新协议", "mvuUpdate", { order: 99997, position: 4, depth: 1, role: 0 })
  }
};
fs.writeFileSync(path.join(dir, worldbookFileName), JSON.stringify(standaloneWorldbook, null, 2), "utf8");

// 生成 6 套标准 SillyTavern 正文美化正则（自然西幻书信/公报/手记/封缄质感，0 外挂按钮、0 改原文、仅展示层 markdownOnly:true）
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
    findRegex: "/<(?:ac|aether)_echo>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)(?:[｜|]([^<\\r\\n]+))?\\s*<\\/(?:ac|aether)_echo>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_echo" style="margin:14px 0;padding:13px 16px;border-radius:4px;border:1px solid rgba(130,196,180,.38);border-left:3px solid #7ec6b4;background:linear-gradient(135deg,rgba(14,29,36,.88),rgba(10,16,26,.94));color:#e6efe9;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 14px rgba(0,0,0,.22)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(130,196,180,.2)"><span style="font-size:11.5px;letter-spacing:.14em;color:#8fcdbb">◇ 星砂残笺 · $1 · $2</span><span style="font-size:11.5px;color:#a8beb8">$4</span></div><div style="font-size:15.5px;font-weight:600;color:#f3f7f4;margin-bottom:4px">$3</div><div style="color:#d6e3df;font-style:italic">$5</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(130,196,180,.22);font-size:12px;color:#9ebdb4">可循端倪：$6</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-envoy-v610",
    file: "正则2-大陆公报-ac_envoy.json",
    scriptName: "[虚海纪年仪] 大陆公报 · 火漆简报美化",
    findRegex: "/<(?:ac|aether)_envoy>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)(?:[｜|]([^<\\r\\n]+))?\\s*<\\/(?:ac|aether)_envoy>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_envoy" style="margin:14px 0;padding:13px 16px;border-radius:4px;border:1px solid rgba(214,183,124,.42);border-left:3px solid #d6b77c;background:linear-gradient(135deg,rgba(32,25,16,.9),rgba(15,18,27,.94));color:#f0e6d2;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 14px rgba(0,0,0,.22)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(214,183,124,.22)"><span style="font-size:11.5px;letter-spacing:.14em;color:#d6b77c">◈ 大陆见闻简报</span><span style="font-size:11.5px;color:#c9b48a">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#f7efe0;margin-bottom:4px">$1</div><div style="color:#e2d7c2">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(214,183,124,.22);font-size:12px;color:#c3ae86">风声余音：$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-front-v610",
    file: "正则3-战线简报-ac_front.json",
    scriptName: "[虚海纪年仪] 次元战线 · 战地军情美化",
    findRegex: "/<(?:ac|aether)_front>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)(?:[｜|]([^<\\r\\n]+))?\\s*<\\/(?:ac|aether)_front>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_front" style="margin:14px 0;padding:13px 16px;border-radius:4px;border:1px solid rgba(217,119,108,.44);border-left:3px solid #d9776c;background:linear-gradient(135deg,rgba(40,18,22,.91),rgba(14,15,24,.95));color:#f2e4e2;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 14px rgba(0,0,0,.24)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(217,119,108,.24)"><span style="font-size:11.5px;letter-spacing:.14em;color:#eda096">◇ 前线军情简报</span><span style="font-size:11.5px;color:#d6b1ac">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#faeae8;margin-bottom:4px">$1</div><div style="color:#e6d4d1">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(217,119,108,.24);font-size:12px;color:#d9a6a0">阵前焦点：$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-rift-v610",
    file: "正则4-裂隙观测-ac_rift.json",
    scriptName: "[虚海纪年仪] 位面裂隙 · 魔导观测美化",
    findRegex: "/<(?:ac|aether)_rift>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)(?:[｜|]([^<\\r\\n]+))?\\s*<\\/(?:ac|aether)_rift>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_rift" style="margin:14px 0;padding:13px 16px;border-radius:4px;border:1px solid rgba(181,156,214,.42);border-left:3px solid #b59cd6;background:linear-gradient(135deg,rgba(28,20,42,.9),rgba(12,15,26,.95));color:#ede8f5;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 14px rgba(0,0,0,.22)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(181,156,214,.22)"><span style="font-size:11.5px;letter-spacing:.14em;color:#c7b4e2">◇ 魔导裂隙观测录</span><span style="font-size:11.5px;color:#b8a8cf">$2</span></div><div style="font-size:15.5px;font-weight:600;color:#f5f0fb;margin-bottom:4px">$1</div><div style="color:#ddd5ea;font-style:italic">$3</div><div style="margin-top:7px;padding-top:5px;border-top:1px dashed rgba(181,156,214,.22);font-size:12px;color:#bcaad6">可试手段：$4</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-ripple-v610",
    file: "正则5-时间线涟漪-ac_ripple.json",
    scriptName: "[虚海纪年仪] 因果涟漪 · 时序手记美化",
    findRegex: "/<(?:ac|aether)_ripple>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^<\\r\\n]+)\\s*<\\/(?:ac|aether)_ripple>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_ripple" style="margin:14px 0;padding:13px 16px;border-radius:4px;border:1px solid rgba(200,155,110,.4);border-left:3px solid #c89b6e;background:linear-gradient(135deg,rgba(34,24,18,.9),rgba(13,16,26,.94));color:#f0e5d8;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 14px rgba(0,0,0,.2)"><div style="margin-bottom:5px;padding-bottom:5px;border-bottom:1px solid rgba(200,155,110,.22);font-size:11.5px;letter-spacing:.14em;color:#d2ab84">◈ 时序手记 · $1</div><div style="color:#e7dacb">$2</div><div style="margin-top:6px;padding-left:9px;border-left:2px solid rgba(200,155,110,.45);font-size:12.5px;color:#c5b39e;font-style:italic">$3</div></div>`
  }),
  makeRegexCard({
    id: "ac-regex-award-v610",
    file: "正则6-纪年授勋-ac_award.json",
    scriptName: "[虚海纪年仪] 纪年授勋 · 奖赏封缄美化",
    findRegex: "/<(?:ac|aether)_award>\\s*([^｜|<\\r\\n]+)[｜|]([^｜|<\\r\\n]+)[｜|]([^<\\r\\n]+)\\s*<\\/(?:ac|aether)_award>/gi",
    replaceString: `<div data-ac-rendered="1" data-ac-regex="1" data-ac-tag="ac_award" style="margin:14px 0;padding:14px 16px;border-radius:4px;border:1px solid rgba(232,199,122,.52);border-left:3px solid #e8c77a;background:linear-gradient(135deg,rgba(42,33,16,.92),rgba(16,18,28,.95));color:#faf2df;font:13.5px/1.75 'Noto Serif SC','Songti SC',Georgia,serif;box-shadow:0 4px 16px rgba(0,0,0,.25)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid rgba(232,199,122,.28)"><span style="font-size:11.5px;letter-spacing:.14em;color:#ecd08c">◈ 纪年封缄 · $1</span><span style="font-size:11.5px;color:#d6be86">既定回报</span></div><div style="font-size:16px;font-weight:600;color:#fff6e2;margin-bottom:4px">$2</div><div style="color:#eadec4">$3</div></div>`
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
