// test_v37_verify.mjs — 虚海纪年仪 v3.7 全量红队验收（角色视角关系簿 + 每国自动续写国史）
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
const loaderPkg = JSON.parse(fs.readFileSync(path.join(dir, `酒馆助手脚本-虚海纪年仪-云端热更新外壳-${curTag}.json`), "utf8"));
const distJs = fs.readFileSync(path.join(dir, "dist", "aether-chronicle.js"), "utf8");
const latestJs = fs.readFileSync(path.join(dir, "aether-chronicle-latest.js"), "utf8");
const verJson = JSON.parse(fs.readFileSync(path.join(dir, "version.json"), "utf8"));
assert(loaderPkg.type === "script" && loaderPkg.name.includes(curTag) && loaderPkg.content.includes("gcore.jsdelivr.net") && loaderPkg.content.includes("oju706/aether-chronicle") && distJs === bundled && latestJs === bundled, "云端四节点自动热更新外壳与 dist/aether-chronicle.js 完整一致");
assert(verJson.version === "4.0.0" && verJson.tag === "v4.0.0" && E.compareSemver("4.0.1", verJson.version) > 0, "version.json 与 Tag 正常");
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

console.log("\nALL 8 v4.0.0 VERIFICATION SUITES PASSED!");
