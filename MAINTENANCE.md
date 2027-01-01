# 《虚海纪年仪 · AETHER CHRONICLE》开发与维护手册

> 适用版本：`v5.2.0` 及后续 `v5.x` 演进  
> 仓库：`oju706/aether-chronicle`  
> 本地工作目录：`E:\Antigravity\projects\destiny-chronicle-plugin\`

---

## 1. 整体架构与源码模块职责

本插件由 6 个零外部依赖的纯原生 JS 模块打包为单一 IIFE（`dist/aether-chronicle.js`），严禁引入打包器黑盒、第三方 runtime、系统 Emoji 或 `requestAnimationFrame`：

| 文件 | 模块名 | 核心职责 |
| :--- | :--- | :--- |
| `src/data_v434.js` | `AETHER_DATA_MODULE` | 《命定之诗》v4.3.4 原典静态数据：10 大势力、42 座城邦领主、18 条三万年因果前史、位面定义、战争剧本、沙盒示范存档。 |
| `src/engine.js` | `AETHER_ENGINE_MODULE` | 纯逻辑与数据引擎（零 DOM 依赖）：世界状态机、政权生命周期、人物双向关系簿、百年血谱、世界书分桶扫描（`selectWorldbookBuckets`）、生态礼让探测（`detectEcosystemYield`）、原卡 MVU 时空变量任务（`spawnTemporalAdversary` / `interactTemporalFigure` / `buildMvuTemporalQuestPayload` / `syncTemporalQuestsFromMvu`）、动态提示词编译（`compileWorldbookPromptBundle`）、独立 API 请求与 JSON 容错修复。 |
| `src/audio_fx.js` | `AETHER_AUDIO_MODULE` | Web Audio API 程序化轻音效（翻页、印章、裂隙微光、预言破碎），默认静音可开关。 |
| `src/visuals_light.js` | `AETHER_VISUALS_MODULE` | 纯字符串 SVG 可视化生成器：星图图标、`renderFactionConstellationSvg`、`renderLineageTreeSvg`、`renderChroniclePanoramaSvg`（全景分支星图横/竖双布局）、`renderTemporalOrbitSvg`（未来互动星轨图横/竖双布局）。 |
| `src/ui.js` | `AETHER_UI_MODULE` | Shadow DOM 完整交互面板、常驻 `.api-hud` API 实时提示胶囊、独立 Shadow DOM 正文微卡（Story Bar）、楼层快照环管理（`FLOOR_RING_PREFIX`）、同步管线调度。 |
| `src/bootstrap.js` | IIFE 宿主桥接层 | 对接 SillyTavern / TavernHelper：安全 API 探测、防误启动切卡守卫、60 秒世界书采集缓存、动态世界书条目同步（`syncWorldbookEntries`）、楼层镜像读写（`commitFloorArchive` / `readFloorArchive`）、MVU 时空任务隔离节点写入（`syncMvuTemporalQuestNode`）、全事件热更幂等注销（`__aetherChronicleDispose`）。 |
| `build.mjs` | 构建脚本 | 拼接打包 6 模块并执行 `new Function` 语法预检；自动清理旧版本号产物，生成离线完整包 JSON、云端热更新外壳 JSON（SWR 0ms 秒开 + `Promise.any` 竞速）、独立联动世界书 JSON、`dist/aether-chronicle.js`、`version.json` 与 `preview.html`。 |
| `test_v37_verify.mjs` | 红队自动化验收 | 20 套端到端与单元测试（覆盖引擎、原典、MVU、动态世界书、删楼回滚、防全知隔离、生态礼让、API 实时提示与原卡 MVU 时空变量任务）。 |

---

## 2. 宿主数据与 MVU 隔离协议（红线铁律）

### 2.1 存储边界矩阵

| 数据域 | 路径 / 键名 | 读写策略 | 清理策略 |
| :--- | :--- | :--- | :--- |
| 原卡 MVU 核心变量 | `stat_data.世界` / `主角` / `关系列表` / `事件.开启` / `事件.信号` | **严格只读** | 绝不触碰 |
| 外部生态插件节点 | `stat_data.事件.任务情报板` / `stat_data.事件.群像助手` | **严格只读**（用于生态礼让与宏观协同） | 绝不触碰 |
| 本插件 MVU 时空任务 | `stat_data.事件.虚海纪年任务` | 仅当存在活跃时空任务（最多 2 条）且 `mvuQuestSync !== false` 时写入；**无活跃任务时 0 写入** | 任务全部结案 / 切纯内存 / 彻底清理时自动删除该子键 |
| 本插件楼层快照镜像 | 楼层顶层 `aether_chronicle`（与 `stat_data` 同级） | 动态世界书模式写入，默认保留最近 15 楼 | 切纯内存 / 彻底清理时移除 |
| 本机持久化缓存 | `localStorage`：`aether_chronicle_v3_*`、`aether_chronicle_settings_v3`、`aether_chronicle_v3_floors_v1_*` | 轻量化快照环（剥离 `worldbookLore`/`worldbookProfile`），350ms 防抖落盘 | 一键彻底清理全部移除 |

### 2.2 动态世界书条目契约

仅管理目标世界书（优先独立书 `【虚海纪年仪】动态现世书`，否则角色主书）中由 `ownEntry()` 认领的条目：

| 条目名 | 触发策略 | 输出源字段 | 活跃条件 |
| :--- | :--- | :--- | :--- |
| `[虚海纪年仪]现世概况与法则` | 蓝灯 `constant` | `bundle.overview` | 始终存在（有世界书数据时） |
| `[虚海纪年仪]时空异动与战局` | 蓝灯 `constant` | `bundle.temporal` | 仅次元战争、正面现身时空人物或高阶异象时存在 |
| `[mvu_plot][虚海纪年仪]时空任务引导` | 蓝灯 `constant` | `bundle.mvuPlot` | 仅存在活跃时空变量任务且非高潮礼让期时存在（无任务 0 Token） |
| `[mvu_update][虚海纪年仪]时空任务更新` | 蓝灯 `constant` | `bundle.mvuUpdate` | 仅存在活跃时空变量任务时存在（标准 JSON Patch 指向 `/事件/虚海纪年任务/进行中/...`） |
| `[虚海纪年仪]政权·<国名>` | 默认绿灯 `selective`（可切蓝灯） | `bundle.polities[id].text` | 仅现存政权（已覆灭政权不生成活跃条目） |
| `[虚海纪年仪]人物·<姓名>` | 绿灯 `selective`（自动含全名+简称+关联城邦触发词） | `bundle.characters[id].text` | `enableCharEntries !== false` 时前 18 位重点人物 |

> **安全护栏**：世界书模板代码只通过 `window.__aetherChronicleArchive?.()` 读取当前聊天的内存镜像，模板本身不含任何静态剧情数据，切卡或禁用插件时自动返回空字符串。

---

## 3. 核心设计红线（维护修改时禁止违背）

1. **零污染与零入侵**：严禁修改聊天记录正文、预设（Preset）、思维链（CoT）或挂载未公开第三方扩展协议；严禁使用原生 `alert/confirm/prompt`、`requestAnimationFrame` 与系统 Emoji（所有图标统一使用 `src/visuals_light.js` 的矢量 SVG）。
2. **三维防全知隔离**：向正文世界书导出的时空人物内容（`overview`、`temporal`、`mvuPlot`、`characters`）只能包含「角色层」（`characterSetting` / `subjectiveMemory` / `actionGoal` / `observableAnomaly` / `inWorldKnown`）；`normalHistory`、`divergenceCause`、`weakness`、`edge.secret` 与未暴露 `npcUndercurrents` 默认 0 字节写入正文，除非玩家手动点击释出或正文确凿查证。
3. **文风铁律**：严格保持西幻魔导史诗语境（城邦、议会、王庭、领主、星海、魔导兵器），禁止混入中式古风/武侠/宫廷词汇。
4. **多插件生态礼让**：修改世界书过滤或提示词编译时，务必保留 `isOtherPluginEjsEntry()`（过滤外部 EJS 词条防几万字噪声）与 `detectEcosystemYield()`（战斗 / 原卡主线 / 任务助手 100 档终局自动礼让）。
5. **性能底线**：
   - 云端热更新外壳必须保持「本地缓存 0ms 秒开 + 后台 `Promise.any` 竞速」，禁止改回阻塞式 `Promise.allSettled`；
   - `_collectActiveWorldbookEntries()` 保持 60 秒缓存复用；
   - `saveFloorSnapshot()` 保持剥离 `worldbookLore`/`worldbookProfile` 与防抖写入，防止手机端 `localStorage` 卡顿。

---

## 4. 版本发布标准 SOP

每次修改源码发版必须严格执行以下 6 步，**严禁跳步**：

1. **同步版本号**：
   - `src/ui.js` → `CURRENT_VERSION = "X.Y.Z"`
   - `build.mjs` → `const VERSION = "X.Y.Z";` 与 `version.json` 的 `notes`
   - `CHANGELOG.md` → 置顶新增 `## vX.Y.Z`
   - `test_v37_verify.mjs` → 更新版本断言并针对本次新特性新增专项测试套件
2. **本地构建与全量红队验收**：
   ```powershell
   Set-Location 'E:\Antigravity\projects\destiny-chronicle-plugin'
   & 'E:\env\node.exe' build.mjs
   & 'E:\env\node.exe' test_v37_verify.mjs
   ```
   必须看到 **`ALL N vX.Y.Z VERIFICATION SUITES PASSED!`** 方可继续。
3. **核对工作区**：确认 `showcase/` 保持未跟踪，使用 `git add -A -- . ':!showcase'`。
4. **提交、打标签并推送**（本机若全局 gitconfig 含失效代理镜像，需隔离系统配置并走 `http://127.0.0.1:12000`）：
   ```powershell
   $git = 'E:\env\cmd\git.exe'
   $env:GIT_CONFIG_NOSYSTEM = '1'
   $env:GIT_CONFIG_GLOBAL = 'NUL'
   & $git add -A -- . ':!showcase'
   & $git -c user.name='oju706' -c user.email='oju706@users.noreply.github.com' commit -m 'vX.Y.Z: ...'
   & $git tag -f vX.Y.Z
   & $git -c http.proxy=http://127.0.0.1:12000 -c https.proxy=http://127.0.0.1:12000 -c 'credential.helper=!gh auth git-credential' push origin main
   & $git -c http.proxy=http://127.0.0.1:12000 -c https.proxy=http://127.0.0.1:12000 -c 'credential.helper=!gh auth git-credential' push origin vX.Y.Z
   ```
5. **刷新 jsDelivr CDN 并核验 `HTTP 200`**：
   - Purge `https://purge.jsdelivr.net/gh/oju706/aether-chronicle@main/version.json`
   - Purge `https://purge.jsdelivr.net/gh/oju706/aether-chronicle@vX.Y.Z/dist/aether-chronicle.js`
   - `HEAD` 验证 `https://gcore.jsdelivr.net/gh/oju706/aether-chronicle@vX.Y.Z/dist/aether-chronicle.js` 返回 `200`。
6. **打包正式分享包至 E 盘**：输出 `E:\Antigravity\downloads\虚海纪年仪-vX.Y.Z-正式分享包.zip`（含安装指南、离线包+热更新外壳、独立联动书、更新日志）并清理旧版压缩包。

---

## 5. 常见故障快速排查

| 症状 | 优先检查位置 | 排查思路 |
| :--- | :--- | :--- |
| 打开面板或启动加载缓慢 | `build.mjs` 热更新外壳 / `bootstrap.js` `_collectActiveWorldbookEntries` | 检查是否安装了旧版阻塞式热更新外壳；确认世界书采集 60s 缓存未被频繁清空；排查 `localStorage` 是否塞入未精简快照。 |
| 删楼或切 Swipe 未回滚 | `bootstrap.js` `readFloorArchive` & 事件绑定 / `ui.js` `syncFloorDriftIfNeeded` | 确认 `floorToken()` 哈希变化；确认本机 `FLOOR_RING_PREFIX` 已写入且未被静默清理；核对是否安装了两份冲突脚本。 |
| 角色已在 MVU 出场但时空任务未切状态 | `engine.js` `syncTemporalQuestsFromMvu` / `ui.js` `safeSyncMvu` | 检查角色名与时空人物名是否满足 `charNameMatches`（全名或 `·` 前段简称）；确认 `mvuQuestSync` 已开启且 `stat_data.事件.虚海纪年任务` 路径无误。 |
| 建档/同步输入字数异常暴涨 | `engine.js` `selectWorldbookBuckets` (`isOtherPluginEjsEntry` / `isCombatOrSysRule`) | 确认外部插件的 EJS 词条标题或正文是否命中过滤器；确认 `syncArchive` 使用 `mode: "triggered"` 且去重了 `getPromptMemory()`。 |
| 切去其他角色卡误启动 | `bootstrap.js` `detectCardEligibility` | 建议在设置中开启「仅绑定独立世界书模式（`strictBookOnly`）」，并将《【虚海纪年仪】动态现世书》仅绑给目标卡作附加世界书。 |
