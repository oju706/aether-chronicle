// src/bootstrap.js
// 《虚海纪年仪 · AETHER CHRONICLE v3.0》TavernHelper / SillyTavern 宿主桥接与幂等热更层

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
    if (name === "Mvu" && hostWin.Mvu) return hostWin.Mvu;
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
          await Promise.race([waitFn("Mvu"), new Promise(resolve => { timer = setTimeout(resolve,1200); })]);
        } catch (_) {} finally { clearTimeout(timer); }
        const api = getThApi("Mvu");
        return typeof api?.getMvuData === "function" ? api : null;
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
  const clearMemory = () => { memory = null; };
  const tavernBridge = {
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
      const parts = [];
      if (memory?.chatId === getChatIdSafe() && memory.text) parts.push(memory.text);
      // 顺带自动嗅探 SillyTavern extensionPrompts（兼容各类记忆/总结/数据库注入插件，跳过本插件自身）
      try {
        const extPrompts = getStContext()?.extensionPrompts;
        if (extPrompts && typeof extPrompts === "object") {
          for (const [key, entry] of Object.entries(extPrompts)) {
            if (!key || /aether_chronicle/i.test(key)) continue;
            const val = typeof entry === "string" ? entry : entry?.value;
            if (!val || typeof val !== "string" || val.trim().length < 24) continue;
            if (/memory|summary|summarize|recap|note|acu|shujuku|db|table|chronicle|history|world|lore|纪要|总结|摘要|表格|数据库|前情|记忆/i.test(key + " " + val.slice(0, 120))) {
              const cleaned = AETHER_ENGINE_MODULE.cleanStory(val).slice(0, 3500);
              if (cleaned && !parts.some(p => p.includes(cleaned.slice(0, 80)))) {
                parts.push(`[扩展记忆·${key}] ${cleaned}`);
              }
            }
          }
        }
      } catch (_) {}
      return parts.join("\n\n").slice(0, 10000);
    },
    // 自动只读抓取「龙血玄黄·数据库（AlbusKen/shujuku / AutoCardUpdaterAPI）」整表数据
    async readShujukuDatabase() {
      const empty = { detected: false, via: "", tableCount: 0, rowCount: 0, tableNames: [], text: "" };
      const acu = (() => {
        try { if (hostWin.AutoCardUpdaterAPI) return hostWin.AutoCardUpdaterAPI; } catch (_) {}
        try { if (typeof AutoCardUpdaterAPI !== "undefined") return AutoCardUpdaterAPI; } catch (_) {}
        return null;
      })();
      let raw = null, via = "";
      if (acu) {
        try {
          if (typeof acu.exportTableAsJson === "function") {
            const res = acu.exportTableAsJson();
            if (res && typeof res === "object" && Object.keys(res).length) { raw = res; via = "AutoCardUpdaterAPI"; }
          }
        } catch (_) {}
        if (!raw && typeof acu.exportTableSnapshotsAtMessages === "function") {
          try {
            const last = getLastMsgIdSafe();
            if (typeof last === "number" && last >= 0) {
              const snap = await acu.exportTableSnapshotsAtMessages([last]);
              const data = snap?.snapshots?.[0]?.data || snap?.data;
              if (data && typeof data === "object" && Object.keys(data).length) { raw = data; via = "龙血数据库快照"; }
            }
          } catch (_) {}
        }
      }
      // 兜底：若数据库全局对象尚未挂载，从聊天楼层与 chatMetadata 只读扫描 TavernDB_ACU_* 字段
      if (!raw) {
        try {
          const ctx = getStContext();
          const candidates = [];
          if (Array.isArray(ctx?.chat)) {
            for (let i = ctx.chat.length - 1; i >= Math.max(0, ctx.chat.length - 40); i--) {
              const m = ctx.chat[i];
              if (!m || typeof m !== "object") continue;
              for (const k of ["TavernDB_ACU_Data", "TavernDB_ACU_IndependentData", "TavernDB_ACU_SummaryData", "TavernDB_ACU_IsolatedData"]) {
                if (m[k] && typeof m[k] === "object") candidates.push(m[k]);
              }
              if (candidates.length) break;
            }
          }
          const meta = ctx?.chatMetadata;
          if (!candidates.length && meta && typeof meta === "object") {
            for (const [k, v] of Object.entries(meta)) {
              if (/TavernDB_ACU/i.test(k) && v && typeof v === "object") candidates.push(v);
            }
          }
          if (candidates.length) {
            raw = Object.assign({}, ...candidates);
            via = "聊天存档 TavernDB_ACU";
          }
        } catch (_) {}
      }
      if (!raw) return empty;
      const parsed = AETHER_ENGINE_MODULE.extractShujukuMemory(raw, 22000);
      return { ...parsed, via };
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

      const getBook = getThApi("getWorldbook");
      const loadWi = ctx?.loadWorldInfo || hostWin.loadWorldInfo;
      const rawEntries = [];
      const seenKeys = new Set();
      const pushItems = (bookName, items) => {
        if (!Array.isArray(items)) return;
        for (const it of items) {
          if (!it || it.disable === true || it.enabled === false) continue;
          const title = String(it.name || it.comment || "").trim();
          const content = String(it.content || "").trim();
          if (!content || content.length < 16) continue;
          // 排除本插件、纯样式/脚本/越狱、MVU变量日志、系统控制/快捷功能/工坊注册表等非世界观设定噪声
          if (/aether_chronicle|虚海纪年仪|<style\b|<script\b|jailbreak|system_prompt|mvu变量修改日志|创意工坊项目注册表|mvu_update|\[本体\]\[变量\]|\[本体\]\[命定系统\]|\[本体\]\[控制\]|\[本体\]\[快捷功能\]|\[工坊|包裹-上|包裹-下|WrapperStart|WrapperEnd|ReadableDataTable|纪要索引/i.test(title + " " + content.slice(0, 140))) continue;
          const dedupKey = `${bookName}:${title}:${content.slice(0, 40)}`;
          if (seenKeys.has(dedupKey)) continue;
          seenKeys.add(dedupKey);
          const keys = Array.isArray(it.keys) ? it.keys : (Array.isArray(it.key) ? it.key : []);
          rawEntries.push({
            bookName,
            title,
            keys: keys.map(k => String(k || "").trim()).filter(Boolean),
            constant: Boolean(it.constant || it.strategy?.type === "constant"),
            content: AETHER_ENGINE_MODULE.cleanStory(content)
          });
        }
      };

      for (const bookName of Array.from(names).slice(0, 10)) {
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
      return { bookCount: names.size, entries: rawEntries };
    },
    // 专供「读取全部国家政权设定与真实领导人」：全量扫描所有条目（0 截断漏读！专抓 [势力] 概览、主体与政治社会）
    async readPolityWorldbookCore() {
      const { bookCount, entries } = await tavernBridge._collectActiveWorldbookEntries();
      if (!entries.length) return { bookCount, entryCount: 0, scannedCount: 0, polityCount: 0, matchedCount: 0, chars: 0, text: "" };
      const picked = AETHER_ENGINE_MODULE.selectWorldbookBuckets(entries, { mode: "polity_only", charLimit: 64000 });
      return { bookCount, ...picked };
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
    clearScriptSettings() {
      try {
        const upd = getThApi("updateVariablesWith");
        if (typeof upd === "function") {
          return Promise.resolve(upd(v => {
            if (!v || typeof v !== "object") return v;
            const next = { ...v };
            delete next.ac_settings;
            return next;
          }, { type: "script" })).catch(() => {});
        }
      } catch (_) {}
      return Promise.resolve();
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
      // 优先使用原生动态 ES Module import()（与《命定任务助手》同源机制，0 CORS 拦截、0 unsafe-eval 依赖！）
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
    // 合规反向联动《命定任务助手》v3.20+ 公开事件链钩子（仅管理本插件 ac_wq_* 命名空间键，绝不覆盖其他插件或碰 stat_data）
    syncQuestAssistantHooks(ownHooksMap) {
      const upd = getThApi("updateVariablesWith");
      if (typeof upd !== "function") return Promise.resolve(false);
      return Promise.resolve(upd(vars => {
        const next = (vars && typeof vars === "object") ? { ...vars } : {};
        let cur = next.qa_event_hooks;
        if (typeof cur === "string") {
          try { cur = JSON.parse(cur); } catch (_) { cur = {}; }
        }
        const merged = (cur && typeof cur === "object" && !Array.isArray(cur)) ? { ...cur } : {};
        for (const k of Object.keys(merged)) {
          if (k.startsWith("ac_wq_")) delete merged[k];
        }
        if (ownHooksMap && typeof ownHooksMap === "object") {
          for (const [k, v] of Object.entries(ownHooksMap)) {
            if (k.startsWith("ac_wq_") && v && typeof v === "object") merged[k] = v;
          }
        }
        if (Object.keys(merged).length) next.qa_event_hooks = merged;
        else if ("qa_event_hooks" in next) delete next.qa_event_hooks;
        return next;
      }, { type: "chat" })).then(() => true).catch(() => false);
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
      if (!disposed) monitorVariables(mvu?.events?.VARIABLE_UPDATE_ENDED);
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
  bindEvent(tEv.MESSAGE_SENT || "message_sent", external(() => app.handleGenerationStart()));
  bindEvent(tEv.GENERATION_AFTER_COMMANDS || "generation_after_commands", external(() => app.handleGenerationStart()));
  bindEvent(tEv.GENERATION_ENDED || "generation_ended", external(() => app.handleGenerationEnded(true)));
  bindEvent(tEv.GENERATION_STOPPED || "generation_stopped", external(() => app.handleGenerationEnded(false)));
  bindEvent(tEv.CHAT_CHANGED || "chat_id_changed", () => { cancelOwnCalls(); clearMemory(); app.handleChatChanged(); });
  for (const ev of [tEv.MESSAGE_DELETED || "message_deleted", tEv.MESSAGE_SWIPED || "message_swiped", tEv.MESSAGE_EDITED || "message_edited"]) {
    bindEvent(ev, () => { cancelOwnCalls(); clearMemory(); app.handleHistoryChanged(); });
  }
  const variableEvents = new Set();
  function monitorVariables(ev) {
    if (!ev || variableEvents.has(ev)) return;
    variableEvents.add(ev);
    bindEvent(ev, () => app.safeSyncMvu());
  }
  monitorVariables("VARIABLE_UPDATE_ENDED");
  monitorVariables(tEv.VARIABLE_UPDATE_ENDED);
  monitorVariables(getThApi("Mvu")?.events?.VARIABLE_UPDATE_ENDED);
  let disposed = false;
  resolveMvu().then(mvu => {
    if (!disposed) monitorVariables(mvu?.events?.VARIABLE_UPDATE_ENDED);
  }).catch(() => {});

  const disposeAll = () => {
    if (disposed) return;
    disposed = true;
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

  hostWin.__aetherChronicleDispose = disposeAll;
  hostWin.__aetherChronicleOpen = () => app.openPanel();
  hostWin.addEventListener("pagehide", disposeAll);
  if (window !== hostWin) window.addEventListener("pagehide", disposeAll);
})();
