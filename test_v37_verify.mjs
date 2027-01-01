// test_v37_verify.mjs — 虚海纪年仪 v4.1.0 全量红队验收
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
console.log("[PASS] 1. v4.1.0 产物契约与全项卫生校验通过");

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
assert(verJson.version === "4.1.1" && verJson.tag === "v4.1.1" && E.compareSemver("4.1.2", verJson.version) > 0, "version.json 与 Tag 正常");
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

// 9. v4.1.1：在真实打包脚本上驱动宿主事件，再逐条验证状态、路由、回滚与读档。
assert(curTag === "v4.1.1" && bundled.includes('CURRENT_VERSION = "4.1.1"'), "运行时、安装包、清单版本一致");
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
function mockTavern(prefs = {}, init = true, prepare = () => {}) {
  const handlers = new Map(), timers = new Map(), calls = [], store = new Map(), nodes = [], writes = [];
  const noop = () => {};
  let timer = 0;
  const node = () => {
    const n = { style:{setProperty:noop}, appendChild:noop, remove:noop, addEventListener:noop, removeEventListener:noop,
      querySelector:()=>null,querySelectorAll:()=>[],attachShadow:()=>({appendChild:noop}) };
    nodes.push(n);
    return n;
  };
  const chat = init ? [{is_user:true,mes:"旧存档"}, {is_user:false,mes:"旧楼已完成。"}] : [{is_user:false,mes:"开场白"}];
  const st = {chatId:"red41",chat};
  const start = world41();
  start.worldQuests.push({...E.generateWorldQuestLocally(start),id:"trial"});
  prepare(start,chat);
  store.set(E.SETTINGS_KEY,JSON.stringify({autoCheckUpdate:false,...prefs}));
  store.set(E.STORAGE_PREFIX+st.chatId,JSON.stringify(start));
  const emit = (name, payload) => handlers.get(name)?.(payload);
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
  const launch = () => vm.runInNewContext(bundled,{window:win,document:win.document,console,URL,URLSearchParams,
    setTimeout:fn=>{ timers.set(++timer,fn);return timer; },clearTimeout:id=>timers.delete(id)});
  launch();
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
  return {calls,st,chat,helper,emit,flush,turn,win,launch,writes,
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
host.turn("港务官接到旧账。");await host.flush();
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
assert(host.writes.some(([,v])=>v.ac_world_pulse) && !host.writes.some(([,v])=>v.stat_data),"聊天变量联动且不回写原卡");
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
bad.turn("珍珠湾宣布结盟。");await bad.flush();
assert(bad.calls.length===1 && bad.saved().syncLogs[0].status==="offline","无效 JSON 仅本地修复和降级，不重试");
for (let i=0;i<4;i++){bad.turn("珍珠湾港务官核对货单，第"+i+"次。");await bad.flush();}
assert(bad.calls.length===2 && bad.saved().syncLogs.length===5, "连续失败两批后，三批只做本地同步");
bad.turn("港口再次报关。");await bad.flush();
assert(bad.calls.length===3, "冷却满三批后恢复一次生成");
const rapid=mockTavern({autoSyncEvery:2});
rapid.turn("两次紧邻回复的第一段。");rapid.turn("两次紧邻回复的第二段。");await rapid.flush();
assert(rapid.calls.length===1 && rapid.calls[0].ordered_prompts[1].content.includes("第一段"),"连续两轮均计数，合并为一次生成");
const onFront=mockTavern({autoSyncEvery:2},true,(w,chat)=>{
  chat[1].mes="珍珠湾失守。";
  E.startDimensionalWar(w,"parallel",{settlementId:pearl,afterMessageId:1});
  assert(!w.archiveInitialized,"先开战仍可接续旧聊天建档");
  w.autoProgress.turns=1;
});
onFront.turn("港务官在城头增派人手。");await onFront.flush();
assert(onFront.calls.length===1 && onFront.saved().dimensionalWar.active,"建档可读旧楼，战前的失守不能直接结算新战役");
const malformed=mockTavern();
malformed.helper.generateRaw=async cfg=>{malformed.calls.push(cfg);return '{"hasMajorChange":true}';};
malformed.turn(newLordProof);await malformed.flush();
assert(malformed.calls.length===1 && malformed.saved().syncLogs[0].status==="offline" && lookupCity(malformed.saved(),pearl).lord==="洛汐","空洞 JSON 不二次生成，改用本地任命证据");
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
assert(short41.chronicle.at(-1).summary.length>=180 && short41.chronicle.at(-1).summary.length<=340,"短模型回包使用同卷材料补足详史");
assert(short41.chronicle.at(-1).summary.includes("珍珠湾今夜解禁") && short41.chronicle.at(-1).summary.includes("索伦蒂斯") &&
  !short41.chronicle.at(-1).summary.includes("脆平和局"),"短详史优先对照本城与本国，不混入无关的全局序章");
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
// 验证 v4.1.1 精确到天的同一年编年史排序 + 长篇详史不截断！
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
console.log("[PASS] 9. v4.1.1 全托管、次元战争、时空双向干涉、建档拆包、精确到天排序与充裕详史篇幅全通过");
console.log("\nALL 9 v4.1.1 VERIFICATION SUITES PASSED!");
