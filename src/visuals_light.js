// src/visuals_light.js · 虚海纪年仪 v3.0
// 自绘的铜版纹章、天文刻度与人物世系。静止画面只有 SVG 和 CSS。
const AETHER_VISUALS_MODULE = (() => {
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paths = {
    stars: "M12 1v22M1 12h22M4 4l16 16M4 20 20 4M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z M12 5a7 7 0 1 0 .01 0",
    quill: "M3 22 17 7M6 19Q4 11 13 6L22 2l-2 9-6 2 4 .6Q15 18 6 19ZM2 22h12",
    swords: "M2 2l5 2 12 14-1 1L4 7ZM14 20l6-6m-3 3 5 5M22 2l-5 2-4 5 2 2 5-4ZM9 13l-4 5 1 1 5-4M4 14l6 6m-3-3-5 5",
    fork: "M12 22V10M12 16C12 11 5 13 5 7M12 18c0-6 7-5 7-11M5 2 2.5 5 5 8l2.5-3ZM19 2l-2.5 3L19 8l2.5-3ZM12 3l-2.5 3L12 9l2.5-3Z",
    hour: "M5 2h14M5 22h14M7 2v4q0 3 5 6-5 3-5 6v4M17 2v4q0 3-5 6 5 3 5 6v4M9 6h6M9 19l3-3 3 3Z",
    gear: "M10 2h4l.7 2.8 2.3 1 2.6-1.1 2 3.5-2.1 2v3.6l2.1 2-2 3.5-2.6-1.1-2.3 1L14 22h-4l-.7-2.8-2.3-1-2.6 1.1-2-3.5 2.1-2v-3.6l-2.1-2 2-3.5L7 5.8l2.3-1ZM12 8a4 4 0 1 0 .01 0Z",
    sync: "M4 10a8.5 8.5 0 0 1 15-3l1 2M20 4v5h-5M20 14A8.5 8.5 0 0 1 5 17l-1-2M4 20v-5h5M12 9l2 3-2 3-2-3Z",
    crown: "m3 7 4 4 5-8 5 8 4-4-2.5 10h-13ZM6 20h12M12 10l1.5 2-1.5 2-1.5-2Z",
    add: "M12 3v18M3 12h18m-9-4 4 4-4 4-4-4Z",
    close: "M5 5l14 14M19 5 5 19",
    next: "m9 5 7 7-7 7",
    down: "m5 9 7 7 7-7",
    check: "m4 12 5 5L20 6",
    key: "M16 2a6 6 0 1 1-2.5 11.45L5 22H2v-4l8.3-8.3A6 6 0 0 1 16 2ZM16.5 5.5l2 2M6 14l3 3",
    moon: "M20 15A9 9 0 1 1 9 4a8 8 0 0 0 11 11ZM17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z",
    book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M5 9h4m6 0h4",
    scroll: "M6 4h12a3 3 0 0 1 3 3v2h-4M6 17V5a2 2 0 1 1 4 0v1M17 6v13a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3h11q0 3 2 3M9 10h5M9 14h4",
    echo: "M4 13V9l4-1 8-5v17L8 15ZM6 15l2 6h3l-1-5M19 8q4 4 0 8",
    seed: "M12 22V11M12 16Q1 16 3 5q8 0 9 11ZM12 12Q12 3 21 2q1 10-9 10Z",
    rift: "M12 2a10 10 0 1 0 10 10A7.5 7.5 0 1 0 7 12a5 5 0 1 0 10 0 2.5 2.5 0 1 0-5 0",
    seal: "M12 2 21 7v10l-9 5-9-5V7ZM12 6v12M7 9l10 6M7 15l10-6",
    shield: "M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6",
    ban: "M12 2a10 10 0 1 0 .01 0ZM5 5l14 14",
    eye: "M2 12Q12-2 22 12 12 26 2 12ZM12 8a4 4 0 1 0 .01 0Z",
    tree: "M12 2 3 11h4l-5 6h20l-5-6h4ZM12 7v15M9 22h6M8 12l4 3 4-3",
    eagle: "M12 21l-3-6-6-4 5 1-6-7 8 3 2-5 2 5 8-3-6 7 5-1-6 4ZM12 9v7",
    ship: "M2 15h20l-5 5H7ZM12 2v13M9 4l-5 8h5ZM15 5l5 7h-5Z",
    wing: "M12 21V8l-2-4h4l-2 4M10 11 2 4l2 8 6 4M14 11l8-7-2 8-6 4M6 17l3 2m9-2-3 2",
    horn: "M10 9 5 8 2 3l1 8 5 2 1 6 3 3 3-3 1-6 5-2 1-8-3 5-5 1-2-4ZM9 14l1 1m5-1-1 1",
    sun: "M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M12 7a5 5 0 1 0 .01 0Z",
    wave: "M2 13q4-6 9-1t11-1M2 18q4-6 9-1t11-1M12 2l3 4-3 4-3-4Z"
  };
  const arms = { lusentia: "tree", augustum: "eagle", norsgard: "ship", vannia: "wing", karash: "horn", solentis: "sun", shattered_isles: "wave" };
  const icon = (name, size = 20) => `<svg aria-hidden="true" class="sigil" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name] || paths.stars}"/></svg>`;
  const crest = (id, size = 52) => `<svg class="crest" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 56 60" fill="none" stroke="currentColor">
    <path d="M4 8 18 5 28 1 38 5 52 8 50 36Q46 50 28 58 10 50 6 36Z" fill="currentColor" fill-opacity=".06"/>
    <path d="M8 11 28 5 48 11 46 35Q42 47 28 54 14 47 10 35Z" opacity=".6"/>
    <path d="M28 9 30 11 28 13 26 11ZM28 43l2 3-2 3-2-3Z" fill="currentColor"/>
    <path d="${paths[arms[id]] || paths.crown}" transform="translate(13 13) scale(1.25)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;

  const series = (n, item) => Array.from({ length: n }, (_, i) => item(i)).join("");
  const short = (s, n) => Array.from(String(s)).length > n ? Array.from(String(s)).slice(0, n - 1).join("") + "…" : s;
  const ticks = (count, r) => series(count, i => `<path transform="rotate(${360*i/count})" d="M0 -${r}v${i%6 ? 3 : 8}"/>`);
  const rose = `<g fill="none" stroke="currentColor">
    <circle r="42"/><circle r="38" stroke-dasharray="1 3"/>
    ${series(8, i => `<path transform="rotate(${45*i})" d="M0 -${i%2 ? 30 : 49} 6 -6 0 0 -6 -6Z" fill="currentColor" fill-opacity="${i%2 ? .04 : .16}"/>`)}
    <circle r="9"/><circle r="4" fill="currentColor"/></g>`;

  function dial(pct) {
    const value = Math.max(0, Math.min(100, +pct || 0));
    return `<svg viewBox="-60 -60 120 120" class="dial" aria-label="世界线偏离度 ${value.toFixed(1)}%">
      <g fill="none" stroke="currentColor"><circle r="58" opacity=".35"/><circle r="42" opacity=".4"/>
        ${ticks(72, 55)}<circle r="45" stroke-width="2.3" pathLength="100" stroke-dasharray="${value} 100" transform="rotate(-90)"/>
        <path d="M0 -59l4 6-4 6-4-6Z" fill="currentColor"/></g>
      <g fill="currentColor" text-anchor="middle"><text y="-16" font-size="12">Δ</text>
      <text y="7" class="dial-value" font-size="21">${value.toFixed(1)}%</text>
      <text y="26" font-size="12">偏离度</text></g></svg>`;
  }

  function renderFactionConstellationSvg(world) {
    // 主星和六席沿椭圆排布，自创势力另起行，标签始终保留独立的排版空间。
    const seats = [[495,155],[694,65],[295,276],[879,161],[296,65],[111,161],[695,276]];
    const nodes = world.polities.map((p,i) => {
      const [x,y] = seats[i] || [123 + (i-7)%4*248, 390 + Math.floor((i-7)/4)*108];
      return { p, x, y };
    });
    const positions = new Map(nodes.map(n => [n.p.id,n]));
    const H = 350 + Math.ceil(Math.max(0, nodes.length-7)/4)*108;
    const edges = world.diplomacy.map(d => {
      const a = positions.get(d.fromId), b = positions.get(d.toId);
      if (!a || !b) return "";
      const mx = (a.x+b.x)/2, my = (a.y+b.y)/2;
      const bend = Math.abs(a.x-b.x) > 520 ? -95 : Math.abs(a.y-b.y) < 35 ? -52 : 12;
      const dash = { ally:"", neutral:"2 6", embargo:"9 5", war:"12 4 2 4", vassal:"4 2" }[d.status] || "";
      return `<g class="edge ${esc(d.status)}"><title>${esc(a.p.name)} · ${esc(d.label)} · ${esc(b.p.name)}</title>
        <path d="M${a.x} ${a.y} Q${mx} ${my+bend} ${b.x} ${b.y}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="${dash}"/>
        <path transform="translate(${mx} ${my+bend/2})" d="M0 -5 4 0 0 5 -4 0Z" fill="currentColor"/></g>`;
    }).join("");
    return `<svg class="constellation" viewBox="0 0 990 ${H}" role="group" aria-label="诸界势力外交星阵">
      <defs><radialGradient id="north"><stop stop-color="var(--gold)" stop-opacity=".18"/><stop offset="1" stop-color="var(--gold)" stop-opacity="0"/></radialGradient></defs>
      <g color="var(--gold)" pointer-events="none">
        <g fill="currentColor">${series(130,i=>`<circle cx="${(i*281)%982}" cy="${(i*i*17+14*i)%H}" r="${i%7 ? .65 : 1.3}" opacity="${.18+(i%5)*.1}"/>`)}</g>
        <g transform="translate(495 166)" fill="none" stroke="currentColor" stroke-width=".8">
          <g opacity=".32"><circle r="156"/><circle r="143"/><circle r="110" stroke-dasharray="2 6"/>${ticks(144,153)}
          <ellipse rx="415" ry="135"/><ellipse rx="424" ry="142" stroke-dasharray="1 6"/>
          <ellipse rx="380" ry="98" transform="rotate(14)"/><ellipse rx="380" ry="98" transform="rotate(-14)"/>
          <path d="M-485 0H485M0 -165V170M-160 -160 160 160M160 -160 -160 160"/></g>
          <g opacity=".34" transform="scale(2.85)">${rose}</g>
        </g>
        <g transform="translate(60 48) scale(.58)" opacity=".55">${rose}</g>
        <g transform="translate(930 290) scale(.58)" opacity=".55">${rose}</g>
      </g>
      ${edges}
      ${nodes.map(({p,x,y},i) => `<g transform="translate(${x} ${y})" role="button" tabindex="0" data-act="polity" data-id="${esc(p.id)}" aria-label="${esc(p.name)}">
        <title>${esc(p.name)} · ${esc(p.status)}</title>
        <circle r="56" fill="url(#north)"/><circle r="${i ? 28 : 36}" fill="var(--stage)" stroke="currentColor"/>
        <circle r="${i ? 24 : 31}" stroke="currentColor" fill="none" stroke-dasharray="1 2"/>
        <g transform="scale(${i ? 1.42 : 1.9}) translate(-12 -12)" stroke-width="1.2" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[arms[p.id]] || paths.crown}"/></g>
        <text text-anchor="middle" y="${i ? 52 : 63}" font-size="${i ? 19 : 22}">${esc(short(p.name,11))}</text>
      </g>`).join("")}
    </svg>`;
  }

  // 按重要性筛选核心羁绊（300楼 40+ NPC 时默认取核心 12 人，彻底杜绝杂乱线梯）
  function rankCharacters(world) {
    const chars = Object.values(world.characters || {}).filter(Boolean);
    const edges = (world.lineageEdges || []).filter(e => e.branchId === "main");
    const evCharIds = new Set();
    for (const ev of (world.chronicle || [])) {
      if (!ev.isCanonicalSeed) for (const id of (ev.characterIds || [])) evCharIds.add(id);
    }
    const scoreOf = c => {
      if (c.id === "player") return 1e9;
      let sc = 0;
      if (c.present) sc += 120;
      if (evCharIds.has(c.id)) sc += 75;
      if (c.currentHistoricalTitle && c.currentHistoricalTitle !== c.initialSetting) sc += 65;
      if (c.house) sc += 25;
      for (const e of edges) {
        if (e.fromId !== c.id && e.toId !== c.id) continue;
        if (e.source !== "mvu") sc += 90;
        if (e.kind === "bond" || e.kind === "heir") sc += 80;
        else if (e.kind === "mentor" || e.kind === "rival" || e.kind === "blood") sc += 55;
        else sc += 12;
      }
      return sc;
    };
    return chars.slice().sort((a, b) => scoreOf(b) - scoreOf(a) || String(a.name).localeCompare(String(b.name)));
  }

  function renderLineageTreeSvg(world, relations, opts = {}) {
    const ranked = rankCharacters(world);
    if (!ranked.length) return "";
    const showAll = Boolean(opts.showAll);
    const maxNodes = showAll ? 48 : 12;
    const chars = ranked.slice(0, maxNodes);
    const ids = new Set(chars.map(c => c.id));
    const edges = (world.lineageEdges || []).filter(e => e.branchId === "main" && ids.has(e.fromId) && ids.has(e.toId) && e.fromId !== e.toId);

    // 真实分层树布局：主角独立居中在第 0 层，直接羁绊在第 1 层（向下扇形舒展，彻底消除同层 40 条横线梯子！）
    const rootId = ids.has("player") ? "player" : chars[0].id;
    const tierOf = new Map([[rootId, 0]]);
    const heirOrMentorChildren = new Set();
    for (const e of edges) {
      if ((e.kind === "heir" || e.kind === "mentor") && e.fromId !== rootId && e.toId !== rootId) {
        heirOrMentorChildren.add(e.toId);
      }
    }
    const directToRoot = new Set();
    for (const e of edges) {
      if (e.fromId === rootId) directToRoot.add(e.toId);
      else if (e.toId === rootId) directToRoot.add(e.fromId);
    }
    for (const ch of chars) {
      if (ch.id === rootId) continue;
      if (heirOrMentorChildren.has(ch.id)) tierOf.set(ch.id, 2);
      else if (directToRoot.has(ch.id)) tierOf.set(ch.id, 1);
      else tierOf.set(ch.id, 2);
    }

    // 每层最多放 8 个节点，超过则自动折行到下一子排，确保宽度与高度始终优雅可读
    const rawTiers = [0, 1, 2].map(t => chars.filter(c => tierOf.get(c.id) === t)).filter(r => r.length);
    const rows = [];
    for (const tier of rawTiers) {
      const perRow = tier.length > 10 ? 8 : Math.max(1, tier.length);
      for (let i = 0; i < tier.length; i += perRow) rows.push(tier.slice(i, i + perRow));
    }

    const colStep = 196;
    const maxCols = Math.max(1, ...rows.map(r => r.length));
    const W = Math.max(560, maxCols * colStep + 60);
    const pos = new Map();
    const rowOf = new Map();
    const sameRowArcs = new Map();
    let y = 44;

    rows.forEach((row, rIdx) => {
      const rowIds = new Set(row.map(c => c.id));
      row.forEach((c, i) => {
        const x = W / 2 + (i - (row.length - 1) / 2) * colStep;
        pos.set(c.id, { x, y });
        rowOf.set(c.id, rIdx);
      });
      // 对同排 NPC 之间的少量连线采用区间复用的「最多 3 条矮弧」，绝不再无限叠高！
      const same = edges.filter(e => rowIds.has(e.fromId) && rowIds.has(e.toId));
      const lanes = [];
      for (const e of same) {
        const a = pos.get(e.fromId), b = pos.get(e.toId);
        const x1 = Math.min(a.x, b.x), x2 = Math.max(a.x, b.x);
        let lane = lanes.findIndex(endX => endX + 16 < x1);
        if (lane < 0) lane = lanes.length < 3 ? lanes.push(x2) - 1 : (lanes.length - 1);
        else lanes[lane] = x2;
        sameRowArcs.set(e, { lane, y: y - 34 - lane * 20 });
      }
      if (same.length) {
        const extra = Math.min(3, lanes.length) * 20;
        if (rIdx === 0) {
          for (const c of row) pos.get(c.id).y += extra;
          for (const e of same) sameRowArcs.get(e).y += extra;
          y += extra;
        }
      }
      y += rIdx === 0 ? 128 : 118;
    });

    const totalH = Math.max(190, y - 54);
    return `<svg class="lineage" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" role="group" aria-label="家族世系与人物关系">
      ${edges.map(e => {
        const a = pos.get(e.fromId), b = pos.get(e.toId);
        if (!a || !b) return "";
        const arc = sameRowArcs.get(e);
        let d, lx, ly;
        if (arc) {
          const dir = Math.sign(b.x - a.x) || 1;
          d = `M${a.x} ${a.y - 24}V${arc.y + 8}q0 -8 ${dir * 8} -8H${b.x - dir * 8}q${dir * 8} 0 ${dir * 8} 8V${b.y - 24}`;
          lx = (a.x + b.x) / 2;
          ly = arc.y - 5;
        } else {
          const top = a.y <= b.y ? a : b;
          const bot = a.y <= b.y ? b : a;
          const midY = top.y + (bot.y - top.y) * 0.52;
          d = `M${top.x} ${top.y + 24}C${top.x} ${midY} ${bot.x} ${midY} ${bot.x} ${bot.y - 24}`;
          // 标签贴近目标节点肩部，多条扇形连线零重叠！
          lx = bot.x;
          ly = bot.y - 34;
        }
        const badge = short(e.label || relations[e.kind] || "羁绊", 8);
        return `<g class="tie ${esc(e.kind)}"><title>${esc(e.label)}</title>
          <path d="${d}" fill="none" stroke="currentColor" stroke-width="1.35" opacity=".82"/>
          <text x="${lx}" y="${ly}" fill="currentColor" font-size="13">${esc(badge)}</text></g>`;
      }).join("")}
      ${chars.map(c => {
        const p = pos.get(c.id);
        const isRoot = c.id === rootId;
        return `<g data-act="person" data-id="${esc(c.id)}" aria-label="${esc(c.name)}" role="button" tabindex="0" transform="translate(${p.x} ${p.y})">
          <title>${esc(c.name)} · ${esc(c.currentHistoricalTitle)}</title>
          <path d="M-84 0 -72 -24H72L84 0 72 24H-72Z" fill="var(--stage)" stroke="currentColor" stroke-width="${isRoot ? 1.8 : 1.2}"/>
          <path d="M-79 0 -71 -17M79 0 71 17" stroke="currentColor" opacity=".75"/>
          <text y="6" font-size="15" fill="var(--ink)">${esc(short(c.name, 9))}</text></g>`;
      }).join("")}</svg>`;
  }

  // 一次性碎片，按时间而非帧数播放。返回清理函数供卸载和连续触发时使用。
  function triggerShatterBurst(container, x, y) {
    if (!container) return () => {};
    const layer = container.ownerDocument.createElement("div");
    layer.className = "shards";
    layer.style.left = x + "px";
    layer.style.top = y + "px";
    layer.innerHTML = series(32, i => {
      const angle = 2 * Math.PI * i / 32, r = 44 + (i * 53) % 147;
      return `<i style="--x:${(Math.cos(angle)*r).toFixed(1)}px;--y:${(Math.sin(angle)*r-28).toFixed(1)}px;--turn:${i*43}deg"></i>`;
    });
    container.appendChild(layer);
    const timer = setTimeout(() => layer.remove(), 750);
    return () => { clearTimeout(timer); layer.remove(); };
  }

  // ===== 一屏全景分支历史星图（主干 + 全部 IF/子分枝/未来/异界 AU + 每条分支全部后续幕次，一画面尽收眼底！）=====
  function renderChroniclePanoramaSvg(world, opts = {}) {
    const allEvs = Array.isArray(world?.chronicle) ? world.chronicle.slice() : [];
    const branches = (world?.branches || []).filter(b => b && (b.kind === "if" || b.kind === "future"));
    const activeAdvs = (world?.temporalAdversaries || []).filter(a => a && a.status === "active");
    const forkedEventIds = new Set([
      ...branches.map(b => b.forkEventId).filter(Boolean),
      ...activeAdvs.map(a => a.sourceEventId).filter(Boolean)
    ]);

    // 1. 构建主干节点：默认把未分叉的远古原典浓缩为 4 个纪元里程碑，凡是有分叉/时空锚点或玩家亲历节点全部显式展开！
    const showAllCanon = Boolean(opts.showAllCanon);
    const canonEvs = allEvs.filter(e => e && e.isCanonicalSeed);
    const playerEvs = allEvs.filter(e => e && !e.isCanonicalSeed);
    const trunkNodes = [];
    if (showAllCanon || canonEvs.length <= 6) {
      for (const e of canonEvs) {
        trunkNodes.push({
          id: e.id, eventId: e.id, kind: e.id === "era_488" ? "nexus" : "canon",
          date: e.dateLabel || `复兴${e.year}年`, title: e.title,
          tip: `${e.dateLabel} · ${e.title}`
        });
      }
    } else {
      const milestones = [
        { ids: ["era_genesis", "era_dragon_well", "era_gods", "era_vampire_origin", "era_golden_age"], label: "太古纪·万年尺", date: "3万—3千年前" },
        { ids: ["era_inv1", "era_elf_schism", "era_berens_founding"], label: "古史纪·千年尺", date: "复兴前1350–1000" },
        { ids: ["era_inv2", "era_valentia_seal", "era_resurrection_1", "era_axiom_37"], label: "启历纪·二百年尺", date: "复兴前230–复兴37" },
        { ids: ["era_solentis_rise", "era_norsgard_wall", "era_mistcrystal", "era_sahra_karash", "era_violetta_reign"], label: "近代纪·百年尺", date: "复兴145–465" }
      ];
      const consumed = new Set();
      for (const m of milestones) {
        const group = canonEvs.filter(e => m.ids.includes(e.id));
        if (!group.length) continue;
        const special = group.filter(e => forkedEventIds.has(e.id));
        const rep = special[0] || group[0];
        group.forEach(e => consumed.add(e.id));
        trunkNodes.push({
          id: rep.id, eventId: rep.id, kind: "canon",
          date: m.date, title: `${m.label}(${group.length})`,
          aliasIds: group.map(e => e.id),
          tip: `${m.label}：含 ${group.map(e => e.title).join(" / ")}`
        });
        for (const sp of special.slice(1)) {
          trunkNodes.push({
            id: sp.id, eventId: sp.id, kind: "canon",
            date: sp.dateLabel || `复兴${sp.year}年`, title: sp.title,
            tip: `${sp.dateLabel} · ${sp.title}`
          });
        }
      }
      for (const e of canonEvs) {
        if (consumed.has(e.id)) continue;
        trunkNodes.push({
          id: e.id, eventId: e.id, kind: e.id === "era_488" ? "nexus" : "canon",
          date: e.dateLabel || `复兴${e.year}年`, title: e.title,
          tip: `${e.dateLabel} · ${e.title}`
        });
      }
    }
    for (const e of playerEvs) {
      trunkNodes.push({
        id: e.id, eventId: e.id,
        kind: e.crossing ? "temporal" : (e.divergenceImpact >= 15 ? "rewritten" : "player"),
        date: e.dateLabel || `复兴${e.year}年`, title: e.title,
        tip: `${e.dateLabel} · ${e.title}`
      });
    }
    if (!trunkNodes.length) {
      trunkNodes.push({ id: "era_488", eventId: "era_488", kind: "nexus", date: world?.currentDateLabel || "复兴488年", title: "现世起点", tip: "现世起点" });
    }

    // 2. 排布拓扑分支（父分支在前，二级子分枝紧随其后）
    const branchById = new Map(branches.map(b => [b.id, b]));
    const orderedBranches = [];
    const visited = new Set();
    const pushBranchTree = (b, depth = 0) => {
      if (!b || visited.has(b.id)) return;
      visited.add(b.id);
      orderedBranches.push({ b, depth });
      for (const child of branches.filter(x => x.parentBranchId === b.id)) pushBranchTree(child, depth + 1);
    };
    for (const b of branches.filter(x => !x.parentBranchId || x.parentBranchId === "main" || !branchById.has(x.parentBranchId))) {
      pushBranchTree(b, 0);
    }
    for (const b of branches) pushBranchTree(b, 0);

    const strokeOf = {
      canon: "#d6b77c", nexus: "#fbbf24", player: "#8fcdbb", rewritten: "#fbbf24", temporal: "#e26d6b",
      if: "#b69be4", subif: "#d89cf6", future: "#6eb8f5", au: "#e8be6b"
    };
    const fillOf = {
      canon: "rgba(214,183,124,.11)", nexus: "rgba(251,191,36,.19)", player: "rgba(143,205,187,.15)",
      rewritten: "rgba(251,191,36,.17)", temporal: "rgba(226,109,107,.17)",
      if: "rgba(182,155,228,.15)", subif: "rgba(216,156,246,.15)", future: "rgba(110,184,245,.15)", au: "rgba(232,190,107,.14)"
    };
    const shortDate = s => String(s || "").replace(/复兴纪元\s*/g, "复兴").replace(/\s*·\s*/g, " ");
    const fit = opts.fit !== false;
    const isVertical = opts.orientation === "vertical";

    // ===== A. 手机竖屏自适应纵向分支星图（大字清晰、贴合竖屏比例、主干与全部分支列并排展开！）=====
    if (isVertical) {
      const colCount = 1 + orderedBranches.length;
      const nodeW = colCount === 1 ? 316 : colCount === 2 ? 168 : 148;
      const nodeH = colCount === 1 ? 66 : 58;
      const colGap = colCount === 1 ? 0 : 22;
      const rowGap = colCount === 1 ? 22 : 20;
      const stepX = nodeW + colGap;
      const stepY = nodeH + rowGap;
      const padX = colCount === 1 ? 22 : 14;
      const padY = 38;
      const trunkPos = new Map(), aliasPos = new Map();
      trunkNodes.forEach((n, idx) => {
        const p = { x: padX, y: padY + idx * stepY, row: idx, col: 0, node: n };
        trunkPos.set(n.id, p);
        aliasPos.set(n.id, p);
        for (const aid of (n.aliasIds || [])) aliasPos.set(aid, p);
      });
      const lastTrunk = trunkPos.get(trunkNodes[trunkNodes.length - 1].id);
      const branchEndPos = new Map();
      const colHeads = [];
      const curves = [];
      const branchChapterNodes = [];
      const continuePills = [];
      let maxRow = trunkNodes.length - 1;

      orderedBranches.forEach(({ b, depth }, bIdx) => {
        const colIdx = bIdx + 1;
        const laneX = padX + colIdx * stepX;
        let origin = null;
        if (b.isAu) origin = null;
        else if (b.parentBranchId && b.parentBranchId !== "main" && branchEndPos.has(b.parentBranchId)) origin = branchEndPos.get(b.parentBranchId);
        else if (b.kind === "future") origin = lastTrunk;
        else if (b.forkEventId && aliasPos.has(b.forkEventId)) origin = aliasPos.get(b.forkEventId);
        else origin = lastTrunk;

        const startRow = b.isAu ? 0 : Math.max(0, origin ? origin.row + 1 : 0);
        const chapters = Array.isArray(b.events) && b.events.length
          ? b.events
          : [{ year: b.targetYear || world.currentYear, dateLabel: b.targetDateLabel || `复兴${b.targetYear || 488}年`, title: b.name, summary: b.summary }];
        const theme = b.isAu ? "au" : b.kind === "future" ? "future" : depth > 0 ? "subif" : "if";
        const firstY = padY + startRow * stepY;

        if (origin) {
          const sx = origin.x + nodeW;
          const sy = origin.y + nodeH / 2;
          const tx = laneX + nodeW / 2;
          const ty = firstY;
          const cx1 = sx + Math.max(18, (tx - sx) * 0.55);
          const cy2 = ty - Math.max(20, (ty - sy) * 0.45);
          curves.push({ d: `M${sx} ${sy} C${cx1} ${sy} ${tx} ${cy2} ${tx} ${ty}`, theme });
        }
        const spanYrs = Math.max(0, (Number(chapters.at(-1)?.year) || 0) - (Number(chapters[0]?.year) || 0));
        const spanLabel = b.isAu ? `${Math.max(100, spanYrs)}年史` : spanYrs > 0 ? `跨${spanYrs}年·${chapters.length}幕` : `${chapters.length}幕`;
        colHeads.push({ x: laneX, y: Math.max(18, firstY - 10), theme, name: b.name, count: chapters.length, spanLabel, isAu: b.isAu });
        chapters.forEach((ev, idx) => {
          const row = startRow + idx;
          if (row > maxRow) maxRow = row;
          const y = padY + row * stepY;
          if (idx > 0) {
            const py = padY + (row - 1) * stepY + nodeH;
            curves.push({ d: `M${laneX + nodeW / 2} ${py} V${y}`, theme, solid: true });
          }
          branchChapterNodes.push({
            x: laneX, y, branchId: b.id, chapterIdx: idx, theme,
            date: ev.dateLabel || `复兴${ev.year}年`,
            title: ev.title || `第 ${idx + 1} 幕`,
            tip: `${b.name} · 第${idx + 1}幕 · ${ev.dateLabel || ""} · ${ev.title || ""}`
          });
        });
        const endRow = startRow + chapters.length - 1;
        const endY = padY + endRow * stepY;
        branchEndPos.set(b.id, { x: laneX, y: endY, row: endRow, col: colIdx });
        continuePills.push({ x: laneX + nodeW / 2 - 36, y: endY + nodeH + 10, branchId: b.id, theme });
        if (endRow + 0.65 > maxRow) maxRow = endRow + 0.65;
      });

      const advArcs = [];
      activeAdvs.slice(0, 3).forEach((adv, idx) => {
        const targetP = lastTrunk;
        const srcP = adv.origin === "past"
          ? (aliasPos.get(adv.sourceEventId) || trunkPos.get(trunkNodes[0].id))
          : (adv.sourceBranchId && branchEndPos.has(adv.sourceBranchId) ? branchEndPos.get(adv.sourceBranchId) : targetP);
        if (srcP && targetP) {
          const sx = srcP.x + nodeW, sy = srcP.y + nodeH / 2;
          const tx = targetP.x + nodeW, ty = targetP.y + nodeH / 2;
          const bendX = Math.max(sx, tx) + 22 + idx * 14;
          advArcs.push({
            d: `M${sx} ${sy} Q${bendX} ${(sy + ty) / 2} ${tx} ${ty}`,
            lx: bendX - 4, ly: (sy + ty) / 2,
            label: `${adv.origin === "past" ? "过去逆行" : "未来逆流"} · ${short(adv.name, 7)}`,
            tip: `${adv.name}（${adv.arrivalDateLabel}）`
          });
        }
      });

      const W = Math.max(360, Math.round(padX * 2 + colCount * nodeW + Math.max(0, colCount - 1) * colGap + (advArcs.length ? 36 : 0)));
      const H = Math.max(260, Math.round(padY + (maxRow + 1) * stepY + 24));
      const titleChars = colCount === 1 ? 18 : colCount === 2 ? 11 : 10;
      const dateChars = colCount === 1 ? 24 : 15;
      const fTitle = colCount === 1 ? 15 : 13;
      const fDate = colCount === 1 ? 12 : 10.5;

      return `<svg class="pano-svg vertical ${fit ? "fit" : "zoom"}" ${fit ? `width="100%"` : `width="${W}" height="${H}"`} viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin meet" role="group" aria-label="竖屏全景分支历史星图">
        <defs>
          <marker id="ac-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 1 L10 5 L0 9 z" fill="#e26d6b"/>
          </marker>
        </defs>
        <g pointer-events="none" opacity=".25">
          ${series(Math.min(48, Math.round(H / 16)), i => `<circle cx="${(i * 137 + 19) % (W - 8)}" cy="${(i * i * 29 + 17 * i) % (H - 8)}" r="${i % 5 ? 0.8 : 1.4}" fill="#d6b77c"/>`)}
        </g>
        <text x="${padX}" y="22" font-size="12.5" font-weight="700" fill="#d6b77c">主世界正史（古史万年→近代百年→亲历按日）</text>
        ${colHeads.map(c => `<text x="${c.x}" y="${c.y}" font-size="11" font-weight="700" fill="${strokeOf[c.theme]}">${esc(short(c.name, 10))}(${c.spanLabel})</text>`).join("")}
        ${trunkNodes.slice(1).map((n, idx) => {
          const a = trunkPos.get(trunkNodes[idx].id), b = trunkPos.get(n.id);
          return `<line x1="${a.x + nodeW / 2}" y1="${a.y + nodeH}" x2="${b.x + nodeW / 2}" y2="${b.y}" stroke="${n.kind === "player" || n.kind === "rewritten" ? "#8fcdbb" : "#d6b77c"}" stroke-width="2.4" opacity=".85"/>`;
        }).join("")}
        ${curves.map(c => `<path d="${c.d}" fill="none" stroke="${strokeOf[c.theme] || "#b69be4"}" stroke-width="2" stroke-dasharray="${c.solid ? "" : "6 3"}" opacity=".88"/>`).join("")}
        ${advArcs.map(a => `<g data-act="rift-sub" data-id="adversaries" role="button" tabindex="0" style="cursor:pointer">
          <title>${esc(a.tip)}</title>
          <path d="${a.d}" fill="none" stroke="#e26d6b" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#ac-arr-red)"/>
          <text x="${a.lx}" y="${a.ly}" text-anchor="end" font-size="11" font-weight="700" fill="#ff9f99">${esc(a.label)}</text>
        </g>`).join("")}
        ${trunkNodes.map(n => {
          const p = trunkPos.get(n.id);
          const col = strokeOf[n.kind] || "#d6b77c";
          return `<g class="pano-node" data-act="chronicle-node" data-id="${esc(n.eventId)}" role="button" tabindex="0" transform="translate(${p.x} ${p.y})">
            <title>${esc(n.tip)}</title>
            <rect width="${nodeW}" height="${nodeH}" rx="7" fill="var(--stage)" stroke="${col}" stroke-width="${n.kind === "nexus" ? 2.2 : 1.5}"/>
            <rect width="${nodeW}" height="${nodeH}" rx="7" fill="${fillOf[n.kind]}"/>
            <rect width="5" height="${nodeH}" rx="2" fill="${col}"/>
            <text x="14" y="${colCount === 1 ? 23 : 20}" font-size="${fDate}" fill="${col}">${esc(short(shortDate(n.date), dateChars))}</text>
            <text x="14" y="${colCount === 1 ? 47 : 42}" font-size="${fTitle}" font-weight="700" fill="var(--ink)">${esc(short(n.title, titleChars))}</text>
          </g>`;
        }).join("")}
        ${branchChapterNodes.map(cn => {
          const col = strokeOf[cn.theme] || "#b69be4";
          return `<g class="pano-node" data-act="branch-chapter" data-id="${esc(cn.branchId)}|${cn.chapterIdx}" role="button" tabindex="0" transform="translate(${cn.x} ${cn.y})">
            <title>${esc(cn.tip)}</title>
            <rect width="${nodeW}" height="${nodeH}" rx="7" fill="var(--stage)" stroke="${col}" stroke-width="1.4"/>
            <rect width="${nodeW}" height="${nodeH}" rx="7" fill="${fillOf[cn.theme]}"/>
            <rect width="5" height="${nodeH}" rx="2" fill="${col}"/>
            <text x="13" y="20" font-size="${fDate}" fill="${col}">第${cn.chapterIdx + 1}幕 · ${esc(short(shortDate(cn.date), 11))}</text>
            <text x="13" y="42" font-size="${fTitle}" font-weight="700" fill="var(--ink)">${esc(short(cn.title, titleChars))}</text>
          </g>`;
        }).join("")}
        ${continuePills.map(cp => {
          const col = strokeOf[cp.theme] || "#d6b77c";
          return `<g class="pano-node" data-act="if-continue" data-id="${esc(cp.branchId)}|5" role="button" tabindex="0" transform="translate(${cp.x} ${cp.y})">
            <title>续写此分支后续 5 年详史</title>
            <rect width="72" height="28" rx="14" fill="var(--stage)" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
            <text x="36" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">+ 续写</text>
          </g>`;
        }).join("")}
      </svg>`;
    }

    // ===== B. 桌面/横屏宽幕横向全景分支星图 =====
    const nodeW = 148, nodeH = 54, colGap = 36, rowGap = 34;
    const stepX = nodeW + colGap;
    const stepY = nodeH + rowGap;
    const padX = 28, padY = 44;
    const trunkY = padY + 22;
    const trunkPos = new Map();
    const aliasPos = new Map();
    trunkNodes.forEach((n, idx) => {
      const x = padX + idx * stepX;
      const p = { x, y: trunkY, col: idx, node: n };
      trunkPos.set(n.id, p);
      aliasPos.set(n.id, p);
      for (const aid of (n.aliasIds || [])) aliasPos.set(aid, p);
    });
    const lastTrunk = trunkPos.get(trunkNodes[trunkNodes.length - 1].id);

    const branchEndPos = new Map();
    const laneRows = [];
    const curves = [];
    const branchChapterNodes = [];
    const continuePills = [];
    let maxCol = trunkNodes.length - 1;

    orderedBranches.forEach(({ b, depth }, laneIdx) => {
      const laneY = trunkY + (laneIdx + 1) * stepY;
      let origin = null;
      if (b.isAu) {
        origin = null;
      } else if (b.parentBranchId && b.parentBranchId !== "main" && branchEndPos.has(b.parentBranchId)) {
        origin = branchEndPos.get(b.parentBranchId);
      } else if (b.kind === "future") {
        origin = lastTrunk;
      } else if (b.forkEventId && aliasPos.has(b.forkEventId)) {
        origin = aliasPos.get(b.forkEventId);
      } else {
        origin = lastTrunk;
      }
      const startCol = b.isAu ? 0 : Math.max(0, (origin ? origin.col + 1 : 0));
      const chapters = Array.isArray(b.events) && b.events.length
        ? b.events
        : [{ year: b.targetYear || world.currentYear, dateLabel: b.targetDateLabel || `复兴${b.targetYear || 488}年`, title: b.name, summary: b.summary }];
      const theme = b.isAu ? "au" : b.kind === "future" ? "future" : depth > 0 ? "subif" : "if";
      const firstX = padX + startCol * stepX;

      if (origin) {
        const sx = origin.x + nodeW;
        const sy = origin.y + nodeH / 2;
        const tx = firstX;
        const ty = laneY + nodeH / 2;
        const cx1 = sx + Math.max(26, (tx - sx) * 0.45);
        const cx2 = tx - Math.max(26, (tx - sx) * 0.45);
        curves.push({ d: `M${sx} ${sy} C${cx1} ${sy} ${cx2} ${ty} ${tx} ${ty}`, theme, label: b.name });
      }

      const spanYrs = Math.max(0, (Number(chapters.at(-1)?.year) || 0) - (Number(chapters[0]?.year) || 0));
      const spanLabel = b.isAu ? `独立${Math.max(100, spanYrs)}年史` : spanYrs > 0 ? `跨度${spanYrs}年 · ${chapters.length}幕` : `${chapters.length}幕`;
      laneRows.push({ y: laneY, theme, name: b.name, count: chapters.length, spanLabel, isAu: b.isAu, startX: firstX });
      chapters.forEach((ev, idx) => {
        const col = startCol + idx;
        if (col > maxCol) maxCol = col;
        const x = padX + col * stepX;
        if (idx > 0) {
          const px = padX + (col - 1) * stepX + nodeW;
          const py = laneY + nodeH / 2;
          curves.push({ d: `M${px} ${py} H${x}`, theme, solid: true });
        }
        branchChapterNodes.push({
          x, y: laneY, branchId: b.id, chapterIdx: idx, theme,
          date: ev.dateLabel || `复兴${ev.year}年`,
          title: ev.title || `第 ${idx + 1} 幕`,
          branchName: b.name,
          tip: `${b.name} · 第${idx + 1}幕 · ${ev.dateLabel || ""} · ${ev.title || ""}`
        });
      });

      const endCol = startCol + chapters.length - 1;
      const endX = padX + endCol * stepX;
      branchEndPos.set(b.id, { x: endX, y: laneY, col: endCol });
      const pillX = endX + nodeW + 14;
      continuePills.push({ x: pillX, y: laneY + nodeH / 2 - 13, branchId: b.id, theme });
      if (endCol + 0.6 > maxCol) maxCol = endCol + 0.6;
    });

    const advArcs = [];
    activeAdvs.slice(0, 3).forEach((adv, idx) => {
      const targetP = lastTrunk;
      const srcP = adv.origin === "past"
        ? (aliasPos.get(adv.sourceEventId) || trunkPos.get(trunkNodes[0].id))
        : (adv.sourceBranchId && branchEndPos.has(adv.sourceBranchId) ? branchEndPos.get(adv.sourceBranchId) : targetP);
      if (srcP && targetP) {
        const sx = srcP.x + nodeW / 2, sy = srcP.y;
        const tx = targetP.x + nodeW / 2, ty = targetP.y;
        const lift = 28 + idx * 14;
        const mx = (sx + tx) / 2, my = Math.min(sy, ty) - lift;
        advArcs.push({
          d: `M${sx} ${sy} Q${mx} ${my} ${tx} ${ty}`,
          lx: mx, ly: my - 4,
          label: `${adv.origin === "past" ? "过去逆行" : "未来逆流"} · ${short(adv.name, 9)}`,
          tip: `${adv.name}（${adv.arrivalDateLabel}）`
        });
      }
    });

    const W = Math.max(760, Math.round(padX * 2 + (maxCol + 1) * stepX + 76));
    const H = Math.max(220, Math.round(trunkY + (orderedBranches.length + 1) * stepY + 26));

    return `<svg class="pano-svg ${fit ? "fit" : "zoom"}" ${fit ? `width="100%"` : `width="${W}" height="${H}"`} viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="历史全景分支星图">
      <defs>
        <marker id="ac-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#e26d6b"/>
        </marker>
      </defs>
      <g pointer-events="none" opacity=".28">
        ${series(Math.min(70, Math.round(W / 24)), i => `<circle cx="${(i * 193 + 23) % (W - 10)}" cy="${(i * i * 31 + 19 * i) % (H - 10)}" r="${i % 5 ? 0.8 : 1.4}" fill="#d6b77c"/>`)}
      </g>
      <text x="${padX}" y="${trunkY - 14}" font-size="12" font-weight="700" fill="#d6b77c" letter-spacing="1">主世界正史主干（尺度：万年太古 → 千年古史 → 百年近代 → 按日亲历 · 共 ${trunkNodes.length} 节）</text>
      ${laneRows.map(l => `<g pointer-events="none">
        <line x1="${padX}" y1="${l.y + nodeH / 2}" x2="${W - padX}" y2="${l.y + nodeH / 2}" stroke="${strokeOf[l.theme]}" stroke-opacity=".16" stroke-dasharray="${l.isAu ? "5 5" : "2 4"}"/>
        <text x="${Math.max(padX, l.startX)}" y="${l.y - 8}" font-size="11.5" font-weight="700" fill="${strokeOf[l.theme]}">${esc(short(l.name, 22))}（${l.spanLabel}）</text>
      </g>`).join("")}
      ${trunkNodes.slice(1).map((n, idx) => {
        const a = trunkPos.get(trunkNodes[idx].id), b = trunkPos.get(n.id);
        return `<line x1="${a.x + nodeW}" y1="${a.y + nodeH / 2}" x2="${b.x}" y2="${b.y + nodeH / 2}" stroke="${n.kind === "player" || n.kind === "rewritten" ? "#8fcdbb" : "#d6b77c"}" stroke-width="2.2" opacity=".82"/>`;
      }).join("")}
      ${curves.map(c => `<path d="${c.d}" fill="none" stroke="${strokeOf[c.theme] || "#b69be4"}" stroke-width="${c.solid ? 2 : 2.1}" stroke-dasharray="${c.solid ? "" : "6 3"}" opacity=".86"/>`).join("")}
      ${advArcs.map(a => `<g data-act="rift-sub" data-id="adversaries" role="button" tabindex="0" style="cursor:pointer">
        <title>${esc(a.tip)}</title>
        <path d="${a.d}" fill="none" stroke="#e26d6b" stroke-width="1.9" stroke-dasharray="5 3" marker-end="url(#ac-arr-red)"/>
        <text x="${a.lx}" y="${a.ly}" text-anchor="middle" font-size="11" font-weight="700" fill="#ff9f99">${esc(a.label)}</text>
      </g>`).join("")}
      ${trunkNodes.map(n => {
        const p = trunkPos.get(n.id);
        const col = strokeOf[n.kind] || "#d6b77c";
        return `<g class="pano-node" data-act="chronicle-node" data-id="${esc(n.eventId)}" role="button" tabindex="0" transform="translate(${p.x} ${p.y})">
          <title>${esc(n.tip)}</title>
          <rect width="${nodeW}" height="${nodeH}" rx="6" fill="var(--stage)" stroke="${col}" stroke-width="${n.kind === "nexus" ? 2.2 : 1.4}"/>
          <rect width="${nodeW}" height="${nodeH}" rx="6" fill="${fillOf[n.kind]}"/>
          <rect width="4" height="${nodeH}" rx="2" fill="${col}"/>
          <text x="12" y="18" font-size="10.5" fill="${col}">${esc(short(shortDate(n.date), 16))}</text>
          <text x="12" y="38" font-size="12.5" font-weight="700" fill="var(--ink)">${esc(short(n.title, 11))}</text>
        </g>`;
      }).join("")}
      ${branchChapterNodes.map(cn => {
        const col = strokeOf[cn.theme] || "#b69be4";
        return `<g class="pano-node" data-act="branch-chapter" data-id="${esc(cn.branchId)}|${cn.chapterIdx}" role="button" tabindex="0" transform="translate(${cn.x} ${cn.y})">
          <title>${esc(cn.tip)}</title>
          <rect width="${nodeW}" height="${nodeH}" rx="6" fill="var(--stage)" stroke="${col}" stroke-width="1.35"/>
          <rect width="${nodeW}" height="${nodeH}" rx="6" fill="${fillOf[cn.theme]}"/>
          <rect width="4" height="${nodeH}" rx="2" fill="${col}"/>
          <text x="12" y="18" font-size="10" fill="${col}">第${cn.chapterIdx + 1}幕 · ${esc(short(shortDate(cn.date), 13))}</text>
          <text x="12" y="38" font-size="12" font-weight="700" fill="var(--ink)">${esc(short(cn.title, 11))}</text>
        </g>`;
      }).join("")}
      ${continuePills.map(cp => {
        const col = strokeOf[cp.theme] || "#d6b77c";
        return `<g class="pano-node" data-act="if-continue" data-id="${esc(cp.branchId)}|5" role="button" tabindex="0" transform="translate(${cp.x} ${cp.y})">
          <title>续写此分支后续 5 年详史</title>
          <rect width="58" height="26" rx="13" fill="var(--stage)" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="29" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">+ 续写</text>
        </g>`;
      }).join("")}
    </svg>`;
  }

  // ===== v5.2.0 未来互动星轨图 SVG（双端自动横/竖布局：现世锚点 ↔ 未来/过去敌友中立节点 + 隔空/代理/降临/反噬虚海通道）=====
  function renderTemporalOrbitSvg(world, opts = {}) {
    const figures = (world?.temporalAdversaries || []).filter(a => a && a.status === "active").slice(0, 4);
    const vertical = opts.orientation === "vertical";
    const selectedId = opts.selectedId || figures[0]?.id || "";
    const short = (s, n) => { const str = String(s || "").trim(); return str.length > n ? str.slice(0, n - 1) + "…" : str; };
    const stanceCol = { hostile: "#e26d6b", ally: "#8fcdbb", neutral: "#c4b2d9" };
    const stanceBg = { hostile: "rgba(226,109,107,.16)", ally: "rgba(143,205,187,.16)", neutral: "rgba(196,178,217,.16)" };
    const stanceLbl = { hostile: "敌对", ally: "友军", neutral: "中立" };
    const modeMeta = {
      remote: { label: "本时代观测", stroke: "#8aa0b8", dash: "2 5", width: 1.5, tag: "观测中" },
      echo: { label: "隔空回响", stroke: "#6eb8f5", dash: "6 4", width: 2.1, tag: "信物/传讯" },
      proxy: { label: "隔空代理", stroke: "#e8be6b", dash: "8 3 2 3", width: 2.2, tag: "暗线代理" },
      manifest: { label: "实体降临", stroke: "#e26d6b", dash: "", width: 2.8, tag: "已降临现世" }
    };

    const presentYear = world?.currentDateLabel || `复兴纪元 ${world?.currentYear || 488} 年`;
    const presentLoc = world?.currentLocation || "阿斯塔利亚";
    const W = vertical ? 360 : 760;
    const H = vertical ? (figures.length ? 166 + figures.length * 144 : 210) : 284;

    if (!figures.length) {
      return `<svg class="pano-svg fit" width="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="未来互动星轨图">
        <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="10" fill="var(--stage)" stroke="var(--line)" stroke-dasharray="4 4"/>
        <circle cx="${W / 2}" cy="${H / 2 - 14}" r="30" fill="rgba(214,183,124,.12)" stroke="#d6b77c" stroke-width="1.6"/>
        <text x="${W / 2}" y="${H / 2 - 16}" text-anchor="middle" font-size="13" font-weight="700" fill="#d6b77c">现世锚点</text>
        <text x="${W / 2}" y="${H / 2 + 2}" text-anchor="middle" font-size="10.5" fill="var(--soft)">${esc(short(presentYear, 16))}</text>
        <text x="${W / 2}" y="${H / 2 + 44}" text-anchor="middle" font-size="12.5" fill="var(--ink)">当前虚海平静（0 / 2 活跃时空变量任务）</text>
        <text x="${W / 2}" y="${H / 2 + 65}" text-anchor="middle" font-size="11" fill="var(--faint)">可从下方引入敌对来客、跨时代友军或摇摆观察者，无需肉身降临即可隔空互动</text>
      </svg>`;
    }

    const pBox = vertical
      ? { x: 24, y: 18, w: W - 48, h: 74 }
      : { x: 24, y: Math.round(H / 2 - 58), w: 204, h: 116 };

    const cards = figures.map((f, idx) => {
      const stance = stanceCol[f.stance] ? f.stance : "hostile";
      const mode = modeMeta[f.presenceMode] ? f.presenceMode : "echo";
      const q = f.quest || { stage: 1, clueProgress: 0, enemyBase: 80, allySupport: 0, dispatches: [] };
      const hasBacklash = (q.dispatches || []).some(d => d.dir === "backlash");
      const box = vertical
        ? { x: 24, y: 146 + idx * 142, w: W - 48, h: 114 }
        : { x: 468, y: figures.length === 1 ? Math.round(H / 2 - 62) : (22 + idx * 130), w: 268, h: 116 };
      return { f, stance, mode, q, hasBacklash, box, idx };
    });

    const linesSvg = [];
    for (const item of cards) {
      const { f, stance, mode, hasBacklash, box } = item;
      const m = modeMeta[mode];
      const strokeColor = mode === "manifest" ? stanceCol[stance] : m.stroke;
      let dPath = "", lx = 0, ly = 0;
      if (vertical) {
        const sx = pBox.x + pBox.w / 2, sy = pBox.y + pBox.h;
        const tx = box.x + box.w / 2, ty = box.y;
        const cy = (sy + ty) / 2;
        dPath = `M${sx} ${sy} C${sx} ${cy}, ${tx} ${cy}, ${tx} ${ty}`;
        lx = tx; ly = ty - 14;
      } else {
        const sx = pBox.x + pBox.w, sy = pBox.y + pBox.h / 2;
        const tx = box.x, ty = box.y + box.h / 2;
        const mx = (sx + tx) / 2;
        dPath = `M${sx} ${sy} C${mx} ${sy}, ${mx} ${ty}, ${tx} ${ty}`;
        lx = mx; ly = (sy + ty) / 2 - 8;
      }
      linesSvg.push(`<g data-act="select-temporal" data-id="${esc(f.id)}" role="button" tabindex="0" style="cursor:pointer">
        <path d="${dPath}" fill="none" stroke="${strokeColor}" stroke-width="${m.width}" stroke-dasharray="${m.dash}" opacity=".9"/>
        ${hasBacklash ? `<path d="${dPath}" fill="none" stroke="#f0c975" stroke-width="1.3" stroke-dasharray="3 6" opacity=".85"/>` : ""}
        <rect x="${lx - 48}" y="${ly - 11}" width="96" height="19" rx="9" fill="var(--base)" stroke="${strokeColor}" stroke-width="1"/>
        <text x="${lx}" y="${ly + 2}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${strokeColor}">${esc(m.tag)}${hasBacklash ? "·反噬" : ""}</text>
      </g>`);
    }

    // 彼岸内部牵制连线（友军 ↔ 敌对）
    if (cards.length >= 2) {
      const a = cards[0], b = cards[1];
      const linked = a.f.counterTargetId === b.f.id || b.f.counterTargetId === a.f.id || (a.stance !== b.stance && (a.stance === "ally" || b.stance === "ally"));
      if (linked) {
        const dPeer = vertical
          ? `M${a.box.x + a.box.w - 28} ${a.box.y + a.box.h} L${b.box.x + b.box.w - 28} ${b.box.y}`
          : `M${a.box.x + a.box.w / 2} ${a.box.y + a.box.h} L${b.box.x + b.box.w / 2} ${b.box.y}`;
        const px = vertical ? a.box.x + a.box.w - 78 : a.box.x + a.box.w / 2;
        const py = vertical ? (a.box.y + a.box.h + b.box.y) / 2 + 4 : (a.box.y + a.box.h + b.box.y) / 2 + 4;
        linesSvg.push(`<g pointer-events="none">
          <path d="${dPeer}" fill="none" stroke="#8fcdbb" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="${px}" y="${py}" text-anchor="middle" font-size="10" font-weight="700" fill="#8fcdbb">彼岸互相牵制</text>
        </g>`);
      }
    }

    const presentNode = `<g>
      <rect x="${pBox.x}" y="${pBox.y}" width="${pBox.w}" height="${pBox.h}" rx="10" fill="var(--stage)" stroke="#d6b77c" stroke-width="2"/>
      <rect x="${pBox.x}" y="${pBox.y}" width="${pBox.w}" height="${pBox.h}" rx="10" fill="rgba(214,183,124,.1)"/>
      <text x="${pBox.x + 14}" y="${pBox.y + 22}" font-size="11" font-weight="700" fill="#d6b77c" letter-spacing="1">现世核心锚点 · MVU 同步</text>
      <text x="${pBox.x + 14}" y="${pBox.y + 44}" font-size="14" font-weight="700" fill="var(--ink)">${esc(short(world?.currentEraName || "复兴纪元", 12))}</text>
      <text x="${pBox.x + 14}" y="${pBox.y + 62}" font-size="11" fill="var(--soft)">${esc(short(presentYear, 18))} · ${esc(short(presentLoc, 10))}</text>
      ${!vertical ? `<text x="${pBox.x + 14}" y="${pBox.y + 88}" font-size="10.5" fill="var(--faint)">并发时空变量任务：${figures.length} / 2</text>
      <text x="${pBox.x + 14}" y="${pBox.y + 104}" font-size="10.5" fill="#8fcdbb">现世改制/易主将实时反噬敌方</text>` : ""}
    </g>`;

    const figNodes = cards.map(({ f, stance, mode, q, box }) => {
      const col = stanceCol[stance];
      const bg = stanceBg[stance];
      const isSel = f.id === selectedId;
      const metricLabel = stance === "hostile" ? `根基 ${q.enemyBase}%` : `协力 ${q.allySupport}%`;
      const metricVal = stance === "hostile" ? q.enemyBase : q.allySupport;
      const barW = Math.max(8, Math.round((box.w - 32) * (Math.max(0, Math.min(100, metricVal)) / 100)));
      return `<g class="pano-node" data-act="select-temporal" data-id="${esc(f.id)}" role="button" tabindex="0" transform="translate(${box.x} ${box.y})">
        <title>${esc(f.name)}（${esc(stanceLbl[stance])} · ${esc(modeMeta[mode].label)} · 第${q.stage}/4幕）</title>
        <rect width="${box.w}" height="${box.h}" rx="9" fill="var(--stage)" stroke="${col}" stroke-width="${isSel ? 2.6 : 1.5}"/>
        <rect width="${box.w}" height="${box.h}" rx="9" fill="${bg}"/>
        <rect width="5" height="${box.h}" rx="2" fill="${col}"/>
        <text x="15" y="21" font-size="10.5" font-weight="700" fill="${col}">${esc(f.origin === "past" ? "过去" : "未来")} · ${esc(stanceLbl[stance])} · ${esc(modeMeta[mode].label)} · 第${q.stage}/4幕</text>
        <text x="15" y="43" font-size="14" font-weight="700" fill="var(--ink)">${esc(short(f.name, 14))}</text>
        <text x="15" y="61" font-size="11" fill="var(--soft)">${esc(short(f.originDateLabel, 16))} → ${esc(short(f.targetCityName, 10))}</text>
        <text x="15" y="80" font-size="10.5" fill="var(--faint)">线索 ${q.clueProgress}% · ${esc(metricLabel)} · ${esc(short(q.stageTitle, 9))}</text>
        <rect x="15" y="90" width="${box.w - 32}" height="7" rx="3.5" fill="rgba(255,255,255,.12)"/>
        <rect x="15" y="90" width="${barW}" height="7" rx="3.5" fill="${col}"/>
      </g>`;
    }).join("");

    return `<svg class="pano-svg fit" width="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="未来互动星轨图">
      <g pointer-events="none" opacity=".25">
        ${series(28, i => `<circle cx="${(i * 173 + 19) % (W - 12)}" cy="${(i * 97 + 13) % (H - 12)}" r="${i % 4 ? 0.9 : 1.5}" fill="#d6b77c"/>`)}
      </g>
      ${linesSvg.join("")}
      ${presentNode}
      ${figNodes}
    </svg>`;
  }

  return { esc, icon, crest, dial, rankCharacters, renderFactionConstellationSvg, renderLineageTreeSvg, renderChroniclePanoramaSvg, renderTemporalOrbitSvg, triggerShatterBurst };
})();
