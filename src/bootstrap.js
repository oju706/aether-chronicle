// src/bootstrap.js
// 《虚海纪年仪 · AETHER CHRONICLE v7.0》TavernHelper / SillyTavern 宿主桥接与幂等热更层

(() => {
  "use strict";

  const hostWin = (() => {
    try { return window.parent && window.parent.document ? window.parent : window; }
    catch (_) { return window; }
  })();

  // 热更幂等清理旧实例（防止重复注册事件与叠加 DOM）
  if (typeof hostWin.__aetherChronicleDispose === "function") {
    try { hostWin.__aetherChronicleDispose(); } catch (_) {}
  }

  function getThApi(name) {
    try {
      if (name === "getVariables" && typeof getVariables === "function") return getVariables;
      if (name === "updateVariablesWith" && typeof updateVariablesWith === "function") return updateVariablesWith;
      if (name === "getChatMessages" && typeof getChatMessages === "function") return getChatMessages;
      if (name === "setChatMessages" && typeof setChatMessages === "function") return setChatMessages;
      if (name === "updateWorldbookWith" && typeof updateWorldbookWith === "function") return updateWorldbookWith;
      if (name === "getChatWorldbookName" && typeof getChatWorldbookName === "function") return getChatWorldbookName;
      if (name === "EjsTemplate" && typeof EjsTemplate !== "undefined") return EjsTemplate;
      if (name === "getLastMessageId" && typeof getLastMessageId === "function") return getLastMessageId;
      if (name === "injectPrompts" && typeof injectPrompts === "function") return injectPrompts;
      if (name === "uninjectPrompts" && typeof uninjectPrompts === "function") return uninjectPrompts;
      if (name === "generateRaw" && typeof generateRaw === "function") return generateRaw;
      if (name === "stopGenerationById" && typeof stopGenerationById === "function") return stopGenerationById;
      if (name === "eventOn" && typeof eventOn === "function") return eventOn;
      if (name === "getButtonEvent" && typeof getButtonEvent === "function") return getButtonEvent;
      if (name === "waitGlobalInitialized" && typeof waitGlobalInitialized === "function") return waitGlobalInitialized;
      if (name === "tavern_events" && typeof tavern_events !== "undefined") return tavern_events;
      if (name === "Mvu" && typeof Mvu !== "undefined") return Mvu;
      if (name === "getChatId" && typeof getChatId === "function") return getChatId;
      if (name === "eventOff" && typeof eventOff === "function") return eventOff;
      if (name === "getWorldbook" && typeof getWorldbook === "function") return getWorldbook;
      if (name === "getCharWorldbookNames" && typeof getCharWorldbookNames === "function") return getCharWorldbookNames;
      if (name === "getGlobalWorldbookNames" && typeof getGlobalWorldbookNames === "function") return getGlobalWorldbookNames;
      if (name === "getWorldbookNames" && typeof getWorldbookNames === "function") return getWorldbookNames;
    } catch (_) {}
    if (hostWin.TavernHelper && hostWin.TavernHelper[name] !== undefined) return hostWin.TavernHelper[name];
    if (name === "Mvu") {
      if (typeof window !== "undefined" && window.Mvu) return window.Mvu;
      if (hostWin.Mvu) return hostWin.Mvu;
      if (hostWin.TavernHelper?.Mvu) return hostWin.TavernHelper.Mvu;
      try { const ctxMvu = getStContext()?.Mvu; if (ctxMvu) return ctxMvu; } catch (_) {}
    }
    if (name === "EjsTemplate" && hostWin.EjsTemplate) return hostWin.EjsTemplate;
    if (name === "tavern_events" && hostWin.tavern_events) return hostWin.tavern_events;
    return null;
  }

  function getStContext() {
    try {
      if (typeof SillyTavern !== "undefined" && SillyTavern?.getContext) return SillyTavern.getContext();
    } catch (_) {}
    try {
      if (hostWin.SillyTavern?.getContext) return hostWin.SillyTavern.getContext();
    } catch (_) {}
    return null;
  }

  function getChatIdSafe() {
    try {
      const ctx = getStContext();
      if (ctx?.chatId) return String(ctx.chatId);
      if (typeof ctx?.getCurrentChatId === "function") {
        const id = ctx.getCurrentChatId();
        if (id) return String(id);
      }
    } catch (_) {}
    try {
      const fn = getThApi("getChatId");
      if (typeof fn === "function") {
        const id = fn();
        if (id) return String(id);
      }
    } catch (_) {}
    return "default";
  }

  function getLastMsgIdSafe() {
    try {
      const fn = getThApi("getLastMessageId");
      if (typeof fn === "function") {
        const id = fn();
        if (typeof id === "number" && id >= 0) return id;
      }
    } catch (_) {}
    const chat = getStContext()?.chat;
    return Array.isArray(chat) ? chat.length - 1 : "latest";
  }

  let mvuReady;
  async function resolveMvu() {
    const present = getThApi("Mvu");
    if (typeof present?.getMvuData === "function") return present;
    const waitFn = getThApi("waitGlobalInitialized");
    if (typeof waitFn !== "function") return null;
    if (!mvuReady) {
      mvuReady = (async () => {
        let timer;
        try {
          await Promise.race([waitFn("Mvu"), new Promise(resolve => { timer = setTimeout(resolve, 3500); })]);
        } catch (_) {} finally { clearTimeout(timer); }
        const api = getThApi("Mvu");
        if (typeof api?.getMvuData === "function") return api;
        mvuReady = null;
        return null;
      })();
    }
    return mvuReady;
  }

  function readChat() {
    const chat = getStContext()?.chat;
    if (Array.isArray(chat) && chat.length) return chat;
    try {
      const last = getLastMsgIdSafe();
      const messages = getThApi("getChatMessages")?.(typeof last === "number" ? "0-" + last : "0-{{lastMessageId}}");
      if (Array.isArray(messages)) return messages;
    } catch (_) {}
    return [];
  }
  const visible = m => m && !m.is_system && !m.is_hidden && m.role !== "system";
  const bodyOf = m => String(m?.mes ?? m?.message ?? m?.content ?? "").trim();
  const isUser = m => visible(m) && (m.is_user === true || m.role === "user") && !!bodyOf(m);
  let memory = null;
  const ownCalls = new Map();
  function cancelOwnCalls() {
    for (const cancel of [...ownCalls.values()]) cancel();
  }
  const clearMemory = () => { memory = null; wbScanCache = null; };
  let wbScanCache = null;
  const BOOK_PREFIX = "[虚海纪年仪]";
  const DEDICATED_BOOK = "【虚海纪年仪】动态现世书";
  const ALLOWED_CARDS_KEY = "aether_chronicle_allowed_cards_v1";
  const DESTINY_CARD_RE = /命定之诗|黄昏之歌|阿斯塔利亚|奥古斯提姆|卢森提亚|伯伦斯法环|索伦蒂斯|梵尼亚|白焰港|复兴纪元/;
  const messageOption = id => ({ type: "message", message_id: id });
  let disposed = false, busyDepth = 0, settling = false, settleTimer, busyTimer, cleaned = false;
  let activeBook = null, lastBookSignature = "", lastPrune = null;
  function isMvuBusy() {
    try { return busyDepth > 0 || settling || !!getThApi("Mvu")?.isDuringExtraAnalysis?.(); }
    catch (_) { return busyDepth > 0 || settling; }
  }
  function aiFloors(limit = 40) {
    const chat = readChat(), found = [];
    for (let i = chat.length - 1; i >= 0 && found.length < limit; i--) {
      const m = chat[i];
      if (!visible(m) || m.is_user || (m.role && m.role !== "assistant") || !bodyOf(m)) continue;
      found.push(m.message_id ?? i);
    }
    return found;
  }
  function aiFloorMeta(limit = 40) {
    const chat = readChat(), found = [];
    for (let i = chat.length - 1; i >= 0 && found.length < limit; i--) {
      const m = chat[i];
      if (!visible(m) || m.is_user || (m.role && m.role !== "assistant") || !bodyOf(m)) continue;
      const id = m.message_id ?? i;
      const key = `${id}:${m.swipe_id ?? 0}:${AETHER_ENGINE_MODULE.fastHash(bodyOf(m))}`;
      found.push({ id, index: i, key });
    }
    return found;
  }
  function floorToken() {
    const chat = readChat(), m = chat.at(-1);
    return JSON.stringify([getChatIdSafe(), chat.length, m?.swipe_id, AETHER_ENGINE_MODULE.fastHash(bodyOf(m))]);
  }
  async function floorData(id, deep = true) {
    const opt = messageOption(id);
    let vars;
    try { vars = await getThApi("getVariables")?.(opt); } catch (_) {}
    if (vars?.aether_chronicle) return vars;
    if (!deep) return vars || {};
    const mvu = getThApi("Mvu");
    let data;
    try { data = await mvu?.getMvuData?.(opt); } catch (_) {}
    if (data?.aether_chronicle) return data;
    try {
      const row = getThApi("getChatMessages")?.(id)?.find(m => m.message_id === id);
      const rawData = row?.swipes_data?.[row?.swipe_id] ?? row?.data;
      if (rawData?.aether_chronicle) return rawData;
    } catch (_) {}
    return vars || data || {};
  }
  async function readFloorArchive() {
    const token = floorToken();
    const floors = aiFloors(24);
    for (let i = 0; i < floors.length; i++) {
      const id = floors[i];
      let archive;
      try { archive = (await floorData(id, i < 4)).aether_chronicle; } catch (_) { continue; }
      if (disposed || token !== floorToken()) return null;
      if (archive?.world && (!archive.world.chatId || archive.world.chatId === getChatIdSafe())) {
        return { ...AETHER_ENGINE_MODULE.deepClone(archive), _floorId: id };
      }
    }
    return null;
  }

  // 普通楼层用变量事务。只有未选中的 Swipe 也有存档时才提交仅含 swipes_data 的局部更新。
  async function removeFloorKeys(from, to, current) {
    const update = getThApi("updateVariablesWith");
    const getMessages = getThApi("getChatMessages"), setMessages = getThApi("setChatMessages");
    const check = () => {
      if (!current() || isMvuBusy()) throw new Error("楼层已变化或 MVU 正在更新，清理已中止");
    };
    // 长聊天按区段查找带镜像的楼层，只有确实有本插件数据的楼层才提交更新。
    const owns = data => data && Object.hasOwn(data, "aether_chronicle");
    for (let start = from; start <= to; start += 64) {
      check();
      const end = Math.min(start + 63, to);
      const rows = new Map();
      if (getMessages) {
        try {
          const page = getMessages(`${start}-${end}`, { include_swipes: true });
          for (const row of page || []) rows.set(row.message_id, row);
        } catch (_) { /* 旧版宿主可退回逐层读取。 */ }
      }
      for (let id = start; id <= end; id++) {
        let row = rows.get(id);
        if (!row && getMessages) {
          try { row = getMessages(id, { include_swipes: true })?.find(m => m.message_id === id); }
          catch (_) { /* 仍可读取当前选项的顶层变量。 */ }
        }
        const swipes = row?.swipes_data;
        if (Array.isArray(swipes) && swipes.some((data, i) => i !== row.swipe_id && owns(data))) {
          check();
          if (!setMessages) throw new Error("宿主无法清理未选中的 Swipe 变量");
          // 逐次提交前再取当前变量，避免使用先前区段里的旧值覆盖相邻字段。
          const fresh = getMessages(id, { include_swipes: true })?.find(m => m.message_id === id);
          if (!Array.isArray(fresh?.swipes_data)) throw new Error("无法确认当前 Swipe 变量");
          const swipes_data = fresh.swipes_data.map(data => {
            if (!owns(data)) return data;
            const { aether_chronicle, ...rest } = data;
            return rest;
          });
          await setMessages([{ message_id: id, swipes_data }], { refresh: "none" });
          continue;
        }
        const data = swipes?.[row?.swipe_id] ?? row?.data ?? await floorData(id);
        if (!owns(data)) continue;
        check();
        if (!update) throw new Error("宿主缺少楼层变量更新接口");
        await update(vars => {
          check();
          const next = { ...vars };
          delete next.aether_chronicle;
          return next;
        }, messageOption(id));
      }
    }
  }
  async function purgeFloorArchives() {
    const token = floorToken();
    lastPrune = null;
    lastMvuQuestSig = "";
    lastMvuChronicleSig = "";
    await removeFloorKeys(0, readChat().length - 1, () => !disposed && token === floorToken());
    try { await syncMvuChronicleNode(null, false); } catch (_) {}
    try { await syncMvuTemporalQuestNode(null, false); } catch (_) {}
  }
  async function commitFloorArchive(world, bundle, retentionFloors = 6, isCurrent = () => true) {
    const update = getThApi("updateVariablesWith");
    const [id] = aiFloors(1), chat = getChatIdSafe(), token = floorToken();
    const valid = () => !disposed && !cleaned && isCurrent() && world.chatId === chat && floorToken() === token;
    if (!update || id == null || !valid() || isMvuBusy()) return false;
    const compactWorld = typeof AETHER_ENGINE_MODULE.compactWorldForStorage === "function"
      ? AETHER_ENGINE_MODULE.compactWorldForStorage(world, { forFloor: true })
      : AETHER_ENGINE_MODULE.deepClone(world);
    const { flatFallback, ...slimPrompt } = (bundle && typeof bundle === "object") ? bundle : {};
    const archive = { world: compactWorld, prompt: slimPrompt, updatedAt: Date.now(), version: "5.0.0" };
    let saved = false;
    await update(vars => {
      if (!valid() || isMvuBusy()) return vars;
      saved = true;
      return { ...vars, aether_chronicle: archive };
    }, messageOption(id));
    if (!saved || !valid() || isMvuBusy()) return false;
    const cutoff = id - Math.max(1, Math.trunc(retentionFloors) || 6);
    const start = lastPrune?.chat === chat && lastPrune.end <= cutoff ? lastPrune.end + 1 : 0;
    await removeFloorKeys(start, cutoff, valid);
    lastPrune = { chat, end: cutoff };
    return valid();
  }
  function primaryBook() {
    try { return getThApi("getCharWorldbookNames")?.("current")?.primary || ""; }
    catch (_) { return ""; }
  }
  function boundWorldbookNames() {
    const out = [];
    try {
      const cb = getThApi("getCharWorldbookNames")?.("current");
      if (cb?.primary) out.push(String(cb.primary));
      if (Array.isArray(cb?.additional)) cb.additional.forEach(n => n && out.push(String(n)));
    } catch (_) {}
    try {
      const chatBook = getThApi("getChatWorldbookName")?.("current");
      if (chatBook) out.push(String(chatBook));
    } catch (_) {}
    try {
      const ctx = getStContext();
      const ch = ctx?.characters?.[ctx?.characterId];
      if (ch?.data?.extensions?.world) out.push(String(ch.data.extensions.world));
      const extra = ch?.data?.extensions?.extra_worlds;
      if (Array.isArray(extra)) extra.forEach(n => n && out.push(String(n)));
    } catch (_) {}
    return Array.from(new Set(out.filter(Boolean)));
  }
  function parseBookVersion(name) {
    const m = String(name || "").match(/v?(\d+)\.(\d+)(?:\.(\d+))?/i);
    return m ? `${m[1]}.${m[2]}.${m[3] || 0}` : "0.0.0";
  }
  function findDedicatedBook() {
    const bound = boundWorldbookNames();
    const matches = bound.filter(n => n === DEDICATED_BOOK || /虚海纪年仪.*(?:动态现世书|联动|世界书)/i.test(n));
    if (!matches.length) return "";
    if (matches.length === 1) return matches[0];
    // 若同时绑定了多个版本的独立世界书，自动按版本号降序择优锁定最新一本！
    return matches.slice().sort((a, b) => {
      const cmp = AETHER_ENGINE_MODULE.compareSemver(parseBookVersion(b), parseBookVersion(a));
      if (cmp !== 0) return cmp;
      return (b === DEDICATED_BOOK ? 1 : 0) - (a === DEDICATED_BOOK ? 1 : 0);
    })[0];
  }
  function targetWorldbook(opts = {}) {
    const dedicated = findDedicatedBook();
    if (dedicated) return dedicated;
    if (opts.strictBookOnly) return "";
    return primaryBook();
  }
  function currentCardInfo() {
    const ctx = getStContext();
    const ch = ctx?.characters?.[ctx?.characterId];
    const name = String(ch?.name || "").trim();
    const key = String(ch?.avatar || name || "").trim();
    return { name, key, ch };
  }
  function readAllowedCards() {
    try {
      const raw = hostWin.localStorage.getItem(ALLOWED_CARDS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function allowCurrentCard(allow = true) {
    const { key } = currentCardInfo();
    if (!key) return false;
    const set = new Set(readAllowedCards());
    if (allow) set.add(key); else set.delete(key);
    try { hostWin.localStorage.setItem(ALLOWED_CARDS_KEY, JSON.stringify([...set])); } catch (_) {}
    return true;
  }
  function detectCardEligibility(opts = {}) {
    if (hostWin.__aetherPreview === true) return { eligible: true, mode: "preview", dedicatedBook: "", cardKey: "", cardName: "离线预览" };
    const dedicatedBook = findDedicatedBook();
    const { name: cardName, key: cardKey, ch } = currentCardInfo();
    if (dedicatedBook) return { eligible: true, mode: "dedicated_book", dedicatedBook, cardKey, cardName };
    if (opts.strictBookOnly) {
      return { eligible: false, mode: "strict_dormant", dedicatedBook: "", cardKey, cardName, reason: `已开启「仅独立世界书模式」，当前角色卡未绑定《${DEDICATED_BOOK}》，插件静默休眠。` };
    }
    if (cardKey && readAllowedCards().includes(cardKey)) {
      return { eligible: true, mode: "manual_allowed", dedicatedBook: "", cardKey, cardName };
    }
    const chatId = getChatIdSafe();
    let hasLocalSave = false;
    try { hasLocalSave = Boolean(hostWin.localStorage.getItem(AETHER_ENGINE_MODULE.STORAGE_PREFIX + chatId)); } catch (_) {}
    if (hasLocalSave) return { eligible: true, mode: "existing_save", dedicatedBook: "", cardKey, cardName };
    const probe = [cardName, ...boundWorldbookNames(), String(ch?.description || "").slice(0, 260), bodyOf(readChat()[0]).slice(0, 260)].join(" ");
    if (!cardName || DESTINY_CARD_RE.test(probe)) {
      return { eligible: true, mode: "destiny_card", dedicatedBook: "", cardKey, cardName };
    }
    return {
      eligible: false, mode: "dormant", dedicatedBook: "", cardKey, cardName,
      reason: `当前角色卡「${cardName}」未绑定独立世界书《${DEDICATED_BOOK}》且非《命定之诗》卡，插件已自动静默休眠（0 写入 / 0 注入），防止误启动污染其他卡。`
    };
  }
  function supportsTemplates() {
    try {
      const ejs = getThApi("EjsTemplate"), features = ejs?.getFeatures?.();
      return !!ejs && features?.enabled !== false && features?.generate_enabled !== false &&
        !features?.sandbox && typeof getThApi("updateWorldbookWith") === "function";
    } catch (_) { return false; }
  }

  // 只在本实例仍运行、目标世界书未换且宿主已确认保存时解读镜像。模板本身不含任何聊天史料。
  function readActivePrompt() {
    if (!activeBook || disposed || cleaned || activeBook.chat !== getChatIdSafe()) return null;
    const currentTarget = activeBook.isDedicated ? findDedicatedBook() : primaryBook();
    if (activeBook.name !== currentTarget) return null;
    const [id] = aiFloors(1);
    if (id == null) return null;
    const opt = messageOption(id);
    const archive = getThApi("getVariables")?.(opt)?.aether_chronicle || getThApi("Mvu")?.getMvuData?.(opt)?.aether_chronicle;
    return archive?.world?.chatId === activeBook.chat ? archive : null;
  }
  const isStaticRuleEntry = e => {
    const nm = String(e?.name || e?.comment || "");
    return /^\[虚海纪年仪\]\[(?:总则|规则|环境|权谋|血脉|时空|美化|卷[一二三四五六](?:[·・][^\]\r\n]+)?)\]/.test(nm);
  };
  const ownEntry = e => {
    if (isStaticRuleEntry(e)) return false;
    const nm = String(e?.name || "");
    return nm.startsWith(BOOK_PREFIX) || nm.startsWith("[mvu_plot]" + BOOK_PREFIX) || nm.startsWith("[mvu_update]" + BOOK_PREFIX);
  };
  function dynamicTemplate(kind, id) {
    // id 只作为 JSON 字符串常量使用，封住模板结束符和宿主宏。
    const esc = s => JSON.stringify(String(s || "")).replace(/[<>{}%]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
    const key = esc(id);
    const isSimple = kind === "overview" || kind === "temporal" || kind === "mvuPlot" || kind === "mvuUpdate";
    const path = isSimple ? `?.${kind}` : `?.${kind}?.[${key}]?.text`;
    const varPath = isSimple
      ? esc(`aether_chronicle.prompt.${kind}`)
      : esc(`aether_chronicle.prompt.${kind}.${String(id || "")}.text`);
    const fallbackExpr = isSimple
      ? `getvar(${varPath}, { defaults: "" })`
      : `(getvar(${varPath}, { defaults: "" }) || getvar("aether_chronicle.prompt", { defaults: {} })?.[${esc(kind)}]?.[${key}]?.text)`;
    return `<%- (() => { try { if (typeof window !== "undefined" && typeof window.__aetherChronicleArchive === "function") { const fromWin = window.__aetherChronicleArchive()?.prompt${path}; return typeof fromWin === "string" ? fromWin : ""; } const fromVar = typeof getvar === "function" ? ${fallbackExpr} : ""; return typeof fromVar === "string" ? fromVar : ""; } catch { return ""; } })() %>`;
  }
  function worldbookPlan(bundle, opts) {
    const rows = [[BOOK_PREFIX + "现世概况与法则", "constant", [], "overview"]];
    if (bundle.temporal && String(bundle.temporal).trim()) {
      rows.push([BOOK_PREFIX + "时空异动与战局", "constant", [], "temporal"]);
    }
    if (opts.mvuQuestSync !== false && bundle.mvuPlot && String(bundle.mvuPlot).trim()) {
      rows.push(["[mvu_plot]" + BOOK_PREFIX + "剧情与正文表现协议", "constant", [], "mvuPlot", "", { type: "at_depth", role: "system", depth: 1, order: 1170 }]);
    }
    if (opts.mvuQuestSync !== false && bundle.mvuUpdate && String(bundle.mvuUpdate).trim()) {
      rows.push(["[mvu_plot]" + BOOK_PREFIX + "变量更新协议", "constant", [], "mvuUpdate", "", { type: "at_depth", role: "system", depth: 1, order: 99997 }]);
    }
    for (const p of Object.values(bundle.polities)) rows.push([BOOK_PREFIX + "政权·" + p.name, opts.polityTrigger === "constant" ? "constant" : "selective", p.keys, "polities", p.id]);
    if (opts.enableCharEntries !== false) for (const c of Object.values(bundle.characters)) rows.push([BOOK_PREFIX + "人物·" + c.name, "selective", c.keys, "characters", c.id]);
    return rows.map(([fullName, type, keys, kind, id, customPos], i) => ({
      name: fullName, enabled: true,
      strategy: { type, keys, keys_secondary: { logic: "and_any", keys: [] }, scan_depth: "same_as_global" },
      content: dynamicTemplate(kind, id),
      position: customPos || { type: "after_character_definition", role: "system", depth: 4, order: 99700 + i },
      probability: 100, recursion: { prevent_incoming: true, prevent_outgoing: true, delay_until: null },
      effect: { sticky: null, cooldown: null, delay: null }
    }));
  }
  let lastMvuQuestSig = "";
  let lastMvuChronicleSig = "";
  async function syncMvuChronicleNode(payload, enabled = true) {
    if (disposed || cleaned || isMvuBusy()) return false;
    const update = getThApi("updateVariablesWith");
    const [id] = aiFloors(1);
    if (!update || id == null) return false;
    const opt = messageOption(id);
    const curVars = getThApi("getVariables")?.(opt) || {};
    const curSd = curVars.stat_data;
    if (!curSd || typeof curSd !== "object") return false;
    const hasExisting = Boolean(curSd["事件"] && typeof curSd["事件"] === "object" && Object.hasOwn(curSd["事件"], "虚海纪年"));
    // 无活跃数据时若原 stat_data 本来就没有该隔离键，严格保持 0 写入！
    if ((!enabled || !payload) && !hasExisting) { lastMvuChronicleSig = ""; return false; }
    const sig = JSON.stringify([getChatIdSafe(), id, enabled ? payload : null]);
    if (sig === lastMvuChronicleSig) return true;
    await update(vars => {
      if (disposed || cleaned || isMvuBusy() || !vars?.stat_data || typeof vars.stat_data !== "object") return vars;
      const nextSd = { ...vars.stat_data };
      const ev = nextSd["事件"] && typeof nextSd["事件"] === "object" && !Array.isArray(nextSd["事件"]) ? { ...nextSd["事件"] } : {};
      if (!enabled || !payload) {
        if (!Object.hasOwn(ev, "虚海纪年")) return vars;
        delete ev["虚海纪年"];
      } else {
        ev["虚海纪年"] = AETHER_ENGINE_MODULE.deepClone(payload);
      }
      nextSd["事件"] = ev;
      return { ...vars, stat_data: nextSd };
    }, opt);
    lastMvuChronicleSig = sig;
    return true;
  }
  async function syncMvuTemporalQuestNode(payload, enabled = true) {
    if (disposed || cleaned || isMvuBusy()) return false;
    const update = getThApi("updateVariablesWith");
    const [id] = aiFloors(1);
    if (!update || id == null) return false;
    const opt = messageOption(id);
    const curVars = getThApi("getVariables")?.(opt) || {};
    const curSd = curVars.stat_data;
    if (!curSd || typeof curSd !== "object") return false;
    const evNow = curSd["事件"] && typeof curSd["事件"] === "object" && !Array.isArray(curSd["事件"]) ? curSd["事件"] : null;
    const hasExisting = Boolean(evNow && Object.hasOwn(evNow, "虚海纪年任务"));
    const hasDeprecated = Boolean(evNow && (Object.hasOwn(evNow, "虚海纪年_旧") || Object.hasOwn(evNow, "aether_chronicle_quest")));
    // 无活跃任务且原 stat_data 本来就没有本插件节点时，严格保持 0 写入！
    if ((!enabled || !payload) && !hasExisting && !hasDeprecated) { lastMvuQuestSig = ""; return false; }
    const sig = JSON.stringify([getChatIdSafe(), id, enabled ? payload : null]);
    if (sig === lastMvuQuestSig && !hasDeprecated) return true;
    await update(vars => {
      if (disposed || cleaned || isMvuBusy() || !vars?.stat_data || typeof vars.stat_data !== "object") return vars;
      const nextSd = { ...vars.stat_data };
      const ev = nextSd["事件"] && typeof nextSd["事件"] === "object" && !Array.isArray(nextSd["事件"]) ? { ...nextSd["事件"] } : {};
      let touched = false;
      for (const legacyKey of ["虚海纪年_旧", "aether_chronicle_quest"]) {
        if (Object.hasOwn(ev, legacyKey)) { delete ev[legacyKey]; touched = true; }
      }
      if (!enabled || !payload) {
        if (!Object.hasOwn(ev, "虚海纪年任务") && !touched) return vars;
        delete ev["虚海纪年任务"];
      } else {
        ev["虚海纪年任务"] = AETHER_ENGINE_MODULE.deepClone(payload);
      }
      nextSd["事件"] = ev;
      return { ...vars, stat_data: nextSd };
    }, opt);
    lastMvuQuestSig = sig;
    return true;
  }
  async function purgeWorldbookEntries() {
    activeBook = null;
    lastBookSignature = "";
    const targets = Array.from(new Set([findDedicatedBook(), primaryBook()].filter(Boolean)));
    const update = getThApi("updateWorldbookWith"), get = getThApi("getWorldbook");
    for (const name of targets) {
      if (get) {
        let book;
        try { book = await get(name); } catch (_) { /* 仍可通过原子更新核对前缀。 */ }
        if (Array.isArray(book) && !book.some(ownEntry)) continue;
      }
      if (!update) throw new Error("宿主缺少世界书更新接口");
      if (disposed) throw new Error("实例已卸载");
      const book = await update(name, entries => {
        if (disposed) return entries;
        return entries.filter(e => !ownEntry(e));
      });
      if (Array.isArray(book) && book.some(ownEntry)) throw new Error("世界书仍有纪年仪条目");
    }
  }
  async function syncWorldbookEntries(bundle, opts, current = () => true) {
    const dedicated = findDedicatedBook();
    const name = dedicated || (!opts.strictBookOnly ? primaryBook() : "");
    const isDedicated = Boolean(dedicated);
    const chat = getChatIdSafe();
    const currentTarget = () => isDedicated ? findDedicatedBook() : primaryBook();
    const valid = () => current() && !disposed && !cleaned && !isMvuBusy() && chat === getChatIdSafe() && name === currentTarget();
    if (!name || !valid() || opts.promptMode !== "worldbook") return false;
    if (!supportsTemplates()) {
      // 曾经启用的 EJS 停用后，不让原始模板出现在下一次提示中。
      if (getThApi("getWorldbook") && getThApi("updateWorldbookWith")) await purgeWorldbookEntries();
      return false;
    }
    const planned = worldbookPlan(bundle, opts);
    const signature = JSON.stringify([name, planned]);
    if (signature !== lastBookSignature) {
      const updated = await getThApi("updateWorldbookWith")(name, entries => {
        if (!valid()) return entries;
        const old = new Map(entries.filter(ownEntry).map(e => [e.name, e.uid]));
        let next = entries.reduce((n, e) => Math.max(n, Number(e.uid) || 0), 0);
        const rest = entries.filter(e => !ownEntry(e));
        for (const row of planned) rest.push({ ...row, uid: old.get(row.name) ?? ++next });
        return rest;
      });
      if (!valid()) return false;
      const actual = Array.isArray(updated) ? updated : await getThApi("getWorldbook")?.(name);
      if (!valid() || !Array.isArray(actual) || !planned.every(row =>
        actual.some(e => e.name === row.name && e.enabled && e.content === row.content))) return false;
      lastBookSignature = signature;
    }
    if (!valid() || !supportsTemplates()) return false;
    activeBook = { name, chat, isDedicated };
    if (!readActivePrompt()?.prompt?.overview) { activeBook = null; return false; }
    tavernBridge.uninjectPrompts([AETHER_ENGINE_MODULE.PROMPT_ID]);
    return true;
  }

  const tavernBridge = {
    DEDICATED_BOOK, findDedicatedBook, targetWorldbook, detectCardEligibility, allowCurrentCard,
    readFloorArchive, commitFloorArchive, purgeFloorArchives, syncWorldbookEntries, purgeWorldbookEntries, syncMvuChronicleNode, syncMvuTemporalQuestNode, isMvuBusy,
    isMvuReady: () => { const api = getThApi("Mvu"); return Boolean(api && (typeof api.getMvuData === "function" || api.events)); },
    getThApi, floorToken, aiFloorMeta,
    bookActive: () => !!activeBook && activeBook.chat === getChatIdSafe() &&
      activeBook.name === (activeBook.isDedicated ? findDedicatedBook() : primaryBook()) && supportsTemplates(),
    activeBookName: () => activeBook?.name || "",
    activeBookIsDedicated: () => Boolean(activeBook?.isDedicated),
    suspendBook() { activeBook = null; },
    stopMirroring() { cleaned = true; activeBook = null; cancelOwnCalls(); },
    preview: hostWin.__aetherPreview === true,
    get(name) {
      const fn = getThApi(name);
      if (name !== "generateRaw" || typeof fn !== "function") return fn;
      return async options => {
        const id = options.generation_id;
        let timer;
        const stopped = new Promise((_, reject) => {
          const cancel = () => {
            try { getThApi("stopGenerationById")?.(id); } catch (_) {}
            reject(new Error("静默生成超时或已取消"));
          };
          ownCalls.set(id,cancel);
          timer = setTimeout(cancel, 120000);
        });
        try { return await Promise.race([fn(options), stopped]); }
        finally { clearTimeout(timer); ownCalls.delete(id); }
      };
    },
    getPromptMemory() {
      return memory?.chatId === getChatIdSafe() ? memory.text || "" : "";
    },
    // 自动只读抓取当前启用的世界书（分桶智能防挤占：绝不让数百条 ACU 纪要或超长系统规则挤爆 10 大势力与世界设定！）
    async _collectActiveWorldbookEntries() {
      const names = new Set();
      try {
        const charBooks = getThApi("getCharWorldbookNames")?.("current");
        if (charBooks?.primary) names.add(charBooks.primary);
        if (Array.isArray(charBooks?.additional)) charBooks.additional.forEach(n => n && names.add(n));
      } catch (_) {}
      try {
        const book = getThApi("getChatWorldbookName")?.("current");
        if (book) names.add(book);
      } catch (_) {}
      try {
        const globalBooks = getThApi("getGlobalWorldbookNames")?.();
        if (Array.isArray(globalBooks)) globalBooks.forEach(n => n && names.add(n));
      } catch (_) {}
      const ctx = getStContext();
      const ch = ctx?.characters?.[ctx?.characterId];
      try {
        const primary = ch?.data?.extensions?.world;
        if (primary) names.add(primary);
        const extra = ch?.data?.extensions?.extra_worlds || ctx?.chatMetadata?.world_info;
        if (typeof extra === "string" && extra) names.add(extra);
        if (Array.isArray(extra)) extra.forEach(n => n && names.add(n));
        if (Array.isArray(ctx?.worldInfo?.selected)) ctx.worldInfo.selected.forEach(n => n && names.add(n));
      } catch (_) {}

      const bookList = Array.from(names).slice(0, 10);
      const cacheKey = `${getChatIdSafe()}|${ch?.avatar || ch?.name || ""}|${bookList.slice().sort().join(",")}`;
      if (wbScanCache && wbScanCache.key === cacheKey && (Date.now() - wbScanCache.at) < 60000) {
        return wbScanCache.result;
      }

      const getBook = getThApi("getWorldbook");
      const loadWi = ctx?.loadWorldInfo;
      const rawEntries = [];
      const seenKeys = new Set();
      const plugins = { hasEnsemble: false, hasTaskBoard: false, hasGuoce: false, hasTeaHouse: false, names: [] };
      const scanPluginTag = (t) => {
        const s = String(t || "");
        if (/群像助手/.test(s)) plugins.hasEnsemble = true;
        if (/任务助手|任务情报板/.test(s)) plugins.hasTaskBoard = true;
        if (/国策档案/.test(s)) plugins.hasGuoce = true;
        if (/云端茶话会/.test(s)) plugins.hasTeaHouse = true;
      };
      const pushItems = (bookName, items) => {
        scanPluginTag(bookName);
        if (!Array.isArray(items)) return;
        for (const it of items) {
          if (!it || it.disable === true || it.enabled === false) continue;
          const title = String(it.name || it.comment || "").trim();
          scanPluginTag(title);
          if (ownEntry(it) || /^(?:\[虚海纪年仪\]|\[mvu_plot\]|\[mvu_update\]|国策档案[-·]|(?:\[)?(?:ACU|TavernDB)[_\]·-]|(?:\[)?(?:任务助手|命定任务助手|群像助手|云端茶话会)[\]·-]?)/i.test(title)) continue;
          const content = String(it.content || "").trim();
          if (!content || content.length < 16) continue;
          // 排除本插件、其他插件的 EJS 逻辑词条、纯样式/脚本/越狱、MVU变量日志、系统控制/快捷功能/工坊注册表等非世界观设定噪声
          if (AETHER_ENGINE_MODULE.isOtherPluginEjsEntry?.({ title, rawContent: content, content })) continue;
          if (/aether_chronicle|虚海纪年仪|<style\b|<script\b|jailbreak|system_prompt|mvu变量修改日志|创意工坊项目注册表|mvu_update|mvu_plot|\[本体\]\[变量\]|\[本体\]\[命定系统\]|\[本体\]\[控制\]|\[本体\]\[快捷功能\]|\[工坊|包裹-上|包裹-下|WrapperStart|WrapperEnd|ReadableDataTable|纪要索引/i.test(title + " " + content.slice(0, 140))) continue;
          const dedupKey = `${bookName}:${title}:${content.slice(0, 40)}`;
          if (seenKeys.has(dedupKey)) continue;
          seenKeys.add(dedupKey);
          const keys = it.strategy?.keys || it.keys || it.key || [];
          rawEntries.push({
            bookName,
            title,
            keys: (Array.isArray(keys) ? keys : []).map(k => String(k || "").trim()).filter(Boolean),
            constant: Boolean(it.constant || it.strategy?.type === "constant"),
            content: AETHER_ENGINE_MODULE.cleanStory(content)
          });
        }
      };

      for (const bookName of bookList) {
        let items = null;
        try {
          if (typeof getBook === "function") items = await getBook(bookName);
        } catch (_) {}
        if (!items && typeof loadWi === "function") {
          try {
            const loaded = await loadWi(bookName);
            items = loaded?.entries ? Object.values(loaded.entries) : null;
          } catch (_) {}
        }
        pushItems(bookName, items);
      }
      // 兜底：若角色卡内置了 character_book 但外挂世界书未命中或不全，补读角色卡内嵌世界书！
      try {
        const cb = ch?.data?.character_book;
        if (cb && cb.entries) {
          const cbItems = Array.isArray(cb.entries) ? cb.entries : Object.values(cb.entries);
          if (cbItems.length) {
            const cbName = cb.name || ch?.name || "角色卡内嵌世界书";
            names.add(cbName);
            pushItems(cbName, cbItems);
          }
        }
      } catch (_) {}
      if (plugins.hasEnsemble) plugins.names.push("群像助手");
      if (plugins.hasTaskBoard) plugins.names.push("任务助手");
      if (plugins.hasGuoce) plugins.names.push("国策档案");
      if (plugins.hasTeaHouse) plugins.names.push("云端茶话会");
      const result = { bookCount: names.size, entries: rawEntries, plugins };
      wbScanCache = { key: cacheKey, at: Date.now(), result };
      return result;
    },
    // 专供读取玩家的外部记忆/总结/数据库表格条目（与静态世界书原典分桶隔离，最高支持大上下文完整读入！）
    async readMemorySummaryEntries(charLimit = 180000) {
      const names = new Set();
      try {
        const cb = getThApi("getCharWorldbookNames")?.("current");
        if (cb?.primary) names.add(cb.primary);
        if (Array.isArray(cb?.additional)) cb.additional.forEach(n => n && names.add(n));
      } catch (_) {}
      try { const b = getThApi("getChatWorldbookName")?.("current"); if (b) names.add(b); } catch (_) {}
      try {
        const g = getThApi("getGlobalWorldbookNames")?.();
        if (Array.isArray(g)) g.forEach(n => n && names.add(n));
      } catch (_) {}
      const ctx = getStContext();
      const getBook = getThApi("getWorldbook"), loadWi = ctx?.loadWorldInfo;
      const memRe = /^(?:\[)?(?:ACU|TavernDB)[_\]·-]|纪要|总结|摘要|前情|记忆|剧情回顾|大事记|编年摘要|龙血数据库|summary|recap|memory/i;
      const noiseRe = /aether_chronicle|虚海纪年仪|<style\b|<script\b|jailbreak|system_prompt|mvu变量修改日志|创意工坊项目注册表|mvu_update|包裹-上|包裹-下|WrapperStart|WrapperEnd/i;
      const blocks = [];
      const seen = new Set();
      // 1. 尝试读取酒馆聊天元数据里的作者注/记忆总结/扩展摘要
      try {
        const meta = ctx?.chatMetadata || {};
        for (const raw of [meta.summary, meta.note_prompt, meta.memory, ctx?.extensionPrompts?.summary?.value, ctx?.extensionPrompts?.memory?.value]) {
          const clean = AETHER_ENGINE_MODULE.cleanStory(raw);
          if (clean && clean.length >= 24 && !noiseRe.test(clean.slice(0, 160)) && !seen.has(clean.slice(0, 80))) {
            seen.add(clean.slice(0, 80));
            blocks.push(`[酒馆记忆摘要]\n${clean.slice(-8000)}`);
          }
        }
      } catch (_) {}
      // 2. 扫描启用世界书中的 ACU / TavernDB / 纪要 / 总结 / 记忆 条目（从最新条倒序取，优先保留近期与核心表格）
      const memEntries = [];
      for (const bookName of Array.from(names).slice(0, 12)) {
        if (bookName === DEDICATED_BOOK || /虚海纪年仪/.test(bookName)) continue;
        let items = null;
        try { if (typeof getBook === "function") items = await getBook(bookName); } catch (_) {}
        if (!items && typeof loadWi === "function") {
          try { const ld = await loadWi(bookName); items = ld?.entries ? Object.values(ld.entries) : null; } catch (_) {}
        }
        if (!Array.isArray(items)) continue;
        for (const it of items) {
          if (!it || it.disable === true || it.enabled === false || ownEntry(it)) continue;
          const title = String(it.name || it.comment || "").trim();
          if (!memRe.test(title) || /国策档案|任务助手|命定任务助手|群像助手|云端茶话会|\[mvu_plot\]|\[mvu_update\]/i.test(title)) continue;
          const raw = String(it.content || "").trim();
          if (!raw || raw.length < 20 || AETHER_ENGINE_MODULE.isOtherPluginEjsEntry?.({ title, rawContent: raw, content: raw }) || noiseRe.test(title + " " + raw.slice(0, 140))) continue;
          const clean = AETHER_ENGINE_MODULE.cleanStory(raw);
          if (!clean || clean.length < 20) continue;
          const k = `${title}:${clean.slice(0, 48)}`;
          if (seen.has(k)) continue;
          seen.add(k);
          memEntries.push({ title, clean, uid: Number(it.uid) || 0, isTable: /数据库|表格|势力|政权|国家|人物|大事|世界|总览|summary/i.test(title) });
        }
      }
      memEntries.sort((a, b) => (b.isTable ? 1 : 0) - (a.isTable ? 1 : 0) || b.uid - a.uid);
      let used = blocks.reduce((n, s) => n + s.length + 2, 0);
      for (const e of memEntries) {
        const piece = `[记忆/摘要·${e.title}]\n${e.clean.slice(0, 5000)}`;
        if (used + piece.length > charLimit) {
          const remain = charLimit - used;
          if (remain > 300) blocks.push(piece.slice(0, remain));
          break;
        }
        blocks.push(piece);
        used += piece.length + 2;
      }
      return blocks.join("\n\n");
    },
    // 全聊天历史关键地区/政权变迁快速扫描器（建档/重读时回溯早期楼层，绝不漏掉 20~200 楼前发生的建国/亡国/地区易主！）
    getChatMilestoneDigest(skipLastAiRounds = 6, maxChars = 24000) {
      const chat = readChat();
      if (!Array.isArray(chat) || chat.length < 3) return "";
      const aiMsgs = chat.filter(m => visible(m) && !isUser(m) && (!m.role || m.role === "assistant") && !!bodyOf(m));
      const older = aiMsgs.slice(0, Math.max(0, aiMsgs.length - Math.max(1, skipLastAiRounds)));
      if (!older.length) return "";
      const milestoneRe = /建国|立国|改制|改名|更名|覆灭|灭亡|推翻|取代|瓦解|解体|易主|接管|征服|合并|独立|联邦|帝国|王庭|公国|圣国|法环|城邦|领主|登基|即位|废除|政变|宣战|停战|条约|革命|起义|新政|自治|沦陷|光复|解放|和平过渡|退出历史/;
      const hits = [];
      let used = 0;
      for (let i = older.length - 1; i >= 0; i--) {
        const raw = AETHER_ENGINE_MODULE.cleanStory(bodyOf(older[i]));
        if (!raw) continue;
        const matched = raw.split(/(?<=[。！？\n])/).map(s => s.trim()).filter(s => s.length >= 12 && milestoneRe.test(s));
        if (!matched.length) continue;
        const piece = `[早期正史楼层#${i + 1}] ${matched.slice(0, 6).join(" ").slice(0, 900)}`;
        if (used + piece.length > maxChars) break;
        hits.unshift(piece);
        used += piece.length + 1;
      }
      return hits.join("\n");
    },
    // 专供「读取全部国家政权设定与真实领导人」：全量扫描所有条目（0 截断漏读！专抓 [势力] 概览、主体与政治社会）
    async readPolityWorldbookCore() {
      const { bookCount, entries } = await tavernBridge._collectActiveWorldbookEntries();
      if (!entries.length) return { bookCount, entryCount: 0, scannedCount: 0, polityCount: 0, matchedCount: 0, chars: 0, text: "" };
      const picked = AETHER_ENGINE_MODULE.selectWorldbookBuckets(entries, { mode: "polity_only", charLimit: 120000 });
      return { bookCount, ...picked };
    },
    // 专供「直读角色卡设定 + 全库未触发角色与全部国家词条」（支持 balanced 全卷 / triggered 精准按正文触发，均自动屏蔽战斗/数值规则）
    async readCharacterWorldbookCore(targetNames = [], charLimit = 240000, mode = "balanced") {
      const { bookCount, entries } = await tavernBridge._collectActiveWorldbookEntries();
      const blocks = [];
      if (mode !== "triggered") {
        try {
          const ctx = getStContext();
          const ch = ctx?.characters?.[ctx?.characterId];
          const cardDesc = AETHER_ENGINE_MODULE.cleanStory([ch?.description, ch?.personality, ch?.scenario].filter(Boolean).join("\n"));
          if (cardDesc && cardDesc.length >= 20) {
            blocks.push(`[世界书·角色卡本体 / ${ch?.name || "角色设定"}]\n${cardDesc.slice(0, 40000)}`);
          }
        } catch (_) {}
      }
      const focusText = Array.isArray(targetNames) ? targetNames.filter(Boolean).join(" ") : String(targetNames || "");
      const picked = entries.length
        ? AETHER_ENGINE_MODULE.selectWorldbookBuckets(entries, { mode, charLimit: Math.max(mode === "triggered" ? 12000 : 40000, charLimit), focusText })
        : { entryCount: 0, scannedCount: 0, polityCount: 0, matchedCount: 0, chars: 0, text: "" };
      const text = [...blocks, picked.text].filter(Boolean).join("\n\n");
      return { bookCount, ...picked, chars: text.length, text };
    },
    // 只读探测当前启用世界书中并存的生态插件（直接复用 60s 采集缓存，0 次额外扫描！）
    async detectBoundPluginEntries() {
      const collected = await tavernBridge._collectActiveWorldbookEntries();
      return collected?.plugins || { hasEnsemble: false, hasTaskBoard: false, hasGuoce: false, hasTeaHouse: false, names: [] };
    },
    async readActiveWorldbooks(charLimit = 22000, focusText = "") {
      const { bookCount, entries } = await tavernBridge._collectActiveWorldbookEntries();
      if (!entries.length) return { bookCount, entryCount: 0, scannedCount: 0, polityCount: 0, matchedCount: 0, chars: 0, text: "" };
      const picked = AETHER_ENGINE_MODULE.selectWorldbookBuckets(entries, { mode: "balanced", charLimit, focusText });
      return { bookCount, ...picked };
    },
    purgeAllPluginInjections() {
      try {
        tavernBridge.uninjectPrompts([
          AETHER_ENGINE_MODULE.PROMPT_ID,
          ...(AETHER_ENGINE_MODULE.LEGACY_PROMPT_IDS || [])
        ]);
      } catch (_) {}
    },
    async clearScriptSettings() {
      const upd = getThApi("updateVariablesWith");
      if (!upd) return;
      for (const [type, key] of [["script", "ac_settings"], ["chat", "ac_world_pulse"]]) {
        if (!Object.hasOwn(tavernBridge.getVariables({ type }), key)) continue;
        await upd(v => {
          const next = { ...v };
          delete next[key];
          return next;
        }, { type });
      }
    },
    async countTokens(text) {
      const ctx = getStContext();
      if (typeof ctx?.getTokenCountAsync === "function") return ctx.getTokenCountAsync(text);
      if (typeof ctx?.getTokenCount === "function") return ctx.getTokenCount(text);
      return null;
    },
    getChatId: getChatIdSafe,
    isHotUpdateLoader: Boolean(hostWin.__aetherChronicleFromLoader),
    latestMessageId: getLastMsgIdSafe,
    hasRealUserTurns() {
      return readChat().some(isUser);
    },
    latestReplyKey() {
      const chat = readChat();
      const last = chat.at(-1);
      if (!visible(last) || isUser(last) || (last.role && last.role !== "assistant") ||
          !AETHER_ENGINE_MODULE.cleanStory(bodyOf(last)) || !chat.some(isUser)) return "";
      return AETHER_ENGINE_MODULE.fastHash(JSON.stringify([getChatIdSafe(), last.message_id ?? chat.length - 1,
        last.swipe_id, bodyOf(last)]));
    },
    execInScriptScope(code) {
      if (!code || !code.includes("AETHER_UI_MODULE")) return false;
      (new Function(code))();
      return true;
    },
    async loadScriptTagInIframe(url, timeoutMs = 9000) {
      const bust = url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
      // 在本脚本的作用域内加载新版本。
      try {
        await Promise.race([
          import(/* webpackIgnore: true */ bust),
          new Promise((_, rej) => setTimeout(() => rej(new Error("import 超时")), timeoutMs))
        ]);
        return true;
      } catch (_) {}
      return new Promise((resolve, reject) => {
        const s = document.createElement("script");
        let done = false;
        const finish = (ok, err) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (ok) resolve(true); else reject(err || new Error("脚本标签加载失败"));
        };
        const timer = setTimeout(() => { s.remove(); finish(false, new Error("脚本加载超时")); }, timeoutMs);
        s.async = true;
        s.src = bust;
        s.onload = () => finish(true);
        s.onerror = () => { s.remove(); finish(false, new Error("脚本节点加载失败")); };
        (document.head || document.documentElement || document.body).appendChild(s);
      });
    },
    createAbortController() {
      const AC = (typeof hostWin.fetch === "function" && typeof hostWin.AbortController === "function")
        ? hostWin.AbortController : AbortController;
      return new AC();
    },
    hostFetch(url, init) {
      const useHost = typeof hostWin.fetch === "function";
      const fn = useHost ? hostWin.fetch.bind(hostWin) : fetch;
      if (useHost && init && init.signal && typeof hostWin.AbortSignal === "function" && !(init.signal instanceof hostWin.AbortSignal)) {
        const safeInit = { ...init };
        delete safeInit.signal;
        return fn(url, safeInit);
      }
      return fn(url, init);
    },
    isInSillyTavern() {
      try {
        const ctx = getStContext();
        return Boolean(ctx && (typeof ctx.getRequestHeaders === "function" || hostWin.location?.protocol?.startsWith("http")));
      } catch (_) { return false; }
    },
    getStRequestHeaders() {
      try {
        const ctx = getStContext();
        if (typeof ctx?.getRequestHeaders === "function") return ctx.getRequestHeaders() || {};
        if (typeof hostWin.getRequestHeaders === "function") return hostWin.getRequestHeaders() || {};
      } catch (_) {}
      return {};
    },
    getVariables(opt) {
      const fn = getThApi("getVariables");
      return typeof fn === "function" ? (fn(opt) || {}) : {};
    },
    updateVariablesWith(fn, opt) {
      const upd = getThApi("updateVariablesWith");
      if (typeof upd === "function") return upd(fn, opt);
      return null;
    },
    injectPrompts(prompts, options) {
      const fn = getThApi("injectPrompts");
      if (typeof fn === "function") return fn(prompts, options);
      return null;
    },
    uninjectPrompts(ids) {
      const fn = getThApi("uninjectPrompts");
      if (typeof fn === "function") return fn(ids);
      return null;
    },
    async readLatestStatData() {
      const msgId = getLastMsgIdSafe();
      const opt = { type: "message", message_id: msgId };
      const mvu = await resolveMvu();
      if (!disposed) monitorVariables(mvu?.events);
      let stat;
      try { stat = (await mvu?.getMvuData(opt))?.stat_data; } catch (_) {}
      const missing = () => !stat || !Object.keys(stat).length;
      if (missing()) try { stat = tavernBridge.getVariables(opt)?.stat_data; } catch (_) {}
      // 刚发送玩家消息时，完整 MVU 快照可能仍在上一楼。
      if (missing() && Number.isInteger(msgId) && msgId > 0) {
        const prev = { type:"message", message_id:msgId - 1 };
        try { stat = (await mvu?.getMvuData(prev))?.stat_data; } catch (_) {}
        if (missing()) try { stat = tavernBridge.getVariables(prev)?.stat_data; } catch (_) {}
      }
      if (missing()) try { stat = tavernBridge.getVariables({ type:"chat" })?.stat_data; } catch (_) {}
      const chat = getStContext()?.chat;
      let entry = chat?.[msgId];
      if (!entry && typeof msgId === "number" && msgId >= 0) {
        try { entry = getThApi("getChatMessages")?.(String(msgId))?.[0]; } catch (_) {}
      }
      const fingerprint = AETHER_ENGINE_MODULE.fastHash(JSON.stringify([
        msgId, entry?.swipe_id, entry?.mes ?? entry?.message ?? entry?.content ?? entry ?? stat?.世界 ?? ""
      ]));
      return { msgId, fingerprint, statData: AETHER_ENGINE_MODULE.deepClone(stat || {}), mvuAvailable: Boolean(mvu) };
    },
    // 完整读取最近 N 轮 AI 正文（跳过玩家输入与系统消息，不截断 360 字尾巴，确保长文跑团完整入史！）
    getRecentChatText(aiRounds = 1, opts = {}) {
      const targetRounds = Math.max(1, Number(aiRounds) || 1);
      const maxPerFloor = Number(opts.maxPerFloor) || 24000;
      const maxTotal = Number(opts.maxTotal) || 80000;
      const last = getLastMsgIdSafe();
      const scanSpan = Math.max(targetRounds * 3 + 4, 14);
      let list;
      try {
        const range = typeof last === "number" ? `${Math.max(0, last - scanSpan + 1)}-${last}` : `-${scanSpan}`;
        list = getThApi("getChatMessages")?.(range);
      } catch (_) {}
      if (!Array.isArray(list) || !list.length) list = getStContext()?.chat || [];
      const firstId = Number.isInteger(last) ? last + 1 - list.length : 0;
      const aiMsgs = list.filter((m, index) => {
        if (!m) return false;
        if (Number.isInteger(opts.afterMessageId) && (m.message_id ?? firstId + index) <= opts.afterMessageId) return false;
        if (m.is_system || m.is_hidden || m.role === "system") return false;
        if (m.is_user === true || m.role === "user") return false;
        return !m.role || m.role === "assistant";
      }).slice(-targetRounds);
      const blocks = [];
      let used = 0;
      for (let i = aiMsgs.length - 1; i >= 0; i--) {
        const m = aiMsgs[i];
        const name = m?.name || m?.role || "AI正文";
        const body = typeof m === "string" ? m : m?.message ?? m?.content ?? m?.mes;
        const txt = AETHER_ENGINE_MODULE.cleanStory(body).replace(/\n{3,}/g, "\n\n").trim();
        if (!txt) continue;
        // 超长正文同时保留开场与收尾，避免裁掉最后一句战果。
        const bodyText = txt.length > maxPerFloor ? txt.slice(0, Math.floor(maxPerFloor / 3)) + "\n…\n" + txt.slice(-Math.floor(maxPerFloor * 2 / 3)) : txt;
        const piece = `[AI正文·${String(name).slice(0, 24)}]\n${bodyText}`;
        if (used + piece.length > maxTotal) {
          const remain = maxTotal - used;
          if (remain > 400) blocks.unshift(piece.slice(0, remain));
          break;
        }
        blocks.unshift(piece);
        used += piece.length + 2;
      }
      return blocks.join("\n\n");
    },
    getLatestAiMessageText(maxChars = 8000) {
      const chat = readChat();
      if (Array.isArray(chat) && chat.length) {
        const last = chat.at(-1);
        if (last && last.is_user !== true && last.role !== "user") {
          return bodyOf(last).slice(-maxChars);
        }
        for (let i = chat.length - 1; i >= 0; i--) {
          const m = chat[i];
          if (!m || m.is_user === true || m.role === "user") continue;
          return bodyOf(m).slice(-maxChars);
        }
        return "";
      }
      return tavernBridge.getRecentChatText(1, { maxTotal: maxChars });
    },
    getLatestUserInput() {
      try {
        const ta = hostWin.document.getElementById("send_textarea");
        if (ta && ta.value && ta.value.trim()) return ta.value.trim();
      } catch (_) {}
      try {
        const ctx = getStContext();
        if (Array.isArray(ctx?.chat)) {
          for (let i = ctx.chat.length - 1; i >= 0; i--) {
            if (ctx.chat[i]?.is_user && ctx.chat[i]?.mes) return String(ctx.chat[i].mes).trim();
          }
        }
      } catch (_) {}
      return "";
    },
    // 安全填入酒馆输入框（绝不自动发送、绝不篡改任何聊天记录正文！）
    fillChatInput(text, opts = {}) {
      const value = String(text || "").trim();
      if (!value) return false;
      try {
        const ta = hostWin.document.getElementById("send_textarea");
        if (!ta) return false;
        const prev = String(ta.value || "").trim();
        ta.value = opts.append && prev ? prev + "\n" + value : value;
        ta.dispatchEvent(new hostWin.Event("input", { bubbles: true }));
        ta.dispatchEvent(new hostWin.Event("change", { bubbles: true }));
        ta.focus();
        try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (_) {}
        return true;
      } catch (_) {
        return false;
      }
    }
  };

  const app = AETHER_UI_MODULE.createApp(
    hostWin,
    AETHER_DATA_MODULE,
    AETHER_ENGINE_MODULE,
    AETHER_VISUALS_MODULE,
    AETHER_AUDIO_MODULE,
    tavernBridge
  );

  // 收集全部事件注销函数，确保热更与卸载 0 泄漏
  const unsubs = [];
  function bindEvent(evName, handler) {
    if (!evName) return;
    const onFn = getThApi("eventOn");
    try {
      if (typeof onFn === "function") {
        const ret = onFn(evName, handler);
        if (typeof ret === "function") unsubs.push(ret);
        else if (ret && typeof ret.stop === "function") unsubs.push(() => ret.stop());
        else unsubs.push(() => getThApi("eventOff")?.(evName, handler));
      } else {
        const source = getStContext()?.eventSource;
        source?.on(evName, handler);
        unsubs.push(() => source?.off(evName, handler));
      }
    } catch (_) {}
  }

  // 1. 绑定酒馆助手标准脚本栏按钮
  try {
    const getBtnEv = getThApi("getButtonEvent");
    if (typeof getBtnEv === "function") {
      bindEvent(getBtnEv(AETHER_UI_MODULE.BUTTON_NAME), () => app.togglePanel());
    }
  } catch (_) {}

  // 2. 绑定关键生命周期事件（含 MESSAGE_SENT 修复 GENERATION_AFTER_COMMANDS 时序坑）
  const tEv = getThApi("tavern_events") || getStContext()?.eventTypes || {};
  const external = fn => (...args) => {
    if (!ownCalls.size && !args[0]?.dryRun && !String(args[0]?.generation_id || "").startsWith("ac_gen_")) return fn(...args);
  };
  bindEvent(tEv.CHAT_COMPLETION_PROMPT_READY || "chat_completion_prompt_ready", external(payload => {
    if (payload?.dryRun || String(payload?.generation_id || "").startsWith("ac_gen_")) return;
    memory = { chatId: getChatIdSafe(), text: AETHER_ENGINE_MODULE.collectPromptMemory(payload) };
  }));
  bindEvent(tEv.MESSAGE_SENT || "message_sent", external(() => app.handleGenerationStart("message_sent")));
  bindEvent(tEv.GENERATION_AFTER_COMMANDS || "generation_after_commands", external(() => app.handleGenerationStart("generation_after_commands")));
  bindEvent(tEv.GENERATION_STARTED || "generation_started", external(() => app.handleGenerationStart("generation_started")));
  bindEvent(tEv.MESSAGE_RECEIVED || "message_received", external(() => app.handleMessageReceived?.()));
  bindEvent(tEv.CHARACTER_MESSAGE_RENDERED || "character_message_rendered", () => { if (!disposed) app.handleMessageRendered?.(); });
  bindEvent(tEv.MESSAGE_UPDATED || "message_updated", () => { if (!disposed) app.handleMessageRendered?.(); });
  bindEvent(tEv.GENERATION_ENDED || "generation_ended", external(() => app.handleGenerationEnded(true)));
  bindEvent(tEv.GENERATION_STOPPED || "generation_stopped", external(() => app.handleGenerationEnded(false)));
  bindEvent(tEv.CHAT_CHANGED || "chat_id_changed", () => {
    busyDepth = 0; settling = false; pendingMvuHasStatData = false; clearTimeout(settleTimer); clearTimeout(busyTimer);
    activeBook = lastPrune = null; lastBookSignature = ""; lastMvuQuestSig = ""; lastMvuChronicleSig = "";
    cancelOwnCalls(); clearMemory(); app.handleChatChanged();
  });
  let historyTimer = null;
  const triggerHistoryChanged = () => {
    if (disposed) return;
    activeBook = lastPrune = null; cancelOwnCalls(); clearMemory();
    clearTimeout(historyTimer);
    historyTimer = setTimeout(() => {
      if (!disposed) app.handleHistoryChanged();
    }, 110);
  };
  const historyEvs = new Set([
    tEv.MESSAGE_DELETED || "message_deleted", "message_deleted", "MESSAGE_DELETED",
    tEv.MESSAGE_SWIPED || "message_swiped", "message_swiped", "MESSAGE_SWIPED",
    tEv.MESSAGE_EDITED || "message_edited", "message_edited"
  ]);
  for (const ev of historyEvs) bindEvent(ev, triggerHistoryChanged);
  // 额外直挂 SillyTavern 原生 eventSource 兜底，防止某些酒馆版本仅在 eventSource 派发删除楼层事件
  try {
    const stSrc = getStContext()?.eventSource;
    const stTypes = getStContext()?.eventTypes || {};
    if (stSrc && typeof stSrc.on === "function" && typeof getThApi("eventOn") === "function") {
      for (const ev of new Set([stTypes.MESSAGE_DELETED, stTypes.MESSAGE_SWIPED, "message_deleted", "message_swiped"].filter(Boolean))) {
        stSrc.on(ev, triggerHistoryChanged);
        unsubs.push(() => { try { stSrc.off?.(ev, triggerHistoryChanged); } catch (_) {} });
      }
    }
  } catch (_) {}
  let pendingMvuHasStatData = false;
  const scheduleBusyWatchdog = (left = 3) => {
    clearTimeout(busyTimer);
    if (disposed || busyDepth <= 0) return;
    busyTimer = setTimeout(() => {
      if (disposed || busyDepth <= 0) return;
      if (left > 1) {
        scheduleBusyWatchdog(left - 1);
        return;
      }
      busyDepth = 0;
      settling = false;
      const hasStatData = pendingMvuHasStatData;
      pendingMvuHasStatData = false;
      if (!cleaned) {
        app.safeSyncMvu();
        app.handleFloorSettled?.("mvu_timeout", { hasStatData, hadMvuStart: true });
      }
    }, 5000);
  };
  const variableEvents = new Set();
  function monitorVariables(events) {
    const on = (ev, handler) => {
      if (!ev || variableEvents.has(ev)) return;
      variableEvents.add(ev);
      bindEvent(ev, handler);
    };
    on(events?.VARIABLE_UPDATE_STARTED, () => {
      busyDepth++;
      scheduleBusyWatchdog(3);
    });
    on(events?.VARIABLE_UPDATE_ENDED, (after, before) => {
      if (!cleaned && app.mirroring() && before?.aether_chronicle && after && typeof after === "object" && !after.aether_chronicle) {
        try { after.aether_chronicle = before.aether_chronicle; } catch (_) {}
      }
      if (after?.stat_data || before?.stat_data) pendingMvuHasStatData = true;
      busyDepth = Math.max(0, busyDepth - 1);
      if (busyDepth === 0) clearTimeout(busyTimer);
      settling = true;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        const hasStatData = pendingMvuHasStatData;
        pendingMvuHasStatData = false;
        settling = false;
        if (!disposed && !cleaned) {
          app.safeSyncMvu();
          app.handleFloorSettled?.("mvu_ended", { hasStatData });
        }
      }, 180);
    });
  }
  monitorVariables({ VARIABLE_UPDATE_STARTED: "VARIABLE_UPDATE_STARTED", VARIABLE_UPDATE_ENDED: "VARIABLE_UPDATE_ENDED" });
  monitorVariables(tEv);
  monitorVariables(getThApi("Mvu")?.events);
  resolveMvu().then(mvu => { if (!disposed) monitorVariables(mvu?.events); }).catch(() => {});

  const disposeAll = () => {
    if (disposed) return;
    disposed = true;
    clearTimeout(settleTimer);
    clearTimeout(busyTimer);
    clearTimeout(historyTimer);
    activeBook = null;
    if (hostWin.__aetherChronicleArchive === readActivePrompt) delete hostWin.__aetherChronicleArchive;
    while (unsubs.length) {
      try { unsubs.pop()(); } catch (_) {}
    }
    cancelOwnCalls();
    clearMemory();
    try { app.dispose(); } catch (_) {}
    try { hostWin.removeEventListener("pagehide", disposeAll); } catch (_) {}
    if (window !== hostWin) window.removeEventListener("pagehide", disposeAll);
    if (hostWin.__aetherChronicleDispose === disposeAll) {
      delete hostWin.__aetherChronicleDispose;
      delete hostWin.__aetherChronicleOpen;
    }
  };

  hostWin.__aetherChronicleArchive = readActivePrompt;
  hostWin.__aetherChronicleDispose = disposeAll;
  hostWin.__aetherChronicleOpen = () => app.openPanel();
  hostWin.addEventListener("pagehide", disposeAll);
  if (window !== hostWin) window.addEventListener("pagehide", disposeAll);
})();
