// test_v37_verify.mjs — 虚海纪年仪 v7.1.1 全量红队验收
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const dir = import.meta.dirname;
const assert = (cond, msg) => { if (!cond) throw new Error("FAIL: " + msg); };

// 1. 最新版本三件套契约与代码卫生（自动读取 version.json，不再写死 v3.7 文件名！）
const verJsonMeta = JSON.parse(fs.readFileSync(path.join(dir, "version.json"), "utf8"));
const curTag = verJsonMeta.tag;
const pkg = JSON.parse(fs.readFileSync(path.join(dir, `酒馆助手脚本-虚海纪年仪-离线完整包-${curTag}.json`), "utf8"));
const bundled = fs.readFileSync(path.join(dir, `aether-chronicle-${curTag}.js`), "utf8");
const preview = fs.readFileSync(path.join(dir, "preview.html"), "utf8");
assert(pkg.type === "script" && pkg.content === bundled && pkg.name.includes(curTag), "离线包 JSON 文件名、脚本名与 JS 一致");
assert(preview.includes(`aether-chronicle-${curTag}.js`), `preview.html 引用 ${curTag}`);
new Function(bundled);
assert(!/(?:^|[^\w$])(?:alert|confirm|prompt)\s*\(/.test(bundled), "0 原生弹窗");
assert(!/\brequestAnimationFrame\b/.test(bundled), "0 RAF");
assert(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(bundled), "0 系统 Emoji");
assert(!/qa_event_hooks|AutoCardUpdaterAPI/.test(bundled),"生产脚本不挂载外部扩展协议");
assert(!bundled.includes("酒馆主连接 · 零配置"), "保持极简直填 API 无三选一下拉");
assert(!bundled.includes("OpenAI 兼容中转站") && !bundled.includes("Google Gemini"), "API 配置提示语中性无厂商/中转站字样");
console.log("[PASS] 1. v5.0.0 产物契约与全项卫生校验通过");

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

// 2C. 诸族百年血谱系统与跨家族血脉树状联动（A家旗直看B家血统，B家反向自动可见A家母族！）
const sylvaLinks = E.getHouseTreeLinks(demo, "npc_sylva");
const playerLinks = E.getHouseTreeLinks(demo, "player");
assert(sylvaLinks.some(l => l.targetCharId === "player" && l.relationType === "bloodline"), "月枝家旗下直接看到流淌月枝血统的星陨氏族（主角家族）");
assert(playerLinks.some(l => l.targetCharId === "npc_sylva" && l.relationType === "bloodline"), "星陨氏族（主角家族）反向也能看到母系同源血统的月枝氏族");
// 测试未建谱的第三家族（如莫瓦尔暗澜支脉）也能反向自动看到母族月枝的分家渊源！
const morvathLinks = E.getHouseTreeLinks(demo, "npc_morvath");
assert(morvathLinks.some(l => l.targetCharId === "npc_sylva" && l.direction === "incoming"), "未单独立谱的暗澜支脉也能自动反向呈现分出自月枝氏族");
// 测试 500 年跨二次交汇本地生成与手动新增跨族联结
const gen500 = E.generateHouseGenealogyLocally(demo, "npc_kaelen", { spanYears: 500, houseName: "铁鬃草原氏族" });
assert(gen500.foundedYearLabel.includes("复兴前") && gen500.generations.length >= 6, "500年跨度正确追溯到复兴前第二次交汇时代");
E.applyHouseGenealogy(demo, "npc_kaelen", gen500);
E.linkHousesBloodline(demo, "player", "npc_kaelen", "oath", 3, "草原星誓旧约", "第三代船队曾护送草原商队度过寒冬");
assert(E.getHouseTreeLinks(demo, "npc_kaelen").some(l => l.targetCharId === "player" && l.relationType === "oath"), "手动新增跨族联结自动双向生效");
console.log(`[PASS] 2C. 诸族百年血谱与跨家族血脉树联动（月枝→星陨/暗澜、500年复兴前追溯与双向树状跳转全通过）`);

// 2D. 每次 AI 调用必带诸国完整设定与领导人卷宗 + 防跨国错配领导人护栏
const polDossier = E.buildPolityLoreDossier(demo, { detailed: true });
assert(polDossier.includes("现任领导人") && polDossier.includes("希尔薇娅·月枝") && polDossier.includes("原典政权设定"), "诸国完整设定卷宗含领导人与原典设定");
const archP = E.buildArchivePrompts(demo, E.archiveSources({}, "测试正文", "", "", "", ""), { turnDrama: true });
const genP = E.buildHouseGenealogyPrompts(demo, "player", { spanYears: 350 }, "");
assert(archP.userPrompt.includes("当前诸国完整设定与现任领导人卷宗") && archP.systemPrompt.includes("国家设定与领导人准确性铁律"), "每轮同步提示词必带诸国设定与防错配领导人铁律");
assert(genP.userPrompt.includes("当前诸国完整设定与现任领导人卷宗") && genP.userPrompt.includes("月枝精灵世家"), "百年血谱提示词必带诸国设定与已有大家族联动信息");
// 测试防跨国错配护栏：故意把属于帝国的瓦伦丁塞给联邦，且未改制，应被自动拦截！
const beforeLusLeaders = demo.polities.find(p => p.id === "lusentia").leaders.map(l => l.name);
E.applyChroniclerExtract(demo, {
  changesOnly: true,
  polityChanges: [{ id: "lusentia", leaders: [{ name: "瓦伦丁·铁冠", title: "误写元帅" }] }]
}, "防错配红队测试");
const afterLusLeaders = demo.polities.find(p => p.id === "lusentia").leaders.map(l => l.name);
assert(afterLusLeaders.join(",") === beforeLusLeaders.join(",") && !afterLusLeaders.includes("瓦伦丁·铁冠"), "防错配护栏成功拦截把别国角色写成该国领导人的错误");
console.log(`[PASS] 2D. 全量 AI 提示词必带诸国完整设定卷宗 + 防跨国错配国家领导人护栏验证通过`);

// 3. 国史仅追加有依据的变动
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
  const involved = turn.actions.some(a => [a.fromId, a.toId].includes(p.id));
  assert(involved ? p.historyChain.length > beforeSeason[p.id] : p.historyChain.length === beforeSeason[p.id], p.name + " 季报只写涉事国家");
}
console.log("[PASS] 3. 亲历国史与诸国风云仅记录实际变动");

// 4. 校验每回合提示词包含 nationLogs + 客观人设防 OOC + 3500 甜蜜档动态省流
const promptAuto = E.buildArchivePrompts(demo, E.archiveSources({}, "最新正文", "", "", "", "[世界书]"), { turnDrama: true });
assert(promptAuto.systemPrompt.includes("nationLogs") && promptAuto.systemPrompt.includes("historyNote"), "每回合自动提示词要求同步续写各国国史");
const rec = E.compilePromptPacket(demo, { enabled: true, tokenBudget: 3500 }, { currentLocation: "银帆城", recentUserText: "和希尔薇娅商议国事" });
assert(rec.usedTokens <= 3500 && rec.routingStats.savedPct > 50, "3500 Token 动态路由省流正常");
console.log(`[PASS] 4. 每回合提示词含 nationLogs + 动态路由 3500 档实耗 ${rec.usedTokens} Token（省流 ${rec.routingStats.savedPct}%）`);

// 5. 自动热更新产物 + API 调用更新记录验证
const loaderPkg = JSON.parse(fs.readFileSync(path.join(dir, `酒馆助手脚本-虚海纪年仪-云端热更新外壳-${curTag}.json`), "utf8"));
const distJs = fs.readFileSync(path.join(dir, "dist", "aether-chronicle.js"), "utf8");
const latestJs = fs.readFileSync(path.join(dir, "aether-chronicle-latest.js"), "utf8");
const verJson = JSON.parse(fs.readFileSync(path.join(dir, "version.json"), "utf8"));
assert(loaderPkg.type === "script" && loaderPkg.name.includes(curTag) && loaderPkg.content.includes("gcore.jsdelivr.net") && loaderPkg.content.includes("oju706/aether-chronicle") && distJs === bundled && latestJs === bundled, "云端四节点自动热更新外壳与 dist/aether-chronicle.js 完整一致");
assert(verJson.version === "7.1.1" && verJson.tag === "v7.1.1" && E.compareSemver("7.1.2", verJson.version) > 0, "version.json 与 Tag 正常");
assert(loaderPkg.content.includes("fetchWin.AbortController") && loaderPkg.content.includes("import(bust)"), "热更新外壳修复跨 iframe AbortController 并内置原生 ES Module import()");
assert(!bundled.includes("全自动首次建档：真实存档尚未建档"), "已彻底移除启动/刷新时虚空自动调用 AI");
E.pushSyncLog(demo, { status: "ok", trigger: "每回合自动更新", mode: "世界书+最新正文", model: "gemini-2.5-flash", summary: "写入 1 条编年、7 条国史" });
assert(demo.syncLogs[0].summary.includes("7 条国史") && demo.syncLogs.length === 3, "API 调用更新日志正常记录");
console.log("[PASS] 5. 自动热更新外壳 + version.json + API 调用更新记录全通关");

// 6. 原典 10 大势力与智能分桶世界书扫描器校验（含旧存档无损升级补齐！）
const fresh = D.createFreshWorldState("test_v43_10pol");
assert(fresh.polities.length === 10, `应内置 v4.3 原典全部 10 大势力，实测=${fresh.polities.length}`);
assert(fresh.polities.find(p => p.id === "augustum").leaders[0].name.includes("维奥莱塔"), "奥古斯提姆女皇维奥莱塔原典对齐");
assert(fresh.polities.find(p => p.id === "solentis").leaders[0].name.includes("安娜斯塔西娅"), "索伦蒂斯半人鱼女王安娜斯塔西娅原典对齐");
assert(fresh.polities.find(p => p.id === "lusentia").leaders[0].name.includes("艾尔瑞安"), "精灵王庭凤凰王艾尔瑞安原典对齐");
assert(fresh.polities.find(p => p.id === "berens").leaders[0].name.includes("亚瑟·赫利俄斯"), "伯伦斯法环穹境三席原典对齐");
assert(fresh.polities.find(p => p.id === "sahra").leaders.some(l => l.name.includes("哈桑")), "萨赫拉联邦明暗双王原典对齐");
assert(fresh.polities.find(p => p.id === "valentia").leaders[0].name.includes("阿德莱德"), "瓦伦蒂亚女大公阿德莱德原典对齐");
assert(fresh.polities.find(p => p.id === "eternal_night").leaders[0].name.includes("永夜元老院"), "永夜盟约元老院原典对齐");
// 模拟 400 条 ACU 纪要洪峰 + 10 国词条，确认 ACU 绝不挤占 10 大势力设定！
const fakeEntries = [];
for (let i = 1; i <= 200; i++) fakeEntries.push({ bookName: "v43", title: `TavernDB-ACU-CustomExport-纪要-${String(i).padStart(3,"0")}`, content: "这是一条很长的历史纪要记录。".repeat(40), constant: false, keys: [] });
fakeEntries.push({ bookName: "v43", title: "[本体][势力][奥古斯提姆帝国]奥古斯提姆帝国", content: "势力-奥古斯提姆帝国:\n  统治者: 维奥莱塔·马克西姆·奥古斯塔女皇(第六层级 Lv24)\n  首都: 艾瑟嘉德", constant: false, keys: [] });
const polOnly = E.selectWorldbookBuckets(fakeEntries, { mode: "polity_only", charLimit: 32000 });
assert(polOnly.text.includes("维奥莱塔·马克西姆·奥古斯塔") && !polOnly.text.includes("纪要-001"), "分桶扫描器彻底隔离 ACU 纪要洪峰，100% 保底命中势力核心词条");
console.log("[PASS] 6. 原典 10 大势力真实统治者对齐 + 分桶世界书扫描器抗 ACU 挤占校验全通关");

// 7. v3.9.0 全新体验与信息密度专项验收（18条千年详史 + 零机械好感复读 + 有意识器灵完整视角 + 扩写详史引擎）
assert(D.OFFICIAL_PREHISTORY.length >= 16, `原典千年编年史应扩充至 16+ 条，实测=${D.OFFICIAL_PREHISTORY.length}`);
assert(D.OFFICIAL_PREHISTORY.every(e => (e.summary || "").length >= 130 && e.loreAnchor && e.aftermath), "每条原典千年史都具备 130+ 字详史、原典对照与格局余波");
// 验证老存档（仅有旧 5 条原典 + 1 条玩家正史）经 sanitizeWorldData 自动无损补齐 18 条原典并保留玩家正史！
const oldSave = D.createFreshWorldState("old_v38_save");
oldSave.chronicle = [
  { id: "era_genesis", year: -30000, title: "旧版短条", views: { official: "很短" }, isCanonicalSeed: true },
  { id: "ev_custom_player", year: 489, title: "玩家亲历自定义史诗", summary: "绝不能被覆盖！", isCanonicalSeed: false }
];
E.sanitizeWorldData(oldSave);
assert(oldSave.chronicle.length === D.OFFICIAL_PREHISTORY.length + 1, `老存档应无损补全为 ${D.OFFICIAL_PREHISTORY.length + 1} 条，实测=${oldSave.chronicle.length}`);
assert(oldSave.chronicle.some(e => e.id === "ev_custom_player" && e.summary === "绝不能被覆盖！"), "老存档玩家亲历正史 100% 完好保留");
assert(oldSave.chronicle.find(e => e.id === "era_genesis").summary.length >= 130, "老存档旧短原典自动无损升级为长篇详史");
// 验证彻底告别「以「好感 18」看待对方」且尊重有意识兵器（器灵）作为正式人物保留完整视角与情感态度！
const mvWorld = D.createFreshWorldState("mvu_v39_test");
E.syncFromMvuStatData(mvWorld, {
  世界: { 时间: "复兴纪元488年5月", 当前地点: "珍珠湾" },
  主角: { 姓名: "旅者" },
  关系列表: {
    "塞蕾娜·韦尔": { 好感度: 18, 身份: "韦尔本家长房女家主", 种族: "人类", 生命层级: "第四层级", 性格: "精明算计、重利益守契约", 能力: "海渊算盘、潮汐魔导", 心情: "饶有兴致", 当前位置: "珍珠湾商会", 在场: true },
    "星冕巨舟·曦凤裁决": { 好感度: -80, 身份: "精灵王庭凤凰王宫廷直辖遗产 / 古代最终战略兵器", 种族: "物灵", 生命层级: "第六层级", 性格: "高傲冷峻、恪守王庭古训", 印象: "将你视作擅闯古律的危险异数" }
  }
}, 10, "fp_v39");
const pView = E.getCharacterPerspectiveRelations(mvWorld, "player");
assert(pView.length === 2, `主角视角应有 2 位人物（含器灵），实测=${pView.length}`);
const serenaRel = pView.find(r => r.otherName === "塞蕾娜·韦尔");
const shipRel = pView.find(r => r.otherName === "星冕巨舟·曦凤裁决");
assert(serenaRel && !serenaRel.myView.includes("以「好感") && !serenaRel.theirView.includes("以「好感"), "彻底消除机械复读「以好感看待对方」");
assert(serenaRel.favorTone === "warm" && serenaRel.otherAbilities.includes("海渊算盘") && serenaRel.otherMood === "饶有兴致", "高密度 MVU 特质/能力/心境/色彩语义全到位");
assert(shipRel && shipRel.otherEntity === true && shipRel.favorTone === "hostile" && shipRel.theirView.includes("危险异数"), "有意识兵器保留正式人物档案、敌对语义红标与真实主观印象");
// 切换到星冕巨舟视角依然完整可用！
const shipPov = E.getCharacterPerspectiveRelations(mvWorld, shipRel.otherId);
assert(shipPov.length === 1 && shipPov[0].otherId === "player" && shipPov[0].myView.includes("危险异数"), "有意识器灵完全支持切换 TA 视角查看其眼中的主角");
const expandP = E.buildExpandEventPrompts(mvWorld, D.OFFICIAL_PREHISTORY[0], "");
assert(expandP.systemPrompt.includes("240-400字") && expandP.userPrompt.includes("诸神开辟阿斯塔利亚"), "AI 扩写详史引擎提示词完备");
console.log(`[PASS] 7. v3.9.0 专项验收（${D.OFFICIAL_PREHISTORY.length}条千年详史 + 老存档无损升级 + 零机械好感复读 + 器灵完整视角 + AI扩写详史）全通关`);

// 8. v4.0.0 战略升级专项验收（因果技能树拓扑 + 10国42座下辖城邦与领主 + 零点击落脚点雷达 + 精准路由 + 醒目关闭按钮）
const v4w = D.createFreshWorldState("test_v400");
const totalSets = v4w.polities.reduce((s, p) => s + (p.settlements?.length || 0), 0);
assert(totalSets >= 40, `十国应内置 40+ 座原典下辖城邦与领主，实测=${totalSets}`);
assert(v4w.polities.every(p => Array.isArray(p.settlements) && p.settlements.length >= 3), "每个国家都至少内置 3 座下辖城邦/要塞与领主");
// 零点击落脚点智能雷达 + 地方治理动作（投资、易主换领主自动写入因果技能树）+ 精准只注入命中的那 1 座城邦（不注入其他 41 座！）
v4w.currentLocation = "索伦蒂斯王国·珍珠湾典当行街";
const hit = E.resolveActiveSettlement(v4w, v4w.currentLocation);
assert(hit && hit.polity.id === "solentis" && hit.settlement.name === "珍珠湾" && hit.exact, "零点击智能雷达精准定位珍珠湾及掌权领主");
const oldPros = hit.settlement.prosperity;
E.applySettlementAction(v4w, "solentis", hit.settlement.id, "invest");
assert(hit.settlement.prosperity > oldPros, "投资兴建正确提升城邦繁荣度");
E.applySettlementAction(v4w, "solentis", hit.settlement.id, "new_lord", { lord: "旅者（主角）", lordTitle: "珍珠湾实权大领主", house: "星陨氏族" });
assert(hit.settlement.lord === "旅者（主角）" && v4w.chronicle.some(e => e.title.includes("珍珠湾领主易主")), "册封换领主同步改写城邦领主并写入因果技能树");
const v4Rec = E.compilePromptPacket(v4w, { enabled: true, tokenBudget: 3500 }, { currentLocation: v4w.currentLocation, recentUserText: "" });
assert(v4Rec.packet.includes("当前落脚城邦/领地：珍珠湾") && v4Rec.packet.includes("旅者（主角）") && !v4Rec.packet.includes("达尔·苏克"), "动态路由精准狙击当前落脚城邦与领主，无关城邦占 0 Token");
// 测试因果技能树拓扑结构与老存档无损补全城邦/因果链
const stTree = E.buildChronicleSkillTree(v4w, "all");
assert(stTree.tiers.length >= 10 && stTree.edges.length >= 18 && stTree.unlockedCount >= 1, `因果技能树应分层清晰且含完整因果边（实测 tiers=${stTree.tiers.length}, edges=${stTree.edges.length}）`);
assert(bundled.includes('class="close-pill"') && bundled.includes('aria-label="关闭虚海纪年仪"'), "顶栏包含醒目实体「关闭」按钮");
console.log(`[PASS] 8. v4.0.0 专项验收（${totalSets}座城邦领主 + 零点击雷达 + 精准路由 + 地方易主入树 + ${stTree.tiers.length}阶因果技能树 + 醒目关闭按钮）全通关`);

// 9. v5.0.0：在真实打包脚本上驱动宿主事件，再逐条验证状态、路由、回滚与读档。
assert(curTag === "v7.1.1" && bundled.includes('CURRENT_VERSION = "7.1.1"'), "运行时、安装包、清单版本一致");
assert(E.defaultSettings().autoRealtimeSync && E.defaultSettings().autoSyncEvery === 1, "默认每轮全托管");
assert(bundled.includes("hasRealUserTurns") && bundled.includes('class="close-pill"') && bundled.includes("safe-area-inset-top"), "宿主守卫与手机关闭按钮、安全留白");
for (const name of fs.readdirSync(path.join(dir,"src")).filter(f => f.endsWith(".js"))) {
  const code = fs.readFileSync(path.join(dir,"src",name),"utf8");
  assert(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]|window\.(?:alert|confirm|prompt)\s*\(|requestAnimationFrame\s*\(/u.test(code), name + " 源文件卫生");
}
const world41 = () => D.createFreshWorldState("red41");
const packet41 = (w,budget=3500) => E.compilePromptPacket(w,{enabled:true,tokenBudget:budget},{});
const lookupCity = (w,id) => w.polities.flatMap(p => p.settlements || []).find(c => c.id === id);
const pearl = "set_sol_pearl";
const newLordProof = "珍珠湾议会任命洛汐为新任领主。";
const hostReply = {
  events: [{ title: "潮汐换旗", summary: "旧港税册重见天日，议会在码头宣读新令，水手和商人一道见证了交接。".repeat(7),
    polityIds:["solentis"], parentIds:["era_solentis_rise","era_488","fake_id","era_488"] }],
  nationLogs: [{polityId:"solentis",note:"议会接收旧港税册，重订海运关税。"}],
  settlementUpdates: [{polityId:"solentis",settlementId:pearl,lord:"洛汐",lordTitle:"代理领主",rumor:"旧港账房已连夜出逃。",evidence:newLordProof,orderDelta:-5}],
  characterUpdates: [{name:"洛汐",polityId:"solentis",newTitle:"代理领主"}],
  relations: [{from:"洛汐",to:"主角",kind:"ally",label:"守港同盟",aToB:"担心你公开旧账",bToA:"愿意给她三天自证",secret:"旧账在塔楼"}],
  undercurrent:{title:"港口出逃",detail:"旧账房趁夜出海。",charNames:["洛汐"]},
  questProgress:[{id:"trial",action:"advance",note:"找到税册"},{id:"trial",action:"advance",note:"重复"}]
};
function mockTavern(prefs = {}, init = true, prepare = () => {}, setup = () => {}) {
  const handlers = new Map(), timers = new Map(), calls = [], store = new Map(), nodes = [], writes = [];
  const noop = () => {};
  let timer = 0;
  const node = () => {
    const n = { listeners:{}, setAttribute:noop, removeAttribute:noop, style:{setProperty:noop}, appendChild:noop, remove:noop, addEventListener:(k,fn)=>{ n.listeners[k]=fn; }, removeEventListener:noop,
      querySelector:()=>null,querySelectorAll:()=>[],attachShadow:()=>({appendChild:noop}) };
    nodes.push(n);
    return n;
  };
  const chat = init ? [{is_user:true,mes:"旧存档"}, {is_user:false,mes:"旧楼已完成。"}] : [{is_user:false,mes:"开场白"}];
  const st = {chatId:"red41",chat};
  const start = world41();
  start.worldQuests.push({...E.generateWorldQuestLocally(start),id:"trial"});
  prepare(start,chat);
  store.set(E.SETTINGS_KEY,JSON.stringify({autoCheckUpdate:false,syncOnMvuOnly:false,...prefs}));
  store.set(E.STORAGE_PREFIX+st.chatId,JSON.stringify(start));
  const emit = (name, ...args) => handlers.get(name)?.(...args);
  const helper = {
    eventOn:(key,fn)=>{ handlers.set(key,fn);return ()=>handlers.delete(key); },
    getVariables:opt=> opt.type === "message" ? {stat_data:{世界:{当前地点:"珍珠湾"},主角:{姓名:"旅者"},关系列表:{洛汐:{在场:true,身份:"港务官"}}}} : {},
    updateVariablesWith:(fn,opt)=>writes.push([opt.type,fn({})]),
    generateRaw:async config=>{
      calls.push(config);
      emit("generation_after_commands");
      emit("generation_ended");
      return JSON.stringify(hostReply);
    }
  };
  const win = { document:{getElementById:()=>null,createElement:node,body:node()},innerWidth:390,innerHeight:844,
    SillyTavern:{getContext:()=>st},TavernHelper:helper,addEventListener:noop,removeEventListener:noop,
    localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k),key:i=>[...store.keys()][i],get length(){return store.size;}} };
  win.parent = win;
  setup({win, helper, st, start, store, chat, writes, emit});
  const root = () => nodes.findLast(n => n.listeners.click && n.listeners.change);
  const storyBar = () => nodes.findLast(n => n.listeners.click && !n.listeners.change);
  const click = (act, id="") => root().listeners.click({stopPropagation:noop,target:{
    classList:{contains:()=>false},closest:()=>({dataset:{act,id}})}});
  const change = (name,value) => root().listeners.change({target:{name,value}});
  const submit = (formKind, fields = {}) => {
    const origQ = root().querySelector;
    root().querySelector = sel => {
      const m = String(sel).match(/\[name="([^"]+)"\]/);
      if (m && Object.hasOwn(fields, m[1])) {
        const v = fields[m[1]];
        return typeof v === "boolean" ? { checked: v, value: v ? "on" : "" } : { value: String(v) };
      }
      return origQ ? origQ(sel) : null;
    };
    try { root().listeners.submit({ preventDefault: noop, target: { dataset: { form: formKind }, querySelector: root().querySelector } }); }
    finally { root().querySelector = origQ; }
  };
  const launch = () => vm.runInNewContext(bundled,{window:win,document:win.document,console,URL,URLSearchParams,
    setTimeout:fn=>{ timers.set(++timer,fn);return timer; },clearTimeout:id=>timers.delete(id)});
  launch();
  const tick = async () => {
    await new Promise(resolve=>setImmediate(resolve));
    for (const [id,fn] of [...timers]) if (timers.delete(id)) await fn();
    await new Promise(resolve=>setImmediate(resolve));
  };
  const flush = async () => {
    for (let i=0;i<12;i++) {
      await new Promise(resolve=>setImmediate(resolve));
      if (!timers.size) return;
      for (const [id,fn] of [...timers]) if (timers.delete(id)) await fn();
    }
    throw new Error("托管计时器未收敛");
  };
  const turn = body => {
    chat.push({is_user:true,mes:"继续"});
    emit("message_sent"); emit("generation_after_commands");
    chat.push({is_user:false,mes:body});
    emit("generation_ended"); emit("generation_ended");
  };
  return {calls,st,chat,helper,emit,flush,tick,turn,win,launch,writes,click,change,submit,storyBar,
    html:()=>nodes.map(n=>n.innerHTML).join(""), saved:()=>JSON.parse(store.get(E.STORAGE_PREFIX+"red41"))};
}
const host = mockTavern({autoSyncEvery:2});
host.win.__aetherChronicleOpen();
await host.flush();
assert(host.html().includes("一键建档") && host.calls.length===0, "载入已有聊天只提示建档，不偷跑");
host.emit("generation_ended");
host.emit("VARIABLE_UPDATE_ENDED");
host.emit("generation_after_commands");host.emit("generation_ended");
host.emit("generation_after_commands");host.emit("generation_stopped");
await host.flush();
assert(!host.calls.length && host.saved().autoProgress.turns===0,"变量刷新、无正文、停止、重复结束均不计数");
host.turn("港务官接到旧账后立即命人封存码头账房。");await host.flush();
assert(!host.calls.length && host.saved().autoProgress.turns===1,"第 1/2 轮不生成");
host.launch(); await host.flush();
assert(!host.calls.length, "热更不偷跑");
host.turn(newLordProof);await host.flush();
assert(host.calls.length===1,"两轮后仅一次静默生成，主连接自身事件和重复结束不递归");
const conf=host.calls[0];
assert(conf.generation_id.startsWith("ac_gen_") && conf.should_silence && !conf.should_stream && conf.max_chat_history===0,"酒馆静默主连接配置");
assert(["settlementUpdates","parentIds","warProgress","temporalProgress","questProgress","aToB","bToA","280-600"].every(k=>conf.ordered_prompts[0].content.includes(k)), "单次全链路协议");
assert([pearl,"港务官接到旧账",newLordProof].every(k=>conf.ordered_prompts[1].content.includes(k)),"完整两轮正文与活动城邦上下文");
const synced=host.saved(), added=synced.chronicle.find(e=>e.title==="潮汐换旗");
assert(synced.archiveInitialized && added && added.summary.length>=180 && added.summary.length<=1200 && added.parentIds.join()==="era_solentis_rise,era_488","自动建档与多父因果去重");
assert(synced.polities.find(p=>p.id==="solentis").historyChain.some(x=>x.includes("重订海运关税")) && lookupCity(synced,pearl).lord==="洛汐" && lookupCity(synced,pearl).rumor.includes("出逃"),"国史、地方暗流及易主同轮生效");
const tied=E.getCharacterPerspectiveRelations(synced,"player").find(e=>e.otherName==="洛汐");
assert(tied?.myView.includes("三天自证") && tied.theirView.includes("公开旧账"),"已有 MVU 关系反向写入后视角正确");
assert(synced.worldQuests[0].stageIndex===1 && synced.npcUndercurrents.length===1 && synced.syncLogs.length===1,"任务去重、幕后暗流、调用记录同时生效");
assert(host.writes.some(([type,v])=>type==="message" && v.aether_chronicle?.version==="5.0.0") &&
  host.writes.every(([type,v])=>type==="message" && Object.keys(v).every(k=>k==="aether_chronicle")),"只写本插件楼层顶层键");
host.emit("message_edited");host.emit("chat_id_changed");await host.flush();
assert(host.calls.length===1,"改楼、换档不触发生成");
host.win.__aetherChronicleDispose();
const quiet=mockTavern({},false);
quiet.emit("generation_after_commands");quiet.chat.push({mes:"只有两条开场白。"});quiet.emit("generation_ended");
await quiet.flush();
assert(!quiet.calls.length,"多条 AI 开场白也不越过真实玩家守卫");
quiet.turn("下一段");quiet.st.chatId="new";quiet.emit("chat_id_changed");await quiet.flush();
assert(!quiet.calls.length, "切聊天取消延迟任务");
const manual=mockTavern({autoRealtimeSync:false});
manual.turn("真实推进");await manual.flush();
assert(!manual.calls.length,"手动精控无后台请求");
const bad=mockTavern();
bad.helper.generateRaw=async options=>{bad.calls.push(options);return "不是 JSON";};
bad.turn("珍珠湾议会今日在海湾灯塔前正式宣布对外结盟。");await bad.flush();
assert(bad.calls.length===2 && bad.calls[1].ordered_prompts[1].content.includes("JSON 解析失败") && bad.saved().syncLogs[0].status==="offline","无效 JSON 带错重试一次后本地降级");
for (let i=0;i<4;i++){bad.turn("珍珠湾港务官核对货单，第"+i+"次。");await bad.flush();}
assert(bad.calls.length===4 && bad.saved().syncLogs.length===5, "连续失败两批后，三批只做本地同步");
bad.turn("港口商船队在晨雾散尽后再次向港务厅提交报关货单。");await bad.flush();
assert(bad.calls.length===6, "冷却结束后恢复请求及单次格式纠正");
const rapid=mockTavern({autoSyncEvery:2});
rapid.turn("两次紧邻回复的第一段完整剧情叙述在此展开。");rapid.turn("两次紧邻回复的第二段完整剧情叙述紧随其后。");await rapid.flush();
assert(rapid.calls.length===1 && rapid.calls[0].ordered_prompts[1].content.includes("第一段"),"连续两轮均计数，合并为一次生成");
const onFront=mockTavern({autoSyncEvery:2},true,(w,chat)=>{
  chat[1].mes="珍珠湾失守。";
  E.startDimensionalWar(w,"parallel",{settlementId:pearl,afterMessageId:1});
  assert(!w.archiveInitialized,"先开战仍可接续旧聊天建档");
  w.autoProgress.turns=1;
});
onFront.turn("港务官在城头增派人手并点亮防务烽火台。");await onFront.flush();
assert(onFront.calls.length===1 && onFront.saved().dimensionalWar.active,"建档可读旧楼，战前的失守不能直接结算新战役");
const malformed=mockTavern();
malformed.helper.generateRaw=async cfg=>{malformed.calls.push(cfg);return '{"hasMajorChange":true}';};
malformed.turn(newLordProof);await malformed.flush();
assert(malformed.calls.length===2 && malformed.calls[1].ordered_prompts[1].content.includes("缺少有效的 events") && malformed.saved().syncLogs[0].status==="offline" && lookupCity(malformed.saved(),pearl).lord==="洛汐","结构错误重试一次后按本地任命证据处理");
const noConnection=mockTavern();
delete noConnection.helper.generateRaw;
noConnection.turn(newLordProof);await noConnection.flush();
assert(!noConnection.calls.length && lookupCity(noConnection.saved(),pearl).lord==="洛汐","未提供主连接也能联动正文和变量");
let customCalls=0;
const custom=await E.runAutopilotPass(world41(),E.archiveSources({},"正文"),{apiBaseUrl:"https://mock.invalid/v1",apiModel:"test"},
  {get:()=>()=>{throw new Error("不得转主连接");},createAbortController:()=>new AbortController(),
    hostFetch:async(url,init)=>{customCalls++;assert(init.signal && init.method==="POST","使用宿主控制器");return {ok:true,text:async()=>JSON.stringify({choices:[{message:{content:'{"hasMajorChange":false}'}}]})};}});
assert(custom.route==="custom" && customCalls===1 && custom.parsed.hasMajorChange===false,"独立 API 优先且只调用一次");

const pristine=world41();
assert(pristine.polities.length===10 && pristine.polities.flatMap(p=>p.settlements).length===42 && D.OFFICIAL_PREHISTORY.length===18,"十国、四十二城、十八史完整");
assert(packet41(pristine).usedTokens===0 && !packet41(demo).packet.includes("<dimensional_war>"),"和平且未改写全休眠，普通存档无战时块");
const loreEntry=id=>D.OFFICIAL_PREHISTORY.find(e=>e.id===id).summary;
assert(["圣律天穹","浴羽屿","月池屿"].every(k=>loreEntry("era_inv1").includes(k)) &&
  ["断空战役","分翼奇袭","圣律天穹","自毁","红叶镇","黑角民","圣眠所"].every(k=>loreEntry("era_inv2").includes(k)),"两次战争详情");
const legacy41=world41();
for(const k of ["autoProgress","timelineChanges","rift","relics","dimensionalWar","temporalParadox","planarTrip"]) delete legacy41[k];
const inv1=legacy41.chronicle.find(e=>e.id==="era_inv1"), inv2=legacy41.chronicle.find(e=>e.id==="era_inv2");
inv1.summary="旧战史".repeat(110); delete inv1.loreRevision;
inv2.summary="手编保留";inv2.userExpanded=true;delete inv2.loreRevision;
const migrated=E.restoreWorld(legacy41,"old",true);
assert(migrated.chronicle.find(e=>e.id==="era_inv1").summary.includes("浴羽屿") && migrated.chronicle.find(e=>e.id==="era_inv2").summary==="手编保留" && migrated.rift.stage===0,"旧档升级按修订号，尊重手编");
for (const [i,script] of ["parallel","convergence","relic","future"].entries()) {
  const w=world41(), city=["珍珠湾","诺瓦·瓦伦蒂亚城","雾晶港","铁炉堡"][i];
  w.currentLocation=city;
  const war=E.startDimensionalWar(w,script);
  assert(war.active && war.city===city && war.stances.length===10 && lookupCity(w,war.settlementId).warZone===war.id,script+" 自动命中战区与十国态度");
  assert(!E.startDimensionalWar(w,"parallel") && w.dimensionalWar===war,"禁止重复开战覆盖现役战场");
  const pkt=packet41(w);
  assert(pkt.slots.some(s=>s.priority==="P0" && s.text.includes("<dimensional_war>") && s.text.includes(city)) && pkt.usedTokens<=3500,"战时优先注入及预算");
  assert(!packet41(w,0).packet,"预算休眠优先于战时");
  const loaded=E.restoreWorld(E.exportWorld(w),"new");
  assert(loaded.dimensionalWar.id===war.id && lookupCity(loaded,war.settlementId).warZone===war.id,"战时导出导入仍能续战");
  const end=E.resolveDimensionalWar(loaded,"victory");
  assert(end.parentIds.includes(war.eventId) && loaded.rift.tension===0 && loaded.relics.length===1 && !lookupCity(loaded,war.settlementId).warZone,"封隙凯旋、史诗、奇物与战区清除");
  assert(!packet41(loaded).packet.includes("<dimensional_war>") && !E.resolveDimensionalWar(loaded,"fusion"),"战后战时块立即撤下，禁止重复结算");
}
for (const pol of pristine.polities) for (const city of pol.settlements) {
  const w=world41(), war=E.startDimensionalWar(w,"relic",{settlementId:city.id});
  assert(war.city===city.name && war.polityId===pol.id && lookupCity(w,city.id).warZone,"可指定战区 "+city.name);
}
const multiverse=world41();
const ifLine=E.simulateIfLocally(multiverse,"精灵王庭内战"), auLine=E.simulateAuWorldLocally(multiverse,"au_steam"), futureLine=E.simulateFutureLocally(multiverse,10);
multiverse.branches.push(ifLine,auLine,futureLine);
for (const b of [ifLine,auLine,futureLine]) {
  const w=E.deepClone(multiverse);
  const war=E.startDimensionalWar(w,b.kind==="future"?"future":"parallel",{branchId:b.id,settlementId:pearl});
  assert(war.branchId===b.id && war.sourceName===b.name && war.story.includes(b.worldBible.divergentLaw.slice(0,24)),"IF、AU、未来法则随军进入战区");
}
const allied=E.startDimensionalWar(multiverse,"parallel",{branchId:auLine.id,settlementId:pearl});
assert(!E.advanceDimensionalWar(multiverse,"reinforce",{branchId:auLine.id}) && !E.advanceDimensionalWar(multiverse,"reinforce",{branchId:ifLine.id}),"敌方与未结盟支线不能充当援军");
ifLine.friendly=true;
for (const action of ["coalition","fleet","sphere","reinforce"]) {
  assert(E.advanceDimensionalWar(multiverse,action,{branchId:ifLine.id}),"发动底牌 "+action);
  assert(!E.advanceDimensionalWar(multiverse,action,{branchId:ifLine.id}),"底牌防刷 "+action);
}
assert(allied.allies[0].id===ifLine.id && allied.stances.some(s=>s.stance==="联军出兵") && packet41(multiverse).packet.includes(ifLine.name),"跨界友军与出兵姿态进正文");
E.advanceDimensionalWar(multiverse,"raid");
assert(allied.outcome==="victory","面板独立完成战略封隙");
const fusion=world41();
const fusionWar=E.startDimensionalWar(fusion,"convergence",{settlementId:pearl});
for(let i=0;i<3;i++) E.advanceDimensionalWar(fusion,"parley");
const postFusion=E.restoreWorld(E.exportWorld(fusion),"merged");
const newRealm=postFusion.polities.find(p=>p.id===fusionWar.mergedPolityId);
assert(fusionWar.outcome==="fusion" && postFusion.polities.length===11 && newRealm?.settlements[0]?.lord && newRealm.leaders.length && newRealm.planeId==="astaria","融合政权、治所与领主永久入图");
assert(E.getPolityPerspectiveRelations(postFusion,newRealm.id).length && E.resolveActiveSettlement(postFusion,newRealm.settlements[0].name).polity.id===newRealm.id,"新政权纳入外交和地点路由");
const occupation=world41();
const fallenWar=E.startDimensionalWar(occupation,"future",{settlementId:pearl});
for (let i=0;i<4;i++) E.advanceDimensionalWar(occupation,"retreat");
assert(fallenWar.outcome==="defeat" && lookupCity(occupation,pearl).lordTitle==="异界占领军督军" && occupation.npcUndercurrents[0].title.includes("地下抵抗"),"沦陷易主与地下反抗");

for (const [outcome, sentence] of [["victory","我军彻底封印了裂隙。"],["fusion","双方签署双界共存和约。"],["defeat","珍珠湾失守。"]]) {
  const w=world41(), war=E.startDimensionalWar(w,"parallel",{settlementId:pearl});
  const story=(s,reply={hasMajorChange:false})=>E.applyMidgameRebuild(w,reply,"新正文",false,{recent:s});
  story("如果裂隙被封死，危机就解除了。珍珠湾尚未沦陷。",{warProgress:{warId:war.id,outcome:"victory",evidence:"捏造结局"}});
  assert(war.active,"拒绝假设、否定、无证据结算");
  story(sentence);
  assert(!war.active && war.outcome===outcome && !packet41(w).packet.includes("<dimensional_war>"),"正文独立结算 "+outcome);
}
const timeWorld=D.createDemoSandboxState(), oldEvent=timeWorld.chronicle.find(e=>e.id==="era_elf_schism");
const oldBody=oldEvent.summary, oldRegime=timeWorld.polities.find(p=>p.id==="lusentia").regime;
const emergent=E.rewritePast(timeWorld,oldEvent.id,"emergence");
assert(emergent.parentIds[0]===oldEvent.id && oldEvent.summary===oldBody && timeWorld.polities.find(p=>p.id==="lusentia").regime===oldRegime && packet41(timeWorld).packet.includes("旧史和已聊剧情全部成立"),"局部涌现保留旧剧情与原政体");
const rewritten=E.rewritePast(timeWorld,oldEvent.id,"overwrite");
assert(timeWorld.polities.find(p=>p.id==="lusentia").regime.includes("黑方舟") && packet41(timeWorld).packet.includes("六阶强者与公理圣球观测者"),"覆写改变现世与大陆记忆");
assert(E.buildChronicleSkillTree(timeWorld).edges.some(e=>e.toId===rewritten.id && e.fromId===oldEvent.id && e.track==="temporal"),"专属时空节点连回史源");
const future=timeWorld.branches.find(b=>b.kind==="future");
const timeWar=E.startDimensionalWar(timeWorld,"relic");
const defense=timeWar.defense;
const warning=E.interveneFromFuture(timeWorld,future.id,"warning");
assert(warning && timeWar.defense>defense && !E.interveneFromFuture(timeWorld,future.id,"warning"),"血泪预警加防且同一来源不能刷取");
assert(E.interveneFromFuture(timeWorld,future.id,"blueprint") && timeWorld.relics.some(x=>x.kind==="待验证蓝图"),"逆传蓝图只解锁研究线索");
const visitor=E.interveneFromFuture(timeWorld,future.id,"visitor","npc_sylva");
assert(timeWorld.characters[visitor.characterIds[0]].futureOrigin===future.id && visitor.summary.includes("拒绝无条件效忠"),"未来故人独立入档且有冲突");
const concurrent=packet41(timeWorld,480);
assert(concurrent.usedTokens<=480 && ["dimensional_war","temporal_paradox"].every(t=>concurrent.slots.some(s=>s.priority==="P0" && s.text.includes("<"+t+">") && s.text.includes("</"+t+">"))),"小预算战时与时空 P0 标签完整共存");
const settledSentence="逆行者放下武器，接受今天的选择。";
E.applyMidgameRebuild(timeWorld,{temporalProgress:{id:timeWorld.temporalParadox.id,action:"settle",evidence:settledSentence}},"正文",false,{recent:settledSentence});
assert(!packet41(timeWorld).packet.includes("<temporal_paradox>") && packet41(timeWorld).packet.includes("<dimensional_war>"),"时空余波落定后独立撤销注入");
const planes=world41();
E.enterPlane(planes,"elemental_rift");
const beforeDays=planes.currentDayTotal;
const gap=E.returnFromPlane(planes,6);
assert(gap.localDays===6 && gap.mainDays===3 && gap.changes.length && planes.currentDayTotal===beforeDays+3 && !E.returnFromPlane(planes,6),"元素界 2:1 时差和国政推演只结算一次");
for(let i=0;i<2;i++){E.enterPlane(planes,"elemental_rift");E.returnFromPlane(planes,1);}
assert(planes.currentDayTotal===beforeDays+4,"分次旅行保留有理数余数");
E.enterPlane(planes,"undead_plane");
assert(E.returnFromPlane(planes,2).mainDays===4,"慢位面 1:2 逆向时差");
const mvTime=world41();
const observe=(day,loc,i)=>E.syncFromMvuStatData(mvTime,{世界:{时间:"复兴纪元488年1月"+day+"日",当前地点:loc},主角:{登神长阶:{神国:{名称:"暮海"}}}},i,"fp"+i);
observe(1,"珍珠湾",1);observe(2,"暮海神国",2);
E.appendPolityHistory(mvTime,"solentis","商会正式解禁");
observe(5,"珍珠湾",3);observe(5,"珍珠湾",3);
assert(mvTime.lastTimeGap?.mainDays===3 && mvTime.lastTimeGap.localDays===9 && mvTime.lastTimeGap.changes.some(x=>x.includes("商会正式解禁")) && mvTime.currentDayTotal===488*365+4,"神国 3:1 真实 MVU 归来，不重复加钟");
const riftWorld=world41(), leak=E.simulateAuWorldLocally(riftWorld,"au_steam");
riftWorld.branches.push(leak);
for (let i=1;i<=4;i++) {
  const stage=E.setRiftTension(riftWorld,i*25,{planeId:"void_sea",branchId:leak.id});
  assert(stage.stage===i && (i===4 ? riftWorld.dimensionalWar?.branchId===leak.id : leak.seepageLevel===["","whisper","relic","visitor"][i] && packet41(riftWorld).packet.includes(D.RIFT_STAGES[i])),"跨界预警阶段 "+i);
}
const rollback=world41();
const oldWar=E.startDimensionalWar(rollback,"parallel",{settlementId:pearl});
E.syncFromMvuStatData(rollback,{},20,"floor20");
E.trackFloorChanges(rollback,()=>E.applyMidgameRebuild(rollback,{hasMajorChange:false},"自动",false,{recent:"双方签署双界共存和约。"}));
assert(rollback.polities.length===11,"战果随楼写入");
E.syncFromMvuStatData(rollback,{},20,"swiped");
assert(rollback.polities.length===10 && rollback.dimensionalWar.active && lookupCity(rollback,pearl).warZone===oldWar.id && !rollback.chronicle.some(e=>e.crossing==="fusion"),"Swipe 撤回战争、城邦、融合政权和因果节点");
const vigilance=world41();
const narrate=(w,text,patch={hasMajorChange:false})=>E.applyMidgameRebuild(w,patch,"正文增量",false,{recent:text});
const noSignal="港口税册已经签收。";
narrate(vigilance,noSignal,{riftProgress:{planeId:"undead_plane",delta:25,evidence:noSignal}});
assert(!vigilance.rift.stage,"无关证据不抬高张力");
for (const [i,s] of ["裂隙上空天象失真。","城中发现异界遗物。","镜像来客出现在珍珠湾。","天幕撕裂，军团涌入珍珠湾。"].entries()) {
  narrate(vigilance,s,{riftProgress:{planeId:"undead_plane",delta:25,evidence:s}});
  assert(vigilance.rift.stage===i+1,"正文推进预警 "+(i+1));
}
const front=vigilance.dimensionalWar, trace="珍珠湾守军突袭裂隙中枢。";
narrate(vigilance,trace,{warProgress:{warId:"old",action:"raid",evidence:trace}});
narrate(vigilance,"双方签署双界共存和约的提案仍在讨论。裂隙没有被彻底封印。珍珠湾差点失守。");
assert(front.active && front.turn===0 && front.city==="珍珠湾","正文自动开战，过期战报、提案与否定不触发");
narrate(vigilance,trace,{warProgress:{warId:front.id,action:"raid",evidence:trace}});
assert(front.turn===1 && front.breach===64,"对照原句后执行同一套战术");
narrate(vigilance,"我们终于打赢了这场次元战争。");
assert(front.outcome==="victory" && !packet41(vigilance).packet.includes("进犯，"),"正文战胜后撤下战时提示");
const voyager=world41();
voyager.currentLocation="珍珠湾";
E.enterPlane(voyager,"elemental_rift");
assert(E.resolveContextLocation(voyager,"珍珠湾","").activePlane.id==="elemental_rift" && !packet41(voyager).packet.includes("当前落脚城邦/领地：珍珠湾"),"出发地不能抢占异界定位");
const arriving=E.restoreWorld(E.exportWorld(voyager),"travel");
assert(E.returnFromPlane(arriving,8).mainDays===4,"旅途中导出导入仍能正确结算");
for (const breakState of [w=>w.planes[0].rate=[0,1],w=>w.rift.stage=4,w=>w.dimensionalWar={active:true},w=>w.planarTrip={planeId:"missing"}]) {
  const invalid=world41();breakState(invalid);
  let refused=false;try{E.restoreWorld(invalid,"invalid");}catch(_){refused=true;}
  assert(refused,"拒绝损坏的时钟、旅行记录、裂隙或战役导入");
}
const short41=world41();
E.applyMidgameRebuild(short41,{events:[{title:"珍珠湾解禁",summary:"旧港恢复贸易。",polityIds:["solentis"]}]},"追更",false,{ai:true,recent:"珍珠湾今夜解禁，领主重开海关。"});
assert(short41.chronicle.at(-1).summary==="旧港恢复贸易。","短模型原文无额外材料拼接");
assert(!["珍珠湾今夜解禁","索伦蒂斯","脆平和局","据地方旧档"].some(t => short41.chronicle.at(-1).summary.includes(t)),"短详史拒绝同城旧档和无关序章注水");
const salvage41=world41(), cargoLine=E.simulateAuWorldLocally(salvage41,"au_steam");
salvage41.branches.push(cargoLine);
E.ensureBranchPlayable(salvage41,cargoLine);
const cargoId=cargoLine.salvageRelics[0].id;
assert(E.salvageBranchRelic(salvage41,cargoLine.id,cargoId) && salvage41.rift.stage===2 &&
  salvage41.rift.branchId===cargoLine.id && !E.salvageBranchRelic(salvage41,cargoLine.id,cargoId),"旧版打捞联动遗物级预警且不能反复刷取");
for (const event of D.OFFICIAL_PREHISTORY) {
  const w=world41(), outcomes=E.pastOptions(event);
  for (const [i,mode] of ["overwrite","emergence"].entries()) {
    const result=E.rewritePast(w,event.id,mode);
    assert(result?.parentIds.includes(event.id) && result.summary.includes(outcomes[i]) && !E.rewritePast(w,event.id,mode),
      event.id+" 双模式预览、写入与防重复");
  }
}
const far41=world41(), farLine=E.simulateFutureLocally(far41,20);
far41.branches.push(farLine);
const farWar=E.startDimensionalWar(far41,"future",{branchId:farLine.id});
assert(farWar.story.includes("复兴508年") && !farWar.story.includes("十年后大陆沦陷"),"自建未来远征以真实推演年份为准");
assert(["aether-chronicle-latest.js","dist/aether-chronicle.js"].every(f=>fs.readFileSync(path.join(dir,f),"utf8")===bundled),"离线包、版本脚本、最新版和云端入口内容一致");
const local41=world41(), port41=lookupCity(local41,pearl), originalLord=port41.lord, oldGuard=port41.garrison;
local41.currentLocation="珍珠湾";
const otherTown="银帆城议会任命陆宁为新任领主。", troopReport="珍珠湾的守军抵达城门。";
narrate(local41,otherTown+"\n"+troopReport,{settlementUpdates:[
  {polityId:"solentis",settlementId:pearl,lord:"陆宁",evidence:otherTown},
  {polityId:"solentis",settlementId:pearl,garrisonDelta:7,evidence:troopReport}
]});
assert(port41.lord===originalLord && port41.garrison===oldGuard+7,"不同城市的任命分开核验，纯驻军变化也能生效");
narrate(local41,"天幕撕裂，亡灵军涌入铁炉堡。");
assert(local41.dimensionalWar?.city==="铁炉堡","明确的入侵地优先于玩家当前位置");
narrate(local41,"双方签署临时停战和约。");
assert(local41.dimensionalWar.active,"临时停火不永久合并两界");
narrate(local41,"敌军打赢了这场次元战争。");
assert(local41.dimensionalWar.outcome==="defeat","敌军获胜触发本方沦陷");
// 验证建档容错拆包（外层 data/archive + chronicle 别名不再误报「缺少 events」）与合理放宽输入不二次暗砍
const unwrapW = world41();
const wrappedRes = E.applyMidgameRebuild(unwrapW, { data: { chronicle: [{ year: 488, title: "外层包壳容错建档事件", summary: "模型把结果包在 data.chronicle 里也能无损建档入树。" }] } }, "容错拆包测试");
assert(wrappedRes.applied && unwrapW.chronicle.some(e => e.title === "外层包壳容错建档事件"), "建档容错拆包支持 data/chronicle 包装，杜绝误报缺少 events");
const bigSrc = E.archiveSources({}, "正文内容".repeat(12000), "", "粘贴记忆".repeat(15000), "龙血表".repeat(12000), "世界书词条".repeat(18000));
assert(bigSrc.recent.length > 40000 && bigSrc.pasted.length > 50000 && bigSrc.worldbook.length > 60000, "合理放宽输入限制，大段正文/粘贴/世界书不再被 2万/3.2万 硬截断");
const bigPrompt = E.buildArchivePrompts(world41(), bigSrc, { fullRebuild: true });
assert(bigPrompt.userPrompt.indexOf("核心主源 · 近期完整 AI 正文") < bigPrompt.userPrompt.indexOf("背景设定校准参考 · 世界书"), "首次建档将玩家亲历正文置于世界书校准参考之前，杜绝输入输出跑偏");
// 验证 v5.0.0 精确到天的同一年编年史排序 + 长篇详史不截断！
const dayW = world41();
const richSummary = "复兴488年夏末，珍珠湾深蓝拍卖会夜宴中，各方势力围绕古精灵星冕密钥展开激烈交锋。".repeat(12); // ~480字
E.applyMidgameRebuild(dayW, {
  events: [
    { year: 488, month: 8, day: 20, dateLabel: "复兴纪元 488 年 · 8月20日", title: "八月雾潮夜战", summary: richSummary },
    { year: 488, month: 3, day: 5, dateLabel: "复兴纪元 488 年 · 3月5日", title: "三月珍珠湾初遇", summary: richSummary },
    { year: 488, dateLabel: "复兴纪元 488 年 · 6月14日", title: "六月深蓝拍卖会", summary: richSummary },
    { year: 488, month: 6, day: 2, dateLabel: "复兴纪元 488 年 · 6月2日", title: "六月初二暗桩现形", summary: richSummary }
  ]
}, "同一年精确到天测试", false, { ai: true });
const y488 = dayW.chronicle.filter(e => e.year === 488).map(e => e.title);
assert(y488[0].includes("旧英雄谢幕") && y488[1] === "三月珍珠湾初遇" && y488[2] === "六月初二暗桩现形" && y488[3] === "六月深蓝拍卖会" && y488[4] === "八月雾潮夜战", `同一年事件必须按原典序章→月→日严格排序，实测=${y488.join(" -> ")}`);
assert(dayW.chronicle.find(e => e.title === "八月雾潮夜战").summary.length >= 450, "模型输出的 480 字详史必须完整保留不被 340 字砍断");
const desc488 = dayW.chronicle.slice().sort((a, b) => E.compareChronicleEvents(a, b, "desc")).filter(e => e.year === 488).map(e => e.title);
assert(desc488[0] === "八月雾潮夜战" && desc488.at(-1).includes("旧英雄谢幕"), "倒序（最新在前）同样精确按天翻转，原典序章排在同年最末");
console.log("[PASS] 9. v5.0.0 全托管、次元战争、时空双向干涉、建档拆包、精确到天排序与充裕详史篇幅全通过");

// 10. 在原典、旧档、跨国改制与真实打包桥接层上检查 v5.0 的隔离边界。
const country = (w,id) => w.polities.find(p => p.id === id);
const republic = world41(), court = country(republic,"lusentia");
const charter = "每座港城各推举一名席官，任满三年即回乡复命。";
court.leadersLocked = true;
republic.characters.speaker = {id:"speaker", name:"莱恩", polityId:"augustum", present:true, objectiveProfile:"旧日军医，守护伤者。"};
E.applyMidgameRebuild(republic,{polityChanges:[{id:court.id,newName:"长昼自由联邦",newRegime:"城邦合议制",customLore:charter,
  leaders:[{name:"莱恩",title:"轮值席官",note:"守诺".repeat(60)}],powerDistribution:[{faction:"席官团",share:100,stance:"自治".repeat(55)}]}]});
assert(court.lifecycle==="reformed" && court.leaders[0].name==="莱恩" && court.settlements[0].lord==="莱恩", "跨国新领导人可接替锁定的双王并接管首都");
assert(court.leaders[0].note.length===120 && court.powerDistribution[0].stance.length===110,"领导人注释和执政立场保留长文");
const oldLore = "[世界书·开局 / [势力][精灵王庭]总览]\n统治者: 艾尔瑞安\n首都: 虚构旧城\n" + "旧档有一份精灵商队的契书。".repeat(130);
E.extractPolityWorldbookProfiles(republic,oldLore);
E.sanitizeWorldData(republic);
assert(court.worldbookLore.length>560 && court.worldbookLore.length<=2400 && court.leaders[0].name==="莱恩" &&
  !court.locations.includes("虚构旧城") && court.customLore===charter,"长篇世界书归旧档，不覆盖现世主政者、制度及辖地");
E.applyMidgameRebuild(republic,{polityChanges:[{id:court.id,manual:true,customLore:"过时的王权制度",leaders:D.INITIAL_POLITIES.find(p=>p.id===court.id).leaders}]});
assert(court.leaders[0].name==="莱恩" && court.customLore===charter && court.settlements[0].lord==="莱恩","模型不能伪造手动编辑恢复旧王与旧制度");
const newNation = E.addCustomPolity(republic,{name:"西汐港盟",customLore:"雾税由渡船会保管。",leaders:[{name:"棠舟",title:"会首"}]});
E.extractPolityWorldbookProfiles(republic,"[世界书·开局 / 西汐港盟]\n统治者: 旧会首\n旧港曾交由旧会首治理。");
assert(newNation.lifecycle==="active" && newNation.leaders[0].name==="棠舟","原创国家领导人保留");
const past = country(republic,"solentis"), oldCount = past.settlements.length;
E.markPolityFallen(republic,past.id,{fallenYear:491,successorName:newNation.name,fallenNote:"议会交还王印。",transferSettlementsTo:newNation.id});
assert(past.lifecycle==="fallen" && past.fallenYear===491 && past.successorId===newNation.id &&
  past.changed && !past.settlements.length && newNation.settlements.length===oldCount && newNation.settlements[0].lord==="棠舟","归档及移交城邦，首都旧主退场");
E.sanitizeWorldData(republic);
assert(!past.settlements.length && E.resolveActiveSettlement(republic,"珍珠湾").polity===newNation && !E.activePolities(republic).includes(past),"消亡旧朝不自动复建或重复持有城邦");
assert(!E.applyDiplomacyAction(republic,past.id,court.id,"war") && !E.simulateFactionConflictLocally(republic,court.id,past.id),"亡国退出外交及战争目标");
const emptyTurn = E.applyWorldPoliticsTurn(republic,{actions:[{fromId:past.id,toId:court.id,headline:"错误复辟",patchA:{lifecycle:"active"}}]});
assert(!emptyTurn && past.lifecycle==="fallen","季报无法复活旧朝");
const stamp="复兴纪元 488 年 · 7月8日", fragment="7月8日，精灵王庭凤羽派统率十", full=fragment+"艘轻舟驶入内港。"+"渡船会接收税册后，逐页复核旧账。".repeat(23);
E.applyMidgameRebuild(republic,{events:[{title:"轻舟入港",year:488,dateLabel:stamp,summary:full,polityIds:[court.id]}]},"亲历",false,{ai:true});
assert(court.historyChain.at(-1)===stamp+"：轻舟入港："+full && full.length>90,"按完整日期入史，超过九十字保留原文");
court.historyChain.push("复兴488年：轻舟入港："+fragment,"复兴488年：同港另一件事："+fragment,"复兴488年：轻舟入港：手写版本");
E.sanitizeWorldData(republic);
assert(court.historyChain.at(-3)===stamp+"：轻舟入港："+full && court.historyChain.at(-2).endsWith(fragment) &&
  court.historyChain.at(-1).endsWith("手写版本"), "旧档同标题、同前缀逐字补全，保留不同标题和手写异文");
const clean = world41(), port = country(clean,"solentis"), changeCity=lookupCity(clean,pearl), rumor="税册交由公会复核。".repeat(22);
E.applyMidgameRebuild(clean,{settlementUpdates:[{settlementId:pearl,polityId:port.id,rumor,orderDelta:5,evidence:"珍珠湾重开税关。"}]},"本地",false,{recent:"珍珠湾重开税关。"});
assert(changeCity.rumor===rumor && port.historyChain.at(-1).includes(rumor) && !port.historyChain.at(-1).includes(changeCity.lord),"非易主的长传闻不拼领主");
assert(E.archiveNarrative(clean,{title:"启航",summary:"珍珠湾启航。",loreAnchor:"旧档"},"王庭参战。",[])==="珍珠湾启航。" &&
  E.archiveNarrative({summary:"异动",aftermath:"次日收市。"})==="异动。次日收市。","短事件只能衔接自身余波");
assert(E.clipClean("原文",2)==="原文" && E.clipClean("123456。第九天的信",10)==="123456。" &&
  E.clipClean("没有标点的一整段话",6)==="没有标点的…" && E.archiveNarrative({summary:"甲".repeat(1600)}).length===1400,"句末、回退省略号及上限生效");
const legacyShift=world41(), legacyCourt=country(legacyShift,"lusentia");
delete legacyCourt.lifecycle;
Object.assign(legacyCourt,{changed:true,name:"群岛议会",regime:"议政制"});
E.sanitizeWorldData(legacyShift);
assert(legacyCourt.lifecycle==="reformed" && legacyCourt.leaders.length===0 &&
  legacyCourt.settlements[0].lord==="新政权过渡执政官" && !E.compileWorldbookPromptBundle(legacyShift).polities.lusentia.text.includes("凤凰王"),
  "v4 遗留的原典领导班子和开局历史不会被当成新政权现状");
const oldCapital=legacyCourt.settlements[0].name, longSpecialty="沿河各坊轮流负责来船检疫。".repeat(14);
assert(E.mergePolitySettlements(legacyShift,legacyCourt.id,[{name:oldCapital,lord:"凤凰王艾尔瑞安"},{name:"旧港",lord:"凤凰王艾尔瑞安"},
  {name:"北渡口",lord:"漕运官",specialty:longSpecialty}])===1 && legacyCourt.settlements[0].lord==="新政权过渡执政官" &&
  legacyCourt.settlements.at(-1).specialty===longSpecialty,"方志扩充不能改写在册城邦、扶回旧主或截断特色");
const otherText="新政权过渡执政官在北渡口清点货物。";
legacyShift.currentLocation="外海";
assert(!E.compileWorldbookPromptBundle(legacyShift,{recentUserText:otherText}).overview.includes("此地为"),"远方提及的城镇不能冒充落脚点");
const datedWorld=world41();
E.appendPolityHistory(datedWorld,"lusentia","港税减半。",stamp);
assert(country(datedWorld,"lusentia").historyChain.every(h=>h.startsWith("复兴纪元 488 年")) &&
  country(datedWorld,"lusentia").historyChain.at(-1)===stamp+"：港税减半。","原典和新国史使用同一纪年格式");
const dynasty = world41();
E.applyMidgameRebuild(dynasty,{polityChanges:[
  {id:"augustum",extinct:true,replacedBy:"曙光议会",transferSettlementsTo:"dawn"},
  {id:"dawn",newName:"曙光议会",newRegime:"公议制",leaders:[{name:"云棠"}]},
  {id:"lusentia",lifecycle:"fallen",fallenNote:"王庭解散。"},
  {id:"karash",newStatus:"已被曙光议会取代"},
  {id:"sahra",newStatus:"尚未覆灭"},
  {id:"berens",newStatus:"已解体"},
  {id:"norsgard",newName:"北地议会",newStatus:"原地更名，国祚延续"}
]});
assert(country(dynasty,"dawn").settlements.some(s=>s.id==="set_aug_capital" && s.lord==="云棠") &&
  country(dynasty,"augustum").successorId==="dawn","同批后登记的新国家也可接收旧朝城邦");
assert(country(dynasty,"lusentia").settlements[0].lord==="旧政权旧主（已退场）" && country(dynasty,"karash").successorName==="曙光议会" &&
  country(dynasty,"berens").lifecycle==="fallen" && country(dynasty,"sahra").lifecycle==="active" &&
  country(dynasty,"norsgard").lifecycle==="reformed","明示覆灭、状态推断、否定及自续分开处理");
const bundle5 = E.compileWorldbookPromptBundle(republic);
assert(Object.keys(bundle5).sort().join()==="characters,flatFallback,mvuPlot,mvuUpdate,overview,polities,temporal" && !bundle5.polities[past.id] &&
  bundle5.temporal==="" && bundle5.overview.includes("已覆灭政权") && bundle5.overview.includes(newNation.name) && bundle5.overview.includes("严禁") &&
  !bundle5.overview.includes("异线渗漏") && !bundle5.overview.includes("时空异动"), "世界书合法结构，已覆灭政权只作历史，无未激活时空项");
assert(bundle5.polities[court.id].text.includes(charter) && !bundle5.polities[court.id].text.includes("凤凰王") &&
  bundle5.polities[newNation.id].text.includes(newNation.customLore) && bundle5.flatFallback.includes(newNation.customLore) &&
  bundle5.polities[newNation.id].keys.includes("珍珠湾") && bundle5.characters.speaker.keys[0]==="莱恩","现世制度、城邦触发词与人物绿灯");
for(let i=0;i<24;i++) republic.characters["c"+i]={id:"c"+i,name:"旅人"+i,objectiveProfile:"记录渡船班次。"};
republic.characters.empty={id:"empty",name:"仅有姓名"};
const limited=E.compileWorldbookPromptBundle(republic);
assert(Object.keys(limited.characters).length===18 && limited.characters.speaker && !limited.characters.empty,"人物精选上限与在场优先");
const recent5="港灯熄灭时，玩家把账册交给了云棠。";
const calls5=[E.buildArchivePrompts(republic,E.archiveSources({},recent5)),E.buildNationStoryPrompts(republic,court.id,"","",recent5),
  E.buildWorldPoliticsPrompts(republic,"",recent5),E.buildWorldQuestPrompts(republic,"","",recent5),E.buildNpcUndercurrentsPrompts(republic,"",recent5),
  E.buildPolitySettlementsPrompts(republic,court,"",recent5),E.buildExpandEventPrompts(republic,republic.chronicle.at(-1),"",recent5),
  E.buildIfOrFuturePrompts(republic,"if","雾税免征",490,"",recent5),E.buildBrainstormIfPrompts(republic,"speaker","",recent5),
  E.buildDeepRelationsPrompts(republic,"",recent5)];
assert(calls5.every(x=>[recent5,newNation.customLore,"轻舟入港","已覆灭政权",charter].every(k=>x.userPrompt.includes(k))),"十个生成入口携带近期正文、亲历国史、原创制度与覆灭政权禁令");
E.restorePolityActive(republic,past.id);
E.sanitizeWorldData(republic);
assert(past.lifecycle==="active" && !past.settlements.length && !past.leaders.length && !past.successorId &&
  E.compileWorldbookPromptBundle(republic).polities[past.id],"复国后重新入列，不夺回已移交城邦或擅立旧王");

const branded = "[虚海纪年仪]";
function host5({prefs={},ejs=true,primary=true,seed,extra}={}) {
  const book0 = [{uid:41,name:"[原典]海港",enabled:true,content:"每到冬天，潮水就会涌上港务厅前的石阶。",extra:{memo:1}},
    {uid:57,name:"国策档案-别家",enabled:true,content:"禁止进入编年正文的占位测试文字。".repeat(4)}];
  const state = { book: [...book0], orig:JSON.stringify(book0), floors:new Map(), injected:new Map(), busy:false, edits:0 };
  const host = mockTavern({autoCheckUpdate:false,...prefs},true,()=>{},({helper,chat,win,writes,start,store})=>{
    const data = i => state.floors.get(i) || {stat_data:Object.freeze({世界:{当前地点:"珍珠湾"},主角:{姓名:"晏澄"}}),neighbor:{keep:"原值"}};
    const stat = opts => opts.type==="message" ? data(opts.message_id) : {};
    Object.assign(helper,{
      Mvu:{getMvuData:stat,events:{VARIABLE_UPDATE_STARTED:"mvu_start",VARIABLE_UPDATE_ENDED:"mvu_end"},isDuringExtraAnalysis:()=>state.busy},
      getVariables:stat,
      updateVariablesWith:(fn,opt)=>{
        const prev = stat(opt), next=fn(prev);
        const sameStat = prev.stat_data===next.stat_data || (
          prev.stat_data && next.stat_data &&
          prev.stat_data.世界===next.stat_data.世界 && prev.stat_data.主角===next.stat_data.主角 &&
          Object.keys(next.stat_data).every(k => k==="事件" || next.stat_data[k]===prev.stat_data[k]) &&
          Object.keys(next.stat_data.事件||{}).every(k => k==="虚海纪年" || k==="虚海纪年任务" || next.stat_data.事件[k]===prev.stat_data.事件?.[k])
        );
        assert(opt.type==="message" && sameStat && prev.neighbor===next.neighbor,"变量写入只替换顶层专属键或隔离的 stat_data.事件.虚海纪年* 节点");
        writes.push([opt.message_id,next]);state.floors.set(opt.message_id,next);return next;
      },
      getCharWorldbookNames:()=>({primary:primary?"主书":null,additional:["副书"]}),
      getChatWorldbookName:()=>"聊天专书",
      getGlobalWorldbookNames:()=>[],
      getWorldbook:async name=>name==="主书"?state.book:[],
      updateWorldbookWith:async (name,fn)=>{
        assert(name==="主书","只能修改当前角色主书");
        state.edits++;state.book=await fn(state.book);
        return state.book;
      },
      injectPrompts:items=>items.forEach(p=>state.injected.set(p.id,p.content)),
      uninjectPrompts:ids=>ids.forEach(id=>state.injected.delete(id))
    });
    if(ejs) helper.EjsTemplate={getFeatures:()=>({enabled:true,generate_enabled:true})};
    if(seed) seed({state,chat,start,store,data,helper,win});
    if(extra) extra({state,chat,helper});
  });
  return {...host,state};
}
const injectedArchive=(world)=>({world,prompt:E.compileWorldbookPromptBundle(world),version:"5.0.0",updatedAt:123});
const host5a=host5({prefs:{retentionFloors:3},seed:({state,chat,start,data})=>{
  chat.push({is_user:true,mes:"过桥"},{is_user:false,mes:"港灯熄灭了。"},{is_user:true,mes:"停下"});
  const first=E.deepClone(start);first.currentEraName="灯火历";
  first.characters.core={id:"core",name:"舟子",objectiveProfile:"专司渡运。",present:true};
  E.markPolityFallen(first,"lusentia",{successorName:"旧海联社"});
  state.floors.set(0,{...data(0),aether_chronicle:injectedArchive(start)});
  state.floors.set(3,{...data(3),aether_chronicle:injectedArchive(first)});
}});
const rawChat=JSON.stringify(host5a.chat);
await host5a.flush();
const h5=host5a.state;
assert(JSON.stringify(host5a.chat)===rawChat && host5a.saved().currentEraName==="灯火历" && !host5a.calls.length && h5.floors.get(3).aether_chronicle.version==="5.0.0" &&
  !h5.floors.get(0).aether_chronicle && !h5.floors.has(4),"用户刚发言时回看最近 AI 镜像，楼数裁剪且不在启动请求模型");
const externalBook=()=>JSON.stringify(h5.book.filter(e=>!e.name.startsWith(branded)));
assert(externalBook()===h5.orig && h5.book.filter(e=>e.name.startsWith(branded+"政权·")).length===9 &&
  h5.book.some(e=>e.name===branded+"人物·舟子") && !h5.injected.size,"主书仅维护独立前缀，保留原条目及顺序，成功后不双注入");
const overviewEntry=h5.book.find(e=>e.name===branded+"现世概况与法则"), personEntry=h5.book.find(e=>e.name===branded+"人物·舟子");
const evaluateEntry=(entry,win)=>vm.runInNewContext(entry.content.slice(3,-2),{window:win});
assert(overviewEntry.strategy.type==="constant" && overviewEntry.position.order>=99700 &&
  personEntry.strategy.type==="selective" && personEntry.recursion.prevent_incoming && personEntry.recursion.prevent_outgoing &&
  personEntry.position.type==="after_character_definition" && personEntry.position.depth===4 &&
  evaluateEntry(overviewEntry,host5a.win).includes("灯火历") && evaluateEntry(personEntry,host5a.win).includes("专司渡运") &&
  evaluateEntry(overviewEntry,{})==="" && evaluateEntry(personEntry,{__aetherChronicleArchive:()=>({})})==="","蓝绿灯策略，动态模板有数据才输出，禁用和空数据静默");
const oldMirror=h5.floors.get(3).aether_chronicle;
const after={stat_data:Object.freeze({字段:"封存"})};
host5a.emit("mvu_start");
host5a.emit("mvu_end",after,{aether_chronicle:oldMirror});
await host5a.flush();
assert(after.aether_chronicle===oldMirror && Object.keys(after.stat_data).join()==="字段","MVU 结束时仅护航顶层镜像");
host5a.change("polityTrigger","constant");host5a.click("char-entries");await host5a.flush();
assert(h5.book.filter(e=>e.name.startsWith(branded+"政权·")).every(e=>e.strategy.type==="constant") &&
  !h5.book.some(e=>e.name.startsWith(branded+"人物·")) && externalBook()===h5.orig,"切蓝灯并清除重点人物绿灯");
host5a.chat.splice(2);
const oldWorld=world41();oldWorld.currentEraName="删楼还原";
h5.floors.set(1,{...h5.floors.get(3),aether_chronicle:injectedArchive(oldWorld)});
host5a.emit("message_deleted");await host5a.flush();
assert(host5a.saved().currentEraName==="删楼还原" && h5.book.filter(e=>e.name.startsWith(branded+"政权·")).length===10,"删楼恢复对应快照及国家条目");
oldWorld.currentEraName="侧滑还原";
host5a.chat[1].swipe_id=1;
h5.floors.set(1,{...h5.floors.get(1),aether_chronicle:injectedArchive(oldWorld)});
host5a.emit("message_swiped");await host5a.flush();
assert(host5a.saved().currentEraName==="侧滑还原" && !host5a.calls.length,"Swipe 使用当前选项镜像且不调用模型");
const editedChat=JSON.stringify(host5a.chat);
host5a.change("promptMode","inject");await host5a.flush();
assert(h5.book.length===2 && externalBook()===h5.orig && !h5.floors.get(1).aether_chronicle && h5.injected.size===1 &&
  JSON.stringify(host5a.chat)===editedChat && evaluateEntry(overviewEntry,host5a.win)==="","切纯内存立即撤下模板与当前聊天镜像，正文零改动");
host5a.change("promptMode","worldbook");await host5a.flush();
assert(h5.book.length>2 && !h5.injected.size,"可恢复主书模式");
host5a.win.localStorage.setItem("aether_chronicle_loader_cache","缓存");
host5a.win.localStorage.setItem("neighbor","保留");
host5a.click("purge-all");host5a.click("accept");await host5a.flush();
assert(h5.book.length===2 && externalBook()===h5.orig && !h5.floors.get(1).aether_chronicle && !h5.injected.size &&
  host5a.win.localStorage.length===1 && host5a.win.localStorage.getItem("neighbor")==="保留" && !host5a.win.__aetherChronicleOpen &&
  JSON.stringify(host5a.chat)===editedChat,"彻底清理后没有重新写入或影响其他存储");
for(const config of [{ejs:false},{primary:false},{prefs:{promptMode:"inject"}}]){
  const fallback=host5(config);await fallback.flush();
  assert(fallback.state.injected.size===1 && !fallback.state.edits && (config.prefs ? !fallback.writes.length : fallback.writes.length>0),
    "不满足主书条件时自动单路内存反哺，显式纯内存跳过楼层写入");
  fallback.win.__aetherChronicleDispose();
}
let pagesRead=0;
const manyFloors=host5({seed:({chat,data,helper,state,start})=>{
  while(chat.length<164) chat.push({is_user:chat.length%2===0,mes:"继续记录第"+chat.length+"楼"});
  for (const id of [1,63,65,129,147,149,161]) state.floors.set(id,{...data(id),aether_chronicle:injectedArchive(start)});
  helper.getChatMessages=range=>{
    const [lo,hi]=String(range).split("-").map(Number);pagesRead++;
    return chat.slice(lo,(hi??lo)+1).map((m,i)=>({...m,message_id:lo+i,swipe_id:0,swipes_data:[data(lo+i)]}));
  };
}});
await manyFloors.flush();
assert([1,63,65,129,147,149].every(i=>!manyFloors.state.floors.get(i).aether_chronicle) &&
  [161,163].every(i=>manyFloors.state.floors.get(i).aether_chronicle) && pagesRead<16,
  "长聊天按区段清理过期楼层，默认保留最新 AI 楼及之前 6 楼范围内的瘦身快照");
manyFloors.change("promptMode","inject");await manyFloors.flush();
assert([...manyFloors.state.floors.values()].every(data=>!data.aether_chronicle && data.neighbor.keep==="原值"),"跨区段清理仍只移除顶层镜像");
manyFloors.win.__aetherChronicleDispose();
const muted5=host5({prefs:{tokenBudget:0}});
await muted5.flush();
assert(muted5.state.floors.get(1)?.aether_chronicle?.world && !muted5.state.edits && !muted5.state.injected.size,"关闭反哺时仍能保存最新楼层快照");
muted5.click("budget-preset","3500");await muted5.flush();
assert(muted5.state.book.length>2 && !muted5.state.injected.size,"恢复预算后启用主书并撤销临时注入");
muted5.helper.EjsTemplate.getFeatures=()=>({enabled:false});
muted5.turn("港务厅的灯亮了。");await muted5.flush();
assert(muted5.state.injected.size===1 && JSON.stringify(muted5.state.book)===muted5.state.orig,"EJS 停用时移除失去解析能力的旧模板并退回内存");
muted5.win.__aetherChronicleDispose();
const waitLoad=host5({seed:({state,data,start})=>{
  state.busy=true;
  const prev=JSON.parse(JSON.stringify(start));prev.currentEraName="潮初纪";
  state.floors.set(1,{...data(1),aether_chronicle:injectedArchive(prev)});
}});
await waitLoad.tick();
assert(!waitLoad.writes.length && !waitLoad.calls.length,"启动遇到额外分析，先等待，禁止把本地缓存覆盖到楼层");
waitLoad.state.busy=false;await waitLoad.flush();
assert(waitLoad.saved().currentEraName==="潮初纪" && waitLoad.state.floors.get(1).aether_chronicle.world.currentEraName==="潮初纪","分析结束后优先恢复对应楼层");
waitLoad.win.__aetherChronicleDispose();
let removedSwipes=0;
const swipePurge=host5({seed:({state,helper,data,start})=>{
  const inactive={...data(1),aether_chronicle:injectedArchive(start)};
  helper.getChatMessages=id=>id===1?[{message_id:1,swipe_id:0,swipes_data:[data(1),inactive]}]:[];
  helper.setChatMessages=async (patches,opts)=>{
    const patch=patches[0];
    assert(patches.length===1 && Object.keys(patch).sort().join()==="message_id,swipes_data" && patch.message_id===1 && opts.refresh==="none" &&
      patch.swipes_data.every(s=>!s.aether_chronicle) && patch.swipes_data[1].stat_data===inactive.stat_data &&
      patch.swipes_data[1].neighbor===inactive.neighbor,"清理侧滑只提交变量，不修改楼层文字、选项或邻居");
    state.floors.set(1,patch.swipes_data[0]);removedSwipes++;
  };
}});
await swipePurge.flush();swipePurge.change("promptMode","inject");await swipePurge.flush();
assert(removedSwipes===1 && !swipePurge.state.floors.get(1).aether_chronicle,"当前与未选中的快照同时清除");
swipePurge.win.__aetherChronicleDispose();
const busy5=host5();await busy5.flush();
const oldWrites=busy5.writes.length;
busy5.emit("mvu_start");
busy5.turn(newLordProof);
await busy5.tick();
assert(!busy5.calls.length && busy5.writes.length===oldWrites,"MVU 开始时不启动生成与写入");
busy5.state.busy=true;
busy5.emit("mvu_end",{},{});await busy5.tick();await busy5.tick();
assert(!busy5.calls.length && busy5.writes.length===oldWrites,"更新结束之后的额外分析仍会阻止自动追更");
busy5.state.busy=false;
await busy5.flush();
assert(busy5.calls.length===1 && busy5.saved().chronicle.some(e=>e.title==="潮汐换旗") &&
  !busy5.calls[0].ordered_prompts[1].content.includes("禁止进入编年正文的占位测试文字") &&
  !busy5.calls[0].ordered_prompts[1].content.includes("__aetherChronicleArchive"),"落盘后自动恢复一次，排除自身与其他扩展世界书回音");
const badManual=mockTavern();await badManual.flush();
badManual.helper.generateRaw=async opt=>{
  badManual.calls.push(opt);
  return badManual.calls.length===1 ? '{"events":[{"title":"未完成","summary":"缺半截' : JSON.stringify(hostReply);
};
badManual.click("rebuild");await badManual.flush();
assert(badManual.calls.length===2 && badManual.calls[1].ordered_prompts[1].content.includes("回复可能被截断") &&
  !badManual.saved().chronicle.some(e=>e.title==="未完成") && badManual.saved().chronicle.filter(e=>e.title==="潮汐换旗").length===1,
  "手动重读也只纠正一次，截断的前一次回复不落库");
const correcting=mockTavern();
correcting.helper.generateRaw=async opt=>{
  correcting.calls.push(opt);
  return correcting.calls.length===1 ? '{"events":[{"summary":"残缺事件"}]}' : JSON.stringify(hostReply);
};
correcting.turn(newLordProof);await correcting.flush();
assert(correcting.calls.length===2 && correcting.calls[1].ordered_prompts[1].content.includes("events[0]") &&
  correcting.saved().chronicle.filter(e=>e.title==="潮汐换旗").length===1,"结构错误精确反馈给第二次调用且只入史一次");
assert(!/(\.stat_data|\[['"]stat_data['"]\])(?:\??\.\w+|\[[^\]]+\])*\s*=(?!=)|delete\s+[\w.]+\.stat_data|(?:window|hostWin)\.(?:fetch|Mvu|ChatCompletionService)\s*=(?!=)|\.(?:mes|message)\s*=(?!=)|\.qa_event_hooks\s*=/.test(bundled),
  "无原卡变量、其他插件、聊天正文或全局服务覆写");
console.log("[PASS] 10. 政权生命周期、真实国史、现世上下文、动态世界书、楼层独立镜像、MVU 礼让、重试与清理");

// ===== 11. 人物国籍迁籍、过去/未来时空宿敌（含正常历史走向+变异原因）、精确到天分支、动态时空世界书与克制正文微卡 =====
const w11 = world41();
const freeFed = E.addCustomPolity(w11, { id: "free_fed", name: "阿斯塔利亚自由联邦", regime: "多族裔联邦议会", status: "新兴稳固", customLore: "以自由契约与多族裔共议立国。" });
w11.characters.citizen1 = { id: "citizen1", name: "薇尔丹·澜星", polityId: "lusentia", relationToPlayer: "可靠盟友", currentHistoricalTitle: "白焰港防卫官", objectiveProfile: "守护平民。", present: true };
w11.characters.loyalist1 = { id: "loyalist1", name: "星冕巨舟·曦凤裁决", polityId: "lusentia", relationToPlayer: "敌对宿敌", currentHistoricalTitle: "精灵王庭直辖遗产", objectiveProfile: "忠于旧王庭。", present: false };
E.markPolityFallen(w11, "lusentia", { successorId: freeFed.id, fallenNote: "旧王庭和平让位于自由联邦。", transferSettlementsTo: freeFed.id, migrateCharacters: true });
assert(w11.characters.citizen1.polityId === freeFed.id && w11.characters.citizen1.originPolityName.includes("精灵王庭"), "亡国自动将非敌对国民迁籍至后继国并保留原籍");
assert(w11.characters.loyalist1.polityId === "" && w11.characters.loyalist1.allegianceNote.includes("流亡旧派"), "亡国自动将敌对旧派标为无所属流亡旧派");
E.updateCharacterNationality(w11, "citizen1", { polityId: "berens", allegianceNote: "外派驻法环联络官" });
assert(w11.characters.citizen1.polityId === "berens" && w11.characters.citizen1.allegianceNote === "外派驻法环联络官", "支持手动修改人物国籍并保留原籍");
const natBundle = E.compileWorldbookPromptBundle(w11);
assert(natBundle.characters.citizen1.text.includes("现属政权（国籍）：伯伦斯法环") && natBundle.characters.citizen1.text.includes("原属渊源："), "人物绿灯世界书正确输出国籍与原籍");
assert(natBundle.temporal === "", "平时无活跃战局与时空宿敌时动态时空条目为空（0 Token）");

// 精确到天分支检验
const futBranch = E.simulateFutureLocally(w11, 8);
const ifBranch = E.simulateIfLocally(w11, "若自由联邦提前与法环签下星海防务公约", w11.chronicle.at(-1));
const auBranch = E.simulateAuWorldLocally(w11, "au_steam");
for (const br of [futBranch, ifBranch, auBranch]) {
  assert(/\d+月\d+日/.test(br.anchorDateLabel) && /\d+月\d+日/.test(br.targetDateLabel), "分支起止日期均精确到具体某月某日");
  assert(br.events.every(ev => /\d+月\d+日/.test(ev.dateLabel) && ev.month >= 1 && ev.day >= 1), "分支内部所有事件节点均精确到天");
}
assert(!futBranch.polityOverrides.lusentia && futBranch.polityOverrides[freeFed.id], "未来推演自动排除已覆灭政权并纳入现存原创政权");
const ivPatch = E.interveneBranchLocally(w11, ifBranch, "公开星海航道共治宪章", "hope");
E.applyIfIntervention(w11, ifBranch, ivPatch, "公开星海航道共治宪章");
assert(ifBranch.events.every(ev => /\d+月\d+日/.test(ev.dateLabel)), "分支因果干预推进的新事件同样精确到天");

// 过去与未来时空来敌（正常历史走向 + 导致历史变异的原因 + 精确到天 + 动态世界书自动进出 + 归附改籍）
const pastAdv = E.spawnTemporalAdversary(w11, "past", { eventId: "era_inv2", polityId: freeFed.id });
assert(pastAdv.origin === "past" && pastAdv.normalHistory.includes("正常历史走向") && pastAdv.divergenceCause.length > 20 &&
  /\d+月\d+日/.test(pastAdv.originDateLabel) && /\d+月\d+日/.test(pastAdv.divergenceDateLabel) && /\d+月\d+日/.test(pastAdv.arrivalDateLabel),
  "过去来敌完整包含正常历史走向、历史变异原因与三段精确到天日期");
assert(w11.characters[pastAdv.characterId]?.originPolityName.includes("过去时间线"), "过去来敌自动建档进人物列表并标记来源时间线");
const activeAdvBundle = E.compileWorldbookPromptBundle(w11);
assert(pastAdv.encounterStage === "rumor" && activeAdvBundle.overview.includes("地方风声：") && activeAdvBundle.temporal === "" &&
  activeAdvBundle.characters[pastAdv.characterId].text.includes("人物印象：") && activeAdvBundle.characters[pastAdv.characterId].keys.includes(pastAdv.targetCityName) &&
  !activeAdvBundle.characters[pastAdv.characterId].text.includes("正常历史走向") && !activeAdvBundle.characters[pastAdv.characterId].text.includes("时间排异"),
  "新生成的时空来敌默认进入风声潜伏期（1句原生风声+干净绿灯人物词条，不占常驻蓝灯硬拍脸，0系统黑话与剧透）");
E.setAdversaryStage(w11, pastAdv.id, "engaged");
const engagedAdvBundle = E.compileWorldbookPromptBundle(w11);
assert(engagedAdvBundle.temporal.includes("人物印象：") && engagedAdvBundle.temporal.includes("当前动向：") && engagedAdvBundle.temporal.includes(pastAdv.name) &&
  !engagedAdvBundle.temporal.includes("正常历史走向") && !engagedAdvBundle.temporal.includes("旁人不可读心"),
  "升为正面现身后自动激活 [虚海纪年仪]时空异动与战局 且保持纯原生无括号世界书文风");
E.resolveTemporalAdversary(w11, pastAdv.id, "reconciled", { polityId: freeFed.id, note: "阵前对质后认同自由联邦新秩序" });
assert(pastAdv.status === "reconciled" && w11.characters[pastAdv.characterId].polityId === freeFed.id, "说服归附后自动更新国籍至现存政权");
const futAdv = E.spawnTemporalAdversary(w11, "future", { branchId: futBranch.id, polityId: freeFed.id });
assert(futAdv.origin === "future" && futAdv.normalHistory.length > 20 && futAdv.divergenceCause.length > 20 && /\d+月\d+日/.test(futAdv.arrivalDateLabel),
  "未来来敌完整包含所属未来走向、逆流触发原因与精确到天日期");
E.resolveTemporalAdversary(w11, futAdv.id, "defeated");
assert(E.compileWorldbookPromptBundle(w11).temporal === "", "所有时空宿敌落幕后动态时空世界书自动清空（0 Token）");

// 次元战争双界融合结局 + 动态时空世界书 + 克制正文星金微卡与 fillChatInput 验证
let filledText = "", insertedBar = false;
const sendTa = { value: "", focus: () => {}, setSelectionRange: () => {}, dispatchEvent: () => { filledText = sendTa.value; } };
const sendForm = { parentNode: { insertBefore: () => { insertedBar = true; } } };
const warHost = host5({ prefs: { showStoryBar: true }, extra: ({}) => {} });
const origGetById = warHost.win.document.getElementById;
warHost.win.document.getElementById = id => id === "send_textarea" ? sendTa : id === "send_form" ? sendForm : origGetById(id);
warHost.win.Event = class { constructor(t){ this.type = t; } };
await warHost.flush();
assert(!warHost.state.book.some(e => e.name === branded + "时空异动与战局"), "和平期主书不写入时空异动与战局条目");
assert(!warHost.storyBar().innerHTML, "日常和平期正文微卡完全隐身（0 干扰）");
warHost.click("open");
warHost.submit("spawn-adv", { origin: "past", eventId: "era_inv2", polityId: "solentis", useAi: false });
await warHost.flush();
assert(insertedBar && warHost.storyBar().innerHTML.includes("地方风声"), "风声潜伏期正文上方仅呈现克制的地方风声微卡，且不占常驻战局蓝灯");
warHost.storyBar().listeners.click({ stopPropagation: () => {}, target: { closest: () => ({ dataset: { sb: "toggle" } }) } });
assert(warHost.storyBar().innerHTML.includes("当地风声：") && !warHost.storyBar().innerHTML.includes("破局线索"),
  "风声期微卡展开后仅展示当地风声与打听按钮，不向剧内剧透隐藏弱点");
const activeAdvId = warHost.saved().temporalAdversaries[0].id;
warHost.storyBar().listeners.click({ stopPropagation: () => {}, target: { closest: () => ({ dataset: { sb: "fill-adv", id: activeAdvId, mode: "investigate" } }) } });
assert(filledText.includes("打听个究竟") && !filledText.includes("破局线索"),
  "点击打听风声按钮仅填入自然的探索行动供修改，绝不自动发送");
warHost.click("adv-stage", activeAdvId + "|engaged");
await warHost.flush();
assert(warHost.state.book.some(e => e.name === branded + "时空异动与战局"), "升为正面现身后主书自动写入 [虚海纪年仪]时空异动与战局 条目");
warHost.click("adv-resolve", activeAdvId + "|defeated");
await warHost.flush();
assert(!warHost.state.book.some(e => e.name === branded + "时空异动与战局"), "时空来敌击败后主书自动移除 [虚海纪年仪]时空异动与战局 条目（0 Token）");
const wFusion = world41();
const warObj = E.startDimensionalWar(wFusion, "convergence");
assert(warObj?.active && E.compileWorldbookPromptBundle(wFusion).temporal.includes("前线战局"), "开战后激活战局动态条目");
E.resolveDimensionalWar(wFusion, "fusion");
const mergedPol = wFusion.polities.find(p => p.id === warObj.mergedPolityId);
const cmdChar = Object.values(wFusion.characters).find(c => c.name === warObj.commander);
assert(mergedPol?.customLore && cmdChar?.polityId === mergedPol.id && cmdChar.originPolityName.includes("异界降临"), "双界融合新政权生成完整 customLore 并为异界统帅落户国籍");
assert(E.compileWorldbookPromptBundle(wFusion).temporal === "", "战局结束后时空战局动态条目自动清空");
warHost.win.__aetherChronicleDispose();

// 西幻文风校准检查：确保界面与引擎无中式古风词残留
const srcAll = ["src/bootstrap.js", "src/engine.js", "src/ui.js", "src/data_v434.js", "build.mjs"].map(f => fs.readFileSync(f, "utf8")).join("\n");
assert(!/朝局|朝野|朝廷|官差|衙门|商帮|驿报|襄助|枢密重客|受缉忌惮|合纵连横|图穷匕见|通商互市|旧朝遗老|奉旨|圣旨|客栈|店小二|江湖|故国旧朝志|归档旧朝|招安|国玺|设伏围剿/.test(srcAll), "全源码已校准为西幻奥术史诗文风，无中式古风词残留");

// ===== 12. 平行宇宙独立百年史 + 未来中间经过与严密人设推理 + 分支续写 + 严禁把陌生现有角色写成亲戚 =====
const w12 = world41();
w12.characters.player = { id: "player", name: "主角", race: "人类", tier: "二阶", initialSetting: "旅者", currentHistoricalTitle: "旅者", relationToPlayer: "本人", present: true };
w12.characters.weapon = {
  id: "weapon", name: "星冕巨舟·曦凤裁决", race: "魔导兵器", tier: "五阶战略兵器", polityId: "",
  originPolityName: "原精灵王庭", allegianceNote: "原精灵王庭残余旧脉", relationToPlayer: "敌对宿敌",
  mvuFavor: -80, initialSetting: "古代最终战略兵器", currentHistoricalTitle: "古代最终战略兵器", objectiveProfile: "只认旧王庭圣律指令。"
};
w12.characters.shopkeep = {
  id: "shopkeep", name: "佐诺尔·伦", race: "人类", tier: "一阶", polityId: "solentis",
  relationToPlayer: "初遇", mvuFavor: 8, initialSetting: "珍珠湾典当行店主", currentHistoricalTitle: "珍珠湾典当行店主", objectiveProfile: "精明谨慎的市井鉴物手。"
};
// 12A. 未来推演：多阶段中间经过 + 严密人设推理（器灵不乱洗白生子、市井店主不乱升官）
const fut10 = E.simulateFutureLocally(w12, 10);
assert(fut10.events.length >= 5 && fut10.events.every(e => e.summary.length >= 60 && e.causalNote), "10年未来史具备5阶段以上充实中间经过与人设因果依据");
assert(!/共谱新世代|中流砥柱|晋升/.test(fut10.characterFates.weapon) && /非人|魔导造物|旧指令|敌对/.test(fut10.characterFates.weapon), "古代战略兵器按非人器灵与-80敌意推理，绝不乱洗白或乱生子");
assert(!/中流砥柱|晋升/.test(fut10.characterFates.shopkeep) && /市井|本分|生计|营生/.test(fut10.characterFates.shopkeep), "低好感典当行店主按市井本分推理，绝不越阶升官");
// 12B. 平行宇宙 AU 自带百年独立编年史 + IF 分支自带4幕完整后续史 + 一键续写
const steamAu = E.simulateAuWorldLocally(w12, "au_steam");
assert(steamAu.events.length >= 5 && steamAu.events[0].year < 0 && steamAu.events.at(-1).year === w12.currentYear, "异界 AU 拥有跨越百年的完整独立编年史（古史根源→当下现世）");
assert(steamAu.events.every(e => /\d+月\d+日/.test(e.dateLabel) && e.causalNote), "异界 AU 独立史每幕均精确到天并附因果依据");
const ifFull = E.simulateIfLocally(w12, "若自由联邦与索伦蒂斯提前签署免税海运宪章", w12.chronicle.at(-1));
assert(ifFull.events.length >= 4 && ifFull.events.every(e => e.summary.length >= 50), "IF 分支诞生即带 4 幕完整后续历史");
const contPatch = E.continueBranchHistoryLocally(w12, ifFull, 5);
const contRes = E.appendBranchContinuation(w12, ifFull, contPatch);
assert(contRes && contRes.addedCount === 3 && ifFull.events.length >= 7 && ifFull.events.every(e => /\d+月\d+日/.test(e.dateLabel)), "分支一键续写成功追加3幕精确到天后续详史");
// 12C. 防强行拉郎配护栏：阻止 AI 把素不相识的现有角色（佐诺尔·伦）强行写成主角或他人的亲戚！
const genPrompt12 = E.buildHouseGenealogyPrompts(w12, "player", { spanYears: 350 }, "");
assert(genPrompt12.systemPrompt.includes("严禁把当前已出场、原本素不相识") && genPrompt12.userPrompt.includes("佐诺尔·伦"), "百年血谱提示词明确列出无血缘出场角色并严禁拉郎配成亲戚");
const appliedGene = E.applyHouseGenealogy(w12, "player", {
  houseName: "星海旅者氏族",
  spanYears: 350,
  generations: [{ gen: 1, patriarch: "奥德里克", deed: "立族于旧港" }],
  linkedHouses: [
    { targetCharId: "shopkeep", targetHouseName: "伦氏典当世家", relationType: "bloodline", fromGen: 2, label: "失散表亲", detail: "AI 乱编的血缘亲戚" },
    { targetCharId: "", targetHouseName: "佐诺尔·伦氏族", relationType: "marriage", fromGen: 2, label: "联姻", detail: "AI 借名字强行攀亲" },
    { targetCharId: "", targetHouseName: "灰岩旧商盟旁支", relationType: "offshoot", fromGen: 2, label: "历史外迁旁支", detail: "纯原创历史背景氏族" }
  ]
});
assert(appliedGene.linkedHouses.length === 1 && appliedGene.linkedHouses[0].targetHouseName === "灰岩旧商盟旁支", "运行时硬护栏成功拦截 AI 把素不相识的现有角色写成亲戚，仅保留纯原创背景氏族");
const beforeEdges12 = w12.lineageEdges.length;
E.applyFamilyHistories(w12, [{
  characterId: "player",
  name: "主角",
  summary: "开局前独立成长。",
  milestones: ["复兴470年：离乡游历"],
  kinHints: [
    { name: "佐诺尔·伦", kind: "blood", label: "失散胞兄", title: "典当行店主" },
    { name: "艾德温·星陨", kind: "blood", label: "生父", title: "退休星象测绘师" }
  ]
}]);
assert(!w12.lineageEdges.some(e => (e.fromId === "player" && e.toId === "shopkeep") || (e.fromId === "shopkeep" && e.toId === "player")), "开局前家史硬护栏成功阻止把初次见面的现有角色（佐诺尔·伦）写成血亲");
assert(Object.values(w12.characters).some(c => c.name === "艾德温·星陨") && w12.lineageEdges.length === beforeEdges12 + 1, "纯新构想的未出场直系先辈仍可正常写入家史");

console.log("[PASS] 11. 人物国籍迁籍、过去/未来时空宿敌（正常历史走向+变异原因）、精确到天分支、动态时空世界书与西幻文风");
console.log("[PASS] 12. 平行宇宙独立百年史、未来多阶段中间经过与严密人设推理、分支一键续写与防强行攀亲硬护栏");

// ===== 13. 一屏全景分支星图 SVG + 独立联动世界书零触碰原卡主书 + 切他卡自动静默休眠防误启动 =====
const wbStandaloneFile = path.join(dir, `世界书-虚海纪年仪-动态联动书-${curTag}.json`);
const wbStandalone = JSON.parse(fs.readFileSync(wbStandaloneFile, "utf8"));
assert(wbStandalone.name === "【虚海纪年仪】动态现世书" && wbStandalone.entries?.["0"]?.comment === "[虚海纪年仪][卷一·总则]优先级、生态礼让与四条绝对红线" && wbStandalone.entries?.["6"]?.comment === "[虚海纪年仪]现世概况与法则", "配套独立联动世界书 JSON 结构完整（含 6 卷明文规则与 3 条动态槽位）");

// 13A. 全景分支历史星图：同时画出主干 + IF + 二级子分枝 + 未来线 + 异界 AU + 每条分支全部幕次 + 时空逆流弧
const wPano = world41();
const brIf = E.simulateIfLocally(wPano, "若精灵王庭与伯伦斯提前立约", wPano.chronicle.find(e => e.id === "era_488"));
const brSub = E.simulateIfLocally(wPano, "若白焰港爆发二次改制", wPano.chronicle.find(e => e.id === "era_488"), brIf);
const brFut = E.simulateFutureLocally(wPano, 10);
const brAu = E.simulateAuWorldLocally(wPano, "au_steam");
wPano.branches.push(brIf, brSub, brFut, brAu);
E.spawnTemporalAdversary(wPano, "past", { eventId: "era_inv2" });
const V = vm.runInNewContext(fs.readFileSync(path.join(dir, "src/visuals_light.js"), "utf8") + "\nAETHER_VISUALS_MODULE;");
const panoSvg = V.renderChroniclePanoramaSvg(wPano, { fit: true, orientation: "horizontal" });
assert(panoSvg.includes('class="pano-svg fit"') && panoSvg.includes('data-act="chronicle-node"') &&
  panoSvg.includes(`data-act="branch-chapter" data-id="${brIf.id}|3"`) &&
  panoSvg.includes(`data-act="branch-chapter" data-id="${brSub.id}|0"`) &&
  panoSvg.includes(`data-act="branch-chapter" data-id="${brFut.id}|4"`) &&
  panoSvg.includes(`data-act="branch-chapter" data-id="${brAu.id}|4"`) &&
  panoSvg.includes('data-act="if-continue"') && panoSvg.includes("过去逆行"),
  "横屏全景分支星图在同一 SVG 画面内完整展开主干、IF、子分枝、未来、AU 及每条分支的全部幕次与逆流弧");
const panoVert = V.renderChroniclePanoramaSvg(wPano, { fit: true, orientation: "vertical" });
assert(panoVert.includes('class="pano-svg vertical fit"') && panoVert.includes(`data-act="branch-chapter" data-id="${brIf.id}|3"`) &&
  panoVert.includes(`data-act="branch-chapter" data-id="${brFut.id}|4"`),
  "手机竖屏纵向分支星图以大字竖排清晰展开主干与全部分支列");
const panoVertSingle = V.renderChroniclePanoramaSvg(world41(), { fit: true, orientation: "vertical" });
assert(panoVertSingle.includes('viewBox="0 0 360 '), "手机竖屏无分支时 viewBox 精确贴合 360px 屏幕宽度，绝不缩小成蚂蚁字");

// 13B. 独立联动世界书模式：当【虚海纪年仪】动态现世书作为附加世界书绑定时，只写入独立书，原卡主世界书 100% 零改动！
const primaryOrig = [{ uid: 1, name: "[原卡设定]精灵王庭", enabled: true, content: "绝不可被修改的原卡主书条目。" }];
let dedicatedEntries = [{ uid: 0, name: "[虚海纪年仪]现世概况与法则", enabled: true, content: "" }];
const dedicatedHost = mockTavern({ autoCheckUpdate: false }, true, () => {}, ({ helper, st, chat, store }) => {
  const floors = new Map();
  const data = i => floors.get(i) || { stat_data: Object.freeze({ 世界: { 当前地点: "白焰港" } }) };
  const stat = opt => opt.type === "message" ? data(opt.message_id) : {};
  Object.assign(helper, {
    Mvu: { getMvuData: stat, events: { VARIABLE_UPDATE_STARTED: "mvu_start", VARIABLE_UPDATE_ENDED: "mvu_end" }, isDuringExtraAnalysis: () => false },
    getVariables: stat,
    updateVariablesWith: (fn, opt) => { const next = fn(stat(opt)); floors.set(opt.message_id, next); return next; },
    getCharWorldbookNames: () => ({ primary: "命定之诗原卡主书", additional: ["世界书-虚海纪年仪-动态联动书-v5.1.0", "世界书-虚海纪年仪-动态联动书-v5.1.9"] }),
    getChatWorldbookName: () => "",
    getGlobalWorldbookNames: () => [],
    getWorldbook: async name => name === "世界书-虚海纪年仪-动态联动书-v5.1.9" ? dedicatedEntries : primaryOrig,
    updateWorldbookWith: async (name, fn) => {
      assert(name === "世界书-虚海纪年仪-动态联动书-v5.1.9", "多版本独立世界书同时绑定时自动择优锁定最新版，且严禁修改原卡主书，实测目标=" + name);
      dedicatedEntries = await fn(dedicatedEntries);
      return dedicatedEntries;
    },
    injectPrompts: () => {},
    uninjectPrompts: () => {},
    EjsTemplate: { getFeatures: () => ({ enabled: true, generate_enabled: true }) }
  });
});
await dedicatedHost.flush();
assert(dedicatedEntries.some(e => e.name.startsWith("[虚海纪年仪]政权·")) && primaryOrig.length === 1, "独立世界书成功接管动态条目，原卡主世界书保持 0 修改");
dedicatedHost.win.__aetherChronicleDispose();

// 13C. 切到无关角色卡（未绑定独立世界书且非《命定之诗》）自动彻底休眠：0 写入 / 0 注入 / 0 悬浮球！
let foreignWrites = 0, foreignInjects = 0, foreignBookEdits = 0;
const foreignHost = mockTavern({ autoCheckUpdate: false }, false, () => {}, ({ helper, st, store, chat }) => {
  store.delete(E.STORAGE_PREFIX + st.chatId);
  st.chatId = "foreign_campus_chat";
  st.characterId = 0;
  st.characters = [{ name: "现代校园学姐", avatar: "campus.png", description: "普通的现代高中校园日常故事。" }];
  chat.length = 0;
  chat.push({ is_user: false, mes: "放学后的教室里，夕阳照在课桌上。" });
  Object.assign(helper, {
    getCharWorldbookNames: () => ({ primary: "校园日常世界书", additional: [] }),
    getChatWorldbookName: () => "",
    getGlobalWorldbookNames: () => [],
    getWorldbook: async () => [],
    updateWorldbookWith: async () => { foreignBookEdits++; return []; },
    updateVariablesWith: () => { foreignWrites++; },
    injectPrompts: () => { foreignInjects++; },
    uninjectPrompts: () => {}
  });
});
await foreignHost.flush();
assert(foreignWrites === 0 && foreignInjects === 0 && foreignBookEdits === 0 && !foreignHost.calls.length && !foreignHost.html().includes("launch"),
  "切换到无关角色卡时插件自动静默休眠：0 世界书写入、0 楼层写入、0 注入、0 模型调用、隐藏悬浮球");
foreignHost.win.__aetherChronicleDispose();

console.log("[PASS] 13. 一屏全景分支星图 SVG、独立联动世界书零触碰原卡主书与切他卡自动静默休眠防误启动");

// ===== 14. 彻底修复记忆/摘要读取 + 早期楼层地区变更 + 粘贴建档不吞城邦更新 + 自然语境亡国自动归档 =====
const w14 = world41();
const pastedMem = "复兴488年7月8日，精灵王庭旧派已被阿斯塔利亚自由联邦和平取代，卢泰西亚由新任执政官薇尔丹·澜星接管并宣布减税开放港口。";
E.applyMidgameRebuild(w14, {
  events: [{ year: 488, month: 7, day: 8, dateLabel: "复兴纪元 488 年 · 7月8日", title: "阿斯塔利亚自由联邦和平取代精灵王庭", summary: pastedMem, polityIds: ["lusentia"] }],
  polityChanges: [
    { id: "lusentia", newStatus: "旧派王庭已被阿斯塔利亚自由联邦和平取代", fallenNote: "精灵王庭彻底瓦解退出历史舞台" }
  ],
  nationLogs: [
    { polityId: "lusentia", note: "这条发给已覆灭国家的旧日志必须被拦截，不得当作现存政权续写。" }
  ],
  settlementUpdates: [
    { name: "卢泰西亚", status: "自由联邦新都", lord: "薇尔丹·澜星", rumor: "星心广场与弦星区商铺全面恢复烟火气息。" }
  ]
}, "手动补充", false, { recent: "", evidenceCorpus: pastedMem, allowRebuildSettlement: true, ai: true });
const oldElf14 = w14.polities.find(p => p.id === "lusentia");
const newFed14 = w14.polities.find(p => p.name === "阿斯塔利亚自由联邦");
assert(oldElf14.lifecycle === "fallen" && newFed14 && newFed14.lifecycle === "active", "自然语境「已被和平取代」自动标记精灵王庭覆灭并自动建档后继国阿斯塔利亚自由联邦");
assert(newFed14.settlements.some(s => s.name.includes("卢泰西亚") && s.lord === "薇尔丹·澜星" && s.status === "自由联邦新都"), "手动粘贴/重读建档时 recent 为空不再吞掉地区/城邦变更，卢泰西亚正确移交并更新新领主与状态");
assert(!oldElf14.historyChain.some(h => h.includes("必须被拦截")), "已覆灭政权不再接收活跃 nationLogs");

// 14B. 宿主层验证：ACU/记忆总结条目 + 20 楼前的早期地区变迁楼层都能被 syncArchive 完整读入发送给 AI！
let capturedInitPrompt = "";
const memHost = mockTavern({ autoCheckUpdate: false }, false, () => {}, ({ helper, st, chat, store }) => {
  store.delete(E.STORAGE_PREFIX + st.chatId);
  chat.length = 0;
  chat.push({ is_user: true, mes: "开局" });
  chat.push({ is_user: false, mes: "复兴488年7月8日，精灵王庭已被阿斯塔利亚自由联邦和平取代，白焰港正式划归自由联邦自治。" });
  for (let i = 0; i < 20; i++) {
    chat.push({ is_user: true, mes: "日常逛街第" + i + "次" });
    chat.push({ is_user: false, mes: "你在集市买了一杯麦酒，海风温和，今天风平浪静。第" + i + "轮。" });
  }
  const wbWithMem = [
    { uid: 1, name: "[势力][精灵王庭]总览", enabled: true, content: "原典精灵王庭设定背景。" },
    { uid: 99, name: "ACU_剧情总结_政局表格", enabled: true, content: "【最新记忆摘要】精灵王庭已覆灭，由阿斯塔利亚自由联邦取代并接管白焰港与卢泰西亚。" }
  ];
  Object.assign(helper, {
    getCharWorldbookNames: () => ({ primary: "命定之诗主书", additional: [] }),
    getChatWorldbookName: () => "",
    getGlobalWorldbookNames: () => [],
    getWorldbook: async () => wbWithMem,
    generateRaw: async cfg => {
      capturedInitPrompt = cfg.ordered_prompts.map(p => p.content).join("\n");
      return JSON.stringify({
        events: [{ year: 488, month: 7, day: 8, dateLabel: "复兴纪元 488 年 · 7月8日", title: "自由联邦建立", summary: "自由联邦和平取代精灵王庭。" }],
        polityChanges: [{ id: "lusentia", lifecycle: "fallen", successorName: "阿斯塔利亚自由联邦", fallenNote: "旧王庭被自由联邦取代" }]
      });
    }
  });
});
await memHost.flush();
memHost.click("rebuild");
await memHost.flush();
assert(capturedInitPrompt.includes("ACU_剧情总结_政局表格") && capturedInitPrompt.includes("早期正史楼层#1") && capturedInitPrompt.includes("阿斯塔利亚自由联邦"),
  "建档/重读完整读入 ACU 记忆总结与 12 轮前的早期地区变迁楼层，绝不再因只看最后6轮而遗忘历史变更");
assert(memHost.saved().polities.find(p => p.id === "lusentia").lifecycle === "fallen" &&
  memHost.saved().polities.some(p => p.name === "阿斯塔利亚自由联邦" && p.lifecycle === "active"),
  "完整链路同步后已覆灭旧国成功归档、新政权成功激活");
memHost.win.__aetherChronicleDispose();

console.log("[PASS] 14. 记忆摘要与早期楼层回溯、粘贴/重读地区变更生效、自然语境亡国自动归档与跨度标准");

// ===== 15. 未触发绿灯角色词条全量直读（解除 4.2 万暗限、防角色 OOC）+ 多别名绿灯键 + 未来敌人自定义来源时间 =====
const bigEntries = [
  { bookName: "命定主书", title: "塞蕾娜·韦尔", keys: ["塞蕾娜"], constant: false, content: "姓名：塞蕾娜·韦尔\n种族：人类\n生命层级：三阶\n性格：冷峻务实、极度重契约与账目平衡，绝不因情绪冲动做亏本买卖。\n背景设定：索伦蒂斯韦尔本家长房掌权女家主，深蓝议会席位代理，人称海渊算盘。" },
  { bookName: "命定主书", title: "长篇原典地理志", keys: ["地理"], constant: true, content: "地理原典考据。".repeat(4000) }
];
const picked15 = E.selectWorldbookBuckets(bigEntries, { mode: "balanced", charLimit: 300000, focusText: "" });
assert(picked15.text.includes("塞蕾娜·韦尔") && picked15.text.includes("冷峻务实"), "即使正文未提及、未触发绿灯、标题无[角色]标签，也能凭借内容字段识别并直读角色原典设定防 OOC");
assert(picked15.chars > 10000, "selectWorldbookBuckets 不再被旧版 42,000 字暗限截断");
const w15 = world41();
w15.characters.serena = { id: "serena", name: "塞蕾娜·韦尔", race: "人类", tier: "三阶", polityId: "solentis", present: false, initialSetting: "女家主", currentHistoricalTitle: "深蓝议会席位代理" };
const matchedProf = E.extractCharacterWorldbookProfiles(w15, picked15.text);
assert(matchedProf === 1 && w15.characters.serena.worldbookProfile.includes("冷峻务实"), "extractCharacterWorldbookProfiles 自动把未在场角色的世界书设定缓存到角色档案");
const dos15 = E.buildCharacterLoreDossier(w15, ["serena"], picked15.text);
assert(dos15.dossier.includes("世界书原典角色设定(严禁OOC)") && dos15.dossier.includes("海渊算盘"), "人物卷宗直接携带世界书原典角色设定，杜绝未来/IF/剧情推演 OOC");
const wbBundle15 = E.compileWorldbookPromptBundle(w15);
assert(wbBundle15.characters.serena.keys.includes("塞蕾娜·韦尔") && wbBundle15.characters.serena.keys.includes("塞蕾娜"), "人物绿灯世界书自动生成多别名触发词（简称也能精准触发）");

const customFutAdv = E.spawnTemporalAdversary(w15, "future", { futureYear: 620, futureMonth: 11, futureDay: 9, polityId: "solentis" });
assert(customFutAdv.originDateLabel === "复兴纪元 620 年 · 11月9日" && customFutAdv.futureYearsAhead === 132 &&
  customFutAdv.title.includes("复兴620年") && customFutAdv.normalHistory.includes("复兴纪元 620 年 · 11月9日") &&
  w15.characters[customFutAdv.characterId].originPolityName.includes("复兴纪元 620 年 · 11月9日"),
  "未来敌人支持精确指定来自哪一年哪一月哪一天的未来，并在观众层完整保存");
// 15B. 验证 AI 返回日期倒挂（如 620年11月12日 -> 620年8月5日）时引擎自动修正为次年，绝不出现时间倒流！
E.applyTemporalAdversaryAiPatch(w15, customFutAdv, {
  originMonth: 11, originDay: 12, divMonth: 8, divDay: 5,
  rumorHook: "近日索伦蒂斯港外海夜雾里偶有商船回报，称见过浑身缠绕苍银霜气的冷峻剑士。",
  characterSetting: "四阶巅峰苍银剑士，神情冷峻，擅长冰晶魔导剑术与精准布局，战力受限于四阶上限。",
  subjectiveMemory: "在他主观记忆里，仿佛早已与深蓝议会的几位巨头交锋多年，熟知古老港口的旧暗道。",
  actionGoal: "在索伦蒂斯港寻找深蓝议会的星海航道古契并试探各方反应。",
  observableAnomaly: "连续施展高阶冰晶斩击时，其肩后残缺银环会发出刺耳嗡鸣并洒落细碎盐沫。",
  normalHistory: "在复兴620年11月12日的未来变局中，该反派野心受挫。",
  divergenceCause: "次年8月5日，他私下启动禁忌星锚逆行回现世准备先下手为强。",
  weakness: "肩后苍银环承受现世时间排异，连续高强度施法会自行崩裂。"
});
const patchedEv15 = w15.chronicle.find(e => e.id === customFutAdv.eventId);
assert(patchedEv15 && patchedEv15.summary.includes("复兴620年11月12日的未来变局") && !patchedEv15.summary.includes("诸国混战中失势"),
  "AI 编修完成后同步刷新总览编年事件，彻底消除旧占位词打架");
assert(customFutAdv.originDateLabel === "复兴纪元 620 年 · 11月12日" && customFutAdv.divergenceDateLabel === "复兴纪元 621 年 · 8月5日",
  "AI 输出逆流触发日早于所属未来日时，引擎自动推延至次年杜绝日期倒挂，实测=" + customFutAdv.divergenceDateLabel);

console.log("[PASS] 15. 未触发角色原典直读防 OOC、100万字世界书解限、多别名绿灯触发与未来敌人精确来源时间/防倒挂");

// ===== 16. 原生绿灯自然触发（风声潜伏→正面现身）× 去插件味世界书 × 副 API 自动酝酿与滚动认知 × 跨时代信息差 =====
w15.lineageEdges.push({ id: "sec_edge", branchId: "main", fromId: "player", toId: "serena", kind: "bond", label: "商契伙伴", aToB: "合作融洽", bToA: "谨慎试探", secret: "绝对不可提前剧透的密室暗号7749" });
w15.npcUndercurrents.push({ id: "uc_hidden", title: "秘密政变计划", detail: "暗中策动港口政变的未暴露阴谋9981", charIds: ["serena"], exposed: false });
E.simulateFutureLocally(w15, { yearsAhead: 15 });
const rumorBundle = E.compileWorldbookPromptBundle(w15);
const advCharEntry = rumorBundle.characters[customFutAdv.characterId];
assert(rumorBundle.overview.includes("苍银霜气的冷峻剑士") && rumorBundle.temporal === "" &&
  advCharEntry.text.includes("四阶巅峰苍银剑士") && advCharEntry.text.includes("熟知古老港口的旧暗道") &&
  advCharEntry.text.includes("肩后残缺银环会发出刺耳嗡鸣") && !advCharEntry.text.includes("旁人不可读心") && !advCharEntry.text.includes("因果盲区"),
  "风声期不占常驻蓝灯、去除了生硬系统括号，仅留 1 句自然风声 + 原生风格绿灯人物词条");
const allSentToStory = rumorBundle.flatFallback + "\n" + rumorBundle.overview + "\n" + rumorBundle.temporal + "\n" + Object.values(rumorBundle.characters).map(c => c.text).join("\n");
assert(!allSentToStory.includes("复兴纪元 620") && !allSentToStory.includes("复兴620") && !allSentToStory.includes("禁忌星锚") &&
  !allSentToStory.includes("时间排异") && !allSentToStory.includes("自行崩裂") && !allSentToStory.includes("未来时间线") &&
  !allSentToStory.includes("正常历史走向") && !allSentToStory.includes("原本所属未来") && !allSentToStory.includes("未决预言") &&
  !allSentToStory.includes("密室暗号7749") && !allSentToStory.includes("未暴露阴谋9981"),
  "后台机密（未来年份、原史/未来分支、逆流原因、攻略弱点答案、未公开秘密、未暴露暗流、未来分支预言）全部 0 字节发给正文世界书！");
// 16B. 副 API 自动推进 stage:"engaged" 并滚动更新「现世所见」（0 手动点击！）
const syncPrompt16 = E.buildArchivePrompts(w15, { recent: "激战中众人亲眼看见他肩后银环嗡鸣震颤了一下。" });
assert(syncPrompt16.systemPrompt.includes("adversaryIntelUpdates") && syncPrompt16.userPrompt.includes("活跃强敌现世认知账本"),
  "每回合副 API 同步提示词自动携带活跃强敌现世认知账本");
const intelRes = E.applyMidgameRebuild(w15, {
  hasMajorChange: true,
  adversaryIntelUpdates: [{ id: customFutAdv.id, stage: "engaged", newKnown: ["激战中众人亲眼目睹其肩后银环在连发冰霜时发出刺耳嗡鸣"], revealOrigin: false, revealWeakness: false }]
}, "自动同步", false, { recent: "激战中众人亲眼看见他肩后银环嗡鸣震颤了一下。", ai: true });
assert(intelRes.applied && customFutAdv.encounterStage === "engaged" &&
  E.compileWorldbookPromptBundle(w15).temporal.includes("亲眼目睹其肩后银环") && !E.compileWorldbookPromptBundle(w15).temporal.includes("时间排异"),
  "副 API 检测到正文已正式照面交锋后自动推进至 engaged 并同步现世所见，同时未证实的攻略弱点与未来年份依然 0 字节锁死");
// 手动逐条解锁后才精准放行对应条目，再关回立刻重新隔离
E.toggleAdversaryReveal(w15, customFutAdv.id, "origin");
const originRevealed = E.compileWorldbookPromptBundle(w15);
assert(originRevealed.temporal.includes("复兴纪元 620 年 · 11月12日") && !originRevealed.temporal.includes("时间排异"),
  "手动释出「来历」后仅放行来历，弱点依然保持锁死在后台");
E.toggleAdversaryReveal(w15, customFutAdv.id, "weakness");
assert(E.compileWorldbookPromptBundle(w15).temporal.includes("时间排异"), "手动释出「弱点」后对应破绽才同步进入世界书");
E.toggleAdversaryReveal(w15, customFutAdv.id, "origin");
E.toggleAdversaryReveal(w15, customFutAdv.id, "weakness");
assert(!E.compileWorldbookPromptBundle(w15).temporal.includes("复兴纪元 620") && !E.compileWorldbookPromptBundle(w15).temporal.includes("时间排异"),
  "重新关闭开关后立刻恢复 0 字节物理隔离");
// 16C. 验证大变局自动酝酿自然风声（organicRumor）— 不必手动填表刷怪！
const wOrg = world41();
wOrg.archiveInitialized = true;
wOrg.divergencePct = 42;
wOrg.autoProgress = { turns: 8, lastReply: "" };
const orgPrompt = E.buildArchivePrompts(wOrg, { recent: "大陆局势剧变。" }, { autoWorldEvents: true, rng: () => 0.1 });
assert(orgPrompt.systemPrompt.includes("organicRumor"), "高偏离度且命中随机数门控时副 API 提示词自然开放克制的 organicRumor 酝酿槽");
E.applyMidgameRebuild(wOrg, {
  hasMajorChange: true,
  organicRumor: { origin: "past", name: "霜戟旧卫·瓦伦", polityId: "solentis", race: "古人类", tier: "四阶", rumorHook: "港口酒馆近来传言，北礁灯塔外每逢大雾便有身披古旧霜甲的孤影驻足。", characterSetting: "沉静冷峻的旧纪元重甲骑士。", subjectiveMemory: "记忆仍停留在数百年前的北境守望之夜。", actionGoal: "寻找旧盟誓碑的残片。", observableAnomaly: "长戟霜纹在近海咸风中偶有微弱回响。" }
}, "自动同步", false, { recent: "大陆局势剧变。", ai: true, autoWorldEvents: true });
assert(wOrg.temporalAdversaries.length === 1 && wOrg.temporalAdversaries[0].encounterStage === "rumor" &&
  E.compileWorldbookPromptBundle(wOrg).overview.includes("北礁灯塔外每逢大雾"),
  "副 API 自然酝酿的神秘来客默认以风声潜伏期 + 绿灯词条无感融入世界");
// 16D. 验证过去强敌正向因果与跨时代信息差铁律（不喂入近期微剧情与今日亲历微事件，防止跨万年自带卫星监控）
const pastPrompts16 = E.buildTemporalAdversaryPrompts(w15, "past", { eventId: "era_elf_schism" }, "刚在酒馆喝了一杯蜂蜜酒并捡到一块伏星会银楔");
assert(pastPrompts16.systemPrompt.includes("绝对不可能预先知道未来") && pastPrompts16.systemPrompt.includes("更不可能提前知道自己会被封印") &&
  pastPrompts16.systemPrompt.includes("跨时代信息差铁律") && !pastPrompts16.userPrompt.includes("伏星会银楔"),
  "过去强敌提示词明确注入正向因果与跨时代信息差铁律，且切断近期微剧情与今日微事件防止自带今日监控");
assert(Object.values(E.PAST_ADVERSARY_TEMPLATES).every(t => !/提前泄露了现世|倒映回复兴元年|现世近期|现世封印区震动/.test(t.divergenceCause) && t.characterSetting && t.subjectiveMemory && t.actionGoal && t.observableAnomaly),
  "所有过去强敌内置模板均严格遵守正向因果、独立触发机制，且自带完整原生设定");

// 16E. 验证强敌生成 100% 读入全部国家详卷 + 角色卡本体 + 无[角色]括号的普通世界书词条(otherLore)
const rawMixedEntries = [
  { bookName: "命定主书", title: "艾莉希雅补充志", keys: ["艾莉希雅"], constant: false, content: "艾莉希雅是东海龙脊遗留下的古老冰霜龙裔，极度珍视自由，绝不甘心沦为傀儡。" },
  { bookName: "命定主书", title: "[历史]白焰港前传", keys: ["白焰港"], constant: false, content: "白焰港原为精灵与人类商船交汇的自由贸易深水良港。" }
];
const fullPicked16 = E.selectWorldbookBuckets(rawMixedEntries, { mode: "balanced", charLimit: 120000, focusText: "" });
assert(fullPicked16.text.includes("艾莉希雅补充志") && fullPicked16.text.includes("[历史]白焰港前传"),
  "selectWorldbookBuckets 新增 otherLore 兜底桶，无[角色]括号且无冒号字段的普通角色/历史词条也 100% 不再被静默丢弃");
const advLorePrompt16 = E.buildTemporalAdversaryPrompts(w15, "future", { futureYear: 503, name: "艾莉希雅", polityId: "solentis" }, "", "[世界书·角色卡本体 / 命定之诗]\n主角团正在阿斯塔利亚大陆冒险。\n\n" + fullPicked16.text);
assert(advLorePrompt16.userPrompt.includes("角色卡本体") && advLorePrompt16.userPrompt.includes("艾莉希雅是东海龙脊") &&
  advLorePrompt16.userPrompt.includes("[历史]白焰港前传") && advLorePrompt16.userPrompt.includes("现世全部国家政权详卷"),
  "生成强敌时完整送入角色卡本体 + 全部国家政权详卷 + 全量世界书角色与历史词条，绝不漏读设定");

console.log("[PASS] 16. 原生绿灯自然触发（风声潜伏→正面现身）、去插件味世界书、大变局自动酝酿风声、总览同步与跨时代信息差");

// ===== 17. 删除楼层精准回滚到上一楼状态（楼层变量镜像 + 本机楼层快照环双保险 + 漏发事件漂移兜底）=====
let rbChat = null;
const rbHost = mockTavern({ autoCheckUpdate: false, promptMode: "inject" }, false, () => {}, ({ st, chat }) => {
  rbChat = chat;
  chat.length = 0;
  chat.push({ is_user: true, mes: "开局进城" });
  chat.push({ is_user: false, mes: "复兴488年8月1日，白焰港一片宁静。", swipe_id: 0 });
});
await rbHost.flush();
// 在第 1 楼保存基础状态（无强敌）
rbHost.click("open");
rbHost.click("record");
rbHost.submit("record", { title: "一楼初始记录", year: 488, official: "白焰港风平浪静。" });
await rbHost.flush();
assert(rbHost.saved().chronicle.some(e => e.title === "一楼初始记录") && !rbHost.saved().temporalAdversaries.length,
  "第 1 楼状态已写入楼层快照环");
// 推进到第 3 楼并新增一名强敌与新事件
rbChat.push({ is_user: true, mes: "继续前行" });
rbChat.push({ is_user: false, mes: "复兴488年8月5日，东海异变突生。", swipe_id: 0 });
rbHost.submit("spawn-adv", { origin: "past", eventId: "era_inv2", polityId: "solentis", useAi: false });
await rbHost.flush();
assert(rbHost.saved().temporalAdversaries.length === 1, "第 3 楼成功新增时空强敌");
// 模拟在纯内存模式（无楼层变量！）下删除第 2、3 楼并连发两次 message_deleted（不依赖楼层变量也必须回滚！）
rbChat.length = 2;
rbHost.emit("message_deleted");
rbHost.emit("message_deleted");
await new Promise(r => setTimeout(r, 180));
await rbHost.flush();
assert(rbHost.saved().temporalAdversaries.length === 0 && rbHost.saved().chronicle.some(e => e.title === "一楼初始记录"),
  "连删楼层后（即使无楼层变量镜像的纯内存模式）也精准回滚至第 1 楼状态，已删楼层强敌彻底清除");
// 模拟酒馆静默删楼且漏发 message_deleted 事件：重新点开面板时自动检测 floorToken 漂移并回滚！
rbChat.push({ is_user: true, mes: "又发一楼" });
rbChat.push({ is_user: false, mes: "新楼层内容。", swipe_id: 0 });
rbHost.submit("spawn-adv", { origin: "future", futureYear: 510, polityId: "solentis", useAi: false });
await rbHost.flush();
assert(rbHost.saved().temporalAdversaries.length === 1, "新楼层再次生成强敌");
rbHost.click("close");
rbChat.length = 2; // 静默删楼，不触发任何事件！
rbHost.click("open");
await rbHost.flush();
assert(rbHost.saved().temporalAdversaries.length === 0, "即便酒馆漏发 message_deleted 事件，打开面板时也能瞬间检测到楼层漂移并自动回滚到上一楼");
rbHost.win.__aetherChronicleDispose();

// 17B. 验证 triggered 模式按正文关键词精准触发 + 自动屏蔽战斗系统/数值规则 + 角色依旧 100% 正常识别
const mixSysEntries = [
  { bookName: "命定主书", title: "[系统]战斗系统与伤害计算规则", keys: ["战斗", "白焰港"], constant: true, content: "伤害 = 攻击 * 1.5 - 防御，掷骰子判定命中。" },
  { bookName: "命定主书", title: "输出格式与状态栏规则", keys: ["状态栏"], constant: true, content: "每回合末尾必须输出 YAML 状态栏模板。" },
  { bookName: "命定主书", title: "[角色]艾莉希雅·温德米尔", keys: ["艾莉希雅"], constant: false, content: "姓名：艾莉希雅·温德米尔\n性格：外冷内柔的冰霜龙裔。" },
  { bookName: "命定主书", title: "[地点]白焰港贸易区", keys: ["白焰港"], constant: false, content: "白焰港是自由联邦的重要深水商港。" },
  { bookName: "命定主书", title: "[地点]遥远未涉足的荒漠村落", keys: ["荒漠村"], constant: false, content: "一处本轮正文完全未提及的偏远小村。" }
];
const trigRes = E.selectWorldbookBuckets(mixSysEntries, { mode: "triggered", charLimit: 30000, focusText: "主角今天在白焰港见到了艾莉希雅，准备商议港口事务。" });
assert(trigRes.text.includes("艾莉希雅·温德米尔") && trigRes.text.includes("白焰港贸易区") &&
  !trigRes.text.includes("伤害计算规则") && !trigRes.text.includes("输出格式与状态栏规则") && !trigRes.text.includes("荒漠村落"),
  "triggered 精准模式完整触发正文提及的角色与地点，自动屏蔽战斗系统/状态栏规则与未提及无关词条");

console.log("[PASS] 17. 删除楼层精准回滚到上一楼状态 + 按关键词精准触发与屏蔽战斗系统瘦身");

// ===== 18. 多插件生态礼让与宏观优势协同适配（群像助手 / 任务助手 / 战斗与主线终局礼让 · 0 写入 stat_data）=====
// 18A. 自动跳过外部插件巨型 EJS 脚本词条（0 字节渗入 balanced 与 triggered 模式）
const pluginEjsEntries = [
  { bookName: "群像助手世界书", title: "[mvu_plot]群像助手-剧情引导v0.4.0", keys: ["白焰港"], constant: true, content: "<%_ const sd = getvar('stat_data'); const ens = sd?.事件?.群像助手; _%>".repeat(20) },
  { bookName: "群像助手世界书", title: "[mvu_plot]群像助手-变量更新v0.4.0", keys: [], constant: true, content: "<%_ updateStatData('群像助手'); _%>" },
  { bookName: "任务助手世界书", title: "[mvu_plot]任务助手-事件分发", keys: ["白焰港"], constant: true, content: "<%_ const tb = getvar('stat_data.事件.任务情报板'); _%>" },
  { bookName: "自定义脚本书", title: "自定义动态脚本", keys: ["白焰港"], constant: true, content: "<%- const x = getvar('stat_data'); return x ? 'ok' : ''; %>" },
  { bookName: "命定主书", title: "[角色]赛琳娜·星落", keys: ["赛琳娜"], constant: false, content: "姓名：赛琳娜·星落\n性格：精明果决的星海商盟特使。" }
];
const bal18 = E.selectWorldbookBuckets(pluginEjsEntries, { mode: "balanced", charLimit: 60000, focusText: "白焰港 赛琳娜" });
const trg18 = E.selectWorldbookBuckets(pluginEjsEntries, { mode: "triggered", charLimit: 60000, focusText: "白焰港 赛琳娜" });
assert(bal18.text.includes("赛琳娜·星落") && !bal18.text.includes("群像助手") && !bal18.text.includes("getvar") && !bal18.text.includes("任务助手"),
  "balanced 模式 100% 跳过外部插件 EJS 逻辑词条且保留真实角色设定");
assert(trg18.text.includes("赛琳娜·星落") && !trg18.text.includes("群像助手") && !trg18.text.includes("getvar"),
  "triggered 模式 100% 跳过外部插件 EJS 逻辑词条");

// 18B. archiveSources 过滤 stat_data.事件.群像助手
const src18 = E.archiveSources({
  主角: { 姓名: "莉普" },
  事件: {
    群像助手: { 版本: "0.4.0", 活跃: { 赛琳娜: { 地点: "白焰港" } } },
    任务情报板: { 标题: "旧任务" },
    白焰港议会: { 标题: "白焰港议会", 阶段: "通过法案", 开启: true }
  }
});
assert(src18.stat.includes("白焰港议会") && !src18.stat.includes("群像助手") && !src18.stat.includes("任务情报板"),
  "archiveSources 过滤群像助手与任务情报板节点，保留正常世界事件");

// 18C. 只读探测：战斗态（状态效果 + 未结算战斗面板）、原卡主线、任务助手 100 档羁绊/终局/事件链礼让
const yCombatEffect = E.detectEcosystemYield({ 主角: { 状态效果: [{ 名称: "冰甲", 剩余时间: "直至战斗结束" }] } });
assert(yCombatEffect.inCombat && yCombatEffect.shouldQuietRumor && yCombatEffect.shouldQuietDrama, "通过角色状态效果精准识别战斗态并触发礼让");
const yCombatPanel = E.detectEcosystemYield({}, "敌人扑来！\n{战况总览}\n第 2 回合进行中。");
assert(yCombatPanel.inCombat && yCombatPanel.shouldQuietRumor, "通过未结算战斗面板精准识别战斗态");
const yCombatDone = E.detectEcosystemYield({}, "{战况总览}\n激烈交锋。\n{战斗结算}\n战斗圆满结束，众人回到旅馆。");
assert(!yCombatDone.inCombat && !yCombatDone.shouldQuietRumor, "出现 {战斗结算} 后自动解除战斗态礼让");
const yMainEv = E.detectEcosystemYield({ 事件: { 开启: true, 结束: false, 标题: "银湾之夜" } });
assert(yMainEv.mainEventActive && yMainEv.shouldQuietRumor, "原卡主线大事件进行中自动礼让");
const yBond100 = E.detectEcosystemYield({ 事件: { 任务情报板: { 羁绊: { 进行中: { 角色: "艾莉希雅", 档位: 100 } } } } });
assert(yBond100.questBond100 && yBond100.shouldQuietRumor && yBond100.taskBoardDetected, "任务助手 100 档终章羁绊自动礼让");
const yClimax = E.detectEcosystemYield({ 事件: { 任务情报板: { 剧情: { 进行中: { 标题: "寒星终幕", 主角: "莉普", 阶段: "终局", 分道: false } } } } });
assert(yClimax.questStoryClimax && yClimax.shouldQuietRumor, "任务助手剧情终局高潮自动礼让");
const yHook = E.detectEcosystemYield({ 事件: { 任务情报板: { 事件链配置: { 开启: true, 结束: false, yieldMainBoard: true } } } });
assert(yHook.questHookYield && yHook.shouldQuietRumor, "任务助手事件链显式礼让自动生效");

// 18D. 宏观优势协同：群像助手活跃人物所在城邦已改制时，自动反哺宏观时代背景，并礼让微观暗流 + 指导大事升格入史
const wEco = world41();
wEco.archiveInitialized = true;
wEco.divergencePct = 45;
wEco.autoProgress = { turns: 8, lastReply: "" };
// 改制卢森提亚为自由联邦
E.applyChroniclerExtract(wEco, {
  title: "自由联邦立宪",
  polityChanges: [{ id: "lusentia", lifecycle: "reformed", newName: "阿斯塔利亚自由联邦", newRegime: "多族裔议会联邦", newStatus: "新政稳固" }]
}, "改制");
const ensStat = {
  事件: {
    群像助手: {
      版本: "0.4.0",
      活跃: {
        "赛琳娜·星落": { 类型: "商贸筹备", 地点: "银湾", 阶段: "洽谈中", 目标: "签署海运合约" }
      }
    },
    任务情报板: {
      剧情: { 进行中: { 标题: "星海密约", 主角: "艾莉希雅", 阶段: "调查中" } }
    }
  }
};
const statBeforeSnap = JSON.stringify(ensStat);
const ySynergy = E.detectEcosystemYield(ensStat, "", { hasEnsemble: true, hasTaskBoard: true }, wEco);
assert(JSON.stringify(ensStat) === statBeforeSnap, "生态探测 100% 只读，绝不修改 stat_data 任意字段");
assert(ySynergy.ensembleDetected && ySynergy.shouldQuietDrama && !ySynergy.shouldQuietRumor,
  "探测到群像助手时：礼让微观暗流，但常态下不压制宏观世界书");
assert(ySynergy.synergy.macroLine.includes("赛琳娜·星落") && ySynergy.synergy.macroLine.includes("阿斯塔利亚自由联邦"),
  "发挥宏观优势：自动把玩家改写后的「阿斯塔利亚自由联邦」格局反哺锚定给群像活跃人物所在地");
assert(ySynergy.synergy.archiveGuide.includes("群像助手负责微观个人生活线") && ySynergy.synergy.archiveGuide.includes("星海密约"),
  "副 API 协同指令同时覆盖群像微观分工与任务线大事升格入史");

// 验证 compileWorldbookPromptBundle 在常态协同 vs 高潮礼让下的精确表现
const advEcoRumor = E.spawnTemporalAdversary(wEco, "past", { eventId: "era_inv2", polityId: "lusentia", name: "灰烬旧卫·莫尔" });
const bundleSynergy = E.compileWorldbookPromptBundle(wEco, { ecosystemYield: ySynergy });
assert(bundleSynergy.overview.includes("赛琳娜·星落") && bundleSynergy.overview.includes("阿斯塔利亚自由联邦") &&
  bundleSynergy.overview.includes("地方风声"), "常态生态协同下同时保留现世宏观锚定与自然风声");
const bundleQuiet = E.compileWorldbookPromptBundle(wEco, { ecosystemYield: yCombatEffect });
assert(!bundleQuiet.overview.includes("地方风声") && !bundleQuiet.overview.includes("赛琳娜·星落"),
  "战斗/终局高潮礼让期自动静默潜伏期风声与非紧急协同提示");
// 已正面交锋的强敌在战斗期绝不被误删！
E.setAdversaryStage(wEco, advEcoRumor.id, "engaged");
const bundleQuietEngaged = E.compileWorldbookPromptBundle(wEco, { ecosystemYield: yCombatEffect });
assert(bundleQuietEngaged.temporal.includes("灰烬旧卫·莫尔"), "已正面现身的强敌在战斗礼让期保持完整可见，不误伤正常决战");

// 验证 buildArchivePrompts 与 applyMidgameRebuild 尊重礼让标志
const pEco = E.buildArchivePrompts(wEco, { recent: "众人整顿港口。" }, { turnDrama: true, autoWorldEvents: true, yieldState: ySynergy });
assert(pEco.systemPrompt.includes("本次不要新增幕后暗流") && pEco.systemPrompt.includes("生态分工与宏观协同"),
  "群像助手协同态自动关闭重复微观暗流并注入宏观协同指引");
const wEco2 = world41();
wEco2.archiveInitialized = true;
wEco2.divergencePct = 50;
wEco2.autoProgress = { turns: 10, lastReply: "" };
const pCombat = E.buildArchivePrompts(wEco2, { recent: "激战正酣。" }, { turnDrama: true, autoWorldEvents: true, yieldState: yCombatEffect });
assert(!pCombat.systemPrompt.includes("organicRumor") && pCombat.systemPrompt.includes("本次不要新增幕后暗流"),
  "战斗/高潮礼让期自动暂停 organicRumor 自发酝酿与幕后暗流");
E.applyMidgameRebuild(wEco2, {
  hasMajorChange: true,
  undercurrent: { charNames: ["甲", "乙"], title: "私下闲聊", detail: "讨论晚饭。" },
  organicRumor: { origin: "past", name: "误入客", polityId: "solentis", rumorHook: "风声" }
}, "自动同步", false, { recent: "激战正酣。", ai: true, turnDrama: true, autoWorldEvents: true, yieldState: yCombatEffect });
assert((wEco2.npcUndercurrents || []).length === 0 && (wEco2.temporalAdversaries || []).length === 0,
  "礼让期底层 applyMidgameRebuild 双保险拦截多余暗流与自发风声");

// 18E. UI 集成验证：战斗礼让期收起非紧急 Story Bar 微卡，关闭「生态礼让」开关后恢复显示
const ecoSendForm = { parentNode: { insertBefore: () => {} } };
const ecoHost = mockTavern({ autoCheckUpdate: false, promptMode: "inject", showStoryBar: true, ecosystemYield: true }, false, () => {}, ({ st, chat }) => {
  chat.length = 0;
  chat.push({ is_user: true, mes: "迎战强敌！" });
  chat.push({ is_user: false, mes: "{战况总览}\n战斗正酣！", swipe_id: 0 });
});
const origEcoGet = ecoHost.win.document.getElementById;
ecoHost.win.document.getElementById = id => id === "send_form" ? ecoSendForm : origEcoGet(id);
await ecoHost.flush();
ecoHost.click("open");
ecoHost.submit("spawn-adv", { origin: "past", eventId: "era_inv2", polityId: "solentis", useAi: false });
await ecoHost.flush();
assert(!ecoHost.storyBar()?.innerHTML?.trim(), "战斗礼让期自动隐藏潜伏期来敌 Story Bar 微卡，绝不打扰战斗");
ecoHost.click("settings");
ecoHost.click("ecosystem-yield");
await ecoHost.flush();
assert(ecoHost.storyBar()?.innerHTML?.includes("地方风声"), "在设置中关闭生态礼让开关后立刻恢复常规微卡显示");
ecoHost.win.__aetherChronicleDispose();

console.log("[PASS] 18. 多插件生态礼让与宏观优势协同适配（跳过外部 EJS、战斗/主线/终局礼让、群像宏观反哺与大事入史）");

// ===== 19. API 调用与「本楼已记载」实时提示 + 打开秒开性能优化验收 =====
// 19A. 云端热更新外壳已升级为本地缓存 0ms 秒开 + Promise.any 并行竞速（不再被死节点阻塞 9 秒！）
assert(loaderPkg.content.includes("Promise.any") && !loaderPkg.content.includes("Promise.allSettled") &&
  loaderPkg.content.includes("bootedFromCache"), "云端热更新外壳实现本地缓存 0ms 秒开与并行竞速，彻底消除死节点阻塞");

// 19B. 调用 API 与「本楼已记载」实时提示胶囊（面板关闭也清晰可见，关闭开关后立刻静默）
const hudHistory = [];
const hudCreated = [];
const hudTestHost = mockTavern({ autoCheckUpdate: false, promptMode: "inject", showApiNotices: true }, true, () => {}, ({ win }) => {
  const origCreate = win.document.createElement;
  win.document.createElement = tag => {
    const el = origCreate(tag);
    let _html = "";
    Object.defineProperty(el, "innerHTML", {
      get: () => _html,
      set: v => {
        _html = String(v || "");
        if (el.id === "aether-chronicle-api-hud") hudHistory.push(_html);
      },
      configurable: true
    });
    hudCreated.push(el);
    return el;
  };
});
await hudTestHost.flush();
hudTestHost.click("open");
hudTestHost.click("sync");
await hudTestHost.flush();
const hudEl = hudCreated.find(x => x.id === "aether-chronicle-api-hud");
assert(hudEl, "Shadow DOM 成功挂载独立常驻 API 提示层 #aether-chronicle-api-hud");
assert(hudHistory.some(h => h.includes("正在调用") && h.includes("api-pill loading")),
  "发起 API 调用时立刻弹出「正在调用」脉动悬浮提示胶囊");
assert(hudHistory.some(h => h.includes("本楼已记载") && h.includes("api-pill ok")),
  "本楼记载成功后立刻弹出翡翠绿「本楼已记载」回执胶囊");
assert(!hudEl.innerHTML, "自动定时结束后胶囊干净淡出清空，不长期挡屏");
// 验证设置开关：关闭 api-notices 后再次触发不再弹出新提示胶囊
hudTestHost.click("settings");
hudTestHost.click("api-notices");
await hudTestHost.flush();
const countBeforeOff = hudHistory.filter(h => h.includes("api-pill")).length;
hudTestHost.turn("新的一楼日常剧情。");
await hudTestHost.flush();
assert(hudHistory.filter(h => h.includes("api-pill")).length === countBeforeOff,
  "在设置中关闭 API 实时提示后不再弹出胶囊");
assert(hudTestHost.saved().chronicle.length > 0, "本楼同步后正常写入编年史");
hudTestHost.win.__aetherChronicleDispose();

console.log("[PASS] 19. API 调用与本楼已记载实时提示胶囊 + 热更新 0ms 秒开与全链路性能优化验收通过");

// ===== 20. 原卡 MVU 时空变量任务体系（2条并发）+ 友军/中立/敌对与隔空4形态 + 未来互动星轨图 + MVU/正文出场同步 =====
// 20A. 最多 2 条并发上限 + 敌对/友军/中立 + 4 形态（非降临态默认不在现世）+ 自动建立彼岸牵制连线
const w20 = world41();
const figEnemy = E.spawnTemporalAdversary(w20, "future", { stance: "hostile", presenceMode: "echo", futureYear: 512, polityId: "lusentia", name: "灰烬执政·瓦伦" });
const figAlly = E.spawnTemporalAdversary(w20, "future", { stance: "ally", presenceMode: "echo", futureYear: 512, polityId: "lusentia", name: "星轨守望者·伊芙琳" });
const figThirdBlocked = E.spawnTemporalAdversary(w20, "past", { stance: "neutral", presenceMode: "remote", polityId: "solentis", name: "超限第三人" });
assert(figEnemy && figAlly && !figThirdBlocked, "活跃时空变量任务严格限制最多 2 条并发，第 3 条被友好拦截");
assert(figEnemy.stance === "hostile" && figAlly.stance === "ally" && figEnemy.presenceMode === "echo" && figAlly.presenceMode === "echo",
  "正确初始化敌对/友军立场与「隔空回响」非降临形态");
assert(figAlly.counterTargetId === figEnemy.id && figEnemy.counterTargetId === figAlly.id, "场上敌友并存时自动建立彼岸互相牵制连线");
assert(w20.characters[figEnemy.characterId].present === false && w20.characters[figAlly.characterId].present === false,
  "非实体降临形态下角色不虚标为已在现世在场");

// 20B. 未来互动星轨图 SVG（横/竖双布局完整输出节点、通道与牵制连线）
const V20 = vm.runInContext("AETHER_VISUALS_MODULE", ctx);
const orbitH = V20.renderTemporalOrbitSvg(w20, { orientation: "horizontal", selectedId: figAlly.id });
const orbitV = V20.renderTemporalOrbitSvg(w20, { orientation: "vertical", selectedId: figEnemy.id });
assert(orbitH.includes("未来互动星轨图") && orbitH.includes("灰烬执政·瓦伦") && orbitH.includes("星轨守望者·伊芙琳") &&
  orbitH.includes("彼岸互相牵制") && orbitH.includes("信物/传讯") && orbitV.includes("现世核心锚点"),
  "未来互动星轨图 SVG 双端横竖布局完整渲染现世锚点、敌友节点、隔空通道与彼岸牵制线");

// 20C. 友军隔空援助削弱敌方根基 + 现世政权改制触发金色反噬 + 隔空断根基直接「隔空瓦解」结案入史（人无需降临！）
const baseBefore = figEnemy.quest.enemyBase;
const aidRes = E.interactTemporalFigure(w20, figAlly.id, "aid");
assert(aidRes && figAlly.quest.allySupport > 55 && figEnemy.quest.enemyBase < baseBefore,
  "友军隔空援助同步提升协力度并在彼岸削弱敌方根基");
E.applyChroniclerExtract(w20, {
  title: "卢森提亚宪政改制",
  polityChanges: [{ id: "lusentia", lifecycle: "reformed", newName: "星叶民主联邦", newRegime: "议会联邦", newStatus: "新政稳固" }]
}, "改制");
assert(figEnemy.quest.dispatches.some(d => d.dir === "backlash" && d.text.includes("星叶民主联邦")),
  "现世政权改制自动对依托该国的敌对时空任务触发金色因果反噬");
// 继续现世断其根基直至归零 → 无需降临直接「隔空瓦解」结案！
let undRes = null;
for (let i = 0; i < 4 && figEnemy.status === "active"; i++) {
  undRes = E.interactTemporalFigure(w20, figEnemy.id, "undermine");
}
assert(undRes?.resolved && figEnemy.status === "dissolved" && w20.chronicle.some(e => e.title.includes("隔空瓦解")),
  "敌方根基归零后在未降临状态下直接「隔空瓦解」结案并写入编年正史");

// 20D. 摇摆中立者通过隔空筹码拉拢转化为友军（并发槽已腾出 1 个！）
const figNeut = E.spawnTemporalAdversary(w20, "past", { stance: "neutral", presenceMode: "proxy", polityId: "solentis", name: "时砂鉴物师·马库斯" });
assert(figNeut && figNeut.stance === "neutral" && figNeut.presenceMode === "proxy", "结案一条后腾出并发槽位，成功引入摇摆中立代理任务");
E.interactTemporalFigure(w20, figNeut.id, "parley");
const convRes = E.interactTemporalFigure(w20, figNeut.id, "parley");
assert(convRes?.converted && figNeut.stance === "ally", "摇摆中立者协力意向满 65% 后成功转化为跨时代友军");

// 20E. 标准原卡 MVU 变量任务双条目（[mvu_plot] + [mvu_update] JSON Patch）与无任务 0 Token 验证
const b20 = E.compileWorldbookPromptBundle(w20);
assert(b20.mvuPlot.includes("星轨守望者·伊芙琳") && b20.mvuPlot.includes("隔空回响") &&
  b20.mvuUpdate.includes("/事件/虚海纪年任务/进行中/") && b20.mvuUpdate.includes("JSON Patch"),
  "有活跃时空任务时动态编译 [mvu_plot] 引导与 [mvu_update] JSON Patch 更新规则");
const payload20 = E.buildMvuTemporalQuestPayload(w20);
assert(payload20 && payload20.版本 === "5.2.0" && payload20.进行中["星轨守望者·伊芙琳"]?.阵营 === "友军",
  "buildMvuTemporalQuestPayload 生成规范中文 MVU 变量结构");

// 20F. 反向同步 MVU 变量任务 Patch + MVU 关系列表在场瞬间切「实体降临」+ 正文 {角色名}(状态) 自动同步出场！
const mvuSimStat = {
  世界: { 当前地点: "白焰港" },
  关系列表: {
    "伊芙琳": { 姓名: "星轨守望者·伊芙琳", 在场: true, 状态: "警惕" }
  },
  事件: {
    虚海纪年任务: {
      版本: "5.2.0",
      进行中: {
        "时砂鉴物师·马库斯": {
          阶段: 3, 线索度: 85, 友军协力: 90, 形态: "隔空代理",
          已查明线索: ["旧港钟楼暗格藏有古纪商契"]
        }
      }
    }
  }
};
const storyLine20 = "{新登场密使·凯尔}(冷笑)「你们终于查到这里了。」\n{战况总览}(系统)";
E.syncFromMvuStatData(w20, mvuSimStat, 10, "fp20", storyLine20);
assert(figAlly.presenceMode === "manifest" && figAlly.encounterStage === "engaged" && figAlly.quest.stage >= 3,
  "MVU 关系列表标记人物在场后，对应时空任务 0 延迟自动切换为「实体降临」并推进至第 3 幕");
assert(figNeut.quest.stage === 3 && figNeut.quest.clueProgress === 85 && figNeut.inWorldKnown.includes("旧港钟楼暗格藏有古纪商契"),
  "反向精准吸收 MVU Patch 对阶段、线索度与已查明线索的更新");
const newStoryChar = Object.values(w20.characters).find(c => c.name === "新登场密使·凯尔");
assert(newStoryChar && newStoryChar.present === true && newStoryChar.mvuMood === "冷笑" &&
  !Object.values(w20.characters).some(c => c.name === "战况总览"),
  "自动识别正文 {角色名}(状态) 同步新出场剧情角色并严格过滤 {战况总览} 等系统面板词");

// 全部结案后：时空任务 payload 返回 null，且切回和平无活跃态后 mvuPlot / mvuUpdate 自动归空（0 Token）
E.resolveTemporalAdversary(w20, figAlly.id, "allied");
E.resolveTemporalAdversary(w20, figNeut.id, "allied");
assert(E.buildMvuTemporalQuestPayload(w20) === null && !E.compileWorldbookPromptBundle(w20).mvuPlot.includes("时空危局"),
  "所有时空变量任务结案后时空任务载荷自动归空且不再输出时空危局协议");
const w20Calm = world41();
const b20Calm = E.compileWorldbookPromptBundle(w20Calm);
assert(b20Calm.mvuPlot === "" && b20Calm.mvuUpdate === "" && E.buildMvuTemporalQuestPayload(w20Calm) === null,
  "和平空世界下 [mvu_plot]/[mvu_update] 自动清空为 0 Token 且 MVU 节点自动撤除");

// 20G. 真实宿主桥接验证：开启活跃时空任务后写入 stat_data.事件.虚海纪年任务 与双条目世界书，结案后干净移除且原卡其他字段引用级 0 改动
const mvuHost20 = host5({
  extra: ({ state, helper }) => {
    const data20 = i => state.floors.get(i) || { stat_data: { 世界: Object.freeze({ 当前地点: "珍珠湾" }), 主角: Object.freeze({ 姓名: "晏澄" }) }, neighbor: { keep: "原值" } };
    const stat20 = opts => opts.type === "message" ? data20(opts.message_id) : {};
    helper.getVariables = stat20;
    helper.Mvu.getMvuData = stat20;
    helper.updateVariablesWith = (fn, opt) => {
      const prev = stat20(opt), next = fn(prev);
      assert(opt.type === "message" && prev.neighbor === next.neighbor &&
        prev.stat_data.世界 === next.stat_data.世界 && prev.stat_data.主角 === next.stat_data.主角,
        "MVU 任务写入严格隔离在 stat_data.事件.虚海纪年任务，原卡字段 0 改动");
      state.floors.set(opt.message_id, next);
      return next;
    };
  }
});
await mvuHost20.flush();
assert(!mvuHost20.state.floors.get(1)?.stat_data?.事件?.虚海纪年任务 &&
  !mvuHost20.state.book.some(e => e.name.startsWith("[mvu_plot]") || e.name.startsWith("[mvu_update]")),
  "无活跃时空任务时宿主保持 0 写入 stat_data 与 0 MVU 世界书条目");
mvuHost20.click("open");
mvuHost20.submit("spawn-adv", { origin: "future", stance: "ally", presenceMode: "echo", futureYear: 515, polityId: "solentis", advName: "未来信使·林恩", useAi: false });
await mvuHost20.flush();
const f1Sd = mvuHost20.state.floors.get(1)?.stat_data;
assert(f1Sd?.事件?.虚海纪年任务?.进行中?.["未来信使·林恩"]?.阵营 === "友军" && f1Sd?.世界?.当前地点 === "珍珠湾",
  "开启时空变量任务后自动写入隔离键 stat_data.事件.虚海纪年任务，且原卡 stat_data 字段完好无损");
assert(mvuHost20.state.book.some(e => e.name === "[mvu_plot][虚海纪年仪]剧情与正文表现协议") &&
  mvuHost20.state.book.some(e => e.name === "[mvu_plot][虚海纪年仪]变量更新协议"),
  "动态世界书自动挂载 depth:1 双 [mvu_plot] 协议条目");
const createdId20 = mvuHost20.saved().temporalAdversaries[0].id;
mvuHost20.click("adv-resolve", createdId20 + "|allied");
await mvuHost20.flush();
assert(!mvuHost20.state.floors.get(1)?.stat_data?.事件?.虚海纪年任务 &&
  !mvuHost20.state.book.some(e => e.name.startsWith("[mvu_plot]") || e.name.startsWith("[mvu_update]")),
  "时空任务结案后自动清理 stat_data.事件.虚海纪年任务 与双条目世界书，恢复 0 占用");
mvuHost20.win.__aetherChronicleDispose();

// 20H. 随机数概率门控 × 随剧情自然引出跨时代友军/中立/敌对（不每轮乱刷 + 0 额外 API + 自动建立彼岸牵制线）
const wRoll = world41();
wRoll.archiveInitialized = true;
wRoll.divergencePct = 40;
wRoll.autoProgress = { turns: 8, lastReply: "" };
const missRoll = E.rollOrganicTemporalEvent(wRoll, { autoWorldEvents: true, rng: () => 0.9 });
assert(!missRoll.triggered && missRoll.reason === "roll_miss", "未命中克制概率骰子时静默跳过，绝不每轮乱刷");
const pMiss = E.buildArchivePrompts(wRoll, { recent: "普通日常。" }, { autoWorldEvents: true, rng: () => 0.9 });
assert(!pMiss.systemPrompt.includes("organicRumor"), "未摇中概率时提示词不开放 organicRumor 槽，省 Token 且零骚扰");
// 已有 1 条敌对危机推进至第 2 幕后，随机数抽中友军呼应并顺着常规同步 0 额外 API 自然引出跨时代友军！
const hostAdv20 = E.spawnTemporalAdversary(wRoll, "future", { stance: "hostile", presenceMode: "echo", futureYear: 515, polityId: "lusentia", name: "蚀星统领·科尔" });
E.interactTemporalFigure(wRoll, hostAdv20.id, "advance_stage");
const allyRoll = E.rollOrganicTemporalEvent(wRoll, { autoWorldEvents: true, rng: () => 0.1 });
assert(allyRoll.triggered && allyRoll.pool === "ally_counter" && allyRoll.stance === "ally" && allyRoll.presenceMode === "echo",
  "敌对危机推进中且命中随机数时，按权重抽中「跨时代友军 · 隔空回响」");
const pAllyAuto = E.buildArchivePrompts(wRoll, { recent: "我们在港口追查蚀星统领的暗线。" }, { autoWorldEvents: true, organicRoll: allyRoll });
assert(pAllyAuto.systemPrompt.includes("organicRumor") && pAllyAuto.systemPrompt.includes("友军") && pAllyAuto.systemPrompt.includes("隔空回响"),
  "常规同步提示词直接携带随机数抽定的友军隔空呼应槽（0 额外 API 请求）");
E.applyMidgameRebuild(wRoll, {
  hasMajorChange: true,
  organicRumor: { origin: "future", stance: "ally", presenceMode: "echo", name: "星环密使·希拉", polityId: "lusentia", race: "精灵", tier: "三阶巅峰", rumorHook: "城防钟楼下出现一枚散发星砂微光的银片残图。", characterSetting: "沉着克制的跨时联络者。", subjectiveMemory: "在未来苦撑防线。", actionGoal: "传递残图牵制蚀星统领。", observableAnomaly: "银片靠近敌意波动时会轻颤。" }
}, "每回合自动更新", false, { recent: "追查暗线。", ai: true, autoWorldEvents: true });
const activeAfterAuto = wRoll.temporalAdversaries.filter(a => a.status === "active");
const autoAlly = activeAfterAuto.find(a => a.name === "星环密使·希拉");
assert(activeAfterAuto.length === 2 && autoAlly && autoAlly.stance === "ally" && autoAlly.presenceMode === "echo" && autoAlly.counterTargetId === hostAdv20.id,
  "常规同步顺带自然引出跨时代友军并自动与场上敌对者建立彼岸牵制连线");
assert(!E.rollOrganicTemporalEvent(wRoll, { autoWorldEvents: true, rng: () => 0.01 }).triggered,
  "达到 2 条并发上限后随机数门控自动闭闸，绝不突破上限");

// 20I. 正文主动写出跨时代人物/隔空信物的「原句实证识别通道」（0 冷却、不受随机数限制 + 防伪造证据硬拦截 + 重名合并 + 与 organicRumor 互斥）
const wStoryDet = world41();
wStoryDet.archiveInitialized = true;
wStoryDet.divergencePct = 5; // 偏离度很低且随机数未命中
const pDet = E.buildArchivePrompts(wStoryDet, { recent: "白焰港夜雨中，一名自称来自复兴610年的银发信使莱雅推开酒馆门递来星铭残图。" }, { autoWorldEvents: true, rng: () => 0.99 });
assert(pDet.systemPrompt.includes("storyTemporalTask") && !pDet.systemPrompt.includes("organicRumor"),
  "即使未命中随机酝酿与偏离度门槛，正文主动识别槽 storyTemporalTask 依然常驻开放");
// 伪造证据必须被硬拦截（绝不误报普通本土角色）
E.applyMidgameRebuild(wStoryDet, {
  hasMajorChange: true,
  storyTemporalTask: { origin: "future", stance: "ally", presenceMode: "manifest", name: "伪造角色", evidence: "正文里根本不存在的一句话" }
}, "自动同步", false, { recent: "大家在酒馆吃晚饭，风平浪静。", ai: true });
assert((wStoryDet.temporalAdversaries || []).length === 0, "证据句未命中正文时 100% 硬拦截，绝不误报普通角色");
// 真实正文证据精准识别建档，并自动跳过同轮 organicRumor
const realStory20 = "白焰港夜雨中，一名自称来自复兴610年的银发信使莱雅推开酒馆门递来星铭残图。";
const detRes = E.applyMidgameRebuild(wStoryDet, {
  hasMajorChange: true,
  storyTemporalTask: {
    origin: "future", stance: "ally", presenceMode: "manifest", futureYear: 610, name: "银发信使·莱雅",
    polityId: "solentis", race: "精灵", tier: "三阶",
    evidence: "一名自称来自复兴610年的银发信使莱雅推开酒馆门递来星铭残图",
    rumorHook: "白焰港酒馆夜雨中出现携带星铭残图的银发信使。",
    characterSetting: "沉稳干练的未来信使。", subjectiveMemory: "在未来动荡中奔走传讯。", actionGoal: "将星铭残图交予主角。"
  },
  organicRumor: { origin: "past", stance: "hostile", name: "同轮应被跳过的冗余角色", polityId: "solentis" }
}, "自动同步", false, { recent: realStory20, ai: true, autoWorldEvents: true });
assert(detRes.applied && wStoryDet.temporalAdversaries.length === 1 &&
  wStoryDet.temporalAdversaries[0].name === "银发信使·莱雅" &&
  wStoryDet.temporalAdversaries[0].stance === "ally" &&
  wStoryDet.temporalAdversaries[0].presenceMode === "manifest" &&
  wStoryDet.temporalAdversaries[0].originDateLabel.includes("610"),
  "正文主动写出的未来友军被准确识别建档为原卡 MVU 时空变量任务，且跳过同轮冗余 organicRumor");
// 重名再次在正文出现时自动合并更新线索，不重复建档！
E.applyMidgameRebuild(wStoryDet, {
  hasMajorChange: true,
  storyTemporalTask: { origin: "future", stance: "ally", presenceMode: "manifest", name: "莱雅", evidence: "莱雅亮出残图背面的灯塔坐标" }
}, "自动同步", false, { recent: "莱雅亮出残图背面的灯塔坐标。", ai: true });
assert(wStoryDet.temporalAdversaries.length === 1 &&
  wStoryDet.temporalAdversaries[0].inWorldKnown.some(s => s.includes("灯塔坐标")),
  "重名角色再次被识别时自动合并追加线索，绝不重复建档");

console.log("[PASS] 20. 原卡 MVU 时空变量任务（2条并发）+ 敌友中立与隔空4形态 + 随机数随剧情自然引出 + 正文实证主动识别 + 未来互动星轨图 + MVU/正文出场即时同步全通过");

// ===== 21. v6.0.0 原生 DLC 重做专项验证（depth:1 双核协议 + 诸国自主博弈与防全知阴谋账本 + 位面防误点 + 五大正文星轨铭牌无损渲染 + 三态防漏楼对账） =====

// 21A. depth:1 双 [mvu_plot] 世界书挂载 + 独立联动书出厂 9 条（6 卷核心明文硬规则 + 3 条动态模板）+ 双源读取回退边界 + 空态 0 Token + 授权隐藏节点
assert(Object.keys(wbStandalone.entries || {}).length === 9 &&
  wbStandalone.entries?.["0"]?.comment === "[虚海纪年仪][卷一·总则]优先级、生态礼让与四条绝对红线" &&
  wbStandalone.entries?.["0"]?.constant === true && wbStandalone.entries?.["0"]?.ignoreBudget === true &&
  wbStandalone.entries?.["1"]?.comment === "[虚海纪年仪][卷二·环境]六大国态对当前正文的强制传导硬规" &&
  wbStandalone.entries?.["1"]?.selective === true && (wbStandalone.entries?.["1"]?.key || []).length >= 10 &&
  wbStandalone.entries?.["2"]?.comment === "[虚海纪年仪][卷三·权谋]声望六阶特权、暗战三阶段四路线与层级奖励硬表" &&
  wbStandalone.entries?.["2"]?.selective === true && (wbStandalone.entries?.["2"]?.key || []).length >= 10 &&
  wbStandalone.entries?.["3"]?.comment === "[虚海纪年仪][卷四·血脉]先祖因果博弈、友情护守与双向不对等态度硬规" &&
  wbStandalone.entries?.["3"]?.selective === true && (wbStandalone.entries?.["3"]?.key || []).length >= 10 &&
  wbStandalone.entries?.["4"]?.comment === "[虚海纪年仪][卷五·时空]时空来客四态、历史偏离度四档、裂隙与世界线特异点硬规" &&
  wbStandalone.entries?.["4"]?.selective === true && (wbStandalone.entries?.["4"]?.key || []).length >= 10 &&
  wbStandalone.entries?.["5"]?.comment === "[虚海纪年仪][卷六·美化]七大专属标签硬触发矩阵" &&
  wbStandalone.entries?.["5"]?.position === 4 && wbStandalone.entries?.["5"]?.depth === 1 && wbStandalone.entries?.["5"]?.order === 1165 &&
  wbStandalone.entries?.["6"]?.comment === "[虚海纪年仪]现世概况与法则" &&
  wbStandalone.entries?.["6"]?.position === 1 && wbStandalone.entries?.["6"]?.order === 99700 && wbStandalone.entries?.["6"]?.ignoreBudget === true &&
  wbStandalone.entries?.["7"]?.comment === "[mvu_plot][虚海纪年仪]剧情与正文表现协议" &&
  wbStandalone.entries?.["7"]?.position === 4 && wbStandalone.entries?.["7"]?.depth === 1 && wbStandalone.entries?.["7"]?.role === 0 &&
  wbStandalone.entries?.["7"]?.order === 1170 && wbStandalone.entries?.["7"]?.ignoreBudget === true &&
  wbStandalone.entries?.["8"]?.comment === "[mvu_plot][虚海纪年仪]变量更新协议" &&
  wbStandalone.entries?.["8"]?.position === 4 && wbStandalone.entries?.["8"]?.depth === 1 && wbStandalone.entries?.["8"]?.role === 0 &&
  wbStandalone.entries?.["8"]?.order === 99997 && wbStandalone.entries?.["8"]?.ignoreBudget === true,
  "独立联动世界书出厂完整内置 9 条（6 卷中文可读可改明文硬规则典籍 + 3 条自动数据槽模板）");
// 双源读取：1) 刷新首帧未就绪时回退 getvar；2) 脚本已就绪但返回 null 时严禁误读过期 getvar；3) 脚本已就绪返回数据时优先 window
const evalTemplateDual = (content, ctxObj) => vm.runInNewContext(content.slice(3, -2), ctxObj);
let getvarCalls = 0;
const fakeGetvar = k => { getvarCalls++; return k === "aether_chronicle.prompt.mvuPlot" ? "首帧直读内容" : ""; };
assert(evalTemplateDual(wbStandalone.entries["7"].content, { window: {}, getvar: fakeGetvar }) === "首帧直读内容" && getvarCalls === 1,
  "刷新首帧脚本未挂载前，动态模板安全回退 getvar 直读楼层镜像");
getvarCalls = 0;
assert(evalTemplateDual(wbStandalone.entries["7"].content, { window: { __aetherChronicleArchive: () => null }, getvar: fakeGetvar }) === "" && getvarCalls === 0,
  "脚本已就绪且因切卡/纯内存显式返回 null 时，绝不误回退读取过期 getvar");
assert(evalTemplateDual(wbStandalone.entries["7"].content, { window: { __aetherChronicleArchive: () => ({ prompt: { mvuPlot: "窗口实时值" } }) }, getvar: fakeGetvar }) === "窗口实时值" && getvarCalls === 0,
  "脚本已就绪且有实时数据时优先读取 window 镜像");
// 验证静态明文规则条目（全部 6 卷 + 旧版规则）绝不被脚本的动态同步/清理覆盖或误删
const ruleProtectHost = host5({
  extra: ({ state }) => {
    for (let idx = 0; idx <= 5; idx++) {
      state.book.push({ uid: 9000 + idx, name: wbStandalone.entries[String(idx)].comment, content: `用户魔改第${idx + 1}卷规则文案`, enabled: true });
    }
    state.book.push(
      { uid: 9101, name: "[虚海纪年仪][总则]玩法设定指导与防全知铁律", content: "用户旧版自定义规则文案", enabled: true }
    );
  }
});
await ruleProtectHost.flush();
for (let idx = 0; idx <= 5; idx++) {
  const cmt = wbStandalone.entries[String(idx)].comment;
  assert(ruleProtectHost.state.book.some(e => e.name === cmt && e.content === `用户魔改第${idx + 1}卷规则文案`),
    `脚本同步世界书时绝对保护第 ${idx + 1} 卷明文规则条目（${cmt}），0 覆盖、0 误删`);
}
assert(ruleProtectHost.state.book.some(e => e.name === "[虚海纪年仪][总则]玩法设定指导与防全知铁律" && e.content === "用户旧版自定义规则文案"),
  "兼容保护旧版明文规则条目，0 覆盖、0 误删");
ruleProtectHost.win.__aetherChronicleDispose();

// 宿主挂载位验证：两条 [mvu_plot] 严格落在 at_depth depth:1 order 1170/99997，且空态为 0 条
const w21Empty = world41();
const b21Empty = E.compileWorldbookPromptBundle(w21Empty);
assert(b21Empty.mvuPlot === "" && b21Empty.mvuUpdate === "", "无活跃任务/线索/战局/高阶裂隙/悖论/未播报公报时 mvuPlot 与 mvuUpdate 严格 0 Token");

const host21A = host5({ extra: ({}) => {} });
await host21A.flush();
assert(!host21A.state.book.some(e => e.name.startsWith("[mvu_plot]")), "空态主书绝不挂载 [mvu_plot] 条目");
host21A.click("open");
host21A.submit("spawn-adv", { origin: "future", stance: "ally", presenceMode: "echo", futureYear: 520, polityId: "solentis", advName: "星环旅者·薇拉", useAi: false });
await host21A.flush();
const plotEntry21 = host21A.state.book.find(e => e.name === "[mvu_plot][虚海纪年仪]剧情与正文表现协议");
const updEntry21 = host21A.state.book.find(e => e.name === "[mvu_plot][虚海纪年仪]变量更新协议");
const ovEntry21 = host21A.state.book.find(e => e.name === branded + "现世概况与法则");
assert(plotEntry21?.position?.type === "at_depth" && plotEntry21.position.depth === 1 && plotEntry21.position.order === 1170 &&
  updEntry21?.position?.type === "at_depth" && updEntry21.position.depth === 1 && updEntry21.position.order === 99997 &&
  ovEntry21?.position?.type === "after_character_definition" && ovEntry21.position.depth === 4,
  "两条 [mvu_plot] 规则精准挂载至 depth:1 (order 1170/99997)，现世概况等仍稳守 after_character_definition");
const compiled21A = E.compileWorldbookPromptBundle(host21A.saved());
assert(compiled21A.mvuPlot.includes("<ac_echo>") &&
  compiled21A.mvuUpdate.includes("OTHER SPECIFIC REQUIREMENTS") &&
  compiled21A.mvuUpdate.includes("/事件/虚海纪年任务") &&
  !compiled21A.flatFallback.includes("OTHER SPECIFIC REQUIREMENTS"),
  "mvuPlot 携带专属标签 <ac_echo> 协议，mvuUpdate 声明隐藏节点授权且不污染 flatFallback");
const forbiddenMeta21 = /未来时间线|未来分支|时间排异|自行崩裂|原本所属未来|正常历史走向|未决预言|禁忌星锚|旁人不可读心|因果盲区/;
assert(!forbiddenMeta21.test(compiled21A.mvuPlot), "mvuPlot 严守 Suite 16 防全知禁词表，零元叙事泄露");
host21A.win.__aetherChronicleDispose();

// 21B. 全大陆诸国自主外交·情报暗战·全面战争引擎 + 双层防全知阴谋账本 + 双向态度保留 + 5 类玩家涉外行动
const w21B = world41();
w21B.archiveInitialized = true;
w21B.currentLocation = "珍珠湾";
w21B.autoProgress = { turns: 1, lastReply: "" };
// 正文只提及索伦蒂斯（珍珠湾），pickAutonomousPolityFocus 必须优先轮转未提及的远方存活政权
const focus1 = E.pickAutonomousPolityFocus(w21B, { recentText: "我们在索伦蒂斯的珍珠湾港务厅喝茶。", maxPairs: 2, advanceCursor: true });
assert(focus1.pairs.length === 2 && focus1.pairs.every(pr => pr.fromId !== "solentis" && pr.toId !== "solentis") &&
  w21B.polityTurnCursor > 0 && focus1.focusText.includes("本轮诸国自主博弈焦点势力对"),
  "公平轮转选择器优先挑选近期正文未提及的远方政权并推进 polityTurnCursor");
const arch21B = E.buildArchivePrompts(w21B, E.archiveSources({}, "我们在索伦蒂斯的珍珠湾港务厅喝茶。"), { autoPolityDrama: 2 });
assert(arch21B.systemPrompt.includes("autonomousGeopolitics") && arch21B.systemPrompt.includes("polityStandingUpdates") &&
  arch21B.userPrompt.includes("本轮诸国自主博弈焦点势力对"),
  "达到步频时 buildArchivePrompts 零额外请求并入 autonomousGeopolitics 与 polityStandingUpdates 推演槽");
const arch21Off = E.buildArchivePrompts(w21B, E.archiveSources({}, "日常对话。"), { autoPolityDrama: 0 });
assert(!arch21Off.systemPrompt.includes("autonomousGeopolitics"), "关闭 autoPolityDrama(0) 时不占用地缘推演提示词槽");

// 模拟后台多国自主演进：情报暗战（双层防全知）+ 贸易禁运 + 全面宣战 + 声望更新
const secretMarker = "机密黑幕_帝国密探买通白焰港副税官拟于秋分劫船";
const secretAgendaMarker = "暗中盘算_借禁运压低魔导晶石市价再强行并购";
E.applyMidgameRebuild(w21B, {
  hasMajorChange: true,
  autonomousGeopolitics: [
    {
      fromId: "augustum", toId: "berens", kind: "conspiracy", headline: "边境晶石税官遇袭案",
      publicRumor: "边境关卡查获一批无标魔导军械，议会两派公开互相指责。",
      hiddenPlot: secretMarker,
      spilloverToPlayer: "珍珠湾冒险者公会紧急上调魔导晶石护航佣金。",
      fromView: "暗中渗透伯伦斯边境税关，伺机掌控晶石命脉",
      toView: "警惕帝国使团在边境频频试探，秘密强化法环巡查",
      publicStance: "双方外交官在照会中互相表达克制与遗憾",
      secretAgenda: secretAgendaMarker,
      tensionDelta: -25
    },
    {
      fromId: "vannia", toId: "karash", kind: "war", headline: "圣光草原边境正式宣战",
      publicRumor: "梵尼亚骑士团与卡拉什草原轻骑已在东境线正式交锋。",
      spilloverToPlayer: "港口商船普遍拒载运往东境的补给货物。",
      fromView: "斥责草原王帐屡次越界劫掠，誓以圣焰清剿",
      toView: "讽刺教廷借神权扩张领地，集结骑兵正面对决",
      publicStance: "双方已互相驱逐使节并发布战争总动员",
      secretAgenda: "试图以战养战稳固内部军团话语权",
      tensionDelta: -90
    }
  ],
  polityStandingUpdates: [
    { polityId: "solentis", repDelta: 25, currentDecree: "《深水港魔导航线护航特许令》" }
  ]
}, "自动同步", false, { recent: "港口平静。", ai: true, autoPolityDrama: 2 });

// 推进同一阴谋到第 2/3 阶段（发酵）
E.applyMidgameRebuild(w21B, {
  hasMajorChange: true,
  autonomousGeopolitics: [{
    fromId: "augustum", toId: "berens", kind: "spy", headline: "边境晶石税官遇袭案",
    publicRumor: "港务局再次截获匿名密信，边境商路人心惶惶。",
    hiddenPlot: secretMarker
  }]
}, "自动同步", false, { recent: "港口平静。", ai: true, autoPolityDrama: 2 });

const consp21 = (w21B.polityConspiracies || []).find(c => c.hiddenPlot === secretMarker);
assert(consp21 && consp21.stage === 2 && consp21.status !== "resolved", "双层阴谋账本按阶段推进至第 2/3 阶段（发酵）");
const augDipBer = E.getPolityPerspectiveRelations(w21B, "augustum").find(r => r.otherId === "berens");
const berDipAug = E.getPolityPerspectiveRelations(w21B, "berens").find(r => r.otherId === "augustum");
assert(augDipBer && berDipAug && augDipBer.myView.includes("渗透伯伦斯") && berDipAug.myView.includes("警惕帝国使团"),
  "自主外交演化同步维护两国不对等双向视角（fromView / toView）");
assert(w21B.diplomacy.some(d => ((d.fromId === "vannia" && d.toId === "karash") || (d.fromId === "karash" && d.toId === "vannia")) && d.status === "war"),
  "张力越过战争阈值或 war 谱系正确触发两国正式宣战");
const sol21 = w21B.polities.find(p => p.id === "solentis");
assert(sol21.playerRep === 25 && sol21.playerStanding === "荣誉贵宾" && sol21.currentDecree.includes("护航特许令"),
  "政权声望与西幻阶位、当期法案准确更新");
// 关键防全知检查：编译世界书后，公开传闻与现世波及正常进入 mvuPlot，而未曝光的 hiddenPlot 与 secretAgenda 必须 0 字节泄露！
const b21B = E.compileWorldbookPromptBundle(w21B);
const allPromptOut21B = [b21B.overview, b21B.temporal, b21B.mvuPlot, b21B.mvuUpdate, b21B.flatFallback,
  ...Object.values(b21B.polities).map(x => x.text), ...Object.values(b21B.characters).map(x => x.text)].join("\n");
assert(b21B.mvuPlot.includes("<ac_envoy>") && (b21B.mvuPlot.includes("护航佣金") || b21B.mvuPlot.includes("拒载") || b21B.mvuPlot.includes("人心惶惶")),
  "远方自主博弈的公开传闻与现世波及通过 pendingPolityEcho 自然进入 depth:1 mvuPlot 并启用 <ac_envoy> 专属标签");
assert(!allPromptOut21B.includes(secretMarker) && !allPromptOut21B.includes(secretAgendaMarker),
  "未曝光的 hiddenPlot 机密黑幕与外交 secretAgenda 在全部正文世界书输出中 0 字节泄露");

// 玩家涉外互动：detectResidentPolity + 5 类西幻行动
const resPol21 = E.detectResidentPolity(w21B);
assert(resPol21?.polity?.id === "solentis" && resPol21.standing === "荣誉贵宾", "detectResidentPolity 准确识别主角当前所在政权与声望阶位");
for (const actKey of ["inquire", "assist", "negotiate", "disrupt", "trade"]) {
  const ir = E.interactWithPolity(w21B, "solentis", actKey, "重点关注晶石商路");
  assert(ir.ok && ir.cue?.once === true && ir.draftText.includes("索伦蒂斯") &&
    w21B.directorCues.some(c => c.id === ir.cue.id), `涉外行动 ${actKey} 写入 once:true directorCues 并生成西幻自然草稿`);
}

// 21C. 位面系统去鸡肋防误点验证（保留底层函数 + 卡片表面 0 裸露 plane-enter 按钮 + 导演工具折叠）
assert(typeof E.enterPlane === "function" && typeof E.returnFromPlane === "function", "底层 enterPlane / returnFromPlane 导出保持向后兼容");
const planeHtmlLog = [];
const planeHost = mockTavern({ autoCheckUpdate: false, promptMode: "inject" }, true, () => {}, ({ win }) => {
  const origCreate = win.document.createElement;
  win.document.createElement = tag => {
    const el = origCreate(tag);
    let _h = "";
    Object.defineProperty(el, "innerHTML", {
      get: () => _h,
      set: v => { _h = String(v || ""); if (_h.includes("位面裂隙观测与探索")) planeHtmlLog.push(_h); },
      configurable: true
    });
    return el;
  };
});
await planeHost.flush();
planeHost.click("open");
planeHost.click("tab", "rift");
planeHost.click("rift-sub", "planes");
await planeHost.flush();
const planeHtml = planeHtmlLog.at(-1) || "";
assert(planeHtml.includes("位面裂隙观测与探索") && planeHtml.includes('data-act="plane-investigate"') &&
  !planeHtml.includes('data-act="plane-enter"') &&
  planeHtml.includes('<details class="advanced"><summary>导演工具 · 手动切换异界位面驻留态') &&
  planeHtml.includes('data-act="plane-enter-manual"'),
  "位面页卡片表面 0 裸露 plane-enter 误触按钮，改为安全「调查裂隙异常」，手动折跃收拢至二级折叠导演工具");
planeHost.win.__aetherChronicleDispose();

// 21D. 去掉聊天外默认悬浮微卡 + 正文内五大「星轨纪年铭牌」无损 DOM 美化 + chat[i].mes 0 改动 + dispose 0 残留
assert(E.defaultSettings().showStoryBar === false && E.defaultSettings().inStoryFolio === true && E.defaultSettings().autoPolityDrama === "calendar_smart",
  "v6.2 默认设置：showStoryBar=false（0 外部悬浮条）、inStoryFolio=true、autoPolityDrama=calendar_smart（MVU 历法智能）");

function makeMiniEl(tag = "div") {
  const attrs = new Map(), children = [], listeners = {};
  const clsSet = new Set();
  const el = {
    tagName: String(tag).toUpperCase(),
    id: "",
    hidden: false,
    textContent: "",
    _innerHTML: "",
    style: { setProperty() {} },
    parentNode: null,
    children,
    listeners,
    get className() { return [...clsSet].join(" "); },
    set className(v) { clsSet.clear(); String(v || "").split(/\s+/).filter(Boolean).forEach(c => clsSet.add(c)); },
    classList: {
      add: c => clsSet.add(c),
      remove: c => clsSet.delete(c),
      contains: c => clsSet.has(c),
      toggle: (c, force) => { if (force === undefined) { if (clsSet.has(c)) clsSet.delete(c); else clsSet.add(c); } else if (force) clsSet.add(c); else clsSet.delete(c); }
    },
    get innerHTML() { return this._innerHTML; },
    set innerHTML(v) { this._innerHTML = String(v || ""); },
    setAttribute(k, v) { attrs.set(k, String(v)); if (k === "id") this.id = String(v); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    removeAttribute(k) { attrs.delete(k); },
    appendChild(child) {
      if (!child) return child;
      child.parentNode = this;
      children.push(child);
      return child;
    },
    insertBefore(newNode, refNode) {
      if (!newNode) return newNode;
      newNode.parentNode = this;
      const idx = refNode ? children.indexOf(refNode) : -1;
      if (idx >= 0) children.splice(idx, 0, newNode); else children.push(newNode);
      return newNode;
    },
    get nextSibling() {
      if (!this.parentNode) return null;
      const idx = this.parentNode.children.indexOf(this);
      return idx >= 0 ? (this.parentNode.children[idx + 1] || null) : null;
    },
    remove() {
      if (!this.parentNode) return;
      const idx = this.parentNode.children.indexOf(this);
      if (idx >= 0) this.parentNode.children.splice(idx, 1);
      this.parentNode = null;
    },
    addEventListener(k, fn) { listeners[k] = fn; },
    removeEventListener(k) { delete listeners[k]; },
    attachShadow() { return makeMiniEl("shadow"); },
    querySelectorAll(sel) {
      const sels = String(sel || "").split(",").map(s => s.trim()).filter(Boolean);
      const matchOne = (node, s) => {
        if (s.includes(" ")) {
          const [anc, desc] = s.split(/\s+/, 2);
          if (!matchOne(node, desc)) return false;
          let p = node.parentNode;
          while (p) { if (matchOne(p, anc)) return true; p = p.parentNode; }
          return false;
        }
        if (s.startsWith(".")) return node.classList.contains(s.slice(1));
        if (s.startsWith("[") && s.endsWith("]")) {
          const inner = s.slice(1, -1);
          const [k, v] = inner.split("=");
          const val = node.getAttribute(k);
          return v === undefined ? val !== null : val === v.replace(/^"|"$/g, "");
        }
        if (s.includes("[")) {
          const [base, rest] = s.split("[");
          const okBase = base.startsWith(".") ? node.classList.contains(base.slice(1)) : node.tagName.toLowerCase() === base.toLowerCase();
          return okBase && matchOne(node, "[" + rest);
        }
        return node.tagName.toLowerCase() === s.toLowerCase();
      };
      const out = [];
      const walk = n => {
        for (const ch of n.children) {
          if (sels.some(s => matchOne(ch, s))) out.push(ch);
          walk(ch);
        }
      };
      walk(this);
      return out;
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  };
  return el;
}

const folioChatRoot = makeMiniEl("div");
folioChatRoot.id = "chat";
const folioHead = makeMiniEl("head");
const folioBody = makeMiniEl("body");
let folioFilled = "", folioSubmitted = false;
const folioSendTa = { value: "", focus() {}, setSelectionRange() {}, dispatchEvent() { folioFilled = folioSendTa.value; } };
const folioSendForm = { parentNode: { insertBefore() { folioSubmitted = true; } } };
const sixBlocks = [
  ["ac_echo", "隔空回响｜友军｜星环密使·薇拉｜珍珠湾｜银片在潮汐钟声中浮现星砂纹路｜向老船长打听星砂银片 / 沿灯塔旧阶寻踪"],
  ["ac_envoy", "索伦蒂斯贸易联邦｜议会颁布新护航令｜深水港魔导晶石保税航线开放招标｜前往港务执政厅接洽 / 走访跨国商会"],
  ["ac_front", "星海裂隙保卫战｜82-38-25｜守军击退首波蚀潮魔导舰队｜固守防线 / 突袭裂隙锚点 / 战前交涉"],
  ["ac_rift", "永冬裂隙｜三阶交汇｜港口外海魔导指针剧烈偏转｜测试法则 / 深入探索 / 构筑封印"],
  ["ac_ripple", "白焰港立约｜议会提前引入法环监理｜旧港碑文多出一行银叶署名的附注｜查阅港务旧档"],
  ["ac_award", "索伦蒂斯声望升阶｜深水港荣誉贵宾徽记｜获准免关税通行自由港并调用执政厅公共藏书室｜查看徽记印纹"],
  ["ac_singularity", "异界机缘｜阶段1·初现｜白焰潮汐下的沉没星匣｜白焰港｜退潮石阶间浮出一只镌刻陌生星历的银铜秘匣｜查验秘匣封印"]
];
const rawFolioMsgs = sixBlocks.map(([t, body]) => `正文叙述……\n<${t}>${body}</${t}>`);
rawFolioMsgs.push("这一楼没有任何协议标签，但后台刚产生了大陆新公报。");

for (let i = 0; i < rawFolioMsgs.length; i++) {
  const mes = makeMiniEl("div");
  mes.className = "mes";
  mes.setAttribute("is_user", "false");
  const mt = makeMiniEl("div");
  mt.className = "mes_text";
  if (i < sixBlocks.length) {
    const [tag, body] = sixBlocks[i];
    const tagNode = makeMiniEl(tag);
    tagNode.textContent = body;
    mt.appendChild(tagNode);
    mt.innerHTML = rawFolioMsgs[i];
  } else {
    mt.innerHTML = rawFolioMsgs[i];
  }
  mes.appendChild(mt);
  folioChatRoot.appendChild(mes);
}

const folioHost = mockTavern({ autoCheckUpdate: false, promptMode: "inject" }, true, (start, chat) => {
  start.pendingPolityEcho = { polityName: "奥古斯提姆帝国", publicRumor: "帝国使团抵达深水港重议晶石关税。", spilloverToPlayer: "码头商行暂停散客赊账。" };
  chat.length = 0;
  chat.push({ is_user: true, mes: "开局推进" });
  for (const m of rawFolioMsgs) chat.push({ is_user: false, mes: m });
}, ({ win }) => {
  win.Event = class { constructor(t) { this.type = t; } };
  win.document.head = folioHead;
  win.document.body = folioBody;
  win.document.querySelectorAll = sel => folioChatRoot.querySelectorAll(sel);
  const origCreate = win.document.createElement;
  win.document.createElement = tag => {
    const t = String(tag).toLowerCase();
    if (t === "style" || t === "div") return makeMiniEl(t);
    return origCreate(tag);
  };
  win.document.getElementById = id => {
    if (id === "chat") return folioChatRoot;
    if (id === "send_textarea") return folioSendTa;
    if (id === "send_form") return folioSendForm;
    if (id === "aether-chronicle-folio-style") return folioHead.children.find(c => c.id === id) || folioBody.children.find(c => c.id === id) || null;
    return null;
  };
});
const rawFolioChatSnapshot = JSON.stringify(folioHost.chat);
await folioHost.flush();
folioHost.emit("character_message_rendered");
await folioHost.flush();

assert(!folioSubmitted, "默认关闭 showStoryBar 后不再向聊天输入框外插入悬浮微卡");
assert(folioHead.children.some(c => c.id === "aether-chronicle-folio-style"), "成功注入正文铭牌轻量化 Scoped CSS #aether-chronicle-folio-style");
const renderedCards = folioChatRoot.querySelectorAll(".ac-folio-card");
assert(renderedCards.length === 7 &&
  ["echo", "envoy", "front", "rift", "ripple", "award", "singularity"].every(k => renderedCards.some(c => c.classList.contains("ac-folio-" + k))) &&
  renderedCards.every(c => !c.innerHTML.includes("打开纪年仪") && !c.innerHTML.includes("星轨图 ›")),
  "七大玩法专属标签全部无损原地渲染为静谧自然文书卡片（echo/envoy/front/rift/ripple/award/singularity），零外挂式跳转按钮");
// 点击第一张铭牌的草稿按钮：填入输入框但不自动发送
renderedCards[0].listeners.click({
  stopPropagation() {},
  target: { closest: sel => sel === "[data-ac-draft]" ? { getAttribute: () => "向老船长打听星砂银片" } : null }
});
assert(folioFilled === "向老船长打听星砂银片", "点击铭牌行动草稿按钮仅填入输入框，绝不自动发送");
// 第 6 楼无协议标签 → 绝不再往楼层底部强塞 .ac-floor-seal 外挂黑框！
const floorSeals = folioChatRoot.querySelectorAll(".ac-floor-seal");
assert(floorSeals.length === 0, "v6.1.2：无协议标签楼层底部保持纯净，0 自动挂载 .ac-floor-seal 外挂黑框");
assert(JSON.stringify(folioHost.chat) === rawFolioChatSnapshot, "正文内铭牌美化全程 100% 无损，chat[i].mes 原文 0 字节改动");
folioHost.win.__aetherChronicleDispose();
assert(!folioHead.children.some(c => c.id === "aether-chronicle-folio-style") &&
  folioChatRoot.querySelectorAll(".ac-folio-card").length === 0 &&
  folioChatRoot.querySelectorAll(".ac-floor-seal").length === 0,
  "dispose() 彻底移除铭牌样式与所有生成的 DOM 节点，0 残留");

// 21E. 三态就绪对账器防漏楼验证（纯翻看旧 Swipe 0 调用 + Swipe 重生成 + Continue 续写 + MVU 延迟 + MVU 15s 超时自愈）
const recHost = host5({
  prefs: { autoRealtimeSync: true, autoSyncEvery: 1, syncOnMvuOnly: false },
  seed: ({ state, chat, start, data }) => {
    const s0 = E.deepClone(start); s0.currentEraName = "旧卡零号";
    const s1 = E.deepClone(start); s1.currentEraName = "旧卡一号";
    chat[1].swipes = ["旧楼零号。", "旧楼一号。"];
    chat[1].swipe_id = 0;
    state.floors.set(1, { ...data(1), aether_chronicle: injectedArchive(s0) });
  }
});
await recHost.flush();
assert(recHost.calls.length === 0, "启动静默不调用模型");

// 场景 1：纯左右翻看旧 Swipe（无 generation_started / message_received）→ 0 模型调用！
const s1World = world41(); s1World.currentEraName = "纯翻旧卡";
recHost.chat[1].swipe_id = 1;
recHost.chat[1].mes = "旧楼一号。";
recHost.state.floors.set(1, { ...recHost.state.floors.get(1), aether_chronicle: injectedArchive(s1World) });
recHost.emit("message_swiped");
await recHost.flush();
assert(recHost.saved().currentEraName === "纯翻旧卡" && recHost.calls.length === 0,
  "场景 1：纯左右翻看旧 Swipe 仅恢复镜像，严格 0 模型调用");

// 场景 2：划卡重生成（Swipe Regenerate：generation_started -> message_swiped -> 新文本 message_received -> generation_ended）
recHost.emit("generation_started");
recHost.chat[1].swipe_id = 2;
recHost.chat[1].mes = "";
recHost.emit("message_swiped"); // 凭证存活期收到 swiped 绝不误杀！
await recHost.tick();
recHost.chat[1].mes = "划卡重新生成的全新港口夜谈。";
recHost.emit("message_received");
recHost.emit("generation_ended");
await recHost.flush();
assert(recHost.calls.length === 1, `场景 2：划卡重生成保留凭证并触发同步入档，实测 calls=${recHost.calls.length}`);

// 场景 3：继续生成（Continue：同一楼文本续写变长，指纹改变）
recHost.emit("generation_started");
recHost.chat[1].mes += " 随后钟楼敲响了午夜的最后一记。";
recHost.emit("message_received");
recHost.emit("generation_ended");
await recHost.flush();
assert(recHost.calls.length === 2, `场景 3：Continue 续写改变楼层指纹后精准触发同步，不漏更，实测 calls=${recHost.calls.length}`);

// 场景 4：MVU 延迟落定（mvu_start -> generation_ended 先到 -> mvu_end 延后落定）
recHost.chat.push({ is_user: true, mes: "继续前行" });
recHost.emit("message_sent");
recHost.emit("generation_started");
recHost.chat.push({ is_user: false, mes: "第 3 楼正文结束，但 MVU 还在解析中。" });
recHost.emit("mvu_start");
recHost.emit("message_received");
recHost.emit("generation_ended");
// 此时 MVU 尚未结束，mvu_end 到来后 180ms 落定应通过 handleFloorSettled("mvu_ended") 完成对账并触发同步
recHost.emit("mvu_end", { stat_data: { 世界: { 当前地点: "白焰港" } } }, {});
await recHost.flush();
assert(recHost.calls.length === 3, `场景 4：MVU 延迟落定后自动对账并完成同步，实测 calls=${recHost.calls.length}`);

// 场景 5：MVU 异常中断永不发 mvu_end → 15 秒超时自愈锁自动归零并触发 mvu_timeout 对账！
recHost.chat.push({ is_user: true, mes: "进入裂隙" });
recHost.emit("message_sent");
recHost.emit("generation_started");
recHost.chat.push({ is_user: false, mes: "第 5 楼正文完成，但 MVU 意外卡死未发结束事件。" });
recHost.emit("mvu_start"); // 故意永远不发 mvu_end！
recHost.emit("message_received");
recHost.emit("generation_ended");
await recHost.flush(); // flush 会推进 15000ms busyTimer 触发超时自愈！
assert(recHost.calls.length === 4, `场景 5：MVU 异常卡死时 15s 超时自愈归零并完成本楼同步，绝不锁死整局，实测 calls=${recHost.calls.length}`);
recHost.win.__aetherChronicleDispose();

// 21F. v6.1.0 回归：设置抽屉、规则与机制透视抽屉、政权抽屉真实渲染零 ReferenceError + 缺省 hiddenPlot 阴谋不报错 + 全页签遍历无报错
let trayEl = { innerHTML: "", focus() {} };
const uiSmoke = host5({
  prefs: { autoCheckUpdate: false },
  seed: ({ win }) => {
    const origCreate = win.document.createElement;
    win.document.createElement = tag => {
      const el = origCreate(tag);
      const origQ = el.querySelector;
      el.querySelector = sel => sel === ".tray" ? trayEl : (origQ ? origQ(sel) : null);
      return el;
    };
  }
});
await uiSmoke.flush();
uiSmoke.click("open");
uiSmoke.click("settings");
await uiSmoke.flush();
assert(trayEl.innerHTML.includes("诸国军事与外交演进步频") && trayEl.innerHTML.includes("v7.1.1") && trayEl.innerHTML.includes("MVU 历法智能") && trayEl.innerHTML.includes("本插件当前占用 localStorage"),
  "21F：设置抽屉真实渲染成功并包含 v7.1.1、MVU 历法智能步频与 localStorage 体积监控（绝无 mvu_plot is not defined）");
uiSmoke.click("rules");
await uiSmoke.tick();
assert(trayEl.innerHTML.includes("全部 6 卷核心硬规则 + 高贵双模纯 EJS 核心已写入独立世界书") && trayEl.innerHTML.includes("当前所在国六大国态环境传导实时状态") && trayEl.innerHTML.includes("主 MVU 统一账本") && trayEl.innerHTML.includes("卷一·总则") && trayEl.innerHTML.includes("卷六·美化") && trayEl.innerHTML.includes("实时运转透视") && trayEl.innerHTML.includes("本轮实际发给 AI 的 3 条动态数据槽全文预览"),
  "21F：顶栏 [规则] 抽屉真实渲染成功（展示 6 卷明文硬规则目录、高贵双模纯 EJS 说明、六大国态传导实时状态、主 MVU 账本预览、实时运转透视与发信预览）");
uiSmoke.click("polity", "augustum");
await uiSmoke.tick();
assert(trayEl.innerHTML.includes("主角在本国声望与涉外行动") && trayEl.innerHTML.includes("本国视角下的对外关系"),
  "21F：政权详情抽屉真实渲染成功（含声望涉外与双向对外视角）");
uiSmoke.click("close-sheet");
for (const tab of ["overview", "nations", "people", "rift", "history"]) {
  uiSmoke.click("tab", tab);
  await uiSmoke.tick();
  assert(uiSmoke.html().length > 100, `21F：切换至页签 ${tab} 渲染正常无异常`);
}
uiSmoke.win.__aetherChronicleDispose();

const w21f = world41();
E.sanitizeWorldData(w21f);
for (const k of ["conspiracy", "spy", "proxy"]) {
  const res21f = E.applyMidgameRebuild(w21f, {
    hasMajorChange: true,
    autonomousGeopolitics: [{ fromId: "augustum", toId: "lusentia", kind: k, headline: "测试缺省黑幕" + k, publicRumor: "边境酒馆议论纷纷" }]
  }, "自动同步", false, { ai: true, autoPolityDrama: 1 });
  assert(res21f.applied, `21F：${k} 缺省 hiddenPlot 正常回退默认黑幕，绝不抛 secretAgenda is not defined`);
}
assert(w21f.polityConspiracies.length >= 1 && Boolean(w21f.polityConspiracies[0].hiddenPlot), "21F：缺省黑幕自动安全补全至后台账本");

// 21G. 7 套原生酒馆正文美化正则（dist/regex/*.json）+ 世界书明文规则卫生验证
const regexDir = path.join(dir, "dist", "regex");
const regexIndex = JSON.parse(fs.readFileSync(path.join(regexDir, "regex-pack-index.json"), "utf8"));
const regexFiles = fs.readdirSync(regexDir).filter(f => f.startsWith("正则") && f.endsWith(".json")).sort();
assert(Array.isArray(regexIndex) && regexIndex.length === 7 && regexFiles.length === 7, "dist/regex 完整产出 7 套独立酒馆正则 JSON 与合集索引");
const forbiddenAncient21 = /朝局|朝野|官差|商帮|驿报|襄助|枢密重客|受缉忌惮|合纵连横|图穷匕见|通商互市|旧朝遗老|朝廷|衙门|客栈/;
const emojiRe21 = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
for (const e of Object.values(wbStandalone.entries)) {
  assert(!emojiRe21.test(e.content) && !forbiddenAncient21.test(e.content), `独立世界书条目 ${e.comment} 零 Emoji 且零古风词`);
}
const regexSamples = [
  ["ac_echo", "<ac_echo>隔空回响｜友军｜星环密使·薇拉｜珍珠湾｜潮汐钟声中银片浮现星砂纹路｜向老船长打听</ac_echo>"],
  ["ac_envoy", "<ac_envoy>索伦蒂斯贸易联邦｜议会颁布护航令｜深水港魔导晶石航线开放｜前往港务执政厅</ac_envoy>"],
  ["ac_front", "<ac_front>星海裂隙保卫战｜82-38-25｜守军稳住港外灯塔防线｜固守防线 / 突袭锚点</ac_front>"],
  ["ac_rift", "<ac_rift>永冬裂隙｜三阶交汇｜海面凝霜且罗盘偏转｜测定坐标 / 构筑封印</ac_rift>"],
  ["ac_ripple", "<ac_ripple>白焰港立约｜议会提前设立法环监理｜碑文尾部多出一行银叶附注｜查阅旧档</ac_ripple>"],
  ["ac_award", "<ac_award>索伦蒂斯声望升阶｜荣誉贵宾徽记｜免除自由港入港税并开放执政厅藏书室｜检视徽记</ac_award>"],
  ["ac_singularity", "<ac_singularity>异界机缘｜阶段1·初现｜白焰潮汐下的沉没星匣｜白焰港｜退潮石阶间浮出一只镌刻陌生星历的银铜秘匣｜查验秘匣封印</ac_singularity>"]
];
for (let i = 0; i < regexFiles.length; i++) {
  const rf = JSON.parse(fs.readFileSync(path.join(regexDir, regexFiles[i]), "utf8"));
  assert(rf.markdownOnly === true && rf.promptOnly === false && rf.runOnEdit === true &&
    Array.isArray(rf.placement) && rf.placement.length === 1 && rf.placement[0] === 2 &&
    rf.replaceString.includes('data-ac-regex="1"') &&
    !rf.replaceString.includes("打开纪年仪") && !rf.replaceString.includes("星轨图") &&
    !emojiRe21.test(rf.replaceString) && !forbiddenAncient21.test(rf.replaceString),
    `正则 ${rf.scriptName} 契约规范（markdownOnly=true, promptOnly=false, placement=[2], 零外挂按钮/Emoji/古风词）`);
  const m = /^\/([\s\S]+)\/([gimsuy]*)$/.exec(rf.findRegex);
  assert(m, `正则 ${rf.scriptName} findRegex 格式有效`);
  const rx = new RegExp(m[1], m[2]);
  const [tagName, sample] = regexSamples[i];
  const outHtml = sample.replace(rx, rf.replaceString);
  assert(outHtml !== sample && outHtml.includes('data-ac-regex="1"') && !outHtml.includes(`<${tagName}>`),
    `正则 ${rf.scriptName} 可精准将 <${tagName}> 渲染为自然西幻文书卡片`);
  // 额外验证换行与精简字段容错（大幅提升 AI 实战命中率）
  const multilineSample = `<${tagName}>\n测试势力｜测试局势\n｜测试摘要\n</${tagName}>`;
  const multiOut = multilineSample.replace(rx, rf.replaceString);
  assert(multiOut.includes('data-ac-regex="1"') && !multiOut.includes(`<${tagName}>`),
    `正则 ${rf.scriptName} 完美兼容换行与精简字段`);
}

// 21H. v6.1.1 专项回归：修复诸国自主外交不演化的四大根因（群像助手共存不误杀 + politySyncCount 独立步频 + 纯地缘回复过格式校验 + 国名简称/from-to 容错）
const w21h = world41();
w21h.archiveInitialized = true;
w21h.politySyncCount = 3; // 模拟每 1 轮同步清零 turns 后，第 4 轮应命中 autoPolityDrama=4
w21h.autoProgress = { turns: 0, lastReply: "" };
const ensembleYield21h = E.detectEcosystemYield({ 事件: { 群像助手: { 活跃: { "艾琳": { 地点: "白焰港", 状态: "巡查" } } } } }, "", { hasEnsemble: true }, w21h);
assert(ensembleYield21h.ensembleDetected && ensembleYield21h.shouldQuietDrama && !ensembleYield21h.shouldQuietRumor,
  "21H：存在《群像助手》时仅礼让微观私下暗流，不静默宏观地缘");
const prompt21h = E.buildArchivePrompts(w21h, E.archiveSources({}, "我们在港口闲聊。"), { autoPolityDrama: 4, yieldState: ensembleYield21h });
assert(prompt21h.systemPrompt.includes("autonomousGeopolitics") && prompt21h.systemPrompt.includes("不要直接返回空") &&
  prompt21h.userPrompt.includes("本轮诸国自主博弈焦点势力对"),
  "21H：装有《群像助手》且 autoPolityDrama=4 时，凭借 politySyncCount=3 精准触发诸国自主外交推演，绝不被误杀");
// 纯诸国博弈日常回复（无 events/characterUpdates/polityChanges）必须通过 normalizeArchivePayload + archiveFormatError，且支持简称 + from/to 别名！
const rawGeoOnly = JSON.stringify({
  data: {
    geopolitics: [{
      from: "奥古斯提姆", to: "索伦蒂斯", kind: "embargo",
      headline: "魔导晶石海运关税僵局",
      publicRumor: "帝国海事署宣布对自由联邦船队加征三成晶石过境税。",
      tensionDelta: -22
    }],
    standingUpdates: [{ name: "索伦蒂斯", repDelta: 6, currentDecree: "《自由港商船护航补贴令》" }]
  }
});
const norm21h = E.normalizeArchivePayload(JSON.parse(rawGeoOnly));
assert(Array.isArray(norm21h.autonomousGeopolitics) && norm21h.autonomousGeopolitics.length === 1 &&
  Array.isArray(norm21h.polityStandingUpdates) && norm21h.polityStandingUpdates.length === 1,
  "21H：normalizeArchivePayload 正确拆包 data 壳并归一 geopolitics / standingUpdates 别名");
const geoPassRes = await E.runAutopilotPass(w21h, E.archiveSources({}, "日常喝茶。"), { apiBaseUrl: "https://mock.test/v1", apiKey: "k", apiModel: "mock" }, {
  createAbortController: () => new AbortController(),
  hostFetch: async () => ({ ok: true, status: 200, text: async () => JSON.stringify({ choices: [{ message: { content: rawGeoOnly } }] }) })
}, { autoPolityDrama: 4, yieldState: ensembleYield21h });
assert(geoPassRes.route === "custom" && !geoPassRes.reason && geoPassRes.parsed?.autonomousGeopolitics?.length === 1,
  "21H：日常楼仅返回诸国地缘博弈 JSON 时 100% 通过 archiveFormatError，绝不被误判丢弃");
const apply21h = E.applyMidgameRebuild(w21h, geoPassRes.parsed, "自动同步", false, { ai: true, autoPolityDrama: 4, yieldState: ensembleYield21h });
assert(apply21h.applied && apply21h.summary.includes("1项诸国地缘博弈") && apply21h.summary.includes("1项政权声望") &&
  w21h.diplomacy.some(d => ((d.fromId === "augustum" && d.toId === "solentis") || (d.fromId === "solentis" && d.toId === "augustum")) && d.status === "embargo") &&
  w21h.polities.find(p => p.id === "solentis").playerRep === 6,
  "21H：国名简称（奥古斯提姆/索伦蒂斯）与 from/to 键名容错匹配成功，双边外交与声望真实演进");

// 21I. v6.2.0 专项验证：MVU 历法半天/一天军事与外交演化 + 战时半日加速 + 时空穿越防炸重锚（Epoch Re-anchor）+ 穿回原时代无缝续接 + 多日旅途合批推演
const tAm = E.parseDestinyTime("复兴纪元488年8月5日 上午");
const tPm = E.parseDestinyTime("复兴纪元488年8月5日 黄昏");
const tNextAm = E.parseDestinyTime("复兴纪元488年8月6日 09:30");
const tShip5d = E.parseDestinyTime("复兴纪元488年8月11日 上午");
const tPast = E.parseDestinyTime("复兴纪元410年3月12日 上午");
const tBackReturn = E.parseDestinyTime("复兴纪元488年8月12日 下午");
assert(tAm.halfPhase === 0 && tPm.halfPhase === 1 && (tPm.halfDayUnits - tAm.halfDayUnits) === 1 && (tNextAm.halfDayUnits - tAm.halfDayUnits) === 2,
  "21I：parseDestinyTime 精准解析上午/黄昏与 24h 时钟为半天刻度");

const wCal = world41();
wCal.archiveInitialized = true;
// 先确保和平态（清除默认 war，若有）
for (const d of (wCal.diplomacy || [])) if (d.status === "war") d.status = "embargo";
// 1) 初始锚定在 8月5日上午
const gInit = E.evaluatePolityTimeGate(wCal, tAm, "calendar_smart");
assert(!gInit.due && gInit.reanchored && gInit.calendarDriven, "21I：首次读到 MVU 时间自动建立初始锚点，不虚空乱刷");
E.commitPolityClock(wCal, gInit, false);
// 2) 和平期只过了半天（8月5日黄昏）→ 不触发（和平每 1 天）
const gHalfPeace = E.evaluatePolityTimeGate(wCal, tPm, "calendar_smart");
assert(!gHalfPeace.due && gHalfPeace.elapsedDays === 0.5 && !gHalfPeace.isWar, "21I：和平期仅推进半天不触发（等待满 1 天）");
// 3) 爆发战争后，仅推进半天 → 自动提速为战时半日触发！
E.applyDiplomacyAction(wCal, "augustum", "lusentia", "war", "边境正式宣战");
const gHalfWar = E.evaluatePolityTimeGate(wCal, tPm, "calendar_smart");
assert(gHalfWar.due && gHalfWar.isWar && gHalfWar.thresholdHalfDays === 1 && gHalfWar.elapsedDays === 0.5,
  "21I：进入战争态后 calendar_smart 自动提速为每半天（0.5 天）演化军情");
const warPrompt21i = E.buildArchivePrompts(wCal, E.archiveSources({}, "前线哨兵来报。"), { autoPolityDrama: "calendar_smart", parsedMvuTime: tPm });
assert(warPrompt21i.systemPrompt.includes("战时军事与外交演化") && warPrompt21i.systemPrompt.includes("0.5 天"),
  "21I：战时提示词自动携带半天战局跨度与军事调动指引");
E.commitPolityClock(wCal, gHalfWar, true);
// 4) 坐船 5 天多日旅途（8月5日黄昏 → 8月11日上午，5.5天）→ 合并 1 次汇总推演，绝不连调多次！
const gShip = E.evaluatePolityTimeGate(wCal, tShip5d, "calendar_smart");
assert(gShip.due && gShip.elapsedDays === 5.5 && gShip.reason.includes("合并 1 次汇总推演"),
  "21I：正常多日赶路（5.5天）合并单次汇总推演");
E.commitPolityClock(wCal, gShip, true);
// 5) 时空穿越回 78 年前（复兴410年）→ 触发时空倒流自动重锚（Re-anchor），0 误刷战争！
const gTravelPast = E.evaluatePolityTimeGate(wCal, tPast, "calendar_smart");
assert(!gTravelPast.due && gTravelPast.reanchored && gTravelPast.reason.includes("重锚"),
  "21I：时空穿越回过去（复兴410年）自动重锚基准，严禁按差值爆刷战争");
E.commitPolityClock(wCal, gTravelPast, false);
// 6) 穿越返回原时代（复兴488年8月12日下午，距 8月11日上午刚好 +1.5 天）→ 自动从 485 时代桶无缝续接计时并正常触发！
const gReturn = E.evaluatePolityTimeGate(wCal, tBackReturn, "calendar_smart");
assert(gReturn.due && gReturn.resumedEra && gReturn.elapsedDays === 1.5,
  "21I：穿越返回原时代后自动从时代桶无缝续接原计时（距上次 1.5 天）并正常触发演化");

// 21J. v6.3.0 专项验证：严防 TT 10MB localStorage 爆满（热更新代码与楼层快照环 0 写入 localStorage + compactWorldForStorage 剥离冗余 + 旧聊自动淘汰）+ 硬严谨核心规则验证
const bigWorld = world41();
bigWorld.polities[0].worldbookLore = "超长静态世界书原典".repeat(3000);
bigWorld.characters.player = { id: "player", name: "主角", worldbookProfile: "超长静态人物档案".repeat(2500) };
bigWorld.lastReceipt = { packet: "超大预览".repeat(2000) };
const compactW = E.compactWorldForStorage(bigWorld, { forFloor: true });
assert(compactW.polities[0].worldbookLore === "" && compactW.characters.player.worldbookProfile === "" && compactW.lastReceipt === null &&
  JSON.stringify(compactW).length < JSON.stringify(bigWorld).length * 0.6,
  "21J：compactWorldForStorage 精准剥离静态可重算大字段，存档体积骤减");
assert(loaderPkg.content.includes("aether_chronicle_idb_v1") && !loaderPkg.content.includes('localStorage.setItem(CACHE_KEY'),
  "21J：热更新外壳 1MB+ 代码缓存完全迁移至 IndexedDB，严禁写入 localStorage 挤占 TT 10MB 配额");
assert(wbStandalone.entries["0"].content.includes("三级优先级仲裁法则") && wbStandalone.entries["0"].content.includes("四条绝对禁止红线") &&
  wbStandalone.entries["1"].content.includes("六大国态强制传导硬表") && wbStandalone.entries["1"].content.includes("战区戒严") &&
  wbStandalone.entries["2"].content.includes("声望单楼变动硬上限") && wbStandalone.entries["2"].content.includes("生命层级 1~7 × 奖励品质硬映射表") &&
  wbStandalone.entries["3"].content.includes("先祖因果篡改危机三阶段硬规") && wbStandalone.entries["3"].content.includes("四重因果连锁") &&
  wbStandalone.entries["4"].content.includes("2 席并发上限") && wbStandalone.entries["4"].content.includes("历史偏离度四档现世梯度差异硬表") &&
  wbStandalone.entries["5"].content.includes("何时必出") && wbStandalone.entries["5"].content.includes("<ac_ripple>"),
  "21J：独立世界书 6 卷明文规则完整覆盖 P0/P1/P2 红线、六大国态传导、声望与层级品质硬表、先祖因果博弈、偏离度四档与六大标签矩阵");
// 模拟旧版 2.2MB 热更新缓存 + 楼层环滞留在 localStorage 时，purgeLegacyCache 自动识别并清空
const memLs = new Map([
  ["aether_chronicle_loader_cache", "x".repeat(500000)],
  ["aether_chronicle_v3_floors_v1_chat1", "y".repeat(200000)],
  ["aether_chronicle_v3_chat1", "{\"ok\":1}"],
  ["aether_chronicle_settings_v3", "{\"apiKey\":\"keep\"}"]
]);
const fakeLs = {
  get length() { return memLs.size; },
  key: i => Array.from(memLs.keys())[i] ?? null,
  getItem: k => memLs.has(k) ? memLs.get(k) : null,
  setItem: (k, v) => memLs.set(k, String(v)),
  removeItem: k => memLs.delete(k)
};
const poll21j = E.inspectCachePollution(fakeLs);
assert(poll21j.heavyKeys.length === 2 && poll21j.heavyBytes > 1000000, "21J：inspectCachePollution 精准核算 UTF-16 字节并识别大体积冗余键");
const purged21j = E.purgeLegacyCache(fakeLs, { keepApi: true });
assert(purged21j.removedCount === 2 && !memLs.has("aether_chronicle_loader_cache") && !memLs.has("aether_chronicle_v3_floors_v1_chat1") &&
  memLs.has("aether_chronicle_settings_v3") && memLs.has("aether_chronicle_v3_chat1"),
  "21J：purgeLegacyCache 瞬间释放旧版热更新缓存与楼层快照环，同时完整保留设置与当前存档");

console.log("[PASS] 21. v6.3.0 防 TT 10MB localStorage 瘦身（IndexedDB 分流）+ 顶级核心级硬严谨规则 + MVU 历法演化全通关");

// ===== 22. v7.0.0 全面红队总验收（9条目6卷典籍 + 绝对0古风/0Emoji + TT 10MB 瘦身闭环 + 先祖因果博弈与四重连锁 + 主 MVU 统一账本 + 六大国态强传导 + UI 端到端） =====

// 22A. 独立世界书 3 条自动数据槽中文注释 + 全量双源回退（uid 6/7/8）
for (const [uid, field] of [["6", "overview"], ["7", "mvuPlot"], ["8", "mvuUpdate"]]) {
  const ent = wbStandalone.entries[uid];
  assert(ent && ent.content.includes("【自动数据槽·无需修改】") && ent.content.includes("window.__aetherChronicleArchive") && ent.content.includes("getvar"),
    `22A：独立世界书数据槽 uid=${uid} 包含中文注释与双源读取模板`);
  let gvHits = 0;
  const gvFn = k => { gvHits++; return k === `aether_chronicle.prompt.${field}` ? `fallback_${field}` : ""; };
  assert(evalTemplateDual(ent.content, { window: {}, getvar: gvFn }) === `fallback_${field}` && gvHits === 1,
    `22A：uid=${uid} 首帧安全回退 getvar`);
  gvHits = 0;
  assert(evalTemplateDual(ent.content, { window: { __aetherChronicleArchive: () => null }, getvar: gvFn }) === "" && gvHits === 0,
    `22A：uid=${uid} 脚本返回 null 时严禁误读过期 getvar`);
  assert(evalTemplateDual(ent.content, { window: { __aetherChronicleArchive: () => ({ prompt: { [field]: `live_${field}` } }) }, getvar: gvFn }) === `live_${field}`,
    `22A：uid=${uid} 优先读取 window 实时镜像`);
}

// 22B. 绝对 0 古风词（43 词严苛全库扫描，含 v7.0.1 查出的隐蔽微古风词）+ 0 系统 Emoji 全量扫描
const strictAncientRe22 = /朝局|朝野|官差|商帮|驿报|襄助|枢密重客|受缉忌惮|合纵连横|图穷匕见|通商互市|旧朝遗老|朝廷|衙门|客栈|宗族|谱牒|勋贵|世交|世仇|护谱|溯源修谱|太史官|官吏|官库|皇朝|旧朝|家法|族长|宗祠|钦差|圣旨|公堂|江湖|武林|镖局|前朝历史|旧精灵王庭遗老|旧王庭遗老|巡林校尉|下嫁西境|联邦衣钵|肇始/g;
const strictEmojiRe22 = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;
const scanTargets22 = [
  ...fs.readdirSync(path.join(dir, "src")).filter(f => f.endsWith(".js")).map(f => path.join("src", f)),
  "build.mjs",
  `aether-chronicle-${curTag}.js`,
  `世界书-虚海纪年仪-动态联动书-${curTag}.json`,
  `酒馆助手脚本-虚海纪年仪-云端热更新外壳-${curTag}.json`,
  ...regexFiles.map(f => path.join("dist", "regex", f)),
  "README.md",
  "CHANGELOG.md"
];
for (const relPath of scanTargets22) {
  const txt = fs.readFileSync(path.join(dir, relPath), "utf8");
  const badAncient = [...new Set(txt.match(strictAncientRe22) || [])];
  const badEmoji = [...new Set(txt.match(strictEmojiRe22) || [])];
  assert(badAncient.length === 0, `22B：${relPath} 严禁残留任何古风词，实测命中=${badAncient.join(",")}`);
  assert(badEmoji.length === 0, `22B：${relPath} 严禁残留任何系统 Emoji，实测命中=${badEmoji.join(",")}`);
}

// 22C. TT 10MB 内存根治强化验证（commitFloorArchive 楼层瘦身落盘 + purge-all 清空 IndexedDB & 主 MVU）
let idbDeleted22 = false;
const slimHost22 = host5({
  seed: ({ start, store, win }) => {
    start.polities[0].worldbookLore = "冗余大块世界书文本".repeat(600);
    start.characters.player = { id: "player", name: "主角", worldbookProfile: "冗余人物设定文本".repeat(400) };
    start.lastReceipt = { packet: "超大收据预览".repeat(400) };
    store.set(E.STORAGE_PREFIX + "red41", JSON.stringify(start));
    win.indexedDB = {
      deleteDatabase: name => {
        if (name === "aether_chronicle_idb_v1") idbDeleted22 = true;
        const req = {};
        setTimeout(() => req.onsuccess?.(), 0);
        return req;
      }
    };
  }
});
await slimHost22.flush();
const floorArch22 = slimHost22.state.floors.get(1)?.aether_chronicle;
assert(floorArch22 && floorArch22.world &&
  floorArch22.world.polities[0].worldbookLore === "" &&
  !floorArch22.world.characters?.player?.worldbookProfile &&
  floorArch22.world.lastReceipt === null &&
  !Object.hasOwn(floorArch22.prompt || {}, "flatFallback"),
  "22C：commitFloorArchive 落盘楼层镜像自动剥离 worldbookLore / worldbookProfile / lastReceipt / flatFallback，彻底防止楼层变量膨胀");
slimHost22.click("purge-all");
slimHost22.click("accept");
await slimHost22.flush();
assert(idbDeleted22, "22C：purge-all 同步彻底清空 IndexedDB (aether_chronicle_idb_v1)");

// 22D. 六大国态（derivePolityMacroState）全覆盖测试
const wState22 = world41();
const expectedStates22 = [];
// 1) 和平稳态
for (const d of (wState22.diplomacy || [])) { d.status = "truce"; d.tension = 0; }
wState22.currentLocation = "珍珠湾";
const msPeace = E.derivePolityMacroState(wState22, "solentis");
assert(msPeace.stateKey === "peaceful" && msPeace.priceMod && msPeace.patrolLevel && msPeace.guildShift && msPeace.sceneBrief,
  `22D：和平稳态判定准确，实测=${msPeace.stateKey}`);
expectedStates22.push(msPeace.stateKey);
// 2) 改制新生
const solPol22 = wState22.polities.find(p => p.id === "solentis");
solPol22.status = "改制新生·议会过渡期";
const msReform = E.derivePolityMacroState(wState22, "solentis");
assert(msReform.stateKey === "reformed_dawn" && msReform.priceMod.includes("15%") && msReform.sceneBrief.length > 10, `22D：改制新生判定准确，实测=${msReform.stateKey}`);
expectedStates22.push(msReform.stateKey);
solPol22.status = "商贸繁荣";
// 3) 边境摩擦（双边张力 <= -30 或存在活跃跨国阴谋）
const solAugDip = wState22.diplomacy.find(d => (d.fromId === "solentis" && d.toId === "augustum") || (d.fromId === "augustum" && d.toId === "solentis"));
if (solAugDip) { solAugDip.tension = -40; solAugDip.status = "neutral"; }
else wState22.diplomacy.push({ id: "dip_border_22", fromId: "solentis", toId: "augustum", status: "neutral", tension: -40, label: "边境摩擦" });
const msBorder = E.derivePolityMacroState(wState22, "solentis");
assert(msBorder.stateKey === "border_friction" && msBorder.priceMod.includes("15%") && msBorder.patrolLevel.length > 4, `22D：边境摩擦判定准确，实测=${msBorder.stateKey}`);
expectedStates22.push(msBorder.stateKey);
// 4) 贸易禁运
E.applyDiplomacyAction(wState22, "solentis", "augustum", "embargo", "魔导晶石关税禁运");
const msEmbargo = E.derivePolityMacroState(wState22, "solentis");
assert(msEmbargo.stateKey === "trade_embargo" && msEmbargo.priceMod.includes("25%"), `22D：贸易禁运判定准确并输出物价浮动，实测=${msEmbargo.stateKey}/${msEmbargo.priceMod}`);
expectedStates22.push(msEmbargo.stateKey);
// 5) 全面交战
E.applyDiplomacyAction(wState22, "solentis", "augustum", "war", "海湾正式宣战");
const msWar = E.derivePolityMacroState(wState22, "solentis");
assert(msWar.stateKey === "total_war" && msWar.priceMod.includes("40%"), `22D：全面交战判定准确并输出战时物价与军管，实测=${msWar.stateKey}/${msWar.priceMod}`);
expectedStates22.push(msWar.stateKey);
// 6) 战区戒严（当前城邦或本国爆发活跃次元战线）
E.startDimensionalWar(wState22, "parallel", { settlementId: pearl });
const msMartial = E.derivePolityMacroState(wState22, "solentis");
assert(msMartial.stateKey === "war_martial" && msMartial.priceMod.includes("60%"), `22D：战区戒严判定最高优先并输出军管传导，实测=${msMartial.stateKey}/${msMartial.priceMod}`);
expectedStates22.push(msMartial.stateKey);
assert(new Set(expectedStates22).size === 6, "22D：六大西幻国态全部精准区分且各具物价/盘查/公会/街景传导");

// 22E. 先祖因果博弈 & 改写祖先四重因果连锁全链路测试
const wAnc22 = D.createDemoSandboxState();
wAnc22.currentLocation = "银帆城";
const advAnc = E.spawnTemporalAdversary(wAnc22, "future", { stance: "hostile", presenceMode: "echo", futureYear: 525, polityId: "lusentia", name: "蚀史篡改者·莫雷" });
advAnc.quest.enemyBase = 70;
const sylEdgeBefore = wAnc22.lineageEdges.find(e => (e.fromId === "player" && e.toId === "npc_sylva") || (e.fromId === "npc_sylva" && e.toId === "player"));
const tensionBefore22 = Number(sylEdgeBefore?.tension ?? 15);
// 1) 启动阶段 1 细微失真（不失忆、不抹杀现世情谊、先祖异象段不剧透幕后强敌）
const tamp1 = E.triggerAncestorTamper(wAnc22, { targetCharId: "npc_sylva", tamperType: "rivalry", linkedAdversaryId: advAnc.id, force: true });
assert(tamp1 && tamp1.status === "active" && tamp1.stage === 1 && tamp1.erosion >= 1 && tamp1.erosion <= 33 &&
  tamp1.targetCharId === "npc_sylva" && tamp1.inWorldOmen.length >= 10,
  "22E：triggerAncestorTamper 准确启动阶段 1 细微失真");
// 并发上限 1 起校验
assert(E.triggerAncestorTamper(wAnc22, { targetCharId: "npc_morvath" }) === null,
  "22E：存在活跃先祖危机时严格执行全大陆上限 1 起防叠加");
// 阶段 1 先祖异象段：含现世异象、明确要求严禁让伙伴失忆、且绝不点破幕后强敌名；同时验证非降临态 <ac_echo> 不提前泄露战斗期 observableAnomaly
advAnc.rumorHook = "港外夜雾里偶有商船回报看见诡异苍银微光";
advAnc.observableAnomaly = "连续斩击触发战斗期银环高频裂响_不可提前泄露";
const bTamp1 = E.compileWorldbookPromptBundle(wAnc22);
const ancSection1 = bTamp1.mvuPlot.split("- 《时空危局")[0];
assert(ancSection1.includes(tamp1.inWorldOmen.slice(0, 12)) && ancSection1.includes("严禁让伙伴失忆") && !ancSection1.includes("蚀史篡改者·莫雷"),
  "22E：阶段 1 现世传导包含细微异象、强调不失忆不抹杀情谊，且先祖异象段 0 剧透幕后时空强敌");
const echoMatch1 = /<ac_echo>([^<]+)<\/ac_echo>/.exec(bTamp1.mvuPlot);
assert(echoMatch1 && echoMatch1[1].includes("港外夜雾里偶有商船回报") && !echoMatch1[1].includes("连续斩击触发战斗期银环高频裂响"),
  "22E(v7.0.1)：非降临态 <ac_echo> 第 5 段使用地方风声 rumorHook，严禁提前泄露战斗期 observableAnomaly");
const prevMode22 = advAnc.presenceMode;
advAnc.presenceMode = "manifest";
const bTampManifest = E.compileWorldbookPromptBundle(wAnc22);
const echoMatch2 = /<ac_echo>([^<]+)<\/ac_echo>/.exec(bTampManifest.mvuPlot);
assert(echoMatch2 && echoMatch2[1].includes("连续斩击触发战斗期银环高频裂响"),
  "22E(v7.0.1)：实体降临态 <ac_echo> 第 5 段正常释放战斗期 observableAnomaly");
advAnc.presenceMode = prevMode22;
// 2) 推进至阶段 2 立场撕扯（tension 上浮、保留本心）
const advRes22 = E.resolveAncestorCausality(wAnc22, "advance", { delta: 25 });
const advRes22b = E.resolveAncestorCausality(wAnc22, "advance", { delta: 20 });
assert(advRes22.ok && advRes22b.ok && wAnc22.ancestorTamper.stage === 2 && wAnc22.ancestorTamper.erosion >= 34 &&
  Number(sylEdgeBefore.tension) > tensionBefore22,
  `22E：advance 推入阶段 2「立场撕扯」并抬升关系张力，实测 stage=${wAnc22.ancestorTamper.stage}, erosion=${wAnc22.ancestorTamper.erosion}`);
const bTamp2 = E.compileWorldbookPromptBundle(wAnc22);
assert(bTamp2.mvuPlot.includes("立场撕扯") || bTamp2.mvuPlot.includes("本心"),
  "22E：阶段 2 传导强调世家压力与现世本心拉扯");
// 3) 护守反噬（trust+15、tension-20、削减关联敌对强敌 enemyBase -35、入编年正史）
const tensionPreDefend = Number(sylEdgeBefore.tension);
const trustPreDefend = Number(sylEdgeBefore.trust);
const defRes22 = E.resolveAncestorCausality(wAnc22, "defend");
assert(defRes22.ok && defRes22.action === "defend" && wAnc22.ancestorTamper.status === "repelled" &&
  Number(sylEdgeBefore.trust) >= Math.min(100, trustPreDefend + 15) &&
  Number(sylEdgeBefore.tension) <= Math.max(0, tensionPreDefend - 20) &&
  advAnc.quest.enemyBase === 35 && defRes22.adversaryBacklash?.afterBase === 35 &&
  wAnc22.chronicle.some(e => e.id === defRes22.event?.id),
  `22E：defend 护守反噬准确生效（trust+15, tension-20, enemyBase 70->35, 入编年正史），实测 enemyBase=${advAnc.quest.enemyBase}`);
// 冷却期校验：非 force 模式下 14 游戏日内不重复触发
assert(E.triggerAncestorTamper(wAnc22, { targetCharId: "npc_sylva" }) === null, "22E：先祖危机结束后严格遵守 14 游戏日冷却");
// 再次强制触发并护守反噬使 enemyBase 35 -> 0 自动隔空瓦解
E.triggerAncestorTamper(wAnc22, { targetCharId: "npc_sylva", tamperType: "oath_break", linkedAdversaryId: advAnc.id, force: true });
const defResKill = E.resolveAncestorCausality(wAnc22, "defend");
assert(defResKill.ok && defResKill.adversaryDissolved === true && advAnc.quest.enemyBase === 0 && advAnc.status !== "active",
  "22E：护守反噬将关联敌对时空强敌 enemyBase 削减至 0 时自动触发「隔空瓦解」结案");

// 4) 改写某代先祖（rewrite，1-based generationIndex=2 精准命中 generations[1]）触发四重因果连锁
const wRew22 = D.createDemoSandboxState();
wRew22.currentLocation = "银帆城";
const divBeforeRew = Number(wRew22.divergencePct || 0);
const chronBeforeRew = wRew22.chronicle.length;
const origGen0Deed = wRew22.houseGenealogies.npc_sylva.generations[0].deed;
const rewRes22 = E.resolveAncestorCausality(wRew22, "rewrite", {
  charId: "npc_sylva",
  generationIndex: 2,
  newChoice: "于星潮商路险境中与星陨先祖缔结百年互助盟约并共享星港秘钥",
  newSpouse: "星陨氏族长女·艾莉诺",
  newTitle: "星海盟约见证者",
  allyPolityId: "lusentia",
  targetHouseCharId: "player",
  relationType: "oath",
  repDelta: 15,
  divergenceDelta: 12
});
assert(rewRes22.ok && rewRes22.action === "rewrite" &&
  rewRes22.house?.generations?.[1]?.deed?.includes("百年互助盟约") &&
  rewRes22.house?.generations?.[0]?.deed === origGen0Deed &&
  wRew22.chronicle.length === chronBeforeRew + 1 &&
  wRew22.chronicle.some(e => e.id === rewRes22.event?.id && e.crossing === "ancestor_shift") &&
  Number(wRew22.divergencePct) >= divBeforeRew + 8 &&
  E.getHouseTreeLinks(wRew22, "npc_sylva").some(l => l.targetCharId === "player" && (l.relationType === "oath" || l.detail?.includes("百年互助盟约"))) &&
  rewRes22.edge && (rewRes22.edge.aToB || rewRes22.edge.bToA) &&
  rewRes22.rippleTag && rewRes22.rippleTag.includes("<ac_ripple>") &&
  wRew22.lastAncestorRipple,
  "22E：改写第 2 代先祖精准命中 generations[1]（不误伤第 1 代）并完整触发四重因果连锁（百年血谱、ancestor_shift、偏离度、跨族联结与双向态度、下幕 <ac_ripple>）");
const rippleInner22 = (/<ac_ripple>([^<]+)<\/ac_ripple>/.exec(rewRes22.rippleTag) || [])[1] || "";
const rippleParts22 = rippleInner22.split("｜");
assert(rippleParts22.length === 3 && rippleParts22[1].length >= 4 && rippleParts22[2].length >= 10 &&
  rippleParts22[1] !== rippleParts22[2] && !rippleParts22[2].includes(rippleParts22[1].slice(0, 12)),
  `22E(v7.0.1)：<ac_ripple> 第 2 段新抉择摘要与第 3 段现世细节变化严格去重不重复，实测=${rippleInner22}`);
const bRew22 = E.compileWorldbookPromptBundle(wRew22);
assert(bRew22.mvuPlot.includes("<ac_ripple>") || bRew22.overview.includes("先祖") || bRew22.characters.npc_sylva?.text.includes("百年互助盟约"),
  "22E：改写祖先后的新血谱与 <ac_ripple> 真实编译进世界书与 mvuPlot");

// 5) 侵蚀满 100% 定格（solidify）：固化新史 + 声望 -25 + 保留现世余温
const wSol22 = D.createDemoSandboxState();
const lusRepBeforeSol = Number(wSol22.polities.find(p => p.id === "lusentia").playerRep || 0);
E.triggerAncestorTamper(wSol22, { targetCharId: "npc_sylva", tamperType: "exile", force: true });
const solRes22 = E.resolveAncestorCausality(wSol22, "solidify");
assert(solRes22.ok && wSol22.ancestorTamper.status === "solidified" &&
  Number(wSol22.polities.find(p => p.id === "lusentia").playerRep) === lusRepBeforeSol - 25 &&
  wSol22.chronicle.some(e => e.id === solRes22.event?.id),
  "22E：侵蚀定格（solidify）固化新史入编年、降声望 1 阶(-25)并结束活跃态");

// 6) 正文同步 ancestorTamperUpdates 证据校验（无证据拒绝推进，对象与数组两种形态均可命中推进）
const wEv22 = D.createDemoSandboxState();
const tEv22 = E.triggerAncestorTamper(wEv22, { targetCharId: "npc_sylva", tamperType: "rivalry", force: true });
const eroBefore22 = tEv22.erosion;
const archAnc22 = E.buildArchivePrompts(wEv22, E.archiveSources({}, "我们在酒馆看到她指尖的银戒纹章微微错位。"), { autoPolityDrama: 1 });
assert(archAnc22.systemPrompt.includes("ancestorTamperUpdates"), "22E：活跃先祖危机时同步提示词自动携带 ancestorTamperUpdates 协议");
E.applyMidgameRebuild(wEv22, {
  hasMajorChange: true,
  ancestorTamperUpdates: { action: "advance", erosionDelta: 15, evidence: "正文根本没有的假证据" }
}, "自动同步", false, { recent: "我们在酒馆平静喝茶。", ai: true });
assert(tEv22.erosion === eroBefore22, "22E：无正文实证时严格拒绝推进先祖侵蚀度");
E.applyMidgameRebuild(wEv22, {
  hasMajorChange: true,
  ancestorTamperUpdates: [{ action: "advance", delta: 20, evidence: "她指尖的银戒纹章微微错位" }]
}, "自动同步", false, { recent: "我们在酒馆看到她指尖的银戒纹章微微错位。", ai: true });
assert(tEv22.erosion === eroBefore22 + 20, "22E：命中正文实证后准确推进先祖侵蚀度（同时兼容数组与 delta 别名）");

// 22F. 主 MVU 统一账本（事件.虚海纪年）& 六大国态/双向潜台词/血谱正文强传导全链路测试
const wMvuEmpty22 = world41();
assert(E.buildMvuChroniclePayload(wMvuEmpty22) === null, "22F：空世界/无活跃态势时 buildMvuChroniclePayload 严格返回 null（0 写入）");
const bEmpty22 = E.compileWorldbookPromptBundle(wMvuEmpty22);
assert(bEmpty22.mvuPlot === "" && bEmpty22.mvuUpdate === "", "22F：空世界时 mvuPlot 与 mvuUpdate 严格 0 Token");

const wMvuAct22 = D.createDemoSandboxState();
E.sanitizeWorldData(wMvuAct22);
wMvuAct22.currentLocation = "珍珠湾";
E.applyDiplomacyAction(wMvuAct22, "solentis", "augustum", "embargo", "晶石禁运僵局");
const solMvu22 = wMvuAct22.polities.find(p => p.id === "solentis");
solMvu22.playerRep = 32;
solMvu22.playerStanding = "荣誉贵宾";
const secretPlot22 = "绝密黑幕_私运古代魔导炮核心_9911";
const secretAg22 = "绝密议程_蓄意抬高航运保险吞并商会_8822";
wMvuAct22.diplomacy.find(d => (d.fromId === "solentis" && d.toId === "augustum") || (d.fromId === "augustum" && d.toId === "solentis")).secretAgenda = secretAg22;
// 故意省略 fromName/toName/stageLabel 验证兜底绝不出现 undefined！
wMvuAct22.polityConspiracies.push({
  id: "consp_red22", fromId: "augustum", toId: "solentis", kind: "conspiracy",
  headline: "深水港验货官失踪风波", publicRumor: "码头连日盛传验货官携账册神秘离港。",
  hiddenPlot: secretPlot22, spilloverToPlayer: "商会暂停散客晶石赊账。",
  stage: 2, status: "active", discoveredFacts: ["港口仓库发现无标晶石箱"]
});
wMvuAct22.characters.npc_sylva.present = true;
E.triggerAncestorTamper(wMvuAct22, { targetCharId: "npc_sylva", tamperType: "rivalry", force: true });

const mvuPayload22 = E.buildMvuChroniclePayload(wMvuAct22, { currentLocation: "珍珠湾" });
const mvuPayloadJson22 = JSON.stringify(mvuPayload22);
assert(mvuPayload22 && mvuPayload22.版本 === "7.0.0" &&
  mvuPayload22.所在国态势?.国家?.includes("索伦蒂斯") &&
  mvuPayload22.所在国态势?.国态?.includes("禁运") &&
  mvuPayload22.诸国声望 && Array.isArray(mvuPayload22.发酵暗战) && mvuPayload22.发酵暗战.length === 1 &&
  !mvuPayloadJson22.includes("undefined") && mvuPayload22.先祖因果,
  "22F：buildMvuChroniclePayload 生成规范的 事件.虚海纪年 主 MVU 统一账本且绝无 undefined 污染");
assert(!mvuPayloadJson22.includes(secretPlot22) && !mvuPayloadJson22.includes(secretAg22),
  "22F：主 MVU 统一账本严格 0 泄露 hiddenPlot 与 secretAgenda");

// 验证 compileWorldbookPromptBundle 强传导：六大国态 + 声望礼遇 + 同场双向潜台词 + 血谱联结 + 国家 fromView/toView，且 0 泄露机密！
const bAct22 = E.compileWorldbookPromptBundle(wMvuAct22, { currentLocation: "珍珠湾" });
const allOut22 = [bAct22.overview, bAct22.temporal, bAct22.mvuPlot, bAct22.mvuUpdate, bAct22.flatFallback,
  ...Object.values(bAct22.polities).map(x => x.text), ...Object.values(bAct22.characters).map(x => x.text)].join("\n");
assert(bAct22.mvuPlot.includes("贸易禁运") && bAct22.mvuPlot.includes("荣誉贵宾") &&
  (bAct22.mvuPlot.includes("同场") || bAct22.mvuPlot.includes("潜台词") || bAct22.mvuPlot.includes("希尔薇娅")) &&
  bAct22.mvuUpdate.includes("/事件/虚海纪年") &&
  bAct22.characters.npc_sylva.text.includes("月枝") &&
  bAct22.polities.lusentia.text.includes("头号军政威胁"),
  "22F：compileWorldbookPromptBundle 将六大国态传导、声望礼遇、同场双向潜台词、血谱联结与国家双向视角真实编入世界书与 mvuPlot");
assert(!allOut22.includes(secretPlot22) && !allOut22.includes(secretAg22),
  "22F：全量世界书与 mvuPlot 输出严格 0 泄露未曝光 hiddenPlot 与 secretAgenda");

// 反向吸收 stat_data.事件.虚海纪年（带单楼钳位，且兼容 国家/国名 与 声望值/声望 键名）
const repBeforeMvu22 = solMvu22.playerRep;
E.syncFromMvuStatData(wMvuAct22, {
  世界: { 当前地点: "珍珠湾" },
  事件: {
    虚海纪年: {
      所在国态势: { 国家: "索伦蒂斯王国", 声望值: repBeforeMvu22 + 99 },
      先祖因果: { 侵蚀度: wMvuAct22.ancestorTamper.erosion + 12 }
    }
  }
}, 12, "fp_mvu22");
assert(solMvu22.playerRep === repBeforeMvu22 + 25, `22F：反向吸收主 MVU 声望变动自动钳位在 +25 上限，实测=${solMvu22.playerRep}`);
assert(wMvuAct22.ancestorTamper.erosion >= 12, "22F：反向吸收主 MVU 先祖因果侵蚀度生效");

// 宿主桥接写入 stat_data.事件.虚海纪年 隔离测试（原卡 世界/主角/事件.任务情报板 引用级 0 改动！）
const mvuChronHost22 = host5({
  seed: ({ start, store }) => {
    start.archiveInitialized = true;
    start.currentLocation = "珍珠湾";
    E.applyDiplomacyAction(start, "solentis", "augustum", "embargo", "晶石禁运");
    start.polities.find(p => p.id === "solentis").playerRep = 28;
    store.set(E.STORAGE_PREFIX + "red41", JSON.stringify(start));
  },
  extra: ({ state, helper }) => {
    const worldFreeze = Object.freeze({ 当前地点: "珍珠湾" });
    const heroFreeze = Object.freeze({ 姓名: "晏澄" });
    const questBoardFreeze = Object.freeze({ 进行中: { 常规委托: "保留" } });
    const data22 = i => state.floors.get(i) || { stat_data: { 世界: worldFreeze, 主角: heroFreeze, 事件: { 任务情报板: questBoardFreeze } }, neighbor: { keep: "ok" } };
    const stat22 = opts => opts.type === "message" ? data22(opts.message_id) : {};
    helper.getVariables = stat22;
    helper.Mvu.getMvuData = stat22;
    helper.updateVariablesWith = (fn, opt) => {
      const prev = stat22(opt), next = fn(prev);
      assert(opt.type === "message" && prev.stat_data.世界 === next.stat_data.世界 &&
        prev.stat_data.主角 === next.stat_data.主角 &&
        prev.stat_data.事件.任务情报板 === next.stat_data.事件.任务情报板 &&
        prev.neighbor === next.neighbor,
        "22F：宿主写入 stat_data.事件.虚海纪年 严格隔离，原卡 世界/主角/任务情报板 引用级 0 改动");
      state.floors.set(opt.message_id, next);
      return next;
    };
  }
});
await mvuChronHost22.flush();
const f1Chron22 = mvuChronHost22.state.floors.get(1)?.stat_data?.事件?.虚海纪年;
assert(f1Chron22 && f1Chron22.版本 === "7.0.0" && f1Chron22.所在国态势?.国态?.includes("禁运"),
  "22F：宿主 refreshPrompt 自动同频写入隔离键 stat_data.事件.虚海纪年");
mvuChronHost22.win.__aetherChronicleDispose();

// 22G. UI 真实渲染端到端验证（settings / rules / people(bloodline) 血谱、先祖因果干涉警报卡、改写祖先抽屉 1-based 对齐、护守按钮零 ReferenceError）
let tray22 = { innerHTML: "", focus() {} };
const ui22 = host5({
  prefs: { autoCheckUpdate: false },
  seed: ({ win, start, store }) => {
    Object.assign(start, D.createDemoSandboxState());
    start.chatId = "red41";
    start.currentLocation = "珍珠湾";
    E.applyDiplomacyAction(start, "solentis", "augustum", "embargo", "禁运测试");
    store.set(E.STORAGE_PREFIX + "red41", JSON.stringify(start));
    const origCreate = win.document.createElement;
    win.document.createElement = tag => {
      const el = origCreate(tag);
      const origQ = el.querySelector;
      el.querySelector = sel => sel === ".tray" ? tray22 : (origQ ? origQ(sel) : null);
      return el;
    };
  }
});
await ui22.flush();
ui22.click("open");
ui22.click("settings");
await ui22.tick();
assert(tray22.innerHTML.includes("v7.1.1") && tray22.innerHTML.includes("stat_data.事件.虚海纪年") && tray22.innerHTML.includes("sync-on-mvu-only"),
  "22G：settings 抽屉真实渲染 0 报错且包含 v7.1.1、主 MVU 统一账本说明与 syncOnMvuOnly 开关");
assert(bundled.includes("MAX_LS_CHATS = 1") && bundled.includes("MAX_LS_CHAT_CHARS = 75000") && bundled.includes(".gen-extras"),
  "22G(v7.0.1)：单聊 localStorage 150KB 硬封顶与 390×844 窄屏排版修复已打入生产产物");
ui22.click("rules");
await ui22.tick();
assert(tray22.innerHTML.includes("当前所在国六大国态环境传导实时状态") &&
  tray22.innerHTML.includes("贸易禁运") &&
  tray22.innerHTML.includes("主 MVU 统一账本") &&
  tray22.innerHTML.includes("6 卷明文硬规则典籍与 7 大专属标签速查目录") &&
  tray22.innerHTML.includes("卷四·血脉"),
  "22G：rules 抽屉真实渲染六大国态传导实时状态、主 MVU 账本预览与 6 卷规则 / 7 标签目录");
ui22.click("close-sheet");
ui22.click("tab", "people");
ui22.click("people-sub", "bloodline");
ui22.click("select-gen-char", "npc_sylva");
await ui22.tick();
assert(ui22.html().includes("改写此代先祖") && ui22.html().includes("模拟先祖篡改危机"),
  "22G：people(bloodline) 血谱页真实渲染「改写此代先祖」与「模拟先祖篡改危机」按钮");
// 触发先祖篡改危机 → 展示先祖因果干涉警报卡 → 打开第 2 代「改写此代先祖」抽屉并提交 → 红队校验 1-based 精准改写 generations[1] 而非 generations[0]！
ui22.click("ancestor-trigger", "npc_sylva");
await ui22.flush();
assert(ui22.saved().ancestorTamper?.status === "active" &&
  ui22.html().includes("先祖因果干涉警报") &&
  ui22.html().includes("护守纹章·稳住羁绊") &&
  ui22.html().includes("追溯先祖·重塑旧约"),
  "22G：触发先祖危机后血谱页顶部醒目展示「先祖因果干涉警报卡」与西幻互动按钮");
const uiOrigGen0 = ui22.saved().houseGenealogies.npc_sylva.generations[0].deed;
ui22.click("ancestor-open-rewrite", "npc_sylva|2");
await ui22.tick();
assert(tray22.innerHTML.includes("改写此代先祖") && tray22.innerHTML.includes("ancestor_shift") && tray22.innerHTML.includes("西尔瓦努斯"),
  "22G：点击第 2 代「改写此代先祖」精准展示第 2 代先祖（西尔瓦努斯）而非错位 1 代");
ui22.submit("rewrite-ancestor", {
  charId: "npc_sylva", genIndex: "2", newChoice: "第2代先祖改写星港秘约红队实测",
  newSpouse: "", newTitle: "", targetHouseCharId: "player", relationType: "oath", allyPolityId: "lusentia"
});
await ui22.flush();
assert(ui22.saved().houseGenealogies.npc_sylva.generations[1].deed.includes("第2代先祖改写星港秘约红队实测") &&
  ui22.saved().houseGenealogies.npc_sylva.generations[0].deed === uiOrigGen0,
  "22G：表单提交 1-based 世代改写精准命中 generations[1]，绝不错改 generations[0]");
// 再触发一次并用按钮点击「护守纹章·稳住羁绊」
ui22.click("ancestor-trigger", "npc_sylva");
await ui22.flush();
ui22.click("ancestor-defend", ui22.saved().ancestorTamper.id);
await ui22.flush();
assert(ui22.saved().ancestorTamper?.status === "repelled", "22G：点击「护守纹章·稳住羁绊」成功击退先祖篡改危机");
ui22.win.__aetherChronicleDispose();

// 22H. v7.0.2 专项红队验证：503/429/502/空楼/未闭合标签截断 0 虚空调用 + 默认 syncOnMvuOnly:true 门控 + MVU 重复处理去重 + 手动同步放行 + 纯翻旧 Swipe 0 调用
assert(E.defaultSettings().syncOnMvuOnly === true, "22H：默认开启 syncOnMvuOnly:true 防 503 虚空调用");
assert(E.isInvalidOrErrorReplyText("") === true &&
  E.isInvalidOrErrorReplyText("   \n<!-- 注释 -->  ") === true &&
  E.isInvalidOrErrorReplyText("太短了") === true &&
  E.isInvalidOrErrorReplyText("503 Service Unavailable") === true &&
  E.isInvalidOrErrorReplyText("Error 429: Too Many Requests / Rate Limit exceeded") === true &&
  E.isInvalidOrErrorReplyText("502 Bad Gateway - 服务器繁忙，请求失败") === true &&
  E.isInvalidOrErrorReplyText("<think>正在推演港口局势……（流式输出被 429 中断未闭合）") === true &&
  E.isInvalidOrErrorReplyText("海风掠过白焰港石阶，众人正在商议。\n<UpdateVariable><Analysis>半路截断未闭合") === true &&
  E.isInvalidOrErrorReplyText("<think>思考完毕</think>海风掠过白焰港石阶，港务执政官将盖有火漆印的护航令递到你的掌心。<UpdateVariable>ok</UpdateVariable>") === false &&
  E.isInvalidOrErrorReplyText("港务执政官在星海灯塔下接见了来自索伦蒂斯的商船代表，双方就魔导晶石税率达成新的共识。") === false,
  "22H：isInvalidOrErrorReplyText 精准拦截空楼/过短/503/429/502/未闭合 <think>/<UpdateVariable> 截断，并放行正常完整正文");

const g503Host = host5({
  prefs: { autoRealtimeSync: true, autoSyncEvery: 1, syncOnMvuOnly: true },
  seed: ({ store }) => {
    // 移除 syncOnMvuOnly 显式键，真实检验生产环境下未手动配置时默认即开启 syncOnMvuOnly: true！
    const cur = JSON.parse(store.get(E.SETTINGS_KEY) || "{}");
    delete cur.syncOnMvuOnly;
    store.set(E.SETTINGS_KEY, JSON.stringify(cur));
  }
});
await g503Host.flush();
assert(g503Host.calls.length === 0, "22H：启动静默 0 调用");

// ① 503 根本未产出新楼（key === beforeKey）→ 0 调用
g503Host.emit("generation_started");
g503Host.emit("generation_ended");
await g503Host.flush();
assert(g503Host.calls.length === 0, "22H：503 未产生新楼（key===beforeKey）严格 0 副 API 调用");

// ② 产生 503 / 429 / 502 / 空楼 / 未闭合标签截断废楼（即便连带误发 mvu_end）→ 全部 0 调用且不递增 turns！
for (const badMes of [
  "",
  "503 Service Unavailable",
  "429 Too Many Requests",
  "502 Bad Gateway 请求失败",
  "港口的夜色正在降临，卫队刚走到钟楼下方……\n<UpdateVariable><Analysis>断网截断",
  "<think>正在思考人物动作，但 429 突然中断了流式输出"
]) {
  g503Host.chat.push({ is_user: true, mes: "继续推进" });
  g503Host.emit("message_sent");
  g503Host.emit("generation_started");
  g503Host.chat.push({ is_user: false, mes: badMes });
  g503Host.emit("message_received");
  g503Host.emit("generation_ended");
  g503Host.emit("mvu_end", { stat_data: { 世界: { 当前地点: "珍珠湾" } } }, {});
  await g503Host.flush();
}
assert(g503Host.calls.length === 0 && g503Host.saved().autoProgress.turns === 0,
  `22H：空楼/503/429/502/未闭合截断废楼全程严格 0 副 API 调用且 0 计数，实测 calls=${g503Host.calls.length}, turns=${g503Host.saved().autoProgress.turns}`);

// ③ 默认 syncOnMvuOnly:true 下，正常正文仅有 generation_ended（无 mvu_end）→ 严格 0 调用，静候 MVU 更新！
const goodFloorMes = "白焰港的钟楼敲响了暮色之钟，港务执政官宣布正式开放东湾魔导商道，商船队在灯塔指引下陆续进港。";
g503Host.chat.push({ is_user: true, mes: "前往港口查看" });
g503Host.emit("message_sent");
g503Host.emit("generation_started");
g503Host.chat.push({ is_user: false, mes: goodFloorMes });
g503Host.emit("message_received");
g503Host.emit("generation_ended");
await g503Host.flush();
assert(g503Host.calls.length === 0,
  `22H：默认 syncOnMvuOnly:true 下未收到 mvu_end 前严格 0 调用，实测 calls=${g503Host.calls.length}`);

// ④ 收到真实 mvu_end 后精准触发 1 次同步！
g503Host.emit("mvu_end", { stat_data: { 世界: { 当前地点: "珍珠湾" } } }, {});
await g503Host.flush();
assert(g503Host.calls.length === 1, `22H：收到本楼真实 mvu_end 后精准触发 1 次副 API 同步，实测 calls=${g503Host.calls.length}`);

// ⑤ 同一已同步楼层连续触发 3 次 mvu_end（模拟玩家反复点 MVU「重新处理变量」）→ 严格仍只有 1 次，0 重复虚空调用！
for (let k = 0; k < 3; k++) {
  g503Host.emit("mvu_end", { stat_data: { 世界: { 当前地点: "珍珠湾" } } }, {});
  await g503Host.flush();
}
assert(g503Host.calls.length === 1, `22H：同一已同步楼层连点 3 次 MVU 重新处理仍严格 1 次调用，0 重复虚空调用，实测 calls=${g503Host.calls.length}`);

// ⑥ 手动点击面板「立即同步」（手动除外！）→ 照常放行第 2 次调用！
g503Host.click("sync");
await g503Host.flush();
assert(g503Host.calls.length === 2, `22H：玩家手动点击「立即同步」不受自动去重拦截，正常放行，实测 calls=${g503Host.calls.length}`);

// ⑦ 纯翻旧 Swipe（无新生成）→ 严格 0 调用！
g503Host.chat[g503Host.chat.length - 1].swipe_id = 0;
g503Host.emit("message_swiped");
await g503Host.flush();
assert(g503Host.calls.length === 2, `22H：纯翻看旧 Swipe 严格 0 额外调用，实测 calls=${g503Host.calls.length}`);
g503Host.win.__aetherChronicleDispose();

// 22I. v7.1.0 专项红队总验收：主动世界线特异点（三源×六母题反同质化 + 7日/10轮冷却 + 首次破冰/4日递增保底 + 三阶段四结局）+ 主 MVU 账本与强传导 + 高贵双模纯 EJS 核心 + 第 7 套暖羊皮纸正则 + UI 冒烟
// 22I-1. 第 7 套原生暖羊皮纸星蓝正则专项测试（单行 + 别名 + 多行换行 + 精简 2 字段全命中）
const singRegexPath = path.join(regexDir, "正则7-世界线特异点-ac_singularity.json");
assert(fs.existsSync(singRegexPath), "22I-1：dist/regex/正则7-世界线特异点-ac_singularity.json 存在");
const singRf = JSON.parse(fs.readFileSync(singRegexPath, "utf8"));
assert(singRf.id === "ac-regex-singularity-v710" && singRf.markdownOnly === true && singRf.promptOnly === false &&
  Array.isArray(singRf.placement) && singRf.placement.length === 1 && singRf.placement[0] === 2 &&
  singRf.replaceString.includes('data-ac-regex="1"') && singRf.replaceString.includes("#4a6fa5") && singRf.replaceString.includes("#f4f7fb") &&
  !singRf.replaceString.includes("打开纪年仪") && !singRf.replaceString.includes("星轨图"),
  "22I-1：第 7 套暖羊皮纸星蓝正则契约与样式完整，0 外挂按钮");
const singRxMatch = /^\/([\s\S]+)\/([gimsuy]*)$/.exec(singRf.findRegex);
assert(singRxMatch, "22I-1：第 7 套正则 findRegex 有效");
const singRx = new RegExp(singRxMatch[1], singRxMatch[2]);
for (const [label, sample] of [
  ["标准6段单行", "<ac_singularity>异界机缘｜阶段1·初现｜白焰潮汐下的沉没星匣｜白焰港｜退潮石阶间浮出一只镌刻陌生星历的银铜秘匣｜查验秘匣封印</ac_singularity>"],
  ["别名标签", "<aether_singularity>悖论置换｜阶段2·重影蔓延｜双生城门通牒｜珍珠湾｜城门告示牌将你的头衔写成了索伦蒂斯港务官｜查核名录</aether_singularity>"],
  ["多行换行", "<ac_singularity>\n失落旧约｜阶段1·初现\n｜古约残碑\n｜银帆城｜碑文尾行出现银叶附注\n</ac_singularity>"],
  ["精简2字段", "<ac_singularity>未来灾厄｜阶段3·收束临界</ac_singularity>"]
]) {
  const out = sample.replace(singRx, singRf.replaceString);
  assert(out !== sample && out.includes('data-ac-regex="1"') && !/<\/?(?:ac|aether)_singularity>/i.test(out),
    `22I-1：第 7 套正则精准渲染【${label}】为 data-ac-regex="1" 卡片且无标签残留`);
}

// 22I-2. 反同质化铁证测试（连续 6 次触发并结案：相邻 sourceType 不重、连续 3 次 motif 不重且覆盖 arcane_windfall/paradox_swap、6 次 anchorName 无重复）
assert(E.SINGULARITY_COOLDOWN_DAYS === 7 && E.SINGULARITY_COOLDOWN_SYNCS === 10,
  "22I-2：特异点冷却双轨常量对齐 7 游戏日 / 10 轮同步");
assert(Object.keys(E.SINGULARITY_SOURCES || {}).length === 3 && Object.keys(E.SINGULARITY_MOTIFS || {}).length === 6,
  "22I-2：三源锚点与六大差异化西幻母题完整导出");
const wAnti22 = D.createDemoSandboxState();
E.sanitizeWorldData(wAnti22);
wAnti22.currentLocation = "银帆城";
const singRun6 = [];
for (let i = 0; i < 6; i++) {
  wAnti22.currentDayTotal = (wAnti22.currentDayTotal || 488 * 365 + 100) + 12;
  const s = E.triggerWorldlineSingularity(wAnti22, { force: true });
  assert(s && s.status === "active" && s.sourceType && s.motif && s.anchorName && s.title && s.omen,
    `22I-2：第 ${i + 1} 次连续结晶特异点成功`);
  singRun6.push({ sourceType: s.sourceType, motif: s.motif, anchorName: s.anchorName, title: s.title });
  const r = E.resolveWorldlineSingularity(wAnti22, i % 2 === 0 ? "shatter" : "absorb");
  assert(r && r.ok && !wAnti22.activeSingularity, `22I-2：第 ${i + 1} 次结案清理活跃态成功`);
}
for (let i = 1; i < singRun6.length; i++) {
  assert(singRun6[i].sourceType !== singRun6[i - 1].sourceType,
    `22I-2：相邻两次 sourceType 绝不相同（第 ${i} 次=${singRun6[i - 1].sourceType}, 第 ${i + 1} 次=${singRun6[i].sourceType}）`);
}
for (let i = 0; i <= singRun6.length - 3; i++) {
  const win3 = new Set([singRun6[i].motif, singRun6[i + 1].motif, singRun6[i + 2].motif]);
  assert(win3.size === 3, `22I-2：任意连续 3 次 motif 绝不重复（索引 ${i}..${i + 2}: ${[...win3].join(",")}）`);
}
const motifSet6 = new Set(singRun6.map(x => x.motif));
const anchorSet6 = new Set(singRun6.map(x => x.anchorName));
const sourceSet6 = new Set(singRun6.map(x => x.sourceType));
assert(motifSet6.has("arcane_windfall") && motifSet6.has("paradox_swap") && motifSet6.size >= 5,
  `22I-2：6 次结晶覆盖正面奇遇 arcane_windfall 与悬疑 paradox_swap 等多样母题，实测=${[...motifSet6].join(",")}`);
assert(sourceSet6.size === 3, `22I-2：6 次结晶覆盖全部三源（character/location/event），实测=${[...sourceSet6].join(",")}`);
assert(anchorSet6.size === 6, `22I-2：6 次结晶内 anchorName 0 重复，实测=${[...anchorSet6].join(",")}`);

// 22I-3. 四轨必达自动触发门控与递增保底（纯正史 0% 首次破冰 + 战斗态礼让 + 7 日冷却 + 10 轮原地防锁死 + 同日确定性 + 超 4 日 100% 保底 + 大事即时触发）
// ① 纯正史 divergencePct=0 新存档：满 4 轮同步（日期未动）→ 100% 首次破冰必出！
const wIceTurn = world41();
E.sanitizeWorldData(wIceTurn);
wIceTurn.archiveInitialized = true;
wIceTurn.divergencePct = 0;
wIceTurn.singularityHistory = [];
wIceTurn.singularityBaselineDay = wIceTurn.currentDayTotal;
wIceTurn.politySyncCount = 0;
const ice0 = E.evaluateSingularityAutoTrigger(wIceTurn, { initialized: true });
assert(!ice0.triggered, "22I-3：纯正史新存档第 0 天第 0 轮不盲目抢跑");
wIceTurn.politySyncCount = 4;
const ice4 = E.evaluateSingularityAutoTrigger(wIceTurn, { initialized: true });
assert(ice4.triggered && ice4.suggestedAnchor, `22I-3：纯正史 divergencePct=0 新存档满 4 轮同步 100% 首次破冰触发，实测=${ice4.reason}`);
// ② 纯正史新存档：推进 ≥ 2 游戏日（0 轮同步）→ 同样 100% 首次破冰必出！
const wIceDay = world41();
E.sanitizeWorldData(wIceDay);
wIceDay.archiveInitialized = true;
wIceDay.divergencePct = 0;
wIceDay.singularityBaselineDay = wIceDay.currentDayTotal;
wIceDay.currentDayTotal += 2;
const ice2d = E.evaluateSingularityAutoTrigger(wIceDay, { initialized: true });
assert(ice2d.triggered && ice2d.suggestedAnchor, `22I-3：纯正史新存档满 2 游戏日 100% 首次破冰触发，实测=${ice2d.reason}`);
// ③ 战斗态 / 主线高潮礼让硬拦截
const iceCombat = E.evaluateSingularityAutoTrigger(wIceTurn, { initialized: true, yieldState: { shouldQuietRumor: true } });
assert(!iceCombat.triggered, "22I-3：战斗态或主线高潮期（shouldQuietRumor=true）严格礼让不触发特异点");
// ④ 7 日冷却拦截 + 原地 10 轮解禁 + 冷却解禁后同日确定性一致 + 超 4 日 100% 递增保底必出 + 大事即时触发
const wGate22 = world41();
E.sanitizeWorldData(wGate22);
wGate22.archiveInitialized = true;
wGate22.currentDayTotal = 488 * 365 + 100;
wGate22.politySyncCount = 5;
const firstS = E.triggerWorldlineSingularity(wGate22, { force: true });
assert(firstS && !E.triggerWorldlineSingularity(wGate22, { force: true }), "22I-3：全大陆活跃特异点严格上限 1 条");
E.resolveWorldlineSingularity(wGate22, "shatter");
assert(wGate22.singularityCooldownUntilDay === 488 * 365 + 107, "22I-3：结案后严格写入 7 游戏日冷却期限");
// +3 天、仅过 2 轮 → 被 7 日冷却硬拦截
wGate22.currentDayTotal = 488 * 365 + 103;
wGate22.politySyncCount = 7;
const cdBlocked = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true, justShifted: true });
assert(!cdBlocked.triggered && cdBlocked.cooldownRemainingDays === 4,
  `22I-3：结案后 3 日且未满 10 轮时严格被 7 日冷却拦截，实测 rem=${cdBlocked.cooldownRemainingDays}`);
// 同一天原地聊天累计满 10 轮（5 + 10 = 15）→ 自动解禁冷却！
wGate22.politySyncCount = 15;
const cdSyncUnlock = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true, justShifted: true });
assert(cdSyncUnlock.triggered && cdSyncUnlock.cooldownRemainingDays === 0,
  "22I-3：原地聊天日期静止但累计同步满 10 轮自动解禁冷却并响应大事触发");
// 重置 sync 为 6，推进至刚好冷却解禁当日（+7 天）验证同日两次确定性哈希完全一致
wGate22.politySyncCount = 6;
wGate22.currentDayTotal = 488 * 365 + 107;
const detA = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true });
const detB = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true });
assert(detA.triggered === detB.triggered && detA.roll === detB.roll && detA.thresholdPct === detB.thresholdPct,
  "22I-3：平静期确定性日历哈希同一天两次调用结果 100% 一致（Swipe 稳定）");
// 冷却解禁后大事即时触发
const majorHit = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true, justShifted: true });
assert(majorHit.triggered && majorHit.suggestedAnchor, "22I-3：冷却解禁后历史大事即时触发特异点");
// 冷却解禁后再等 4 游戏日（+11 天）→ 100% 递增保底必出！
wGate22.currentDayTotal = 488 * 365 + 111;
const pity4d = E.evaluateSingularityAutoTrigger(wGate22, { initialized: true });
assert(pity4d.triggered && pity4d.thresholdPct === 100,
  `22I-3：冷却解禁后超 4 日（+11 天）100% 递增保底必出，实测 threshold=${pity4d.thresholdPct}, triggered=${pity4d.triggered}`);

// 22I-4. 三阶段与四结局全链路测试（advance 钳位+25 & 阶段2自动挂分支 + shatter/absorb/extend + 满100%按母题 converge）
const wStg22 = D.createDemoSandboxState();
E.sanitizeWorldData(wStg22);
wStg22.currentLocation = "珍珠湾";
const brCount0 = wStg22.branches.length;
const stgSing = E.triggerWorldlineSingularity(wStg22, { motif: "future_omen", sourceType: "location", force: true });
assert(stgSing && stgSing.stage === 1 && stgSing.seepage === 18, "22I-4：结晶初始落入阶段 1（seepage=18）");
// advance 传入过大 delta=45 → 硬钳位 +25（18+25=43），跃入阶段 2 并自动挂接闪烁分叉到 world.branches
const adv1 = E.resolveWorldlineSingularity(wStg22, "advance", { delta: 45 });
assert(adv1.ok && wStg22.activeSingularity.seepage === 43 && wStg22.activeSingularity.stage === 2 &&
  wStg22.activeSingularity.linkedBranchId && wStg22.branches.length === brCount0 + 1,
  `22I-4：advance 单楼增幅钳位 +25（18->43），跃升阶段 2 并自动挂接闪烁分叉，实测 seep=${wStg22.activeSingularity?.seepage}`);
const linkedBr22 = wStg22.branches.find(b => b.id === wStg22.activeSingularity.linkedBranchId);
assert(linkedBr22 && linkedBr22.seepageLevel === "whisper", "22I-4：阶段 2 关联分叉正确设置 seepageLevel=whisper");
// 再推进两次进入阶段 3（43 -> 68 -> 93）
E.resolveWorldlineSingularity(wStg22, "advance", { delta: 25 });
E.resolveWorldlineSingularity(wStg22, "advance", { delta: 25 });
assert(wStg22.activeSingularity.stage === 3 && wStg22.activeSingularity.seepage === 93, "22I-4：跃升阶段 3（seepage=93）");
// 再推进满 100% 自动转 converge，future_omen 母题引爆裂隙 +1 阶！
const riftStageBefore = Number(wStg22.rift?.stage || 0);
const convRes22i = E.resolveWorldlineSingularity(wStg22, "advance", { delta: 25 });
assert(convRes22i.ok && convRes22i.outcome === "converged" && !wStg22.activeSingularity &&
  Number(wStg22.rift?.stage || 0) >= riftStageBefore + 1 &&
  wStg22.singularityHistory.at(-1)?.outcome === "converged",
  "22I-4：满 100% 自动触发 converge，future_omen 母题真实抬升裂隙阶数并写入历史");
// 验证其他母题 converge（mirror_fate 稳定下降/暗流，arcane_windfall 机缘错失消散）
const wConvMirror = D.createDemoSandboxState();
E.sanitizeWorldData(wConvMirror);
const sMirror = E.triggerWorldlineSingularity(wConvMirror, { motif: "mirror_fate", sourceType: "character", force: true });
const polMirBefore = Number(wConvMirror.polities.find(p => p.id === sMirror.polityId)?.stability ?? 70);
const resMirConv = E.resolveWorldlineSingularity(wConvMirror, "converge");
assert(resMirConv.ok && resMirConv.outcome === "converged" && !wConvMirror.activeSingularity &&
  Number(wConvMirror.polities.find(p => p.id === sMirror.polityId)?.stability ?? 70) < polMirBefore,
  "22I-4：mirror_fate 满 100% 收束真实引发涉事政权稳定度下滑与暗流");
const wConvWind = D.createDemoSandboxState();
E.sanitizeWorldData(wConvWind);
E.triggerWorldlineSingularity(wConvWind, { motif: "arcane_windfall", sourceType: "event", force: true });
const resWindConv = E.resolveWorldlineSingularity(wConvWind, "converge");
assert(resWindConv.ok && resWindConv.outcome === "converged" && !wConvWind.activeSingularity,
  "22I-4：arcane_windfall 满 100% 收束按机缘错失消散妥善结案");
// 独立验证 shatter（声望 +15 + <ac_award>）、absorb（偏离度 +10% + <ac_award> + <ac_ripple>）、extend（常驻平行分支）
const wEnd3 = D.createDemoSandboxState();
E.sanitizeWorldData(wEnd3);
const sShat = E.triggerWorldlineSingularity(wEnd3, { force: true });
const repPreShat = Number(wEnd3.polities.find(p => p.id === sShat.polityId)?.playerRep || 0);
const rShat = E.resolveWorldlineSingularity(wEnd3, "shatter");
assert(rShat.ok && rShat.outcome === "shattered" && !wEnd3.activeSingularity &&
  Number(wEnd3.polities.find(p => p.id === sShat.polityId)?.playerRep || 0) === Math.min(100, repPreShat + 15) &&
  rShat.awardTag?.includes("<ac_award>"),
  "22I-4：shatter 结局正史入编、所在国声望 +15 并产出 <ac_award>");
const sAbs = E.triggerWorldlineSingularity(wEnd3, { force: true });
const divPreAbs = Number(wEnd3.divergencePct || 0);
const rAbs = E.resolveWorldlineSingularity(wEnd3, "absorb");
assert(rAbs.ok && rAbs.outcome === "absorbed" && !wEnd3.activeSingularity &&
  Number(wEnd3.divergencePct) === Math.min(100, divPreAbs + 10) &&
  rAbs.awardTag?.includes("<ac_award>") && rAbs.rippleTag?.includes("<ac_ripple>"),
  "22I-4：absorb 结局偏离度 +10% 并产出 <ac_award> 与 <ac_ripple>");
const sExt = E.triggerWorldlineSingularity(wEnd3, { force: true });
const rExt = E.resolveWorldlineSingularity(wEnd3, "extend");
assert(rExt.ok && rExt.outcome === "extended" && !wEnd3.activeSingularity &&
  rExt.branch && rExt.branch.isPermanentSingularityBranch === true &&
  wEnd3.branches.some(b => b.id === rExt.branch.id),
  "22I-4：extend 结局将特异点收编为常驻平行星图分支并保留在 world.branches");

// 22I-5. 主 MVU 统一账本、强传导、反向吸收钳位 +25 与 0 额外请求副 API 同步
const wSingMvu = world41();
E.sanitizeWorldData(wSingMvu);
assert(E.buildMvuChroniclePayload(wSingMvu) === null, "22I-5：空世界 buildMvuChroniclePayload 仍严格 null");
assert(E.compileWorldbookPromptBundle(wSingMvu).mvuPlot === "" && E.compileWorldbookPromptBundle(wSingMvu).mvuUpdate === "",
  "22I-5：空世界 compileWorldbookPromptBundle 仍严格 0 Token");
const mSing = E.triggerWorldlineSingularity(wSingMvu, { motif: "arcane_windfall", sourceType: "location", force: true });
const singMvuPayload = E.buildMvuChroniclePayload(wSingMvu);
assert(singMvuPayload && singMvuPayload.世界线特异点 && singMvuPayload.世界线特异点.标题 === mSing.title &&
  singMvuPayload.世界线特异点.状态 === "进行中" && singMvuPayload.世界线特异点.渗漏度 === 18,
  "22I-5：有活跃特异点时 buildMvuChroniclePayload 完整输出 世界线特异点 账本节点");
const singBundle = E.compileWorldbookPromptBundle(wSingMvu);
assert(singBundle.mvuPlot.includes("<ac_singularity>") && singBundle.mvuPlot.includes(mSing.title) &&
  singBundle.mvuUpdate.includes("/事件/虚海纪年/世界线特异点"),
  "22I-5：compileWorldbookPromptBundle 在 mvuPlot 输出 <ac_singularity> 协议骨架并在 mvuUpdate 输出更新指引");
// 反向吸收渗漏单楼钳位 +25（18 + 90 -> 钳位为 43）
E.syncTemporalQuestsFromMvu(wSingMvu, { 事件: { 虚海纪年: { 世界线特异点: { 渗漏度: 99 } } } });
assert(wSingMvu.activeSingularity.seepage === 43,
  `22I-5：syncTemporalQuestsFromMvu 反向吸收特异点渗漏单楼硬钳位 +25（18->43），实测=${wSingMvu.activeSingularity?.seepage}`);
// 副 API 0 额外请求同步：singularityUpdates 严格正文原句 evidence 校验
const seepPreEv = wSingMvu.activeSingularity.seepage;
const archSingPrompt = E.buildArchivePrompts(wSingMvu, E.archiveSources({}, "石阶旁泛起异常星光倒影。"), { autoPolityDrama: 1 });
assert(archSingPrompt.systemPrompt.includes("singularityUpdates"), "22I-5：活跃特异点时 buildArchivePrompts 开放 singularityUpdates 槽");
E.applyMidgameRebuild(wSingMvu, {
  hasMajorChange: true,
  singularityUpdates: { action: "advance", delta: 20, evidence: "正文里根本不存在的伪造证据" }
}, "自动同步", false, { recent: "我们在港务厅平静核对货单。", ai: true });
assert(wSingMvu.activeSingularity.seepage === seepPreEv, "22I-5：无正文实证时 singularityUpdates 严格拒绝推进渗漏");
E.applyMidgameRebuild(wSingMvu, {
  hasMajorChange: true,
  singularityUpdates: { action: "advance", delta: 20, evidence: "石阶旁泛起异常星光倒影" }
}, "自动同步", false, { recent: "傍晚潮退时，石阶旁泛起异常星光倒影，引得旅人驻足。", ai: true });
assert(wSingMvu.activeSingularity.seepage === seepPreEv + 20, "22I-5：命中正文实证后 singularityUpdates 精准推进渗漏");

// 22I-6. 高贵双模纯 EJS 核心实测（脱脚本独立模式：空态 0 Token / 战斗态 0 Token / 真实《命定之诗》stat_data 独立输出六大国态+声望+特异点+<ac_singularity>+JSON Patch）
const runStandaloneEjs = (uid, statData) => evalTemplateDual(wbStandalone.entries[String(uid)].content, {
  window: {},
  getvar: (k, opts) => {
    if (String(k).startsWith("aether_chronicle.prompt.")) return "";
    if (k === "stat_data") return statData;
    return opts?.defaults ?? "";
  }
});
// ① stat_data 为空 → uid 6 / 7 / 8 全部严格返回 ""（0 Token）
for (const uid of [6, 7, 8]) {
  assert(runStandaloneEjs(uid, {}) === "", `22I-6：脱脚本纯 EJS 模式下 stat_data 为空时 uid=${uid} 严格 0 Token`);
}
// ② 战斗态 / 主线高潮 / 终局礼让 → uid 6 / 7 / 8 全部严格返回 ""（0 Token）
const combatStat22 = {
  世界: { 时间: "复兴纪元488年8月12日 上午", 地点: "白焰港" },
  主角: { 生命层级: "第四层级", 状态: "激战中" },
  战斗中: true,
  事件: { 虚海纪年: { 所在国态势: { 国家: "索伦蒂斯联合王国", 国态: "贸易禁运" } } }
};
for (const uid of [6, 7, 8]) {
  assert(runStandaloneEjs(uid, combatStat22) === "", `22I-6：脱脚本纯 EJS 模式处于战斗态时 uid=${uid} 严格静默 0 Token`);
}
const climaxStat22 = {
  世界: { 时间: "复兴纪元488年8月12日 上午", 地点: "白焰港" },
  事件: { 开启: true, 虚海纪年: { 所在国态势: { 国家: "索伦蒂斯联合王国", 国态: "贸易禁运" } } }
};
assert(runStandaloneEjs(7, climaxStat22) === "", "22I-6：脱脚本纯 EJS 模式处于原卡主线高潮时严格静默 0 Token");
// ③ 真实《命定之诗》非战斗 stat_data → uid 6 / 7 / 8 独立输出完整传导、声望特权、特异点结晶、<ac_singularity> 与 JSON Patch 协议
const realDestinyStat22 = {
  世界: { 时间: "复兴纪元488年8月12日 上午", 地点: "白焰港" },
  主角: { 姓名: "旅者", 生命层级: "第四层级" },
  关系列表: {
    "希尔薇娅·月枝": { 好感度: 55, 身份: "月枝精灵执政官" },
    "塞蕾娜·韦尔": { 好感度: 28, 身份: "珍珠湾商会长" }
  },
  事件: {
    虚海纪年: {
      所在国态势: { 国家: "索伦蒂斯联合王国", 国态: "贸易禁运" },
      诸国声望: { "索伦蒂斯联合王国": 35, "奥古斯提姆帝国": -25 }
    }
  }
};
const ejsOv22 = runStandaloneEjs(6, realDestinyStat22);
const ejsPlot22 = runStandaloneEjs(7, realDestinyStat22);
const ejsUpd22 = runStandaloneEjs(8, realDestinyStat22);
assert(ejsOv22.includes("纯 EJS 独立模式") && ejsOv22.includes("白焰港") && ejsOv22.includes("第四层级") &&
  ejsOv22.includes("贸易禁运") && ejsOv22.includes("荣誉贵宾") && ejsOv22.includes("希尔薇娅·月枝"),
  "22I-6：脱脚本纯 EJS uid 6 独立输出日期、地点、层级、国态、声望与关联人物");
assert(ejsPlot22.includes("六大国态传导") && ejsPlot22.includes("贸易禁运") && ejsPlot22.includes("20%~30%") &&
  ejsPlot22.includes("声望机械礼遇") && ejsPlot22.includes("荣誉贵宾") && ejsPlot22.includes("9折") &&
  ejsPlot22.includes("世界线特异点初现结晶指令") && ejsPlot22.includes("<ac_singularity>") && ejsPlot22.includes("</ac_singularity>"),
  "22I-6：脱脚本纯 EJS uid 7 独立输出六大国态传导、声望特权、首次破冰特异点指令与 <ac_singularity> 骨架");
assert(ejsUpd22.includes("OTHER SPECIFIC REQUIREMENTS") && ejsUpd22.includes("/事件/虚海纪年") &&
  ejsUpd22.includes("JSON Patch") && ejsUpd22.includes("/事件/虚海纪年/世界线特异点/渗漏度") && ejsUpd22.includes("+25"),
  "22I-6：脱脚本纯 EJS uid 8 独立输出 OTHER SPECIFIC REQUIREMENTS 与 /事件/虚海纪年 JSON Patch 协议");
// ④ 纯 EJS 冷却门控与 4 日递增保底校验
const dayNum488 = 488 * 365 + 8 * 30 + 12;
const ejsCdStat = {
  ...realDestinyStat22,
  事件: {
    虚海纪年: {
      ...realDestinyStat22.事件.虚海纪年,
      累计轮次: 5,
      特异点记录: { 累计次数: 1, 上次结案日: dayNum488 - 2, 上次结案轮次: 3, 上次锚点源: "character", 近期母题: ["lost_pact"] }
    }
  }
};
assert(!runStandaloneEjs(7, ejsCdStat).includes("世界线特异点初现结晶指令"),
  "22I-6：脱脚本纯 EJS 在 7 日冷却内（且未满 10 轮）严格不触发新特异点");
const ejsPityStat = {
  ...realDestinyStat22,
  事件: {
    虚海纪年: {
      ...realDestinyStat22.事件.虚海纪年,
      累计轮次: 6,
      特异点记录: { 累计次数: 1, 上次结案日: dayNum488 - 11, 上次结案轮次: 3, 上次锚点源: "character", 近期母题: ["lost_pact"] }
    }
  }
};
assert(runStandaloneEjs(7, ejsPityStat).includes("四日递增保底必出") && runStandaloneEjs(7, ejsPityStat).includes("<ac_singularity>"),
  "22I-6：脱脚本纯 EJS 冷却解禁超 4 日（-11 天）100% 触发四日递增保底特异点结晶指令");

// 22I-7. UI 冒烟（rift(branches) 特异点观测台空闲态/活跃态/按钮交互 + rules 抽屉含特异点状态与 7 标签，0 ReferenceError）
let tray22i = { innerHTML: "", focus() {} };
let draft22i = "";
const ui22i = host5({
  prefs: { autoCheckUpdate: false },
  seed: ({ win, start, store }) => {
    Object.assign(start, D.createDemoSandboxState());
    start.chatId = "red41";
    start.currentLocation = "珍珠湾";
    store.set(E.STORAGE_PREFIX + "red41", JSON.stringify(start));
    const ta = { value: "", focus() {}, setSelectionRange() {}, dispatchEvent() { draft22i = ta.value; } };
    const origGetById = win.document.getElementById;
    win.document.getElementById = id => id === "send_textarea" ? ta : (origGetById ? origGetById(id) : null);
    win.Event = class { constructor(t) { this.type = t; } };
    const origCreate = win.document.createElement;
    win.document.createElement = tag => {
      const el = origCreate(tag);
      const origQ = el.querySelector;
      el.querySelector = sel => sel === ".tray" ? tray22i : (origQ ? origQ(sel) : null);
      return el;
    };
  }
});
await ui22i.flush();
ui22i.click("open");
ui22i.click("tab", "rift");
ui22i.click("rift-sub", "branches");
await ui22i.tick();
assert(ui22i.html().includes("主动世界线特异点观测台") && ui22i.html().includes("智能轮转结晶") &&
  ui22i.html().includes("人物特异点") && ui22i.html().includes("地点特异点") && ui22i.html().includes("历史事件特异点"),
  "22I-7：rift(branches) 空闲态真实渲染特异点观测台与 4 个一键体验按钮");
ui22i.click("singularity-trigger", "auto");
await ui22i.flush();
assert(ui22i.saved().activeSingularity?.status === "active" &&
  ui22i.html().includes("推进渗漏观测") && ui22i.html().includes("击碎破命") &&
  ui22i.html().includes("截胡吸纳") && ui22i.html().includes("收编入常驻星图"),
  "22I-7：点击智能轮转结晶后活跃态观测卡与 4 个交互按钮完整渲染");
ui22i.click("singularity-advance", ui22i.saved().activeSingularity.id);
await ui22i.flush();
assert(ui22i.saved().activeSingularity?.seepage > 18 && draft22i.length > 8,
  "22I-7：点击「推进渗漏观测」推进渗漏并将自然草稿填入输入框（不自动发送）");
ui22i.click("rules");
await ui22i.tick();
assert(tray22i.innerHTML.includes("主动世界线特异点状态与反同质化记录") &&
  tray22i.innerHTML.includes("ac_singularity") &&
  tray22i.innerHTML.includes("高贵双模纯 EJS 核心") &&
  tray22i.innerHTML.includes("7 大专属标签"),
  "22I-7：rules 抽屉真实渲染特异点实时状态、双模纯 EJS 说明与 7 大专属标签目录，0 ReferenceError");
ui22i.click("close-sheet");
ui22i.click("singularity-shatter", ui22i.saved().activeSingularity.id);
await ui22i.flush();
assert(!ui22i.saved().activeSingularity && ui22i.saved().singularityHistory.length >= 1,
  "22I-7：点击「击碎破命」结案并写入反同质化去重记录");
ui22i.win.__aetherChronicleDispose();

// 22J. v7.1.1 全部 9 项真 BUG 永久红队回归用例（#70 项 1~8 + #71 项 9）
// 22J-1（#70-1 P0）：空白对象经 sanitizeWorldData 后触发→推进阶段 2→收编星图全程 0 崩溃、0 undefined
{
  const wBlank = { chatId: "blank_22j" };
  E.sanitizeWorldData(wBlank);
  assert(Array.isArray(wBlank.chronicle) && Array.isArray(wBlank.branches), "22J-1：sanitizeWorldData 为空白对象补齐 chronicle/branches 数组");
  const sBlank = E.triggerWorldlineSingularity(wBlank, { force: true });
  assert(sBlank && sBlank.status === "active", "22J-1：空白对象可安全结晶特异点");
  const advBlank = E.resolveWorldlineSingularity(wBlank, "advance", { delta: 22 });
  assert(advBlank.ok && wBlank.activeSingularity.stage === 2 && wBlank.activeSingularity.linkedBranchId, "22J-1：空白对象推进阶段 2 挂接分支 0 TypeError");
  const extBlank = E.resolveWorldlineSingularity(wBlank, "extend");
  assert(extBlank.ok && extBlank.branch?.isPermanentSingularityBranch && !JSON.stringify(extBlank).includes("undefined"),
    "22J-1：空白对象收编常驻星图 0 崩溃、0 undefined");
}

// 22J-2（#70-2 P1）：syncTemporalQuestsFromMvu 收到 渗漏度: ""/null/false/"NaN" 绝不归零；"38%" 精准解析；"已吸纳" 触发 absorb
{
  const wNum = D.createDemoSandboxState();
  E.sanitizeWorldData(wNum);
  E.triggerWorldlineSingularity(wNum, { force: true });
  const initSeep = wNum.activeSingularity.seepage; // 18
  for (const badV of ["", "   ", "%", null, undefined, false, true, "NaN", "abc"]) {
    E.syncTemporalQuestsFromMvu(wNum, { 事件: { 虚海纪年: { 世界线特异点: { 渗漏度: badV } } } });
    assert(wNum.activeSingularity.seepage === initSeep,
      `22J-2：渗漏度=${JSON.stringify(badV)} 绝不触发 Number("")===0 归零陷阱，实测=${wNum.activeSingularity.seepage}`);
  }
  E.syncTemporalQuestsFromMvu(wNum, { 事件: { 虚海纪年: { 世界线特异点: { 渗漏度: "38%" } } } });
  assert(wNum.activeSingularity.seepage === 38 && wNum.activeSingularity.stage === 2,
    `22J-2：渗漏度 "38%" 精准去百分号解析并跃升阶段 2，实测=${wNum.activeSingularity.seepage}`);
  E.syncTemporalQuestsFromMvu(wNum, { 事件: { 虚海纪年: { 世界线特异点: { 状态: "已吸纳" } } } });
  assert(wNum.activeSingularity === null && wNum.singularityHistory.at(-1)?.outcome === "absorbed",
    "22J-2：状态「已吸纳」精准触发 absorb 结案");
}

// 22J-3（#70-3 P1）：纯 EJS 独立核 100% 对齐 data_v434.js 真实原典 10 国与城邦，0 虚构非原典国名
{
  const canonPairs = [
    ["珍珠湾", "索伦蒂斯王国"],
    ["银帆城", "索伦蒂斯王国"],
    ["白焰港", "精灵王庭（卢森提亚）"],
    ["卢泰西亚", "精灵王庭（卢森提亚）"],
    ["艾瑟嘉德", "奥古斯提姆帝国"],
    ["铁炉堡", "奥古斯提姆帝国"],
    ["雾晶港", "伯伦斯法环"],
    ["阿兹哈尔", "萨赫拉联邦"],
    ["诺瓦·瓦伦蒂亚城", "瓦伦蒂亚公国"],
    ["梵蒂亚圣都", "翼民圣国梵尼亚"],
    ["白曜城", "诺斯加德联盟"],
    ["巡天王庭", "兽族联盟-卡拉什利亚斯"],
    ["诺克瓦罗斯", "永夜盟约"]
  ];
  for (const [loc, polName] of canonPairs) {
    const ov = runStandaloneEjs(6, { 世界: { 时间: "复兴纪元488年8月12日 上午", 地点: loc }, 主角: { 生命层级: "第四层级" } });
    assert(ov.includes(polName), `22J-3：纯 EJS 精准将原典地点「${loc}」归属至「${polName}」，实测=${ov}`);
  }
  const ejsCode7 = wbStandalone.entries["7"].content;
  for (const fakePol of ["阿斯塔利亚自由联邦", "翡翠银月议会", "卡斯特尔商业同盟", "北境霜原诸部", "灼沙圣域", "群岛海盟", "深渊边疆防线", "星环中立领"]) {
    assert(!ejsCode7.includes(fakePol), `22J-3：纯 EJS 彻底清除非原典虚构政权名「${fakePol}」`);
  }
}

// 22J-4（#70-4 P1）：纯 EJS activeSing 正确识别全部 8 种结案状态词，绝不把已结案特异点反复注入
for (const closedStatus of ["已结案", "已击碎", "已截胡", "已吸纳", "已收编", "已收束", "完结", "结束"]) {
  const outClosed = runStandaloneEjs(7, {
    世界: { 时间: "复兴纪元488年8月12日 上午", 地点: "珍珠湾" },
    事件: { 虚海纪年: { 世界线特异点: { 标题: "已完结测试旧案", 母题: "失落旧约", 阶段: 3, 渗漏度: 100, 状态: closedStatus } } }
  });
  assert(!outClosed.includes("已完结测试旧案"), `22J-4：纯 EJS 将状态「${closedStatus}」正确判定为已结案，绝不重复当活跃态注入`);
}

// 22J-5（#70-5 P1）：纯 EJS 全数值清洗，面对脏字符串绝不输出 NaN / undefined / 脏百分比
{
  const dirtyStat = {
    世界: { 时间: "复兴纪元488年8月12日 上午", 地点: "珍珠湾" },
    事件: {
      虚海纪年: {
        世界线特异点: { 标题: "残缺异象", 阶段: "二", 渗漏度: "35%", 状态: "进行中" },
        先祖因果: { 阶段: "NaN", 侵蚀度: "abc" },
        诸国声望: { "索伦蒂斯王国": { 声望值: "高" }, "奥古斯提姆帝国": null }
      }
    }
  };
  for (const uid of [6, 7, 8]) {
    const o = runStandaloneEjs(uid, dirtyStat);
    assert(!/\bNaN\b|\bundefined\b|侵蚀abc%/.test(o), `22J-5：纯 EJS uid=${uid} 面对脏数值 0 NaN/0 undefined/0 脏串，实测=${o.slice(0, 180)}`);
  }
  const o7Dirty = runStandaloneEjs(7, dirtyStat);
  assert(o7Dirty.includes("渗漏35%"), "22J-5：纯 EJS 正确剥离百分号将 '35%' 解析为 35%");
}

// 22J-6（#70-6 P1）：window.__aetherChronicleArchive() 抛异常时优雅降级，但正常返回 null 仍严守 Suite 21A 零调用 getvar 契约
{
  let fbCalls = 0;
  const fallbackOut = evalTemplateDual(wbStandalone.entries["7"].content, {
    window: { __aetherChronicleArchive: () => { throw new Error("runtime_crash"); } },
    getvar: k => { fbCalls++; return k === "aether_chronicle.prompt.mvuPlot" ? "异常降级楼层镜像" : ""; }
  });
  assert(fallbackOut === "异常降级楼层镜像" && fbCalls === 1, "22J-6：window.__aetherChronicleArchive 抛异常时优雅降级至 getvar");
  let nullCalls = 0;
  const nullOut = evalTemplateDual(wbStandalone.entries["7"].content, {
    window: { __aetherChronicleArchive: () => null },
    getvar: () => { nullCalls++; return "绝不可读"; }
  });
  assert(nullOut === "" && nullCalls === 0, "22J-6：window.__aetherChronicleArchive 正常返回 null 时仍严格 0 次调用 getvar（Suite 21A 契约不破）");
}

// 22J-7（#70-7 P2）：纯 EJS 兼容 JSON 字符串 stat_data 与 YYYY-MM-DD / YYYY/MM/DD / YYYY.MM.DD 日期格式
{
  const jsonStrStat = JSON.stringify({
    世界: { 时间: "488-08-19", 地点: "珍珠湾" },
    主角: { 生命层级: "第四层级" },
    事件: { 虚海纪年: { 累计轮次: 5, 特异点记录: { 累计次数: 1, 上次结案日: 488 * 365 + 8 * 30 + 5, 上次结案轮次: 3 } } }
  });
  const ovStr = runStandaloneEjs(6, jsonStrStat);
  const plotStr = runStandaloneEjs(7, jsonStrStat);
  assert(ovStr.includes("索伦蒂斯王国") && plotStr.includes("世界线特异点初现结晶指令"),
    "22J-7：纯 EJS 完整兼容 JSON 字符串 stat_data 与 YYYY-MM-DD 日期格式（14 天后正常解禁冷却触发特异点）");
}

// 22J-8 & 22J-9（#70-8 P1 & #71-9 P1）：首次切入「平行未来」编年史拥有完整非空日期 + 阶段 3 正确展示阶段 3 新异象 sing.omen
{
  const ui22j = host5({
    prefs: { autoCheckUpdate: false },
    seed: ({ start, store }) => {
      // 故意写入未经 sanitize 的原始 createDemoSandboxState() 复现真机首次打开演示沙盒场景！
      const rawDemo = D.createDemoSandboxState();
      rawDemo.chatId = "red41";
      rawDemo.currentLocation = "珍珠湾";
      Object.assign(start, rawDemo);
      store.set(E.STORAGE_PREFIX + "red41", JSON.stringify(rawDemo));
    }
  });
  await ui22j.flush();
  ui22j.click("open");
  ui22j.click("tab", "rift");
  ui22j.click("rift-sub", "branches");
  await ui22j.tick();
  const firstRiftHtml = ui22j.html();
  assert(!firstRiftHtml.includes("（ → ") && !firstRiftHtml.includes("分歧日（）") &&
    firstRiftHtml.includes("分支后续完整编年史（复兴纪元"),
    "22J-9：首次切入「时空 → 平行未来」分支编年史标题与分歧日完整带日期，彻底根治空日期");
  // 触发特异点并推进至阶段 3，校验 UI 真实渲染阶段 3 新异象 sing.omen 而非被旧 sing.omenStage2 盖死！
  ui22j.click("singularity-trigger", "location");
  await ui22j.flush();
  const sid = ui22j.saved().activeSingularity.id;
  for (let step = 0; step < 3; step++) {
    ui22j.click("singularity-advance", sid);
    await ui22j.flush();
  }
  const s3 = ui22j.saved().activeSingularity;
  assert(s3 && s3.stage === 3 && s3.omen && s3.omen !== s3.omenStage2 && ui22j.html().includes(s3.omen.slice(0, 14)),
    "22J-8：阶段 3 特异点观测卡优先展示阶段 3 新异象 sing.omen，不再被旧 sing.omenStage2 盖死");
  ui22j.win.__aetherChronicleDispose();
}

console.log("[PASS] 22. v7.1.1 全量红队总验收（主动世界线特异点 + 四轨保底 + 高贵双模纯EJS核心原典对齐 + 7套暖羊皮纸正则 + 9项真BUG永久回归Suite 22J）全通关");
console.log("\nALL 22 v7.1.1 VERIFICATION SUITES PASSED!");
