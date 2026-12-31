// test_v37_verify.mjs — 虚海纪年仪 v3.7 全量红队验收（角色视角关系簿 + 每国自动续写国史）
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const dir = import.meta.dirname;
const assert = (cond, msg) => { if (!cond) throw new Error("FAIL: " + msg); };

// 1. v3.7 三件套契约与代码卫生
const pkg = JSON.parse(fs.readFileSync(path.join(dir, "酒馆助手脚本-虚海纪年仪-v3.7.json"), "utf8"));
const bundled = fs.readFileSync(path.join(dir, "aether-chronicle-v3.7.js"), "utf8");
const preview = fs.readFileSync(path.join(dir, "preview.html"), "utf8");
assert(pkg.type === "script" && pkg.content === bundled, "JSON 与 JS 一致");
assert(preview.includes("aether-chronicle-v3.7.js"), "preview.html 引用 v3.7");
new Function(bundled);
assert(!/window\.(prompt|confirm|alert)\(/.test(bundled), "0 原生弹窗");
assert(!/requestAnimationFrame\(/.test(bundled), "0 常驻 RAF");
assert(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(bundled), "0 系统 Emoji");
assert(!bundled.includes("酒馆主连接 · 零配置"), "保持极简直填 API 无三选一下拉");
assert(!bundled.includes("OpenAI 兼容中转站") && !bundled.includes("Google Gemini"), "API 配置提示语中性无厂商/中转站字样");
console.log("[PASS] 1. v3.7 产物契约与全项卫生校验通过");

const ctx = vm.createContext({
  console, Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean,
  RegExp, Error, Promise, URL, URLSearchParams, encodeURIComponent, decodeURIComponent, setTimeout, clearTimeout
});
for (const f of ["src/data_v434.js", "src/engine.js", "src/visuals_light.js"]) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx);
}
const D = vm.runInContext("AETHER_DATA_MODULE", ctx);
const E = vm.runInContext("AETHER_ENGINE_MODULE", ctx);

// 2. 按角色第一视角提取关系（方向绝不颠倒！）
const demo = D.createDemoSandboxState();
const sylvaPov = E.getCharacterPerspectiveRelations(demo, "npc_sylva");
const morvathPov = E.getCharacterPerspectiveRelations(demo, "npc_morvath");
assert(sylvaPov.length >= 5, `希尔薇娅视角应有 5+ 位人物，实测=${sylvaPov.length}`);
const sToM = sylvaPov.find(r => r.otherId === "npc_morvath");
const mToS = morvathPov.find(r => r.otherId === "npc_sylva");
assert(sToM && sToM.myView.includes("痛恨他勾结蚀界") && sToM.theirView.includes("毁掉古老精灵王庭"), "希尔薇娅视角下 myView/theirView 方向 100% 精准");
assert(mToS && mToS.myView.includes("毁掉古老精灵王庭") && mToS.theirView.includes("痛恨他勾结蚀界"), "切换到莫瓦尔视角后 myView/theirView 自动翻转精准对应");
const sToPlayer = sylvaPov.find(r => r.otherId === "player");
assert(sToPlayer && sToPlayer.myView.includes("毕生挚爱"), "希尔薇娅作为 toId 时也能精准反转取出她眼中的主角");
console.log(`[PASS] 2. 角色单一视角关系透视器（希尔薇娅 ${sylvaPov.length} 人 / 莫瓦尔 ${morvathPov.length} 人，双向视角 100% 精准翻转）`);

// 2B. 按国家第一视角提取对外关系（双向视角 100% 精准翻转！）
const lusPov = E.getPolityPerspectiveRelations(demo, "lusentia");
const augPov = E.getPolityPerspectiveRelations(demo, "augustum");
assert(lusPov.length >= 3, `卢森提亚视角应有 3+ 个关联国家，实测=${lusPov.length}`);
const lToA = lusPov.find(r => r.otherId === "augustum");
const aToL = augPov.find(r => r.otherId === "lusentia");
assert(lToA && lToA.myView.includes("头号军政威胁") && lToA.theirView.includes("危险异端"), "卢森提亚视角下 myView/theirView 方向 100% 精准");
assert(aToL && aToL.myView.includes("危险异端") && aToL.theirView.includes("头号军政威胁"), "切换到奥古斯提姆视角后 myView/theirView 自动翻转精准对应");
E.applyDiplomacyAction(demo, "vannia", "lusentia", "ally", "圣光联邦密约");
const vanPovAfter = E.getPolityPerspectiveRelations(demo, "vannia");
const vToL = vanPovAfter.find(r => r.otherId === "lusentia");
assert(vToL && vToL.myView.includes("战略同盟") && vToL.theirView.includes("可靠盟友"), "外交操作自动写入双边国家视角");
console.log(`[PASS] 2B. 国家单一视角外交簿（卢森提亚 ${lusPov.length} 国 / 奥古斯提姆 ${augPov.length} 国，双向视角 100% 精准翻转）`);

// 3. 每次更新同步自动续写每个国家的历史沿革（nationLogs + 诸国风云全覆盖 + 外交/任务线联动）
const beforeLens = Object.fromEntries(demo.polities.map(p => [p.id, (p.historyChain || []).length]));
const rebuildRes = E.applyMidgameRebuild(demo, {
  nationLogs: [
    { polityId: "vannia", note: "圣光大教宗召集诸国观星使召开交汇防务密议" },
    { polityId: "karash", note: "草原王帐增派巡天骑兵巡逻东部边线" }
  ]
}, "每回合自动更新");
assert(rebuildRes.applied && demo.polities.find(p => p.id === "vannia").historyChain.length === beforeLens.vannia + 1, "nationLogs 自动续写梵尼亚国史");
assert(demo.polities.find(p => p.id === "karash").historyChain.length === beforeLens.karash + 1, "nationLogs 自动续写卡拉什国史");

const beforeSeason = Object.fromEntries(demo.polities.map(p => [p.id, (p.historyChain || []).length]));
const turn = E.simulateWorldPoliticsTurnLocally(demo);
E.applyWorldPoliticsTurn(demo, turn);
for (const p of demo.polities) {
  assert(p.historyChain.length > beforeSeason[p.id], `诸国风云推演后，每个国家（${p.name}）都应同步新增一条当季国史！`);
}
console.log(`[PASS] 3. 每国自动续写国史验证（全部 ${demo.polities.length} 个国家在更新/季报后均自动续写专属国史）`);

// 4. 校验每回合提示词包含 nationLogs + 客观人设防 OOC + 3500 甜蜜档动态省流
const promptAuto = E.buildArchivePrompts(demo, E.archiveSources({}, "最新正文", "", "", "", "[世界书]"), { turnDrama: true });
assert(promptAuto.systemPrompt.includes("nationLogs") && promptAuto.systemPrompt.includes("historyNote"), "每回合自动提示词要求同步续写各国国史");
const rec = E.compilePromptPacket(demo, { enabled: true, tokenBudget: 3500 }, { currentLocation: "银帆城", recentUserText: "和希尔薇娅商议国事" });
assert(rec.usedTokens <= 3500 && rec.routingStats.savedPct > 50, "3500 Token 动态路由省流正常");
console.log(`[PASS] 4. 每回合提示词含 nationLogs + 动态路由 3500 档实耗 ${rec.usedTokens} Token（省流 ${rec.routingStats.savedPct}%）`);

// 5. 自动热更新产物 + API 调用更新记录验证
const loaderPkg = JSON.parse(fs.readFileSync(path.join(dir, "酒馆助手脚本-虚海纪年仪-自动热更新外壳.json"), "utf8"));
const distJs = fs.readFileSync(path.join(dir, "dist", "aether-chronicle.js"), "utf8");
const latestJs = fs.readFileSync(path.join(dir, "aether-chronicle-latest.js"), "utf8");
const verJson = JSON.parse(fs.readFileSync(path.join(dir, "version.json"), "utf8"));
assert(loaderPkg.type === "script" && loaderPkg.content.includes("gcore.jsdelivr.net") && loaderPkg.content.includes("oju706/aether-chronicle") && distJs === bundled && latestJs === bundled, "云端四节点自动热更新外壳与 dist/aether-chronicle.js 完整一致");
assert(verJson.version === "3.7.2" && verJson.tag === "v3.7.2" && E.compareSemver("3.8.0", verJson.version) > 0, "version.json 与 Tag 正常");
E.pushSyncLog(demo, { status: "ok", trigger: "每回合自动更新", mode: "世界书+最新正文", model: "gemini-2.5-flash", summary: "写入 1 条编年、7 条国史" });
assert(demo.syncLogs[0].summary.includes("7 条国史") && demo.syncLogs.length === 3, "API 调用更新日志正常记录");
console.log("[PASS] 5. 自动热更新外壳 + version.json + API 调用更新记录全通关");

console.log("\nALL 5 v3.7 VERIFICATION SUITES PASSED!");
