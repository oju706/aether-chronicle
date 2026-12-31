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

  return { esc, icon, crest, dial, rankCharacters, renderFactionConstellationSvg, renderLineageTreeSvg, triggerShatterBurst };
})();
