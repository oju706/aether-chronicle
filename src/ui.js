// src/ui.js · 虚海纪年仪 v7.1.1
const AETHER_UI_MODULE = (() => {
  const ROOT_ID = "aether-chronicle-shadow-root";
  const BUTTON_NAME = "虚海纪年仪";
  const styles = `
    :host { all:initial; color-scheme:dark; }
    * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
    [hidden] { display:none!important }
    .root {
      --base:#090f1b; --stage:#101c2d; --lift:#152339; --ink:#f0e8d7; --soft:#b4bfce; --gold:#d6b77c;
      --faint:#93a2b6; --line:rgba(208,181,130,.29); --glint:rgba(221,194,144,.09);
      --jade:#8fcdbb; --violet:#c4b2d9; --red:#eda096; --wax:#873f39; --pressed:#101620;
      --mist:rgba(71,113,148,.18); --shade:rgba(2,7,16,.78); --paper:rgba(226,218,188,.018);
      --serif:"Noto Serif SC","Source Han Serif SC","Songti SC","STSong",SimSun,Georgia,serif;
      --mono:"SFMono-Regular",Consolas,"Liberation Mono",monospace;
      font:15px/1.65 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;
      text-align:left; color:var(--ink); font-weight:400; letter-spacing:.015em; overflow-wrap:anywhere;
      -webkit-text-size-adjust:100%; text-size-adjust:100%; color-scheme:dark;
    }
    .root.parchment {
      --base:#e8dcc1; --stage:#f5ebd4; --lift:#fcf4e1; --ink:#39271d; --soft:#614d38; --gold:#865821;
      --faint:#745f49; --line:rgba(118,79,29,.31); --glint:rgba(133,78,21,.08);
      --jade:#2a645c; --violet:#695579; --red:#98382c; --pressed:#fff7e7; --wax:#943b2b;
      --mist:rgba(186,140,70,.17); --shade:rgba(42,24,14,.62); --paper:rgba(124,81,25,.035); color-scheme:light;
    }
    h1,h2,h3,h4,p,pre,fieldset { margin:0; padding:0; border:0 }
    h1,h2,h3,h4,.serif { font-family:var(--serif); line-height:1.37; font-weight:600; letter-spacing:.045em }
    h1 { font-size:clamp(30px,3vw,47px); letter-spacing:.1em }
    h2 { font-size:24px } h3 { font-size:20px } h4 { font-size:17px }
    p { color:var(--soft); line-height:1.8 } small,.muted { color:var(--faint); font-size:13px }
    .rubric,.num { font:12px/1.45 var(--mono); letter-spacing:.145em; color:var(--gold) }
    .num { letter-spacing:.025em; font-variant-numeric:tabular-nums }
    svg { display:block; flex-shrink:0 } .sigil,.crest,.dial { color:var(--gold) }
    button,input,textarea,select { font:inherit; color:inherit; margin:0; min-width:0; border-radius:2px }
    button,summary,[data-act] { cursor:pointer; touch-action:manipulation }
    button { appearance:none; background:none; border:0; padding:0; text-align:inherit; letter-spacing:inherit }
    button:disabled { cursor:default; opacity:.56 }
    :focus-visible { outline:2px solid var(--gold); outline-offset:3px }
    .btn,.iconbtn,.row,.toolbar,.title,.brand,.link,.rail button,summary,.legend,.inline { display:flex; align-items:center; gap:10px }
    .row,.title,summary { justify-content:space-between }
    .toolbar,.inline { flex-wrap:wrap } .toolbar>* { flex:1 1 auto }
    .btn,.iconbtn,.link { min-height:44px; justify-content:center; font-size:14px; font-weight:550; transition:background .18s,color .18s,border-color .18s }
    .btn { padding:9px 16px; border:1px solid var(--line); background:var(--glint); color:var(--ink); gap:8px }
    .link { color:var(--gold); gap:6px } .iconbtn { width:44px; flex:none }
    .btn.primary { background:linear-gradient(108deg,#dabb7b,#eed5a1 53%,#c6a367); color:var(--pressed); border-color:var(--gold); box-shadow:inset 0 0 0 3px #35271726 }
    .parchment .btn.primary { background:linear-gradient(110deg,#793528,#a34735,#843828); border-color:var(--wax); box-shadow:inset 0 0 0 3px #f7d69730 }
    .danger,.danger .sigil { color:var(--red) } .primary .sigil,.selected .sigil { color:currentColor }
    .selected { color:var(--gold); border-color:var(--gold); background:var(--glint) }
    .btn:active,.link:active,.folio:active { transform:translateY(1px) }
    .launch { position:fixed; z-index:2147483600; bottom:32%; right:14px; width:48px; height:48px; display:grid; place-items:center; background:var(--stage); border:1px solid var(--gold); outline:1px solid var(--line); outline-offset:3px; border-radius:50%; box-shadow:0 4px 22px #0005 }
    .shell {
      position:fixed; inset:var(--viewport-top,0px) 0 auto; z-index:2147483645;
      height:100vh; height:var(--vh,100dvh); isolation:isolate; display:grid;
      grid-template:"bar bar" auto "rail folio" minmax(0,1fr) / 142px minmax(0,1fr);
      background:repeating-linear-gradient(117deg,transparent 0 4px,var(--paper) 4px 5px),radial-gradient(ellipse at 78% 0,var(--mist),transparent 65%),var(--base);
      overflow:hidden; overscroll-behavior:contain;
    }
    .bar { grid-area:bar; padding:calc(11px + env(safe-area-inset-top)) max(22px,env(safe-area-inset-right)) 11px max(26px,env(safe-area-inset-left)); border-bottom:1px solid var(--line); background:linear-gradient(100deg,var(--stage),transparent) }
    .brand { gap:14px } .brand b { font:600 22px/1.3 var(--serif); letter-spacing:.15em }
    .brand .rubric { display:block; font-size:11px; margin-top:3px; letter-spacing:.18em }
    .brand-title { display:flex; align-items:center; gap:8px; flex-wrap:nowrap }
    .ver-pill { display:inline-flex; align-items:center; padding:1px 6px; font:600 11px/1.35 var(--mono); color:var(--gold); border:1px solid var(--line); background:var(--base); letter-spacing:.04em; white-space:nowrap; flex-shrink:0 }
    .shell.safe-top .bar { padding-top:calc(36px + env(safe-area-inset-top)) }
    .sub-tabs { position:sticky; top:0; z-index:12; display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; padding:10px 0 12px; margin:-10px 0 18px; background:var(--base); border-bottom:1px solid var(--line) }
    .sub-tabs::-webkit-scrollbar { display:none }
    .sub-tab { flex:none; min-height:38px; padding:6px 14px; font:600 13.5px/1.3 var(--serif); color:var(--soft); border:1px solid var(--line); background:var(--stage); white-space:nowrap; transition:border-color .16s,color .16s,background-color .16s }
    .sub-tab.active { color:var(--pressed); background:var(--gold); border-color:var(--gold) }
    .parchment .sub-tab.active { color:#fff; background:var(--wax); border-color:var(--wax) }
    .kpi-strip { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin:14px 0 18px }
    .kpi-tile { display:flex; flex-direction:column; gap:3px; padding:11px 13px; border:1px solid var(--line); background:linear-gradient(115deg,var(--glint),transparent 70%),var(--stage) }
    .kpi-tile span { font-size:11.5px; color:var(--faint); letter-spacing:.06em }
    .kpi-tile b { font:600 19px/1.25 var(--mono); color:var(--gold) }
    .kpi-tile small { font-size:11.5px; color:var(--soft) }
    .rel-head { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; width:100% }
    .rel-name { font:600 17px/1.35 var(--serif); color:var(--ink); min-width:0; flex:1; word-break:break-word }
    .fav-badge { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; font:600 12px/1.35 var(--mono); border:1px solid var(--line); background:var(--base); white-space:nowrap; flex-shrink:0 }
    .fav-badge.hostile { color:#fca5a5; border-color:rgba(239,68,68,.55); background:rgba(127,29,29,.32) }
    .fav-badge.cold { color:#fdba74; border-color:rgba(249,115,22,.48); background:rgba(124,45,18,.26) }
    .fav-badge.neutral { color:var(--soft); border-color:var(--line); background:var(--base) }
    .fav-badge.warm { color:var(--jade); border-color:rgba(143,205,187,.5); background:rgba(42,100,92,.22) }
    .fav-badge.close,.fav-badge.devoted { color:#fde68a; border-color:rgba(214,183,124,.7); background:rgba(180,130,50,.24) }
    .parchment .fav-badge.hostile { color:#991b1b; background:rgba(239,68,68,.12) }
    .parchment .fav-badge.cold { color:#9a3412; background:rgba(249,115,22,.12) }
    .parchment .fav-badge.warm { color:#1f5d52; background:rgba(42,100,92,.12) }
    .parchment .fav-badge.close,.parchment .fav-badge.devoted { color:#7c4a12; background:rgba(180,130,50,.15) }
    .meta-row { display:flex; flex-wrap:wrap; gap:5px 6px; font-size:12px }
    .meta-chip { display:inline-flex; align-items:center; padding:2px 7px; border:1px solid var(--line); background:var(--base); color:var(--soft); line-height:1.35 }
    .meta-chip.present { color:var(--jade); border-color:rgba(143,205,187,.5) }
    .meta-chip.spirit { color:var(--violet); border-color:rgba(196,178,217,.5) }
    .meta-chip.mood { color:var(--gold) }
    .rel-profile { padding:7px 10px; border:1px solid var(--line); background:var(--base); font-size:12.5px; line-height:1.6; color:var(--soft) }
    .rel-foot { display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:8px; margin-top:auto; border-top:1px solid var(--line) }
    .rel-foot .link { min-height:34px; padding:4px 0; font-size:13px; white-space:nowrap }
    .stat-row-4 { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; width:100% }
    .stat-cell { display:flex; flex-direction:column; align-items:center; gap:2px; padding:5px 4px; border:1px solid var(--line); background:var(--base) }
    .stat-cell span { font-size:11px; color:var(--faint) }
    .stat-cell b { font:600 14px/1.2 var(--mono); color:var(--gold) }
    .hist-pill-bar { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 14px }
    .radar-card { display:flex; flex-direction:column; gap:10px; padding:16px 18px; margin:0 0 18px; border:1px solid var(--gold); border-left:4px solid var(--jade); background:linear-gradient(112deg,rgba(143,205,187,.12),transparent 62%),var(--stage) }
    .radar-head { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; flex-wrap:wrap }
    .radar-head h3 { font-size:19px; color:var(--ink) }
    .radar-metrics { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px }
    .set-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr)); gap:13px; margin:10px 0 22px }
    .set-card { display:flex; flex-direction:column; gap:8px; padding:15px 16px; border:1px solid var(--line); border-top:2px solid var(--gold); background:linear-gradient(112deg,var(--glint),transparent 65%),var(--stage); text-align:left; transition:border-color .16s,background-color .16s }
    .set-card:hover { border-color:var(--gold); background-color:var(--lift) }
    .set-card.active-loc { border-color:var(--jade); border-top-color:var(--jade); box-shadow:0 0 0 1px rgba(143,205,187,.45) }
    .set-top { display:flex; align-items:flex-start; justify-content:space-between; gap:8px }
    .set-top b { font:600 16.5px/1.35 var(--serif); color:var(--ink) }
    .set-kind { padding:2px 7px; font-size:11px; border:1px solid var(--line); background:var(--base); color:var(--gold); white-space:nowrap; flex-shrink:0 }
    .st-legend { display:flex; flex-wrap:wrap; gap:10px 14px; padding:10px 14px; margin:0 0 16px; border:1px solid var(--line); background:var(--stage); font-size:12px; color:var(--soft) }
    .st-dot { display:inline-block; width:9px; height:9px; border-radius:2px; transform:rotate(45deg); margin-right:6px; vertical-align:middle }
    .st-dot.canon { background:var(--base); border:1.5px solid var(--gold) }
    .st-dot.nexus { background:var(--gold); box-shadow:0 0 8px var(--gold) }
    .st-dot.unlocked { background:var(--jade) }
    .st-dot.rewritten { background:#fbbf24; box-shadow:0 0 8px #fbbf24 }
    .st-dot.if { background:var(--violet) }
    .st-tree { display:flex; flex-direction:column; gap:0; margin:6px 0 24px }
    .st-tier { position:relative; display:flex; flex-direction:column; align-items:center }
    .st-connector { display:flex; flex-direction:column; align-items:center; width:100%; padding:2px 0 }
    .st-stem { width:2px; height:22px; background:linear-gradient(180deg,var(--gold),var(--line)) }
    .st-stem.player { background:linear-gradient(180deg,var(--gold),var(--jade)) }
    .st-branch-bar { width:min(74%,640px); height:12px; border-top:2px solid var(--line); border-left:2px solid var(--line); border-right:2px solid var(--line); border-radius:8px 8px 0 0 }
    .st-branch-bar.player { border-color:var(--jade) }
    .st-tier-head { display:inline-flex; align-items:center; gap:8px; padding:4px 12px; margin-bottom:10px; border:1px solid var(--line); background:var(--base); font:600 12px/1.35 var(--mono); color:var(--gold); letter-spacing:.08em }
    .st-tier-head.player { border-color:var(--jade); color:var(--jade) }
    .st-tier-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr)); gap:12px; width:100% }
    .st-tier-row.single { max-width:560px; grid-template-columns:1fr }
    .st-node-wrap { display:flex; flex-direction:column; gap:7px }
    .st-node { position:relative; display:flex; flex-direction:column; gap:6px; width:100%; padding:13px 15px; border:1px solid var(--line); border-left:3px solid var(--gold); background:linear-gradient(115deg,var(--glint),transparent 68%),var(--stage); text-align:left; transition:border-color .16s,transform .14s,background-color .16s }
    .st-node:hover { border-color:var(--gold); background-color:var(--lift) }
    .st-node.track-arcane { border-left-color:var(--violet) }
    .st-node.track-realm { border-left-color:#60a5fa }
    .st-node.track-shadow { border-left-color:var(--red) }
    .st-node.status-nexus { border-color:var(--gold); border-left-width:4px; box-shadow:0 0 18px rgba(214,183,124,.18) }
    .st-node.status-unlocked { border-color:rgba(143,205,187,.58); border-left:4px solid var(--jade) }
    .st-node.status-rewritten { border-color:var(--gold); border-left:4px solid var(--gold); background:linear-gradient(115deg,rgba(214,183,124,.15),transparent 68%),var(--stage) }
    .st-node-top { display:flex; align-items:center; justify-content:space-between; gap:8px }
    .st-status { padding:1px 7px; font-size:11px; border:1px solid var(--line); background:var(--base); color:var(--soft); white-space:nowrap; flex-shrink:0 }
    .st-status.nexus,.st-status.rewritten { color:var(--gold); border-color:var(--gold) }
    .st-status.unlocked { color:var(--jade); border-color:var(--jade) }
    .st-node h4 { font-size:15.5px; color:var(--ink); line-height:1.4 }
    .st-node p { font-size:12.5px; line-height:1.55; color:var(--soft) }
    .st-parents { font-size:11.5px; color:var(--faint) }
    .st-twigs { display:flex; flex-direction:column; gap:6px; margin-left:14px; padding-left:12px; border-left:2px dashed var(--violet) }
    .st-twig { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; padding:8px 11px; border:1px solid rgba(196,178,217,.45); background:linear-gradient(108deg,rgba(196,178,217,.11),transparent 70%),var(--base); text-align:left; font-size:12.5px; color:var(--ink) }
    .st-twig.future { border-color:rgba(143,205,187,.5); background:linear-gradient(108deg,rgba(143,205,187,.1),transparent 70%),var(--base) }
    .st-twig:hover { border-color:var(--gold) }
    .hist-compact-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 10px; padding:8px 12px; margin:0 0 10px; border:1px solid var(--line); background:var(--stage) }
    .hist-compact-bar .hist-meta { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; font-size:12px; color:var(--soft) }
    .hist-compact-bar .hist-meta b { color:var(--ink); font-size:13px }
    .hist-scope-row { display:flex; flex-wrap:wrap; gap:6px; margin:0 0 10px }
    .st-tree.compact { margin:2px 0 16px }
    .st-tree.compact .st-connector { padding:0 }
    .st-tree.compact .st-stem { height:10px }
    .st-tree.compact .st-branch-bar { height:7px }
    .st-tree.compact .st-tier-head { padding:2px 9px; margin-bottom:6px; font-size:11px }
    .st-tree.compact .st-tier-row { grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr)); gap:8px }
    .st-tree.compact .st-tier-row.single { max-width:520px }
    .st-tree.compact .st-node { padding:8px 11px; gap:3px }
    .st-tree.compact .st-node h4 { font-size:14px; line-height:1.3 }
    .st-tree.compact .st-node p { font-size:12px; line-height:1.42; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; margin:0 }
    .st-tree.compact .st-twig { padding:5px 9px; font-size:12px }
    .br-chronicle { display:flex; flex-direction:column; gap:10px; margin:8px 0 14px; padding-left:14px; border-left:2px solid rgba(214,183,124,.45) }
    .br-chapter { padding:10px 13px; border:1px solid var(--line); background:var(--stage); display:flex; flex-direction:column; gap:5px }
    .br-chapter .br-cause { padding:5px 8px; border-left:2px solid var(--jade); background:rgba(143,205,187,.08); font-size:12px; color:var(--soft); line-height:1.5 }
    .pano-wrap { border:1px solid var(--line); background:radial-gradient(circle at 20% 20%,rgba(214,183,124,.08),transparent 60%),var(--stage); padding:8px; overflow:auto; margin:4px 0 10px; border-radius:6px }
    .pano-wrap.fit { display:flex; align-items:flex-start; justify-content:center; overflow:auto; max-height:calc(var(--vh,720px) - 180px) }
    .pano-wrap.fit .pano-svg { width:100%; height:auto; display:block }
    .pano-wrap.fit .pano-svg:not(.vertical) { max-height:calc(var(--vh,720px) - 205px) }
    .pano-wrap.zoom { max-height:calc(var(--vh,720px) - 180px); -webkit-overflow-scrolling:touch }
    .pano-wrap.zoom .pano-svg { display:block }
    .pano-node { cursor:pointer; transition:filter .15s }
    .pano-node:hover { filter:brightness(1.18) }
    .pano-toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:6px 8px; margin:0 0 6px; border:1px solid var(--line); background:var(--stage); border-radius:6px }
    .pano-pill { appearance:none; display:inline-flex; align-items:center; gap:4px; padding:5px 9px; min-height:30px; border:1px solid var(--line); background:var(--base); color:var(--ink); font:600 12px/1.2 "PingFang SC","Microsoft YaHei",sans-serif; border-radius:5px; cursor:pointer; white-space:nowrap }
    .pano-pill.primary { border-color:var(--gold); color:var(--gold); background:rgba(214,183,124,.12) }
    .pano-pill:hover { border-color:var(--gold) }
    .pano-legend { display:flex; flex-wrap:wrap; gap:4px 10px; font-size:11px; color:var(--soft); padding:0 2px 4px; line-height:1.35 }
    .pano-legend i { display:inline-block; width:8px; height:8px; border-radius:2px; margin-right:4px; vertical-align:-1px }
    .dormant-box { max-width:560px; margin:48px auto; padding:26px 24px; border:1px solid var(--line); background:var(--stage); display:flex; flex-direction:column; gap:14px }
    .edition { font:13px/1.5 var(--serif); color:var(--gold); letter-spacing:.12em; padding-left:16px; border-left:1px solid var(--line) }
    .bar-tools { display:flex; align-items:center; gap:8px } .bar .btn { margin-right:4px }
    .close-pill { display:inline-flex; align-items:center; justify-content:center; gap:4px; min-height:36px; padding:5px 11px; border:1px solid rgba(237,160,150,.55); background:rgba(135,63,57,.28); color:var(--ink); font:600 13px/1.2 "PingFang SC","Microsoft YaHei",sans-serif; white-space:nowrap; flex-shrink:0 }
    .close-pill:hover { border-color:var(--red); background:rgba(135,63,57,.5); color:#fff }
    .parchment .close-pill { border-color:rgba(152,56,44,.5); background:rgba(152,56,44,.12); color:var(--red) }
    .rail { grid-area:rail; display:flex; flex-direction:column; justify-content:center; border-right:1px solid var(--line); background:linear-gradient(0deg,transparent,var(--glint),transparent); gap:8px; padding:12px 0 }
    .rail button { flex-direction:column; gap:7px; min-height:84px; justify-content:center; position:relative; color:var(--soft); font:600 14px/1.35 var(--serif) }
    .rail button[aria-current=page] { color:var(--gold); background:linear-gradient(90deg,transparent,var(--glint)); box-shadow:inset -2px 0 var(--gold) }
    .rail button:before,.rail button:after { content:""; height:1px; width:36%; background:linear-gradient(90deg,transparent,var(--line),transparent) }
    .rail button[aria-current=page]:after { background:linear-gradient(90deg,transparent,var(--gold),transparent) }
    .rail .sigil { color:inherit }
    main,.drawer,.tree-scroll,.packet { overscroll-behavior:contain; scrollbar-color:var(--line) transparent; scrollbar-width:thin; -webkit-overflow-scrolling:touch }
    main { grid-area:folio; overflow:auto; min-width:0; scroll-padding:24px }
    .page { max-width:1320px; margin:auto; padding:32px clamp(24px,4vw,68px) 80px }
    .title { margin:32px 0 18px; flex-wrap:wrap; column-gap:16px }
    .title:first-child { margin-top:0 }
    .title h2,.title h3 { display:flex; align-items:center; gap:10px }
    .divider { flex:1; min-width:18px; height:1px; position:relative; background:linear-gradient(90deg,var(--line),var(--line),transparent) }
    .divider:before { content:""; position:absolute; left:0; top:-2px; width:5px; height:5px; transform:rotate(45deg); background:var(--gold) }
    .era { display:grid; grid-template-columns:1fr auto; align-items:center; gap:24px; padding:0 4px 22px; border-bottom:1px solid var(--line) }
    .era h1 { margin:6px 0 8px } .era p { max-width:52em; font-family:var(--serif); font-size:17px }
    .era .rubric { display:flex; gap:14px; align-items:center; flex-wrap:wrap } .dial { width:112px; height:auto }
    .dial-value { fill:var(--ink); font-family:Georgia,serif }
    .stage,.portal,.welcome { position:relative; border-block:1px solid var(--line); background:radial-gradient(ellipse at 50% 50%,var(--mist),transparent 68%),linear-gradient(118deg,transparent 26%,var(--glint),transparent 78%),var(--stage) }
    .stage:before,.portal:before,.welcome:before { content:""; position:absolute; pointer-events:none; inset:6px; background:
      linear-gradient(var(--gold) 0 0) left top/20px 1px,linear-gradient(var(--gold) 0 0) left top/1px 20px,
      linear-gradient(var(--gold) 0 0) right bottom/20px 1px,linear-gradient(var(--gold) 0 0) right bottom/1px 20px,
      linear-gradient(var(--line) 0 0) right top/20px 1px,linear-gradient(var(--line) 0 0) right top/1px 20px,
      linear-gradient(var(--line) 0 0) left bottom/20px 1px,linear-gradient(var(--line) 0 0) left bottom/1px 20px;
      background-repeat:no-repeat }
    .welcome { display:grid; justify-items:center; text-align:center; padding:36px 22px; gap:12px; margin-bottom:30px }
    .welcome p { max-width:38em } .welcome .toolbar { margin-top:8px }
    .constellation { width:100%; max-width:1120px; margin:auto; color:var(--gold) }
    .constellation text,.lineage text { font-family:var(--serif); paint-order:stroke; stroke:var(--stage); stroke-linejoin:round; stroke-width:6px }
    .constellation text { fill:var(--ink); font-weight:600 }
    .constellation [data-act]:is(:hover,:focus) text,.lineage [data-act]:is(:hover,:focus) text { fill:var(--gold) }
    .constellation [data-act]:is(:hover,:focus) circle,.lineage [data-act]:is(:hover,:focus) path { stroke-width:2 }
    .legend { justify-content:center; flex-wrap:wrap; gap:20px; padding:4px 12px 16px; font-size:13px }
    .legend span,.badge { display:inline-flex; gap:6px; align-items:center }
    .legend span:before { content:""; width:23px; border-top:2px solid }
    .legend .embargo:before,.legend .war:before { border-top-style:dashed }
    .ally,.comrade,.bond,.good { color:var(--jade) } .embargo,.heir,.spouse,.oath { color:var(--gold) }
    .war,.rival,.vendetta,.schemer { color:var(--red) } .neutral,.blood { color:var(--faint) } .vassal,.mentor,.sovereign,.patron,.lover,.other { color:var(--violet) }
    .fig-chips { display:flex; flex-wrap:wrap; gap:6px; font-size:12px; color:var(--soft) }
    .fig-chip { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; border:1px solid var(--line); background:var(--glint); color:var(--ink) }
    .dip-board { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr)); gap:12px; margin-bottom:26px }
    .dip-row { display:flex; flex-direction:column; gap:7px; padding:14px 16px; border:1px solid var(--line); background:linear-gradient(108deg,var(--glint),transparent 65%),var(--stage); transition:border-color .18s,background-color .18s }
    .dip-row:hover { border-color:var(--gold); background-color:var(--lift) }
    .dip-pair { display:flex; align-items:center; gap:8px; flex-wrap:wrap; font:600 15px/1.4 var(--serif); color:var(--ink) }
    .dip-meta { display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px }
    .kin-tree { display:flex; flex-direction:column; gap:14px; margin:14px 0 22px }
    .clan-box { border:1px solid var(--line); background:linear-gradient(112deg,var(--glint),transparent 55%),var(--stage); padding:15px 16px }
    .clan-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding-bottom:10px; margin-bottom:10px; border-bottom:1px solid var(--line); font:600 16px/1.4 var(--serif); color:var(--gold) }
    .clan-list { display:flex; flex-direction:column; gap:10px; padding-left:14px; border-left:1px solid var(--line) }
    .kin-node { position:relative; display:flex; flex-direction:column; gap:5px; padding:11px 13px; border:1px solid var(--line); background:var(--base); text-align:left; width:100% }
    .kin-node:before { content:""; position:absolute; left:-15px; top:20px; width:14px; border-top:1px solid var(--line) }
    .kin-node:hover { border-color:var(--gold) }
    .kin-top { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap }
    .kin-top b { font:600 16px/1.35 var(--serif); color:var(--ink) }
    .kin-tags { display:flex; flex-wrap:wrap; gap:6px; font-size:12px }
    .kin-tag { padding:2px 8px; border:1px solid var(--line); background:var(--glint); white-space:nowrap; flex-shrink:0 }
    .sandbox-bar { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; padding:14px 16px; margin:14px 0; border:1px solid var(--line); background:var(--base) }
    .sandbox-box { display:flex; flex-direction:column; gap:5px }
    .sandbox-box b { font:600 16px/1.3 var(--mono); color:var(--gold) }
    .choice-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr)); gap:10px; margin:12px 0 }
    .choice-card { display:flex; flex-direction:column; gap:6px; padding:13px 15px; border:1px solid var(--line); background:var(--base); text-align:left; min-height:68px; transition:border-color .18s,background-color .18s }
    .choice-card:hover { border-color:var(--gold); background:var(--lift) }
    .choice-card b { font:600 15px/1.4 var(--serif); color:var(--ink) }
    .choice-card small { font-size:12px; color:var(--gold) }
    .choice-card.dark { border-left:2px solid var(--red) } .choice-card.hope { border-left:2px solid var(--jade) } .choice-card.chaos { border-left:2px solid var(--violet) }
    .relic-list { display:flex; flex-direction:column; gap:10px; margin:12px 0 }
    .relic-row { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:12px 14px; border:1px solid var(--line); background:var(--base) }
    .relic-row>div { flex:1 1 220px; min-width:0 }
    .relic-row b { display:block; font:600 15px/1.4 var(--serif); color:var(--ink) }
    .focus-bar { padding:8px 12px; border:1px solid var(--line); background:var(--base); font-size:12px; color:var(--jade) }
    .hint { margin:-10px 0 14px; font-size:13px; color:var(--faint); line-height:1.65 }
    .var-strip { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:14px 0 22px; padding:10px 14px; border:1px solid var(--line); background:var(--stage) }
    .var-chip { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border:1px solid var(--line); background:var(--base); font-size:12px; color:var(--jade) }
    .var-chip.off { color:var(--faint) }
    .quest-card { display:flex; flex-direction:column; gap:12px; padding:18px 20px; margin-bottom:16px; border:1px solid var(--gold); background:linear-gradient(112deg,var(--glint),transparent 60%),var(--stage) }
    .quest-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap }
    .quest-head h3 { font-size:19px; color:var(--ink) }
    .stage-rail { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr)); gap:8px }
    .stage-step { padding:10px 12px; border:1px solid var(--line); background:var(--base); font-size:13px }
    .stage-step.now { border-color:var(--gold); background:var(--lift) }
    .stage-step.done { border-color:var(--jade); opacity:.78 }
    .stage-step b { display:block; font:600 14px/1.4 var(--serif); color:var(--ink); margin-bottom:3px }
    .char-pills { display:flex; flex-wrap:wrap; gap:8px; margin:10px 0 14px }
    .char-pill { padding:7px 13px; border:1px solid var(--line); background:var(--stage); font-size:13px; color:var(--soft); min-height:38px }
    .char-pill.selected { border-color:var(--gold); color:var(--gold); background:var(--lift) }
    .idea-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr)); gap:12px; margin:10px 0 14px }
    .idea-card { display:flex; flex-direction:column; gap:6px; padding:15px 16px; border:1px solid var(--line); background:linear-gradient(115deg,var(--glint),transparent 65%),var(--stage); text-align:left; min-height:92px; transition:border-color .18s,background-color .18s }
    .idea-card:hover { border-color:var(--gold); background-color:var(--lift) }
    .idea-card b { font:600 16px/1.4 var(--serif); color:var(--ink) }
    .idea-card small { font-size:13px; color:var(--soft); line-height:1.55 }
    .act-list { display:flex; flex-direction:column; gap:8px; margin:12px 0 }
    .act-row { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:12px 14px; border:1px solid var(--line); background:var(--base) }
    .act-row>div { flex:1 1 220px; min-width:0 }
    .act-row b { display:block; font:600 15px/1.4 var(--serif); color:var(--ink) }
    .act-row small { display:block; margin-top:2px; font-size:12px; color:var(--faint); line-height:1.55 }
    .act-row .btn { flex:none; min-height:40px; padding:7px 14px }
    .auto-banner { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:12px 16px; margin-bottom:20px; border:1px solid var(--line); border-left:3px solid var(--jade); background:var(--stage) }
    .auto-banner>div { flex:1 1 240px; min-width:0 }
    .auto-banner b { display:block; font-size:14px; color:var(--jade) }
    .aftermath-note { margin-top:8px; padding:6px 10px; border-left:2px solid var(--line); font-size:13px; color:var(--faint); background:var(--glint) }
    .wt-tree { position:relative; padding:12px 0 12px 26px; margin:14px 0 22px }
    .wt-tree:before { content:""; position:absolute; left:10px; top:14px; bottom:14px; width:2px; background:linear-gradient(180deg,var(--gold),var(--jade),var(--violet)) }
    .wt-trunk { position:relative; margin-bottom:14px }
    .wt-trunk:before { content:""; position:absolute; left:-21px; top:13px; width:12px; height:12px; border-radius:50%; background:var(--base); border:2px solid var(--gold); box-shadow:0 0 0 3px var(--glint) }
    .wt-trunk.now:before { background:var(--gold) }
    .wt-anchor { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; padding:8px 12px; border:1px solid var(--line); background:var(--stage); font-size:13px }
    .wt-anchor b { font:600 15px/1.35 var(--serif); color:var(--ink) }
    .wt-spurs { display:flex; flex-direction:column; gap:10px; margin:10px 0 0 16px; padding-left:18px; border-left:1px dashed var(--violet) }
    .wt-spur { position:relative; display:flex; flex-direction:column; gap:5px; width:100%; padding:13px 15px; border:1px solid var(--line); background:linear-gradient(112deg,rgba(196,178,217,.11),transparent 65%),var(--stage); text-align:left; transition:border-color .18s,background-color .18s }
    .wt-spur:before { content:""; position:absolute; left:-19px; top:22px; width:18px; height:14px; border-left:2px solid var(--violet); border-bottom:2px solid var(--violet); border-bottom-left-radius:10px }
    .wt-spur.future { background:linear-gradient(112deg,rgba(143,205,187,.12),transparent 65%),var(--stage) }
    .wt-spur.future:before { border-color:var(--jade) }
    .wt-spur.active { border-color:var(--gold); background-color:var(--lift); box-shadow:inset 3px 0 var(--gold) }
    .wt-spur:hover { border-color:var(--gold) }
    .wt-spur-top { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap }
    .wt-spur b { font:600 16px/1.35 var(--serif); color:var(--ink) }
    .mvu-card { display:flex; flex-direction:column; gap:8px; padding:12px 14px; border:1px solid var(--line); border-left:3px solid var(--jade); background:var(--base) }
    .mvu-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px 12px; font-size:13px }
    .dip-rich-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr)); gap:14px; margin-bottom:24px }
    .dip-card { display:flex; flex-direction:column; gap:8px; padding:16px 18px; border:1px solid var(--line); border-top:3px solid var(--gold); background:linear-gradient(112deg,var(--glint),transparent 62%),var(--stage) }
    .dip-card.ally { border-top-color:var(--jade) } .dip-card.war,.dip-card.embargo { border-top-color:var(--red) } .dip-card.neutral { border-top-color:var(--faint) }
    .dip-card-head { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap }
    .dip-card-pair { font:600 16px/1.35 var(--serif); color:var(--ink) }
    .dip-sub { font-size:13px; color:var(--soft); line-height:1.65 }
    .dip-secret { padding:7px 10px; border-left:2px solid var(--violet); background:var(--base); font-size:12px; color:var(--soft); line-height:1.6 }
    .story-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr)); gap:14px; margin-bottom:24px }
    .story-card { display:flex; flex-direction:column; gap:8px; padding:16px 18px; border:1px solid var(--line); background:linear-gradient(112deg,var(--glint),transparent 60%),var(--stage) }
    .story-card h4 { font-size:17px; color:var(--ink) }
    .story-card p { font-size:14px; line-height:1.75 }
    .rel-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr)); gap:14px; margin:12px 0 24px }
    .rel-card { display:flex; flex-direction:column; gap:9px; padding:16px 17px; border:1px solid var(--line); background:linear-gradient(110deg,var(--glint),transparent 60%),var(--stage) }
    .rel-sides { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
    .rel-side { padding:8px 10px; border:1px solid var(--line); background:var(--base); font-size:12px; line-height:1.55; color:var(--soft) }
    .rel-side b { display:block; margin-bottom:3px; color:var(--gold); font-size:12px }
    .uc-card { display:flex; flex-direction:column; gap:8px; padding:15px 17px; border:1px solid var(--line); border-left:3px solid var(--violet); background:var(--stage); margin-bottom:12px }
    .uc-card h4 { font-size:16px; color:var(--ink) }
    .wb-box { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr)); gap:10px; margin:12px 0 }
    .wb-cell { padding:12px 14px; border:1px solid var(--line); background:var(--base); font-size:13px; line-height:1.65; color:var(--soft) }
    .wb-cell b { display:block; margin-bottom:4px; color:var(--gold); font-size:12px; letter-spacing:.08em }
    .vignette { margin:12px 0; padding:15px 18px; border:1px solid var(--line); border-left:3px solid var(--gold); background:linear-gradient(108deg,var(--glint),transparent 70%),var(--base); font:15px/1.85 var(--serif); color:var(--ink) }
    .wt-children { margin:8px 0 0 18px; padding-left:16px; border-left:1px dotted var(--gold); display:flex; flex-direction:column; gap:8px }
    .lore-box { margin-bottom:8px; padding:7px 11px; border-left:2px solid var(--gold); background:var(--base); font-size:13px; color:var(--soft) }
    .pd-bar { display:flex; width:100%; height:9px; border-radius:2px; overflow:hidden; background:var(--base); border:1px solid var(--line); gap:1px }
    .pd-bar i { display:block; height:100%; min-width:3px }
    .pd-list { display:flex; flex-direction:column; gap:6px; margin-top:8px }
    .pd-item { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; padding:7px 10px; border:1px solid var(--line); background:var(--base); font-size:12px }
    .pd-dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:middle; flex:none }
    .leader-line { font-size:12px; color:var(--gold); line-height:1.5 }
    .pov-banner { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:12px 15px; margin:4px 0 12px; border:1px solid var(--gold); background:linear-gradient(108deg,var(--glint),transparent 70%),var(--stage) }
    .pov-banner b { font:600 16px/1.35 var(--serif); color:var(--gold) }
    .pov-quote { padding:10px 12px; border-left:3px solid var(--gold); background:var(--base); font-size:13px; line-height:1.65; color:var(--ink) }
    .pov-reply { padding:7px 10px; border-left:2px solid var(--line); background:var(--glint); font-size:12px; line-height:1.55; color:var(--soft) }
    .mini-timeline { display:flex; flex-direction:column; gap:8px; padding-left:14px; border-left:2px solid var(--gold) }
  .fallen-shelf { margin-top:22px; border:1px solid #89664b; border-radius:12px; background:#2a211e; color:#e4c6a5; padding:12px }
  .fallen-shelf summary { color:#dfb083; cursor:pointer; font-weight:650 }
  .fallen-shelf .folio { background:#342822; border:1px solid #775437; color:#f0d6b6; gap:8px }
  .fallen-shelf .folio small { color:#d0b396 }
  .fallen-mark { display:inline-block; padding:4px 10px; font-size:13px; line-height:1.6; color:#ebc698; background:#392b22; border:1px solid #996e4a; border-radius:8px; overflow-wrap:anywhere }
  .living-lore { padding:14px 16px; border-left:3px solid var(--gold); background:var(--base); white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.8 }
  .living-lore b { display:block; margin-bottom:5px; color:var(--gold) }
  .purge-button { white-space:normal; height:auto; line-height:1.5; padding:11px; width:100% }
  .archive-check { display:flex; align-items:center; gap:8px; line-height:1.6 }
  .archive-check input { width:18px; height:18px; flex:none }
    .mini-tl-item { position:relative; white-space:pre-wrap; overflow-wrap:anywhere; padding:7px 10px; border:1px solid var(--line); background:var(--base); font-size:13px; line-height:1.6; color:var(--soft) }
    .mini-tl-item:before { content:""; position:absolute; left:-20px; top:13px; width:8px; height:8px; border-radius:50%; background:var(--gold) }
    .gen-banner { padding:16px 18px; margin:8px 0 14px; border:1px solid var(--gold); border-top:3px solid var(--gold); background:linear-gradient(112deg,var(--glint),transparent 65%),var(--stage); display:flex; flex-direction:column; gap:8px }
    .gen-banner h3 { margin:0; font:600 20px/1.35 var(--serif); color:var(--gold) }
    .gen-motto { font:italic 14px/1.6 var(--serif); color:var(--ink); padding-left:10px; border-left:2px solid var(--gold) }
    .gen-links-box { padding:12px 14px; margin:0 0 16px; border:1px solid var(--line); background:var(--base) }
    .gen-links-root { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border:1px solid var(--gold); background:var(--stage); font:600 13px/1.3 var(--serif); color:var(--gold); margin-bottom:8px }
    .gen-links-tree { display:flex; flex-direction:column; gap:8px; margin-left:12px; padding-left:14px; border-left:2px solid var(--gold) }
    .gen-link-branch { position:relative; padding:10px 12px; border:1px solid var(--line); border-left-width:3px; background:var(--stage); display:flex; flex-direction:column; gap:5px }
    .gen-link-branch:before { content:""; position:absolute; left:-16px; top:16px; width:14px; border-top:2px solid var(--gold) }
    .gen-link-branch.gold { border-left-color:var(--gold) } .gen-link-branch.jade { border-left-color:var(--jade) } .gen-link-branch.violet { border-left-color:var(--violet) } .gen-link-branch.blue { border-left-color:#60a5fa } .gen-link-branch.red { border-left-color:var(--red) }
    .gen-tag { display:inline-flex; align-items:center; padding:2px 7px; font-size:11px; border:1px solid var(--line); background:var(--base); color:var(--gold) }
    .gen-tag.jade { color:var(--jade); border-color:var(--jade) } .gen-tag.violet { color:var(--violet); border-color:var(--violet) } .gen-tag.red { color:var(--red); border-color:var(--red) } .gen-tag.blue { color:#60a5fa; border-color:#60a5fa }
    .gen-tree { display:flex; flex-direction:column; gap:10px; padding-left:18px; margin:10px 0 14px; border-left:2px solid var(--gold) }
    .gen-node { position:relative; padding:12px 14px; border:1px solid var(--line); background:var(--stage); display:flex; flex-direction:column; gap:5px }
    .gen-node:before { content:""; position:absolute; left:-25px; top:16px; width:11px; height:11px; transform:rotate(45deg); background:var(--base); border:1.5px solid var(--gold) }
    .gen-node.current { border-color:var(--gold); box-shadow:inset 3px 0 var(--gold); background:linear-gradient(110deg,var(--glint),transparent 70%),var(--stage) }
    .gen-node.current:before { background:var(--gold) }
    .gen-branch { font-size:12px; color:var(--soft); padding:4px 8px; margin-left:8px; border-left:2px dashed var(--line); background:var(--base); line-height:1.55 }
    .gen-cross-jump { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; padding:6px 10px; margin-top:4px; border:1px solid var(--line); border-left:3px solid var(--violet); background:var(--base); font-size:12px; color:var(--ink) }
    .tamper-alert { display:flex; flex-direction:column; gap:10px; padding:16px 18px; margin:0 0 16px; border:1px solid var(--red); border-left:4px solid var(--red); background:linear-gradient(112deg,rgba(237,160,150,.14),transparent 65%),var(--stage) }
    .tamper-alert h3 { margin:0; font:600 18px/1.35 var(--serif); color:var(--ink) }
    .tamper-meter { display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--soft) }
    .tamper-meter .meter { height:6px; border-radius:2px }
    .tamper-meter .meter i { background:linear-gradient(90deg,var(--gold),var(--red)) }
    .tamper-meta { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr)); gap:8px }
    .tamper-box { padding:9px 11px; border:1px solid var(--line); background:var(--base); font-size:12.5px; line-height:1.6; color:var(--soft) }
    .tamper-box b { display:block; margin-bottom:2px; color:var(--gold); font-size:12px }
    .sing-card { display:flex; flex-direction:column; gap:10px; padding:16px 18px; margin:0 0 18px; border:1px solid #4a6fa5; border-left:4px solid #4a6fa5; background:linear-gradient(112deg,rgba(74,111,165,.16),transparent 65%),var(--stage) }
    .sing-card.idle { border-color:var(--line); border-left-color:#4a6fa5; background:linear-gradient(112deg,rgba(74,111,165,.09),transparent 65%),var(--stage) }
    .parchment .sing-card { border-color:#4a6fa5; background:linear-gradient(112deg,rgba(74,111,165,.1),transparent 65%),var(--stage) }
    .sing-card h3 { margin:0; font:600 18px/1.35 var(--serif); color:var(--ink) }
    .sing-meter { display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--soft) }
    .sing-meter .meter { height:6px; border-radius:2px }
    .sing-meter .meter i { background:linear-gradient(90deg,#60a5fa,#4a6fa5) }
    .sing-badge { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; font:600 12px/1.35 var(--mono); border:1px solid rgba(96,165,250,.55); background:rgba(74,111,165,.22); color:#93c5fd; white-space:nowrap; flex-shrink:0 }
    .parchment .sing-badge { color:#264673; border-color:rgba(74,111,165,.48); background:rgba(74,111,165,.12) }
    .sing-history { display:flex; flex-wrap:wrap; gap:6px; font-size:12px }
    .sing-hist-chip { display:inline-flex; align-items:center; gap:4px; padding:2px 8px; border:1px solid var(--line); background:var(--base); color:var(--soft) }
    .gen-act-btn { padding:2px 8px; min-height:26px; font-size:11.5px; border:1px solid var(--line); background:var(--base); color:var(--gold); border-radius:3px; white-space:nowrap }
    .gen-act-btn:hover { border-color:var(--gold); background:var(--lift) }
    .wt-fork-banner { display:flex; align-items:center; gap:8px; margin:8px 0 8px 4px; font-size:12px; color:var(--violet); font-weight:600 }
    .wt-fork-banner.future { color:var(--jade) } .wt-fork-banner.au { color:var(--gold) }
    .wt-origin { display:inline-flex; align-items:center; gap:5px; padding:2px 8px; border:1px solid var(--line); background:var(--base); font-size:11px; color:var(--violet); margin-bottom:4px; align-self:flex-start }
    .wt-origin.future { color:var(--jade) } .wt-origin.au { color:var(--gold) }
    .wt-spur { border-left-width:4px!important; border-left-color:var(--violet)!important }
    .wt-spur.future { border-left-color:var(--jade)!important }
    .wt-spur.au { border-left-color:var(--gold)!important }
    .wt-spur.active { box-shadow:0 0 0 1px var(--gold), inset 3px 0 var(--gold) }
    .rail-short { display:none }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr)); gap:18px }
    .folio { position:relative; display:flex; flex-direction:column; min-width:0; gap:14px; padding:21px; background:linear-gradient(112deg,var(--glint),transparent 55%),var(--stage); border-top:1px solid var(--line); transition:background-color .2s }
    .folio .row { width:100%; justify-content:flex-start; gap:12px } .folio .row>span { min-width:0; flex:1 } .folio .row>.sigil { margin-left:auto }
    .folio b { display:block; font-size:18px; letter-spacing:.025em; line-height:1.35 } .folio small { display:block; margin-top:3px }
    .stats { display:grid; grid-template-columns:repeat(2,1fr); gap:6px 16px; width:100% }
    .stat { display:flex; align-items:center; gap:8px; font-size:13px; color:var(--soft) }
    .meter { display:block; flex:1; height:3px; background:var(--line) } .meter i { display:block; height:100%; background:var(--gold) }
    .detail { font-size:15px; color:var(--soft) } .badges { display:flex; gap:8px 16px; flex-wrap:wrap; font-size:13px; margin-top:auto }
    .badge .sigil { color:inherit } .empty { padding:32px 12px; text-align:center; color:var(--soft); border-block:1px solid var(--line) }
    .portals { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:32px }
    .portal { display:flex; align-items:center; gap:18px; padding:30px 24px; min-height:135px }
    .portal:first-child { background:linear-gradient(115deg,#9673ca21,transparent 85%),var(--stage) }
    .portal b { display:block; font-size:clamp(18px,2vw,25px) } .portal .rubric { display:block; margin-top:7px }
    .portal>.sigil:last-child { margin-left:auto }
    .branch { margin-bottom:18px; padding:22px 26px }
    .branch .heading { width:100%; gap:14px } .heading b { display:block; font-size:23px; margin-top:4px }
    .branch p { margin-top:10px } .branch .toolbar { margin-top:17px; gap:18px; justify-content:flex-start }
    .branch .toolbar>* { flex:none } .branch .link { font-size:14px }
    .comparisons { margin:20px 0 0; border-top:1px solid var(--line); padding-top:6px }
    .pair { display:grid; grid-template-columns:1fr 24px 1fr; gap:15px; align-items:center; padding:15px 0; border-bottom:1px solid var(--line) }
    .pair b { display:block; font:600 17px/1.6 var(--serif) } .pair small { display:block }
    .pair .rubric { margin-bottom:6px; display:block }
    .turn { transform:rotate(90deg) }
    details { border-block:1px solid var(--line); margin-top:22px } details+details { margin-top:-1px }
    summary { list-style:none; min-height:58px; font:600 18px/1.45 var(--serif); padding-block:12px }
    summary::-webkit-details-marker { display:none } details[open]>summary>.sigil:last-child { transform:rotate(180deg) }
    details[open] { padding-bottom:20px }
    .planes { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:12px 24px; margin:16px 0 20px }
    .plane { padding:10px 0; border-top:1px solid var(--line) }
    .plane .meter { margin:8px 0 } .plane small { font-size:14px }
    .timeline { position:relative; padding-left:30px }
    .timeline:before { content:""; position:absolute; left:7px; top:9px; bottom:0; border-left:1px solid var(--line) }
    .record { padding:0 0 22px; margin-bottom:20px; border-bottom:1px solid var(--line); position:relative }
    .record:before { content:""; position:absolute; top:7px; left:-28px; width:9px; height:9px; transform:rotate(45deg); background:var(--base); border:1px solid var(--gold) }
    .record.written:before { background:var(--gold); outline:1px solid var(--line); outline-offset:3px }
    .record h3 { margin:8px 0 12px; font-size:22px }
    .record p { font:17px/1.9 var(--serif) }
    .record .inline { margin-top:10px; gap:6px 24px }
    .branch-mark { color:var(--violet); font-size:13px }
    .tree-scroll { overflow-x:auto; margin:16px 0 22px; padding:8px; background:linear-gradient(100deg,var(--glint),transparent),var(--stage) }
    .lineage { margin:auto; color:var(--gold); text-anchor:middle; max-width:none }
    .person { gap:8px } .person .detail { display:flex; align-items:center; flex-wrap:wrap; gap:6px } .person .detail .sigil { flex:none }
    .veil { position:absolute; inset:0; display:flex; justify-content:flex-end; z-index:30; background:var(--shade); backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px) }
    .drawer { position:relative; z-index:1; width:min(518px,100%); max-height:100%; overflow:auto; padding:0 30px calc(38px + env(safe-area-inset-bottom)); border-left:1px solid var(--line); background-color:var(--stage); opacity:1; box-shadow:-16px 0 65px rgba(0,0,0,.45); animation:enter .2s ease-out }
    .drawer-head { padding:calc(16px + env(safe-area-inset-top)) 0 14px; position:sticky; top:0; z-index:1; background:var(--stage); margin-bottom:20px; border-bottom:1px solid var(--line) }
    .drawer-head h2 { font-size:23px }
    .stack,form { display:flex; flex-direction:column; gap:16px }
    .drawer .title { margin:22px 0 2px }
    .drawer .title h3 { font-size:19px } .drawer .detail { line-height:1.9 }
    .drawer .toolbar { gap:8px }
    .drawer .toolbar .btn { padding:9px 11px }
    .drawer details { margin-top:6px }
    .drawer .row { gap:12px }
    .field { display:flex; flex-direction:column; gap:6px; font-size:14px; color:var(--soft) }
    input,textarea { display:block; width:100%; font-size:16px; padding:10px 12px; line-height:1.55; color:var(--ink); border:1px solid var(--line); background-color:var(--base); min-height:46px }
    select { display:inline-block; width:100%; font-size:16px; padding:10px 38px 10px 12px; line-height:1.55; color:var(--ink); border:1px solid var(--line); background-color:var(--base); min-height:46px; appearance:none; -webkit-appearance:none; overflow-wrap:normal; white-space:nowrap; text-overflow:ellipsis; cursor:pointer;
      background-image:linear-gradient(45deg,transparent 50%,var(--gold) 50%),linear-gradient(135deg,var(--gold) 50%,transparent 50%);
      background-position:calc(100% - 19px) 50%,calc(100% - 13px) 50%; background-size:6px 6px,6px 6px; background-repeat:no-repeat }
    select::picker-icon { display:none!important }
    option { color:var(--ink); background:var(--base) }
    input[type=range] { padding:0; min-height:36px; accent-color:var(--gold); cursor:pointer }
    .radio-options { margin:0; padding:0; border:0; min-width:0; display:grid; gap:6px }
    .radio-options legend { color:var(--soft); font-size:14px; margin-bottom:6px }
    .radio-options label { padding:9px 11px; display:flex; align-items:center; gap:10px; border:1px solid var(--line); cursor:pointer; line-height:1.55; font-size:14px }
    .radio-options label:has(:checked) { border-color:var(--gold); color:var(--gold) }
    .radio-options input { flex:0 0 17px; width:17px; min-height:0; height:17px; accent-color:var(--gold); margin:0 }
    textarea { min-height:110px; resize:vertical } input::placeholder,textarea::placeholder { color:var(--faint) }
    .two { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px }
    .packet,.diag,.inset { white-space:pre-wrap; overflow-wrap:anywhere; padding:14px 16px; font:14px/1.8 var(--mono); color:var(--soft); border-left:2px solid var(--gold); background:var(--glint) }
    .packet { max-height:340px; overflow:auto }
    .pills { display:flex; flex-wrap:wrap; gap:6px }
    .pills .btn { min-height:36px; padding:6px 10px; font-size:13px; flex:1 1 auto }
    .budget-bar { display:grid; grid-template-columns:1fr 94px; gap:10px; align-items:center }
    .budget-bar input[type=number] { min-height:40px; padding:6px 10px; font:14px/1.4 var(--mono); text-align:center }
    .source-pill { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border:1px solid var(--line); background:var(--glint); font-size:13px; color:var(--jade) }
    .diag:empty { display:none } .diag.ok { border-color:var(--jade); color:var(--jade) }
    .diag.error { border-color:var(--red); color:var(--red) }
    .toast,.busy { position:fixed; left:50%; transform:translateX(-50%); width:max-content; max-width:min(92%,640px); color:var(--ink); background:var(--lift); border:1px solid var(--gold); box-shadow:0 8px 36px #03061355; z-index:2147483647; padding:12px 21px; pointer-events:none; white-space:pre-line }
    .toast { bottom:calc(32px + env(safe-area-inset-bottom)); text-align:center }
    .busy { top:calc(20px + env(safe-area-inset-top)) }
    .api-hud { position:fixed; top:calc(12px + env(safe-area-inset-top)); left:50%; transform:translateX(-50%); z-index:2147483646; pointer-events:none; width:max-content; max-width:min(94vw,560px) }
    .api-pill { display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap; padding:7px 14px; border-radius:999px; border:1px solid var(--gold); background:var(--lift); color:var(--ink); box-shadow:0 6px 24px rgba(3,6,19,.48); font:12.5px/1.45 "PingFang SC","Microsoft YaHei",system-ui,sans-serif; text-align:left }
    .api-pill.has-retry { pointer-events:auto }
    .api-retry { padding:2px 9px; border-radius:999px; border:1px solid var(--gold); background:rgba(214,183,124,.18); color:var(--gold); font:600 12px/1.35 "PingFang SC","Microsoft YaHei",sans-serif; cursor:pointer; white-space:nowrap }
    .api-retry:hover { background:var(--gold); color:var(--pressed) }
    .api-pill.ok { border-color:var(--jade) }
    .api-pill.err { border-color:var(--red); color:var(--red) }
    .api-dot { width:8px; height:8px; border-radius:50%; flex:none; background:var(--gold) }
    .api-pill.loading .api-dot { animation:apiPulse 1.1s ease-in-out infinite }
    .api-pill.ok .api-dot { background:var(--jade) }
    .api-pill.err .api-dot { background:var(--red) }
    .launch.syncing { border-color:var(--jade); box-shadow:0 0 0 3px rgba(143,205,187,.28), 0 4px 22px #0005; animation:apiPulse 1.25s ease-in-out infinite }
    @keyframes apiPulse { 0%,100% { opacity:1; transform:scale(1) } 50% { opacity:.45; transform:scale(.82) } }
    .shards { position:fixed; z-index:2147483647; pointer-events:none }
    .shards i { position:absolute; width:8px; height:17px; background:var(--gold); clip-path:polygon(50% 0,100% 60%,45% 100%,0 50%); animation:burst .75s cubic-bezier(.12,.62,.45,1) both }
    .shards i:nth-child(3n) { background:var(--violet) }
    @keyframes burst { from { opacity:1; transform:scale(.7) } to { opacity:0; transform:translate(var(--x),var(--y)) rotate(var(--turn)) scale(.25) } }
    @keyframes enter { from { transform:translateX(18px) } }
    @media (hover:hover) {
      button:not(:disabled):is(.iconbtn,.btn,.link,.rail button):hover { color:var(--gold); background:var(--glint); border-color:var(--gold) }
      button:not(:disabled).primary:hover { color:var(--pressed); background:var(--gold) }
      .folio:hover,.portal:hover { background-color:var(--lift); border-color:var(--gold) }
    }
    @media (max-width:900px) {
      .shell { grid-template:"bar" auto "folio" minmax(0,1fr) "rail" auto / minmax(0,1fr) }
      .bar { padding:calc(24px + env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) 8px max(12px,env(safe-area-inset-left)) }
      .shell.safe-top .bar { padding-top:calc(48px + env(safe-area-inset-top)) }
      .bar-tools { gap:4px } .bar .btn { margin:0; border:none; background:none; font-size:13px; color:var(--gold); padding:6px 5px; gap:4px }
      .close-pill { min-height:34px; padding:4px 9px; font-size:12.5px }
      .brand { gap:6px } .brand b { font-size:17px; letter-spacing:.05em }
      .brand .rubric,.brand>.sigil,.wide,.diplomatic { display:none }
      .edition { padding-left:8px; font-size:12px; letter-spacing:.02em }
      .rail { position:relative; z-index:25; flex-direction:row; gap:0; padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); background:var(--stage); border:0; border-top:1px solid var(--line); box-shadow:0 -6px 20px rgba(0,0,0,.35) }
      .rail button { flex:1; min-height:60px; gap:3px; padding:6px 2px; font:500 12px/1.3 "PingFang SC","Microsoft YaHei",sans-serif }
      .rail-full { display:none } .rail-short { display:inline }
      .rail button .sigil { width:21px; height:21px }
      .rel-sides { grid-template-columns:1fr }
      .kpi-strip { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
      .wt-tree { padding:8px 0 8px 14px }
      .wt-tree:before { left:4px }
      .wt-trunk:before { left:-15px; width:10px; height:10px }
      .wt-spurs { margin:6px 0 0 0; padding-left:10px; border-left:2px solid var(--violet) }
      .wt-spur:before { display:none }
      .wt-children { margin:8px 0 0 8px; padding-left:10px; border-left:2px dashed var(--gold) }
      .rail button:before,.rail button:after { display:none }
      .rail button[aria-current=page] { box-shadow:inset 0 2px var(--gold); background:linear-gradient(0deg,transparent,var(--glint)) }
      .page { padding:16px max(14px,env(safe-area-inset-right)) calc(96px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left)) }
      .era { align-items:start; grid-template-columns:minmax(0,1fr) 87px; gap:5px 10px; padding:0 0 18px }
      .era>div { display:contents } .era .rubric { font-size:12px; gap:7px; grid-area:1/1; letter-spacing:.06em }
      .era h1 { grid-area:2/1; margin:0; font-size:29px } .era .dial { grid-area:1/2/3; width:86px }
      .era p { grid-area:3/1/4/3; font-size:16px; line-height:1.65 }
      .title { margin:22px 0 12px; gap:8px } .title h2 { font-size:21px } .title .link { font-size:14px }
      .welcome { gap:9px; padding:23px 18px; margin-bottom:20px } .welcome h1 { font-size:26px }
      .welcome .toolbar { width:min(100%,390px) }
      .grid { gap:14px } .folio { padding:18px; gap:12px } .folio b { font-size:19px }
      .portals { gap:12px; margin-bottom:22px } .portal { padding:20px 14px; gap:12px; min-height:105px }
      .portal>.sigil:first-child { width:36px; height:36px } .portal .rubric { font-size:12px }
      .branch { padding:18px; margin-bottom:14px } .branch .toolbar { gap:4px 13px }
      .branch .heading b { font-size:20px } .pair { gap:6px; grid-template-columns:1fr 18px 1fr }
      .pair b { font-size:16px } .pair small { font-size:14px }
      .timeline { padding-left:23px } .record:before { left:-21px } .record h3 { font-size:20px }
      .record .inline { gap:0 14px } .record .link { font-size:14px }
      .veil { align-items:flex-end; justify-content:center }
      .drawer { width:min(100%,650px); max-height:94%; border:1px solid var(--line); border-bottom:0; padding:0 max(19px,env(safe-area-inset-right)) calc(28px + env(safe-area-inset-bottom)) max(19px,env(safe-area-inset-left)) }
      .drawer-head { padding:9px 0; margin-bottom:17px } .drawer-head h2 { font-size:21px }
      .toast { top:calc(64px + env(safe-area-inset-top)); bottom:auto }
      @keyframes enter { from { transform:translateY(20px) } }
    }
    @media (max-width:600px) {
      .edition.live,.bar .ver-pill { display:none }
      .bar { gap:4px; padding-left:10px; padding-right:10px; max-width:100%; overflow:hidden }
      .brand { min-width:0; overflow:hidden } .brand b { font-size:16px; letter-spacing:.03em; white-space:nowrap }
      .bar-tools { gap:2px; flex-shrink:0 }
      .bar .iconbtn { width:34px; height:34px; min-width:34px; min-height:34px; padding:0 }
      .bar .btn { padding:4px 5px; font-size:12.5px; gap:3px }
      .close-pill { min-height:32px; padding:4px 8px; font-size:12px; gap:3px }
      .sub-tabs { gap:6px; flex-wrap:wrap } .sub-tab { padding:6px 9px; font-size:12.5px; min-height:34px }
      .portals { grid-template-columns:1fr } .portal { min-height:90px; padding:17px 18px }
      .pair { display:flex; flex-direction:column; align-items:flex-start; gap:10px }
      .pair>.sigil { display:none } .pair>div { width:100%; padding-left:12px; border-left:2px solid var(--line) }
      .pair>div.other { border-left-color:var(--violet) }
      .pair .rubric { margin-bottom:3px } .record .row { flex-wrap:wrap; gap:3px }
      .welcome .toolbar { flex-direction:column; align-items:stretch } .welcome .toolbar .btn { min-height:48px }
      .drawer .toolbar .btn { font-size:14px }
      details.advanced>summary { display:flex; align-items:center; gap:8px; min-height:44px; padding-block:8px; font-size:14px; line-height:1.5; white-space:normal }
      details.advanced>summary>span { flex:1; min-width:0; white-space:normal; word-break:break-word }
      .gen-extras { grid-template-columns:1fr }
    }
    @media (max-width:365px) { .bar .btn .sigil,.bar .edition.live { display:none } .bar .brand b { font-size:16px } .bar .btn { padding-inline:3px } .folio { padding:15px } .rail button { font-size:12px } }
    @media (max-height:510px) { .rail { gap:0 } .rail button { min-height:52px; gap:2px } .rail .sigil { width:20px; height:20px } .drawer { max-height:100% } }
    @media (prefers-reduced-motion:reduce) { * { animation:none!important; transition:none!important } .shards {display:none} }
    .front-grid,.rift-steps { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin:14px 0 24px }
    .front-grid .set-card { min-width:0; overflow-wrap:anywhere; text-align:left }
    .front-grid .scenario { gap:12px; border-top-color:var(--gold); padding:19px }
    .scenario h3 { display:flex; align-items:center; gap:8px; font-size:19px }
    .scenario .engage { margin-top:auto; color:var(--gold); display:flex; align-items:center; gap:4px; font-size:13px }
    .front-grid small,.rift-steps,.stances { line-height:1.55; font-size:13px }
    .radar-card.battle,.set-card.battle,.kin-node.battle { border-color:#d76260; box-shadow:inset 4px 0 #cc5250; background:linear-gradient(105deg,rgba(177,51,53,.22),var(--stage)) }
    .battle .set-kind,.battle .rubric { color:#ff9f99 }
    .parchment .battle .set-kind,.parchment .battle .rubric { color:#932f2e }
    .stances { display:flex; gap:6px; flex-wrap:wrap }
    .stances span { padding:4px 8px; background:var(--stage); border:1px solid var(--line) }
    .rift-steps { grid-template-columns:repeat(4,minmax(0,1fr)); margin:4px 0; gap:7px }
    .rift-steps span { padding:8px; color:var(--soft); border-top:3px solid var(--line); background:var(--stage) }
    .rift-steps .lit { color:var(--gold); border-color:var(--gold) }
    .rift-steps b { display:block; margin-bottom:5px }
    .paradox,.st-node.track-temporal { border-left:3px solid #ad92db }
    .advanced { margin:8px 0 14px }
    .advanced .toolbar { margin-top:10px }
    .advanced p { width:100%; margin:0 }
    .tactics button:disabled { opacity:.53; cursor:default }
    .adv-card { padding:16px 18px; border:1px solid rgba(173,146,219,.45); border-left:4px solid #ad92db; background:linear-gradient(135deg,rgba(104,76,158,.16),var(--stage)); display:flex; flex-direction:column; gap:10px; margin-bottom:14px }
    .adv-card.past { border-color:rgba(214,183,124,.5); border-left-color:var(--gold); background:linear-gradient(135deg,rgba(181,134,63,.16),var(--stage)) }
    .adv-card.future { border-color:rgba(130,178,232,.48); border-left-color:#74b3ee; background:linear-gradient(135deg,rgba(56,108,176,.16),var(--stage)) }
    .adv-dates { display:flex; flex-wrap:wrap; gap:6px 12px; font-size:12px; color:var(--gold) }
    .adv-compare { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px }
    .adv-box { padding:10px 12px; border:1px solid var(--line); background:rgba(7,11,20,.45); font-size:13px; line-height:1.65 }
    .parchment .adv-box { background:rgba(255,250,240,.65) }
    .adv-box b { display:block; margin-bottom:4px; color:var(--gold); font-size:12px; letter-spacing:.04em }
    .nat-pill { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border:1px solid rgba(214,183,124,.45); background:rgba(214,183,124,.1); color:var(--gold); font-size:12px }
    .pol-resident-card { display:flex; flex-direction:column; gap:10px; padding:16px 18px; margin:0 0 18px; border:1px solid var(--gold); border-left:4px solid var(--gold); background:linear-gradient(112deg,rgba(214,183,124,.14),transparent 62%),var(--stage) }
    .pol-stand-badge { display:inline-flex; align-items:center; gap:6px; padding:3px 10px; border:1px solid var(--gold); background:var(--base); color:var(--gold); font:600 12px/1.35 var(--mono); white-space:nowrap }
    .pol-stand-badge.hostile { color:var(--red); border-color:var(--red) }
    .pol-stand-badge.warm { color:var(--jade); border-color:var(--jade) }
    .pol-act-bar { display:flex; flex-wrap:wrap; gap:8px; margin-top:2px }
    .pol-drama-board { display:flex; flex-direction:column; gap:12px; padding:15px 17px; margin:0 0 20px; border:1px solid var(--line); border-top:3px solid var(--violet); background:linear-gradient(112deg,rgba(196,178,217,.1),transparent 65%),var(--stage) }
    .pol-conspiracy-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr)); gap:10px }
    .pol-conspiracy-item { display:flex; flex-direction:column; gap:6px; padding:11px 13px; border:1px solid var(--line); border-left:3px solid var(--violet); background:var(--base) }
    .pol-stage-bar { display:flex; gap:4px; margin:2px 0 }
    .pol-stage-bar i { flex:1; height:4px; background:var(--line); display:block }
    .pol-stage-bar i.lit { background:var(--violet) }
    .pol-stage-bar i.boom { background:var(--red) }
    @media (max-width:620px) {
      .front-grid,.adv-compare { grid-template-columns:minmax(0,1fr); gap:9px }
      .rift-steps,.tactics { grid-template-columns:repeat(2,minmax(0,1fr)) }
      .tactics .set-card { padding:10px; font-size:13px }
      .tactics small { font-size:11px }
    }
  `;

  // 正文内「星轨纪年铭牌」宿主页面 Scoped CSS（仅装饰 .mes_text 视图，0 改 chat[i].mes）
  const FOLIO_STYLE_ID = "aether-chronicle-folio-style";
  const folioHostStyles = `
    .ac-folio-card { margin:14px 0 8px; padding:13px 16px; border-radius:8px; border:1px solid #dfd3bd; border-left:3px solid #a87d3f; background:linear-gradient(180deg,#faf6ed,#f4ecdc); color:#3e3124; font:13.5px/1.75 "Noto Serif SC","Songti SC",Georgia,serif; box-shadow:0 2px 10px rgba(84,62,36,.08); text-align:left }
    .ac-folio-card.ac-folio-echo { border-left-color:#4b8f82; border-color:#cfe0db; background:linear-gradient(180deg,#f5faf8,#edf5f2) }
    .ac-folio-card.ac-folio-envoy { border-left-color:#a87d3f; border-color:#e0d3bc; background:linear-gradient(180deg,#faf6ed,#f4ecdc) }
    .ac-folio-card.ac-folio-front { border-left-color:#a84a42; border-color:#e5ceca; background:linear-gradient(180deg,#fbf5f4,#f5eae8) }
    .ac-folio-card.ac-folio-rift { border-left-color:#765b9e; border-color:#dad1e8; background:linear-gradient(180deg,#f8f5fb,#f0ebf7) }
    .ac-folio-card.ac-folio-ripple { border-left-color:#9a6d43; border-color:#e1d3c2; background:linear-gradient(180deg,#faf6f0,#f3eadf) }
    .ac-folio-card.ac-folio-award { border-left-color:#b88628; border-color:#e2cf9e; background:linear-gradient(180deg,#fcf8eb,#f6edd4) }
    .ac-folio-card.ac-folio-singularity { border-left-color:#4a6fa5; border-color:#cdd9ea; background:linear-gradient(180deg,#f4f7fb,#ebf1f8); color:#263447 }
    .ac-folio-head { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px; padding-bottom:5px; border-bottom:1px solid rgba(138,108,68,.2) }
    .ac-folio-badge { font:600 11.5px/1.3 "Noto Serif SC","Songti SC",Georgia,serif; letter-spacing:.12em; color:#8f6934 }
    .ac-folio-echo .ac-folio-badge { color:#347569 }
    .ac-folio-front .ac-folio-badge { color:#963d36 }
    .ac-folio-rift .ac-folio-badge { color:#644a8c }
    .ac-folio-award .ac-folio-badge { color:#996c1a }
    .ac-folio-singularity .ac-folio-badge { color:#38598a }
    .ac-folio-singularity .ac-folio-title { color:#1b2838 }
    .ac-folio-singularity .ac-folio-body { color:#263447 }
    .ac-folio-sub { font-size:11.5px; color:#7c6954 }
    .ac-folio-title { font:600 15.5px/1.45 "Noto Serif SC","Songti SC",Georgia,serif; margin:0 0 4px; color:#2d2218 }
    .ac-folio-pills { display:flex; flex-wrap:wrap; gap:5px; margin:0 0 6px }
    .ac-folio-pill { padding:1px 7px; border-radius:4px; border:1px solid rgba(138,108,68,.24); background:rgba(138,108,68,.07); font-size:11.5px; color:#69543e }
    .ac-folio-body { margin:0 0 6px; font-size:13.5px; line-height:1.75; color:#49392a }
    .ac-folio-note { margin:6px 0; padding:4px 9px; border-left:2px solid rgba(138,108,68,.4); font-size:12.5px; color:#6c5842; font-style:italic }
    .ac-folio-meters { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; margin:6px 0 8px }
    .ac-folio-meter { padding:5px 7px; border:1px solid rgba(138,108,68,.22); border-radius:4px; background:rgba(255,255,255,.55) }
    .ac-folio-meter-top { display:flex; justify-content:space-between; font-size:11.5px; margin-bottom:4px; color:#5a4632 }
    .ac-folio-bar { height:3px; background:rgba(138,108,68,.16); border-radius:2px; overflow:hidden }
    .ac-folio-bar i { display:block; height:100%; background:#a87d3f }
    .ac-folio-bar.breach i { background:#a84a42 }
    .ac-folio-bar.accord i { background:#4b8f82 }
    .ac-folio-actions { display:flex; flex-wrap:wrap; gap:8px; margin-top:7px; padding-top:6px; border-top:1px dashed rgba(138,108,68,.24) }
    .ac-folio-btn { appearance:none; padding:2px 8px; border-radius:4px; border:1px solid rgba(138,108,68,.28); background:rgba(255,255,255,.5); color:#6e5336; font:400 12px/1.45 "Noto Serif SC","Songti SC",Georgia,serif; cursor:pointer; transition:background .15s,border-color .15s }
    .ac-folio-btn:hover { background:rgba(168,125,63,.14); border-color:#a87d3f; color:#3d2c1c }
  `;

  // 独立 Shadow DOM 正文特殊互动微卡样式（原创西幻星金美学，0 污染酒馆 CSS）
  const STORY_BAR_ID = "aether-chronicle-story-bar";
  const storyBarStyles = `
    :host { display:block; width:100%; max-width:920px; margin:0 auto 8px; box-sizing:border-box; font:13px/1.55 "Noto Serif SC","Songti SC",Georgia,serif; color:#ebe4d3; z-index:40 }
    :host([data-floating="1"]) { position:fixed; left:14px; bottom:74px; width:min(420px,calc(100vw - 28px)); z-index:2147482000; margin:0 }
    * { box-sizing:border-box }
    .sb-wrap { border:1px solid rgba(214,183,124,.46); background:linear-gradient(160deg,rgba(15,21,36,.95),rgba(10,14,25,.97)); box-shadow:0 8px 24px rgba(0,0,0,.42),inset 0 1px 0 rgba(244,225,184,.18); border-radius:8px; overflow:hidden; transition:border-color .2s }
    .sb-wrap.war { border-color:rgba(222,108,104,.68); background:linear-gradient(155deg,rgba(46,16,22,.96),rgba(16,13,22,.97)) }
    .sb-wrap.temporal { border-color:rgba(173,146,219,.66); background:linear-gradient(155deg,rgba(26,19,44,.96),rgba(12,15,28,.97)) }
    .sb-wrap.shift { border-color:rgba(214,183,124,.66); background:linear-gradient(155deg,rgba(32,26,18,.96),rgba(13,17,27,.97)) }
    .sb-wrap.parchment { color:#261e15; background:linear-gradient(160deg,rgba(249,243,230,.97),rgba(239,229,209,.98)); border-color:rgba(152,116,58,.55) }
    .sb-ribbon { display:flex; align-items:center; gap:9px; min-height:44px; padding:7px 10px 7px 12px; cursor:pointer; user-select:none }
    .sb-emblem { width:24px; height:24px; flex:none; display:grid; place-items:center; border-radius:50%; border:1px solid rgba(214,183,124,.5); color:#e6c98e; background:rgba(214,183,124,.12) }
    .war .sb-emblem { border-color:rgba(230,118,114,.65); color:#ffaaa4; background:rgba(215,98,96,.18) }
    .temporal .sb-emblem { border-color:rgba(182,155,228,.65); color:#d8c4f8; background:rgba(152,118,214,.18) }
    .sb-head { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px }
    .sb-kicker { font-size:10px; letter-spacing:.08em; text-transform:uppercase; color:#d6b77c; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
    .war .sb-kicker { color:#ff9f99 }
    .temporal .sb-kicker { color:#cbb4f4 }
    .parchment .sb-kicker { color:#8b6427 }
    .sb-title { font-weight:700; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
    .sb-mini-btns { display:flex; align-items:center; gap:4px; flex:none }
    .sb-iconbtn { appearance:none; border:1px solid rgba(214,183,124,.28); background:rgba(255,255,255,.04); color:inherit; border-radius:5px; height:28px; min-width:28px; padding:0 7px; font:12px/1 inherit; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:4px }
    .sb-iconbtn:hover { border-color:rgba(214,183,124,.75); background:rgba(214,183,124,.14) }
    .sb-body { padding:0 12px 12px; border-top:1px solid rgba(214,183,124,.2); display:flex; flex-direction:column; gap:9px }
    .sb-desc { margin:9px 0 0; font-size:12.5px; line-height:1.65; opacity:.94 }
    .sb-meters { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px }
    .sb-meter { padding:6px 8px; border:1px solid rgba(214,183,124,.24); border-radius:5px; background:rgba(0,0,0,.22); font-size:11.5px }
    .parchment .sb-meter { background:rgba(120,88,40,.08) }
    .sb-meter-top { display:flex; justify-content:space-between; margin-bottom:4px }
    .sb-bar { height:5px; border-radius:99px; background:rgba(255,255,255,.12); overflow:hidden }
    .sb-bar i { display:block; height:100%; background:#d6b77c }
    .sb-bar.breach i { background:#e26d6b }
    .sb-bar.accord i { background:#7bc8a4 }
    .sb-duo { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
    .sb-note { padding:7px 9px; border:1px solid rgba(214,183,124,.24); border-radius:5px; background:rgba(0,0,0,.2); font-size:11.5px; line-height:1.55 }
    .parchment .sb-note { background:rgba(120,88,40,.07) }
    .sb-note b { display:block; color:#d6b77c; margin-bottom:2px; font-size:11px }
    .parchment .sb-note b { color:#8b6427 }
    .sb-actions { display:flex; flex-wrap:wrap; gap:6px; margin-top:2px }
    .sb-btn { appearance:none; border:1px solid rgba(214,183,124,.45); background:rgba(214,183,124,.1); color:inherit; border-radius:5px; padding:6px 10px; font:12px/1.2 inherit; cursor:pointer; display:inline-flex; align-items:center; gap:5px }
    .sb-btn:hover { background:rgba(214,183,124,.24); border-color:#e8cb8f }
    .sb-btn.primary { background:linear-gradient(135deg,#c9a259,#a47a34); color:#141008; border-color:#ebd098; font-weight:700 }
    .sb-btn.primary:hover { filter:brightness(1.08) }
    .sb-btn.danger { border-color:rgba(226,109,107,.65); background:rgba(215,98,96,.16); color:#ffb8b3 }
    .parchment .sb-btn.danger { color:#8f2726 }
    .sb-foot { display:flex; justify-content:space-between; align-items:center; font-size:11px; opacity:.72 }
    @media (max-width:600px) {
      .sb-meters,.sb-duo { grid-template-columns:1fr }
      .sb-btn { flex:1 1 auto; justify-content:center }
    }
  `;

  function createApp(win, D, E, V, audio, bridge) {
    const doc = win.document;
    const { icon, crest, dial, esc } = V;
    const views = Object.keys(D.VIEWS);
    const tabs = [
      ["overview", "总览与主线", "总览", "stars"],
      ["nations", "诸国与家国", "诸国", "crown"],
      ["people", "人物与暗流", "人物", "eye"],
      ["rift", "时空与战争", "时空", "rift"],
      ["history", "自动编年", "编年", "quill"]
    ];
    const byId = (list,id) => list.find(item => item.id === id);
    const altLines = w => w.branches.filter(b => b.kind === "if" || b.kind === "future");
    const living = w => E.activePolities(w);
    const activeTies = w => {
      const ids = new Set(living(w).map(p => p.id));
      return w.diplomacy.filter(d => ids.has(d.fromId) && ids.has(d.toId));
    };
    const fallenMark = p => `<span class="fallen-mark">已覆灭 · 后继：${esc(p.successorName || "未定")}</span>`;
    const recentStory = () => sandbox() || bridge.preview ? "" : bridge.getRecentChatText(3, { maxTotal: 14000 });
    const act = (action, label, sym, id = "", cls = "btn", extra = "") =>
      `<button type="button" class="${cls}" data-act="${action}" data-id="${esc(id)}" ${extra}>${sym ? icon(sym,18) : ""}${esc(label)}</button>`;
    const glyph = (action, label, name) =>
      `<button type="button" class="iconbtn" aria-label="${label}" title="${label}" data-act="${action}">${icon(name,22)}</button>`;
    const heading = (name, sym, extra = "", tag = "h2") =>
      `<div class="title"><${tag}>${icon(sym,23)}${esc(name)}</${tag}><i class="divider"></i>${extra}</div>`;
    const field = (name, label, value = "", placeholder = "", type = "text", attrs = "") =>
      `<label class="field">${esc(label)}${type === "textarea" ?
        `<textarea name="${name}" placeholder="${esc(placeholder)}" ${attrs}>${esc(value)}</textarea>` :
        `<input type="${type}" name="${name}" autocomplete="off" placeholder="${esc(placeholder)}" value="${esc(value)}" ${attrs}>`}</label>`;
    const select = (name, label, entries, selected, attrs = "") =>
      `<label class="field">${esc(label)}<select name="${name}" ${attrs}>${entries.map(([k,v]) =>
        `<option value="${esc(k)}" ${selected === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`;
    const radios = (name, label, entries, selected) =>
      `<fieldset class="radio-options"><legend>${esc(label)}</legend>${entries.map(([k,v]) =>
        `<label><input type="radio" name="${esc(name)}" value="${esc(k)}" ${selected === k ? "checked" : ""}>${esc(v)}</label>`).join("")}</fieldset>`;
    const form = (action, html, label, danger = false) =>
      `<form data-form="${action}">${html}<button type="submit" class="btn ${danger ? "danger" : "primary"}">${icon("check",18)}${esc(label)}</button></form>`;
    const sandbox = () => settings.mode === "sandbox";
    const world = () => sandbox() ? demo : live;
    const firstRun = w => !sandbox() && !w.archiveInitialized;
    const config = () => {
      const s = E.defaultSettings();
      let loadedCurrent = false;
      try {
        const raw = win.localStorage.getItem(E.SETTINGS_KEY);
        if (raw) { Object.assign(s, JSON.parse(raw)); loadedCurrent = true; }
      } catch (_) {}
      // 若首次升级到 v3.1，仅安全迁移旧版白名单连接/主题设置，绝不带入旧版脏字段
      if (!loadedCurrent) {
        for (const oldKey of (E.LEGACY_SETTINGS_KEYS || [])) {
          try {
            const oldRaw = win.localStorage.getItem(oldKey);
            if (!oldRaw) continue;
            const old = JSON.parse(oldRaw);
            for (const k of ["apiProvider", "apiBaseUrl", "apiKey", "apiModel", "fetchedModels", "theme", "soundEnabled", "tokenBudget"]) {
              if (old && old[k] !== undefined) s[k] = old[k];
            }
            break;
          } catch (_) {}
        }
      }
      try {
        const prefs = bridge.getVariables({ type:"script" })?.ac_settings;
        if (prefs && !loadedCurrent && !s.apiKey) {
          for (const k of ["theme", "soundEnabled", "tokenBudget", "autoRealtimeSync"]) {
            if (prefs[k] !== undefined) s[k] = prefs[k];
          }
        }
      } catch (_) {}
      s.apiProvider = "auto";
      s.version = 60;
      s.promptMode = s.promptMode === "inject" ? "inject" : "worldbook";
      s.strictBookOnly = Boolean(s.strictBookOnly);
      s.polityTrigger = s.polityTrigger === "constant" ? "constant" : "selective";
      s.enableCharEntries = s.enableCharEntries !== false;
      s.retentionFloors = Math.trunc(E.clamp(s.retentionFloors ?? 15, 1, 9999));
      s.mode = bridge.preview ? "sandbox" : "live";
      s.directorCues = [];
      s.tokenBudget = Math.trunc(E.clamp(s.tokenBudget, 0, E.MAX_TOKEN_BUDGET || 12000));
      s.autoRealtimeSync = s.autoRealtimeSync !== false;
      s.syncOnMvuOnly = s.syncOnMvuOnly !== false;
      s.autoTurnDrama = s.autoTurnDrama !== false;
      s.autoPolityDrama = typeof E.normalizePolityDramaMode === "function"
      ? E.normalizePolityDramaMode(s.autoPolityDrama)
      : ([0, 1, 2, 4].includes(Number(s.autoPolityDrama)) ? Number(s.autoPolityDrama) : "calendar_smart");
      s.ecosystemYield = s.ecosystemYield !== false;
      s.mvuQuestSync = s.mvuQuestSync !== false;
      s.inStoryFolio = s.inStoryFolio !== false;
      s.showStoryBar = s.showStoryBar === true;
      s.showApiNotices = s.showApiNotices !== false;
      s.autoSyncEvery = Math.trunc(E.clamp(s.autoSyncEvery ?? 1, 1, 5));
      if (!Array.isArray(s.fetchedModels)) s.fetchedModels = [];
      return s;
    };
    let storageWarning = "";
    const FLOOR_RING_PREFIX = E.STORAGE_PREFIX + "floors_v1_";
    const IDB_NAME = "aether_chronicle_idb_v1";
    const IDB_STORE = "kv";
    let idbConnPromise = null;
    function getIdb() {
      if (idbConnPromise) return idbConnPromise;
      idbConnPromise = new Promise((resolve) => {
        try {
          const idb = win.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
          if (!idb) return resolve(null);
          const req = idb.open(IDB_NAME, 1);
          req.onupgradeneeded = () => { try { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); } catch (_) {} };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (_) { resolve(null); }
      });
      return idbConnPromise;
    }
    async function idbGet(k) {
      const db = await getIdb();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readonly");
          const r = tx.objectStore(IDB_STORE).get(k);
          r.onsuccess = () => resolve(r.result ?? null);
          r.onerror = () => resolve(null);
        } catch (_) { resolve(null); }
      });
    }
    async function idbSet(k, v) {
      const db = await getIdb();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(v, k);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) { resolve(false); }
      });
    }
    async function idbClearAll() {
      try {
        const db = await getIdb();
        if (db) {
          await new Promise((resolve) => {
            try {
              const tx = db.transaction(IDB_STORE, "readwrite");
              tx.objectStore(IDB_STORE).clear();
              tx.oncomplete = () => resolve(true);
              tx.onerror = () => resolve(false);
            } catch (_) { resolve(false); }
          });
          try { db.close(); } catch (_) {}
        }
        idbConnPromise = null;
        const idb = win.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
        if (idb && typeof idb.deleteDatabase === "function") {
          await new Promise((resolve) => {
            const timer = setTimeout(() => resolve(true), 800);
            try {
              const req = idb.deleteDatabase(IDB_NAME);
              req.onsuccess = req.onerror = req.onblocked = () => { clearTimeout(timer); resolve(true); };
            } catch (_) { clearTimeout(timer); resolve(true); }
          });
        }
        return true;
      } catch (_) { return false; }
    }
    // 严格保护 TT 10MB localStorage 配额：热更新代码、楼层快照环与多聊归档全部迁入 IndexedDB，localStorage 仅留当前 1 聊瘦身副本（硬封顶 ≤150KB）！
    const MAX_LS_CHATS = 1;
    const MAX_LS_CHAT_CHARS = 75000; // 单聊 localStorage 硬上限 ≤150KB (UTF-16)，超限自动仅存 IndexedDB
    function trimLocalStorageChats(keepChatId) {
      try {
        const st = win.localStorage;
        if (!st) return;
        if (st.getItem("aether_chronicle_loader_cache")) {
          const code = st.getItem("aether_chronicle_loader_cache");
          idbSet("aether_chronicle_loader_cache", code).catch(() => {});
          st.removeItem("aether_chronicle_loader_cache");
        }
        const chatKeys = [];
        for (let i = st.length - 1; i >= 0; i--) {
          const k = st.key(i);
          if (!k) continue;
          if (k.startsWith(FLOOR_RING_PREFIX)) {
            const raw = st.getItem(k);
            if (raw) idbSet(k, raw).catch(() => {});
            st.removeItem(k);
            continue;
          }
          if (k.startsWith(E.STORAGE_PREFIX) && !k.startsWith(FLOOR_RING_PREFIX)) {
            let ts = 0;
            try { ts = Number(JSON.parse(st.getItem(k) || "{}")?.updatedAt) || 0; } catch (_) {}
            chatKeys.push({ key: k, ts });
          }
        }
        if (chatKeys.length > MAX_LS_CHATS) {
          const keepKey = E.STORAGE_PREFIX + keepChatId;
          chatKeys.sort((a, b) => (b.key === keepKey ? 1 : 0) - (a.key === keepKey ? 1 : 0) || (b.ts - a.ts));
          for (let idx = MAX_LS_CHATS; idx < chatKeys.length; idx++) {
            const item = chatKeys[idx];
            const raw = st.getItem(item.key);
            if (raw) idbSet(item.key, raw).catch(() => {});
            st.removeItem(item.key);
          }
        }
      } catch (_) {}
    }
    const floorRingMem = new Map();
    let ringFlushTimer = 0;
    function stripSnapshotHeavyFields(w) {
      return typeof E.compactWorldForStorage === "function" ? E.compactWorldForStorage(w, { forFloor: true }) : E.deepClone(w);
    }
    function readFloorRing(id = bridge.getChatId()) {
      if (floorRingMem.has(id)) return floorRingMem.get(id);
      try {
        const raw = win.localStorage.getItem(FLOOR_RING_PREFIX + id);
        if (raw) {
          const arr = JSON.parse(raw);
          const clean = Array.isArray(arr) ? arr.filter(x => x && x.world && typeof x.id === "number").slice(-4) : [];
          floorRingMem.set(id, clean);
          idbSet(FLOOR_RING_PREFIX + id, JSON.stringify(clean)).catch(() => {});
          try { win.localStorage.removeItem(FLOOR_RING_PREFIX + id); } catch (_) {}
          return clean;
        }
      } catch (_) {}
      floorRingMem.set(id, []);
      return [];
    }
    async function hydrateFloorRing(id = bridge.getChatId()) {
      const cur = readFloorRing(id);
      if (cur.length) return cur;
      try {
        const raw = await idbGet(FLOOR_RING_PREFIX + id);
        if (typeof raw === "string" && raw) {
          const arr = JSON.parse(raw);
          const clean = Array.isArray(arr) ? arr.filter(x => x && x.world && typeof x.id === "number").slice(-4) : [];
          floorRingMem.set(id, clean);
          return clean;
        }
      } catch (_) {}
      return cur;
    }
    function flushFloorRingNow(id = bridge.getChatId()) {
      clearTimeout(ringFlushTimer);
      ringFlushTimer = 0;
      const arr = floorRingMem.get(id);
      if (!Array.isArray(arr)) return false;
      const list = arr.slice(-4);
      floorRingMem.set(id, list);
      // 楼层快照环完全写入 IndexedDB，0 字节占用 TT 的 10MB localStorage！
      idbSet(FLOOR_RING_PREFIX + id, JSON.stringify(list)).catch(() => {});
      try { win.localStorage.removeItem(FLOOR_RING_PREFIX + id); } catch (_) {}
      return true;
    }
    function writeFloorRing(id, arr, immediate = false) {
      const list = Array.isArray(arr) ? arr.slice(-4) : [];
      floorRingMem.set(id, list);
      if (immediate) return flushFloorRingNow(id);
      clearTimeout(ringFlushTimer);
      ringFlushTimer = setTimeout(() => { if (!disposed) flushFloorRingNow(id); }, 350);
      return true;
    }
    function saveFloorSnapshot(w) {
      if (!w || w !== live || sandbox() || bridge.preview || loading || cleaning || disposed || storageWarning) return;
      const top = bridge.aiFloorMeta?.(1)?.[0];
      const tok = bridge.floorToken?.() || "";
      if (tok) w._floorToken = tok;
      if (!top) return;
      w._floorId = top.id;
      w._floorKey = top.key;
      const ring = readFloorRing(w.chatId).filter(x => x.key !== top.key && x.id <= top.id);
      ring.push({ key: top.key, id: top.id, index: top.index, savedAt: Date.now(), world: stripSnapshotHeavyFields(w) });
      writeFloorRing(w.chatId, ring, false);
    }
    function findFloorRingSnapshot(id, floors = []) {
      if (!floors.length) return null;
      const ring = readFloorRing(id);
      if (!ring.length) return null;
      const maxId = floors[0].id;
      for (const fl of floors) {
        const exact = ring.find(x => x.key === fl.key);
        if (exact) return exact;
      }
      for (const fl of floors) {
        const byId = ring.slice().reverse().find(x => x.id === fl.id && x.id <= maxId);
        if (byId) return byId;
      }
      return null;
    }
    function writeWorldSafe(w) {
      if (!w || !w.chatId) return;
      const compact = typeof E.compactWorldForStorage === "function" ? E.compactWorldForStorage(w) : w;
      const json = JSON.stringify(compact);
      const key = E.STORAGE_PREFIX + w.chatId;
      const idbPromise = idbSet(key, json).catch(() => false);
      trimLocalStorageChats(w.chatId);
      if (json.length <= MAX_LS_CHAT_CHARS || !win.indexedDB) {
        try { win.localStorage.setItem(key, json); }
        catch (_) {
          try { win.localStorage.removeItem(key); } catch (__) {}
        }
        trimLocalStorageChats(w.chatId);
      } else {
        idbPromise.then(ok => {
          if (ok) {
            try { win.localStorage.removeItem(key); } catch (_) {}
          } else {
            try { win.localStorage.setItem(key, json); } catch (_) {}
          }
        });
      }
    }
    // 启动即自动释放旧版残留的 localStorage 臃肿缓存（立省 3~7MB！）
    trimLocalStorageChats(bridge.getChatId());
    function readWorld(id = bridge.getChatId()) {
      try {
        const raw = win.localStorage.getItem(E.STORAGE_PREFIX + id);
        if (raw) return E.restoreWorld(JSON.parse(raw), id, true);
        // 安全迁移旧版单聊存档并立即清洗冗余人物/重复边
        for (const pfx of (E.LEGACY_STORAGE_PREFIXES || [])) {
          const oldRaw = win.localStorage.getItem(pfx + id);
          if (!oldRaw) continue;
          const migrated = E.restoreWorld(JSON.parse(oldRaw), id, true);
          try { win.localStorage.setItem(E.STORAGE_PREFIX + id, JSON.stringify(migrated)); } catch (_) {}
          return migrated;
        }
      } catch (_) { storageWarning = "本地存档读取失败，已暂停覆盖。请先导出或导入备份，或点击「清理旧版缓存」。"; }
      return D.createFreshWorldState(id);
    }
    const settings = config();
    let live = E.sanitizeWorldData(D.createFreshWorldState(bridge.getChatId())), demo = E.sanitizeWorldData(D.createDemoSandboxState());
    const CURRENT_VERSION = "7.1.1";
    const ui = {
      open:false, tab:"overview", sheet:null, branch:"", view:new Map(), more:40, riftSub:"war", selectedTemporalId:"",
      nationsSub:"overview", peopleSub:"pov", historyFilter:"all", historyView:"pano", historyCompact:true, historyScope:"main",
      panoFit:true, panoAllCanon:false, panoDir:"auto", settlementPolityFilter:"__all__",
      diag:"", diagClass:"", busy:"", syncing:"", toastTimer:0, apiNoticeTimer:0, apiNoticeState:"", cueInFlight:"", recentStat:{}, pasted:"",
      scroll:{}, burst:null, narrow:win.innerWidth <= 900, showAllKin:false, kinView:"tree", autoFailStreak:0, cooldown:0, lastSyncNote:"",
      ifCharId:"__auto__", ifIdeaSalt:0, aiIfIdeas:null, storyPolityFilter:"__all__", historyOrder:"asc", relFilterChar:"__auto__", dipFilterPolity:"__auto__",
      genCharId:"player", genSpan:350, genHouseInput:"", genHintInput:"",
      updateInfo:null, updateChecked:false,
      worldbook:{ bookCount:0, entryCount:0 },
      boundPlugins:{ hasEnsemble:false, hasTaskBoard:false, hasGuoce:false, hasTeaHouse:false, names:[] },
      storyBarExpanded:false, dismissedStoryKeys:new Set()
    };
    function currentYield(w = world()) {
      if (settings.ecosystemYield === false || typeof E.detectEcosystemYield !== "function") {
        return {
          enabled: false, inCombat: false, mainEventActive: false, questBond100: false, questStoryClimax: false,
          questHookYield: false, questActive: false, ensembleDetected: false, ensembleActiveNames: [], ensembleActive: [],
          taskBoardDetected: false, shouldQuietDrama: false, shouldQuietRumor: false, reasons: [], detectedPlugins: [],
          synergy: { ensembleAnchors: [], questChronicleWatch: [], macroLine: "", archiveGuide: "" }
        };
      }
      const recentTxt = w === live && !sandbox() && !bridge.preview
        ? (bridge.getLatestAiMessageText ? bridge.getLatestAiMessageText(6000) : (bridge.getRecentChatText ? bridge.getRecentChatText(1, { maxTotal: 6000 }) : "")) : "";
      return E.detectEcosystemYield(ui.recentStat, recentTxt, ui.boundPlugins, w);
    }
    const route = () => E.archiveRoute(settings, sandbox() ? { preview: true } : bridge);
    const apiReady = () => route() !== "local";
    const routeLabel = () => ({ custom: "独立 API · " + settings.apiModel, tavern: "酒馆当前主连接", local: "本地正文与变量联动" })[route()];
    let genTicket = { active: false, session: 0, startedAt: 0, beforeKey: "", source: "", received: false, ended: false };
    let pendingReconcile = null;
    const pendingReplies = new Set();
    const syncedReplyKeys = new Set();
    const lastSyncedTextByChat = new Map();
    let inFlightAutoKey = "";
    let mvuObservedInSession = false;
    const getLatestAiRawText = () => {
      if (typeof bridge.getLatestAiMessageText === "function") return String(bridge.getLatestAiMessageText(12000) ?? "");
      if (typeof bridge.getRecentChatText === "function") return String(bridge.getRecentChatText(1, { maxPerFloor: 12000, maxTotal: 12000 }) ?? "");
      return "";
    };
    const isInvalidReply = (text) => {
      if (typeof E.isInvalidOrErrorReplyText === "function") return E.isInvalidOrErrorReplyText(text);
      const clean = String(text || "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<(?:think|thinking)\b[^>]*>[\s\S]*?<\/(?:think|thinking)>/gi, "")
        .replace(/\s+/g, " ").trim();
      return clean.length < 12;
    };
    const normalizeReplyTextFp = (raw) => {
      const t = String(raw || "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<(?:think|thinking|UpdateVariable|StatusPlaceHolderImpl)\b[^>]*>[\s\S]*?<\/(?:think|thinking|UpdateVariable|StatusPlaceHolderImpl)>/gi, "")
        .replace(/\s+/g, " ")
        .trim();
      return t ? E.fastHash(t) : "";
    };
    const isAlreadySyncedFloor = (w, key, latestText) => {
      if (!w) return false;
      if (key && (w.autoProgress?.synced === key || syncedReplyKeys.has(`${w.chatId}|${key}`))) return true;
      const fp = normalizeReplyTextFp(latestText);
      if (fp && (w.lastSyncedTextFp === fp || lastSyncedTextByChat.get(w.chatId) === fp)) return true;
      return false;
    };
    const hasHostMvu = () => Boolean(
      mvuObservedInSession ||
      bridge.isMvuReady?.() ||
      Object.keys(ui.recentStat || {}).length > 0 ||
      bridge.getThApi?.("Mvu") ||
      win.Mvu ||
      win.TavernHelper?.Mvu
    );
    const validReply = key => !!key && !disposed && !cleaning && !sandbox() && !bridge.preview && settings.enabled && settings.autoRealtimeSync &&
      bridge.getChatId() === live.chatId && bridge.hasRealUserTurns?.() === true && bridge.latestReplyKey?.() === key;
    let disposed = false, session = 0, task = 0, syncJob = null, pendingSync = false, syncDelay = 0, autoTimer = 0, probeTimer = 0;
    let receipt, appliedPacket = "", opener = null, sheetOpener = null;
    let loading = null, cleaning = false, publishJob = Promise.resolve(), publication = 0, retryMvu = 0, lastMirror = "";
    const cardGate = () => bridge.detectCardEligibility ? bridge.detectCardEligibility(settings) : { eligible: true, mode: "default", dedicatedBook: "" };
    const isDormantCard = () => !sandbox() && !bridge.preview && !cardGate().eligible;
    const mirroring = () => !cleaning && !disposed && !bridge.preview && !sandbox() && !isDormantCard() && settings.promptMode === "worldbook";
    const waitingForMvu = () => !!bridge.isMvuBusy?.();
    async function loadWorld() {
      const id = bridge.getChatId(), version = session;
      bridge.suspendBook?.();
      bridge.purgeAllPluginInjections?.();
      publication++;
      lastMirror = appliedPacket = "";
      if (isDormantCard()) { render(true); return; }
      const job = (async () => {
        let restored;
        let restoredFromFloor = false;
        const valid = () => !disposed && !cleaning && version === session && bridge.getChatId() === id;
        while (valid() && mirroring() && waitingForMvu()) await new Promise(resolve => setTimeout(resolve, 300));
        if (!valid()) return;
        const floors = bridge.aiFloorMeta?.(40) || [];
        const topFloor = floors[0] || null;
        const curToken = bridge.floorToken?.() || "";
        if (mirroring()) {
          try {
            const a = await bridge.readFloorArchive?.();
            if (a?.world) { restored = E.restoreWorld(a.world, id, true); restoredFromFloor = true; }
          } catch (_) { /* 尝试本机楼层快照环或旧档，仍需经过同一份验证。 */ }
        }
        if (!valid()) return;
        if (!restored && floors.length) {
          await hydrateFloorRing(id);
          if (!valid()) return;
          const ringHit = findFloorRingSnapshot(id, floors);
          if (ringHit?.world) { restored = E.restoreWorld(ringHit.world, id, true); restoredFromFloor = true; }
        }
        if (!valid()) return;
        if (!restored) {
          let flat = null;
          try {
            const fromIdb = await idbGet(E.STORAGE_PREFIX + id);
            if (typeof fromIdb === "string" && fromIdb) flat = E.restoreWorld(JSON.parse(fromIdb), id, true);
          } catch (_) {}
          if (!valid()) return;
          if (!flat) flat = readWorld(id);
          const flatFloorId = Number(flat?._floorId);
          // 若已删楼退回到早于本机已知最早快照之前的楼层，绝不把被删除的未来楼层档案重新盖回旧楼！
          if (topFloor && Number.isFinite(flatFloorId) && flatFloorId > topFloor.id) {
            restored = D.createFreshWorldState(id);
            restoredFromFloor = true;
          } else {
            restored = flat;
          }
        }
        live = restored;
        E.sanitizeWorldData(live);
        if (curToken) live._floorToken = curToken;
        if (topFloor) {
          live._floorId = topFloor.id;
          live._floorKey = topFloor.key;
          const pruned = readFloorRing(id).filter(x => x.id <= topFloor.id);
          writeFloorRing(id, pruned, true);
        }
        if (restoredFromFloor) {
          storageWarning = "";
          writeWorldSafe(live);
        }
      })();
      loading = job;
      await job;
      if (loading !== job) return;
      loading = null;
      if (disposed || cleaning || version !== session) return;
      await safeSyncMvu();
      if (disposed || cleaning || version !== session) return;
      refreshPrompt(true);
      render(true);
      observeChatFolios();
      scheduleDecorateFolios();
    }
    doc.getElementById(ROOT_ID)?.remove();
    const host = doc.createElement("div");
    host.id = ROOT_ID;
    doc.body.appendChild(host);
    const shadow = host.attachShadow({ mode:"open" });
    const style = doc.createElement("style");
    style.textContent = styles;
    const root = doc.createElement("div");
    const hud = doc.createElement("div");
    hud.id = "aether-chronicle-api-hud";
    hud.setAttribute("role", "status");
    hud.setAttribute("aria-live", "polite");
    shadow.appendChild(style);
    shadow.appendChild(root);
    shadow.appendChild(hud);
    // 独立 Shadow DOM 正文下方特殊互动微卡（仅在真正重大事件时克制浮现，0 改思维链，0 改正文）
    doc.getElementById(STORY_BAR_ID)?.remove();
    const storyBarHost = doc.createElement("div");
    storyBarHost.id = STORY_BAR_ID;
    const storyBarShadow = storyBarHost.attachShadow({ mode: "open" });
    const storyBarStyleEl = doc.createElement("style");
    storyBarStyleEl.textContent = storyBarStyles;
    const storyBarRoot = doc.createElement("div");
    storyBarShadow.appendChild(storyBarStyleEl);
    storyBarShadow.appendChild(storyBarRoot);

    function mountStoryBarHost() {
      if (disposed || cleaning || !settings.showStoryBar) {
        if (storyBarHost.isConnected) storyBarHost.remove();
        return false;
      }
      const sendForm = doc.getElementById("send_form") || doc.getElementById("form_sheld");
      if (sendForm && sendForm.parentNode) {
        storyBarHost.removeAttribute?.("data-floating");
        if (storyBarHost.parentNode !== sendForm.parentNode || storyBarHost.nextSibling !== sendForm) {
          sendForm.parentNode.insertBefore(storyBarHost, sendForm);
        }
        return true;
      }
      if (!bridge.preview) {
        if (storyBarHost.isConnected) storyBarHost.remove();
        return false;
      }
      storyBarHost.setAttribute("data-floating", "1");
      if (!storyBarHost.isConnected) doc.body.appendChild(storyBarHost);
      return true;
    }

    function activeStoryCard(w) {
      if (!w || !settings.showStoryBar || cleaning || disposed || isDormantCard()) return null;
      const y = currentYield(w);
      const war = w.dimensionalWar;
      if (war?.active) {
        const key = "war:" + war.id;
        if (!ui.dismissedStoryKeys.has(key)) return { kind: "war", key, war };
      }
      const adv = (w.temporalAdversaries || []).find(a => a && a.status === "active" && (!y.shouldQuietRumor || a.encounterStage === "engaged"));
      if (adv) {
        const key = "adv:" + adv.id;
        if (!ui.dismissedStoryKeys.has(key)) return { kind: "adversary", key, adv };
      }
      if (y.shouldQuietRumor) return null;
      const paradox = w.temporalParadox;
      if (paradox?.active) {
        const key = "paradox:" + paradox.id;
        if (!ui.dismissedStoryKeys.has(key)) return { kind: "paradox", key, paradox };
      }
      const shift = w.lastWorldShift;
      if (shift && shift.id && !ui.dismissedStoryKeys.has("shift:" + shift.id)) {
        return { kind: "shift", key: "shift:" + shift.id, shift };
      }
      return null;
    }

    let lastStoryBarHtml = "";
    function renderStoryBar() {
      if (disposed || cleaning) { lastStoryBarHtml = ""; storyBarHost.remove(); return; }
      const w = world();
      const card = activeStoryCard(w);
      if (!card || !mountStoryBarHost()) {
        if (lastStoryBarHtml) { lastStoryBarHtml = ""; storyBarRoot.innerHTML = ""; }
        if (storyBarHost.isConnected) storyBarHost.remove();
        return;
      }
      const setSb = (html) => {
        if (html === lastStoryBarHtml) return;
        lastStoryBarHtml = html;
        storyBarRoot.innerHTML = html;
      };
      const paperCls = settings.theme === "parchment" ? " parchment" : "";
      const exp = ui.storyBarExpanded;
      const chevron = exp ? "收起" : "展开互动";
      if (card.kind === "war") {
        const { war } = card;
        setSb(`<div class="sb-wrap war${paperCls}">
          <div class="sb-ribbon" data-sb="toggle">
            <span class="sb-emblem">${icon("swords", 15)}</span>
            <div class="sb-head">
              <span class="sb-kicker">次元战局 · ${esc(war.city)} · 防线 ${war.defense} / 裂隙 ${war.breach} / 和谈 ${war.accord}</span>
              <span class="sb-title">${esc(war.name)}（${esc(war.commander)} · ${esc(war.faction)}）</span>
            </div>
            <div class="sb-mini-btns">
              <button type="button" class="sb-iconbtn" data-sb="toggle">${chevron}</button>
              <button type="button" class="sb-iconbtn" data-sb="dismiss" data-key="${esc(card.key)}" title="本幕收起">×</button>
            </div>
          </div>
          ${exp ? `<div class="sb-body">
            <p class="sb-desc">${esc(war.log?.at(-1) || war.story)}</p>
            <div class="sb-meters">
              <div class="sb-meter"><div class="sb-meter-top"><span>城防线</span><b>${war.defense}</b></div><div class="sb-bar"><i style="width:${war.defense}%"></i></div></div>
              <div class="sb-meter"><div class="sb-meter-top"><span>裂隙张力</span><b>${war.breach}</b></div><div class="sb-bar breach"><i style="width:${war.breach}%"></i></div></div>
              <div class="sb-meter"><div class="sb-meter-top"><span>和谈进度</span><b>${war.accord}</b></div><div class="sb-bar accord"><i style="width:${war.accord}%"></i></div></div>
            </div>
            <div class="sb-actions">
              <button type="button" class="sb-btn primary" data-sb="fill-war" data-mode="guard">填入坚守阵线</button>
              <button type="button" class="sb-btn danger" data-sb="fill-war" data-mode="raid">填入突袭裂隙</button>
              <button type="button" class="sb-btn" data-sb="fill-war" data-mode="parley">填入阵前谈判</button>
              <button type="button" class="sb-btn" data-sb="open-war">打开战局指挥台</button>
            </div>
            <div class="sb-foot"><span>仅填入输入框供修改，绝不自动发送 · 不改动思维链</span></div>
          </div>` : ""}
        </div>`);
        return;
      }
      if (card.kind === "adversary") {
        const { adv } = card;
        const cl = E.formatAdversaryCharacterLayer(adv);
        const isEngaged = adv.encounterStage === "engaged";
        setSb(`<div class="sb-wrap temporal${paperCls}">
          <div class="sb-ribbon" data-sb="toggle">
            <span class="sb-emblem">${icon("hour", 15)}</span>
            <div class="sb-head">
              <span class="sb-kicker">${isEngaged ? `活跃强敌 · ${esc(adv.targetCityName)}` : `地方风声 · ${esc(adv.targetCityName)}（绿灯按正文自然触发）`}</span>
              <span class="sb-title">${isEngaged ? esc(cl.name) : esc(E.clipClean(cl.rumorHook, 32))}</span>
            </div>
            <div class="sb-mini-btns">
              <button type="button" class="sb-iconbtn" data-sb="toggle">${chevron}</button>
              <button type="button" class="sb-iconbtn" data-sb="dismiss" data-key="${esc(card.key)}" title="本幕收起">×</button>
            </div>
          </div>
          ${exp ? `<div class="sb-body">
            <p class="sb-desc">${isEngaged
              ? `<b>人物印象：</b>${esc(cl.setting)}<br><b>当前动向：</b>${esc(cl.goal)}<br><b>外在异象：</b>${esc(cl.observableAnomaly)}`
              : `<b>当地风声：</b>${esc(cl.rumorHook)}<br><small>平时不打断日常剧情；当你在正文走向${esc(adv.targetCityName)}、打听这股风声或提及线索时，绿灯词条将自然亮起。</small>`}</p>
            <div class="sb-actions">
              ${isEngaged ? `
              <button type="button" class="sb-btn danger" data-sb="fill-adv" data-id="${esc(adv.id)}" data-mode="fight">填入迎战拦截</button>
              <button type="button" class="sb-btn primary" data-sb="fill-adv" data-id="${esc(adv.id)}" data-mode="parley">填入当面对质</button>
              <button type="button" class="sb-btn" data-sb="fill-adv" data-id="${esc(adv.id)}" data-mode="persuade">填入戒备周旋</button>` : `
              <button type="button" class="sb-btn primary" data-sb="fill-adv" data-id="${esc(adv.id)}" data-mode="investigate">填入打听风声</button>`}
              <button type="button" class="sb-btn" data-sb="open-adv">查看后台档案</button>
            </div>
            <div class="sb-foot"><span>原生绿灯按剧情自然亮起 · 不改动思维链</span></div>
          </div>` : ""}
        </div>`);
        return;
      }
      if (card.kind === "paradox") {
        const { paradox } = card;
        setSb(`<div class="sb-wrap temporal${paperCls}">
          <div class="sb-ribbon" data-sb="toggle">
            <span class="sb-emblem">${icon("rift", 15)}</span>
            <div class="sb-head">
              <span class="sb-kicker">时空异动 · 历史回响</span>
              <span class="sb-title">${esc(E.clipClean(paradox.effect, 44))}</span>
            </div>
            <div class="sb-mini-btns">
              <button type="button" class="sb-iconbtn" data-sb="toggle">${chevron}</button>
              <button type="button" class="sb-iconbtn" data-sb="dismiss" data-key="${esc(card.key)}" title="本幕收起">×</button>
            </div>
          </div>
          ${exp ? `<div class="sb-body">
            <p class="sb-desc">${esc(paradox.effect)}<br>${esc(paradox.rule || "")}</p>
            <div class="sb-actions">
              <button type="button" class="sb-btn primary" data-sb="fill-paradox" data-id="${esc(paradox.id)}">填入正文介入此异动</button>
              <button type="button" class="sb-btn" data-sb="settle-paradox" data-id="${esc(paradox.id)}">平息异动</button>
              <button type="button" class="sb-btn" data-sb="open-branches">查看时空面板</button>
            </div>
            <div class="sb-foot"><span>仅填入输入框供修改，绝不自动发送 · 不改动思维链</span></div>
          </div>` : ""}
        </div>`);
        return;
      }
      const { shift } = card;
      setSb(`<div class="sb-wrap shift${paperCls}">
        <div class="sb-ribbon" data-sb="toggle">
          <span class="sb-emblem">${icon("crown", 15)}</span>
          <div class="sb-head">
            <span class="sb-kicker">纪年变动 · ${esc(shift.dateLabel || w.currentDateLabel)}</span>
            <span class="sb-title">${esc(shift.title)}</span>
          </div>
          <div class="sb-mini-btns">
            <button type="button" class="sb-iconbtn" data-sb="toggle">${chevron}</button>
            <button type="button" class="sb-iconbtn" data-sb="dismiss" data-key="${esc(card.key)}" title="本幕收起">×</button>
          </div>
        </div>
        ${exp ? `<div class="sb-body">
          <p class="sb-desc">${esc(shift.summary)}</p>
          <div class="sb-actions">
            <button type="button" class="sb-btn primary" data-sb="fill-shift">带入下幕正文互动</button>
            <button type="button" class="sb-btn" data-sb="open-shift">打开对应档案</button>
            <button type="button" class="sb-btn" data-sb="dismiss" data-key="${esc(card.key)}">已知晓并收起</button>
          </div>
          <div class="sb-foot"><span>重大变局仅提示一次，收起后日常剧情保持隐身</span></div>
        </div>` : ""}
      </div>`);
    }

    storyBarRoot.addEventListener("click", ev => {
      ev.stopPropagation();
      const btn = ev.target.closest("[data-sb]");
      if (!btn) return;
      const actType = btn.dataset.sb;
      const w = world();
      if (actType === "toggle") {
        ui.storyBarExpanded = !ui.storyBarExpanded;
        renderStoryBar();
        return;
      }
      if (actType === "dismiss") {
        if (btn.dataset.key) ui.dismissedStoryKeys.add(btn.dataset.key);
        ui.storyBarExpanded = false;
        renderStoryBar();
        return;
      }
      const fillOrNotify = (text, label) => {
        if (bridge.fillChatInput?.(text)) {
          toast(`已将「${label}」填入输入框，可自由修改后发送。`);
          return;
        }
        w.directorCues.unshift({ id: E.uid("cue"), once: true, text });
        saveChange(`当前为预览/无输入框环境，已将「${label}」写入下幕导演纸条`);
      };
      if (actType === "fill-war" && w.dimensionalWar?.active) {
        const war = w.dimensionalWar, m = btn.dataset.mode;
        const promptMap = {
          guard: `我赶往${war.city}前线整肃城防、稳定民心，与当地守军合力抵御${war.commander}率领的${war.faction}攻势。`,
          raid: `我决定亲率精锐突袭${war.city}上空的次元裂隙核心，直面${war.commander}并切断${war.faction}的跨界补给线。`,
          parley: `我向${war.commander}发出停火谈判讯号，在${war.city}阵前提出以双界共存条约取代无休止的跨界战争。`
        };
        fillOrNotify(promptMap[m] || promptMap.guard, m === "raid" ? "突袭裂隙" : m === "parley" ? "阵前谈判" : "坚守阵线");
        return;
      }
      if (actType === "fill-adv") {
        const adv = (w.temporalAdversaries || []).find(a => a.id === btn.dataset.id);
        if (!adv) return;
        const m = btn.dataset.mode;
        const cl = E.formatAdversaryCharacterLayer(adv);
        const promptMap = {
          investigate: `我留意到近来在${adv.targetCityName}一带流传的古怪风声，决定顺路向当地守军与商旅打听个究竟。`,
          fight: `我赶往${adv.targetCityName}拦截正在行动的「${cl.name}」，在正面交锋中试探对方的真实实力与企图。`,
          parley: `我在${adv.targetCityName}拦住「${cl.name}」展开对质，并未轻信对方说辞，步步追问其真实身份与目的。`,
          persuade: `面对步步紧逼的「${cl.name}」，我保持高度戒备与其交涉周旋，试探对方的真实底线与意图。`
        };
        fillOrNotify(promptMap[m] || promptMap.investigate, cl.name);
        return;
      }
      if (actType === "fill-paradox" && w.temporalParadox?.active) {
        fillOrNotify(`我察觉到周围出现了难以解释的魔导异样迹象，决定先不动声色地调查其源头。`, "调查异象");
        return;
      }
      if (actType === "settle-paradox") {
        if (E.settleParadox(w, btn.dataset.id)) saveChange("时空回响已平息，现世后果保留");
        return;
      }
      if (actType === "fill-shift" && w.lastWorldShift) {
        fillOrNotify(`借着「${w.lastWorldShift.title}」在大陆引发的新局势（${E.clipClean(w.lastWorldShift.summary, 80)}），我着手处理各方随之而来的反应与后续安排。`, w.lastWorldShift.title);
        ui.dismissedStoryKeys.add("shift:" + w.lastWorldShift.id);
        ui.storyBarExpanded = false;
        renderStoryBar();
        return;
      }
      if (actType === "open-war") { ui.tab = "rift"; ui.riftSub = "war"; openPanel(); return; }
      if (actType === "open-adv") { ui.tab = "rift"; ui.riftSub = "adversaries"; openPanel(); return; }
      if (actType === "open-branches") { ui.tab = "rift"; ui.riftSub = "branches"; openPanel(); return; }
      if (actType === "open-shift" && w.lastWorldShift) {
        const s = w.lastWorldShift;
        ui.tab = s.targetKind === "person" ? "people" : "nations";
        openPanel();
        if (s.targetId) showSheet(s.targetKind === "person" ? "person" : "polity", s.targetId);
      }
    });

    // ===== 模块 D：正文内自然书信/简报/封缄/分岔录无损美化引擎（与 7 套酒馆正则无缝互补，0 改原始消息） =====
    const FOLIO_TAGS = ["ac_echo", "ac_envoy", "ac_front", "ac_rift", "ac_ripple", "ac_award", "ac_singularity", "aether_echo", "aether_envoy", "aether_front", "aether_rift", "aether_ripple", "aether_award", "aether_singularity"];
    const FOLIO_TAG_SELECTOR = FOLIO_TAGS.join(",");
    let chatObserver = null, observedChatEl = null, folioTimer = 0, decoratingFolios = false;

    function ensureFolioStyle() {
      const existing = doc.getElementById(FOLIO_STYLE_ID);
      if (disposed || cleaning || settings.inStoryFolio === false) {
        if (existing) existing.remove?.();
        return false;
      }
      if (!existing) {
        const st = doc.createElement("style");
        st.id = FOLIO_STYLE_ID;
        st.textContent = folioHostStyles;
        (doc.head || doc.body)?.appendChild?.(st);
      }
      return true;
    }

    function cleanupChatFolios() {
      clearTimeout(folioTimer);
      folioTimer = 0;
      decoratingFolios = false;
      try { chatObserver?.disconnect?.(); } catch (_) {}
      chatObserver = null;
      observedChatEl = null;
      doc.getElementById(FOLIO_STYLE_ID)?.remove?.();
      if (typeof doc.querySelectorAll === "function") {
        for (const el of Array.from(doc.querySelectorAll('[data-ac-generated="1"]'))) el.remove?.();
        for (const el of Array.from(doc.querySelectorAll('[data-ac-hidden="1"]'))) {
          if (el.style) el.style.display = "";
          el.removeAttribute?.("data-ac-hidden");
          el.removeAttribute?.("data-ac-rendered");
        }
        for (const el of Array.from(doc.querySelectorAll('[data-ac-rendered="1"],[data-ac-text-scanned="1"],[data-ac-has-card="1"],[data-ac-scan-len]'))) {
          el.removeAttribute?.("data-ac-rendered");
          el.removeAttribute?.("data-ac-text-scanned");
          el.removeAttribute?.("data-ac-has-card");
          el.removeAttribute?.("data-ac-scan-len");
        }
      }
    }

    function parseFolioDrafts(str, fallback = []) {
      const list = String(str || "").split(/[/／|｜]/).map(s => s.trim()).filter(Boolean).slice(0, 4);
      return list.length ? list : fallback;
    }

    function buildFolioCardNode(rawTag, rawText, w) {
      const normTag = String(rawTag || "").toLowerCase().replace(/^aether_/, "ac_");
      const parts = String(rawText || "").replace(/\r?\n/g, " ").split(/[｜|]/).map(s => s.trim()).filter(Boolean);
      const paperCls = settings.theme === "parchment" ? " ac-folio-parchment" : "";
      let kind = "echo", badge = "◇ 星砂残笺", sub = "", title = parts[0] || "星轨异象";
      let pills = [], body = "", note = "", metersHtml = "", drafts = [];

      if (normTag === "ac_echo") {
        kind = "echo"; badge = "◇ 星砂残笺";
        const [mode, faction, name, loc, phenom, acts] = parts;
        title = name || parts[0] || "时空来客回响";
        sub = loc || "";
        pills = [mode, faction].filter(Boolean);
        body = phenom || parts.slice(1).join(" · ");
        drafts = parseFolioDrafts(acts, []);
      } else if (normTag === "ac_envoy") {
        kind = "envoy"; badge = "◈ 大陆见闻简报";
        const [polName, situation, decree, acts] = parts;
        title = polName || parts[0] || "大陆政局简报";
        sub = situation || "";
        const matchedPol = (w?.polities || []).find(p => p && polName && (p.name === polName || p.name.includes(polName) || polName.includes(p.name)));
        pills = [matchedPol?.playerStanding ? `声望：${matchedPol.playerStanding}` : ""].filter(Boolean);
        body = decree || parts.slice(1).join(" · ");
        drafts = parseFolioDrafts(acts, []);
      } else if (normTag === "ac_front") {
        kind = "front"; badge = "◇ 前线军情简报";
        const [campaign, metricsStr, report, acts] = parts;
        title = campaign || w?.dimensionalWar?.name || "次元战线交锋";
        sub = metricsStr || "";
        body = report || parts.slice(1).join(" · ");
        const war = w?.dimensionalWar;
        const mNums = String(metricsStr || "").match(/\d+/g) || [];
        if (mNums.length >= 2 || war?.active) {
          const def = E.clamp(Number(mNums[0] ?? war?.defense ?? 70), 0, 100);
          const br = E.clamp(Number(mNums[1] ?? war?.breach ?? 35), 0, 100);
          const acc = E.clamp(Number(mNums[2] ?? war?.accord ?? 10), 0, 100);
          metersHtml = `<div class="ac-folio-meters">
            <div class="ac-folio-meter"><div class="ac-folio-meter-top"><span>城防</span><b>${def}</b></div><div class="ac-folio-bar"><i style="width:${def}%"></i></div></div>
            <div class="ac-folio-meter"><div class="ac-folio-meter-top"><span>裂隙</span><b>${br}</b></div><div class="ac-folio-bar breach"><i style="width:${br}%"></i></div></div>
            <div class="ac-folio-meter"><div class="ac-folio-meter-top"><span>和谈</span><b>${acc}</b></div><div class="ac-folio-bar accord"><i style="width:${acc}%"></i></div></div>
          </div>`;
        }
        drafts = parseFolioDrafts(acts, []);
      } else if (normTag === "ac_rift") {
        kind = "rift"; badge = "◇ 魔导裂隙观测录";
        const [planeName, level, anomaly, acts] = parts;
        title = planeName || parts[0] || "异界位面裂隙";
        sub = level || "";
        body = anomaly || parts.slice(1).join(" · ");
        drafts = parseFolioDrafts(acts, []);
      } else if (normTag === "ac_ripple") {
        kind = "ripple"; badge = "◈ 时序手记";
        const [nodeName, changeDesc, detailDiff, acts] = parts;
        title = nodeName || parts[0] || "历史节点涟漪";
        body = changeDesc || parts.slice(1).join(" · ");
        note = detailDiff || "";
        drafts = parseFolioDrafts(acts, []);
      } else if (normTag === "ac_award") {
        kind = "award"; badge = "◈ 纪年封缄";
        const [sourceType, achievement, rewardDetail] = parts;
        sub = sourceType || "既定回报";
        title = achievement || parts[0] || "纪年授勋";
        body = rewardDetail || parts.slice(1).join(" · ");
      } else if (normTag === "ac_singularity") {
        kind = "singularity"; badge = "◈ 星界分岔录";
        const [motif, stage, sTitle, anchor, omen, acts] = parts;
        title = sTitle || parts[0] || "世界线特异点";
        sub = anchor || "";
        pills = [motif, stage].filter(Boolean);
        body = omen || parts.slice(1).join(" · ");
        drafts = parseFolioDrafts(acts, []);
      }

      const card = doc.createElement("div");
      card.className = `ac-folio-card ac-folio-${kind}${paperCls}`;
      card.setAttribute("data-ac-generated", "1");
      card.setAttribute("data-ac-rendered", "1");
      card.setAttribute("data-ac-tag", normTag);
      card.innerHTML = `<div class="ac-folio-head">
          <span class="ac-folio-badge">${esc(badge)}</span>
          ${sub ? `<span class="ac-folio-sub">${esc(sub)}</span>` : ""}
        </div>
        <div class="ac-folio-title">${esc(title)}</div>
        ${pills.length ? `<div class="ac-folio-pills">${pills.map(p => `<span class="ac-folio-pill">${esc(p)}</span>`).join("")}</div>` : ""}
        ${body ? `<div class="ac-folio-body">${esc(body)}</div>` : ""}
        ${note ? `<div class="ac-folio-note">${esc(note)}</div>` : ""}
        ${metersHtml}
        ${drafts.length ? `<div class="ac-folio-actions">${drafts.map(d => `<button type="button" class="ac-folio-btn" data-ac-draft="${esc(d)}">${esc(d)}</button>`).join("")}</div>` : ""}`;

      card.addEventListener?.("click", ev => {
        const draftBtn = ev.target?.closest?.("[data-ac-draft]");
        if (draftBtn) {
          ev.stopPropagation?.();
          const txt = draftBtn.getAttribute("data-ac-draft") || "";
          if (txt && bridge.fillChatInput?.(txt)) {
            toast("已将行动草稿填入输入框，可自由修改后发送。");
          }
        }
      });
      return card;
    }

    function collectFloorSealItems(w) {
      if (!w) return [];
      const items = [];
      const push = s => {
        const clean = String(s || "").trim();
        if (clean && !items.includes(clean)) items.push(clean);
      };
      const echo = w.pendingPolityEcho;
      if (echo) {
        const txt = typeof echo === "string" ? echo : (echo.publicRumor || echo.spillover || echo.summary || echo.text || echo.title || "");
        if (txt) push("大陆公报：" + E.clipClean(txt, 76));
      }
      for (const c of (w.polityConspiracies || []).slice(-2)) {
        if (c && c.publicRumor && c.status !== "resolved") {
          push("边境风声：" + E.clipClean(c.publicRumor, 76));
        }
      }
      if (w.lastWorldShift?.title) {
        push(`纪年变动：${w.lastWorldShift.title} — ${E.clipClean(w.lastWorldShift.summary || "", 56)}`);
      }
      const latestLog = (w.syncLogs || [])[0];
      if (latestLog && latestLog.status === "ok" && latestLog.summary && !items.length) {
        push("本幕记载：" + E.clipClean(latestLog.summary, 76));
      }
      return items.slice(0, 4);
    }

    function decorateChatFolios() {
      if (disposed || cleaning || isDormantCard() || decoratingFolios) return;
      if (settings.inStoryFolio === false) {
        cleanupChatFolios();
        return;
      }
      if (!ensureFolioStyle()) return;
      const chatEl = doc.getElementById("chat");
      if (!chatEl || typeof chatEl.querySelectorAll !== "function") return;
      decoratingFolios = true;
      try {
        const w = world();
        const paperCls = settings.theme === "parchment" ? " ac-folio-parchment" : "";
        const allMesTexts = Array.from(chatEl.querySelectorAll(".mes_text"));
        // 仅扫描最近 8 楼，彻底杜绝长对话反复遍历全聊天 DOM 导致卡死！
        const recentMesTexts = allMesTexts.slice(-8);

        for (const mt of recentMesTexts) {
          if (typeof mt.querySelectorAll === "function") {
            for (const existing of Array.from(mt.querySelectorAll(".ac-folio-card,.ac-floor-seal"))) {
              existing.classList?.toggle?.("ac-folio-parchment", settings.theme === "parchment");
            }
          }
          // 形态 1A：直接解析为自定义标签的 <aether_*> 节点
          const rawNodes = typeof mt.querySelectorAll === "function"
            ? Array.from(mt.querySelectorAll(FOLIO_TAG_SELECTOR))
            : [];
          for (const el of rawNodes) {
            if (el.getAttribute?.("data-ac-rendered") === "1") continue;
            const tagName = String(el.tagName || "").toLowerCase();
            if (!FOLIO_TAGS.includes(tagName)) continue;
            el.setAttribute?.("data-ac-rendered", "1");
            el.setAttribute?.("data-ac-hidden", "1");
            if (el.style) el.style.display = "none";
            const card = buildFolioCardNode(tagName, el.textContent || "", w);
            if (el.parentNode?.insertBefore) el.parentNode.insertBefore(card, el.nextSibling);
            else mt.appendChild?.(card);
            mt.setAttribute?.("data-ac-has-card", "1");
          }
          // 形态 1B：极速预检（仅当含 ac_ / aether_ 专属标签且未被酒馆正则渲染时才扫描，绝不盲读超大状态栏 innerHTML！）
          const plain = String(mt.textContent || "");
          const hasTagHint = plain.includes("ac_") || plain.includes("aether_");
          const scanSig = String(plain.length) + ":" + (hasTagHint ? "1" : "0");
          if (mt.getAttribute?.("data-ac-text-scanned") !== "1" && mt.getAttribute?.("data-ac-scan-len") !== scanSig) {
            mt.setAttribute?.("data-ac-scan-len", scanSig);
            const maybeTextTag = hasTagHint || (!plain && typeof mt.innerHTML === "string" && /(?:ac|aether)_/.test(mt.innerHTML));
            if (maybeTextTag) {
              const html = String(mt.innerHTML || "");
              const re = rawNodes.length
                ? /&lt;((?:ac|aether)_(?:echo|envoy|front|rift|ripple|award|singularity))&gt;([\s\S]*?)&lt;\/\1&gt;/gi
                : /(?:&lt;|<)((?:ac|aether)_(?:echo|envoy|front|rift|ripple|award|singularity))(?:&gt;|>)([\s\S]*?)(?:&lt;|<)\/\1(?:&gt;|>)/gi;
              let m, matched = false;
              while ((m = re.exec(html)) !== null) {
                matched = true;
                const card = buildFolioCardNode(m[1].toLowerCase(), m[2], w);
                mt.appendChild?.(card);
                mt.setAttribute?.("data-ac-has-card", "1");
              }
              if (matched) {
                mt.setAttribute?.("data-ac-rendered", "1");
                mt.setAttribute?.("data-ac-text-scanned", "1");
              }
            }
          }
        }

        // v6.1.2：彻底移除楼层底部的 .ac-floor-seal 外挂黑框，仅在正文真实出现专属标签时渲染自然文书卡片！
        for (const old of Array.from(chatEl.querySelectorAll(".ac-floor-seal"))) old.remove?.();
      } finally {
        decoratingFolios = false;
      }
    }

    function scheduleDecorateFolios() {
      if (disposed || cleaning || decoratingFolios) return;
      clearTimeout(folioTimer);
      folioTimer = setTimeout(() => {
        if (!disposed && !cleaning) decorateChatFolios();
      }, 280);
    }

    function observeChatFolios() {
      if (disposed || cleaning || settings.inStoryFolio === false) return;
      if (typeof win.MutationObserver !== "function") return;
      const chatEl = doc.getElementById("chat");
      if (!chatEl) return;
      if (chatObserver && observedChatEl === chatEl) return;
      try { chatObserver?.disconnect?.(); } catch (_) {}
      observedChatEl = chatEl;
      chatObserver = new win.MutationObserver(mutations => {
        if (disposed || cleaning || decoratingFolios || settings.inStoryFolio === false) return;
        // 流式吐字期间跳过全量扫描，等本楼落盘或渲染事件统一美化，防止手机端掉帧卡顿
        if (genTicket.active && !genTicket.ended && !genTicket.received) return;
        const meaningful = mutations.some(m => {
          const target = m.target;
          if (target?.getAttribute?.("data-ac-generated") === "1" || target?.closest?.('[data-ac-generated="1"]')) return false;
          const nodes = [...(m.addedNodes || []), ...(m.removedNodes || [])];
          if (!nodes.length) return false;
          return nodes.some(n => {
            if (!n || (typeof n.nodeType === "number" && n.nodeType !== 1)) return false;
            if (n.getAttribute?.("data-ac-generated") === "1") return false;
            if (n.closest?.('[data-ac-generated="1"]')) return false;
            return true;
          });
        });
        if (meaningful) scheduleDecorateFolios();
      });
      try { chatObserver.observe(chatEl, { childList: true, subtree: true }); } catch (_) {}
    }

    const q = selector => root.querySelector(selector);
    const qa = selector => Array.from(root.querySelectorAll(selector));
    const val = name => q(`[name="${name}"]`)?.value?.trim() || "";
    const sound = kind => audio[kind](win, settings.soundEnabled);
    const tone = () => {
      const cls = "root " + (settings.theme === "parchment" ? "parchment" : "celestial");
      root.className = cls;
      hud.className = cls + " api-hud";
      if (!disposed && !cleaning && settings.inStoryFolio !== false) scheduleDecorateFolios();
    };
    function showApiNotice(message, state = "loading", durationMs = 0, opts = {}) {
      if (disposed || settings.showApiNotices === false) return;
      clearTimeout(ui.apiNoticeTimer);
      ui.apiNoticeState = state;
      const cls = state === "ok" ? "ok" : state === "err" ? "err" : state === "loading" ? "loading" : "";
      const retryBtn = opts.retry ? `<button type="button" class="api-retry" data-hud-retry="1">点此重试本楼同步</button>` : "";
      hud.innerHTML = message ? `<div class="api-pill ${cls}${retryBtn ? " has-retry" : ""}"><span class="api-dot"></span><span>${esc(message)}</span>${retryBtn}</div>` : "";
      if (durationMs > 0) {
        ui.apiNoticeTimer = setTimeout(() => {
          if (disposed) return;
          ui.apiNoticeState = "";
          hud.innerHTML = "";
        }, durationMs);
      }
    }
    hud.addEventListener?.("click", e => {
      const btn = e.target?.closest?.("[data-hud-retry]");
      if (!btn || disposed || cleaning) return;
      e.stopPropagation?.();
      clearApiNotice();
      syncArchive("", { silent: false, forceRetry: true });
    });
    function clearApiNotice() {
      clearTimeout(ui.apiNoticeTimer);
      ui.apiNoticeState = "";
      hud.innerHTML = "";
    }
    function syncLaunchOrb() {
      const orb = q(".launch");
      if (!orb) return;
      const active = Boolean(ui.syncing || ui.busy);
      orb.classList?.toggle?.("syncing", active);
      orb.setAttribute?.("title", active ? (ui.syncing || ui.busy) : "虚海纪年仪");
    }

    function toast(message) {
      if (disposed || !message) return;
      let el = q(".toast");
      if (!el) {
        el = doc.createElement("div");
        el.className = "toast";
        el.setAttribute("role", "status");
        root.appendChild(el);
      }
      el.textContent = message;
      clearTimeout(ui.toastTimer);
      ui.toastTimer = setTimeout(() => el.remove(), 3600);
    }
    function saveSettings() {
      if (cleaning || disposed) return;
      // 密钥仅留在本机，不进入角色脚本、楼层镜像或导出文件。
      const { directorCues, mode, ...prefs } = settings;
      try { win.localStorage.setItem(E.SETTINGS_KEY, JSON.stringify(prefs)); }
      catch (_) { toast("浏览器无法保存设置，当前会话仍可使用。"); }
    }
    function persist(w = world()) {
      w.updatedAt = Date.now();
      if (w !== live || storageWarning || cleaning || disposed) return;
      try {
        saveFloorSnapshot(w);
        writeWorldSafe(w);
      }
      catch (_) { toast("本地空间不足，进度暂存于内存，请导出备份。"); }
    }
    function compile(w) {
      const context = { currentLocation: w.currentLocation, recentUserText: w === live ? bridge.getLatestUserInput() : "",
        recentText: w === live ? bridge.getRecentChatText(1, { maxTotal: 1600 }) : "",
        ecosystemYield: currentYield(w) };
      const budget = Math.trunc(E.clamp(settings.tokenBudget, 0, E.MAX_TOKEN_BUDGET));
      const bundle = E.compileWorldbookPromptBundle(w, context);
      const packet = settings.enabled && budget >= 60 ? E.trimToTokenLimit(bundle.flatFallback, budget) : "";
      const metric = E.measureText(packet);
      return { budget, bundle, packet, usedTokens: metric.tokens, usedBytes: metric.bytes, dormant: !packet,
        reason: packet ? "" : "已暂停正文反哺。动态模式仍会保存楼层快照。",
        cueId: packet && w.directorCues?.[0]?.text && packet.includes(w.directorCues[0].text) ? w.directorCues[0].id : "",
        focusSummary: packet ? "内存注入预览 · 世界书启用时按条目触发" : "" };
    }
    function injectFallback(packet, force = false) {
      if (!force && appliedPacket === packet) return;
      try {
        bridge.purgeAllPluginInjections();
        if (packet) bridge.injectPrompts([{
          id:E.PROMPT_ID, position:"in_chat", depth:E.clamp(settings.injectDepth,0,8),
          role:settings.injectRole || "system", content:packet, should_scan:false
        }], { once:false });
        appliedPacket = packet;
      } catch (_) {
        appliedPacket = "";
        receipt.error = "宿主未能注入正文，请检查酒馆助手。";
      }
    }
    function refreshPrompt(force = false) {
      if (disposed || cleaning) return;
      if (isDormantCard()) {
        publication++; lastMirror = "";
        bridge.suspendBook?.();
        bridge.purgeAllPluginInjections?.();
        appliedPacket = "";
        return;
      }
      receipt = compile(world());
      if (loading || !mirroring()) {
        publication++; lastMirror = "";
        bridge.suspendBook?.();
        return injectFallback(loading || sandbox() || bridge.preview ? "" : receipt.packet, force);
      }
      const { bundle, packet } = receipt;
      const token = bridge.floorToken(), w = live;
      if (!packet) bridge.suspendBook();
      const key = JSON.stringify([token, w.updatedAt, !!packet, settings.retentionFloors, settings.polityTrigger, settings.enableCharEntries, settings.mvuQuestSync !== false, E.fastHash(JSON.stringify(bundle))]);
      if (!bridge.bookActive()) injectFallback(packet, force);
      if (waitingForMvu()) { waitForLanding(); return; }
      if (key === lastMirror && !force) return;
      lastMirror = key;
      const rev = ++publication;
      const current = () => rev === publication && w === live && mirroring() && bridge.floorToken() === token;
      publishJob = publishJob.catch(() => {}).then(async () => {
        if (!current()) return;
        let ok = false;
        try {
          if (!storageWarning && await bridge.commitFloorArchive(w, bundle, settings.retentionFloors, current) && current()) {
            if (bridge.syncMvuTemporalQuestNode) {
              const qPayload = settings.mvuQuestSync !== false ? E.buildMvuTemporalQuestPayload(w) : null;
              await bridge.syncMvuTemporalQuestNode(qPayload, settings.mvuQuestSync !== false).catch(() => {});
            }
            if (typeof bridge.syncMvuChronicleNode === "function" && typeof E.buildMvuChroniclePayload === "function") {
              const cPayload = settings.mvuQuestSync !== false
                ? E.buildMvuChroniclePayload(w, {
                    currentLocation: w.currentLocation,
                    ecosystemYield: currentYield(w),
                    recentStat: ui.recentStat
                  })
                : null;
              await bridge.syncMvuChronicleNode(cPayload, settings.mvuQuestSync !== false).catch(() => {});
            }
            if (packet) ok = await bridge.syncWorldbookEntries(bundle, settings, current);
            else await bridge.purgeWorldbookEntries();
          }
        } catch (e) {
          if (current()) receipt.error = "世界书或楼层同步失败，已转内存注入。" + (e.message || "");
        }
        if (!current()) return;
        if (ok) appliedPacket = "";
        else {
          bridge.suspendBook();
          injectFallback(packet);
          if (waitingForMvu()) { lastMirror = ""; waitForLanding(); }
        }
      });
    }
    function waitForLanding() {
      clearTimeout(retryMvu);
      retryMvu = setTimeout(() => {
        if (!disposed && !cleaning && !sandbox()) safeSyncMvu();
      }, 350);
    }

    // 串行排在已发出的宿主事务之后。清理期间不允许回调写回快照或重新安装条目。
    async function clearResiduals(all) {
      if (waitingForMvu()) return toast("MVU 正在写入，请在更新结束后清理。");
      const id = bridge.getChatId();
      publication++; lastMirror = "";
      bridge.suspendBook();
      if (all) {
        cleaning = true;
        clearTimeout(ringFlushTimer);
        ringFlushTimer = 0;
        floorRingMem.clear();
        resetView();
        clearTimeout(retryMvu);
        bridge.stopMirroring();
        bridge.purgeAllPluginInjections();
      }
      busy("正在移除纪年仪资料…");
      await publishJob.catch(() => {});
      if (disposed || bridge.getChatId() !== id) return;
      const tasks = [bridge.purgeWorldbookEntries(), bridge.purgeFloorArchives()];
      if (all) {
        tasks.push(bridge.clearScriptSettings());
        tasks.push(idbClearAll());
        if (typeof bridge.syncMvuChronicleNode === "function") tasks.push(bridge.syncMvuChronicleNode(null, false).catch(() => {}));
        if (typeof bridge.syncMvuTemporalQuestNode === "function") tasks.push(bridge.syncMvuTemporalQuestNode(null, false).catch(() => {}));
      }
      const results = await Promise.allSettled(tasks);
      const errors = results.filter(r => r.status === "rejected").map(r => r.reason?.message || "宿主清理失败");
      if (all && !errors.length) {
        const storage = win.localStorage;
        const keys = E.inspectCachePollution(storage);
        for (const key of [...keys.legacyKeys, ...keys.currentKeys]) {
          try { storage.removeItem(key); } catch (_) { errors.push("本地缓存清理失败"); }
        }
      }
      if (disposed) return;
      busy("");
      if (errors.length) {
        ui.sheet = { kind: all ? "purge-all" : "settings" };
        render();
        return toast("清理未完成，请重试。" + errors.join(" / "));
      }
      if (all) {
        win.__aetherChronicleDispose?.();
        return;
      }
      refreshPrompt(true);
      renderSheet();
      toast("已清空当前主书专属条目和本聊天楼层镜像，改用内存注入。");
    }
    function saveChange(message, sheet = null) {
      persist();
      refreshPrompt();
      ui.sheet = sheet;
      render();
      sound("playSealStamp");
      toast(storageWarning || message);
    }

    function stats(p) {
      return `<span class="stats">${[["power","国力"],["stability","稳定"],["arcana","奥术"],["morale","民心"]].map(([k,label]) =>
        `<span class="stat">${label}<span class="meter"><i style="width:${E.clamp(p[k],0,100)}%"></i></span><span class="num">${E.clamp(p[k],0,100)}</span></span>`).join("")}</span>`;
    }
    function badges(w,p,full = false) {
      const ties = activeTies(w).filter(d => d.fromId === p.id || d.toId === p.id);
      const icons = { ally:"shield", embargo:"ban", war:"swords", vassal:"crown", neutral:"seal" };
      return `<span class="badges">${ties.map(d => {
        const other = byId(w.polities, d.fromId === p.id ? d.toId : d.fromId);
        if (!other) return "";
        return `<span class="badge ${esc(d.status)}" title="${esc(d.label)}">${icon(icons[d.status],15)}${esc(D.DIPLOMACY[d.status] || d.label)} · ${esc(other.name)}${full ? " · " + esc(d.label) : ""}</span>`;
      }).join("") || "尚未缔结外交关系"}</span>`;
    }
    function polityFigures(w, polId) {
      return Object.values(w.characters || {}).filter(c => c && c.id !== "player" &&
        (c.polityId === polId || (!c.polityId && E.inferPolityId(w, `${c.currentHistoricalTitle || ""} ${c.initialSetting || ""} ${c.house || ""}`) === polId)));
    }

    const advanced = (title, html) => `<details class="advanced"><summary>${esc(title)}${icon("down",16)}</summary><div class="toolbar">${html}</div></details>`;
    const pilotToggle = () => act("auto-sync", settings.autoRealtimeSync ? "切换手动精控" : "开启自动全托管",
      settings.autoRealtimeSync ? "gear" : "stars", "", settings.autoRealtimeSync ? "btn" : "btn primary");
    function temporalStrip(w) {
      const t = w.temporalParadox;
      const adv = (w.temporalAdversaries || []).find(a => a && a.status === "active");
      const paradoxHtml = t?.active ? `<div class="auto-banner paradox"><div><b>时空变迁 · ${esc(byId(w.chronicle,t.eventId)?.title)}</b>
        <small>${esc(t.effect)}<br>${esc(t.rule)}</small></div>
        <div class="inline">${act("chronicle-node","查看因果","tree",t.eventId,"link")}${act("undo-rewrite","撤销改写","close",t.id,"link")}${act("settle-time","平息异动","check",t.id)}</div></div>` : "";
      const advHtml = adv ? (() => {
        E.normalizeTemporalFigure(w, adv);
        const stLbl = E.TEMPORAL_STANCES[adv.stance]?.label || "敌对";
        const mdLbl = E.TEMPORAL_MODES[adv.presenceMode]?.label || "隔空回响";
        const q = adv.quest;
        return `<div class="auto-banner paradox"><div><b>时空变量任务（${esc(stLbl)} · ${esc(mdLbl)} · 第${q.stage}/4幕）· ${esc(adv.name)}</b>
        <small>目标地 ${esc(adv.targetCityName)} · 线索 ${q.clueProgress}% · ${adv.stance === "hostile" ? `敌方根基 ${q.enemyBase}%` : `友军协力 ${q.allySupport}%`} · ${esc(E.clipClean(q.goal, 64))}</small></div>
        ${act("rift-sub","打开星轨图","rift","adversaries",adv.stance === "hostile" ? "btn danger" : "btn primary")}</div>`;
      })() : "";
      return advHtml + paradoxHtml;
    }
    function gapCard(w) {
      const gap = w.lastTimeGap;
      return gap && !w.planarTrip ? `<div class="auto-banner"><div><b>归来时差 · ${esc(gap.summary)}</b>
        <small>${esc(gap.changes.slice(0,3).join("。") || "期间没有可核实的政局变动。")}</small>
        ${gap.changes.length > 3 ? `<details><summary>其余变动</summary>${gap.changes.slice(3).map(s => `<p>${esc(s)}</p>`).join("")}</details>` : ""}</div>
        ${act("gap-dismiss","已阅","check","","link")}</div>` : "";
    }
    function branchActions(w, b) {
      const war = w.dimensionalWar;
      const used = mode => w.timelineChanges.some(x => x.mode === mode && x.originId === b.id);
      const canAlly = b.prophecyState !== "shattered" && !(war?.active && war.branchId === b.id);
      return `<div class="toolbar">
        ${!war?.active ? act("invade","从此线入侵","swords",b.id,"btn danger") : ""}
        ${canAlly ? act("friend",b.friendly ? "已结盟 · 解除" : "缔结跨界盟约","shield",b.id,b.friendly ? "btn selected" : "btn") : ""}
        ${b.kind === "future" ? [["warning","血泪预警"],["blueprint","逆传蓝图"],["visitor","故人降临"]].map(([mode,label]) =>
          act("reverse-time", used(mode) ? label + " · 已生效" : label, "hour", b.id, "btn", `data-mode="${mode}" ${used(mode) ? "disabled" : ""}`)).join("") : ""}
      </div>`;
    }
    function warPanel(w) {
      const war = w.dimensionalWar, lines = altLines(w);
      if (!war?.active) {
        const local = E.resolveActiveSettlement(w, w.currentLocation, sandbox() ? "" : bridge.getRecentChatText?.(1));
        const all = living(w).flatMap(p => (p.settlements || []).map(s => [s.id, p.name + " · " + s.name + " / " + s.lord]));
        return temporalStrip(w) + (war?.outcome ? `<section class="radar-card">
          <span class="rubric">上次战役 · ${esc(war.city)}</span><h3>${esc(E.warOutcomes[war.outcome])}</h3>
          <p>${esc(war.log.at(-1))}</p><div class="inline">${act("chronicle-node","战后纪事","book",war.endEventId,"link")}
          ${war.mergedPolityId ? act("polity","查看新政权","crown",war.mergedPolityId,"link") : ""}</div></section>` : "") +
          heading("次元战争","swords", act("rift-sub","裂隙 " + w.rift.tension + "%","rift","planes","link")) +
          `<p class="hint">选一场战役即开战。可在此调兵，也可回正文亲历战斗或谈判。同步时会按已发生的战果结算。</p>
          ${select("warCity","主战场 · " + all.length + " 座城邦",[["","自动 · " + (local?.settlement.name || "按战局定位")],...all],"")}
          <div class="front-grid">${Object.entries(D.WAR_SCENARIOS).map(([id,s],i) => `<button class="set-card scenario" data-act="war-start" data-id="${id}">
            <span class="rubric">0${i + 1} / <span data-war-location>${esc(local?.settlement.name || all.find(([k]) => k === s.city)?.[1].split(" / ")[0])}</span></span>
            <h3>${icon(["fork","rift","ship","hour"][i])} ${esc(s.name)}</h3><small>${esc(s.story)}</small>
            <span class="engage">发动战役 ${icon("next",16)}</span></button>`).join("")}</div>
          ${heading("从自己的世界线出发","fork",act("rift-sub","开辟 IF / AU","add","branches","link"))}
          ${lines.length ? lines.slice().reverse().map(b => `<article class="radar-card"><b>${esc(b.name)}</b><small>${esc(String(b.summary || "").slice(0,85))}</small>${branchActions(w,b)}</article>`).join("") :
            `<div class="auto-banner"><div><b>未来逆流</b><small>推演后可逆传预警、蓝图，或让未来故人带着自己的立场归来。</small></div>${act("years","推演十年后","hour","10")}</div>`}
          ${w.relics.length ? advanced("异界奇物与蓝图 · " + w.relics.length, w.relics.map(r => `<p>${esc(r.name)} · ${esc(r.desc || r.kind)}</p>`).join("")) : ""}`;
      }
      const allies = lines.filter(b => b.id !== war.branchId && b.prophecyState !== "shattered");
      const options = allies.filter(b => b.friendly);
      const warning = lines.find(b => b.kind === "future" && !w.timelineChanges.some(t=>t.originId === b.id && t.mode === "warning"));
      const buttons = Object.entries(E.WAR_ACTIONS).map(([key,[name,def,breach,accord]]) => {
        if (key === "reinforce" && !options.length) return "";
        const spent = war.used.includes(key);
        const delta = [["防线",def],["裂隙",breach],["和谈",accord]].filter(([,n])=>n).map(([k,n]) => k+(n>0?"+":"")+n).join(" · ");
        return `<button type="button" class="set-card" data-act="war-action" data-id="${key}" ${spent ? "disabled" : ""}>
          <b>${esc(name)}</b><small>${spent ? "本战已发动" : esc(delta)}</small></button>`;
      }).join("");
      return `<section class="radar-card battle"><span class="rubric">次元战区 · 第 ${war.turn} 轮 / ${esc(war.sourceName)}</span>
        <div class="row"><h3>${esc(war.city)} · ${esc(war.name)}</h3>${act("settlement","查看战区","crown",war.polityId+"|"+war.settlementId,"link")}</div>
        <p>${esc(war.story)}</p><div class="radar-metrics">${[["防线",war.defense],["裂隙",war.breach],["和谈",war.accord]].map(([k,v])=>`<span class="stat-cell"><span>${k}</span><b>${E.clamp(v,0,100)}</b></span>`).join("")}</div>
        <small>裂隙归零则凯旋，和谈满百则融合，防线归零则沦陷。正文可直接打赢、谈妥或失守。</small>
        ${war.log.length ? `<div class="aftermath-note">${esc(war.log.at(-1))}</div>` : ""}
        <div class="stances">${war.stances.map(s=>`<span class="${/出兵|迎战/.test(s.stance)?"ally":""}">${esc(s.name)} · ${esc(s.stance)}</span>`).join("")}</div>
        ${war.allies.length ? `<b>跨界援军 · ${esc(war.allies.map(a=>a.name).join("、"))}</b>` : ""}
      </section>${temporalStrip(w)}
      ${heading("战略调度","shield",act("close","回正文亲历","quill","","btn primary"))}
      ${warning ? act("reverse-time","未来预警 · 防线 +15","hour",warning.id,"btn",'data-mode="warning"') : ""}
      ${war.used.includes("reinforce") ? "" : options.length ? select("warAlly","友善世界线 · 跨界援军",options.map(b=>[b.id,b.name]),options[0].id)
        : allies.length ? `<div class="inline">缔结盟约后可召唤援军${allies.map(b => act("friend",b.name,"shield",b.id,"link")).join("")}</div>` : act("rift-sub","开辟另一条世界线结盟","fork","branches","link")}
      <div class="front-grid tactics">${buttons}</div>
      ${war.log.length ? advanced("本战军报",war.log.map(s=>`<p>${esc(s)}</p>`).join("")) : ""}`;
    }
    function planesPanel(w) {
      const r = w.rift, trip = w.planarTrip, pl = byId(w.planes,trip?.planeId);
      const now = (r.branchId && byId(w.branches,r.branchId)?.name) || byId(w.planes,r.planeId)?.name || "未锁定来源";
      const foreignPlanes = (w.planes || []).filter(p => p && p.id !== "astaria");
      return `<section class="radar-card ${r.stage === 4 ? "battle" : ""}">
        <span class="rubric">裂隙预警 · ${esc(now)} / 交汇度 ${E.clamp(r.tension,0,100)}%</span>
        <h3>${esc(D.RIFT_STAGES[r.stage])}</h3><div class="rift-steps">${D.RIFT_STAGES.slice(1).map((s,i) =>
          `<span class="${r.stage >= i+1 ? "lit" : ""}"><b>${25*(i+1)}%</b>${esc(s)}</span>`).join("")}</div>
        ${r.signal ? `<small>${esc(r.signal)}</small>` : ""}
        <div class="inline">${r.stage === 4 ? act("rift-sub","进入战区","swords","war","btn danger") :
          act("rift-step",r.stage === 3 ? "撕裂天幕 · 开战" : "追查异象 · 下一阶段","rift",r.planeId || "undead_plane","btn primary")}
          ${r.stage > 0 && r.stage < 4 ? act("rift-calm","封锁通道","shield") : ""}
          ${act("rumor","投递跨界传闻","echo","","link")}</div>
      </section>${gapCard(w)}${heading("位面裂隙观测与探索","hour")}
      ${pl ? `<div class="auto-banner"><div><b>当前正处于异界位面：${esc(pl.name)}</b>
        <small>异界驻留与返程由正文与 MVU 地点自动同步；如需手动结算，请展开底部导演工具。</small></div></div>`
        : '<p class="hint">此处观测各异界位面的裂隙交汇度、法则排异与魔导异常。点击「调查裂隙异常」即可在正文触发安全探索线索并渲染观测铭牌，避免误切异界状态。</p>'}
      <div class="front-grid">${w.planes.map(p=>`<article class="set-card">
        <div class="row"><b>${esc(p.name)}</b><span class="set-kind">交汇 ${E.clamp(p.convergencePct,0,100)}%</span></div>
        <span class="meter"><i style="width:${E.clamp(p.convergencePct,0,100)}%"></i></span>
        <small style="color:var(--soft)"><b>法则排异特征：</b>${esc(p.laws?.[0] || p.summary)}</small>
        ${p.summary && p.laws?.[0] ? `<small style="color:var(--faint)">${esc(E.clipClean(p.summary, 88))}</small>` : ""}
        ${p.id === "astaria" ? "" : `<div class="inline">
          ${act("plane-investigate","调查裂隙异常","rift",p.id,"btn")}
          ${r.stage < 4 ? act("rift-listen","追踪传闻","echo",p.id,"link") : ""}</div>`}</article>`).join("")}</div>
      <details class="advanced"><summary>导演工具 · 手动切换异界位面驻留态${icon("down")}</summary>
        <div class="stack" style="margin-top:10px">
          <small>正常游玩无需手动折跃；仅当需要强制记录主角进入或离开异界位面时使用。</small>
          ${pl ? `<div class="inset">当前驻留：<b>${esc(pl.name)}</b>（当地已过 ${Math.max(0, pl.localDays - trip.localStart)} 日）</div>
            ${w.currentDayTotal === trip.start ? field("tripDays","异界停留日数（可选补报）",String(pl.rate?.[0] || 1),"","number",'min="0" max="36500"') : ""}
            ${act("plane-return","返回主位面并结算","hour","","btn primary")}`
            : `${select("manualPlaneId","选择目标异界位面",foreignPlanes.map(p => [p.id, `${p.name}（交汇 ${E.clamp(p.convergencePct,0,100)}%）`]), foreignPlanes[0]?.id || "")}
            ${act("plane-enter-manual","手动切入所选异界位面","next","","btn")}`}
        </div>
      </details>`;
    }

    function renderOverview(w) {
      const changes = w.chronicle.filter(e => !e.isCanonicalSeed);
      const latest = changes.at(-1);
      const summary = latest?.summary || latest?.views?.official || (living(w).find(p => p.changed)?.summary) || w.chronicle.at(-1)?.views?.official || "群星静候新一卷历史。";
      const detectedParts = [];
      if (ui.worldbook.entryCount) detectedParts.push(`世界书（${ui.worldbook.entryCount}条）`);
      const mvuCount = Object.keys(ui.recentStat?.关系列表 || {}).length;
      const activeQuests = (w.worldQuests || []).filter(q => q && q.status === "active");
      const doneQuests = (w.worldQuests || []).filter(q => q && q.status === "completed");

      const hasHistory = !sandbox() && bridge.hasRealUserTurns?.() === true;
      const intro = firstRun(w) ? `<section class="welcome">
        ${icon("stars",42)}<span class="rubric">AETHER CHRONICLE // v${CURRENT_VERSION}</span>
        <h1>${hasHistory ? "已有旅程，一键接续编年" : "从第一轮故事开始记录"}</h1>
        <p>${hasHistory ? "可立即整理已有聊天、世界书与人物关系。打开或刷新面板不会请求模型。" : "开始聊天后，纪年仪会从真实回复中读取人物与世界的变化。"}</p>
        ${detectedParts.length ? `<span class="source-pill">${icon("check",15)}${esc(detectedParts.join(" · "))}</span>` : ""}
        <div class="toolbar">${hasHistory ? act("sync","一键建档 · 接续现有聊天","sync","","btn primary") : ""}${pilotToggle()}</div>
        <small>${settings.autoRealtimeSync ? "自动全托管 · 每 " + settings.autoSyncEvery + " 轮" : "手动精控"} · ${esc(routeLabel())} · ${apiReady() ? "仅格式错误时重试一次" : "不调用模型"}</small>
      </section>` : `<section class="era"><div>
        <span class="rubric">AETHER CHRONICLE // ERA ${esc(w.currentYear)} <span>${esc(w.currentDateLabel)}</span></span>
        <h1>${esc(w.currentEraName)}</h1><p>${esc(E.clipClean(summary,165))}</p></div>${dial(w.divergencePct)}</section>`;

      const presentCount = Object.values(w.characters || {}).filter(c => c && c.id !== "player" && c.present).length;
      const totalNpc = Object.values(w.characters || {}).filter(c => c && c.id !== "player").length;
      const changedPols = living(w).filter(p => p.changed).length;
      const totalSettlements = living(w).reduce((sum, p) => sum + (p.settlements?.length || 0), 0);
      const houseCount = Object.keys(E.getAllHouseGenealogies(w)).length;
      const kpiStrip = `<section class="kpi-strip">
        <div class="kpi-tile"><span>诸国与城邦</span><b>${living(w).length} 国</b><small>${totalSettlements} 座城邦领地${changedPols ? ` · 变局 ${changedPols}` : ""}</small></div>
        <div class="kpi-tile"><span>在录人物</span><b>${totalNpc} 人</b><small>${presentCount ? `当前在场 ${presentCount} 人 · ` : ""}${houseCount} 族血谱</small></div>
        <div class="kpi-tile"><span>因果技能树</span><b>${w.chronicle.length} 节</b><small>含你亲历点亮 ${changes.length} 节</small></div>
        <div class="kpi-tile"><span>平行世界</span><b>${altLines(w).length} 条</b><small>${(w.npcUndercurrents || []).length} 条暗流 · ${(w.nationStories || []).length} 篇家国</small></div>
      </section>`;

      // 零点击智能落脚城市雷达：自动感应玩家当前所在城市、领主与当地暗流！
      const activeHit = !w.planarTrip && E.resolveActiveSettlement(w, w.currentLocation, sandbox() ? "" : (bridge.getRecentChatText?.(1, { maxTotal: 1500 }) || ""));
      const radarCard = activeHit && activeHit.settlement ? (() => {
        const { polity: rp, settlement: rsSet, matchVia } = activeHit;
        return `<section class="radar-card ${rsSet.warZone ? "battle" : ""}">
          <div class="radar-head">
            <div>
              <span class="rubric">当前落脚点智能雷达 · 自动匹配（${esc(matchVia)}）</span>
              <h3>${esc(rp.name)} › ${esc(rsSet.name)} <small style="font-weight:400;color:var(--gold)">（${esc(rsSet.kind)}）</small></h3>
            </div>
            <span class="set-kind">${esc(rsSet.warZone ? "次元战区" : rsSet.status || "常态")}</span>
          </div>
          <small style="color:var(--ink)"><b>当地掌权领主：</b>${esc(rsSet.lord)}（${esc(rsSet.lordTitle || rsSet.house)}）${rsSet.house ? ` · 掌权家族/机构：${esc(rsSet.house)}` : ""}</small>
          <div class="radar-metrics">
            <span class="stat-cell"><span>繁荣度</span><b>${E.clamp(rsSet.prosperity,0,100)}</b></span>
            <span class="stat-cell"><span>驻军防卫</span><b>${E.clamp(rsSet.garrison,0,100)}</b></span>
            <span class="stat-cell"><span>地方治安</span><b>${E.clamp(rsSet.order,0,100)}</b></span>
          </div>
          <small style="color:var(--soft)"><b>地方特色：</b>${esc(rsSet.specialty)}</small>
          ${rsSet.rumor ? `<div class="aftermath-note" style="margin-top:0">当地正在发酵的暗流：${esc(rsSet.rumor)}</div>` : ""}
          <div class="inline">
            ${act("settlement","进入城邦与领主治理","crown",`${rp.id}|${rsSet.id}`,"btn primary")}
            ${act("set-act","下幕带出此地风貌","echo",`${rp.id}|${rsSet.id}|cue`,"btn")}
            ${act("polity","查看所属国家","next",rp.id,"link")}
          </div>
        </section>`;
      })() : "";

      const smartAction = !sandbox() && !firstRun(w) ? `<div class="auto-banner">
        <div><b>${settings.autoRealtimeSync ? "自动全托管 · 每 " + settings.autoSyncEvery + " 轮" : "手动精控"} · ${esc(routeLabel())}</b>
            <small>${apiReady() ? "一批合并记录史事、国政、战果和人物关系。仅格式出错时会额外请求一次。" : "主连接不可用，按正文与结构化变量同步可核实的变化。"}</small></div>
        ${pilotToggle()}${act("sync","立即同步","sync","","btn primary")}</div>` : "";
      const war = w.dimensionalWar;
      const activeAdvsNow = (w.temporalAdversaries || []).filter(a => a && a.status === "active").map(a => E.normalizeTemporalFigure(w, a));
      const topAdv = activeAdvsNow[0];
      const topStanceLbl = topAdv ? (E.TEMPORAL_STANCES[topAdv.stance]?.label || "敌对") : "";
      const topModeLbl = topAdv ? (E.TEMPORAL_MODES[topAdv.presenceMode]?.label || "隔空回响") : "";
      const crossing = `<div class="auto-banner"><div><b>${war?.active ? esc(war.city) + " · 次元战区"
        : topAdv ? `时空变量任务 (${activeAdvsNow.length}/2) · ${esc(topAdv.name)}（${esc(topStanceLbl)}·${esc(topModeLbl)}）`
        : "时空与战争 · " + esc(D.RIFT_STAGES[w.rift.stage])}</b>
        <small>${war?.active ? `防线 ${war.defense} · 裂隙 ${war.breach} · 和谈 ${war.accord}` :
          topAdv ? esc(`第 ${topAdv.quest.stage}/4 幕（${topAdv.quest.stageTitle}）· ${topAdv.quest.goal}`) :
          esc(w.planarTrip ? "当前位面 · " + byId(w.planes,w.planarTrip.planeId)?.name : w.rift.stage ? w.rift.signal :
            war?.outcome ? E.warOutcomes[war.outcome] + " · " + war.city : "可引入跨时代敌对/友军/中立变量任务，或在星轨图隔空互动。")}</small></div>
        ${topAdv && !war?.active ? act("rift-sub","未来星轨图","rift","adversaries","btn primary") : act("rift-sub",war?.active ? "进入战区" : "次元战争","swords","war",war?.active ? "btn danger" : "btn")}
        ${act("rift-sub",w.planarTrip ? "异界归程" : "位面与裂隙","rift","planes","link")}</div>` + temporalStrip(w) + gapCard(w);

      const latestLog = (w.syncLogs || [])[0];
      const logChipText = latestLog
        ? `最近同步 · ${latestLog.time} ${latestLog.status === "ok" ? "成功" : latestLog.status === "error" ? "失败" : latestLog.status === "noop" ? "无新变局" : "本地联动"}`
        : (settings.autoRealtimeSync ? "托管已就绪" : "手动精控");
      const varStrip = `<div class="var-strip">
        <button class="var-chip ${latestLog?.status === "error" ? "danger" : (settings.autoRealtimeSync && apiReady()) || latestLog ? "" : "off"}" data-act="sync-logs" title="点击查看完整 API 调用与更新记录">${icon("sync",14)}${esc(logChipText)} ›</button>
        <span class="var-chip ${mvuCount || sandbox() ? "" : "off"}">${icon("check",14)}MVU 变量：${sandbox() ? "示范数据已对齐" : mvuCount ? `已对齐（${mvuCount}角色·时间/地点/神国）` : "等待读取"}</span>
        <span class="var-chip">${icon("echo",14)}${sandbox() ? "沙盒预览" : !receipt.packet ? "反哺已静音" : bridge.bookActive() ? "主世界书动态条目" : "内存注入"}</span>
        ${ui.updateInfo?.hasUpdate ? act("settings", `发现新版本 v${ui.updateInfo.latestVersion}`, "stars", "", "link") : ""}
        ${act("var-bridge","变量详情","eye","","link")}
      </div>`;

      const questSection = heading("世界剧情任务线","scroll",`<span class="inline">${act("gen-quest","一键生成世界主线","stars","","btn primary")}${act("new-quest","自定义主题生成","add","","btn")}</span>`) +
        `<p class="hint">从诸国矛盾或你的点子展开三幕主线。线索随剧情自然出现，编年时依据正文更新进度。</p>` +
        (activeQuests.length ? activeQuests.map(q => {
          const stages = q.stages || [];
          const idx = E.clamp(q.stageIndex || 0, 0, Math.max(0, stages.length - 1));
          const cur = stages[idx] || { title:"推进中", goal:q.premise, clue:"" };
          const isLast = idx >= stages.length - 1;
          const polTags = (q.polityIds || []).map(pid => byId(w.polities, pid)?.name).filter(Boolean);
          const charTags = (q.characterIds || []).map(cid => w.characters?.[cid]?.name).filter(Boolean);
          return `<article class="quest-card">
            <div class="quest-head">
              <div><span class="rubric">进行中的世界主线 · 第 ${idx + 1}/${Math.max(1, stages.length)} 幕 · ${esc(q.skeleton || "阵营调停")}</span>
              <h3>《${esc(q.title)}》</h3></div>
              <span class="fig-chips">${polTags.map(n => `<span class="fig-chip">${esc(n)}</span>`).join("")}${charTags.map(n => `<span class="fig-chip">${esc(n)}</span>`).join("")}</span>
            </div>
            <p>${esc(q.premise)}</p>
            <div class="stage-rail">${stages.map((st, i) => `<div class="stage-step ${i === idx ? "now" : i < idx ? "done" : ""}">
              <span class="rubric">第 ${i + 1} 幕${i === idx ? " · 当前" : i < idx ? " · 已完成" : ""}</span>
              <b>${esc(st.title)}</b><small>${esc(st.goal)}</small>
            </div>`).join("")}</div>
            ${cur.clue ? `<div class="focus-bar">当前已注入正文的线索：${esc(cur.clue)}</div>` : ""}
            <div class="toolbar">
              ${act("quest-advance", isLast ? "完结并写入历史编年" : "推进到下一幕", "check", q.id, "btn primary")}
              ${!isLast ? act("quest-finish", "提前完结入史", "seal", q.id, "btn") : ""}
              ${act("quest-del", "移除此线", "close", q.id, "link danger")}
            </div>
          </article>`;
        }).join("") : `<p class="empty">暂无进行中的世界剧情任务线。点击上方「一键生成世界主线」，系统会根据当前各国冲突自动为你生成一条可玩主线！</p>`) +
        (doneQuests.length ? `<details style="margin-top:8px"><summary>已完结的世界主线（${doneQuests.length} 条）${icon("down")}</summary>${doneQuests.map(q => `<p><b>《${esc(q.title)}》</b>：${esc(q.finalOutcome || q.rewardOutcome)}</p>`).join("")}</details>` : "");

      const quickNav = heading("世界档案速览（分模块查阅，互不干扰）","book","") +
        `<div class="grid">
          <button class="folio" data-act="tab" data-id="nations"><span class="row">${icon("crown",26)}<span><b class="serif">诸国与家国故事集</b><small>${living(w).length} 个势力 · ${activeTies(w).length} 条外交 · ${(w.nationStories || []).length} 篇家国故事</small></span>${icon("next",18)}</span><span class="detail">查看国家间公开姿态与私下盘算、推演诸国风云，阅览个人与国家的羁绊故事。</span></button>
          <button class="folio" data-act="tab" data-id="people"><span class="row">${icon("eye",26)}<span><b class="serif">人物立体关系与暗流</b><small>${Object.keys(w.characters || {}).length} 位人物 · ${(w.npcUndercurrents || []).filter(u => !u.exposed).length} 条未露马脚暗流</small></span>${icon("next",18)}</span><span class="detail">细看 NPC 彼此间的双向真实态度与秘密，推演背着主角发生的私下互动。</span></button>
          <button class="folio" data-act="rift-sub" data-id="branches"><span class="row">${icon("fork",26)}<span><b class="serif">平行 IF 与未来</b><small>共 ${altLines(w).length} 条平行及未来世界线</small></span>${icon("next",18)}</span><span class="detail">从旧事分叉、开辟异界 AU，或让未来的警报传回今天。</span></button>
          <button class="folio" data-act="tab" data-id="history"><span class="row">${icon("quill",26)}<span><b class="serif">全自动历史编年轴</b><small>已录 ${w.chronicle.length} 条史事（世界书原典 + 剧情表现）</small></span>${icon("next",18)}</span><span class="detail">干净清爽的编年时间轴，随剧情推进后台全自动入史。</span></button>
        </div>`;

      return intro + smartAction + crossing + kpiStrip + radarCard + varStrip + questSection + advanced("世界档案速览",quickNav);
    }

    // ===== 2. 诸国与家国（分段子标签：十国总览 | 城邦与领主 | 国家视角外交 | 家国故事集）=====
    function renderNations(w) {
      const polList = living(w), fallen = w.polities.filter(p => p.lifecycle === "fallen");
      const ties = activeTies(w);
      if (!byId(polList, ui.settlementPolityFilter)) ui.settlementPolityFilter = "__all__";
      const totalSets = polList.reduce((s, p) => s + (p.settlements?.length || 0), 0);
      const activeSetId = E.resolveActiveSettlement(w, w.currentLocation)?.settlement?.id || "";
      const subTabs = `<nav class="sub-tabs" aria-label="诸国子分区">
        <button class="sub-tab ${ui.nationsSub === "overview" ? "active" : ""}" data-act="nations-sub" data-id="overview">诸国总览 (${polList.length})</button>
        <button class="sub-tab ${ui.nationsSub === "settlements" ? "active" : ""}" data-act="nations-sub" data-id="settlements">城邦与领主 (${totalSets})</button>
        <button class="sub-tab ${ui.nationsSub === "diplomacy" ? "active" : ""}" data-act="nations-sub" data-id="diplomacy">国家视角外交 (${ties.length})</button>
        <button class="sub-tab ${ui.nationsSub === "stories" ? "active" : ""}" data-act="nations-sub" data-id="stories">家国故事集 (${(w.nationStories || []).length})</button>
      </nav>`;

      const setPols = ui.settlementPolityFilter === "__all__" ? polList : polList.filter(p => p.id === ui.settlementPolityFilter);
      const targetPolForAdd = ui.settlementPolityFilter !== "__all__" ? ui.settlementPolityFilter : (polList[0]?.id || "augustum");
      const settlementsSection = heading("城邦与领主","shield") + advanced("扩充版图",act("ai-settlements","从世界书补全城镇","stars",targetPolForAdd)+act("new-settlement","新增领地或分封","add",targetPolForAdd)) +
        `<p class="hint">点选城邦可投资、设防、渗透或册封领主。红色标记代表次元战区。</p>
        <div class="char-pills">
          <button class="char-pill ${ui.settlementPolityFilter === "__all__" ? "selected" : ""}" data-act="filter-set-polity" data-id="__all__">全部国家 (${totalSets})</button>
          ${polList.map(p => `<button class="char-pill ${ui.settlementPolityFilter === p.id ? "selected" : ""}" data-act="filter-set-polity" data-id="${esc(p.id)}">${esc(p.name.slice(0, 7))} · ${(p.settlements || []).length}</button>`).join("")}
        </div>` +
        setPols.map(p => {
          const list = p.settlements || [];
          if (!list.length) return "";
          return `${ui.settlementPolityFilter === "__all__" ? `<div class="row" style="margin:14px 0 6px"><b class="serif" style="color:var(--gold);font-size:16px">${esc(p.name)} · 下辖 ${list.length} 处重镇与领地</b>${act("ai-settlements","AI 扩充本国城邦","stars",p.id,"link")}</div>` : ""}
          <div class="set-grid">${list.map(st => `<button type="button" class="set-card ${st.warZone ? "battle" : ""} ${st.id === activeSetId ? "active-loc" : ""}" data-act="settlement" data-id="${esc(p.id)}|${esc(st.id)}">
            <div class="set-top"><b>${esc(st.name)}${st.id === activeSetId ? " · 当前所在" : ""}</b><span class="set-kind">${esc(st.warZone ? "次元战区" : st.occupiedBy ? "沦陷 · 地下反抗" : st.kind)}</span></div>
            <small style="color:var(--gold)">领主：${esc(st.lord)}${st.lordTitle ? `（${esc(st.lordTitle)}）` : ""}</small>
            ${st.house ? `<small style="color:var(--soft)">掌权家族/机构：${esc(st.house)}</small>` : ""}
            <div class="radar-metrics">
              <span class="stat-cell"><span>繁荣</span><b>${E.clamp(st.prosperity,0,100)}</b></span>
              <span class="stat-cell"><span>驻军</span><b>${E.clamp(st.garrison,0,100)}</b></span>
              <span class="stat-cell"><span>治安</span><b>${E.clamp(st.order,0,100)}</b></span>
            </div>
            <small style="color:var(--soft);line-height:1.5">${esc(st.specialty)}</small>
            ${st.rumor ? `<small style="color:var(--faint);border-left:2px solid var(--line);padding-left:8px">${esc(st.rumor)}</small>` : ""}
          </button>`).join("")}</div>`;
        }).join("");

      const sky = ui.narrow ? "" : `<section class="diplomatic">
        ${heading("诸界势力外交星阵","stars",'<span class="rubric">DIPLOMATIC ORBITS</span>')}
        <div class="stage">${V.renderFactionConstellationSvg({...w, polities:polList, diplomacy:ties})}<div class="legend">
          ${Object.entries(D.DIPLOMACY).filter(([k]) => ties.some(d => d.status === k)).map(([k,label])=>`<span class="${k}">${label}</span>`).join("")}
        </div></div></section>`;

      const icons = { ally:"shield", embargo:"ban", war:"swords", vassal:"crown", neutral:"seal" };
      if (ui.dipFilterPolity === "__auto__" || !byId(polList, ui.dipFilterPolity)) {
        const rankedPol = polList.slice().sort((a, b) => E.getPolityPerspectiveRelations(w, b.id).length - E.getPolityPerspectiveRelations(w, a.id).length);
        ui.dipFilterPolity = rankedPol[0]?.id || polList[0]?.id || "";
      }
      const povPol = byId(polList, ui.dipFilterPolity) || polList[0] || null;
      const povDips = povPol ? E.getPolityPerspectiveRelations(w, povPol.id) : [];
      const linkedPolIds = new Set(povDips.map(d => d.otherId));
      const quietPols = povPol ? polList.filter(p => p.id !== povPol.id && !linkedPolIds.has(p.id)) : [];
      const povLead = povPol?.leaders?.[0] ? `${povPol.leaders[0].name}（${povPol.leaders[0].title}）` : "";
      const dramaCadenceLabel = settings.autoPolityDrama === "calendar_smart" ? "MVU 历法智能（和平每1天 / 战时每半天）"
        : settings.autoPolityDrama === "calendar_half" ? "MVU 历法固定每半天"
        : settings.autoPolityDrama === "calendar_day" ? "MVU 历法固定每天"
        : settings.autoPolityDrama === "calendar_3days" ? "MVU 历法每 3 天"
        : (Number(settings.autoPolityDrama) > 0 ? `每 ${settings.autoPolityDrama} 轮自动轮转推演` : "仅手动推演");
      const conspiracies = Array.isArray(w.polityConspiracies) ? w.polityConspiracies.filter(Boolean) : [];
      const pendingEchoText = w.pendingPolityEcho
        ? (typeof w.pendingPolityEcho === "string" ? w.pendingPolityEcho : (w.pendingPolityEcho.publicRumor || w.pendingPolityEcho.spillover || w.pendingPolityEcho.summary || w.pendingPolityEcho.text || ""))
        : "";
      const residentHit = typeof E.detectResidentPolity === "function" ? E.detectResidentPolity(w) : null;
      const residentPol = residentHit?.polity || (residentHit?.id ? residentHit : null);
      const standingCls = rep => rep <= -25 ? "hostile" : rep >= 25 ? "warm" : "";
      const polityActions = [
        ["inquire", "打听政局动向", "echo"],
        ["assist", "承接官方委托", "scroll"],
        ["negotiate", "外交游说斡旋", "shield"],
        ["disrupt", "情报渗透搅局", "eye"],
        ["trade", "申请特许通商", "crown"]
      ];
      const residentCard = residentPol ? (() => {
        const rep = Number(residentPol.playerRep || 0);
        const stand = residentPol.playerStanding || "中立旅人";
        const macro = typeof E.derivePolityMacroState === "function" ? E.derivePolityMacroState(w, residentPol.id) : null;
        return `<section class="pol-resident-card">
          <div class="radar-head">
            <div>
              <span class="rubric">当前所在国态势卡 · ${esc(w.currentLocation || residentPol.name)}${macro?.stateLabel ? ` · ${esc(macro.stateLabel)}` : ""}</span>
              <h3>${esc(residentPol.name)} <small style="font-weight:400;color:var(--soft)">（${esc(residentPol.regime)}）</small></h3>
            </div>
            <span class="pol-stand-badge ${standingCls(rep)}">${esc(stand)} · 声望 ${rep > 0 ? "+" + rep : rep}</span>
          </div>
          ${macro ? `<div class="focus-bar">国态传导：<b>${esc(macro.stateLabel)}</b> · 物价 ${esc(macro.priceMod || "基准")} · 城防盘查：${esc(macro.patrolLevel || "常规")}${macro.guildShift ? ` · 公会：${esc(macro.guildShift)}` : ""}${macro.sceneBrief ? `<br><span style="color:var(--soft)">${esc(macro.sceneBrief)}</span>` : ""}</div>` : ""}
          ${residentPol.currentDecree ? `<div class="aftermath-note" style="margin-top:0"><b>当期法案与委托契机：</b>${esc(residentPol.currentDecree)}</div>` : `<small>当前暂未颁布新的紧急法案，可通过下方涉外行动在冒险者公会或议院打听风声。</small>`}
          <div class="pol-act-bar">${polityActions.map(([k, lbl, ic]) => act("polity-interact", lbl, ic, `${residentPol.id}|${k}`, k === "assist" ? "btn primary" : "btn")).join("")}</div>
          <small>点击任一涉外行动将写入一次性叙事线索并将自然语言草稿填入输入框，绝不自动发送。</small>
        </section>`;
      })() : "";

      const dramaBoard = `<section class="pol-drama-board">
        <div class="radar-head">
          <div>
            <span class="rubric">大陆地缘动态 &amp; 情报暗战榜 · ${esc(dramaCadenceLabel)}</span>
            <h3>诸国自主博弈与后台暗线</h3>
          </div>
          ${act("settings", "调整演进步频", "sync", "", "link")}
        </div>
        ${pendingEchoText ? `<div class="focus-bar">待传入下幕正文的现世波及：${esc(pendingEchoText)}</div>` : `<small>即使正文未提及远方政权，各存活国家也会按步频自主推进同盟峰会、魔导贸易、情报暗战与全面战争。</small>`}
        ${conspiracies.length ? `<div class="pol-conspiracy-list">${conspiracies.slice(0, 6).map(cp => {
          const stg = E.clamp(Number(cp.stage || 1), 1, 3);
          const stgLbl = stg >= 3 ? "全面引爆 3/3" : stg === 2 ? "发酵 2/3" : "潜伏 1/3";
          const actors = (cp.polityIds || []).map(pid => byId(w.polities, pid)?.name || pid).join(" × ");
          return `<article class="pol-conspiracy-item">
            <div class="row"><b>${esc(cp.title || actors || "跨国暗战")}</b><span class="set-kind">${esc(stgLbl)}</span></div>
            <div class="pol-stage-bar">${[1,2,3].map(n => `<i class="${n <= stg ? (stg >= 3 ? "boom" : "lit") : ""}"></i>`).join("")}</div>
            ${cp.publicRumor ? `<small style="color:var(--ink)"><b>公开传闻（可入正文）：</b>${esc(cp.publicRumor)}</small>` : ""}
            ${cp.hiddenPlot ? `<div class="dip-secret"><b>机密黑幕（观众层防全知隔离）：</b>${esc(cp.hiddenPlot)}</div>` : ""}
          </article>`;
        }).join("")}</div>` : `<small>当前尚无正在发酵的跨国情报阴谋；随剧情同步或手动推演后，暗战账本将自动在此呈现。</small>`}
      </section>`;

      const dipRich = heading("国家视角外交簿","swords") +
        `<p class="hint">先点选一个国家，下方只以「该国单一视角」呈现它对其他国家的真实态度与对方回看；点击任意对象可一键切到对方视角对照，手机与电脑一目了然。</p>
        <div class="char-pills">
          ${polList.map(p => {
            const cnt = E.getPolityPerspectiveRelations(w, p.id).length;
            return `<button class="char-pill ${ui.dipFilterPolity === p.id ? "selected" : ""}" data-act="filter-dip-polity" data-id="${esc(p.id)}">${esc(p.name.slice(0, 8))}${cnt ? ` · ${cnt}` : ""}</button>`;
          }).join("")}
        </div>` +
        (povPol ? `<div class="pov-banner">
          <div><b>【${esc(povPol.name)}】的视角 · 本国眼中的 ${povDips.length} 个建交/对峙国家</b><br><small>${esc([povPol.regime, povLead && ("领导人：" + povLead), povPol.status].filter(Boolean).join(" · "))}</small></div>
          ${act("polity","进入" + povPol.name.slice(0, 6) + "国政与外交面板","swords",povPol.id,"link")}
        </div>` : "") +
        `<div class="dip-rich-grid">${povDips.map(d => {
          const barPct = E.clamp(Math.round((d.tension + 100) / 2), 4, 98);
          return `<article class="dip-card ${esc(d.status)}">
            <div class="dip-card-head">
              <button class="link" style="min-height:auto;padding:0;font:600 16px/1.35 var(--serif);color:var(--ink)" data-act="filter-dip-polity" data-id="${esc(d.otherId)}" title="切换到该国视角">${esc(d.otherName)} <small style="color:var(--gold)">切换该国视角 ›</small></button>
              <span class="badge ${esc(d.status)}">${icon(icons[d.status],15)}${esc(D.DIPLOMACY[d.status] || d.status)} · ${esc(d.label)}</span>
            </div>
            <small>${esc([d.otherRegime, d.otherLeader && ("领导人：" + d.otherLeader)].filter(Boolean).join(" · "))}</small>
            <span class="stat">两国关系温度<span class="meter"><i style="width:${barPct}%"></i></span><span class="num">${d.tension > 0 ? "+" + d.tension : d.tension}</span></span>
            <div class="pov-quote"><b style="color:var(--gold)">${esc(povPol.name)} 眼中的 ${esc(d.otherName)}：</b>${esc(d.myView)}</div>
            ${d.theirView ? `<div class="pov-reply"><b>而 ${esc(d.otherName)} 眼中的 ${esc(povPol.name)}：</b>${esc(d.theirView)}</div>` : ""}
            ${(d.publicStance || d.secretAgenda || d.historyNote) ? `<details style="margin-top:2px"><summary style="min-height:36px;font-size:13px;padding-block:4px">查看公开姿态、私下盘算与历史渊源${icon("down")}</summary>
              <div class="stack" style="gap:6px;margin-top:6px">
                ${d.publicStance ? `<div class="dip-sub"><b>公开姿态：</b>${esc(d.publicStance)}</div>` : ""}
                ${d.secretAgenda ? `<div class="dip-secret"><b>私下盘算：</b>${esc(d.secretAgenda)}</div>` : ""}
                ${d.historyNote ? `<small>历史渊源：${esc(d.historyNote)}</small>` : ""}
              </div>
            </details>` : ""}
            <div class="inline" style="margin-top:auto">${act("filter-dip-polity","切到" + d.otherName.slice(0,6) + "视角","eye",d.otherId,"link")}${act("polity","查看" + d.otherName.slice(0,6) + "详情","next",d.otherId,"link")}</div>
          </article>`;
        }).join("") || '<p class="empty">该国暂未与其他国家缔结公开条约或直接对峙；可等待自动轮转或展开底部导演工具立即推演。</p>'}</div>` +
        (quietPols.length ? `<details style="margin-top:10px"><summary style="min-height:38px;font-size:13px">其余 ${quietPols.length} 个暂未建交 / 冷眼观望的国家（点击可切换视角）${icon("down")}</summary>
          <div class="char-pills" style="margin-top:8px">${quietPols.map(qp => `<button class="char-pill" data-act="filter-dip-polity" data-id="${esc(qp.id)}">${esc(qp.name)} · 暂未建交</button>`).join("")}</div>
        </details>` : "") +
        `<details class="advanced"><summary>导演工具 · 手动调整双边关系与立即推演${icon("down")}</summary>
          <div class="toolbar" style="margin-top:10px">
            ${act("politics-turn","立即推演新一季诸国风云","sync","","btn primary")}
            ${povPol ? act("polity","打开" + povPol.name.slice(0,6) + "手动外交抽屉","swords",povPol.id,"btn") : ""}
          </div>
        </details>`;

      const stories = Array.isArray(w.nationStories) ? w.nationStories : [];
      const filteredStories = ui.storyPolityFilter === "__all__" ? stories : stories.filter(s => s.polityId === ui.storyPolityFilter);
      const storySection = heading("国家与个人故事集（家国列传）","book",act("gen-nation-story","生成一篇新家国故事","stars","","btn primary")) +
        `<p class="hint">记录具体国家与具体个人（主角或关键 NPC）之间的真实命运纠葛——谁缔造了它、谁是它的铁壁、谁上了它的通缉令。当你在该国活动时，相关故事会自动动态注入正文！</p>
        <div class="char-pills">
          <button class="char-pill ${ui.storyPolityFilter === "__all__" ? "selected" : ""}" data-act="filter-story-polity" data-id="__all__">全部国家（${stories.length}）</button>
          ${w.polities.map(p => {
            const cnt = stories.filter(s => s.polityId === p.id).length;
            return `<button class="char-pill ${ui.storyPolityFilter === p.id ? "selected" : ""}" data-act="filter-story-polity" data-id="${esc(p.id)}">${esc(p.name.slice(0, 8))}${cnt ? ` · ${cnt}` : ""}</button>`;
          }).join("")}
        </div>
        ${filteredStories.length ? `<div class="story-grid">${filteredStories.map(st => {
          const pol = byId(w.polities, st.polityId);
          const ch = st.characterId === "player" ? w.characters?.player : w.characters?.[st.characterId];
          return `<article class="story-card">
            <span class="rubric">${esc(pol?.name || st.polityId)} × ${esc(ch?.name || "主角")} · ${esc(st.roleTag)} · 复兴 ${esc(st.year)} 年</span>
            <h4>《${esc(st.title)}》</h4>
            <p>${esc(st.story)}</p>
            ${st.impact ? `<div class="aftermath-note">现实影响：${esc(st.impact)}</div>` : ""}
            <div class="inline" style="margin-top:auto">
              ${pol ? act("polity","查看该国","crown",pol.id,"link") : ""}
              ${ch ? act("person","查看人物","eye",ch.id,"link") : ""}
            </div>
          </article>`;
        }).join("")}</div>` : '<p class="empty">该国家暂无家国故事篇章。点击上方「生成一篇新家国故事」立刻结合当前剧情与人物补写！</p>'}`;

      const polCards = heading("现存诸国势力总览 (" + polList.length + ")","crown") + advanced("高级国政操作",act("sync-polity-wb","重读世界书政权","book")+act("create","创立新势力","add")+act("politics-turn","推演新一季","sync")) +
        `<p class="hint">每张国家卡集中呈现现任最高领导人、四维国力、内部权力分布彩条、最新两段国史沿革与关联人物；点击任意国家展开完整外交与国政抽屉。</p>` +
        `<div class="grid">${polList.map(p => {
          const figs = polityFigures(w, p.id);
          const leaders = Array.isArray(p.leaders) ? p.leaders : [];
          const pd = Array.isArray(p.powerDistribution) ? p.powerDistribution : [];
          const recentHist = (p.historyChain || []).slice(-2);
          return `<button class="folio" data-act="polity" data-id="${esc(p.id)}">
          <span class="row">${crest(p.id)}<span><b class="serif">${esc(p.name)}</b><small>${esc(p.regime)}${p.lifecycle === "reformed" ? " · 已改制" : !p.changed && p.worldbookSynced ? " · 原典已校准" : ""}</small></span>${icon("next",18)}</span>
          ${leaders.length ? `<span class="leader-line">领导人：${leaders.slice(0,2).map(l => `${esc(l.name)}（${esc(l.title)}）`).join(" · ")}</span>` : ""}
          <span class="stat-row-4">
            <span class="stat-cell"><span>国力</span><b>${E.clamp(p.power,0,100)}</b></span>
            <span class="stat-cell"><span>稳定</span><b>${E.clamp(p.stability,0,100)}</b></span>
            <span class="stat-cell"><span>奥术</span><b>${E.clamp(p.arcana,0,100)}</b></span>
            <span class="stat-cell"><span>民心</span><b>${E.clamp(p.morale,0,100)}</b></span>
          </span>
          ${pd.length ? `<div><span class="pd-bar" title="国家内部权力分布">${pd.map(x => `<i style="width:${E.clamp(x.share,2,100)}%;background:${esc(x.color || "#d6b77c")}"></i>`).join("")}</span><small style="margin-top:4px">${pd.slice(0,3).map(x => `${esc(x.faction)} ${x.share}%`).join(" · ")}</small></div>` : ""}
          <span class="detail">${esc(p.status)}${p.customLore || p.summary ? " — " + esc(E.clipClean(p.customLore || p.summary, 140)) : ""}</span>
          ${recentHist.length ? `<small style="color:var(--soft);line-height:1.55">${recentHist.map(h => `• ${esc(h)}`).join("<br>")}</small>` : ""}
          ${(p.settlements || []).length ? `<small style="color:var(--gold)">下辖重镇 (${p.settlements.length})：${p.settlements.slice(0,4).map(s => esc(s.name)).join(" · ")}${p.settlements.length > 4 ? "…" : ""}</small>` : ""}
          ${figs.length ? `<span class="fig-chips">${figs.slice(0,4).map(c => `<span class="fig-chip">${esc(c.name)}</span>`).join("")}${figs.length > 4 ? `<span class="fig-chip">+${figs.length-4}</span>` : ""}</span>` : ""}
          ${badges(w,p)}
        </button>`;
        }).join("")}</div>`;
      const oldCourt = `<details class="fallen-shelf"><summary>已覆灭政权名录 (${fallen.length})${icon("down")}</summary>
        <div class="grid">${fallen.map(p => `<button class="folio" data-act="polity" data-id="${esc(p.id)}">
          <span class="row"><b class="serif">${esc(p.name)}</b>${fallenMark(p)}</span>
          <small>${p.fallenYear != null ? esc(E.formatChronicleDateLabel(p.fallenYear)) : "年代未详"} · ${esc(p.fallenNote || "覆灭原由未录")}</small>
          <span>末代统治者 · ${esc(p.leaders?.map(l => l.name).join("、") || "未详")}</span>
        </button>`).join("") || '<small>尚无已覆灭的政权记录。</small>'}</div></details>`;
      const body = ui.nationsSub === "settlements" ? settlementsSection
        : ui.nationsSub === "diplomacy" ? (sky + dramaBoard + dipRich)
        : ui.nationsSub === "stories" ? storySection
        : residentCard + dramaBoard + polCards + oldCourt;
      return subTabs + body;
    }

    // ===== 3. 人物与暗流（分段子标签：视角关系簿 | 百年血谱树 | 幕后暗流 | 人物档案库）=====
    function renderPeople(w) {
      const allHouses = E.getAllHouseGenealogies(w);
      const undercurrents = Array.isArray(w.npcUndercurrents) ? w.npcUndercurrents : [];
      const totalChars = Object.keys(w.characters || {}).filter(id => id !== "player").length;
      const peopleSubTabs = `<nav class="sub-tabs" aria-label="人物子分区">
        <button class="sub-tab ${ui.peopleSub === "pov" ? "active" : ""}" data-act="people-sub" data-id="pov">视角关系簿</button>
        <button class="sub-tab ${ui.peopleSub === "bloodline" ? "active" : ""}" data-act="people-sub" data-id="bloodline">百年血谱树 (${Object.keys(allHouses).length})</button>
        <button class="sub-tab ${ui.peopleSub === "undercurrents" ? "active" : ""}" data-act="people-sub" data-id="undercurrents">幕后暗流 (${undercurrents.length})</button>
        <button class="sub-tab ${ui.peopleSub === "roster" ? "active" : ""}" data-act="people-sub" data-id="roster">人物档案库 (${totalChars})</button>
      </nav>`;

      const ucSection = heading("背着主角的「人物幕后暗流」","eye",act("npc-undercurrents","推演新一轮幕后暗流","sync","","btn primary")) +
        `<p class="hint">配角们不在你眼前时也在活着：这里记录 NPC 彼此私下发生的密谈、交易、争执或隐瞒（严格防 OOC）；点「下幕露出蛛丝马迹」即可让下轮正文里自然流露端倪！</p>` +
        (undercurrents.length ? undercurrents.map(u => {
          const names = (u.charIds || []).map(id => w.characters?.[id]?.name).filter(Boolean);
          return `<article class="uc-card">
            <div class="row">
              <span class="rubric">${names.length ? esc(names.join(" × ")) : "私下互动"} · 复兴 ${esc(u.year || w.currentYear)} 年${u.exposed ? " · 已放入下幕露马脚" : " · 暗中酝酿中"}</span>
            </div>
            <h4>${esc(u.title)}</h4>
            <p>${esc(u.detail)}</p>
            ${u.cueHint ? `<div class="aftermath-note">可露出的蛛丝马迹：${esc(u.cueHint)}</div>` : ""}
            <div class="inline">${act("expose-undercurrent", u.exposed ? "已安排下幕露马脚" : "让下幕正文露出蛛丝马迹", "echo", u.id, u.exposed ? "btn selected" : "btn", u.exposed ? "disabled" : "")}</div>
          </article>`;
        }).join("") : '<p class="empty">暂无记录的幕后暗流。点击上方「推演新一轮幕后暗流」，看看配角们背着你都在聊什么！</p>');

      const relChars = V.rankCharacters(w).slice(0, 14);
      if (ui.relFilterChar === "__auto__" || !w.characters?.[ui.relFilterChar]) {
        ui.relFilterChar = w.characters?.player ? "player" : (relChars[0]?.id || "");
      }
      const povChar = ui.relFilterChar ? w.characters?.[ui.relFilterChar] : null;
      const povName = povChar ? (povChar.id === "player" ? "你（主角）" : povChar.name) : "";
      const isPlayerPov = povChar?.id === "player";
      const povList = povChar ? E.getCharacterPerspectiveRelations(w, povChar.id) : [];
      const relSection = heading("角色视角关系簿","fork") + advanced("高级人物操作",act("deep-relations","细化双向态度","stars")+act("kin","添加新关系","add",povChar?.id || "player")+act("enrich-kin","补全人物与归属","stars")) +
        `<p class="hint">点选任意角色（包含有独立意识的器灵/古兵器），下方集中呈现 TA 与众人的真实态度、阵营、层级、位置、实时心境与性格底线；点击底部按钮可一键互换视角或展开完整列传。</p>
        <div class="char-pills">
          ${relChars.map(c => {
            const cnt = E.getCharacterPerspectiveRelations(w, c.id).length;
            return `<button class="char-pill ${ui.relFilterChar === c.id ? "selected" : ""}" data-act="filter-rel-char" data-id="${esc(c.id)}">${esc(c.id === "player" ? "你（主角）" : c.name)}${cnt ? ` · ${cnt}` : ""}</button>`;
          }).join("")}
        </div>` +
        (povChar ? `<div class="pov-banner">
          <div><b>【${esc(povName)}】的视角 · 共关联 ${povList.length} 位角色</b><br><small>${esc([povChar.currentHistoricalTitle || povChar.initialSetting, povChar.mvuLocation && ("位于：" + povChar.mvuLocation), povChar.mvuMood && ("心境：" + povChar.mvuMood)].filter(Boolean).join(" · "))}</small></div>
          ${act("person","查看" + (povChar.id === "player" ? "主角" : povChar.name) + "完整列传","eye",povChar.id,"link")}
        </div>` : "") +
        (povList.length ? `<div class="rel-grid">${povList.map(r => {
          const primaryQuote = isPlayerPov
            ? (r.theirView ? `<div class="pov-quote"><b style="color:var(--gold)">${esc(r.otherName)} 对你的态度：</b>${esc(r.theirView)}</div>` : "")
            : (r.myView ? `<div class="pov-quote"><b style="color:var(--gold)">${esc(povName)} 眼中的 ${esc(r.otherName)}：</b>${esc(r.myView)}</div>` : "");
          const secondaryQuote = isPlayerPov
            ? (r.myView ? `<div class="pov-reply"><b>你对 ${esc(r.otherName)} 的看法：</b>${esc(r.myView)}</div>` : "")
            : (r.theirView ? `<div class="pov-reply"><b>而 ${esc(r.otherName)} 眼中的 ${esc(povName)}：</b>${esc(r.theirView)}</div>` : "");
          return `<article class="rel-card">
          <div class="rel-head">
            <span class="rel-name">${esc(r.otherName)}</span>
            <span class="fav-badge ${esc(r.favorTone || "neutral")}">${esc(r.badgeText)}</span>
          </div>
          <div class="meta-row">
            ${r.otherPresent ? `<span class="meta-chip present">当前在场</span>` : ""}
            ${r.otherEntity ? `<span class="meta-chip spirit">器灵/有意识兵器</span>` : ""}
            ${r.otherPolity ? `<span class="meta-chip">${esc(r.otherPolity)}</span>` : ""}
            ${r.otherRace ? `<span class="meta-chip">${esc(r.otherRace)}</span>` : ""}
            ${r.otherTier ? `<span class="meta-chip">${esc(r.otherTier)}</span>` : ""}
            ${r.otherHouse ? `<span class="meta-chip">${esc(r.otherHouse)}</span>` : ""}
            ${r.otherLocation ? `<span class="meta-chip">地点：${esc(r.otherLocation)}</span>` : ""}
            ${r.otherMood ? `<span class="meta-chip mood">心境：${esc(r.otherMood)}</span>` : ""}
          </div>
          ${r.otherTitle ? `<small style="color:var(--soft)">${esc(r.otherTitle)}${r.publicFace ? " · 公开关系：" + esc(r.publicFace) : ""}</small>` : ""}
          ${primaryQuote}
          ${secondaryQuote}
          ${(r.otherProfile || r.otherAbilities) ? `<div class="rel-profile">
            ${r.otherProfile ? `<div><b style="color:var(--ink)">性格与底线：</b>${esc(r.otherProfile)}</div>` : ""}
            ${r.otherAbilities ? `<div style="margin-top:3px"><b style="color:var(--ink)">核心能力：</b>${esc(r.otherAbilities)}</div>` : ""}
          </div>` : ""}
          ${r.secret ? `<details style="margin-top:2px"><summary style="min-height:36px;font-size:13px;padding-block:4px">查看两人共同秘密 / 过往恩怨${icon("down")}</summary><div class="dip-secret">${esc(r.secret)}</div></details>` : ""}
          ${(r.trust != null || r.tension != null) ? `<div class="stats">
            <span class="stat">信任<span class="meter"><i style="width:${E.clamp(r.trust ?? 50,0,100)}%"></i></span><span class="num">${E.clamp(r.trust ?? 50,0,100)}</span></span>
            <span class="stat">张力<span class="meter"><i style="width:${E.clamp(r.tension ?? 30,0,100)}%"></i></span><span class="num">${E.clamp(r.tension ?? 30,0,100)}</span></span>
          </div>` : ""}
          <div class="rel-foot">
            <button type="button" class="link" data-act="filter-rel-char" data-id="${esc(r.otherId)}">切换 TA 视角 ›</button>
            <button type="button" class="link" data-act="person" data-id="${esc(r.otherId)}">完整列传 ›</button>
          </div>
        </article>`;
        }).join("")}</div>` : '<p class="empty">该角色暂无记录的关系，点击上方「AI 细化双向真实看法」或「添加新关系」即可立刻补充！</p>');
      const genCandidates = [
        w.characters?.player || { id: "player", name: "你（主角）", race: "人类" },
        ...V.rankCharacters(w).filter(c => c.id !== "player").slice(0, 10)
      ];
      if (!genCandidates.some(c => c.id === ui.genCharId)) ui.genCharId = "player";
      const genOwner = genCandidates.find(c => c.id === ui.genCharId) || genCandidates[0];
      const activeHouse = allHouses[genOwner.id] || null;
      const houseLinks = E.getHouseTreeLinks(w, genOwner.id);
      const startYearNow = E.getCampaignStartYear(w);
      const spanOpts = [[200,"200年 · 凡人5代"],[350,"350年 · 复兴世家（推荐）"],[500,"500年 · 跨二次交汇"],[1000,"1000年 · 长生古族"]];
      const tamper = w.ancestorTamper && typeof w.ancestorTamper === "object" ? w.ancestorTamper : null;
      const tamperActive = Boolean(tamper && tamper.status === "active");
      const tamperAlertHtml = tamperActive ? (() => {
        const erosionPct = E.clamp(Number(tamper.erosion ?? 20), 0, 100);
        const stageNum = E.clamp(Number(tamper.stage ?? 1), 1, 3);
        const stageLbl = tamper.stageLabel || (stageNum >= 3 ? "新史定格临界" : stageNum === 2 ? "立场撕扯" : "细微失真");
        const targetCharId = tamper.targetCharId || genOwner.id;
        const targetGenIdx = Math.max(1, Number(tamper.generationIndex) || 1);
        return `<section class="tamper-alert">
          <div class="radar-head">
            <div>
              <span class="rubric" style="color:var(--red)">先祖因果干涉警报 · 阶段 ${stageNum}/3（${esc(stageLbl)}）</span>
              <h3>${esc(tamper.tamperTitle || `【${tamper.houseName || "涉事氏族"}】先祖历史正遭时间逆流篡改`)}</h3>
              <small style="color:var(--soft)">涉事家族：<b>${esc(tamper.houseName || "未录氏族")}</b> · 受牵连伙伴：<b>${esc(tamper.targetCharName || "同伴")}</b>${tamper.generationLabel ? ` · 涉事世代：${esc(tamper.generationLabel)}` : ""}</small>
            </div>
            <span class="fav-badge hostile">侵蚀度 ${erosionPct}%</span>
          </div>
          <div class="tamper-meter">
            <span>因果侵蚀进度</span>
            <span class="meter"><i style="width:${erosionPct}%"></i></span>
            <span class="num">${erosionPct}% / 100%</span>
          </div>
          <div class="tamper-meta">
            <div class="tamper-box"><b>现世可观测异象（严防全知 · 不抹杀亲历记忆）</b>${esc(tamper.inWorldOmen || "传世纹章信物出现细微错位，旧石碑与档案记载似与记忆略有出入。")}</div>
            <div class="tamper-box"><b>友情与家族张力（现世本心 vs 氏族立场）</b>${esc(tamper.friendshipTension || "受牵连伙伴依然铭记与你并肩的过往，却开始承受来自家族旧约与立场的无形撕扯。")}</div>
          </div>
          <div class="toolbar">
            ${act("ancestor-defend", "护守纹章·稳住羁绊", "shield", tamper.id || "", "btn primary")}
            ${act("ancestor-open-rewrite", "追溯先祖·重塑旧约", "quill", `${targetCharId}|${targetGenIdx}`, "btn")}
            ${act("ancestor-advance", "推进侵蚀观测", "hour", tamper.id || "", "btn")}
            ${act("ancestor-solidify", "接受新史定格", "seal", tamper.id || "", "btn danger")}
          </div>
        </section>`;
      })() : "";
      const tamperDirectorHtml = `<details style="margin-top:12px"><summary>导演工具 · 先祖因果博弈演练与危机测试${icon("down")}</summary>
        <div class="stack" style="margin-top:8px">
          ${tamper && tamper.status && tamper.status !== "active" ? `<div class="inset"><b>最近一次先祖因果结案记录</b>\n家族：${esc(tamper.houseName || "未知")} · 伙伴：${esc(tamper.targetCharName || "未知")} · 结局：${esc(tamper.status === "repelled" ? "护守纹章击退篡改" : tamper.status === "rewritten" ? "主动追溯并重塑先祖旧约" : tamper.status === "solidified" ? "新史定格入编年" : tamper.status)}</div>` : ""}
          <small>当存在敌对时空来客或世界偏离度达到 35% 以上时，先祖篡改危机可随剧情自动浮现（上限 1 起，14 游戏日冷却）。如需主动体验或测试先祖因果博弈，可点击下方按钮立即触发一次模拟危机：</small>
          <div class="toolbar">
            ${act("ancestor-trigger", tamperActive ? "已有活跃先祖危机（请先处置）" : "模拟先祖篡改危机", "rift", genOwner.id, "btn", tamperActive ? "disabled" : "")}
          </div>
        </div>
      </details>`;
      const bloodlineSection = heading("诸族百年血谱与纹章谱系（家旗 × 先祖因果 × 跨族血脉树）","book",`<span class="inline">${act("gen-house-bloodline", activeHouse ? "按所选跨度重修" : "AI 生成百年血谱","stars",genOwner.id,"btn primary")}${activeHouse ? act("refine-house-bloodline","AI 细化世系与联姻","quill",genOwner.id,"btn") : ""}${act("open-link-house","串联跨族血脉","fork",genOwner.id,"link")}</span>`) +
        `<p class="hint">整部复兴纪元共 ${esc(startYearNow)} 年（复兴前 230 年为第二次位面交汇）。可为主角与每位重要角色编修数百年的完整纹章谱系，随时「改写此代先祖」触发编年、偏离度与跨族态度四重蝴蝶效应，或应对时空逆流引发的先祖因果干涉危机。</p>` +
        tamperAlertHtml +
        `<div class="char-pills">
          ${genCandidates.map(c => {
            const h = allHouses[c.id];
            const linkCnt = E.getHouseTreeLinks(w, c.id).length;
            const lbl = c.id === "player" ? `我的家族${h ? " · " + h.houseName.slice(0, 6) : ""}` : `${c.name}${h ? " · " + h.houseName.slice(0, 5) : ""}`;
            return `<button class="char-pill ${ui.genCharId === c.id ? "selected" : ""}" data-act="select-gen-char" data-id="${esc(c.id)}">${esc(lbl)}${h ? ` (${h.spanYears}年${linkCnt ? "·" + linkCnt + "联" : ""})` : ""}</button>`;
          }).join("")}
        </div>
        <div class="char-pills" style="margin-top:6px">
          ${spanOpts.map(([yrs, lbl]) => `<button class="char-pill ${ui.genSpan === yrs ? "selected" : ""}" data-act="select-gen-span" data-id="${yrs}">${esc(lbl)}</button>`).join("")}
        </div>
        <details style="margin:6px 0 12px"><summary style="min-height:40px;font-size:13px;padding-block:4px">自定义氏族名与出身风味（可选 · 留空则由 AI 自动贴合人设生成）${icon("down")}</summary>
          <div class="two" style="margin-top:8px">
            ${field("genHouse","家族/氏族全称",ui.genHouseInput || activeHouse?.houseName || genOwner.house || "","例如：星陨氏族 / 霜狼骑士世家")}
            ${field("genHint","出身风味或血脉偏好",ui.genHintInput,"例如：没落边疆骑士、远洋商贾、含精灵远祖血统")}
          </div>
        </details>` +
        (activeHouse ? `
          <div class="gen-banner">
            <div class="row">
              <div>
                <span class="rubric">${esc(genOwner.id === "player" ? "主角氏族家旗" : `${genOwner.name} 所属氏族家旗`)} · 跨度 ${esc(activeHouse.spanYears)} 年 · 始于 ${esc(activeHouse.foundedYearLabel)}</span>
                <h3>${esc(activeHouse.houseName)}</h3>
              </div>
              ${act("cue-house","让下幕提及家史","echo",genOwner.id,"link")}
            </div>
            <small>种族：${esc(activeHouse.race)} · 祖地：${esc(activeHouse.ancestralSeat)}</small>
            ${activeHouse.crestDesc ? `<small>族徽纹样：${esc(activeHouse.crestDesc)}</small>` : ""}
            ${activeHouse.motto ? `<div class="gen-motto">家训：「${esc(activeHouse.motto)}」</div>` : ""}
            <p style="font-size:14px;line-height:1.75">${esc(activeHouse.overview)}</p>
          </div>
          <div class="gen-links-box">
            <div class="row" style="margin-bottom:8px">
              <span class="gen-links-root">${icon("crown",14)} ${esc(activeHouse.houseName)} · 跨家族血脉树状联动（${houseLinks.length} 脉）</span>
              ${act("open-link-house","新增跨族血脉连结","add",genOwner.id,"link")}
            </div>
            ${houseLinks.length ? `<div class="gen-links-tree">${houseLinks.map(lk => `<div class="gen-link-branch ${esc(lk.tone)}">
              <div class="row">
                <div>
                  <span class="gen-tag ${esc(lk.tone)}">${esc(lk.typeLabel)}${lk.fromGen ? ` · 第 ${lk.fromGen} 代传出` : (lk.sourceGen ? ` · 承自对方第 ${lk.sourceGen} 代` : "")}</span>
                  <b class="serif" style="margin-left:6px;font-size:15px">${esc(lk.targetHouseName)}</b>
                  ${lk.targetCharName ? `<small style="margin-left:6px;color:var(--soft)">（${esc(lk.targetCharName)}）</small>` : ""}
                </div>
                ${lk.targetCharId ? `<button class="link" style="min-height:auto;padding:2px 0;font-size:13px" data-act="select-gen-char" data-id="${esc(lk.targetCharId)}">${lk.hasGenealogy ? "跃迁看该族血谱 ›" : "切至该族编修血谱 ›"}</button>` : ""}
              </div>
              <small style="color:var(--ink)">${esc(lk.label)}${lk.detail ? " — " + esc(lk.detail) : ""}</small>
            </div>`).join("")}</div>` : `<small>暂未记录与其他家族的血统/联姻/分家联动；点击「AI 细化世系与联姻」或「新增跨族血脉连结」即可把不同家族织成血脉大树！</small>`}
          </div>
          <div class="gen-tree">
            ${(activeHouse.generations || []).map((g, idx, arr) => {
              const isCur = idx === arr.length - 1 || g.phase === "当世";
              const genLinks = houseLinks.filter(lk => lk.direction === "outgoing" && lk.fromGen === g.gen);
              return `<article class="gen-node ${isCur ? "current" : ""}">
                <div class="row">
                  <span class="rubric" style="color:${isCur ? "var(--gold)" : "var(--soft)"}">${esc(g.eraLabel)}${g.lifespan ? " · " + esc(g.lifespan) : ""}</span>
                  <span class="inline" style="gap:6px">
                    <span class="gen-tag">${esc(g.phase || "传承")}</span>
                    <button type="button" class="gen-act-btn" data-act="ancestor-open-rewrite" data-id="${esc(genOwner.id)}|${idx + 1}">改写此代先祖</button>
                  </span>
                </div>
                <div style="font:600 16px/1.4 var(--serif);color:var(--ink)">${esc(g.patriarch)}${g.spouse && g.spouse !== "—" ? ` <small style="font-weight:400;color:var(--soft)">× 配偶：${esc(g.spouse)}</small>` : ""}</div>
                <small style="color:var(--gold)">${esc(g.title)}</small>
                <p style="font-size:13.5px;line-height:1.7;margin:2px 0">${esc(g.deed)}</p>
                ${(g.branches || []).map(br => `<div class="gen-branch">↳ 旁系支脉：${esc(br)}</div>`).join("")}
                ${genLinks.map(lk => `<div class="gen-cross-jump">
                  <span>↳ <b>跨族血脉分叉（${esc(lk.typeLabel)}）</b>：流向【${esc(lk.targetHouseName)}】· ${esc(lk.label)}</span>
                  ${lk.targetCharId ? `<button class="link" style="min-height:auto;padding:0;font-size:12px" data-act="select-gen-char" data-id="${esc(lk.targetCharId)}">查看该族血谱 ›</button>` : ""}
                </div>`).join("")}
              </article>`;
            }).join("")}
          </div>
          ${(activeHouse.heirlooms?.length || activeHouse.familySecret) ? `<div class="two gen-extras" style="margin-bottom:14px">
            ${activeHouse.heirlooms?.length ? `<div class="inset"><b>传世信物 / 秘典</b>\n${activeHouse.heirlooms.map(h => `• ${h.name}：${h.origin}`).join("\n")}</div>` : ""}
            ${activeHouse.familySecret ? `<div class="dip-secret"><b>跨越百年的家族隐秘：</b>${esc(activeHouse.familySecret)}</div>` : ""}
          </div>` : ""}
        ` : `<div class="empty">
          <p>「${esc(genOwner.id === "player" ? "你的家族" : genOwner.name)}」尚未编修百年血谱。</p>
          <p style="font-size:13px;margin:6px 0 12px">选好上方跨度（凡人推荐 200–350 年，跨二次交汇选 500 年，长生古族选 1000 年），点下方按钮即可由 AI 结合世界书与现有大家族自动编修完整世代纹章谱系与跨族血脉联动！</p>
          ${act("gen-house-bloodline","立即为「" + (genOwner.id === "player" ? "我" : genOwner.name) + "」编修 " + ui.genSpan + " 年血谱","stars",genOwner.id,"btn primary")}
        </div>`) + tamperDirectorHtml;

      const characters = V.rankCharacters(w);
      const visibleChars = ui.showAllKin || characters.length <= 12 ? characters : characters.slice(0, 12);
      const useVertical = ui.kinView === "tree" || (ui.kinView === "auto" && ui.narrow);
      const kinExtra = `<span class="inline">
        ${advanced("家史编修",act("gen-family-history","补全开局前家史","book")+act("enrich-kin","补全家族与归属","stars"))}
        ${act("kin-mode", useVertical ? "切换星盘图谱" : "切换竖排族谱", "eye", "", "link")}
        ${characters.length > 12 ? act("toggle-kin", ui.showAllKin ? `只看核心 12/${characters.length}` : `展开全部 ${characters.length}`, "fork", "", "link") : ""}
      </span>`;
      const treeSection = heading("家族族谱与 MVU 人物档案","crown",kinExtra) +
        `<p class="hint">按氏族自动整理全部人物，与 MVU 关系列表实时同步（含种族、生命层级、好感度与防 OOC 客观底线）；点击任意人物打开详细列传。</p>` +
        (characters.length ? `${useVertical
          ? renderVerticalFamilyTree(w, visibleChars)
          : `<div class="tree-scroll" tabindex="0" aria-label="横向浏览世系树">${V.renderLineageTreeSvg(w,D.RELATIONS,{ showAll: ui.showAllKin })}</div>
          <div class="grid">${visibleChars.map(c => {
            const pn = c.polityId ? byId(w.polities, c.polityId)?.name : "";
            return `<button class="folio person" data-act="person" data-id="${esc(c.id)}">
              <span class="row"><b class="serif">${esc(c.name)}</b>${icon("next",16)}</span>
              <small>${esc([pn, c.house || c.race, c.tier, Number.isFinite(Number(c.mvuFavor)) ? `好感 ${c.mvuFavor}` : ""].filter(Boolean).join(" · "))}${c.present ? " · 在场" : ""}</small>
              <span class="detail">${esc(c.initialSetting)} ${icon("next",15)} <strong>${esc(c.currentHistoricalTitle)}</strong></span>
            </button>`;
          }).join("")}</div>`}
          ${!ui.showAllKin && characters.length > 12 ? act("toggle-kin", `展开其余 ${characters.length - 12} 位人物`, "down") : ""}` : '<p class="empty">自动同步或点击「AI 补全家族与归属」后，完整氏族纹章谱系将呈现于此。</p>');

      const peopleBody = ui.peopleSub === "bloodline" ? bloodlineSection
        : ui.peopleSub === "undercurrents" ? ucSection
        : ui.peopleSub === "roster" ? treeSection
        : relSection;
      return peopleSubTabs + peopleBody;
    }

    function pair(a,b,subA = "",subB = "",label = "平行线",extra = "") {
      return `<div class="pair"><div><span class="rubric">你的真实世界</span><b>${esc(a)}</b>${subA ? `<small>${esc(subA)}</small>` : ""}</div>
        ${icon("next",17)}<div class="other"><span class="rubric">${esc(label)}</span><b>${esc(b)}</b>${subB ? `<small>${esc(subB)}</small>` : ""}${extra}</div></div>`;
    }
    function differences(w,b) {
      if (b && b.id !== "main" && (!b.anchorDateLabel || !b.targetDateLabel) && typeof E.ensureBranchExactDates === "function") {
        E.ensureBranchExactDates(w, b);
      }
      E.ensureBranchPlayable(w, b);
      const isSeepOn = b.seepageLevel && b.seepageLevel !== "off";
      const wb = b.worldBible || {};
      const worldBibleHtml = `${heading("平行世界设定卷宗（风貌 × 法则 × 实景切片）","book","","h3")}
        <div class="wb-box">
          <div class="wb-cell"><b>视觉风貌与空气氛围</b>${esc(wb.atmosphere || b.summary)}</div>
          <div class="wb-cell"><b>与主世界最根本的法则差异</b>${esc(wb.divergentLaw || b.forkHypothesis)}</div>
          <div class="wb-cell"><b>普通人与酒馆的日常切片</b>${esc(wb.dailyLife || "市井传闻与律令均已截然不同。")}</div>
        </div>
        ${b.sceneSnippet ? `<div class="vignette"><span class="rubric" style="display:block;margin-bottom:6px">异界实景短篇切片</span>${esc(b.sceneSnippet)}</div>` : ""}`;

      const polities = living(w).map(p => {
        const patch = b.polityOverrides?.[p.id];
        if (!patch) return "";
        const keys = ["name","regime","status","power","stability","arcana","morale"];
        if (!keys.some(k => patch[k] != null && patch[k] !== p[k])) return "";
        const details = o => `${o.regime} · ${o.status}`;
        const next = { ...p, ...patch };
        return pair(p.name, next.name, details(p), details(next), "平行线");
      }).join("");
      const chars = Object.values(w.characters).map(c => {
        const fate = b.characterFates?.[c.id];
        return fate && fate !== c.currentHistoricalTitle
          ? pair(c.name,c.name,c.currentHistoricalTitle || c.initialSetting,fate,"平行线里的 TA") : "";
      }).join("");
      const firstOverPolId = Object.keys(b.polityOverrides || {}).find(pid => byId(w.polities, pid));
      const firstOverPolName = firstOverPolId ? (b.polityOverrides[firstOverPolId]?.name || byId(w.polities, firstOverPolId)?.name) : "";

      const nextPlayHtml = `${heading("下一步怎么演？（点卡片推进或继续分叉出子树）","fork","","h3")}
        <p class="hint">点下面 3 张现成选项可把这条世界线推进一幕；也可以点「从这条线再生出一条子分支」，像树枝一样分叉出无数平行世界！</p>
        <div class="choice-grid">${(b.interventions || []).map((iv, idx) =>
          `<button class="choice-card ${esc(iv.tone || "hope")}" data-act="if-intervene" data-id="${esc(b.id)}|${idx}" ${ui.busy ? "disabled" : ""}>
            <b>${esc(iv.title)}</b><small>${esc(iv.impact)}</small>
          </button>`).join("")}</div>
        <form data-form="if-custom" data-branch="${esc(b.id)}">
          <div class="inline" style="flex-wrap:nowrap">
            <input type="text" name="customIntervene" placeholder="或者写一句你想在这条平行线里做的事…" required>
            <button type="submit" class="btn primary" style="flex:none" ${ui.busy ? "disabled" : ""}>推演下一幕</button>
          </div>
        </form>`;

      const bringToMainHtml = `${heading("把这条平行线带进主世界（每个按钮作用说明）","echo","","h3")}
        <div class="act-list">
          <div class="act-row">
            <div><b>从这条平行世界继续分叉出一条新子世界</b><small>保留当前这条线的设定，在此基础上生出第二层/第三层树枝分支（支持无限枝上生枝）。</small></div>
            ${act("if-fork-branch", "枝上生枝 · 再分叉", "fork", b.id, "btn")}
          </div>
          <div class="act-row">
            <div><b>跨界传闻与梦境</b><small>开启后进入第一级裂隙预警。可在「位面与裂隙」追踪异象或封锁通道。</small></div>
            ${act("if-seep-toggle", isSeepOn ? "已开启 · 点此关闭" : "点此开启传闻", "echo", b.id, isSeepOn ? "btn selected" : "btn primary")}
          </div>
          ${(b.salvageRelics || []).slice(0, 3).map(rel => `<div class="act-row">
            <div><b>带一件异线物品进正文：${esc(rel.name)}</b><small>${esc(rel.desc)}（点击后会放入下幕导演纸条，让这件物品在下一轮主剧情中现身）</small></div>
            ${act("if-salvage", rel.salvaged ? "已放入下幕正文" : "放入下幕正文", "seed", `${b.id}|${rel.id}`, rel.salvaged ? "btn selected" : "btn", rel.salvaged ? "disabled" : "")}
          </div>`).join("")}
          ${firstOverPolId ? `<div class="act-row">
            <div><b>把这个平行结局搬回真实主世界</b><small>将此线中「${esc(firstOverPolName)}」的政权变化直接覆盖到你的主世界正史（会真正改变现世格局，请按需使用）。</small></div>
            ${act("if-converge", "搬回真实世界", "seal", `${b.id}|${firstOverPolId}`, "btn")}
          </div>` : ""}
          <div class="act-row">
            <div><b>以此平行世界重开新档（导出存档文件）</b><small>把这条平行世界的全部国家与人物结局打包下载为 JSON，方便你开新聊天直接导入接着玩。</small></div>
            ${act("seed", "导出独立存档", "book", b.id, "btn")}
          </div>
          <div class="act-row">
            <div><b>删除这条平行世界</b><small>只删除这条推演卡片，绝对不影响你的真实主世界存档。</small></div>
            ${act("if-delete", "删除此线", "close", b.id, "btn danger")}
          </div>
        </div>`;

      const anchorLbl = b.anchorDateLabel || ("复兴 " + (w.currentYear || 488) + " 年");
      const targetLbl = b.targetDateLabel || ("复兴 " + (b.targetYear || w.currentYear || 488) + " 年");
      const branchChronicleHtml = `${heading(b.isAu ? `本平行宇宙独立编年史（共 ${(b.events || []).length} 幕 · 精确到天）` : `分支后续完整编年史（${anchorLbl} → ${targetLbl} · 共 ${(b.events || []).length} 幕）`, "quill", `<span class="inline">${act("if-continue", "续写后续历史 (+5年)", "stars", `${b.id}|5`, "btn primary", ui.busy ? "disabled" : "")}${act("history-scope", "在编年史页全屏读", "book", b.id, "link")}</span>`, "h3")}
        ${b.isAu ? `<p class="hint">该平行宇宙拥有独立的百年演进史与人物履历，每幕均标注日期与人设因果依据。</p>` : `<p class="hint">分歧日（${esc(anchorLbl)}）之前沿用主世界正史，以下为分歧之后的完整中间经过与后续演变；可随时点击右上角继续向后续写。</p>`}
        ${(b.events || []).length ? `<div class="br-chronicle">${b.events.map((e, idx) => `<article class="br-chapter">
          <div class="row"><span class="rubric">第 ${idx + 1} 幕 · ${esc(e.dateLabel || ("复兴 " + e.year + " 年"))}</span></div>
          <b>${esc(e.title)}</b>
          <p style="margin:0;font-size:13.5px;line-height:1.7">${esc(e.summary)}</p>
          ${e.causalNote ? `<div class="br-cause"><b>人设与史实因果依据：</b>${esc(e.causalNote)}</div>` : ""}
        </article>`).join("")}</div>` : `<p class="empty">该旧版分支尚未展开后续详史，点击右上角「续写后续历史 (+5年)」即可立刻补全！</p>`}`;

      return `<div class="comparisons">
        ${worldBibleHtml}
        ${branchChronicleHtml}
        ${polities ? heading("国家变化对比","crown","","h3")+polities : ""}
        ${chars ? heading("人物命运对比（严格遵循人设/实力/原籍推理）","fork","","h3")+chars : ""}
        ${nextPlayHtml}
        <details><summary>高级分支操作 · 跨界传闻、打捞、导出与删除${icon("down")}</summary>${bringToMainHtml}</details>
      </div>`;
    }

    function adversariesPanel(w) {
      const list = (Array.isArray(w.temporalAdversaries) ? w.temporalAdversaries : []).map(a => E.normalizeTemporalFigure(w, a));
      const activeList = list.filter(a => a && a.status === "active");
      const doneList = list.filter(a => a && a.status !== "active");
      const capFull = activeList.length >= (E.MAX_ACTIVE_TEMPORAL_QUESTS || 2);
      if (ui.selectedTemporalId && !activeList.some(a => a.id === ui.selectedTemporalId)) ui.selectedTemporalId = activeList[0]?.id || "";
      const selId = ui.selectedTemporalId || activeList[0]?.id || "";
      const orbitOrientation = (ui.narrow || win.innerHeight > win.innerWidth) ? "vertical" : "horizontal";
      const orbitSvg = V.renderTemporalOrbitSvg(w, { orientation: orbitOrientation, selectedId: selId });
      const orderedActive = selId ? [activeList.find(a => a.id === selId), ...activeList.filter(a => a.id !== selId)].filter(Boolean) : activeList;

      const renderCard = a => {
        const isPast = a.origin !== "future";
        const cl = E.formatAdversaryCharacterLayer(a);
        const q = a.quest;
        const stInfo = E.TEMPORAL_STANCES[a.stance] || E.TEMPORAL_STANCES.hostile;
        const mdInfo = E.TEMPORAL_MODES[a.presenceMode] || E.TEMPORAL_MODES.echo;
        const revOrigin = Boolean(a.revealed?.origin);
        const revWeak = Boolean(a.revealed?.weakness);
        const isEngaged = a.presenceMode === "manifest" || a.encounterStage === "engaged";
        const modeBtns = Object.entries(E.TEMPORAL_MODES).map(([mk, mv]) =>
          `<button type="button" class="char-pill ${a.presenceMode === mk ? "selected" : ""}" data-act="temporal-interact" data-id="${esc(a.id)}|shift_mode|${mk}" title="${esc(mv.desc)}">${esc(mv.label)}</button>`
        ).join("");
        const dispatches = Array.isArray(q.dispatches) ? q.dispatches.slice(-4).reverse() : [];
        return `<article class="adv-card ${isPast ? "past" : "future"}" style="${a.id === selId ? "box-shadow:0 0 0 1px var(--gold);" : ""}">
          <div>
            <span class="rubric">${esc(stInfo.label)} · ${esc(mdInfo.label)} · 第 ${q.stage}/4 幕（${esc(q.stageTitle)}）· ${settings.mvuQuestSync !== false ? "MVU 变量任务已同步" : "独立任务模式"}</span>
            <h3 style="margin-top:3px">${esc(a.name)}（${esc(a.title)}）</h3>
            <small style="color:var(--soft)">${esc(a.faction)} · ${esc(a.race)} / ${esc(a.tier)} · 关联城邦：${esc(a.targetCityName)}</small>
          </div>
          <div class="radar-metrics">
            <span class="stat-cell"><span>线索进度</span><b>${q.clueProgress}%</b></span>
            ${a.stance === "hostile"
              ? `<span class="stat-cell"><span>敌方根基</span><b style="color:var(--red)">${q.enemyBase}%</b></span>`
              : `<span class="stat-cell"><span>友军协力</span><b style="color:var(--jade)">${q.allySupport}%</b></span>`}
            <span class="stat-cell"><span>任务幕次</span><b>${q.stage} / 4</b></span>
          </div>
          <div class="adv-box" style="border-color:rgba(214,183,124,.45)">
            <b>当前任务目标（MVU 随每楼正文同拍更新 · 人不一定降临现世）</b>
            <div>${esc(q.goal)}</div>
            <div class="char-pills" style="margin-top:8px">${modeBtns}</div>
          </div>
          ${dispatches.length ? `<div class="adv-box"><b>近期跨时代传讯 / 现世因果反噬动态</b>${dispatches.map(d =>
            `<div style="margin-top:3px;font-size:12.5px;color:${d.dir === "backlash" ? "var(--gold)" : d.dir === "from_future" ? "var(--jade)" : "var(--soft)"}">• [${esc(d.dateLabel || "")}] ${esc(d.text)}</div>`
          ).join("")}</div>` : ""}
          <div class="toolbar">
            ${a.stance === "ally" ? act("temporal-interact", "请求隔空援助（削弱敌方根基）", "stars", `${a.id}|aid`, "btn primary") : ""}
            ${a.stance === "neutral" ? act("temporal-interact", "隔空筹码拉拢（满65%转友军）", "shield", `${a.id}|parley`, "btn primary") : ""}
            ${a.stance === "hostile" ? act("temporal-interact", "现世断其根基（因果反噬-25%）", "swords", `${a.id}|undermine`, "btn primary") : ""}
            ${act("temporal-interact", "投入下幕正文回响", "echo", `${a.id}|cue_dispatch`, "btn")}
            ${act("adv-fill", isEngaged ? (a.stance === "ally" ? "填入现世汇合" : "填入迎战拦截") : (a.stance === "ally" ? "填入核验信物" : "填入打听风声"), "quill", `${a.id}|${isEngaged ? (a.stance === "ally" ? "parley" : "fight") : "investigate"}`, "btn")}
            ${q.stage < 4 ? act("temporal-interact", "推进下一幕", "next", `${a.id}|advance_stage`, "btn") : ""}
          </div>
          <details style="margin:2px 0">
            <summary style="min-height:36px;font-size:12.5px;padding-block:4px">原生世界书角色层档案（防全知隔离 · 点开查阅）${icon("down")}</summary>
            <div class="adv-box" style="margin-top:6px;border-color:rgba(143,205,187,.45)">
              <div><b>风声 / 传讯引子：</b>${esc(cl.rumorHook)}</div>
              <div style="margin-top:4px"><b>人物印象：</b>${esc(cl.setting)}</div>
              <div style="margin-top:4px"><b>内在执念：</b>${esc(cl.subjectiveMemory)}</div>
              <div style="margin-top:4px"><b>当前动向：</b>${esc(cl.goal)}</div>
              <div style="margin-top:4px"><b>外在异象：</b>${esc(cl.observableAnomaly)}</div>
              <div style="margin-top:4px"><b>现世已查明线索：</b>${esc(cl.inWorldKnown.length ? cl.inWorldKnown.join("；") : "尚无实证线索（正文调查或隔空互动后自动写入 MVU）")}</div>
            </div>
          </details>
          <details style="margin:2px 0">
            <summary style="min-height:36px;font-size:12.5px;padding-block:4px">后台编年真相档案（观众层 · 默认 0 字节发给正文）${icon("down")}</summary>
            <div class="adv-dates" style="margin:6px 0 8px">
              <span>${isPast ? "原史关键日" : "所属未来日"}：${esc(a.originDateLabel)}</span>
              <span>→ ${isPast ? "因果转折日" : "联络/逆流日"}：${esc(a.divergenceDateLabel)}</span>
              <span>→ 现世锚定日：${esc(a.arrivalDateLabel)}</span>
            </div>
            <div class="adv-compare">
              <div class="adv-box"><b>${isPast ? "正常历史走向" : "原本所属未来走向"}</b>${esc(a.normalHistory)}</div>
              <div class="adv-box"><b>${isPast ? "变异 / 遗留缘由" : "隔空联络 / 逆流缘由"}</b>${esc(a.divergenceCause)}</div>
            </div>
            <p style="margin:8px 0 0;font-size:13px"><b>核心执念：</b>${esc(a.obsession)}<br><b>局势影响：</b>${esc(a.threat)}<br><b>隐藏破绽 / 关键条件：</b>${esc(a.weakness)}</p>
          </details>
          <div class="toolbar">
            ${a.characterId && w.characters?.[a.characterId] ? act("person", "查看人物档案", "eye", a.characterId, "btn") : ""}
            ${act("adv-reveal", revOrigin ? "来历：已释出正文" : "来历：仅后台隐藏", "eye", `${a.id}|origin`, revOrigin ? "btn selected" : "btn")}
            ${act("adv-reveal", revWeak ? "关键破绽：已释出" : "关键破绽：后台隐藏", "eye", `${a.id}|weakness`, revWeak ? "btn selected" : "btn")}
            ${a.stance === "hostile" && !w.dimensionalWar?.active ? act("adv-escalate", "升级次元战局", "rift", a.id, "btn") : ""}
            ${a.stance === "hostile" ? act("adv-resolve", "隔空瓦解结案", "check", `${a.id}|dissolved`, "btn") : ""}
            ${a.stance === "ally" ? act("adv-resolve", "缔结跨时盟约结案", "check", `${a.id}|allied`, "btn primary") : ""}
            ${a.stance !== "ally" ? act("reconcile-adv", "说服归附现世", "shield", a.id, "btn") : ""}
            ${a.stance === "hostile" ? act("adv-resolve", "正面击败", "swords", `${a.id}|defeated`, "btn danger") : ""}
            ${act("adv-resolve", "平息归档", "close", `${a.id}|dismissed`, "link")}
          </div>
        </article>`;
      };

      const autoOn = settings.autoWorldEvents !== false;
      const directorDrawer = `<details style="margin-top:10px"><summary>导演工具 · 手动自定义引入时空任务（平时随剧情自动引出，无需手填）${icon("down")}</summary>
        <p class="hint" style="margin:8px 0">默认开启「随剧情自动酝酿」后，大变局或敌对危机发酵时会顺着每回合同步自然引出友军/中立/敌对事件（克制冷却，绝不每轮乱刷，0 额外 API 请求）。只有想亲自指定某位角色或年份时，才需使用下方手动入口：</p>
        <div class="toolbar">
          ${act("spawn-adv", "手动引出敌对来客", "swords", "future|hostile", "btn danger", capFull ? "disabled" : "")}
          ${act("spawn-adv", "手动结识跨时代友军", "shield", "future|ally", "btn primary", capFull ? "disabled" : "")}
          ${act("spawn-adv", "手动引入摇摆中立者", "hour", "past|neutral", "btn", capFull ? "disabled" : "")}
        </div>
      </details>`;

      return heading(`未来互动星轨图 · 原卡 MVU 时空任务 (${activeList.length} / ${E.MAX_ACTIVE_TEMPORAL_QUESTS || 2})`, "rift") +
        `<p class="hint">与《任务助手》同款原卡 MVU 变量任务（隔离在 <code>stat_data.事件.虚海纪年任务</code>，最多 2 条并发，无任务 0 占用）。${autoOn ? "当前已开启「剧情实证识别 + 随剧情克制引出」：你在正文主动写出的过去/未来人物或隔空信物会自动实证入图，同时在大变局或危机中按克制概率自然浮现友军呼应（0 额外 API 调用）。" : "当前已关闭随机酝酿（正文主动写出的跨时代人物仍会自动识别入图），也可展开下方导演工具手动安排。"}</p>` +
        `<div class="pano-wrap fit" style="margin-bottom:14px">${orbitSvg}</div>` +
        (orderedActive.length ? orderedActive.map(renderCard).join("") : `<p class="empty">当前虚海平静（0 / 2 活跃任务）。正常游玩推进剧情即可在大变局或危机中自然触发跨时代风声与友军呼应，无需手动填表。</p>`) +
        directorDrawer +
        (doneList.length ? `<details style="margin-top:10px"><summary>已结案的时空任务档案 (${doneList.length})${icon("down")}</summary>${doneList.map(a => `<div class="inset"><b>${esc(a.name)}</b>（${esc(E.TEMPORAL_STANCES[a.stance]?.label || "敌对")} · ${a.origin === "past" ? "过去" : "未来"} · ${esc(a.arrivalDateLabel)} · ${a.status === "allied" ? "跨时结盟" : a.status === "dissolved" ? "隔空瓦解" : a.status === "reconciled" ? "已归附现世" : a.status === "defeated" ? "已被击败" : "已平息"}）\n${esc(a.resolution || a.normalHistory)}</div>`).join("")}</details>` : "");
    }

    // ===== 4. 平行 IF（零脑洞选人 + 完全不同异界 AU + 枝上生枝世界线分叉树 + 丰满设定卷宗）=====
    function renderRift(w) {
      const branches = altLines(w).reverse();
      if (typeof E.ensureBranchExactDates === "function") {
        for (const br of branches) {
          if (br && (!br.anchorDateLabel || !br.targetDateLabel)) E.ensureBranchExactDates(w, br);
        }
      }
      const sub = ui.riftSub || "war";
      const nav = `<nav class="sub-tabs" aria-label="时空分区">${[["war","次元战争"],["adversaries","时空星轨"],["planes","位面裂隙"],["branches","平行未来"]].map(([id,title]) =>
        `<button class="sub-tab ${sub === id ? "active" : ""}" data-act="rift-sub" data-id="${id}">${title}</button>`).join("")}</nav>`;
      if (sub === "war") return nav + warPanel(w);
      if (sub === "adversaries") return nav + adversariesPanel(w);
      if (sub === "planes") return nav + planesPanel(w);
      if (ui.branch === "") ui.branch = branches.find(b => b.kind === "if")?.id || branches[0]?.id || "";
      const npcs = V.rankCharacters(w).filter(c => c.id !== "player").slice(0, 10);
      if (ui.ifCharId === "__auto__") ui.ifCharId = npcs[0]?.id || "__world__";
      if (ui.ifCharId !== "__world__" && !w.characters?.[ui.ifCharId]) ui.ifCharId = npcs[0]?.id || "__world__";
      const curChar = ui.ifCharId !== "__world__" ? w.characters?.[ui.ifCharId] : null;
      const ideas = (ui.aiIfIdeas && ui.aiIfIdeas.forId === ui.ifCharId && ui.aiIfIdeas.items?.length)
        ? ui.aiIfIdeas.items
        : (curChar ? E.generateCharacterIfIdeas(w, curChar.id, ui.ifIdeaSalt) : E.generateWorldIfIdeas(w, ui.ifIdeaSalt));

      const ideaStudio = heading("不会想？选个人直接点脑洞","stars",`<span class="inline">${act("if-random","随机抽一条 IF","fork","","btn primary")}${act("if-refresh-ideas","换一批 / AI 想脑洞","sync","","btn")}</span>`) +
        `<p class="hint">选择一次分歧，推演新的世界。可从分支直接发动入侵、缔结盟约或传回未来情报。</p>
        <div class="char-pills">
          <button class="char-pill ${ui.ifCharId === "__world__" ? "selected" : ""}" data-act="if-pick-char" data-id="__world__">世界格局</button>
          ${npcs.map(c => `<button class="char-pill ${ui.ifCharId === c.id ? "selected" : ""}" data-act="if-pick-char" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join("")}
        </div>
        <div class="idea-grid">${ideas.map((it, idx) => `<button class="idea-card" data-act="if-run-idea" data-id="${idx}" ${ui.busy ? "disabled" : ""}>
          <span class="rubric">${esc(it.tag || "平行脑洞")} · 点此立刻生成</span>
          <b>${esc(it.title)}</b>
          <small>${esc(it.hypothesis)}</small>
        </button>`).join("")}</div>
        <details style="margin-top:6px;margin-bottom:22px"><summary>想玩完全不同的平行宇宙（异界 AU）、手写假设或窥视未来？${icon("down")}</summary>
          <div class="stack" style="margin-top:10px">
            <small>一键开辟底层法则彻底不同的异界 AU（保留角色客观性格，换一套全新世界观）：</small>
            <div class="idea-grid">${(E.AU_WORLD_PRESETS || []).map(au => `<button class="idea-card" data-act="if-au-preset" data-id="${esc(au.id)}" ${ui.busy ? "disabled" : ""}>
              <span class="rubric">${esc(au.tag)} · 异界 AU</span>
              <b>${esc(au.title)}</b>
              <small>${esc(au.premise)}</small>
            </button>`).join("")}</div>
            <div class="toolbar">
              ${act("if","手写自定义 IF 假设","fork","","btn")}
              ${act("future","窥视 5 / 10 / 20 年后未来","hour","","btn")}
            </div>
          </div>
        </details>`;

      const selectedBranch = byId(branches, ui.branch) || branches[0] || null;
      const byParent = new Map();
      const topBranches = [];
      const branchIdSet = new Set(branches.map(b => b.id));
      for (const b of branches) {
        if (b.parentBranchId && b.parentBranchId !== "main" && branchIdSet.has(b.parentBranchId)) {
          if (!byParent.has(b.parentBranchId)) byParent.set(b.parentBranchId, []);
          byParent.get(b.parentBranchId).push(b);
        } else {
          topBranches.push(b);
        }
      }
      const splitForkSvg = (cls = "") => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="18" r="2.2"/><circle cx="6" cy="19" r="2.2"/><path d="M6 7.5V16.5"/><path d="M6 9C6 13.5 18 11.5 18 15.8"/></svg>`;
      const renderBranchSpur = (b, depth = 0, parentLabel = "") => {
        const active = selectedBranch && b.id === selectedBranch.id;
        const seepOn = b.seepageLevel && b.seepageLevel !== "off";
        const children = byParent.get(b.id) || [];
        const kindCls = b.isAu ? "au" : b.kind === "future" ? "future" : "";
        const originTxt = depth > 0
          ? `↳↳ 二级分裂自：${parentLabel}`
          : b.isAu ? `独立平行宇宙 · ${b.anchorDateLabel || ""}`
          : b.kind === "future" ? `↳ 自 ${b.anchorDateLabel || ("复兴 " + w.currentYear + " 年")} 延伸至 ${b.targetDateLabel || ("复兴 " + b.targetYear + " 年")}`
          : `↳ 自 ${b.anchorDateLabel || parentLabel} 分裂`;
        return `<div><button class="wt-spur ${kindCls} ${active ? "active" : ""}" data-act="select-branch" data-id="${esc(b.id)}" aria-pressed="${active}">
          <span class="wt-origin ${kindCls}">${esc(originTxt)}</span>
          <span class="wt-spur-top">
            <span class="rubric">${b.isAu ? "完全异界 AU" : b.kind === "future" ? "未来分支" : depth > 0 ? "二级分裂子枝" : "平行 IF 分裂枝"} · ${esc(b.targetDateLabel || ("复兴 " + b.targetYear + " 年"))} · 第 ${esc(b.step || 1)} 幕</span>
            <span class="rubric">${seepOn ? "正文传闻已开" : active ? "当前选中" : "点此查看 ›"}</span>
          </span>
          <b>${esc(b.name)}</b>
          <small>${esc(String(b.summary || "").slice(0, 72))}${String(b.summary || "").length > 72 ? "…" : ""}</small>
        </button>${children.length ? `<div class="wt-children"><div class="wt-fork-banner">${splitForkSvg()}从「${esc(b.name.slice(0, 12))}」继续分裂出 ${children.length} 条子世界</div>${children.map(ch => renderBranchSpur(ch, depth + 1, b.name)).join("")}</div>` : ""}</div>`;
      };

      const trunkMap = new Map();
      const ensureTrunk = (key, year, label, isNow = false, isAu = false) => {
        if (!trunkMap.has(key)) trunkMap.set(key, { key, year, label, isNow, isAu, branches: [] });
        return trunkMap.get(key);
      };
      for (const b of topBranches) {
        if (b.isAu) {
          ensureTrunk("__au__", 99999, "虚海彼岸 · 完全不同的平行宇宙（AU）", false, true).branches.push(b);
        } else if (b.kind === "future") {
          ensureTrunk("__now__", w.currentYear, `现世起点 · 复兴 ${w.currentYear} 年（${w.currentEraName}）`, true).branches.push(b);
        } else {
          const ev = b.forkEventId && byId(w.chronicle, b.forkEventId);
          if (ev) ensureTrunk("ev_" + ev.id, ev.year || w.currentYear, `复兴 ${ev.year} 年 · ${ev.title}`, false).branches.push(b);
          else ensureTrunk("__now__", w.currentYear, `现世起点 · 复兴 ${w.currentYear} 年（${w.currentEraName}）`, true).branches.push(b);
        }
      }
      if (!trunkMap.has("__now__")) ensureTrunk("__now__", w.currentYear, `现世主干 · 复兴 ${w.currentYear} 年（${w.currentEraName}）`, true);
      const trunks = Array.from(trunkMap.values()).sort((a, b) => (a.isAu ? 2 : a.isNow ? 1 : 0) - (b.isAu ? 2 : b.isNow ? 1 : 0) || a.year - b.year);

      const branchTreeHtml = heading("世界线分裂树（主干 → 分裂枝，双端清晰可见）","rift",`<span class="rubric">共 ${branches.length} 条世界</span>`) +
        `<p class="hint">金色节点是你的真实主世界主干，下方带分裂图徽与彩边的卡片即从此处裂变出来的平行世界（紫=IF、青=未来、金=完全异界 AU），点任意树枝在下方聚焦查看完整设定卷宗！</p>` +
        (branches.length ? `<div class="wt-tree">${trunks.map(t => {
          const fCls = t.isAu ? "au" : t.isNow ? "future" : "";
          return `<div class="wt-trunk ${t.isNow ? "now" : ""}">
          <div class="wt-anchor"><b>${esc(t.label)}</b><span class="rubric">${t.isAu ? "独立平行宇宙" : t.isNow ? "当前现世主干" : "历史分裂节点"}</span></div>
          ${t.branches.length ? `<div class="wt-fork-banner ${fCls}">${splitForkSvg(fCls)}${t.isAu ? `独立开辟 ${t.branches.length} 个异界宇宙` : `从此处分裂出 ${t.branches.length} 条平行世界`}</div><div class="wt-spurs">${t.branches.map(b => renderBranchSpur(b, 0, t.label)).join("")}</div>` : ""}
        </div>`;
        }).join("")}</div>` : '<p class="empty">还没有分裂出来的平行世界。点击上方脑洞卡片或开启一个异界 AU 即可长出新分支！</p>') +
        (selectedBranch ? `<article class="branch stage">
          <div class="row">
            <span><span class="rubric">当前选中分支 · ${selectedBranch.isAu ? "完全异界 AU" : selectedBranch.kind === "future" ? "未来推演" : "平行 IF"} · 分歧日 ${esc(selectedBranch.anchorDateLabel || ("复兴 " + w.currentYear + " 年"))} → 推演日 ${esc(selectedBranch.targetDateLabel || ("复兴 " + selectedBranch.targetYear + " 年"))} · 第 ${esc(selectedBranch.step || 1)} 幕</span>
            <h3 style="margin-top:4px">${esc(selectedBranch.name)}</h3></span>
          </div>
          <p>${esc(selectedBranch.summary)}</p>
          ${branchActions(w,selectedBranch)}
          ${differences(w, selectedBranch)}
        </article>` : "");

      const sing = w.activeSingularity && w.activeSingularity.status === "active" ? w.activeSingularity : null;
      const singHist = Array.isArray(w.singularityHistory) ? w.singularityHistory.slice(-6).reverse() : [];
      const singGate = typeof E.evaluateSingularityAutoTrigger === "function"
        ? E.evaluateSingularityAutoTrigger(w, { yieldState: currentYield(w), initialized: w.archiveInitialized })
        : null;
      const srcNameOf = k => E.SINGULARITY_SOURCES?.[k]?.shortLabel || (k === "character" ? "人物" : k === "location" ? "地点" : "事件");
      const motifNameOf = k => E.SINGULARITY_MOTIFS?.[k]?.shortLabel || k || "异象";
      const outcomeNameOf = o => o === "shattered" ? "击碎破命" : o === "absorbed" ? "截胡吸纳" : o === "extended" ? "收编星图" : o === "converged" ? "满百收束" : (o || "已结案");
      const singularityObservatoryHtml = sing ? (() => {
        const seepPct = E.clamp(Number(sing.seepage ?? 18), 0, 100);
        const stgNum = E.clamp(Number(sing.stage ?? 1), 1, 3);
        const stgLbl = sing.stageLabel || (stgNum >= 3 ? "收束临界" : stgNum === 2 ? "重影蔓延" : "残影微澜");
        const linkedBr = sing.linkedBranchId ? byId(branches, sing.linkedBranchId) : null;
        const omenShown = sing.omen || sing.omenStage2 || "局部浮现难以按常理解释的星界微澜与旧物错位。";
        return `<section class="sing-card">
          <div class="radar-head">
            <div>
              <span class="rubric" style="color:#60a5fa">主动世界线特异点观测台 · ${esc(sing.motifLabel || motifNameOf(sing.motif))} · 阶段 ${stgNum}/3（${esc(stgLbl)}）</span>
              <h3>${esc(sing.title || "未命名世界线特异点")}</h3>
              <small style="color:var(--soft)">锚点来源：<b>${esc(sing.sourceLabel || srcNameOf(sing.sourceType))}</b> · 锚点：<b>${esc(sing.anchorName || "当前城邦")}</b>${sing.polityName ? ` · 所属势力：${esc(sing.polityName)}` : ""}</small>
            </div>
            <span class="sing-badge">渗漏 ${seepPct}%</span>
          </div>
          <div class="sing-meter">
            <span>因果渗漏进度</span>
            <span class="meter"><i style="width:${seepPct}%"></i></span>
            <span class="num">${seepPct}% / 100%</span>
          </div>
          <div class="tamper-meta">
            <div class="tamper-box"><b>现世可观测异象（严守防全知边界）</b>${esc(omenShown)}</div>
            <div class="tamper-box"><b>分岔推演线索${linkedBr ? " · 已挂接星图支线" : ""}</b>${esc(sing.escalationNote || sing.windfallHint || sing.hypothesis || "可在正文中实地查证，选择击碎破命、截胡吸纳或收编为常驻平行分支。")}${linkedBr ? `<div style="margin-top:6px"><button type="button" class="gen-act-btn" data-act="select-branch" data-id="${esc(linkedBr.id)}">查看关联星图分岔：${esc(linkedBr.name.slice(0, 18))}</button></div>` : ""}</div>
          </div>
          <div class="toolbar">
            ${act("singularity-advance", "推进渗漏观测", "hour", sing.id || "", "btn")}
            ${act("singularity-shatter", "击碎破命", "shield", sing.id || "", "btn primary")}
            ${act("singularity-absorb", "截胡吸纳", "stars", sing.id || "", "btn")}
            ${act("singularity-extend", "收编入常驻星图", "fork", sing.id || "", "btn")}
          </div>
        </section>`;
      })() : `<section class="sing-card idle">
        <div class="radar-head">
          <div>
            <span class="rubric" style="color:#60a5fa">主动世界线特异点观测台 · 自动触发雷达（全大陆并发上限 1 条）</span>
            <h3>当前星海平稳 · 待命观测中</h3>
            <small style="color:var(--soft)">${esc(singGate ? `${singGate.reason || "四轨保底待命"}${singGate.cooldownRemainingDays > 0 ? ` · 冷却剩余 ${singGate.cooldownRemainingDays} 游戏日（或累计同步 ${singGate.syncsSinceResolved || 0}/10 轮解禁）` : ` · 冷却已解禁（保底阈值 ${singGate.thresholdPct ?? 35}%）`}` : "新存档满 2 游戏日或 4 轮同步必出首次破冰特异点；结案后 7 游戏日（或 10 轮）解禁，至多 4 日递增保底必出。")}</small>
          </div>
          <span class="sing-badge">${singGate?.cooldownRemainingDays > 0 ? `冷却 ${singGate.cooldownRemainingDays}日` : "雷达就绪"}</span>
        </div>
        <div class="tamper-box">
          <b>反同质化去重记录（最近 6 条锚点源 / 母题 · 三源严禁相邻重复，六母题连续 3 次不重）</b>
          ${singHist.length ? `<div class="sing-history" style="margin-top:6px">${singHist.map(h => `<span class="sing-hist-chip">${esc(srcNameOf(h.sourceType))} · ${esc(motifNameOf(h.motif))} · ${esc(h.anchorName || "锚点")}（${esc(outcomeNameOf(h.outcome))}）</span>`).join("")}</div>` : `<small>暂无历史结晶记录 · 首次破冰保底已就绪（三源六母题将自动轮转防重复）。</small>`}
        </div>
        <div class="toolbar">
          ${act("singularity-trigger", "智能轮转结晶", "stars", "auto", "btn primary")}
          ${act("singularity-trigger", "人物特异点", "eye", "character", "btn")}
          ${act("singularity-trigger", "地点特异点", "rift", "location", "btn")}
          ${act("singularity-trigger", "历史事件特异点", "quill", "event", "btn")}
        </div>
      </section>`;

      return nav + singularityObservatoryHtml + temporalStrip(w) + `<div class="toolbar">${act("future","推演未来","hour","","btn primary")}${act("if","自建 IF","fork")}</div>` +
        (branches.length ? `<details><summary>新建世界 · 角色脑洞、异界 AU 与自定义假设${icon("down")}</summary>${ideaStudio}</details>` : ideaStudio) + branchTreeHtml;
    }

    function renderVerticalFamilyTree(w, chars) {
      const edges = (w.lineageEdges || []).filter(e => e.branchId === "main");
      const polNameOf = c => c.polityId ? (byId(w.polities, c.polityId)?.name || "") : "";
      const relTagsOf = c => edges.filter(e => e.fromId === c.id || e.toId === c.id).slice(0, 3).map(e => {
        const other = w.characters[e.fromId === c.id ? e.toId : e.fromId];
        if (!other) return "";
        const otherName = other.id === "player" ? "你" : other.name;
        return `<span class="kin-tag ${esc(e.kind)}">${esc(e.label || D.RELATIONS[e.kind] || "羁绊")} · ${esc(otherName)}</span>`;
      }).join("");
      const groups = new Map();
      for (const c of chars) {
        const clan = c.id === "player" ? "核心主脉" : (c.house || polNameOf(c) || "散落诸界人物");
        if (!groups.has(clan)) groups.set(clan, []);
        groups.get(clan).push(c);
      }
      return `<div class="kin-tree">${Array.from(groups.entries()).map(([clan, list]) => `<section class="clan-box">
        <div class="clan-head"><span>${esc(clan)}</span><span class="rubric">${list.length} 人</span></div>
        <div class="clan-list">${list.map(c => {
          const pn = polNameOf(c);
          return `<button class="kin-node" data-act="person" data-id="${esc(c.id)}">
            <span class="kin-top"><b>${esc(c.name)}</b><small>${esc([pn || c.race || "", c.tier, Number.isFinite(Number(c.mvuFavor)) ? `好感 ${c.mvuFavor}` : ""].filter(Boolean).join(" · "))}${c.present ? " · 在场" : ""}</small></span>
            <small>${esc(c.initialSetting)} → <strong>${esc(c.currentHistoricalTitle)}</strong></small>
            <span class="kin-tags">${relTagsOf(c) || `<span class="kin-tag neutral">${esc(c.relationToPlayer || "相识")}</span>`}</span>
          </button>`;
        }).join("")}</div>
      </section>`).join("")}</div>`;
    }

    // ===== 5. 自动编年（一屏紧凑因果树 + 详卡树 + 详史长卷流 + 平行世界独立编年史切换）=====
    function renderHistory(w) {
      const asc = ui.historyOrder !== "desc";
      const allEvents = w.chronicle.slice().sort((a, b) => E.compareChronicleEvents(a, b, asc ? "asc" : "desc"));
      const playerCount = allEvents.filter(e => !e.isCanonicalSeed).length;
      const canonCount = allEvents.length - playerCount;
      const branches = altLines(w);
      if (ui.historyScope !== "main" && !branches.some(b => b.id === ui.historyScope)) ui.historyScope = "main";
      const scopedBranch = ui.historyScope !== "main" ? byId(branches, ui.historyScope) : null;
      const events = ui.historyFilter === "player" ? allEvents.filter(e => !e.isCanonicalSeed)
        : ui.historyFilter === "canon" ? allEvents.filter(e => e.isCanonicalSeed)
        : allEvents;

      const scopeRow = branches.length ? `<div class="hist-scope-row">
        <button class="char-pill ${ui.historyScope === "main" ? "selected" : ""}" data-act="history-scope" data-id="main">主世界正史 (${allEvents.length}节)</button>
        ${branches.map(b => `<button class="char-pill ${ui.historyScope === b.id ? "selected" : ""}" data-act="history-scope" data-id="${esc(b.id)}">${b.isAu ? "异界史" : b.kind === "future" ? "未来史" : "IF史"} · ${esc(b.name.slice(0, 12))} (${(b.events || []).length}幕)</button>`).join("")}
      </div>` : "";

      if (scopedBranch) {
        E.ensureBranchExactDates(w, scopedBranch);
        const forkEv = scopedBranch.forkEventId ? byId(w.chronicle, scopedBranch.forkEventId) : null;
        return scopeRow + `<div class="hist-compact-bar">
          <div class="hist-meta">
            <b>${esc(scopedBranch.name)}</b>
            <span>${scopedBranch.isAu ? "独立平行宇宙编年史" : `分歧日 ${esc(scopedBranch.anchorDateLabel)} → ${esc(scopedBranch.targetDateLabel)}`} · 共 ${(scopedBranch.events || []).length} 幕</span>
          </div>
          <span class="inline">
            ${act("if-continue", "续写后续历史 (+5年)", "stars", `${scopedBranch.id}|5`, "btn primary", ui.busy ? "disabled" : "")}
            ${act("jump-branch", "查看国家与人物对比", "rift", scopedBranch.id, "btn")}
            ${act("history-scope", "返回主世界正史", "quill", "main", "link")}
          </span>
        </div>
        ${!scopedBranch.isAu && forkEv ? `<div class="inset" style="margin-bottom:10px"><b>共源旧史锚点：</b>${esc(forkEv.dateLabel)}《${esc(forkEv.title)}》（此日之前与主世界共享全部正史；此日之后由此分化出独立历史进程）</div>` : ""}
        <div class="br-chronicle">${(scopedBranch.events || []).map((e, idx) => `<article class="br-chapter">
          <div class="row"><span class="rubric">第 ${idx + 1} 幕 · ${esc(e.dateLabel || ("复兴 " + e.year + " 年"))}</span></div>
          <h4 style="margin:0;font-size:15px">${esc(e.title)}</h4>
          <p style="margin:0;font-size:13.5px;line-height:1.72">${esc(e.summary)}</p>
          ${e.causalNote ? `<div class="br-cause"><b>人设与史实因果依据：</b>${esc(e.causalNote)}</div>` : ""}
        </article>`).join("") || `<p class="empty">此分支尚无完整后续史，点击上方「续写后续历史 (+5年)」即可补全。</p>`}</div>`;
      }

      const isPano = ui.historyView === "pano";
      const isTree = ui.historyView === "tree";
      const viewTabs = `<nav class="sub-tabs" aria-label="编年史视图切换">
        <button class="sub-tab ${isPano ? "active" : ""}" data-act="history-view" data-id="pano">全景分支 (${allEvents.length}·${branches.length})</button>
        <button class="sub-tab ${isTree ? "active" : ""}" data-act="history-view" data-id="compact">列表纵树</button>
        <button class="sub-tab ${ui.historyView === "list" ? "active" : ""}" data-act="history-view" data-id="list">详史长卷</button>
      </nav>`;

      if (isPano) {
        const autoVertical = ui.narrow || (win.innerHeight > win.innerWidth);
        const orientation = ui.panoDir === "auto" ? (autoVertical ? "vertical" : "horizontal") : ui.panoDir;
        const isVert = orientation === "vertical";
        const panoBar = `<div class="pano-toolbar">
          <button type="button" class="pano-pill primary" data-act="pano-dir">${isVert ? "竖屏大图" : "横屏全景"} · 切向</button>
          <button type="button" class="pano-pill" data-act="pano-fit">${ui.panoFit ? "放大滑动" : "适配整屏"}</button>
          <button type="button" class="pano-pill" data-act="pano-canon">${ui.panoAllCanon ? "浓缩古史" : "18条原典"}</button>
          <button type="button" class="pano-pill" data-act="if">+ IF分支</button>
          <button type="button" class="pano-pill" data-act="future">+ 未来线</button>
          <button type="button" class="pano-pill" data-act="record">补记</button>
        </div>
        <div class="pano-legend">
          <span><i style="background:#d6b77c"></i>原典</span>
          <span><i style="background:#8fcdbb"></i>亲历</span>
          <span><i style="background:#b69be4"></i>IF</span>
          <span><i style="background:#6eb8f5"></i>未来</span>
          <span><i style="background:#e8be6b"></i>AU</span>
          <span><i style="background:#e26d6b"></i>宿敌</span>
          <span>点节点读详史</span>
        </div>`;
        const panoSvg = V.renderChroniclePanoramaSvg(w, { fit: ui.panoFit, showAllCanon: ui.panoAllCanon, orientation });
        return viewTabs + scopeRow + panoBar + `<div class="pano-wrap ${ui.panoFit ? "fit" : "zoom"}">${panoSvg}</div>`;
      }

      const compactBar = `<div class="hist-compact-bar">
        <div class="hist-meta">
          <b>原典 ${canonCount} · 亲历 ${playerCount} · 分支 ${branches.length}</b>
          <button class="char-pill ${ui.historyFilter === "all" ? "selected" : ""}" data-act="history-filter" data-id="all">全部</button>
          <button class="char-pill ${ui.historyFilter === "player" ? "selected" : ""}" data-act="history-filter" data-id="player">亲历 (${playerCount})</button>
          <button class="char-pill ${ui.historyFilter === "canon" ? "selected" : ""}" data-act="history-filter" data-id="canon">原典 (${canonCount})</button>
        </div>
        <span class="inline">
          ${!isTree ? act("toggle-history-order", asc ? "从古至今 ↓" : "最新在前 ↑", "sync", "", "link") : ""}
          ${act("record","补记","add","","link")}
          ${act("sync-logs","日志(" + (w.syncLogs || []).length + ")","scroll","","link")}
        </span>
      </div>`;

      if (isTree) {
        const tree = E.buildChronicleSkillTree(w, ui.historyFilter);
        const statusLabel = { canon: "原典", nexus: "奇点", unlocked: "亲历", rewritten: "改写" };
        const legend = !ui.historyCompact ? `<div class="st-legend">
          <span><i class="st-dot canon"></i>原典因果节点</span>
          <span><i class="st-dot nexus"></i>复兴488交汇奇点</span>
          <span><i class="st-dot unlocked"></i>你点亮的亲历正史</span>
          <span><i class="st-dot rewritten"></i>大幅改写时代线</span>
          <span><i class="st-dot if"></i>裂变 IF / 未来支线（点任意节点读完整详史）</span>
        </div>` : "";
        const treeHtml = tree.tiers.length ? `<div class="st-tree ${ui.historyCompact ? "compact" : ""}">${tree.tiers.map((t, tIdx) => {
          const single = t.nodes.length === 1;
          return `<section class="st-tier">
            ${tIdx > 0 ? `<div class="st-connector"><span class="st-stem ${t.isPlayerTier ? "player" : ""}"></span>${!single ? `<span class="st-branch-bar ${t.isPlayerTier ? "player" : ""}"></span>` : ""}</div>` : ""}
            <div class="st-tier-head ${t.isPlayerTier ? "player" : ""}">${esc(t.title)} · ${esc(t.sub)}</div>
            <div class="st-tier-row ${single ? "single" : ""}">${t.nodes.map(nd => {
              const ev = nd.event;
              const parentTitles = nd.parentIds.map(pid => tree.nodeMap.get(pid)?.event?.title).filter(Boolean).map(s => s.slice(0, 10));
              const snippet = E.clipClean(ev.summary || ev.views?.official || "", ui.historyCompact ? 68 : 110);
              return `<div class="st-node-wrap">
                <button type="button" class="st-node track-${esc(nd.track)} status-${esc(nd.status)}" data-act="chronicle-node" data-id="${esc(ev.id)}">
                  <div class="st-node-top">
                    <span class="rubric">${esc(ev.dateLabel)}</span>
                    <span class="st-status ${esc(nd.status)}">${ev.crossing ? "时空·" : ""}${esc(statusLabel[nd.status] || "纪年")}${ev.userExpanded ? "·详" : ""}</span>
                  </div>
                  <h4>${esc(ev.title)}</h4>
                  ${!ui.historyCompact && parentTitles.length ? `<div class="st-parents">承自因果：${esc(parentTitles.join(" + "))}</div>` : ""}
                  <p>${esc(snippet)}${String(ev.summary || ev.views?.official || "").length > (ui.historyCompact ? 68 : 110) ? "…" : ""}</p>
                  ${!ui.historyCompact && nd.polityNames.length ? `<div class="fig-chips">${nd.polityNames.slice(0,3).map(n => `<span class="fig-chip">${esc(n.slice(0,6))}</span>`).join("")}${nd.polityNames.length > 3 ? `<span class="fig-chip">+${nd.polityNames.length - 3}</span>` : ""}</div>` : ""}
                </button>
                ${nd.forks.length ? `<div class="st-twigs">${nd.forks.map(b => `<button type="button" class="st-twig ${b.kind === "future" ? "future" : ""}" data-act="history-scope" data-id="${esc(b.id)}">
                  <span><b>${b.kind === "future" ? "未来分枝" : "IF 分叉"}：</b>${esc(b.name)} · ${(b.events || []).length} 幕完整史</span>
                  <small style="color:var(--gold);white-space:nowrap">读分支史 ›</small>
                </button>`).join("")}</div>` : ""}
              </div>`;
            }).join("")}</div>
          </section>`;
        }).join("")}
        ${tree.looseBranches.length ? `<section class="st-tier">
          <div class="st-connector"><span class="st-stem player"></span></div>
          <div class="st-tier-head" style="border-color:var(--violet);color:var(--violet)">虚海衍生支线 · 独立未来推演与异界 AU (${tree.looseBranches.length})</div>
          <div class="st-tier-row">${tree.looseBranches.map(b => `<button type="button" class="st-twig ${b.kind === "future" ? "future" : ""}" data-act="history-scope" data-id="${esc(b.id)}">
            <span><b>${b.isAu ? "异界独立史" : b.kind === "future" ? "未来视界史" : "平行 IF 史"}：</b>${esc(b.name)} · ${(b.events || []).length} 幕</span>
            <small style="color:var(--gold);white-space:nowrap">读分支史 ›</small>
          </button>`).join("")}</div>
        </section>` : ""}</div>` : `<p class="empty">当前筛选下暂无因果节点。推进剧情或切换到「全部」即可一屏俯瞰阿斯塔利亚历史技能树！</p>`;
        return viewTabs + scopeRow + compactBar + legend + treeHtml;
      }

      return viewTabs + scopeRow + compactBar +
        (events.length ? `<div class="timeline">${events.slice(0,ui.more).map(e => {
          const forks = branches.filter(b => b.forkEventId === e.id);
          const body = e.summary || e.views?.official || e.title;
          const af = e.aftermath || (!e.isCanonicalSeed && e.views?.folklore && e.views.folklore !== "坊间对此事众说纷纭，版本各异。" ? e.views.folklore : "");
          const polTags = (e.polityIds || []).map(pid => byId(w.polities, pid)?.name).filter(Boolean);
          return `<article class="record ${e.isCanonicalSeed ? "" : "written"}">
            <span class="rubric">${esc(e.dateLabel)} · ${esc(e.eraName)}${e.isCanonicalSeed ? " · 原典千年史" : " · 亲历演变正史"}${e.userExpanded ? " · 史官已扩写" : ""}${forks.length ? `<span class="branch-mark"> / 已衍生 ${forks.length} 条 IF</span>` : ""}</span>
            <h3>${esc(e.title)}</h3>
            ${e.loreAnchor ? `<div class="lore-box"><b>世界书原典对照：</b>${esc(e.loreAnchor)}</div>` : ""}
            <p>${esc(body)}</p>
            ${polTags.length ? `<div class="fig-chips" style="margin-top:8px">${polTags.map(n => `<span class="fig-chip">${esc(n)}</span>`).join("")}</div>` : ""}
            ${af ? `<div class="aftermath-note">格局余波：${esc(af)}</div>` : ""}
            <div class="inline">
              ${act("expand-event", e.userExpanded ? "重新 AI 扩写详史" : "AI 扩写为长篇详史", "stars", e.id, "link", 'title="由史官 AI 考据世界书扩写为纪传体详史"')}
              ${act("cue","下幕剧情提一下","echo",e.id,"link",'title="让 AI 在下一轮剧情里自然提起这段历史"')}
              ${act("fork","从这件事分叉出平行世界","fork",e.id,"link",'title="以此事件为起点推演另一条平行世界"')}
            </div></article>`;
        }).join("")}</div>
        ${events.length > ui.more ? act("more","展开更多历史 · 还有 " + (events.length-ui.more) + " 条","down") : ""}` : `<p class="empty">当前筛选下暂无事件。推进剧情或切换到「全部」即可浏览完整编年史！</p>`);
    }

    function apiFields() {
      const s = settings;
      return `<div class="stack">
        ${heading("独立 API（可选）","key","","h3")}
        <small>地址与模型齐全时优先使用。留空自动使用酒馆主连接，主连接不可用时在本地整理正文与变量。</small>
        ${field("endpoint","API 接口地址（Endpoint）",s.apiBaseUrl,"例如：https://你的接口地址/v1","url",'spellcheck="false"')}
        ${field("key","API Key（仅保存在本机）",s.apiKey,"本地无密钥反代可留空","password",'spellcheck="false"')}
        ${act("models","一键拉取可用模型","sync","","btn primary")}
        ${s.fetchedModels.length ? select("models","已拉取模型 · " + s.fetchedModels.length,s.fetchedModels.map(m=>[m,m]),s.apiModel) : ""}
        ${field("model","模型名",s.apiModel,"点击上方拉取后选择，或直接手填模型名")}
        ${act("test","测试 API 连通","key")}
        <div role="status" class="diag ${ui.diagClass}">${esc(ui.diag)}</div>
      </div>`;
    }
    function previewMarkup() {
      return `<div class="stack"><div class="row">
        <span class="num" id="cost">${receipt.usedTokens ? "估算 " : ""}${receipt.usedTokens} / ${receipt.budget} Token</span>
        ${act("mute",settings.enabled ? "静音注入" : "恢复注入","echo","","link")}
        </div>
        ${receipt.focusSummary ? `<div class="focus-bar">${esc(receipt.focusSummary)}</div>` : ""}
        <pre class="packet">${esc(receipt.error || receipt.packet || receipt.reason)}</pre>
        <small>${sandbox() || bridge.preview ? "仅预演，不发送到聊天。" : !receipt.packet ? "反哺已暂停。" : bridge.bookActive() ? "世界书已接管，实际消耗由触发的条目和酒馆世界书预算决定。" : "当前通过酒馆助手在内存中注入，受本页预算限制。"}</small>
        ${world().directorCues.length ? act("clear-cues","清空待发送纸条 · " + world().directorCues.length,"close","","link") : ""}
      </div>`;
    }
    function settingsMarkup() {
      const toggle = (k,label,symbol,on) => act(k,label,symbol,"",on ? "btn selected" : "btn",`aria-pressed="${on}"`);
      const paper = settings.theme === "parchment";
      const cacheInfo = E.inspectCachePollution(win.localStorage);
      const mvuCount = Object.keys(ui.recentStat?.关系列表 || {}).length;
      const sourceHints = [
        mvuCount ? `MVU 已联动（${mvuCount}位关系人物·时间/地点/神国/信号）` : "MVU 待连接",
        ui.worldbook.entryCount ? `世界书（全扫${ui.worldbook.scannedCount || ui.worldbook.entryCount}条→已装${ui.worldbook.entryCount}条·约${Math.round((ui.worldbook.chars || 0)/1000) || Math.round((settings.worldbookBudget || 22000)/1000)}千字）` : "世界书待读取"
      ].filter(Boolean).join(" · ");
      const presets = [[0,"0 休眠"],[1200,"1200 标准"],[3500,"3500 甜蜜推荐"],[6000,"6000 厚重"],[12000,"12000 全卷"]];
      return `<div class="stack">
        ${heading("托管模式","sync","","h3")}
        <b>${settings.autoRealtimeSync ? "自动全托管" : "手动精控"} · ${esc(routeLabel())}</b>
        <small>仅在真实 AI 回复完成后计数。格式错误时携带原因重试一次，模型可能计费。手动精控可停止后台请求。</small>
        ${pilotToggle()}
        <details><summary>独立连接与模型设置（可选）${icon("down")}</summary><div id="connection">${apiFields()}</div></details>
        <small>${esc(sourceHints)}${ui.lastSyncNote ? " · " + esc(ui.lastSyncNote) : ""}</small>
        ${toggle("sync-on-mvu-only",settings.syncOnMvuOnly !== false ? "仅识别到原卡 MVU 更新后才触发副 API（推荐 · 彻底防 503/截断虚空调用）· 开" : "仅识别到原卡 MVU 更新后才触发副 API · 关（生成结束即触发）","shield",settings.syncOnMvuOnly !== false)}
        ${toggle("auto-drama",settings.autoTurnDrama ? "同步演化幕后暗流 · 开" : "同步演化幕后暗流 · 关","eye",settings.autoTurnDrama)}
        ${toggle("auto-world-events",settings.autoWorldEvents !== false ? "大变局自动酝酿地方风声与绿灯来客 · 开" : "大变局自动酝酿地方风声 · 关（仅手动）","stars",settings.autoWorldEvents !== false)}
        ${toggle("ecosystem-yield",settings.ecosystemYield !== false ? "多插件生态礼让与宏观协同（兼容群像助手 / 任务助手 / 战斗与终局礼让）· 开" : "多插件生态礼让与宏观协同 · 关","shield",settings.ecosystemYield !== false)}
        ${toggle("mvu-quest-sync",settings.mvuQuestSync !== false ? "原卡 MVU 统一纪年账本与时空任务（隔离键 stat_data.事件.虚海纪年 / 虚海纪年任务，无负载 0 占用）· 开" : "原卡 MVU 统一纪年账本与时空任务 · 关（仅本地独立运行）","stars",settings.mvuQuestSync !== false)}
        ${(() => {
          const y = currentYield(world());
          const peers = y.detectedPlugins.length ? `已识别生态伙伴：${y.detectedPlugins.join(" · ")}` : "未探测到外部群像/任务插件（全功能独立运行）";
          const modeTxt = !y.enabled
            ? "已关闭生态礼让，按本插件标准规则运行"
            : y.shouldQuietRumor
              ? `高潮礼让中（${y.reasons.join(" / ")}）：已静默非紧急风声、自发酝酿与普通微卡，绝不抢戏`
              : y.ensembleDetected || y.taskBoardDetected
                ? "宏观分工协同中：微观生活→群像助手｜任务羁绊→任务助手｜宏观诸国/编年/时空→虚海纪年仪（大事件自动升格入史并反哺现世格局）"
                : "常规运行（战斗 / 原卡大事件 / 任务终局时将自动静默礼让）";
          return `<div class="focus-bar">${esc(peers)}\n${esc(modeTxt)}（全程只读 stat_data · 0 写入 · 自动跳过外部 EJS 脚本词条）</div>`;
        })()}
        ${select("autoEvery","每几轮同步一次",[1,2,3,4,5].map(n => [String(n), "每 " + n + " 轮 AI 正文回复"]), String(settings.autoSyncEvery))}
        ${select("autoPolityDrama","诸国军事与外交演进步频（读 MVU 历法 · 穿越自动重锚 · 0 额外请求）",[
          ["calendar_smart","MVU 历法智能：和平每 1 天 / 战时每半天（推荐默认）"],
          ["calendar_half","MVU 历法固定每半天（≥ 0.5 天 · 紧凑战局）"],
          ["calendar_day","MVU 历法固定每天（≥ 1 天）"],
          ["calendar_3days","MVU 历法每 3 天（慢节奏日常）"],
          ["1","按对话轮次：每 1 轮 AI 回复"],
          ["2","按对话轮次：每 2 轮 AI 回复"],
          ["4","按对话轮次：每 4 轮 AI 回复"],
          ["0","仅手动推演（暂停自动轮转）"]
        ], String(settings.autoPolityDrama ?? "calendar_smart"))}
        ${select("wbBudget", "世界书设定读取深度（默认 12 万字全读角色+诸国 · 最高支持 100 万字满载）", [["12000","12,000 字 · 省流档"],["22000","22,000 字 · 轻载档"],["60000","60,000 字 · 深度全卷档"],["120000","120,000 字 · 全部角色与诸国全卷档（推荐）"],["300000","300,000 字 · 超大上下文档"],["1000000","1,000,000 字 · 百万字无损满载档（高上下文独立 API）"]], String(settings.worldbookBudget || 120000))}
        <details><summary>高级操作 · 重建档案与手动补记${icon("down")}</summary>
          <div class="toolbar">${act("rebuild","重读史料建档","book")}${act("record","手动补记","quill")}</div>
          ${form("paste",field("paste","已有前情、表格、摘要或史料 JSON（最高支持 100 万字上下文无损读入）",ui.pasted,"直接粘贴任意长篇前情、表格或史料 JSON…","textarea",'required') +
            '<small>若自动直读已覆盖，无需手动粘贴。</small>',"按粘贴内容补充世界")}
        </details>
        ${heading("反哺正文方式与独立世界书防误启动","book","","h3")}
        ${(() => {
          const ded = bridge.findDedicatedBook?.() || "";
          return `<div class="focus-bar">${ded ? `已绑定独立联动世界书《${esc(ded)}》，原角色卡主世界书保持 0 修改！` : `尚未绑定独立世界书《${esc(bridge.DEDICATED_BOOK || "【虚海纪年仪】动态现世书")}》。推荐导入配套独立世界书并仅绑定给《命定之诗》作为附加世界书，彻底隔离原卡且绝不误启动其他卡。`}</div>`;
        })()}
        ${toggle("strict-book", settings.strictBookOnly ? "防误启动严格锁：仅绑定独立世界书的卡启动（已开启）" : "防误启动智能锁：绑定独立世界书或《命定之诗》启动，其他卡自动休眠", "shield", Boolean(settings.strictBookOnly))}
        ${radios("promptMode","注入方式",[["worldbook","独立世界书 / 主书动态条目（推荐 · 蓝灯概况 + 绿灯按需触发）"],["inject","纯内存零痕注入（不写世界书，删脚本即 0 痕）"]],settings.promptMode)}
        <small>${sandbox() ? "沙盒只预演。切换反哺方式请先返回真实存档。" : settings.promptMode === "inject" ? "当前仅保留本地进度。不会创建世界书条目或楼层镜像。" : "主书仅保存模板，楼层保存独立镜像。缺少主书或 EJS 时自动改用内存反哺。切到纯内存会移除本聊天镜像和当前主书的专属条目。"}</small>
        ${settings.promptMode === "worldbook" ? `
        ${radios("polityTrigger","现存各国世界书条目触发方式",[["selective","绿灯·正文提到国名/城邦/领主才触发（省 Token 推荐）"],["constant","蓝灯·常驻"]],settings.polityTrigger)}
        ${toggle("char-entries","重点人物绿灯世界书条目 · " + (settings.enableCharEntries ? "开" : "关"),"eye",settings.enableCharEntries)}
        ${field("retentionFloors","楼层外层存档保留楼数",settings.retentionFloors,"15","number",'min="1" max="9999" step="1"')}
        ${act("clear-book","清空本插件世界书条目并切到纯内存","sync")}` : act("clear-book","再次清理当前主书专属条目和本聊天镜像","sync")}
        ${heading("内存注入预算","quill","","h3")}
        <div class="pills">${presets.map(([n,lbl]) => act("budget-preset", lbl, "", String(n), settings.tokenBudget === n ? "btn selected" : "btn")).join("")}</div>
        <label class="field">每轮注入预算 · 0 至 12000 Token（推荐 2500–5000 甜蜜区）
          <div class="budget-bar">
            <input name="budget" type="range" min="0" max="12000" step="100" value="${settings.tokenBudget}">
            <input name="budgetNum" type="number" min="0" max="12000" step="100" value="${settings.tokenBudget}" aria-label="精确 Token 预算">
          </div>
        </label>
        <div id="receipt">${previewMarkup()}</div>
        ${heading("外观、正文铭牌与声音","moon","","h3")}
        <div class="two">${toggle("night","暗夜星穹","moon",!paper)}${toggle("paper","象牙羊皮","book",paper)}</div>
        ${toggle("in-story-folio", settings.inStoryFolio !== false ? "正文内「星轨纪年铭牌」无损美化与草稿按钮：已开启" : "正文内「星轨纪年铭牌」无损美化：已关闭", "stars", settings.inStoryFolio !== false)}
        ${toggle("story-bar", settings.showStoryBar === true ? "聊天框外旧版悬浮微卡（兼容模式）：已开启" : "聊天框外旧版悬浮微卡：已关闭（推荐 · 0 遮挡）", "echo", settings.showStoryBar === true)}
        ${toggle("api-notices", settings.showApiNotices !== false ? "API 调用与本楼记载实时提示（顶部轻量胶囊）：已开启" : "API 调用与本楼记载实时提示：已关闭", "echo", settings.showApiNotices !== false)}
        ${toggle("safe-top", settings.safeTopOffset ? "手机顶栏避让状态栏 (+28px)：已开启" : "手机顶栏避让状态栏 (+28px)：已关闭（如顶部被5G/电量挡住请点开）", "eye", Boolean(settings.safeTopOffset))}
        ${toggle("sound",settings.soundEnabled ? "音效已开启" : "音效已关闭","echo",settings.soundEnabled)}
        <details><summary>高级操作 · 清理缓存与释放 TT 内存空间${icon("down")}</summary>
        <small>本插件当前占用 localStorage：<b>${Math.max(1, Math.round((cacheInfo.totalBytes || 0) / 1024))} KB</b>（热更新代码与楼层快照已自动迁入大容量 IndexedDB，严防挤占 TT 10MB 限额）。${cacheInfo.heavyKeys?.length ? `检测到 ${cacheInfo.heavyKeys.length} 个可释放冗余键（约 ${Math.round((cacheInfo.heavyBytes || 0) / 1024)} KB），建议立即一键清理。` : `本机缓存洁净（有效键 ${cacheInfo.currentKeys.length} 个）。`}</small>
        ${act("purge-legacy","一键释放冗余缓存（保留设置与当前存档）","sync")}</details>
        ${act("purge-all","一键彻底清理本插件全部残留（世界书条目 + 楼层存档 + 主 MVU 节点 + IndexedDB / localStorage）","close","","btn danger purge-button")}
        ${heading("存档与世界线","book","","h3")}
        <div class="two">${toggle("live","真实存档","seal",!sandbox())}${toggle("sandbox","示范沙盒","stars",sandbox())}</div>
        <small>${sandbox() ? "沙盒只在本次会话保留，独立于真实存档。" : "按当前聊天保存。原卡变量只读，专属镜像位于楼层顶层。"}</small>
        <div class="two">${act("export","导出世界线","seed")}${act("import","导入世界线","book")}</div>
        <input type="file" name="importFile" accept=".json,application/json" hidden>
        ${heading("版本自动更新与更新记录","stars","","h3")}
        <small>当前运行版本：<b>v${CURRENT_VERSION}</b>（${bridge.isHotUpdateLoader ? "云端自动热更新外壳 · 刷新自动追新版" : "离线完整包 · 包内代码可直接运行"}）。留空默认直连官方仓库多节点自动测速更新。</small>
        ${field("updateUrl","远程更新地址（留空默认官方仓库，也可填本机测试链接）",settings.updateManifestUrl || "","留空自动使用 oju706/aether-chronicle 多节点热更新","url",'spellcheck="false"')}
        ${toggle("auto-update", settings.autoCheckUpdate !== false ? "启动时自动检查新版本：已开启" : "启动时自动检查新版本：已关闭", "sync", settings.autoCheckUpdate !== false)}
        <div class="two">${act("check-update","检查新版本","sync","","btn")}${act("hot-reload","立即原地热更新","stars","","btn primary")}</div>
        ${ui.updateInfo ? `<div class="inset">${ui.updateInfo.hasUpdate ? `发现新版本 v${esc(ui.updateInfo.latestVersion)}（当前 v${CURRENT_VERSION}）！\n${esc(ui.updateInfo.notes || "包含最新功能与修复。")}` : `当前已是最新版本（v${CURRENT_VERSION}）。`}</div>${ui.updateInfo.hasUpdate && ui.updateInfo.downloadUrl ? act("download-update","下载最新版离线包 (.json)","seed",ui.updateInfo.downloadUrl,"btn") : ""}` : ""}
        <details><summary><span class="inline">${icon("scroll")}查看版本更新记录（Changelog）</span>${icon("down")}</summary>
          <div class="stack" style="margin-top:8px;font-size:13px">
            <div><b>v7.1.1</b> · 专项压测与 390×844 真机 9 项缺陷紧急修复：① 纯 EJS 独立核心 <code>POLITY_HINTS</code> 与 <code>CANON_NODES</code> 全面直取 <code>src/data_v434.js</code> 唯一真相源，100% 精准识别原典十国与全部 42 座城邦地标（如白焰港归属精灵王庭、珍珠湾/银帆城归属索伦蒂斯、艾瑟嘉德/铁炉堡归属奥古斯提姆等）；② 纯 EJS 补齐 <code>已击碎/已吸纳/已收编/已收束</code> 结案状态排除、全数值 <code>safeNum</code> 清洗防 <code>NaN</code>、<code>window.__aetherChronicleArchive()</code> 抛异常时优雅降级（显式返回 <code>null</code> 仍严守 0 调用 <code>getvar</code>）、兼容 JSON 字符串 <code>stat_data</code> 与 <code>YYYY-MM-DD</code> 日期；③ 修复特异点观测台阶段 3 异象被旧文案覆盖问题与首次进入「平行未来」默认分支编年史空日期问题；④ 修复引擎空白存档推进崩溃与 MVU 空串/<code>null</code> 渗漏度归零陷阱。</div>
            <div><b>v7.1.0</b> · 主动世界线特异点（星界分岔录）× 高贵双模纯 EJS 核心 × 第 7 套暖羊皮纸正则：① 全新「主动世界线特异点」引擎，人物/地点/历史事件三源轮转 × 六大西幻母题严格反同质化，采用 7 游戏日（或 10 轮同步）双轨冷却 + 首次破冰保底 + 4 日递增保底必出 + 三阶段渗漏防全知与击碎破命/截胡吸纳/收编星图/满100%收束四结局，并在「时空 → 平行未来」顶部新增特异点观测台；② 独立联动世界书 <code>uid 6 / 7 / 8</code> 升级为「高贵双模纯 EJS 核心」，挂载脚本优先读 <code>window</code> 实时镜像，停用或未装脚本时直读原卡 <code>stat_data</code> 独立自驱六大国态、声望礼遇、特异点结晶与 <code>/事件/虚海纪年</code> JSON Patch 协议（空态与战斗期严格 0 Token）；③ 新增第 7 套暖羊皮纸星蓝酒馆正则（<code>&lt;ac_singularity&gt;</code>）与 7 大专属标签矩阵。</div>
            <div><b>v7.0.2</b> · 彻底根治 503 / 429 截断与重复处理虚空调用副 API：① 默认开启「仅识别到原卡 MVU 更新后才触发副 API」（<code>syncOnMvuOnly: true</code>），主模型报 503/429 未完成 MVU 更新时严格 0 副 API 调用；② 新增 503/429/空楼/未闭合 <code>&lt;think&gt;</code>/<code>&lt;UpdateVariable&gt;</code> 截断废楼硬过滤与楼层无变化拦截；③ 自动通道与 MVU「重新处理变量」新增楼层与正文指纹双重去重，内容未变严格 0 重复调用（面板手动点「立即同步」照常放行不受限）。</div>
            <div><b>v7.0.1</b> · 真机 390×844 试玩精修与防剧透收口：① 非降临态 <code>&lt;ac_echo&gt;</code> 骨架严格改用地方风声防阶段 1 泄密，<code>&lt;ac_ripple&gt;</code> 去除第 2/3 段文本重复；② 修复窄屏下「规则」抽屉 MVU 折叠条挤压折行与血谱页底部双栏过窄问题，点击「模拟先祖篡改危机」自动平滑回顶展示警报卡；③ 进一步收紧 <code>localStorage</code> 热副本至单聊 ≤150KB（其余全走 <code>IndexedDB</code>）；④ 清扫原典隐蔽微古风词，保持 100% 纯正西幻奥术文风。</div>
            <div><b>v7.0.0</b> · 6 卷核心级明文硬规则典籍 × 先祖因果博弈 × 主 MVU 统一账本 × 六大国态强传导 × TT 10MB 内存根治：① 独立世界书升级为 9 条目（6 卷超详尽中文明文硬规则典籍 + 3 条双源自动数据槽），全链路打通六大国态物价/盘查/公会悬赏传导、百年血谱联结与国家/人物双向潜台词入正文；② 新增「先祖因果博弈」玩法，血谱页支持先祖篡改警报卡（护守纹章·稳住羁绊 / 追溯先祖·重塑旧约 / 推进侵蚀观测 / 接受新史定格）、逐代「改写此代先祖」触发四重蝴蝶效应与导演演练开关；③ 打通主 MVU 统一隔离账本 <code>stat_data.事件.虚海纪年</code> 实时同频与「一键彻底清理」同步清空 <code>IndexedDB</code>（<code>aether_chronicle_idb_v1</code>）+ <code>localStorage</code> + 主 MVU 0 残留；④ 顶栏「规则」面板升级为六大国态实时传导 + 主 MVU 账本预览 + 6 卷硬规则速查 + 3 槽动态文本全文透视。</div>
            <div><b>v6.3.0</b> · 彻底解决 TT 10MB localStorage 爆满 + 顶级核心级硬严谨规则重塑：① 热更新 1MB+ 代码缓存与楼层快照环全部迁入大容量 <code>IndexedDB</code>（启动自动释放旧版残留，<code>localStorage</code> 占用直降 95%+ 至 &lt;150KB）；② 存档与楼层镜像新增 <code>compactWorldForStorage()</code> 剥离静态冗余，楼层镜像默认收敛至 6 层，旧聊自动转存 IndexedDB；③ 独立世界书 4 条明文规则升级为 P0/P1/P2 硬分级、硬数值上限、生命层级×品质硬映射表与三阶段状态机协议。</div>
            <div><b>v6.2.0</b> · MVU 历法军事演化 + 手机顶栏适配 + 正则高命中升级：① 诸国军事与外交升级为「MVU 历法智能驱动（和平每 1 天 / 战时每半天）+ 时空穿越防炸重锚（Epoch Re-anchor）」，支持多时代桶往返续接与多日赶路合批推演；② 修复窄屏手机顶栏过宽裁切「关闭」按钮与子标签右溢出的问题；③ 升级 6 套正文美化正则（兼容换行与弹性字段数）并强化世界书标签触发指令，显著提升正则卡片触发率。</div>
            <div><b>v6.1.2</b> · 彻底清除楼底外挂黑框 + 暖羊皮纸原卡统一美学 + 世界书规则置顶与实时发信预览：① 彻底删除聊天楼层底部自动附挂的 <code>.ac-floor-seal</code> 外挂黑框，仅当 AI 正文真实写出 6 大专属标签时才原地渲染美化；② 6 套原生正则与脚本兜底卡片全面对齐《命定之诗》暖米白羊皮纸质感；③ 独立世界书将 4 条纯中文规则排到顶部并给 3 条自动数据槽加上中文说明注释；④ 顶栏「规则」抽屉新增「本轮实际发给 AI 的动态文本实时预览」，真正 0 黑箱。</div>
            <div><b>v6.1.1</b> · 修复诸国自主外交长期不演化的四大根因：① 解除《群像助手》共存时的误杀——微观私下暗流礼让群像，宏观诸国自主外交与情报暗战照常轮转；② 新增独立单调递增轮次计数 <code>politySyncCount</code>，修复每 1 轮同步清零 <code>turns</code> 导致 2/4 轮步频失效的问题；③ 格式校验与拆包器正式接纳纯 <code>autonomousGeopolitics</code> / <code>polityStandingUpdates</code> 回复（日常楼不再被误判丢弃）；④ 支持国名简称/别名与 <code>from/to</code> 键名容错匹配。</div>
            <div><b>v6.1.0</b> · 规则全明文化与原生正则美化：① 全部玩法总则、6 阶声望特权、分层级奖励口径与 6 大专属标签协议直接写入独立世界书 4 条明文词条（酒馆世界书内直接可读、可改、可单独开关，脚本同步永不覆盖）；② 配套 6 套自然西幻书信/公报/观测录/封缄风格酒馆正文美化正则（专属标签 <code>&lt;ac_echo&gt;</code>、<code>&lt;ac_envoy&gt;</code>、<code>&lt;ac_front&gt;</code>、<code>&lt;ac_rift&gt;</code>、<code>&lt;ac_ripple&gt;</code>、<code>&lt;ac_award&gt;</code>，零外挂感）；③ 顶栏新增「规则与机制透视」实时仪表盘，彻底告别黑箱。</div>
            <div><b>v6.0.1</b> · 紧急热修：① 彻底修复设置页更新日志反引号误触发 <code>mvu_plot is not defined</code> 导致设置无法打开；② 修复诸国阴谋缺省字段触发 <code>secretAgenda is not defined</code>；③ 重构正文星轨铭牌增量预检（仅扫最近 6 楼、绝不盲读超大状态栏 <code>innerHTML</code>）根治长对话与手机端卡顿；④ 加固 MVU 多源探测与 3.5 秒自动重试。</div>
            <div><b>v6.0.0</b> · 原生 DLC 重做里程碑：① 升级《命定之诗》depth:1 双核世界书工作区（<code>[mvu_plot]</code> 剧情表现协议 + 变量更新协议，无负载 0 Token）；② 全大陆诸国自主外交、情报暗战与全面战争轮转引擎（0 额外 API 请求，双层防全知阴谋账本，支持所在国声望阶位与 5 类西幻涉外行动）；③ 聊天框外悬浮微卡默认关闭，实装正文 <code>.mes_text</code> 内无损「星轨纪年铭牌」美化引擎（5 类协议铭牌 + 无标签楼层世界动态折叠条，绝不改写原始消息）；④ 位面卡片去除表面误触按钮与流速计日框，升级为裂隙异常安全观测；⑤ 重构三态就绪对账防漏楼状态机，彻底修复划卡重生成、续写与 MVU 延迟/超时漏更，失败支持顶部胶囊一键重试。</div>
            <div><b>v5.2.2</b> · 新增「正文主动写出的跨时代人物/隔空信物实证识别通道」（0 冷却、不受随机数门控限制）：凡正文里主动写出的过去/未来角色、穿越者或跨时代传讯，经原文证据句硬校验无幻觉后自动升格为原卡 MVU 时空变量任务并点亮未来互动星轨图（若重名则自动合并更新线索与形态，不重复建档）。</div>
            <div><b>v5.2.1</b> · 跨时代友军/中立/敌对全面升级为「随剧情自然引出（克制冷却，0 额外 API 调用）」：敌对危机发酵时顺着常规同步自然浮现跨时代友军或摇摆观察者的隔空信物/残图并自动建立彼岸牵制线，日常平稳保持静默绝不每轮乱刷；手动定制退居折叠「导演工具」且默认 0 API 秒出（按需勾选才调用 AI 润色）。</div>
            <div><b>v5.2.0</b> · ① 原卡 MVU 时空变量任务体系（与任务助手同款 [mvu_plot]+[mvu_update] JSON Patch，写入隔离键 stat_data.事件.虚海纪年任务，最多 2 条并发，无任务 0 占用）；② 跨时代人物升级为敌对/友军/中立动态阵营 + 观测/隔空/代理/降临 4 形态（人不必来现世即可隔空援助、现世断根基反噬与隔空瓦解）；③ 新增双端自适应「未来互动星轨图」SVG；④ 彻底修复 MVU 在场角色与正文 {角色名}(状态) 出场不同步。</div>
            <div><b>v5.1.11</b> · ① 新增「API 调用与本楼记载」顶部轻量实时提示胶囊（开始调用 API、本楼已记载摘要、无新变局与失败降级均即时透明提示，悬浮球同步脉动，设置中可一键开关）；② 全链路秒开与性能优化：云端热更新外壳升级为本地缓存 0ms 秒开 + 后台并行竞速追更、世界书 60 秒内存复用缓存、轻量化楼层快照环与视图节流，彻底解决打开加载慢与保存卡顿。</div>
            <div><b>v5.1.10</b> · 新增多插件生态礼让与宏观优势协同（0 写入 stat_data）：自动跳过群像助手/任务助手等外部 EJS 脚本词条，战斗/主线/100档羁绊与终局自动静默礼让；与群像助手/任务助手精准分工，并将已改写国政/领主格局反哺至活跃人物所在地，同时将群像与任务引发的大变局自动升格入编年正史。</div>
            <div><b>v5.1.9</b> · 建档与追更精准瘦身：屏蔽战斗/数值规则词条，改用正文关键词触发模式并消除前情重复发送，角色 100% 依旧正常识别。</div>
            <div><b>v5.1.8</b> · 彻底修复删除楼层 / 切 Swipe 回滚（40 层楼层镜像 + 10 层本机快照环 + 漏发事件漂移兜底）。</div>
            <div><b>v5.1.7</b> · 原生绿灯自然触发引擎（风声潜伏→绿灯亮起→正面现身）、大变局自然酝酿与跨时代信息差铁律。</div>
            <div><b>v5.1.3</b> · 彻底解除世界书 4.2 万字隐形封顶（真实放开至 100 万字满载），打通全库未触发绿灯角色词条的自动直读与原典角色缓存（防未出场/未触发角色 OOC），并升级人物绿灯世界书多别名自动触发词。</div>
            <div><b>v5.1.2</b> · 彻底修复建档/粘贴记忆丢失地区变更与灭亡国家残留，放宽上下文并统一时间跨度标准。</div>
            <div><b>v5.1.1</b> · 全景分支星图升级双端自动屏幕适配与独立世界书版本择优。</div>
            <div><b>v5.1.0</b> · 新增全景分支历史星图、独立联动世界书《【虚海纪年仪】动态现世书》与全局防串卡自动休眠守卫。</div>
            <div><b>v5.0.1</b> · 编年史紧凑布局、平行宇宙百年独立史、未来多阶段中间经过与人设推理、分支续写及防强行攀亲硬护栏。</div>
            <div><b>v5.0.0</b> · 政权生命周期、人物国籍迁籍、过去/未来时空宿敌、精确到天分支、动态世界书、楼层独立镜像与克制正文星金微卡。</div>
            <div><b>v4.1.0</b> · 单次同步自动全托管，新增次元战争、位面时差与四阶段裂隙预警。可回溯历史或从未来逆传情报。</div>
            <div><b>v4.0.0</b> · 战略级史诗里程碑：① 编年史升级为「因果技能树（默认）| 详史长卷」双视图，18 条三万年原典真实因果分叉汇流至复兴488奇点，向下点亮你的亲历正史树并直挂 IF/未来分枝，点击任意节点弹开详史抽屉与上下游因果跳转；② 全量实装十国 42 座下辖城市/公国领/要塞/自治域与领主体系（含投资兴建、扩军设防、暗中渗透、册封易主换领主、AI 深挖世界书扩充城镇领主）；③ 总览新增「零点击落脚城市智能雷达」，自动感应你脚下所处城市与掌权领主，后台精准路由仅注入命中的 1 座城邦（其余 41 座占 0 Token）。</div>
            <div><b>v3.9.0</b> · 史诗级体验与信息量全面重塑：① 原典编年史从 5 条扩充至 18 条横跨三万年的纪传体详史（老存档自动无损补全），并新增单条事件「AI 扩写为长篇详史」与三向筛选；② 彻底消灭「以好感18看待对方」机械复读，修正态度方向并升级色彩语义好感徽章，尊重原典物灵/器灵设定保留完整人物视角；③ 诸国/人物页引入 App 级分段子标签，卡片高密度呈现 MVU 特质/能力/心境/位置与四维国力；④ 彻底修复手机端顶栏撞状态栏、卡片标题换行断字与底栏遮挡，并在双端顶栏常驻显示版本号。</div>
            <div><b>v3.8.6</b> · 同步完整读取最新 N 轮 AI 回复正文（跳过玩家输入，取消 360 字截断），并解除世界书/正文内部隐藏字数封顶。</div>
            <div><b>v3.8.5</b> · 打包脚本自动在热更新外壳与离线包文件名、脚本名中标注精确版本号并自动清理旧版文件。</div>
            <div><b>v3.8.2</b> · 升级「全量防漏 × 防爆 Token」世界书引擎（22,000 字默认 / 3 档可调）：10 国核心 100% 保底 + 全库 797 条关键词精准狙击，剔除系统规则与 ACU 洪峰，所有 12 项 AI 推演全部打通不截断。</div>
            <div><b>v3.8.1</b> · 完整对齐《命定之诗》v4.3 原典全部 10 大势力与真实统治者（补齐伯伦斯法环、萨赫拉联邦、瓦伦蒂亚公国、永夜盟约），新增零截断政权专项扫描与 YAML 统治者自动校准。</div>
            <div><b>v3.8.0</b> · 新增诸族百年血谱系统（主角与重要角色百年家谱 + 跨家族血脉树状联动，A 家旗直看 B 家血统并一键跃迁）；全量 AI 必带诸国完整设定卷宗与防跨国错配领导人护栏。</div>
            <div><b>v3.7</b> · 角色单一视角关系簿与国家视角外交簿；每国自动续写国史；云端四节点自动热更新外壳。</div>
            <div><b>v3.6</b> · 去掉三选一 API 模式改为极简直填 API；7 国全部补齐国家领导人、彩色分段权力分布与世界书既有政权直读；新增按开局时间自动生成人物开局前家庭历史；历史编年改为从上往下正序；手机端重做醒目世界线分裂树。</div>
            <div><b>v3.5</b> · 拆分 5 个独立功能区（总览/诸国/人物/平行IF/编年）；新增诸国公开姿态与私下盘算、国家与个人故事集、背着主角的 NPC 幕后暗流、枝上生枝无限分叉与完全不同异界 AU；正文动态路由放宽至 12000 Token（自动滤除 86%+ 无关内容，休眠异界 0 Token）。</div>
          </div>
        </details>
        ${act("close","关闭并收起虚海纪年仪面板","close","","btn")}
        ${act("reset","重置当前存档","close","","btn danger")}
        <span class="rubric">AETHER CHRONICLE // v${CURRENT_VERSION}</span>
      </div>`;
    }
    function sheetContent(w, sheet) {
      const { kind,id } = sheet;
      const p = byId(w.polities,id), c = w.characters[id], b = byId(w.branches,id);
      const people = Object.values(w.characters);
      const disabled = ui.busy ? "disabled" : "";
      const req = 'required';
      const submitName = p ? "确认改名改制" : "创立新势力";
      switch (kind) {
        case "settings": return ["设置与存档",settingsMarkup()];
        case "polity": {
          if (!p) break;
          const fallen = p.lifecycle === "fallen";
          const others = fallen ? [] : living(w).filter(x => x.id !== p.id);
          const target = others.find(x => x.id === "augustum") || others[0];
          const figs = polityFigures(w, p.id);
          const pStories = (w.nationStories || []).filter(s => s.polityId === p.id);
          const leaders = Array.isArray(p.leaders) ? p.leaders : [];
          const pd = Array.isArray(p.powerDistribution) ? p.powerDistribution : [];
          return [p.name,`<div class="stack">
            <div class="inline">${crest(p.id,60)}<div><h3>${esc(p.regime)}</h3><p>${esc(p.status)}</p></div></div>
            ${p.customLore ? `<div class="living-lore"><b>现世 / 原创国家设定</b>${esc(p.customLore)}</div>` : ""}
            ${fallen ? `${fallenMark(p)}<p>${p.fallenYear != null ? esc(E.formatChronicleDateLabel(p.fallenYear)) : ""} ${esc(p.fallenNote)}</p>` : stats(p) + `<p>${esc(p.summary)}</p>` + badges(w,p,true)}
            ${fallen ? act("restore-polity","复国 / 恢复现存","crown",id,"btn primary") : `<div class="two">${act("edit","改名改制","quill",id)}${act("fall-polity","标记政权覆灭","book",id,"btn danger")}</div>`}
            ${heading(fallen ? "末代统治者" : "国家最高领导人","crown","","h3")}
            ${leaders.length ? `<div class="stack">${leaders.map(l => l.characterId && w.characters?.[l.characterId]
              ? `<button class="kin-node" style="margin-left:0" data-act="person" data-id="${esc(l.characterId)}"><span class="kin-top"><b>${esc(l.name)}</b><small>${esc(l.title)}${l.faction ? " · " + esc(l.faction) : ""}</small></span>${l.note ? `<small>${esc(l.note)}</small>` : ""}</button>`
              : `<div class="kin-node" style="margin-left:0"><span class="kin-top"><b>${esc(l.name)}</b><small>${esc(l.title)}${l.faction ? " · " + esc(l.faction) : ""}</small></span>${l.note ? `<small>${esc(l.note)}</small>` : ""}</div>`
            ).join("")}</div>` : "<small>暂未录入领导人，可通过自动同步或手动改制补充。</small>"}
            ${heading("国家内部权力分布","shield","","h3")}
            ${pd.length ? `<div><span class="pd-bar" style="height:12px">${pd.map(x => `<i style="width:${E.clamp(x.share,2,100)}%;background:${esc(x.color || "#d6b77c")}"></i>`).join("")}</span>
              <div class="pd-list">${pd.map(x => `<div class="pd-item"><div><span class="pd-dot" style="background:${esc(x.color || "#d6b77c")}"></span><b>${esc(x.faction)}</b>${x.stance ? `<br><small>${esc(x.stance)}</small>` : ""}</div><span class="num">${x.share}%</span></div>`).join("")}</div></div>` : "<small>暂无内部派系分布记录。</small>"}
            ${heading("本国下辖城邦、公国领、要塞与领主 (" + (p.settlements || []).length + ")","shield",fallen ? "" : `<span class="inline">${act("ai-settlements","AI 深挖扩充","stars",p.id,"link")}${act("new-settlement","新增领地","add",p.id,"link")}</span>`,"h3")}
            ${(p.settlements || []).length ? `<div class="stack">${p.settlements.map(st => `<button type="button" class="kin-node ${st.warZone ? "battle" : ""}" style="margin-left:0" ${fallen ? "disabled" : ""} data-act="settlement" data-id="${esc(p.id)}|${esc(st.id)}">
              <span class="kin-top"><b>${esc(st.name)}</b><span class="set-kind">${esc(st.warZone ? "次元战区" : st.kind)}</span></span>
              <small style="color:var(--gold)">领主：${esc(st.lord)}${st.lordTitle ? `（${esc(st.lordTitle)}）` : ""}</small>
              <small>繁荣 ${st.prosperity} · 驻军 ${st.garrison} · 治安 ${st.order} · ${esc(st.specialty)}</small>
            </button>`).join("")}</div>` : "<small>当前没有下辖城邦。</small>"}
            ${heading("本国历史沿革（从古至今 ↓ · 每次更新自动续写）","quill","","h3")}
            ${(p.historyChain || []).length ? `<div class="mini-timeline">${p.historyChain.map(h => `<div class="mini-tl-item">${esc(h)}</div>`).join("")}</div>` : "<small>暂无本国国史记录。</small>"}
            ${heading("世界书原典政权设定","book",act("sync-polity-wb","从世界书重读","sync","","link"),"h3")}
            ${p.changed || fallen || p.customLore || p.lifecycle === "reformed" ? "<small>（以下为开局世界书原典旧档；本国已改制或覆灭，现世请以上方政权档案与国史为准）</small>" : ""}
            <div class="inset">${esc(p.worldbookLore || "暂未在当前启用的世界书中匹配到本国原典设定，打开含本国设定的世界书后会自动直读。")}</div>
            ${heading("本国关联核心人物","eye","","h3")}
            ${figs.length ? `<div class="stack">${figs.map(ch => `<button class="kin-node" style="margin-left:0" data-act="person" data-id="${esc(ch.id)}">
              <span class="kin-top"><b>${esc(ch.name)}</b><small>${esc(ch.house || ch.race || "")}</small></span>
              <small>${esc(ch.currentHistoricalTitle || ch.initialSetting)} · ${esc(ch.relationToPlayer)}</small>
            </button>`).join("")}</div>` : `<small>人物出场后，将随同步自动归档。</small>`}
            ${heading("家国故事集（本国 × 个人）","book",fallen ? "" : act("gen-nation-story","生成一篇本国故事","stars",p.id,"link"),"h3")}
            ${pStories.length ? pStories.map(st => `<div class="inset"><b>《${esc(st.title)}》· ${esc(st.roleTag)}</b>\n${esc(st.story)}</div>`).join("") : "<small>暂无本国家国故事，点右上角立刻生成。</small>"}
            ${fallen ? "" : `
            ${heading("主角在本国声望与涉外行动","crown","","h3")}
            <div class="mvu-card" style="border-left-color:var(--gold)">
              <div class="row"><b>当前待遇阶位：${esc(p.playerStanding || "中立旅人")}</b><span class="num">声望 ${Number(p.playerRep || 0) > 0 ? "+" + Number(p.playerRep || 0) : Number(p.playerRep || 0)}</span></div>
              ${p.currentDecree ? `<small><b>当期法案与委托契机：</b>${esc(p.currentDecree)}</small>` : ""}
              <div class="pol-act-bar">${[["inquire","打听政局动向","echo"],["assist","承接官方委托","scroll"],["negotiate","外交游说斡旋","shield"],["disrupt","情报渗透搅局","eye"],["trade","申请特许通商","crown"]].map(([k,lbl,ic]) => act("polity-interact", lbl, ic, `${p.id}|${k}`, "btn")).join("")}</div>
            </div>
            ${heading("本国视角下的对外关系","eye","","h3")}
            ${E.getPolityPerspectiveRelations(w, p.id).map(r => `<div class="pov-quote" style="margin-bottom:4px">
              <b>对 ${esc(r.otherName)}</b>（${esc(D.DIPLOMACY[r.status] || r.status)} · ${esc(r.label)} · 温度 ${r.tension > 0 ? "+" + r.tension : r.tension}）：${esc(r.myView)}${r.theirView ? `<br><span style="color:var(--soft)">对方回看：${esc(r.theirView)}</span>` : ""}
            </div>`).join("") || "<small>暂未与其他国家缔结公开条约或直接对峙，可在底部导演工具发起外交行动。</small>"}
            ${others.length ? `<details class="advanced"><summary>导演工具 · 手动调整双边关系与立即推演${icon("down")}</summary>
              <div class="stack" style="margin-top:10px">
                ${select("target","目标势力",others.map(o=>[o.id,o.name]),target.id)}
                <div class="two">${[["ally","缔结同盟","shield"],["trade","跨海商约","book"],["spy","暗线策反","eye"],["embargo","实施禁运","ban"],["merge","合并联邦","crown"],["war","全面宣战","swords"]].map(([k,t,s])=>act("diplomacy",t,s,k,k==="war" ? "btn danger" : "btn")).join("")}</div>
                ${act("conflict","推演两势力决战冲突","swords",p.id,"btn primary")}
              </div>
            </details>` : ""}
            `}
            <details><summary>称谓规范、日常风貌与辖地${icon("down")}</summary>
              <p>${esc(p.namingRule || p.name)}</p>
              ${(p.ambientFacets || []).map(t=>`<p>${esc(t)}</p>`).join("")}
              <p>辖地 · ${esc((p.locations || []).join("、") || "未录")}</p>
            </details>
          </div>`];
        }
        case "branch-chapter": {
          const [bid, idxStr] = String(id || "").split("|");
          const br = byId(w.branches, bid);
          const idx = Math.max(0, Number(idxStr) || 0);
          const chEv = br?.events?.[idx];
          if (!br || !chEv) break;
          const total = (br.events || []).length;
          return [`${br.name} · 第 ${idx + 1}/${total} 幕`, `<div class="stack">
            <span class="rubric">${br.isAu ? "独立平行宇宙百年史" : br.kind === "future" ? "未来推演线" : "平行 IF 分支"} · ${esc(chEv.dateLabel || ("复兴 " + chEv.year + " 年"))}</span>
            <h3>${esc(chEv.title)}</h3>
            <p style="font:15.5px/1.85 var(--serif);color:var(--ink)">${esc(chEv.summary)}</p>
            ${chEv.causalNote ? `<div class="aftermath-note"><b>人设与史实因果依据：</b>${esc(chEv.causalNote)}</div>` : ""}
            <div class="toolbar">
              ${idx > 0 ? act("branch-chapter", "‹ 上一幕", "book", `${br.id}|${idx - 1}`, "btn") : ""}
              ${idx < total - 1 ? act("branch-chapter", "下一幕 ›", "next", `${br.id}|${idx + 1}`, "btn primary") : act("if-continue", "续写后续历史 (+5年)", "stars", `${br.id}|5`, "btn primary")}
            </div>
            <div class="toolbar">
              ${act("if-fork-branch", "从此分支再分叉（枝上生枝）", "fork", br.id, "btn")}
              ${act("jump-branch", "查看该分支国家/人物完整对比", "rift", br.id, "link")}
              ${act("history-scope", "纵览本分支全部幕次", "quill", br.id, "link")}
            </div>
          </div>`];
        }
        case "chronicle-node": {
          const ev = byId(w.chronicle, id);
          if (!ev) break;
          const forks = altLines(w).filter(b => b.forkEventId === ev.id);
          const parentNodes = (ev.parentIds || []).map(pid => byId(w.chronicle, pid)).filter(Boolean);
          const childNodes = (w.chronicle || []).filter(other => Array.isArray(other.parentIds) && other.parentIds.includes(ev.id));
          const polTags = (ev.polityIds || []).map(pid => byId(w.polities, pid)).filter(Boolean);
          const body = ev.summary || ev.views?.official || ev.title;
          const af = ev.aftermath || (!ev.isCanonicalSeed && ev.views?.folklore && ev.views.folklore !== "坊间对此事众说纷纭，版本各异。" ? ev.views.folklore : "");
          return [ev.title, `<div class="stack">
            <span class="rubric">${esc(ev.dateLabel)} · ${esc(ev.eraName)} · ${ev.isCanonicalSeed ? "原典千年史" : "亲历点亮正史"}${ev.userExpanded ? " · 编年史官已扩写" : ""}</span>
            ${ev.loreAnchor ? `<div class="lore-box"><b>世界书原典对照：</b>${esc(ev.loreAnchor)}</div>` : ""}
            <p style="font:16px/1.9 var(--serif);color:var(--ink)">${esc(body)}</p>
            ${af ? `<div class="aftermath-note"><b>格局余波：</b>${esc(af)}</div>` : ""}
            ${ev.counterfactualHint ? `<div class="dip-secret"><b>历史分岔暗线：</b>${esc(ev.counterfactualHint)}</div>` : ""}
            ${polTags.length ? `<div class="fig-chips">${polTags.map(pol => `<button type="button" class="fig-chip" data-act="polity" data-id="${esc(pol.id)}">${esc(pol.name)} ›</button>`).join("")}</div>` : ""}
            ${ev.year <= w.currentYear ? `<section class="stack">
              <b>回溯过去 · 选择即生效</b>
              <button class="set-card" data-act="rewrite" data-mode="overwrite" data-id="${esc(ev.id)}">
                <b>${icon("hour",17)} 世界线覆写</b><small>${esc(E.pastOptions(ev)[0])}</small>
                <small>刷新大陆记忆。仅主角、六阶强者和公理圣球观测者保留既视感。</small></button>
              <button class="set-card" data-act="rewrite" data-mode="emergence" data-id="${esc(ev.id)}">
                <b>${icon("stars",17)} 局部因果涌现</b><small>${esc(E.pastOptions(ev)[1])}</small>
                <small>保留已聊过的剧情，从今天开始产生影响。</small></button>
              <details><summary>自定变动（可选）${icon("down")}</summary>${field("pastEffect","写下希望发生的事，再点上方模式","","留空采用上方方案","text")}</details></section>` : ""}
            <div class="toolbar">${act("fork","分叉 IF","fork",ev.id)}${act("cue","下幕提及","echo",ev.id)}</div>
            ${advanced("详史编修",act("expand-event",ev.userExpanded ? "重新扩写" : "扩写详史","stars",ev.id))}
            ${parentNodes.length ? `${heading("上游前置因果（引发此事件的历史）","up" === "x" ? "stars" : "book","","h3")}<div class="stack">${parentNodes.map(pn => `<button type="button" class="kin-node" style="margin-left:0" data-act="chronicle-node" data-id="${esc(pn.id)}"><span class="kin-top"><b>${esc(pn.title)}</b><small>${esc(pn.dateLabel)}</small></span></button>`).join("")}</div>` : ""}
            ${childNodes.length ? `${heading("下游演进后果（由此催生的历史）","next","","h3")}<div class="stack">${childNodes.map(cn => `<button type="button" class="kin-node" style="margin-left:0" data-act="chronicle-node" data-id="${esc(cn.id)}"><span class="kin-top"><b>${esc(cn.title)}</b><small>${esc(cn.dateLabel)}</small></span></button>`).join("")}</div>` : ""}
            ${forks.length ? `${heading("由此裂变的平行 IF / 未来支线","rift","","h3")}<div class="stack">${forks.map(b => `<button type="button" class="st-twig ${b.kind === "future" ? "future" : ""}" data-act="jump-branch" data-id="${esc(b.id)}"><span><b>${esc(b.name)}</b> · ${esc(String(b.summary || "").slice(0, 44))}</span><small style="color:var(--gold)">跳转 ›</small></button>`).join("")}</div>` : ""}
          </div>`];
        }
        case "settlement": {
          const [polId, setId] = String(id || "").split("|");
          const pol = byId(w.polities, polId);
          const st = pol?.settlements?.find(s => s.id === setId);
          if (!pol || !st) break;
          return [`${st.name} · ${pol.name}`, `<div class="stack">
            <div class="row"><span class="rubric">${esc(pol.name)} · ${esc(st.kind)}</span><span class="set-kind">${esc(st.status || "常态")}</span></div>
            <div class="mvu-card" style="border-left-color:var(--gold)">
              <div class="mvu-grid">
                <span>现任领主：<b>${esc(st.lord)}</b></span>
                <span>头衔：<b>${esc(st.lordTitle || "地方领主")}</b></span>
                <span>掌权家族：<b>${esc(st.house || "地方氏族")}</b></span>
                <span>所属政权：<b>${esc(pol.name)}</b></span>
              </div>
            </div>
            <div class="radar-metrics">
              <span class="stat-cell"><span>繁荣度</span><b>${E.clamp(st.prosperity,0,100)}</b></span>
              <span class="stat-cell"><span>驻军防卫</span><b>${E.clamp(st.garrison,0,100)}</b></span>
              <span class="stat-cell"><span>地方治安</span><b>${E.clamp(st.order,0,100)}</b></span>
            </div>
            <div class="inset"><b>核心职能与特色产业</b>\n${esc(st.specialty)}</div>
            ${st.rumor ? `<div class="aftermath-note" style="margin-top:0"><b>当地正在发酵的暗流 / 伏笔：</b>${esc(st.rumor)}</div>` : ""}
            ${st.warZone ? act("rift-sub","次元战区 · 调度防线","swords","war","btn danger") : ""}
            ${heading("地方治理与领主博弈","swords","","h3")}
            <div class="two">
              ${act("set-act","投资兴建（繁荣+8）","seed",`${pol.id}|${st.id}|invest`,"btn")}
              ${act("set-act","扩军设防（驻军+10）","shield",`${pol.id}|${st.id}|fortify`,"btn")}
              ${act("set-act","暗中渗透（治安-10入幕）","eye",`${pol.id}|${st.id}|intrigue`,"btn danger")}
              ${act("set-act","把此城风貌投入下幕","echo",`${pol.id}|${st.id}|cue`,"btn primary")}
            </div>
            <details><summary>册封新领主 / 城邦权柄易主（自动载入因果树）${icon("down")}</summary>
              ${form("set-lord",
                `<input type="hidden" name="polId" value="${esc(pol.id)}"><input type="hidden" name="setId" value="${esc(st.id)}">` +
                field("lord","新任领主 / 执政者姓名",st.lord,"例如：你（主角）或某位关键 NPC","text",req) +
                field("lordTitle","新头衔",st.lordTitle,"例如：珍珠湾实权伯爵 / 自治执政官") +
                field("house","新掌权家族 / 势力",st.house,"例如：主角氏族 / 革新议会") +
                field("rumor","易主后的地方动态（选填）","","留空则自动生成"),
                "确认册封并载入因果树")}
            </details>
            ${act("polity","返回所属国家：" + pol.name,"crown",pol.id,"link")}
          </div>`];
        }
        case "new-settlement": {
          const defaultPol = byId(living(w), id)?.id || living(w)[0]?.id || "augustum";
          return ["新增下辖城邦 / 分封新领地", form("new-settlement",
            select("polId","归属国家",living(w).map(x => [x.id, x.name]), defaultPol) +
            field("name","城邦 / 要塞 / 领地名称","","例如：星辉堡 / 苍狼伯爵领 / 晨雾港","text",req) +
            field("kind","类型","边防要塞 / 伯爵领","如：贸易港、行省首府、自治区、领主封地") +
            field("lord","现任领主 / 城主姓名","","例如：你（主角）或某角色名","text",req) +
            field("lordTitle","领主头衔","","如：世袭伯爵、战区总督、港务执政官") +
            field("house","掌权家族 / 组织","","如：星陨氏族、金狮商会") +
            field("specialty","地方特色与产业","","例如：掌控北方秘银矿脉与飞艇中转港","textarea") +
            field("rumor","当前地方传闻 / 暗流（选填）","","例如：新领主上任后推行免税新政，引来邻城商队蜂拥而至"),
            "写入国家版图")];
        }
        case "politics-result": {
          const turn = sheet.turn;
          return [turn.seasonTitle || "诸国风云季报", `<div class="stack">
            <p>${esc(turn.summary)}</p>
            ${(turn.actions || []).map(a => `<div class="inset"><b>${esc(a.headline)}</b>\n${esc(a.effect || "")}</div>`).join("")}
            ${act("adopt-politics","写入正史（立刻影响下幕正文）","seal","","btn primary")}
            ${act("politics-turn","再推演一季","sync")}
          </div>`];
        }
        case "fall-polity":
          if (!p || p.lifecycle === "fallen") break;
          return ["标记政权覆灭", form("fall-polity",
            `<p>${esc(p.name)}将移入「已覆灭政权名录」，保留国史与末代统治者。复国不会撤销已完成的城邦移交。</p>` +
            field("successorName","后继国名（选填）","","填写现存国名可一并移交城邦与迁籍人物","text",'list="livingNations"') +
            `<datalist id="livingNations">${living(w).filter(x=>x.id!==id).map(x=>`<option value="${esc(x.name)}"></option>`).join("")}</datalist>` +
            field("fallenNote","覆灭原由（选填）","","记录本次覆灭的经过","textarea") +
            `<label class="archive-check"><input type="checkbox" name="transfer">将下辖城邦移交后继国</label>` +
            `<label class="archive-check"><input type="checkbox" name="migrateChars" checked>同步将本国非敌对人物迁籍至后继国（保留原籍，原统治者/敌对者自动标为流亡旧派）</label>`, "确认标记已覆灭", true)];
        case "edit":
        case "create": return [submitName,form("polity",[
          field("name","国号",p?.name,"填写势力名称","text",req),
          field("regime","政体",p?.regime,"如议会联邦"),
          field("status","现状",p?.status,"用一句话描述"),
          field("customLore","现世 / 原创国家设定（制度、立国背景、核心理念，选填）",p?.customLore,"新政权以此为现世设定","textarea"),
          field("leaders","现任领导人（每行一位：姓名|头衔|派系；改制时沿用原名单则暂由过渡执政官接任）",(p?.leaders || []).map(l => [l.name, l.title, l.faction].filter(Boolean).join("|")).join("\n"),"例如：\n希尔薇娅·月枝|联邦执剑议长|多族裔革新议会","textarea"),
          field("locations","辖地",p?.locations.join("、"),"用顿号分隔城镇和别名"),
          field("facet","街头风貌",p?.ambientFacets?.[0],"居民、旗帜、货币或新法令","textarea")
        ].join(""),submitName)];
        case "conflict": {
          const r = sheet.result;
          return ["冲突推演",`<div class="stack"><span class="rubric">BATTLE // ${r.scoreA} VS ${r.scoreB}</span>
            <h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p>
            ${[r.attacker,r.defender].map(x=>pair(x.name,r.polityOverrides[x.id].name,x.status,r.polityOverrides[x.id].status,"战后")).join("")}
            ${act("adopt","采纳为正史","seal","","btn primary") + act("alternate","存为 IF 平行世界","fork")}</div>`];
        }
        case "if": {
          const e = byId(w.chronicle,id);
          return ["推演 IF 平行世界",`<div class="stack">
            ${e ? `<p>从「${esc(e.title)}」分叉</p>` : ""}
            <small>点选假设即可推演</small>
            ${D.HYPOTHESES.map((h,i)=>act("quick",h,"fork",i,"btn",disabled)).join("")}
            ${form("hypothesis",field("hypothesis","也可写下自己的假设",e && !e.isCanonicalSeed ? e.counterfactualHint : "","如果当初……","textarea",'required'),"推演这条世界线")}
          </div>`];
        }
        case "future": return ["窥视未来世界（标准化时间跨度）",`<div class="stack"><p>从 ${esc(w.currentDateLabel || ("复兴纪元 " + w.currentYear + " 年"))} 出发，选择推演跨度（按跨度自动匹配月/年/阶段详史密度）：</p>
          ${[[1,"+1 年 · 近期变局（按季推演至 复兴 " + (w.currentYear+1) + " 年）"],[5,"+5 年 · 中期演化（4 阶段详史至 复兴 " + (w.currentYear+5) + " 年）"],[10,"+10 年 · 时代换代（5 阶段详史至 复兴 " + (w.currentYear+10) + " 年）"],[20,"+20 年 · 隔代长史（6 阶段详史至 复兴 " + (w.currentYear+20) + " 年）"]].map(([n,lbl])=>act("years",lbl,"hour",n,"btn",disabled)).join("")}</div>`];
        case "seep": if (b) return ["跨界渗漏进正文",`<div class="stack"><h3>${esc(b.name)}</h3>
          <p>${esc(b.seepageAnchor || b.summary)}</p><small>同时只让一条异线渗入本世。</small>
          <div class="two">${Object.entries(D.SEEPAGE).map(([key,label])=>act("level",label,"rift",key,key===b.seepageLevel ? "btn selected" : "btn")).join("")}</div></div>`]; break;
        case "rumor": {
          const targets = [...w.planes.map(o=>["plane:"+o.id,o.name]), ...living(w).map(o=>["polity:"+o.id,o.name])];
          return ["传闻折射",form("rumor",select("event","史料",w.chronicle.slice().reverse().map(e=>[e.id,e.title]),w.chronicle.at(-1)?.id)
            + select("destination","投往位面或势力",targets,"plane:undead_plane"),"投递传闻")];
        }
        case "rumored": {
          const r = sheet.result;
          return [r.targetName, `<div class="stack"><h3>${esc(r.travelDays)}</h3><p>${esc(r.message)}</p>
            <div class="inset">${esc(r.refractedText)}</div>
            ${r.status !== "blocked" ? act("send-rumor","下幕正文提一下","echo","","btn primary") : ""}
            ${sheet.planeId && sheet.planeId !== "astaria" && !w.dimensionalWar?.active ? act("rift-listen","追踪这条裂隙","rift",sheet.planeId) : ""}
            ${act("rumor","再投递一次","rift")}</div>`];
        }
        case "rules": {
          const resHit = typeof E.detectResidentPolity === "function" ? E.detectResidentPolity(w) : null;
          const resPol = resHit?.polity || null;
          const rep = Number(resPol?.playerRep || 0);
          const nextTier = rep < 20 ? "荣誉贵宾 (+20)" : rep < 50 ? "特许盟友 (+50)" : rep < 80 ? "执政顾问 (+80)" : "已达最高阶位";
          const macroState = resPol && typeof E.derivePolityMacroState === "function" ? E.derivePolityMacroState(w, resPol.id) : null;
          const dramaMode = E.normalizePolityDramaMode ? E.normalizePolityDramaMode(settings.autoPolityDrama) : (settings.autoPolityDrama ?? "calendar_smart");
          const syncCount = Number(w.politySyncCount || 0);
          const yieldNow = currentYield(w);
          const curMvuTime = E.parseDestinyTime(ui.recentStat?.世界?.时间 || ui.recentStat?.当前时间, ui.recentStat?.世界?.天数 ?? ui.recentStat?.天数);
          const gateNow = E.evaluatePolityTimeGate ? E.evaluatePolityTimeGate(w, curMvuTime, dramaMode) : null;
          const cadenceText = dramaMode === "calendar_smart" ? `MVU 历法智能（${gateNow?.isWar ? "战时半日加速中" : "和平每 1 天"}）`
            : dramaMode === "calendar_half" ? "MVU 历法每半天"
            : dramaMode === "calendar_day" ? "MVU 历法每天"
            : dramaMode === "calendar_3days" ? "MVU 历法每 3 天"
            : (Number(dramaMode) > 0 ? `每 ${dramaMode} 轮自动轮转（已累计 ${syncCount} 轮）` : "已切为仅手动");
          const clockNote = gateNow?.calendarDriven
            ? `${gateNow.reason}（当前刻度：${w.currentDateLabel || "未知"}${w.currentPhaseLabel ? " " + w.currentPhaseLabel : ""}）`
            : (gateNow?.reason || `已累计 ${syncCount} 轮`);
          const activeAdvs = (w.temporalAdversaries || []).filter(a => a && a.status === "active");
          const activeConsp = (w.polityConspiracies || []).filter(c => c && c.status !== "resolved");
          const tamperNow = w.ancestorTamper && w.ancestorTamper.status === "active" ? w.ancestorTamper : null;
          const singNow = w.activeSingularity && w.activeSingularity.status === "active" ? w.activeSingularity : null;
          const singHistRules = Array.isArray(w.singularityHistory) ? w.singularityHistory.slice(-6).reverse() : [];
          const singGateRules = typeof E.evaluateSingularityAutoTrigger === "function"
            ? E.evaluateSingularityAutoTrigger(w, { yieldState: yieldNow, initialized: w.archiveInitialized })
            : null;
          const focusPreview = typeof E.pickAutonomousPolityFocus === "function" ? E.pickAutonomousPolityFocus(w, { maxPairs: 2 }) : { pairs: [] };
          const pairStr = (focusPreview.pairs || []).map(p => `${p.fromName} ↔ ${p.toName}`).join("；") || "待轮转";
          const liveBundle = E.compileWorldbookPromptBundle(w, { ecosystemYield: yieldNow, currentLocation: w.currentLocation });
          const mvuLedger = typeof E.buildMvuChroniclePayload === "function"
            ? E.buildMvuChroniclePayload(w, { currentLocation: w.currentLocation, ecosystemYield: yieldNow, recentStat: ui.recentStat })
            : null;
          return ["规则典籍与实时机制透视", `<div class="stack">
            <div class="focus-bar"><b>全部 6 卷核心硬规则 + 高贵双模纯 EJS 核心已写入独立世界书（共 9 条目）！</b>打开酒馆「世界书 → 【虚海纪年仪】动态现世书」，顶部为 6 卷中文明文硬规则典籍（可读可改，脚本永不覆盖）；底下 3 条自动数据槽支持双模运行（挂脚本读实时态，脱脚本直读原卡 <code>stat_data</code> 独立自驱）。</div>
            ${heading("当前所在国六大国态环境传导实时状态","crown","","h3")}
            ${resPol && macroState ? `<div class="mvu-card" style="border-left-color:var(--jade)">
              <div class="mvu-grid">
                <span>所在国家与国态：<b>${esc(resPol.name)} · ${esc(macroState.stateLabel)}</b></span>
                <span>物价浮动倍率：<b>${esc(macroState.priceMod || "基准")}</b></span>
                <span>城防戒严等级：<b>${esc(macroState.patrolLevel || "常规巡检")}</b></span>
                <span>公会悬赏变化：<b>${esc(macroState.guildShift || "常规委托")}</b></span>
              </div>
              <small style="color:var(--ink)"><b>街景传导语：</b>${esc(macroState.sceneBrief || "市井秩序平稳，商队与旅人往来如常。")}</small>
            </div>` : `<div class="inset">当前尚未定位所在国家（随 MVU 地点同步后自动判定六大国态并实时传导物价、盘查与街景）。</div>`}
            ${heading("主动世界线特异点状态与反同质化记录","stars","","h3")}
            <div class="mvu-card" style="border-left-color:#4a6fa5">
              ${singNow ? `<div class="mvu-grid">
                <span>活跃特异点：<b>${esc(singNow.title || "未命名异象")}</b></span>
                <span>母题与阶段：<b>${esc(singNow.motifLabel || singNow.motifShort || singNow.motif)} · 阶段 ${singNow.stage || 1}/3（渗漏 ${singNow.seepage ?? 0}%）</b></span>
                <span>锚点来源：<b>${esc(singNow.sourceLabel || singNow.sourceType)} · ${esc(singNow.anchorName || "未知")}</b></span>
                <span>关联星图分岔：<b>${singNow.linkedBranchId ? "已自动挂接闪烁分支" : "阶段 2 自动挂接"}</b></span>
              </div>` : `<div class="mvu-grid">
                <span>当前状态：<b>空闲待命（并发上限 1 条）</b></span>
                <span>触发冷却与雷达：<b>${esc(singGateRules?.cooldownRemainingDays > 0 ? `冷却剩余 ${singGateRules.cooldownRemainingDays} 游戏日（或 ${singGateRules.syncsSinceResolved || 0}/10 轮解禁）` : (singGateRules?.reason || "冷却已解禁，四轨保底待命"))}</b></span>
              </div>`}
              <small style="color:var(--soft)"><b>最近反同质化去重记录（近 6 条）：</b>${singHistRules.length ? singHistRules.map(h => `${esc(E.SINGULARITY_SOURCES?.[h.sourceType]?.shortLabel || h.sourceType)}/${esc(E.SINGULARITY_MOTIFS?.[h.motif]?.shortLabel || h.motif)}(${esc(h.anchorName || "")})`).join(" ； ") : "暂无记录（首次破冰保底已就绪）"}</small>
            </div>
            ${heading("实时运转透视（告别黑箱）","eye","","h3")}
            <div class="mvu-card" style="border-left-color:var(--gold)">
              <div class="mvu-grid">
                <span>军事与外交步频：<b>${esc(cadenceText)}${yieldNow?.ensembleDetected ? " · 群像共存正常" : ""}</b></span>
                <span>历法时钟状态：<b>${esc(clockNote)}</b></span>
                <span>下轮焦点势力：<b>${esc(pairStr)}</b></span>
                <span>当前所在国声望：<b>${resPol ? `${esc(resPol.name)} · ${esc(resPol.playerStanding || "中立旅人")} (${rep > 0 ? "+" + rep : rep})` : "未定位"}</b></span>
                <span>下一声望阶位：<b>${esc(nextTier)}</b></span>
                <span>活跃负载总览：<b>时空 ${activeAdvs.length}/2 · 偏离 ${w.divergencePct || 0}% · 暗战 ${activeConsp.length} · 先祖危机 ${tamperNow ? `阶段${tamperNow.stage || 1}(${tamperNow.erosion || 0}%)` : "无"} · 特异点 ${singNow ? `阶段${singNow.stage || 1}(${singNow.seepage || 0}%)` : "空闲"}</b></span>
              </div>
            </div>
            ${heading("主 MVU 统一账本（事件.虚海纪年）实时预览","stars","","h3")}
            <details class="advanced"><summary><span>查看主 MVU 隔离账本 · <code>stat_data.事件.虚海纪年</code>（${mvuLedger ? "已激活同步" : "当前空态 · 0 写入"}）</span>${icon("down")}</summary><div class="inset">${esc(mvuLedger ? JSON.stringify(mvuLedger, null, 2) : "（当前无活跃国态异动/声望变动/暗战/先祖因果/时空任务/世界线特异点，严格 0 写入 stat_data）")}</div></details>
            ${heading("本轮实际发给 AI 的 3 条动态数据槽全文预览（0 黑箱）","scroll","","h3")}
            <details class="advanced"><summary><span>查看自动数据槽 1 · 现世概况与法则（${(liveBundle.overview || "").length} 字）</span>${icon("down")}</summary><div class="inset">${esc(liveBundle.overview || "（当前为空，0 Token）")}</div></details>
            <details class="advanced"><summary><span>查看自动数据槽 2 · 剧情与正文表现协议（${(liveBundle.mvuPlot || "").length} 字）</span>${icon("down")}</summary><div class="inset">${esc(liveBundle.mvuPlot || "（当前无活跃叙事负载，严格 0 Token 休眠）")}</div></details>
            <details class="advanced"><summary><span>查看自动数据槽 3 · MVU 变量更新协议（${(liveBundle.mvuUpdate || "").length} 字）</span>${icon("down")}</summary><div class="inset">${esc(liveBundle.mvuUpdate || "（当前无活跃变量写入负载，严格 0 Token 休眠）")}</div></details>
            ${heading("6 卷明文硬规则典籍与 7 大专属标签速查目录（独立世界书 uid 0–5）","book","","h3")}
            <div class="inset">1. <b>[卷一·总则]优先级、生态礼让与四条绝对红线</b>（蓝灯常驻）：确立 P0 原卡法则与正文事实 &gt; P1 生态礼让与防全知 &gt; P2 宏观传导与结算的硬排序，以及防全知剧透、禁越阶空口发奖、禁越界改写原卡/群像/任务节点、纯正西幻文风 4 条绝对红线。\n2. <b>[卷二·环境]六大国态对当前正文的强制传导硬规</b>（绿灯按需）：和平稳态 / 改制新生 / 贸易禁运 / 边境摩擦 / 全面交战 / 战区戒严 6 态下，物价浮动、城防盘查、传送阵限制、公会悬赏与流亡者/难民/使节/伤兵的强制落地细则。\n3. <b>[卷三·权谋]声望六阶特权、暗战三阶段四路线与层级奖励硬表</b>（绿灯按需）：声望单楼硬上限（常规 ±3~8 / 重大 ±15~25）、6 阶机械特权与 7 日协防 / 14 日游说冷却、暗战 潜伏→发酵→引爆 四路线后果、生命层级 1~7 × 品质硬映射表。\n4. <b>[卷四·血脉]先祖因果博弈、友情护守与双向不对等态度硬规</b>（绿灯按需）：先祖篡改 3 阶段（1 细微失真禁失忆 → 2 立场撕扯拆开现世本心与家族压力 → 3 护守反噬/逆改新史/侵蚀定格），主角改写先祖四重因果连锁，及同场人物/国家台面 vs 潜台词防读心演出规则。\n5. <b>[卷五·时空]时空来客四态、历史偏离度四档、裂隙与世界线特异点硬规</b>（绿灯按需）：时空 2 席并发与 4 态递进、偏离度 4 档梯度、裂隙 1~4 阶排异与 3 日采集冷却、战线 ±20 上限；并含主动世界线特异点（7 日/10 轮冷却 + 首次破冰与 4 日递增保底 + 三源六母题反同质化 + 三阶段四结局）。\n6. <b>[卷六·美化]七大专属标签硬触发矩阵</b>（<code>depth:1</code> 蓝灯常驻）：每楼 ≤2 条、禁放代码块与折叠块，配合 7 套暖羊皮纸酒馆原生正则渲染：\n   • <code>&lt;ac_echo&gt;</code> 时空回响 · 星砂残笺\n   • <code>&lt;ac_envoy&gt;</code> 大陆公报 · 火漆简报\n   • <code>&lt;ac_front&gt;</code> 次元战线 · 前线军情\n   • <code>&lt;ac_rift&gt;</code> 位面裂隙 · 魔导观测录\n   • <code>&lt;ac_ripple&gt;</code> 因果涟漪 · 时序手记\n   • <code>&lt;ac_award&gt;</code> 纪年授勋 · 奖赏封缄\n   • <code>&lt;ac_singularity&gt;</code> 世界线特异点 · 星界分岔录</div>
          </div>`];
        }
        case "sync-logs": {
          const logs = Array.isArray(w.syncLogs) ? w.syncLogs : [];
          const badgeOf = st => st === "ok" ? `<span class="ally">成功更新</span>`
            : st === "error" ? `<span class="war">调用失败</span>`
            : st === "noop" ? `<span class="neutral">已调用·无新变局</span>`
            : `<span class="embargo">本地联动</span>`;
          return ["同步记录", `<div class="stack">
            <p>按时间查看当前聊天的连接方式和改动。</p>
            ${!sandbox() ? `<div class="toolbar">${act("sync","立即同步","sync","","btn primary")}${logs.length ? act("clear-sync-logs","清空日志","close","","btn") : ""}</div>` : ""}
            ${logs.length ? `<div class="mini-timeline">${logs.map(l => `<div class="mini-tl-item">
              <div class="row"><span class="rubric">${esc(l.time)} · ${esc(l.trigger)}${l.mode ? " · " + esc(l.mode) : ""}</span>${badgeOf(l.status)}</div>
              <b style="display:block;margin:4px 0;color:var(--ink)">${esc(l.summary)}</b>
              ${l.model ? `<small>模型：${esc(l.model)}</small>` : ""}
              ${l.detail ? `<small style="display:block;margin-top:2px;color:var(--soft)">${esc(l.detail)}</small>` : ""}
            </div>`).join("")}</div>` : `<p class="empty">暂无同步记录。可继续聊天，或点击立即同步。</p>`}
          </div>`];
        }
        case "var-bridge": {
          const mvuCount = Object.keys(ui.recentStat?.关系列表 || {}).length;
          return ["变量对齐与联动说明", `<div class="stack">
            <p>本插件的所有核心功能都与酒馆变量严格对齐，且对官方 MVU <code>stat_data</code> 坚持<strong>只读零污染</strong>。</p>
            <div class="act-list">
              <div class="act-row"><div><b>1. 官方 MVU 变量（隔离协同 · 绝不碰原卡节点）</b><small>只读 <code>世界.时间/天数</code>、<code>世界.当前地点</code>、<code>主角.登神长阶.神国</code>、<code>关系列表</code>（同步 ${mvuCount} 位角色）及 <code>事件.信号</code>；开启 MVU 同步时仅在隔离键 <code>事件.虚海纪年</code> 与 <code>事件.虚海纪年任务</code> 维护精简账本，无活跃负载时严格 0 写入。</small></div></div>
              <div class="act-row"><div><b>2. 纪年存档</b><small>动态模式把镜像放在楼层的 <code>aether_chronicle</code>。原卡数据只读。纯内存模式停止写入楼层，进度保存在本机。</small></div></div>
              <div class="act-row"><div><b>3. 世界书与正文</b><small>只管理当前主书中以 [虚海纪年仪] 开头的条目。世界任务由纪年仪自己推进，已显示的聊天正文保持原样。</small></div></div>
            </div>
          </div>`];
        }
        case "new-quest": return ["自定义创造世界剧情任务线", form("new-quest",
          `<p>输入你想在当前世界里玩的一条主线方向（如“帝国边境密使和谈”“世界树暗流调查”“推翻腐败议长”），系统会自动展开为 3 幕剧情任务线并直接注入正文驱动！</p>` +
          field("theme", "你想创造什么世界剧情主线？", "", "例如：围绕阿斯塔利亚与奥古斯提姆的暗海走私危机展开一场多方博弈…", "textarea", 'required'),
          "生成并开启这条世界任务线")];
        case "record": {
          const curDm = E.resolveChronicleDateMeta({ year: w.currentYear, dateLabel: w.currentDateLabel, dayTotal: w.currentDayTotal }, w.currentYear);
          return ["手动补记一条历史",form("record",
            `<p>平时全自动编年史会自动记录剧情；这里用于补充你想手动刻入时间轴的大事（支持精确到月与日）。</p>` +
            field("title","事件标题","","给这段历史起个名字","text",req)
            +`<div class="two">${field("year","复兴纪元年份",w.currentYear,"","number",'required min="-99999" max="99999"')}${field("month","月份（1-12，选填）",curDm.hasMonth ? curDm.month : "","如 6","number",'min="1" max="12"')}</div>`
            +field("day","日期（1-31，选填）",curDm.hasDay ? curDm.day : "","如 14","number",'min="1" max="31"')
            +field("official","发生了什么？（清晰一段话）","","简要写下经过与结果，无需再区分正史野史","textarea",'required')
            +field("folklore","造成的格局余波（选填）","","例如：街巷开始流传新政权传闻、边境商路改道等"),"记入历史编年轴")];
        }
        case "person": {
          if (!c) break;
          const ties = w.lineageEdges.filter(e => e.branchId === "main" && (e.fromId === id || e.toId === id));
          const pol = c.polityId ? byId(w.polities, c.polityId) : null;
          const hasFavor = Number.isFinite(Number(c.mvuFavor));
          const favorPct = hasFavor ? E.clamp(Math.round((Number(c.mvuFavor) + 100) / 2), 0, 100) : 50;
          const mvuBox = `<div class="mvu-card">
            <div class="row"><span class="rubric">${c.mvuSynced ? "MVU 角色变量已实时联动" : "角色基础设定档案"}</span><small>${c.present ? "当前在场" : "暂未在场"}</small></div>
            <div class="mvu-grid">
              <span>种族：<b>${esc(c.race || "未记录")}</b></span>
              <span>层级：<b>${esc([c.tier, c.level ? `Lv.${c.level}` : ""].filter(Boolean).join(" · ") || "未记录")}</b></span>
              <span>位置：<b>${esc(c.mvuLocation || pol?.name || "未知")}</b></span>
              <span>状态：<b>${esc(c.mvuMood || c.relationToPlayer || "常态")}</b></span>
            </div>
            ${hasFavor ? `<span class="stat">MVU 好感度<span class="meter"><i style="width:${favorPct}%"></i></span><span class="num">${esc(c.mvuFavor)}</span></span>` : ""}
            ${c.mvuImpression ? `<small style="color:var(--ink)"><b>TA 对你的直观印象：</b>${esc(c.mvuImpression)}</small>` : ""}
            ${c.mvuAppearance ? `<small style="color:var(--soft)"><b>外貌与特征：</b>${esc(c.mvuAppearance)}</small>` : ""}
            ${c.mvuAbilities ? `<small style="color:var(--soft)"><b>核心能力与要素：</b>${esc(c.mvuAbilities)}</small>` : ""}
            ${c.objectiveProfile ? `<small style="color:var(--soft)"><b>客观性格与底线（推演防 OOC 基准）：</b>${esc(c.objectiveProfile)}</small>` : `<small>说明：当 MVU 关系列表或世界书包含该角色的性格/立场/能力时会自动对齐并约束全部推演。</small>`}
            ${c.mvuBio && c.mvuBio !== c.objectiveProfile ? `<small style="color:var(--soft)"><b>档案详述：</b>${esc(c.mvuBio)}</small>` : ""}
          </div>`;
          return [c.name,`<div class="stack"><p>${esc([pol?.name, c.house || c.race, c.relationToPlayer].filter(Boolean).join(" · "))}</p>
            <div class="inline" style="flex-wrap:wrap;gap:6px">
              <span class="nat-pill">现属政权（国籍）：${esc(pol ? (pol.lifecycle === "fallen" ? pol.name + "（已覆灭）" : pol.name) : (c.allegianceNote || "自由身 / 未归属"))}</span>
              ${c.originPolityName ? `<span class="nat-pill">原籍渊源：${esc(c.originPolityName)}</span>` : ""}
              ${pol && c.allegianceNote ? `<span class="nat-pill">立场：${esc(c.allegianceNote)}</span>` : ""}
            </div>
            ${pol ? act("polity","查看所属政权 · " + pol.name,"crown",pol.id,"link") : ""}
            <details><summary>调整人物所属政权（国籍）与原籍${icon("down")}</summary>
              ${form("char-nationality",
                `<input type="hidden" name="charId" value="${esc(c.id)}">` +
                select("polityId","现属政权（仅列现存国家）",[["","无所属 / 自由身 / 流亡旧派"], ...living(w).map(x => [x.id, x.name])], living(w).some(x => x.id === c.polityId) ? c.polityId : "") +
                field("originPolityName","原属政权 / 来源时间线（选填）",c.originPolityName,"例如：原精灵王庭 / 过去时间线 / 未来时间线") +
                field("allegianceNote","阵营立场简注（选填）",c.allegianceNote,"例如：并入自由联邦 / 精灵王庭流亡旧派 / 中立学者"),
                "保存国籍与立场变更")}
            </details>
            ${mvuBox}
            ${pair(c.initialSetting,c.currentHistoricalTitle,"初始人设","历史称号","今日")}
            <p>${esc(c.historicalSummary || c.titleEvolution?.join(" → "))}</p>
            ${heading("百年家族血谱与跨族血脉","crown",act("jump-genealogy", E.getAllHouseGenealogies(w)[id] ? "展开完整百年血谱 ›" : "为 TA 编修百年血谱 ›", "book", id, "link"),"h3")}
            ${(() => {
              const hg = E.getAllHouseGenealogies(w)[id];
              const hLinks = E.getHouseTreeLinks(w, id);
              if (!hg && !hLinks.length) return `<small>尚未为该角色编修百年家族血谱，点右上角可一键生成数百年世系并串联其他家族血脉树。</small>`;
              return `<div class="inset">${hg ? `<b>${esc(hg.houseName)}</b>（${esc(hg.spanYears)}年 · ${esc(hg.foundedYearLabel)} · ${esc(hg.ancestralSeat)}）\n${hg.motto ? `家训：「${esc(hg.motto)}」\n` : ""}${esc(hg.overview || "")}` : ""}${hLinks.length ? `\n跨族血脉联动：${hLinks.map(l => `${l.typeLabel}→${l.targetHouseName}(${l.label})`).join("；")}` : ""}</div>`;
            })()}
            ${heading("开局前家庭历史（基于开局年份设定）","book",act("gen-family-history", c.familyHistory ? "AI 重新生成家史" : "AI 生成开局前家庭历史", "stars", id, "link"),"h3")}
            ${c.familyHistory ? `<div class="mvu-card" style="border-left-color:var(--gold)">
              <span class="rubric">开局基准：复兴 ${esc(c.familyHistory.startYear || E.getCampaignStartYear(w))} 年前</span>
              <p style="font-size:14px">${esc(c.familyHistory.summary)}</p>
              ${(c.familyHistory.milestones || []).map(m => `<small style="color:var(--soft)">• ${esc(m)}</small>`).join("")}
              ${c.familyHistory.familySecret ? `<div class="dip-secret"><b>家族隐秘 / 遗物伏笔：</b>${esc(c.familyHistory.familySecret)}</div>` : ""}
            </div>` : `<small>尚未补充此人的开局前家庭出身与成长年表。点击右上角即可按开局时间（复兴 ${esc(E.getCampaignStartYear(w))} 年前）结合人设与世界书自动生成！</small>`}
            ${act("kin","添加家族、师承、君臣或羁绊","add",id,"btn primary")}
            ${heading((c.id === "player" ? "你" : c.name) + " 眼中的众人（角色视角）","fork","","h3")}
            ${E.getCharacterPerspectiveRelations(w, id).map(r => `<div class="pov-quote" style="margin-bottom:4px">
              <div class="row" style="margin-bottom:4px">${act("person", r.otherName + " · " + r.label, "next", r.otherId, "link")}<small>${r.trust != null ? `信任 ${r.trust}` : ""}</small></div>
              <div>${esc(r.myView)}</div>
            </div>`).join("") || "<small>暂未记录该角色对其他人的视角看法。</small>"}
            ${heading("多世界线命运","rift","","h3")}
            ${altLines(w).map(line => `<div><h4>${esc(line.name)}</h4><p>${esc(line.characterFates?.[id] || "此线尚无异动。")}</p></div>`).join("") || "<p>推演平行世界后可在此查阅。</p>"}
          </div>`];
        }
        case "kin": return ["添加家族与精细羁绊",form("kin",
          select("parent","关联人物",people.length ? people.map(ch=>[ch.id,ch.name]) : [["player","主角"]],id)
          +select("relation","关系类型（14 类精细关系）",Object.entries(D.RELATIONS).filter(([k]) => k !== "bond"),"spouse")
          +field("name","姓名","","输入已有角色或新名字","text",req + ' list="knownNames"')
          +`<datalist id="knownNames">${people.map(ch=>`<option value="${esc(ch.name)}"></option>`).join("")}</datalist>`
          +field("label","具体关系称谓","","如青梅竹马、君臣效忠、灵魂契约、同宗兄妹")
          +field("house","所属家族/氏族（选填）","","如月枝氏族、铁冠军阀世家")
          +select("polity","所属国家/势力（选填）",[["","不指定"], ...living(w).map(pol => [pol.id, pol.name])], "")
          +field("title","人物身份/称号（选填）"),"写入世系")];
        case "link-house": {
          const allChars = [w.characters?.player || { id: "player", name: "你（主角）" }, ...V.rankCharacters(w).filter(x => x.id !== "player")];
          const fromId = id || ui.genCharId || "player";
          const targetOpts = allChars.filter(x => x.id !== fromId).map(x => [x.id, `${x.id === "player" ? "我的家族（主角）" : x.name}${x.house ? " · " + x.house : ""}`]);
          const linkOpts = Object.entries(E.HOUSE_LINK_TYPES).map(([k, v]) => [k, v.label]);
          return ["新增跨家族血脉树联动", form("link-house",
            select("fromHouse", "起点家族（本族家旗）", allChars.map(x => [x.id, `${x.id === "player" ? "我的家族（主角）" : x.name}${x.house ? " · " + x.house : ""}`]), fromId)
            + select("toHouse", "关联家族（分叉指向的 B 家族）", targetOpts.length ? targetOpts : [["player", "我的家族"]], targetOpts[0]?.[0] || "player")
            + select("relType", "跨族血脉/渊源类型", linkOpts, "bloodline")
            + field("fromGen", "自本族第几代分叉/联姻", "2", "例如 2（代表第 2 代）", "number")
            + field("linkLabel", "简短关系标签", "", "例如：母系同源血统 / 氏族分裂 / 联姻分枝")
            + field("linkDetail", "历史渊源说明", "", "简述两家当年如何产生血脉、联姻或分家连结（留空则自动补全）", "textarea"),
            "写入跨族血脉树")];
        }
        case "spawn-adv": {
          const [rawOrig, rawStance] = String(id || "future|hostile").split("|");
          const initOrigin = rawOrig === "past" ? "past" : "future";
          const initStance = E.TEMPORAL_STANCES[rawStance] ? rawStance : "hostile";
          const pastEvents = (w.chronicle || []).filter(e => e.year <= (w.currentYear || 488)).slice().reverse();
          const futBranches = altLines(w).filter(b => b.kind === "future");
          const titleMap = { hostile: "发起跨时代「敌对时空变量任务」", ally: "发起跨时代「友军协力变量任务」", neutral: "发起跨时代「摇摆中立变量任务」" };
          return [titleMap[initStance] || titleMap.hostile, form("spawn-adv",
            `<p>最多同时激活 2 条原卡 MVU 时空变量任务（无任务 0 占用）。跨时代人物不一定来到现世：默认从「隔空回响（信物/残图/传讯）」起步，随时可在星轨图切换观测/隔空/代理/降临形态！</p>` +
            `<div class="two">${select("origin", "来源时间方向", [["future", "来自未来时间线"], ["past", "来自过去历史节点"]], initOrigin)}${select("stance", "初始阵营立场", [["hostile", "敌对（来敌危机）"], ["ally", "友军（跨时协力）"], ["neutral", "中立（可筹码拉拢）"]], initStance)}</div>` +
            select("presenceMode", "初始互动形态（人不必非要来现世）", Object.entries(E.TEMPORAL_MODES).map(([k, v]) => [k, `${v.label} · ${v.desc}`]), "echo") +
            select("eventId", "锚定过去历史节点（选过去时生效）", pastEvents.map(e => [e.id, `${e.dateLabel} · ${e.title}`]), pastEvents.find(e => e.id === "era_inv2")?.id || pastEvents[0]?.id || "") +
            select("branchId", "锚定已有未来分支（选未来时可选）", [["", "按下方指定未来时间独立生成"], ...futBranches.map(b => [b.id, `${b.name}（${b.targetDateLabel || "复兴" + b.targetYear + "年"}）`])], futBranches[0]?.id || "") +
            `<div class="two">${field("futureYear", "来自哪一年的未来（选未来时生效）", String((w.currentYear || 488) + 15), "如 508 / 588 / 988", "number", `min="${(w.currentYear || 488) + 1}" max="99999"`)}${field("futureMonth", "未来月份（1-12，选填）", "", "如 11", "number", 'min="1" max="12"')}</div>` +
            field("futureDay", "未来日期（1-31，选填）", "", "如 9（留空自动锚定精确到天）", "number", 'min="1" max="31"') +
            select("polityId", "关联现存政权与城邦", living(w).map(x => [x.id, x.name]), living(w)[0]?.id || "") +
            field("advName", "人物姓名（选填，留空自动生成）", "", initStance === "ally" ? "例如：星轨守望者·伊芙琳" : initStance === "neutral" ? "例如：时砂鉴物师·马库斯" : "例如：苍银猎手·西尔维斯特") +
            field("customNormal", "正常历史 / 所属未来走向（选填，留空自动生成）", "", "说明未偏离的正常历史或未来走向", "textarea") +
            field("customCause", "联络 / 变异 / 逆流缘由（选填，留空自动生成）", "", "说明为何与现世产生跨时代交汇", "textarea") +
            (apiReady() ? `<label class="archive-check"><input type="checkbox" name="useAi">额外调用一次 AI 深度润色档案（默认不勾选，0 额外 API 秒出）</label>` : ""),
            "开启这条 MVU 时空变量任务")];
        }
        case "reconcile-adv": {
          const adv = (w.temporalAdversaries || []).find(a => a.id === id);
          if (!adv) break;
          return [`接纳「${adv.name}」归附现世`, form("reconcile-adv",
            `<input type="hidden" name="advId" value="${esc(adv.id)}">` +
            `<p>说服或感化这名来自${adv.origin === "past" ? "过去" : "未来"}的强敌后，可将其编入任意现存政权（保留其原时间线渊源标记），并自动撤除战局世界书条目。</p>` +
            select("polityId", "归附至哪个现存政权？", [["", "保持中立自由身（不隶属国家）"], ...living(w).map(x => [x.id, x.name])], adv.targetPolityId || "") +
            field("note", "归附经过简述（选填）", "", "例如：在阵前对质后认同了现世新秩序，同意转入协防", "textarea"),
            "确认接纳归附并入史")];
        }
        case "rewrite-ancestor": {
          const [rawCharId, rawGenIdx] = String(id || "").split("|");
          const charId = rawCharId || ui.genCharId || "player";
          const allH = E.getAllHouseGenealogies(w);
          const house = allH[charId] || null;
          const genIdx = Math.max(1, Number(rawGenIdx) || 1);
          const gen = house?.generations?.[genIdx - 1] || null;
          const ownerChar = w.characters?.[charId] || { id: charId, name: charId === "player" ? "你（主角）" : charId };
          const tamperNow = w.ancestorTamper && w.ancestorTamper.status === "active" ? w.ancestorTamper : null;
          const houseName = house?.houseName || tamperNow?.houseName || ownerChar.house || `${ownerChar.name}氏族`;
          const genLabel = gen ? `${gen.eraLabel || ("第" + genIdx + "代")} · ${gen.patriarch || "先祖"}` : (tamperNow?.generationLabel || `第 ${genIdx} 代先祖`);
          const otherChars = [w.characters?.player || { id: "player", name: "你（主角）" }, ...V.rankCharacters(w).filter(x => x.id !== "player")].filter(x => x.id !== charId);
          const linkOpts = Object.entries(E.HOUSE_LINK_TYPES || {}).map(([k, v]) => [k, v.label]);
          return [`改写此代先祖 · ${houseName}`, form("rewrite-ancestor",
            `<input type="hidden" name="charId" value="${esc(charId)}"><input type="hidden" name="genIndex" value="${genIdx}"><input type="hidden" name="houseName" value="${esc(houseName)}"><input type="hidden" name="generationLabel" value="${esc(genLabel)}">` +
            `<div class="inset"><b>目标家族与世代：</b>${esc(houseName)}（${esc(genLabel)}）${gen?.deed ? `\n<b>原史记载：</b>${esc(gen.deed)}` : ""}</div>` +
            `<small>改写该代先祖的重大抉择将立即触发四重历史蝴蝶效应：更新纹章谱系世代、向编年正史插入 <code>ancestor_shift</code> 因果节点、提升世界偏离度、同步刷新跨族血脉联结与双方双向态度，并在下幕正文触发 <code>&lt;ac_ripple&gt;</code> 因果涟漪。</small>` +
            field("newChoice", "该代先祖的新历史抉择（留空则按西幻重塑旧约生成）", "", "例如：当年毅然拒绝向旧帝国屈膝，转而与精灵议会缔结秘银互助盟约…", "textarea") +
            `<div class="two">${field("newSpouse", "新联姻对象姓名（选填）", "", "例如：月枝氏族·赛琳娜")}${field("newTitle", "先祖新历史头衔（选填）", gen?.title || "", "例如：星轨护约公爵 / 秘银长老")}</div>` +
            `<div class="two">${select("targetHouseCharId", "联动结盟 / 联姻的目标人物家族（选填）", [["", "不指定额外联动家族"], ...otherChars.map(x => [x.id, `${x.id === "player" ? "我的家族（主角）" : x.name}${x.house ? " · " + x.house : ""}`])], tamperNow?.targetCharId && tamperNow.targetCharId !== charId ? tamperNow.targetCharId : "")}${select("relationType", "跨族血脉 / 盟约类型", linkOpts.length ? linkOpts : [["marriage", "联姻亲家"], ["oath", "盟约旧谊"]], "marriage")}</div>` +
            select("allyPolityId", "新效忠国 / 阵营归属（选填）", [["", "维持原效忠政权"], ...living(w).map(x => [x.id, x.name])], ownerChar.polityId || ""),
            "确认追溯改写并触发蝴蝶效应")];
        }
        case "reset":
        case "replace":
        case "purge-all": {
          const replace = kind === "replace", purgeAll = kind === "purge-all";
          const title = replace ? "导入世界线" : purgeAll ? "彻底清空插件全部缓存" : "重置存档";
          const body = replace
            ? `导入「${esc(sheet.data.currentEraName)}」将替换当前${sandbox() ? "示范沙盒" : "聊天的纪年存档"}。酒馆聊天、原卡变量保持原样。`
            : purgeAll
              ? "将移除当前角色主书的全部 [虚海纪年仪] 条目、当前聊天的楼层镜像、主 MVU 账本节点（事件.虚海纪年 / 虚海纪年任务）、本机 localStorage 与 IndexedDB（aether_chronicle_idb_v1）中的全部纪年缓存、热更新缓存与 API 设置，并停止本实例。其他聊天的楼层与其他角色的主书不在本次范围内。请先导出需要保留的世界线。"
              : `即将清空当前${sandbox() ? "示范沙盒" : "聊天的纪年存档"}。酒馆聊天、原卡变量保持原样。`;
          return [title,`<div class="stack"><p>${body}</p>
            ${act("export","先导出备份","seed") + act("accept",replace ? "确认替换" : purgeAll ? "确认彻底清空" : "确认重置","check","","btn danger") + act("settings","取消","close")}</div>`];
        }
      }
      return ["记录已变更","<p>当前聊天中的这条记录已更新，请重新选择。</p>"];
    }

    let lastVh = -1, lastVpTop = -1, vpTimer = 0;
    function viewport() {
      const vv = win.visualViewport;
      const vh = Math.round(vv?.height || win.innerHeight || 720);
      const top = Math.round(vv?.offsetTop || 0);
      if (vh !== lastVh) { lastVh = vh; root.style.setProperty("--vh", vh + "px"); }
      if (top !== lastVpTop) { lastVpTop = top; root.style.setProperty("--viewport-top", top + "px"); }
      const narrow = win.innerWidth <= 900;
      const portrait = win.innerHeight > win.innerWidth;
      if (ui.narrow !== narrow || ui.portrait !== portrait) {
        ui.narrow = narrow;
        ui.portrait = portrait;
        if (ui.open && !ui.sheet) render();
      }
    }
    function viewportThrottled() {
      if (vpTimer) return;
      vpTimer = setTimeout(() => { vpTimer = 0; if (!disposed) viewport(); }, 80);
    }
    function updateCost() {
      const target = q("#cost"), current = receipt;
      if (!target || !receipt.packet || sandbox() || bridge.preview || bridge.bookActive()) return;
      Promise.resolve(bridge.countTokens?.(current.packet)).then(count => {
        if (disposed || receipt !== current || !target.isConnected || !Number.isFinite(count)) return;
        if (count > current.budget) {
          // 宿主使用特殊分词器时，发现超过预算立即撤下本轮正文。
          bridge.uninjectPrompts([E.PROMPT_ID]);
          appliedPacket = "";
          target.textContent = "宿主分词超限，本轮已静音";
          return;
        }
        target.textContent = `${count} / ${current.budget} Token · 酒馆计数`;
      }).catch(() => {});
    }
    function renderSheet() {
      const tray = q(".tray");
      if (!tray) return;
      for (const el of qa(".bar,main,.rail")) el.inert = !!ui.sheet;
      if (!ui.sheet) {
        tray.innerHTML = "";
        sheetOpener?.focus?.({preventScroll:true});
        return;
      }
      const [title,html] = sheetContent(world(),ui.sheet);
      tray.innerHTML = `<div class="veil"><section class="drawer" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1">
        <div class="drawer-head row"><h2 id="sheet-title">${esc(title)}</h2>${glyph("dismiss","关闭抽屉","close")}</div>
        ${html}</section></div>`;
      q(".drawer")?.focus({preventScroll:true});
      if (ui.sheet.kind === "settings") updateCost();
    }
    function finishApiEdit() {
      if (ui.sheet?.kind !== "settings") return;
      saveApiInput();
    }
    function showSheet(kind,id = "",props = {}) {
      if (!kind) finishApiEdit();
      if (!ui.sheet) sheetOpener = shadow.activeElement;
      ui.sheet = kind ? {kind,id,...props} : null;
      renderSheet();
      if (!kind && ui.open && ui.tab === "nations") {
        const hasChart = !!q(".constellation");
        if (hasChart === ui.narrow) render();
      }
    }
    function render(reset = false) {
      if (disposed) return;
      tone();
      const main = q("main"), tree = q(".tree-scroll");
      const scroll = reset ? 0 : main?.scrollTop || 0;
      const pan = reset ? 0 : tree?.scrollLeft || 0;
      if (!ui.open) {
        if (isDormantCard()) {
          root.innerHTML = "";
          renderStoryBar();
          return;
        }
        root.innerHTML = settings.showFloatingSeal || bridge.preview
          ? `<button class="launch ${ui.syncing || ui.busy ? "syncing" : ""}" data-act="open" aria-label="打开虚海纪年仪" title="${esc(ui.syncing || ui.busy || "虚海纪年仪")}">${icon("stars",34)}</button>` : "";
        renderStoryBar();
        return;
      }
      if (isDormantCard()) {
        const g = cardGate();
        root.innerHTML = `<div class="shell ${settings.safeTopOffset ? "safe-top" : ""}" role="dialog" aria-modal="true" aria-label="虚海纪年仪休眠保护">
          <header class="bar row">
            <div class="brand">${icon("stars",41)}<div><div class="brand-title"><b>虚海纪年仪</b><span class="ver-pill">已休眠</span></div><span class="rubric">CARD GUARD · 防误启动保护</span></div></div>
            <div class="bar-tools"><button type="button" class="close-pill" data-act="close">${icon("close",15)}<span>关闭</span></button></div>
          </header>
          <main style="grid-column:1 / -1"><div class="dormant-box">
            <h3>当前角色卡已自动静默休眠（0 污染 · 0 注入）</h3>
            <p>${esc(g.reason || "当前角色卡未绑定独立世界书，为防全局脚本串卡已暂停运行。")}</p>
            <small>推荐做法：将配套独立世界书《${esc(bridge.DEDICATED_BOOK || "【虚海纪年仪】动态现世书")}》仅绑定到你需要启用的角色卡（附加世界书），切到其他卡即可永远自动休眠。</small>
            <div class="toolbar">
              ${act("enable-card", "允许在当前角色卡启用", "check", "", "btn primary")}
              ${act("close", "保持休眠并关闭", "close", "", "btn")}
            </div>
          </div></main>
        </div>`;
        renderStoryBar();
        return;
      }
      const w = world();
      const page = ui.tab === "overview" ? renderOverview(w)
        : ui.tab === "nations" ? renderNations(w)
        : ui.tab === "people" ? renderPeople(w)
        : ui.tab === "rift" ? renderRift(w)
        : renderHistory(w);
      root.innerHTML = `<div class="shell ${settings.safeTopOffset ? "safe-top" : ""}" role="dialog" aria-modal="true" aria-label="虚海纪年仪">
        <header class="bar row">
          <div class="brand">${icon("stars",41)}<div><div class="brand-title"><b>虚海纪年仪</b><span class="ver-pill">v${CURRENT_VERSION}</span></div><span class="rubric">AETHER CHRONICLE · v${CURRENT_VERSION}</span></div>
            <span class="edition ${settings.mode}">${sandbox() ? "示范沙盒" : "真实存档"}</span></div>
          <div class="bar-tools">${!sandbox() && ui.tab !== "overview" ? act("sync","同步","sync") : ""}
            ${glyph("rules","规则与机制透视","scroll")}
            ${glyph("settings","设置与存档","gear")}
            <button type="button" class="close-pill" data-act="close" aria-label="关闭虚海纪年仪" title="关闭纪年仪">${icon("close",15)}<span>关闭</span></button>
          </div>
        </header>
        <nav class="rail" aria-label="纪年仪导航">${tabs.map(([id,label,shortLabel,sym]) =>
          `<button data-act="tab" data-id="${id}" ${ui.tab === id ? 'aria-current="page"' : ""}>${icon(sym,28)}<span class="rail-full">${label}</span><span class="rail-short">${shortLabel}</span></button>`).join("")}</nav>
        <main tabindex="-1"><div class="page">${storageWarning && !sandbox() ? `<p class="danger">${esc(storageWarning)}</p>` : ""}${page}</div></main>
        <div class="tray"></div>
        <div class="busy" role="status" ${ui.busy ? "" : "hidden"}>${esc(ui.busy)}</div></div>`;
      const scene = q("main");
      if (scene) scene.scrollTop = scroll;
      if (q(".tree-scroll")) q(".tree-scroll").scrollLeft = pan;
      if (ui.sheet) renderSheet();
      renderStoryBar();
    }
    function syncFloorDriftIfNeeded() {
      if (disposed || sandbox() || bridge.preview || loading || cleaning) return false;
      const curTok = bridge.floorToken?.() || "";
      if (!curTok || !live._floorToken || curTok === live._floorToken) return false;
      // 检测到楼层增删或 Swipe 切换而事件漏触发时，立刻按当前楼层回滚对齐
      clearTimeout(syncDelay); clearTimeout(autoTimer); pendingReplies.clear();
      task++; session++; busy(""); ui.cueInFlight = ""; ui.recentStat = {};
      loadWorld();
      return true;
    }
    function openPanel() {
      if (disposed || ui.open) return;
      syncFloorDriftIfNeeded();
      opener = doc.activeElement;
      ui.open = true;
      viewport();
      sound("playPageTurn");
      render();
      if (ui.open && !ui.updateChecked && settings.autoCheckUpdate !== false && settings.updateManifestUrl) {
        ui.updateChecked = true;
        E.checkPluginUpdate(settings.updateManifestUrl, CURRENT_VERSION, bridge).then(info => {
          if (disposed) return;
          ui.updateInfo = info;
          if (info.hasUpdate) {
            toast(`发现虚海纪年仪新版本 v${info.latestVersion}！可在右上角设置中一键下载更新。`);
            if (ui.open && !ui.sheet) render();
          }
        }).catch(() => {});
      }
      q("main")?.focus({preventScroll:true});
    }
    function closePanel() {
      finishApiEdit();
      ui.open = false;
      ui.sheet = null;
      render();
      opener?.focus?.({preventScroll:true});
    }
    function resetView() {
      session++; task++;
      ui.tab = "overview"; ui.sheet = null; ui.busy = ""; ui.syncing = ""; ui.branch = ""; ui.view.clear();
      ui.probed = false;
      ui.more = 10; ui.scroll = {}; ui.cueInFlight = ""; ui.pasted = ""; ui.recentStat = {};
      ui.showAllKin = false; ui.ifCharId = "__auto__"; ui.ifIdeaSalt = 0; ui.aiIfIdeas = null; ui.storyPolityFilter = "__all__"; ui.relFilterChar = "__auto__"; ui.dipFilterPolity = "__auto__"; ui.genCharId = "player"; ui.genHouseInput = ""; ui.genHintInput = "";
      genTicket = { active: false, session: 0, startedAt: 0, beforeKey: "", source: "", received: false, ended: false };
      pendingReconcile = null;
      pendingReplies.clear();
      ui.autoFailStreak = 0; ui.cooldown = 0;
      ui.lastSyncNote = "";
      ui.riftSub = "war";
      pendingSync = false;
      clearTimeout(syncDelay);
      clearTimeout(autoTimer);
      clearTimeout(probeTimer);
    }
    function switchMode(mode) {
      if (settings.mode === mode) return;
      if (bridge.preview && mode !== "sandbox") return toast("预览页仅提供示范沙盒。");
      resetView();
      settings.mode = mode;
      if (!sandbox()) return loadWorld();
      refreshPrompt(true);
      render(true);
      observeChatFolios();
      scheduleDecorateFolios();
    }
    function diagnostic(message, state = "") {
      ui.diag = message; ui.diagClass = state;
      const el = q(".diag");
      if (el) { el.textContent = message; el.className = "diag " + state; }
    }
    function busy(message, background = false) {
      ui.syncing = background ? message : "";
      ui.busy = background ? "" : message;
      const el = q(".busy");
      if (el) { el.textContent = ui.busy; el.hidden = !ui.busy; }
      syncLaunchOrb();
    }
    async function run(label, work, api = false, background = false) {
      if (ui.busy || ui.syncing) return background ? undefined : toast(ui.busy || ui.syncing);
      const id = ++task, w = world(), version = session;
      const active = () => !disposed && id === task && session === version && world() === w && (sandbox() || w.chatId === bridge.getChatId());
      const effectiveLabel = !background && api && apiReady() && !String(label || "").includes(routeLabel())
        ? `${label}（${routeLabel()}）` : label;
      busy(effectiveLabel, background);
      if (api && apiReady()) showApiNotice(`虚海纪年仪 · 正在调用 ${routeLabel()}…`, "loading");
      try { await work(active); }
      catch (err) {
        if (active()) {
          const msg = err?.message || String(err);
          if (background) {
            E.pushSyncLog(w,{status:"error",trigger:"后台追更",summary:"本批更新未写入，原档保留。可手动同步本轮。",detail:msg});
            persist(w);
            showApiNotice(`虚海纪年仪 · 后台调用 API 失败（${E.clipClean(msg, 48)}）`, "err", 12000, { retry: true });
            return;
          }
          showApiNotice(`虚海纪年仪 · API 调用失败（${E.clipClean(msg, 48)}）`, "err", 12000, { retry: true });
          if (api) diagnostic(msg,"error");
          if (!api || !q(".diag")) toast(msg);
        }
      } finally {
        if (!disposed && id === task) {
          busy("");
          if (ui.apiNoticeState === "loading") clearApiNotice();
        }
      }
    }
    async function readSmartWorldbook(extraFocus = "", scale = 1, minFloor = 0, mode = "balanced") {
      if (sandbox() || !bridge.readActiveWorldbooks) return { bookCount:0, entryCount:0, scannedCount:0, polityCount:0, matchedCount:0, chars:0, text:"" };
      const w = world();
      const rawBudget = Number(settings.worldbookBudget) || 120000;
      const baseBudget = minFloor > 0 && rawBudget >= 22000 ? Math.max(rawBudget, minFloor) : rawBudget;
      const limit = mode === "triggered"
        ? E.clamp(Math.round(Math.min(baseBudget, 120000) * scale), 8000, 160000)
        : E.clamp(Math.round(baseBudget * scale), 8000, 1000000);
      const recentTxt = bridge.getRecentChatText ? bridge.getRecentChatText(Math.max(1, Number(settings.autoSyncEvery) || 1), { maxTotal: 6000 }) : "";
      // triggered 模式按正文关键词精准触发 + 全部已知角色正常识别；balanced 模式全量读取全部角色与国家设定
      const knownCharNames = Object.values(w.characters || {}).filter(c => c && c.id !== "player" && c.name).slice(0, 100).map(c => c.name);
      const polityNames = mode === "triggered" ? [] : (w.polities || []).map(p => p.name).filter(Boolean);
      const leaderNames = mode === "triggered" ? [] : (w.polities || []).flatMap(p => (p.leaders || []).map(l => l.name)).filter(Boolean);
      const focusArr = [w.currentLocation || "", ...polityNames, ...knownCharNames, ...leaderNames, recentTxt.slice(-2400), extraFocus || ""].filter(Boolean);
      const focusText = focusArr.join(" ");
      const wb = bridge.readCharacterWorldbookCore
        ? await bridge.readCharacterWorldbookCore(focusArr, limit, mode)
        : await bridge.readActiveWorldbooks(limit, focusText);
      if (wb) {
        if (wb.text && E.extractCharacterWorldbookProfiles) E.extractCharacterWorldbookProfiles(w, wb.text);
        ui.worldbook = {
          bookCount: wb.bookCount || 0,
          entryCount: wb.entryCount || 0,
          scannedCount: wb.scannedCount || wb.entryCount || 0,
          chars: wb.chars || (wb.text || "").length
        };
      }
      return wb || { bookCount:0, entryCount:0, scannedCount:0, chars:0, text:"" };
    }

    async function probeExternalSources() {
      if (disposed || sandbox()) return;
      const version = session, target = live;
      try {
        const [wb, polWb, boundPlg] = await Promise.all([
          readSmartWorldbook(live.currentLocation || "", 1),
          bridge.readPolityWorldbookCore ? bridge.readPolityWorldbookCore() : Promise.resolve({ bookCount:0, entryCount:0, scannedCount:0, text:"" }),
          bridge.detectBoundPluginEntries ? bridge.detectBoundPluginEntries().catch(() => null) : Promise.resolve(null)
        ]);
        if (disposed || version !== session || live !== target || sandbox() || bridge.getChatId() !== target.chatId) return;
        const prevKey = ui.worldbook.entryCount;
        if (boundPlg) ui.boundPlugins = boundPlg;
        ui.worldbook = {
          bookCount: Math.max(wb?.bookCount || 0, polWb?.bookCount || 0),
          entryCount: Math.max(wb?.entryCount || 0, polWb?.entryCount || 0),
          scannedCount: Math.max(wb?.scannedCount || 0, polWb?.scannedCount || 0),
          chars: wb?.chars || (wb?.text || "").length
        };
        const polText = polWb?.text || wb?.text || "";
        if (polText) {
          const synced = E.extractPolityWorldbookProfiles(live, polText);
          if (synced.matchedCount) { persist(live); refreshPrompt(); }
        }
        const nextKey = ui.worldbook.entryCount;
        if (ui.open && !ui.sheet && firstRun(world()) && prevKey !== nextKey) render();
      } catch (_) {}
    }
    function safeSyncMvu() {
      if (disposed || cleaning || sandbox()) return Promise.resolve();
      if (loading) return loading; // loadWorld 在快照恢复完成后统一同步。
      if (waitingForMvu()) { waitForLanding(); return Promise.resolve(); }
      if (syncJob) { pendingSync = true; return syncJob; }
      syncJob = (async () => {
        do {
          pendingSync = false;
          const version = session, w = live;
          try {
            const snap = await bridge.readLatestStatData();
            if (disposed || cleaning || version !== session || w !== live || sandbox() || bridge.getChatId() !== w.chatId) continue;
            if (waitingForMvu()) { waitForLanding(); return; }
            ui.recentStat = snap.statData || {};
            const latestAiText = bridge.getLatestAiMessageText ? bridge.getLatestAiMessageText(8000) : "";
            const res = E.syncFromMvuStatData(w,ui.recentStat,snap.msgId,snap.fingerprint,latestAiText);
            if (res.changed) persist(w);
            refreshPrompt();
            renderStoryBar();
            scheduleDecorateFolios();
            if (ui.open && !ui.sheet && res.changed) render();
            if (q("#receipt")) { q("#receipt").innerHTML = previewMarkup(); updateCost(); }
          } catch (_) { /* 主连接未就绪时，仍可用世界书或近期楼层。 */ }
        } while (pendingSync && !disposed);
      })().finally(() => {
        syncJob = null;
        // 启动只做本地探测，切档后重置。延迟 650ms 错峰执行，确保打开面板 0 卡顿！
        if (!ui.probed && !disposed && !cleaning && !sandbox() && !waitingForMvu()) {
          ui.probed = true;
          clearTimeout(probeTimer);
          probeTimer = setTimeout(() => {
            if (!disposed && !cleaning && !sandbox() && !waitingForMvu()) {
              Promise.resolve(probeExternalSources()).catch(() => {});
            }
          }, 650);
        }
      });
      return syncJob;
    }
    function syncArchive(pasted = "", opts = {}) {
      const silent = Boolean(opts.silent);
      const fullRebuild = Boolean(opts.fullRebuild);
      const forceRetry = Boolean(opts.forceRetry);
      if (loading) return loading.then(() => {
        if (!disposed && !cleaning && !loading) return syncArchive(pasted, opts);
      });
      if (silent && !validReply(opts.reply)) return;
      if (!silent) clearTimeout(autoTimer);
      const label = fullRebuild ? "正在重读世界书与前情…" : (silent ? "后台追更最新正文…" : "正在自动读取史料…");
      return run(label, async active => {
        if (!sandbox()) {
          while (active() && waitingForMvu()) await new Promise(resolve => setTimeout(resolve, 300));
          if (!active()) return;
          await safeSyncMvu();
        }
        if (!active() || (silent && !validReply(opts.reply))) return;
        const w = world();
        const isInitial = fullRebuild || !w.archiveInitialized || !!pasted;
        const recentRounds = isInitial ? Math.max(16, settings.autoSyncEvery) : Math.max(settings.autoSyncEvery,opts.rounds || 0);
        const recentTextNow = sandbox() ? "" : bridge.getRecentChatText(recentRounds, { maxPerFloor: 60000, maxTotal: 350000 });
        const latestAiTextNow = sandbox() ? "" : getLatestAiRawText();
        const reply = sandbox() ? "" : bridge.latestReplyKey?.();
        // 建档可读前情，战报只能来自本战开打之后的楼层。
        const afterMessageId = w.dimensionalWar?.active ? w.dimensionalWar.afterMessageId : undefined;
        const newStory = fullRebuild || pasted || sandbox() ? "" :
          bridge.getRecentChatText(opts.rounds || (isInitial ? 1 : settings.autoSyncEvery), { afterMessageId });
        if (silent && (!recentTextNow || reply !== opts.reply || isInvalidReply(latestAiTextNow))) return;
        if (silent && !fullRebuild && !forceRetry && !pasted && isAlreadySyncedFloor(w, reply, latestAiTextNow)) {
          return;
        }
        const earlyDigest = (!sandbox() && isInitial && bridge.getChatMilestoneDigest)
          ? bridge.getChatMilestoneDigest(recentRounds, 120000) : "";
        const needPolWb = isInitial || (w.polities || []).filter(p => p.worldbookSynced).length < 6;
        const [memSummary, polWb] = sandbox()
          ? ["", { bookCount:0, entryCount:0, text:"" }]
          : await Promise.all([
              (bridge.readMemorySummaryEntries ? bridge.readMemorySummaryEntries(isInitial ? 120000 : 30000) : Promise.resolve("")).catch(() => ""),
              (needPolWb && bridge.readPolityWorldbookCore ? bridge.readPolityWorldbookCore() : Promise.resolve({ bookCount:0, entryCount:0, text:"" })).catch(() => ({ bookCount:0, entryCount:0, text:"" }))
            ]);
        // 按正文/摘要/早期楼层实际触发的关键词精准读取世界书（自动屏蔽战斗/数值/规则条目，且角色依旧 100% 正常识别！）
        const triggerCorpus = isInitial
          ? [recentTextNow.slice(-36000), memSummary.slice(0, 18000), earlyDigest.slice(0, 18000), pasted.slice(0, 12000)].filter(Boolean).join(" ")
          : [newStory || recentTextNow.slice(-6000), pasted.slice(0, 4000)].filter(Boolean).join(" ");
        const wb = sandbox()
          ? { bookCount:0, entryCount:0, text:"" }
          : await readSmartWorldbook(triggerCorpus, isInitial ? 0.75 : 0.25, 0, "triggered").catch(() => ({ bookCount:0, entryCount:0, text:"" }));
        if (!active() || (silent && !validReply(opts.reply))) return;
        if (wb) {
          ui.worldbook = {
            bookCount: Math.max(wb.bookCount || 0, polWb?.bookCount || 0),
            entryCount: Math.max(wb.entryCount || 0, polWb?.entryCount || 0),
            scannedCount: Math.max(wb.scannedCount || 0, polWb?.scannedCount || 0),
            chars: wb.chars || (wb.text || "").length
          };
          if (polWb?.text || wb.text) E.extractPolityWorldbookProfiles(w, polWb?.text || wb.text);
        }
        const combinedMemory = [memSummary, earlyDigest].filter(Boolean).join("\n\n");
        // 去重：当已直读近期正文/世界书/记忆摘要时，不再重复塞入酒馆上一轮组装前情（避免同一份内容发两遍暴涨至 500K！）
        const dedupedPromptMem = sandbox() || recentTextNow.length > 200 ? "" : String(bridge.getPromptMemory() || "").slice(0, 18000);
        const sources = E.archiveSources(
          ui.recentStat,
          recentTextNow,
          dedupedPromptMem,
          pasted,
          combinedMemory,
          wb?.text || ""
        );
        const signature = E.fastHash(JSON.stringify([isInitial ? "init" : "rt", sources, w.floorChain.at(-1)?.fp,
          ui.recentStat.世界, ui.recentStat.主角?.姓名, ui.recentStat.关系列表]));
        if (silent && !fullRebuild && !forceRetry && w.lastSourceHash === signature) {
          return;
        }
        const hasMvu = Object.keys(ui.recentStat).length > 0;
        if (!Object.values(sources).some(Boolean) && !hasMvu) {
          if (!silent) toast("暂未读到世界书或前情。可先发一轮消息，或在设置中手动补充。");
          return;
        }
        const floor = w.floorChain.at(-1);
        const cooldown = silent && ui.cooldown > 0;
        if (cooldown) ui.cooldown--;
        const yieldState = currentYield(w);
        const callRouteNow = cooldown ? "local" : E.archiveRoute(settings, sandbox() && !E.hasCustomApiConfigured(settings) ? { preview:true } : bridge);
        if (callRouteNow !== "local") {
          const modelBrief = callRouteNow === "tavern" ? "酒馆主连接" : (settings.apiModel || "独立 API");
          const stageTxt = isInitial ? "全量建档" : (silent ? "同步本楼" : "同步史料");
          showApiNotice(`虚海纪年仪 · 正在调用 ${modelBrief} ${stageTxt}…`, "loading");
          if (!silent) busy(`正在调用 ${modelBrief} ${stageTxt}…`, false);
        }
        const parsedMvuNow = E.parseDestinyTime(ui.recentStat.世界?.时间 || ui.recentStat.当前时间,
          ui.recentStat.世界?.天数 ?? ui.recentStat.天数);
        const polityGateNow = E.evaluatePolityTimeGate ? E.evaluatePolityTimeGate(w, parsedMvuNow, settings.autoPolityDrama) : null;
        const { parsed, route: usedRoute, reason, inputChars, outputChars } = await E.runAutopilotPass(w, sources, settings,
          sandbox() && !E.hasCustomApiConfigured(settings) ? { preview:true } : bridge,
          { fullRebuild, turnDrama: settings.autoTurnDrama, autoPolityDrama: settings.autoPolityDrama, parsedMvuTime: parsedMvuNow, autoWorldEvents: settings.autoWorldEvents !== false, yieldState, cooldown, recentText: recentStory(),
            canContinue: () => active() && (!silent || validReply(opts.reply)) && !waitingForMvu() });
        while (active() && waitingForMvu()) await new Promise(resolve => setTimeout(resolve, 300));
        if (!active() || (silent && !validReply(opts.reply)) || (reply && bridge.latestReplyKey?.() !== reply)) return;
        const offline = usedRoute === "local";
        if (floor !== w.floorChain.at(-1)) {
          if (!silent) toast("楼层已变化，请重新同步。");
          return;
        }
        const draft = E.deepClone(w);
        const sourceTag = pasted ? "手动补充" : (isInitial ? "世界书+前情建档" : "世界书+实时正文");
        const apply = () => {
          const mvuTime = parsedMvuNow || E.parseDestinyTime(ui.recentStat.世界?.时间 || ui.recentStat.当前时间,
            ui.recentStat.世界?.天数 ?? ui.recentStat.天数);
          const evidenceCorpus = [newStory, recentTextNow, pasted, sources.shujuku, sources.memory].filter(Boolean).join("\n");
          const result = E.applyMidgameRebuild(draft, parsed, sourceTag, !mvuTime, {
            recent: newStory, evidenceCorpus, allowRebuildSettlement: isInitial || Boolean(pasted),
            ai: !offline, turnDrama: settings.autoTurnDrama, autoPolityDrama: settings.autoPolityDrama, autoWorldEvents: settings.autoWorldEvents !== false, yieldState
          });
          draft.archiveInitialized = true;
          draft.lastSourceHash = signature;
          if (!isInitial && !pasted) {
            draft.politySyncCount = (Number(draft.politySyncCount) || 0) + 1;
            if (E.commitPolityClock && polityGateNow) {
              const didGeo = Boolean(parsed?.autonomousGeopolitics?.length || (polityGateNow.due && !offline));
              E.commitPolityClock(draft, polityGateNow, didGeo);
            }
          }
          if (reply && !pasted) {
            draft.autoProgress = { lastReply: reply, synced: reply, turns: 0 };
            syncedReplyKeys.add(`${draft.chatId}|${reply}`);
          }
          const syncedTextFp = !pasted ? normalizeReplyTextFp(latestAiTextNow) : "";
          if (syncedTextFp) {
            draft.lastSyncedTextFp = syncedTextFp;
            lastSyncedTextByChat.set(draft.chatId, syncedTextFp);
          }
          return result;
        };
        const result = (pasted || fullRebuild) ? apply() : E.trackFloorChanges(draft, apply);
        const ioStat = `读入[正文${sources.recent.length}字${sources.shujuku.length || sources.memory.length ? `/记忆摘要${sources.shujuku.length + sources.memory.length}字` : ""}/世界书${sources.worldbook.length}字${sources.pasted.length ? `/粘贴${sources.pasted.length}字` : ""}]${inputChars ? ` → 发${inputChars}字/回${outputChars}字` : ""}`;
        E.pushSyncLog(draft, {
          status: offline ? "offline" : (result.applied ? "ok" : "noop"),
          trigger: pasted ? "手动粘贴补充" : (silent ? (isInitial ? "首次自动建档" : "每回合自动更新") : "手动同步"),
          mode: sourceTag,
          model: offline ? "本地正文与变量联动" : usedRoute === "tavern" ? "酒馆主连接" : settings.apiModel,
          summary: (reason ? reason + "，转本地 · " : "") + result.summary,
          detail: `${ioStat} · ${result.applied ? `时代「${draft.currentEraName}」· 编年 ${draft.chronicle.length} 条 · 暗流 ${(draft.npcUndercurrents || []).length} 条` : "本轮无新增记录"}`
        });
        if (sandbox()) demo = draft; else live = draft;
        ui.pasted = "";
        if (!cooldown) {
          ui.autoFailStreak = reason ? ui.autoFailStreak + 1 : 0;
          if (ui.autoFailStreak >= 2) { ui.cooldown = 3; ui.autoFailStreak = 0; }
          else if (!reason) ui.cooldown = 0;
        }
        ui.lastSyncNote = `${sourceTag} · ${new Date().toTimeString().slice(0, 5)} 已同步`;
        const modelBrief = offline ? "本地联动" : (usedRoute === "tavern" ? "酒馆主连接" : (settings.apiModel || "独立 API"));
        const shortSum = String(result.summary || "").replace(/^已自动更新\s*·\s*/, "");
        if (offline && reason) {
          showApiNotice(`虚海纪年仪 · API 异常（${E.clipClean(reason, 42)}），已转本地联动`, "err", 12000, { retry: true });
        } else if (result.applied) {
          showApiNotice(`虚海纪年仪 · 本楼已记载（${modelBrief}）：${E.clipClean(shortSum, 64)}`, "ok", 4600);
        } else if (callRouteNow !== "local") {
          showApiNotice(`虚海纪年仪 · 本楼已检阅（${modelBrief}）：日常剧情，无需改写正史`, "idle", 2800);
        } else {
          clearApiNotice();
        }
        if (!silent) ui.tab = "overview";
        if (silent) {
          persist();
          refreshPrompt();
          scheduleDecorateFolios();
          if (ui.open && !ui.sheet) render();
          return;
        }
        saveChange((offline ? (reason || "本地联动") + " · " : "") + `${sourceTag}：${result.summary}`);
        scheduleDecorateFolios();
        if (!silent && q("main")) q("main").scrollTop = 0;
      }, false, silent);
    }
    function speculate(mode, hypothesis, years = 0, parentBranch = null) {
      const w = world(), event = parentBranch ? null : byId(w.chronicle,ui.sheet?.id);
      return run("正在构筑平行世界设定卷宗…",async active => {
        const base = mode === "future"
          ? E.simulateFutureLocally(w,years)
          : mode === "au"
            ? E.simulateAuWorldLocally(w, hypothesis)
            : E.simulateIfLocally(w,hypothesis,event,parentBranch);
        let branch = base, info = "已生成完整平行世界设定卷宗";
        if (apiReady()) {
          const wbText = (await readSmartWorldbook(hypothesis || event?.title || "", 0.85))?.text || "";
          const premise = parentBranch
            ? `在平行世界「${parentBranch.name}」（${parentBranch.summary}）基础上再度分叉：${hypothesis}`
            : mode === "au"
              ? `开辟底层法则完全不同的平行宇宙（AU）：${base.forkHypothesis}`
              : event ? `从「${event.title}」分叉。${event.summary || event.views?.official || ""}。${hypothesis}` : hypothesis || base.forkHypothesis;
          const prompts = E.buildIfOrFuturePrompts(w,mode === "future" ? "future" : "if",premise,base.targetYear,wbText, recentStory());
          try {
            const raw = await E.callChroniclerAI({...settings},prompts.systemPrompt,prompts.userPrompt,bridge);
            branch = E.refineBranch(w,base,E.repairAndParseJson(raw));
            info = "AI 已展开完整平行世界设定卷宗";
          } catch (_) { info = "模型未返回有效结果，已用本地引擎生成完整平行世界。"; }
        }
        if (!active()) return;
        w.branches.push(branch);
        reveal(branch,info);
      });
    }
    function reveal(branch,message) {
      ui.tab = "rift"; ui.riftSub = "branches"; ui.branch = branch.id;
      saveChange(message);
      if (q("main")) q("main").scrollTop = 0;
      sound("playRiftShimmer");
    }
    function cue(text,eventId) {
      const w = world();
      if (!w.directorCues.some(c => c.text === text)) w.directorCues.push({ id:E.uid("cue"), text, eventId, once:true });
      saveChange(sandbox() ? "已加入沙盒纸条，可在设置中预览。" : "已加入下幕纸条，按顺序逐幕发送。");
    }
    function download(branch) {
      const data = E.exportWorld(world(),branch);
      const blob = new win.Blob([JSON.stringify(data,null,2)],{type:"application/json;charset=utf-8"});
      const url = win.URL.createObjectURL(blob), a = doc.createElement("a");
      a.href = url;
      a.download = (branch ? "世界线降临种子-" + branch.name : "虚海纪年仪-" + world().currentEraName).replace(/[\\/:*?"<>|]/g,"_") + ".json";
      doc.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => win.URL.revokeObjectURL(url),1500);
    }
    function saveApiInput() {
      if (!q('[name="endpoint"]')) return;
      const url = val("endpoint");
      if (url !== settings.apiBaseUrl) settings.fetchedModels = [];
      settings.apiBaseUrl = url;
      settings.apiKey = val("key");
      settings.apiModel = val("model");
      saveSettings();
    }
    function repaintApi() {
      const block = q("#connection");
      if (block) block.innerHTML = apiFields();
    }
    function requestApi(models) {
      saveApiInput();
      const config = {...settings};
      const msg = models ? "正在拉取模型…" : "正在测试连接…";
      diagnostic(msg);
      return run(msg,async active => {
        const same = () => active() && ["apiProvider","apiBaseUrl","apiKey","apiModel"].every(k => settings[k] === config[k]);
        if (models) {
          const res = await E.fetchAvailableModels(config,bridge,message => { if (same()) diagnostic(message); });
          if (!same()) return;
          settings.fetchedModels = res.models;
          if (!res.models.includes(config.apiModel)) settings.apiModel = res.models[0];
          saveSettings();
          diagnostic(`${res.via}成功，已找到 ${res.models.length} 个模型。请选择模型并测试连通。`,"ok");
          repaintApi();
        } else {
          const reply = await E.callChroniclerAI(config,'请只回答 JSON {"ok":true}',"连通测试",bridge);
          if (!same()) return;
          if (!String(reply).trim()) throw new Error("连接已建立，但模型返回空内容。请核对模型名。");
          diagnostic("连接正常 · " + config.apiModel,"ok");
        }
      },true);
    }

    function runContinueBranchHistory(branchId, yearsSpan = 5) {
      const w = world(), b = byId(w.branches, branchId);
      if (!b) return;
      const span = E.clamp(Number(yearsSpan) || 5, 1, 30);
      return run(`正在为「${b.name}」详写后续 ${span} 年编年史…`, async active => {
        let patch = null;
        if (apiReady()) {
          try {
            const wb = await loadWorldbookContext(b.name + " " + (b.forkHypothesis || ""));
            const p = E.buildBranchContinuationPrompts(w, b, span, wb.text, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            const parsed = E.repairAndParseJson(raw);
            if (parsed && Array.isArray(parsed.events) && parsed.events.length) patch = parsed;
          } catch (_) {}
        }
        if (!active()) return;
        const usedLocal = !patch;
        if (!patch) patch = E.continueBranchHistoryLocally(w, b, span);
        const res = E.appendBranchContinuation(w, b, patch);
        if (!res) return toast("续写后续历史失败，请重试。");
        saveChange(`已为「${b.name}」续写 ${res.addedCount} 幕完整后续史（推进至 ${b.targetDateLabel}${usedLocal ? " · 本地推演" : " · AI 详史"}）`);
      }, apiReady());
    }

    function runIfIntervention(branchId, choiceText, tone = "hope") {
      const w = world(), branch = byId(w.branches, branchId);
      if (!branch || branch.prophecyState === "shattered") return;
      return run("正在推进平行世界线…", async active => {
        let patch = E.interveneBranchLocally(w, branch, choiceText, tone);
        let note = `已推进至第 ${(branch.step || 1) + 1} 幕`;
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(`${branch.name} ${choiceText}`, 0.8))?.text || "";
            const p = E.buildIfInterventionPrompts(w, branch, choiceText, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && (parsed.eventTitle || parsed.newSummary)) {
              patch = { ...patch, ...parsed };
              note = `AI 已推演至第 ${(branch.step || 1) + 1} 幕`;
            }
          } catch (_) { note += "（本地沙盘推演）"; }
        }
        if (!active()) return;
        E.applyIfIntervention(w, branch, patch, choiceText);
        ui.branch = branch.id;
        saveChange(note);
        sound("playRiftShimmer");
      });
    }
    function runEnrichKinAndPolities() {
      const w = world();
      return run("正在编修家族谱系与各国人物…", async active => {
        if (!sandbox()) await safeSyncMvu();
        if (!active()) return;
        const offline = !apiReady();
        if (offline) {
          // 离线也能自动为现有角色推理补齐所属势力与氏族名！
          let fixed = 0;
          for (const ch of Object.values(w.characters || {})) {
            if (!ch || ch.id === "player") continue;
            if (!ch.polityId) {
              const pid = E.inferPolityId(w, `${ch.currentHistoricalTitle || ""} ${ch.initialSetting || ""} ${ch.house || ""} ${ch.name}`);
              if (pid) { ch.polityId = pid; fixed++; }
            }
            if (!ch.house) {
              const h = E.inferHouseName(ch.name, `${ch.currentHistoricalTitle || ""} ${ch.initialSetting || ""}`);
              if (h) { ch.house = h; fixed++; }
            }
          }
          return saveChange(fixed ? `已在本地补全 ${fixed} 项势力与家族归属` : "当前人物归属均已就绪。");
        }
        const wb = sandbox() ? null : await readSmartWorldbook(Object.values(w.characters || {}).map(c => `${c.name} ${c.house || ""}`).join(" "), 1);
        if (!active()) return;
        const sources = { worldbook: wb?.text || "", recent: recentStory() };
        const p = E.buildFamilyAndPolityPrompts(w, sources);
        const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
        if (!active()) return;
        const parsed = E.repairAndParseJson(raw);
        if (!parsed || typeof parsed !== "object") throw new Error("编修家族未能解析出有效 JSON，请稍后重试。");
        const res = E.applyMidgameRebuild(w, parsed, "AI 自动编修家族与势力");
        saveChange(res.summary);
      });
    }
    function runWorldPoliticsTurn() {
      const w = world();
      return run("正在推演诸国新一季风云…", async active => {
        let turn = E.simulateWorldPoliticsTurnLocally(w);
        if (!turn) return toast("至少需要两个势力才可推演诸国风云。");
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(living(w).map(p => p.name).join(" "), 0.9))?.text || "";
            const p = E.buildWorldPoliticsPrompts(w, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && Array.isArray(parsed.actions) && parsed.actions.length) turn = parsed;
          } catch (_) {}
        }
        if (!active()) return;
        showSheet("politics-result", "", { turn });
      });
    }

    function runCreateWorldQuest(themeText = "") {
      const w = world();
      return run("正在反向构筑世界剧情任务线…", async active => {
        const base = E.generateWorldQuestLocally(w, themeText);
        let quest = base;
        let note = "已生成 3 幕世界剧情任务线并注入正文驱动";
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(themeText || "", 0.85))?.text || "";
            const p = E.buildWorldQuestPrompts(w, themeText, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && (parsed.title || Array.isArray(parsed.stages))) {
              quest = E.normalizeWorldQuest(w, parsed, base);
              note = `AI 已为你打造世界主线《${quest.title}》并注入正文`;
            }
          } catch (_) { note += "（已采用本地世界引擎生成）"; }
        }
        if (!active()) return;
        w.worldQuests = [quest].concat(w.worldQuests || []);
        w.archiveInitialized = true;
        ui.tab = "overview";
        saveChange(note);
        if (q("main")) q("main").scrollTop = 0;
      });
    }
    function runGenNationStory(polityId = "") {
      const w = world();
      const pid = polityId || (ui.storyPolityFilter !== "__all__" ? ui.storyPolityFilter : "");
      return run("正在谱写国家与个人故事…", async active => {
        let rawStory = E.generateNationStoryLocally(w, pid);
        if (!rawStory) return toast("暂无足够势力或人物信息。");
        let note = "已生成一篇新的家国故事并纳入动态路由";
        if (apiReady()) {
          try {
            const targetPol = byId(w.polities, pid);
            const wbText = (await readSmartWorldbook(targetPol ? `${targetPol.name} ${(targetPol.locations || []).join(" ")}` : "", 0.85))?.text || "";
            const p = E.buildNationStoryPrompts(w, pid, "", wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && parsed.title && parsed.story) { rawStory = parsed; note = `AI 已谱写家国故事《${parsed.title}》`; }
          } catch (_) {}
        }
        if (!active()) return;
        const added = E.addNationStory(w, rawStory);
        if (!added) return toast("该家国故事已存在，可切换其他国家再生成。");
        saveChange(note, ui.sheet?.kind === "polity" ? ui.sheet : null);
      });
    }
    function runAiExpandSettlements(polityId) {
      const w = world();
      const pol = byId(living(w), polityId) || (!polityId && living(w)[0]);
      if (!pol) return;
      return run(`正在深挖世界书并扩充「${pol.name}」的下辖城邦与领主…`, async active => {
        if (!apiReady()) {
          const added = E.upsertCustomSettlement(w, pol.id, {
            name: `${pol.name.slice(0, 4)}·新拓边镇`,
            kind: "地方重镇",
            lord: `${pol.leaders?.[0]?.name || "中央"}委任执政官`,
            lordTitle: "地方驻防长官",
            house: pol.leaders?.[0]?.faction || "地方贵族",
            specialty: "商路中转、行省税关与边防哨所",
            rumor: "新设税关的账册尚未移交，巡逻队正在核对过境商路。"
          });
          return saveChange(added ? `已为「${pol.name}」补充推演边镇` : "补充失败", ui.sheet?.kind === "polity" ? ui.sheet : null);
        }
        const wbText = (await readSmartWorldbook(`${pol.name} ${(pol.locations || []).join(" ")} 城市 领主 贵族 行省 城镇 村落`, 1.0))?.text || "";
        const p = E.buildPolitySettlementsPrompts(w, pol, wbText, recentStory());
        const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
        if (!active()) return;
        const parsed = E.repairAndParseJson(raw);
        if (!parsed || !Array.isArray(parsed.settlements) || !parsed.settlements.length) throw new Error("未解析出下辖城邦 JSON，请稍后重试。");
        const cnt = E.mergePolitySettlements(w, pol.id, parsed.settlements);
        saveChange(`已为「${pol.name}」扩充 ${cnt} 座下辖城邦与领主设定！`, ui.sheet?.kind === "polity" ? ui.sheet : null);
      });
    }

    function runExpandChronicleEvent(eventId) {
      const w = world();
      const ev = byId(w.chronicle, eventId);
      if (!ev) return;
      return run(`编年史官正在扩写《${ev.title.slice(0, 14)}》为长篇详史…`, async active => {
        if (!apiReady()) {
          if ((ev.summary || ev.views?.official || "").length >= 180) return toast("当前已收录详史，可在模型可用后进一步扩写。");
          const detail = E.archiveNarrative(ev);
          if (detail === ev.summary) return toast("当前已收录可用史料。");
          ev.summary = detail;
          ev.views.official = detail;
          ev.userExpanded = true;
          return saveChange("已衔接本次事件记载的余波。");
        }
        const polHint = (ev.polityIds || []).map(pid => byId(w.polities, pid)?.name).filter(Boolean).join(" ");
        const wbText = (await readSmartWorldbook(`${ev.title} ${polHint} ${ev.eraName || ""}`, 0.9))?.text || "";
        const p = E.buildExpandEventPrompts(w, ev, wbText, recentStory());
        const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
        if (!active()) return;
        const parsed = E.repairAndParseJson(raw);
        if (!parsed || !parsed.summary) throw new Error("未解析出扩写详史 JSON，请稍后重试。");
        ev.summary = E.clipClean(String(parsed.summary).trim(), 1600);
        if (parsed.loreAnchor) ev.loreAnchor = E.clipClean(String(parsed.loreAnchor).trim(), 480);
        if (parsed.aftermath) ev.aftermath = E.clipClean(String(parsed.aftermath).trim(), 560);
        if (parsed.counterfactualHint) ev.counterfactualHint = E.clipClean(String(parsed.counterfactualHint).trim(), 260);
        ev.views = { ...(ev.views || {}), official: ev.summary };
        ev.userExpanded = true;
        saveChange(`编年史官已将《${ev.title.slice(0, 14)}》扩写为长篇详史！`);
      });
    }

    function runDeepRelations() {
      const w = world();
      return run("正在细化 NPC 双向立体关系与秘密…", async active => {
        if (!apiReady()) {
          let filled = 0;
          for (const e of (w.lineageEdges || [])) {
            if (e.branchId !== "main" || e.aToB) continue;
            const ca = w.characters?.[e.fromId], cb = w.characters?.[e.toId];
            if (!ca || !cb) continue;
            e.publicFace = e.publicFace || e.label;
            e.aToB = `按「${e.label}」看待${cb.name}，暗中留意对方在当前局势下的动向`;
            e.bToA = `表面维持「${e.label}」，心底按自身立场权衡着与${ca.name}的分寸`;
            e.trust = e.trust ?? (/敌|仇/.test(e.label) ? 15 : 68);
            e.tension = e.tension ?? (/敌|仇/.test(e.label) ? 85 : 30);
            filled++;
          }
          return saveChange(filled ? `已在本地补齐 ${filled} 条双向关系` : "当前关系已记录。");
        }
        const wbText = (await readSmartWorldbook(Object.values(w.characters || {}).map(c => c.name).join(" "), 0.85))?.text || "";
        const p = E.buildDeepRelationsPrompts(w, wbText, recentStory());
        const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
        if (!active()) return;
        const parsed = E.repairAndParseJson(raw);
        if (!parsed || !Array.isArray(parsed.relations) || !parsed.relations.length) throw new Error("未解析出立体关系 JSON，请稍后重试。");
        const res = E.applyMidgameRebuild(w, { relations: parsed.relations }, "AI 细化立体关系");
        saveChange(res.summary);
      });
    }
    function runGenHouseGenealogy(charId = "player", refine = false) {
      const w = world();
      const cid = charId || ui.genCharId || "player";
      const ch = w.characters?.[cid] || { id: cid, name: cid === "player" ? "你（主角）" : cid, race: "人类" };
      const opts = {
        spanYears: ui.genSpan || 350,
        houseName: ui.genHouseInput || "",
        originHint: ui.genHintInput || "",
        race: ch.race || "",
        refine
      };
      const labelName = cid === "player" ? "主角氏族" : ch.name;
      return run(`正在为「${labelName}」${refine ? "深度细化百年血谱与跨族联姻" : `编修 ${opts.spanYears} 年家族血谱`}…`, async active => {
        let data = E.generateHouseGenealogyLocally(w, cid, opts);
        let note = `已为「${labelName}」生成 ${opts.spanYears} 年家族血谱（${data.generations.length} 代）`;
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(`${ch.name} ${ch.race || ""} ${opts.houseName || ch.house || ""} ${opts.originHint || ""}`, 0.9))?.text || "";
            const p = E.buildHouseGenealogyPrompts(w, cid, opts, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && Array.isArray(parsed.generations) && parsed.generations.length) {
              data = parsed;
              note = `AI 已为「${labelName}」${refine ? "细化" : "编修"} ${parsed.spanYears || opts.spanYears} 年血谱（${parsed.generations.length} 代${parsed.linkedHouses?.length ? ` · 联动 ${parsed.linkedHouses.length} 个家族` : ""}）`;
            }
          } catch (_) { note += "（本地引擎补全）"; }
        }
        if (!active()) return;
        E.applyHouseGenealogy(w, cid, data, opts);
        ui.genCharId = cid;
        saveChange(note);
      });
    }

    function runGenFamilyHistory(charId = "") {
      const w = world();
      const targetIds = charId ? [charId] : Object.keys(w.characters || {}).filter(id => id !== "player" && !w.characters[id]?.familyHistory).slice(0, 6);
      const finalIds = targetIds.length ? targetIds : Object.keys(w.characters || {}).filter(id => id !== "player").slice(0, 4);
      if (!finalIds.length) return toast("暂无人物可生成开局前家庭历史。");
      const startYear = E.getCampaignStartYear(w);
      return run(`正在按开局时间（复兴${startYear}年前）生成家庭历史…`, async active => {
        let histories = finalIds.map(id => {
          const h = E.generateFamilyHistoryLocally(w, id);
          return h ? { characterId: id, name: w.characters[id]?.name, ...h } : null;
        }).filter(Boolean);
        let note = `已按开局基准（复兴${startYear}年前）补全 ${histories.length} 位人物的家庭历史`;
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(finalIds.map(id => `${w.characters?.[id]?.name || ""} ${w.characters?.[id]?.race || ""}`).join(" "), 0.9))?.text || "";
            const p = E.buildFamilyHistoryPrompts(w, finalIds, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && Array.isArray(parsed.histories) && parsed.histories.length) {
              histories = parsed.histories;
              note = `AI 已按开局时间（复兴${startYear}年前）生成 ${histories.length} 位人物的家庭历史与亲属脉络`;
            }
          } catch (_) { note += "（本地规则补全）"; }
        }
        if (!active()) return;
        E.applyFamilyHistories(w, histories, startYear);
        saveChange(note, ui.sheet?.kind === "person" ? ui.sheet : null);
      });
    }

    function runNpcUndercurrents() {
      const w = world();
      return run("正在推演背着主角的 NPC 幕后暗流…", async active => {
        let items = E.simulateNpcUndercurrentsLocally(w);
        let note = "已推演新一轮人物幕后暗流";
        if (apiReady()) {
          try {
            const wbText = (await readSmartWorldbook(Object.values(w.characters || {}).map(c => c.name).join(" "), 0.8))?.text || "";
            const p = E.buildNpcUndercurrentsPrompts(w, wbText, recentStory());
            const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
            if (!active()) return;
            const parsed = E.repairAndParseJson(raw);
            if (parsed && Array.isArray(parsed.undercurrents) && parsed.undercurrents.length) {
              items = parsed.undercurrents;
              note = `AI 已推演 ${items.length} 条背着主角的幕后暗流`;
            }
          } catch (_) {}
        }
        if (!active()) return;
        const added = E.applyNpcUndercurrents(w, items);
        if (!added) return toast("至少需要 2 位角色才可推演幕后暗流。");
        saveChange(note);
      });
    }
    function runRefreshIfIdeas() {
      const w = world();
      ui.ifIdeaSalt++;
      if (!apiReady()) {
        ui.aiIfIdeas = null;
        render();
        return toast("已为你换了一批新脑洞，点任意卡片即可直接生成！");
      }
      return run("AI 正在为你构思 3 个新脑洞…", async active => {
        const charId = ui.ifCharId !== "__world__" ? ui.ifCharId : "";
        const wbText = (await readSmartWorldbook(charId ? (w.characters?.[charId]?.name || "") : "", 0.8))?.text || "";
        const p = E.buildBrainstormIfPrompts(w, charId, wbText, recentStory());
        try {
          const raw = await E.callChroniclerAI({...settings}, p.systemPrompt, p.userPrompt, bridge);
          if (!active()) return;
          const parsed = E.repairAndParseJson(raw);
          if (parsed && Array.isArray(parsed.ideas) && parsed.ideas.length) {
            ui.aiIfIdeas = { forId: ui.ifCharId, items: parsed.ideas.slice(0, 3) };
            render();
            return toast("AI 已想好 3 个新脑洞，点任意卡片直接生成！");
          }
        } catch (_) {}
        if (!active()) return;
        ui.aiIfIdeas = null;
        render();
        toast("已切换为下一组现成脑洞！");
      });
    }

    function onSubmit(ev) {
      ev.preventDefault();
      if (ui.busy || ui.syncing) return toast(ui.busy || ui.syncing);
      const w = world(), kind = ev.target.dataset.form;
      const name = val("name"), id = ui.sheet?.id;
      switch (kind) {
        case "new-quest": {
          const theme = val("theme");
          if (!theme) return toast("请填写你想创造的世界任务线主题。");
          return runCreateWorldQuest(theme);
        }
        case "if-custom": {
          const txt = ev.target.querySelector('[name="customIntervene"]')?.value?.trim();
          const bid = ev.target.dataset.branch;
          if (!txt || !bid) return;
          return runIfIntervention(bid, txt, "chaos");
        }
        case "paste":
          if (!val("paste")) return toast("请先粘贴已有前情。");
          return syncArchive(val("paste"));
        case "hypothesis":
          if (!val("hypothesis")) return toast("请写下假设，或选择一个现成假设。");
          return speculate("if",val("hypothesis"));
        case "fall-polity": {
          const successorName = val("successorName"), transfer = q('[name="transfer"]')?.checked;
          const migrateCharacters = q('[name="migrateChars"]')?.checked !== false;
          const heir = living(w).find(p => p.name === successorName && p.id !== id);
          if (successorName === byId(w.polities,id)?.name) return toast("后继国不能是本国。");
          if (transfer && !heir) return toast("移交城邦需填写另一现存国家的完整国名。");
          const old = E.markPolityFallen(w, id, { successorName, fallenNote: val("fallenNote"), transferSettlementsTo: transfer && heir.id, migrateCharacters });
          if (!old) return;
          return saveChange(old.name + "已移入已覆灭政权名录", { kind: "polity", id });
        }
        case "char-nationality": {
          const cid = val("charId");
          const updated = E.updateCharacterNationality(w, cid, {
            polityId: val("polityId"),
            originPolityName: val("originPolityName"),
            allegianceNote: val("allegianceNote")
          });
          if (!updated) return;
          return saveChange(`已更新「${updated.name}」的所属政权与原籍档案`, { kind: "person", id: cid });
        }
        case "spawn-adv": {
          const origin = val("origin") === "future" ? "future" : "past";
          const stance = val("stance") || "hostile";
          const presenceMode = val("presenceMode") || "echo";
          const opts = {
            stance,
            presenceMode,
            eventId: val("eventId"),
            branchId: val("branchId"),
            futureYear: val("futureYear") ? Number(val("futureYear")) : undefined,
            futureMonth: val("futureMonth") ? Number(val("futureMonth")) : undefined,
            futureDay: val("futureDay") ? Number(val("futureDay")) : undefined,
            polityId: val("polityId"),
            name: val("advName"),
            customNormal: val("customNormal"),
            customCause: val("customCause")
          };
          const useAi = q('[name="useAi"]')?.checked && apiReady();
          const adv = E.spawnTemporalAdversary(w, origin, opts);
          if (!adv) return toast(`当前已达时空变量任务并发上限（${E.MAX_ACTIVE_TEMPORAL_QUESTS || 2} / ${E.MAX_ACTIVE_TEMPORAL_QUESTS || 2}），请先结案其中一条再开启新任务。`);
          ui.tab = "rift"; ui.riftSub = "adversaries"; ui.selectedTemporalId = adv.id;
          const stLbl = E.TEMPORAL_STANCES[adv.stance]?.label || "敌对";
          const mdLbl = E.TEMPORAL_MODES[adv.presenceMode]?.label || "隔空回响";
          if (!useAi) return saveChange(`已开启时空变量任务「${adv.name}」（${stLbl} · ${mdLbl}）并同步至原卡 MVU`);
          return run(`正在全量读取全部角色与国家设定，深度编修「${adv.name}」…`, async active => {
            let aiOk = false, aiErr = "", wbStat = "";
            try {
              const targetPol = (w.polities || []).find(p => p.id === opts.polityId);
              const anchorEv = (w.chronicle || []).find(e => e.id === opts.eventId);
              const anchorBr = (w.branches || []).find(b => b.id === opts.branchId);
              const focusExtra = [opts.name, adv.name, targetPol?.name, anchorEv?.title, anchorBr?.name, opts.customNormal, opts.customCause].filter(Boolean).join(" ");
              // 强敌生成强制至少 120,000 字全量直读全部角色+全部国家+历史设定（若用户设了 30 万/100 万档则按更高档位读满！）
              const wb = await readSmartWorldbook(focusExtra, 1.4, 120000);
              wbStat = wb?.chars ? `已读 ${wb.entryCount || 0} 条世界书（约 ${(wb.chars / 10000).toFixed(1)} 万字）` : "未读到世界书";
              const prompts = E.buildTemporalAdversaryPrompts(w, origin, opts, "", wb?.text || "");
              const raw = await E.callChroniclerAI({...settings}, prompts.systemPrompt, prompts.userPrompt, bridge);
              const parsed = E.repairAndParseJson(raw);
              if (!active()) return;
              if (parsed) {
                E.applyTemporalAdversaryAiPatch(w, adv, parsed);
                aiOk = true;
              } else {
                aiErr = "返回内容无法解析为 JSON";
              }
            } catch (e) {
              aiErr = e?.message || "AI 请求异常";
            }
            if (!active()) return;
            saveChange(aiOk
              ? `已生成「${adv.name}」（${wbStat}，已严格按全量角色与国家设定编修）`
              : `已生成「${adv.name}」本地兜底模板（AI 编修未成功：${aiErr}；${wbStat}）`);
          }, true);
        }
        case "reconcile-adv": {
          const res = E.resolveTemporalAdversary(w, val("advId"), "reconciled", { polityId: val("polityId"), note: val("note") });
          if (!res) return;
          return saveChange(`「${res.adv.name}」已归附现世并更新国籍与世界书`);
        }
        case "polity": {
          if (!name) return toast("请填写国号。");
          if (w.polities.some(p => p.name === name && p.id !== id)) return toast("这个国号已存在。");
          const old = byId(w.polities,id);
          const rawLeaders = val("leaders");
          const parsedLeaders = rawLeaders
            ? rawLeaders.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 5).map(line => {
                const [ln, lt, lf] = line.split(/[|｜]/).map(s => s.trim());
                if (!ln) return null;
                const linked = Object.values(w.characters || {}).find(c => c.name === ln || (ln.length >= 2 && c.name.includes(ln)));
                return { name: ln, title: lt || "执政者", faction: lf || "", characterId: linked?.id || "", note: "" };
              }).filter(Boolean)
            : null;
          const info = {name, regime:val("regime"), status:val("status"), locations:val("locations"), ambientFacet:val("facet"), customLore:val("customLore")};
          if (old) {
            const before = old.name;
            const regime = info.regime || old.regime;
            const changed = before !== name || regime !== old.regime;
            const retained = parsedLeaders?.every((l,i) => l.name === old.leaders?.[i]?.name) && parsedLeaders.length === old.leaders?.length;
            E.applyChroniclerExtract(w,{
              title:before === name ? name + "改制" : before + "更名为" + name,
              officialView:`${before}改制，现称${name}，施行${regime}。${info.status}`,
              polityChanges:[{id, newName:name,newRegime:regime,newStatus:info.status, locations:info.locations,
                namingRule:`现国号为${name}，施行${regime}。`, ambientFacet: info.ambientFacet, customLore:info.customLore,
                leaders: changed && retained ? [] : parsedLeaders }]
            },"手动改制",true);
            old.summary = info.status || old.namingRule;
          } else {
            const pol = E.addCustomPolity(w,info);
            if (parsedLeaders && parsedLeaders.length) {
              pol.leaders = parsedLeaders;
              pol.leadersLocked = true;
            }
            const rec = E.applyChroniclerExtract(w,{ title:name + "立国", officialView:pol.namingRule, divergenceDelta:0 },"创立势力");
            rec.event.polityIds = [pol.id];
          }
          return saveChange(name + "已载入正史");
        }
        case "record": {
          if (!val("title") || !val("official")) return toast("请填写事件标题和发生了什么。");
          const yNum = Number(val("year"));
          const mNum = val("month") ? E.clamp(Number(val("month")), 1, 12) : undefined;
          const dNum = val("day") ? E.clamp(Number(val("day")), 1, 31) : undefined;
          const dateLabel = E.formatChronicleDateLabel(yNum, mNum, dNum);
          E.applyChroniclerExtract(w,{
            title:val("title"), year:yNum, month:mNum, day:dNum, dateLabel,
            summary:val("official"), aftermath:val("folklore"), officialView:val("official"), folkloreView:val("folklore"), divergenceDelta:0
          },"手动补记");
          return saveChange(`已按「${dateLabel}」精准记入历史编年轴`);
        }
        case "kin": {
          if (!w.characters.player) w.characters.player = { id:"player",name:"主角",initialSetting:"旅者",currentHistoricalTitle:"旅者",relationToPlayer:"本人",present:true };
          const kind = val("relation");
          const other = E.addLineage(w,val("parent"),name,kind,val("label") || D.RELATIONS[kind],val("title"));
          if (val("house")) other.house = val("house");
          if (val("polity")) other.polityId = val("polity");
          return saveChange("已写入世系",{kind:"person",id:other.id});
        }
        case "link-house": {
          const fromId = val("fromHouse"), toId = val("toHouse");
          if (!fromId || !toId || fromId === toId) return toast("请选择两个不同的家族进行血脉树联动。");
          const res = E.linkHousesBloodline(w, fromId, toId, val("relType"), Number(val("fromGen")) || 2, val("linkLabel"), val("linkDetail"));
          if (!res) return toast("写入跨族联动失败。");
          ui.genCharId = fromId;
          return saveChange(`已建立跨家族血脉联动：指向「${res.targetHouseName}」`);
        }
        case "rewrite-ancestor": {
          if (typeof E.resolveAncestorCausality !== "function") return toast("先祖因果引擎暂未就绪。");
          const charId = val("charId") || ui.genCharId || "player";
          const genIndex = Math.max(1, Number(val("genIndex")) || 1);
          const payload = {
            charId,
            generationIndex: genIndex,
            newChoice: val("newChoice"),
            newSpouse: val("newSpouse"),
            newTitle: val("newTitle"),
            allyPolityId: val("allyPolityId"),
            targetHouseCharId: val("targetHouseCharId"),
            relationType: val("relationType") || "marriage"
          };
          const res = E.resolveAncestorCausality(w, "rewrite", payload);
          if (!res || res.ok === false) return toast(res?.reason || "改写此代先祖失败，请先编修该家族血谱。");
          ui.genCharId = charId;
          ui.tab = "people";
          ui.peopleSub = "bloodline";
          return saveChange(res.summary || `已追溯改写「${val("houseName") || "氏族"}」先祖抉择，四重历史蝴蝶效应已载入正史！`);
        }
        case "set-lord": {
          const polId = val("polId"), setId = val("setId");
          const r = E.applySettlementAction(w, polId, setId, "new_lord", {
            lord: val("lord"), lordTitle: val("lordTitle"), house: val("house"), rumor: val("rumor")
          });
          if (!r) return toast("请填写新任领主姓名。");
          return saveChange(r.summary, { kind: "settlement", id: `${polId}|${setId}` });
        }
        case "new-settlement": {
          const polId = val("polId");
          if (!name || !val("lord")) return toast("请填写城邦/领地名称与领主姓名。");
          const st = E.upsertCustomSettlement(w, polId, {
            name, kind: val("kind"), lord: val("lord"), lordTitle: val("lordTitle"),
            house: val("house"), specialty: val("specialty"), rumor: val("rumor")
          });
          if (!st) return toast("写入城邦失败。");
          return saveChange(`已将「${st.name}」（领主：${st.lord}）写入版图`, { kind: "settlement", id: `${polId}|${st.id}` });
        }
        case "rumor": {
          const e = byId(w.chronicle,val("event"));
          const [type,target] = val("destination").split(":");
          const result = E.simulateRumorRefraction(w,e,type,target);
          if (!result) return toast("请选择一条史料和目标。");
          return showSheet("rumored",e.id,{result,planeId:type === "plane" ? target : ""});
        }
      }
    }

    // 后台写入串行执行。翻页、查阅档案和切换人物视角不打断托管。
    const browseActions = new Set(["close","dismiss","open","tab","settings","auto-sync","rift-sub","select-temporal","nations-sub","people-sub",
      "history-filter","history-view","history-scope","pano-fit","pano-canon","pano-dir","branch-chapter","toggle-history-order","chronicle-node","jump-branch","settlement","polity","person",
      "var-bridge","sync-logs","filter-set-polity","filter-story-polity","filter-rel-char","filter-dip-polity","kin-mode",
      "toggle-kin","jump-genealogy","select-branch","compare","flip","more"]);
    function onAction(el) {
      const action = el.dataset.act, id = el.dataset.id || "";
      const w = world(), sheet = ui.sheet;
      if ((ui.busy || ui.syncing) && !browseActions.has(action)) return toast(ui.busy || ui.syncing);
      switch (action) {
        case "open": return openPanel();
        case "rift-sub":
          ui.sheet = null; ui.tab = "rift"; ui.riftSub = id;
          return render(true);
        case "select-temporal":
          ui.selectedTemporalId = id;
          return render();
        case "temporal-interact": {
          const [figId, actKind, param] = String(id || "").split("|");
          const res = E.interactTemporalFigure(w, figId, actKind, { mode: param });
          if (!res) return;
          return saveChange(res.summary);
        }
        case "war-start": case "invade": {
          const branch = action === "invade" ? byId(w.branches,id) : null;
          const scenario = branch ? (branch.kind === "future" ? "future" : "parallel") : id;
          const war = E.startDimensionalWar(w, scenario, { branchId: branch?.id, settlementId: val("warCity"),
            recent: sandbox() ? "" : bridge.getRecentChatText?.(1), afterMessageId: sandbox() ? undefined : bridge.latestMessageId?.() });
          if (!war) return toast("已有战役，或战区与来源已失效。");
          ui.tab = "rift"; ui.riftSub = "war";
          saveChange(war.city + "进入次元战区");
          if (q("main")) q("main").scrollTop = 0;
          return;
        }
        case "war-action": {
          const r = E.advanceDimensionalWar(w, id, { branchId: val("warAlly") });
          if (!r) return toast("此战略当前不可用。");
          const war = w.dimensionalWar;
          saveChange(war.active ? war.log.at(-1) : E.warOutcomes[war.outcome]);
          if (!war.active && q("main")) q("main").scrollTop = 0;
          return;
        }
        case "friend": {
          const line = byId(w.branches, id);
          if (!line || line.prophecyState === "shattered" || (w.dimensionalWar?.active && w.dimensionalWar.branchId === id)) return;
          line.friendly = !line.friendly;
          return saveChange(line.friendly ? "已缔结跨界盟约，可在战时召唤援军" : "盟约已解除");
        }
        case "rewrite": {
          const event = E.rewritePast(w,id,el.dataset.mode,val("pastEffect"));
          if (!event) return toast("这次改写已生效，或事件尚未发生。");
          saveChange(event.title, { kind:"chronicle-node", id:event.id });
          return;
        }
        case "reverse-time": {
          const event = E.interveneFromFuture(w,id,el.dataset.mode);
          if (!event) return toast("此项逆流已生效。");
          return saveChange(event.title, { kind:"chronicle-node", id:event.id });
        }
        case "settle-time":
          if (E.settleParadox(w,id)) return saveChange("时空变迁已平息入史，现世后果保留");
          return;
        case "undo-rewrite":
          if (E.undoPastRewrite(w,id)) return saveChange("已撤销该次过去改写，恢复原史锚定");
          return;
        case "adv-fill": {
          const [advId, mode] = String(id || "").split("|");
          const adv = (w.temporalAdversaries || []).find(a => a.id === advId);
          if (!adv) return;
          const cl = E.formatAdversaryCharacterLayer(adv);
          const txt = mode === "investigate"
            ? `我留意到近来在${adv.targetCityName}一带流传的古怪风声，决定顺路向当地守军与商旅打听个究竟。`
            : mode === "fight"
              ? `我赶往${adv.targetCityName}拦截正在行动的「${cl.name}」，在正面交锋中试探对方的真实实力与企图。`
              : `我在${adv.targetCityName}拦住「${cl.name}」展开对质，并未轻信对方说辞，步步追问其真实身份与目的。`;
          if (bridge.fillChatInput?.(txt)) { closePanel(); return toast("已填入酒馆输入框，可自由修改后发送。"); }
          w.directorCues.unshift({ id: E.uid("cue"), once: true, text: txt });
          return saveChange("已将互动行动写入下幕导演纸条");
        }
        case "adv-stage": {
          const [advId, nextStage] = String(id || "").split("|");
          const adv = E.setAdversaryStage(w, advId, nextStage || "engaged");
          if (!adv) return;
          return saveChange(adv.encounterStage === "engaged"
            ? `「${adv.name}」已升为正面现身（同步至战局世界书）`
            : `「${adv.name}」已退回风声潜伏期（仅留 1 句自然风声 + 绿灯词条）`);
        }
        case "adv-reveal": {
          const [advId, slot] = String(id || "").split("|");
          const adv = E.toggleAdversaryReveal(w, advId, slot || "origin");
          if (!adv) return;
          const on = Boolean(adv.revealed?.[slot]);
          const label = slot === "weakness" ? "隐藏破绽/弱点" : "时空来历与原史";
          return saveChange(on ? `已将「${adv.name}」的${label}释出到角色层正文世界书` : `已将「${adv.name}」的${label}重新锁回观众层（正文不可见）`);
        }
        case "adv-escalate": {
          const res = E.resolveTemporalAdversary(w, id, "escalate_war");
          if (!res?.war) return toast("当前已有活跃次元战局，或无法升级。");
          ui.tab = "rift"; ui.riftSub = "war";
          return saveChange(`「${res.adv.name}」引发全面次元战局（战区：${res.war.city}）！`);
        }
        case "adv-resolve": {
          const [advId, outcome] = String(id || "").split("|");
          const res = E.resolveTemporalAdversary(w, advId, outcome || "defeated");
          if (!res) return;
          return saveChange(`时空来敌「${res.adv.name}」已落幕并自动撤出战局世界书`);
        }
        case "rules": return showSheet("rules");
        case "in-story-folio":
          settings.inStoryFolio = settings.inStoryFolio === false;
          saveSettings();
          if (settings.inStoryFolio) { observeChatFolios(); decorateChatFolios(); }
          else cleanupChatFolios();
          renderSheet();
          return toast(settings.inStoryFolio ? "已开启正文内「星轨纪年铭牌」无损美化。" : "已关闭正文内星轨纪年铭牌并清理页面装饰。");
        case "story-bar":
          settings.showStoryBar = settings.showStoryBar !== true;
          saveSettings();
          renderStoryBar();
          renderSheet();
          return toast(settings.showStoryBar ? "已开启聊天框外旧版悬浮微卡（兼容模式）。" : "已关闭聊天框外旧版悬浮微卡，已从页面移除。");
        case "polity-interact": {
          const [polId, actionKey] = String(id || "").split("|");
          if (typeof E.interactWithPolity !== "function") return toast("涉外互动引擎暂未就绪。");
          const res = E.interactWithPolity(w, polId, actionKey || "inquire");
          if (!res?.ok) return toast("无法发起该国涉外行动。");
          persist(w); refreshPrompt();
          if (res.draftText && bridge.fillChatInput?.(res.draftText)) {
            closePanel();
            return toast(`${res.summary || "已生成涉外行动线索"} · 草稿已填入输入框，可自由修改后发送。`);
          }
          render();
          return toast(res.summary || "已将涉外行动写入一次性叙事线索。");
        }
        case "plane-investigate": {
          const plane = byId(w.planes, id);
          if (!plane) return;
          const cueText = `主角决定调查「${plane.name}」在现世边缘引发的裂隙异象（当前交汇度 ${E.clamp(plane.convergencePct, 0, 100)}%，法则特征：${plane.laws?.[0] || plane.summary}），请在正文中以自然魔导观测与探索展开，并在正文末尾按协议附带 <aether_rift> 观测铭牌。`;
          w.directorCues.unshift({ id: E.uid("cue"), once: true, text: cueText });
          const draft = `我沿着魔导脉动异常的方向靠近「${plane.name}」的裂隙边缘，仔细观测周边法则排异与空间涟漪的变化。`;
          persist(w); refreshPrompt();
          if (bridge.fillChatInput?.(draft)) {
            closePanel();
            return toast(`已挂入「${plane.name}」裂隙探索线索并填入草稿，可自由修改后发送。`);
          }
          return saveChange(`已将「${plane.name}」裂隙异常调查写入下幕叙事线索`);
        }
        case "plane-enter-manual": {
          const pid = val("manualPlaneId");
          if (pid && E.enterPlane(w, pid)) return saveChange("已手动记录进入异界位面");
          return;
        }
        case "api-notices":
          settings.showApiNotices = settings.showApiNotices === false;
          if (!settings.showApiNotices) clearApiNotice();
          saveSettings();
          renderSheet();
          return toast(settings.showApiNotices ? "已开启 API 调用与本楼记载实时提示。" : "已关闭顶部 API 实时提示胶囊。");
        case "rift-listen": case "rift-step": case "rift-calm": {
          const listen = action === "rift-listen";
          const plane = byId(w.planes,id);
          const tension = action === "rift-calm" ? 0 : listen ? Math.max(25,Math.min(99,plane?.convergencePct || 0)) : (w.rift.stage + 1) * 25;
          const hint = listen && E.simulateRumorRefraction(w,w.chronicle.at(-1),"plane",id);
          const rift = E.setRiftTension(w,tension,{ planeId:id || w.rift.planeId, branchId: listen || !tension ? "" : w.rift.branchId,
            signal: hint && hint.status !== "blocked" ? hint.refractedText : "" });
          if (!rift) return toast("战时请在战区调度。");
          ui.tab = "rift"; ui.riftSub = rift.stage === 4 ? "war" : "planes";
          saveChange(D.RIFT_STAGES[rift.stage]);
          if (q("main")) q("main").scrollTop = 0;
          return;
        }
        case "plane-enter":
          if (E.enterPlane(w, id)) return saveChange("已记录出发时刻");
          return;
        case "plane-return": {
          const report = E.returnFromPlane(w,Number(val("tripDays")));
          if (report) return saveChange(report.summary);
          return;
        }
        case "gap-dismiss": w.lastTimeGap = null; return saveChange("时差已阅");
        case "close": return closePanel();
        case "dismiss": return showSheet(null);
        case "tab": {
          ui.scroll[ui.tab] = q("main")?.scrollTop || 0;
          ui.tab = id;
          render(true);
          if (q("main")) q("main").scrollTop = ui.scroll[id] || 0;
          sound("playPageTurn");
          return;
        }
        case "nations-sub":
          ui.nationsSub = id || "overview";
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          sound("playPageTurn");
          return;
        case "people-sub":
          ui.peopleSub = id || "pov";
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          sound("playPageTurn");
          return;
        case "history-filter":
          ui.historyFilter = id || "all";
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          return;
        case "history-view":
          if (id === "pano") { ui.historyView = "pano"; }
          else if (id === "compact") { ui.historyView = "tree"; ui.historyCompact = true; }
          else if (id === "tree") { ui.historyView = "tree"; ui.historyCompact = false; }
          else { ui.historyView = "list"; }
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          sound("playPageTurn");
          return;
        case "pano-fit":
          ui.panoFit = !ui.panoFit;
          return render();
        case "pano-dir": {
          const curAuto = (ui.narrow || win.innerHeight > win.innerWidth) ? "vertical" : "horizontal";
          const cur = ui.panoDir === "auto" ? curAuto : ui.panoDir;
          ui.panoDir = cur === "vertical" ? "horizontal" : "vertical";
          return render();
        }
        case "pano-canon":
          ui.panoAllCanon = !ui.panoAllCanon;
          return render();
        case "branch-chapter":
          return showSheet("branch-chapter", id);
        case "strict-book":
          settings.strictBookOnly = !settings.strictBookOnly;
          saveSettings();
          if (isDormantCard()) {
            bridge.suspendBook?.();
            bridge.purgeAllPluginInjections?.();
            ui.sheet = null;
            render(true);
            return toast("已开启严格独立世界书锁，当前卡未绑定独立世界书，已自动休眠。");
          }
          refreshPrompt(true);
          renderSheet();
          return;
        case "enable-card":
          if (settings.strictBookOnly) {
            settings.strictBookOnly = false;
            saveSettings();
          }
          bridge.allowCurrentCard?.(true);
          loadWorld();
          return toast("已允许在当前角色卡启用虚海纪年仪。");
        case "history-scope":
          ui.tab = "history";
          ui.historyScope = id || "main";
          ui.sheet = null;
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          sound("playPageTurn");
          return;
        case "if-continue": {
          const [bid, spanStr] = String(id || "").split("|");
          return runContinueBranchHistory(bid, Number(spanStr) || 5);
        }
        case "chronicle-node": return showSheet("chronicle-node", id);
        case "jump-branch":
          ui.tab = "rift"; ui.riftSub = "branches";
          ui.branch = id;
          ui.sheet = null;
          render(true);
          if (q("main")) q("main").scrollTop = 0;
          sound("playPageTurn");
          return;
        case "settlement": return showSheet("settlement", id);
        case "new-settlement": return showSheet("new-settlement", id);
        case "filter-set-polity":
          ui.settlementPolityFilter = id || "__all__";
          return render();
        case "ai-settlements": return runAiExpandSettlements(id);
        case "set-act": {
          const [polId, setId, actKind] = String(id || "").split("|");
          const r = E.applySettlementAction(w, polId, setId, actKind);
          if (!r) return;
          return saveChange(r.summary, ui.sheet?.kind === "settlement" ? ui.sheet : null);
        }
        case "expand-event": return runExpandChronicleEvent(id);
        case "safe-top":
          settings.safeTopOffset = !settings.safeTopOffset;
          q(".shell")?.classList.toggle("safe-top", Boolean(settings.safeTopOffset));
          break;
        case "restore-polity":
          if (E.restorePolityActive(w, id)) return saveChange("已复国，现任领导人可在改制页填写。", { kind:"polity", id });
          return;
        case "fall-polity": case "spawn-adv": case "reconcile-adv":
        case "settings": case "polity": case "edit": case "create": case "person": case "kin":
        case "if": case "future": case "seep": case "rumor": case "record": case "reset": case "purge-all":
        case "var-bridge": case "new-quest": case "sync-logs":
          return showSheet(action,id);
        case "clear-sync-logs":
          w.syncLogs = [];
          return saveChange("已清空 API 更新记录", { kind: "sync-logs" });
        case "gen-quest": return runCreateWorldQuest();
        case "quest-advance": {
          const r = E.advanceWorldQuestStage(w, id);
          if (!r) return;
          return saveChange(r.completed ? `《${r.quest.title}》已圆满完结并载入历史编年！` : `主线推进至「${r.stageTitle}」，新目标已注入正文！`);
        }
        case "quest-finish": {
          const r = E.completeWorldQuestIntoHistory(w, id);
          if (!r) return;
          return saveChange(`《${r.quest.title}》已完结并载入历史编年！`);
        }
        case "quest-del": {
          w.worldQuests = (w.worldQuests || []).filter(q => q.id !== id);
          return saveChange("已移除该世界剧情任务线");
        }
        case "if-pick-char":
          ui.ifCharId = id || "__world__";
          ui.aiIfIdeas = null;
          return render();
        case "if-refresh-ideas": return runRefreshIfIdeas();
        case "if-run-idea": {
          const curChar = ui.ifCharId !== "__world__" ? w.characters?.[ui.ifCharId] : null;
          const list = (ui.aiIfIdeas && ui.aiIfIdeas.forId === ui.ifCharId && ui.aiIfIdeas.items?.length)
            ? ui.aiIfIdeas.items
            : (curChar ? E.generateCharacterIfIdeas(w, curChar.id, ui.ifIdeaSalt) : E.generateWorldIfIdeas(w, ui.ifIdeaSalt));
          const idea = list[Number(id)];
          if (!idea) return;
          return speculate(idea.mode === "future" ? "future" : "if", idea.hypothesis, idea.years || 10);
        }
        case "if-random": {
          const idea = E.pickRandomIfIdea(w);
          return speculate(idea.mode === "future" ? "future" : "if", idea.hypothesis, idea.years || 10);
        }
        case "if-seep-toggle": {
          const line = byId(w.branches, id);
          if (!line) return;
          const turnOn = !line.seepageLevel || line.seepageLevel === "off";
          if (line.prophecyState === "shattered" || !E.setRiftTension(w,turnOn ? 25 : 0,{planeId:"void_sea",branchId:turnOn ? id : ""})) return toast("战时或破碎预言不可切换传闻。");
          return saveChange(turnOn ? `已开启：下幕正文会自然飘过「${line.name}」的传闻与梦境` : "已关闭此线的正文传闻");
        }
        case "if-delete": {
          if (w.dimensionalWar?.active && w.dimensionalWar.branchId === id) return toast("当前入侵来源须保留到战后。");
          if (w.rift.branchId === id) E.setRiftTension(w,0,{branchId:""});
          w.branches = (w.branches || []).filter(b => b.id !== id);
          if (ui.branch === id) ui.branch = "";
          return saveChange("已删除该平行世界（不影响真实存档）");
        }
        case "if-au-preset": return speculate("au", id);
        case "if-fork-branch": {
          const parentB = byId(w.branches, id);
          if (!parentB) return;
          return speculate("if", `若在「${parentB.name}」的局势下再次出现戏剧反转`, 0, parentB);
        }
        case "filter-story-polity":
          ui.storyPolityFilter = id || "__all__";
          return render();
        case "filter-rel-char":
          ui.relFilterChar = id || "__all__";
          return render();
        case "filter-dip-polity":
          ui.dipFilterPolity = id || "__auto__";
          return render();
        case "select-gen-char":
          ui.genCharId = id || "player";
          ui.genHouseInput = "";
          ui.genHintInput = "";
          return render();
        case "select-gen-span":
          ui.genSpan = Number(id) || 350;
          return render();
        case "gen-house-bloodline": return runGenHouseGenealogy(id || ui.genCharId, false);
        case "refine-house-bloodline": return runGenHouseGenealogy(id || ui.genCharId, true);
        case "open-link-house": return showSheet("link-house", id || ui.genCharId || "player");
        case "ancestor-open-rewrite": return showSheet("rewrite-ancestor", id || `${ui.genCharId || "player"}|1`);
        case "ancestor-trigger": {
          if (typeof E.triggerAncestorTamper !== "function") return toast("先祖因果引擎暂未就绪。");
          const res = E.triggerAncestorTamper(w, { force: true, targetCharId: id && id !== "player" ? id : undefined });
          if (!res) return toast("未能触发先祖篡改危机（当前可能已有活跃危机或缺少可牵连人物）。");
          ui.tab = "people";
          ui.peopleSub = "bloodline";
          saveChange(`先祖因果干涉警报已触发：「${res.houseName || "涉事氏族"}」出现细微历史失真！`);
          const mainEl = q("main");
          if (mainEl) {
            if (typeof mainEl.scrollTo === "function") mainEl.scrollTo(0, 0);
            else mainEl.scrollTop = 0;
          }
          return;
        }
        case "ancestor-defend": {
          if (typeof E.resolveAncestorCausality !== "function") return toast("先祖因果引擎暂未就绪。");
          const prevTamper = w.ancestorTamper ? { ...w.ancestorTamper } : null;
          const res = E.resolveAncestorCausality(w, "defend");
          if (!res || res.ok === false) return toast(res?.reason || "当前没有活跃的先祖因果危机。");
          persist(w); refreshPrompt();
          const draft = res.draftText || `我取出现世并肩时留下的信物，沉声与${prevTamper?.targetCharName || "同伴"}核对起过往的共同经历，以现世真实羁绊护守「${prevTamper?.houseName || "家族"}」纹章不被扭曲的旧史动摇。`;
          if (draft && bridge.fillChatInput?.(draft)) {
            closePanel();
            return toast(`${res.summary || "已护守纹章稳住羁绊"} · 自然正文草稿已填入输入框，可自由修改后发送。`);
          }
          return saveChange(res.summary || "已护守纹章并稳住现世羁绊，篡改企图已被击退！");
        }
        case "ancestor-advance": {
          if (typeof E.resolveAncestorCausality !== "function") return toast("先祖因果引擎暂未就绪。");
          const res = E.resolveAncestorCausality(w, "advance", { delta: 25 });
          if (!res || res.ok === false) return toast(res?.reason || "当前没有活跃的先祖因果危机。");
          return saveChange(res.summary || `先祖因果侵蚀度已推进至 ${w.ancestorTamper?.erosion ?? 0}%`);
        }
        case "ancestor-solidify": {
          if (typeof E.resolveAncestorCausality !== "function") return toast("先祖因果引擎暂未就绪。");
          const res = E.resolveAncestorCausality(w, "solidify");
          if (!res || res.ok === false) return toast(res?.reason || "当前没有活跃的先祖因果危机。");
          return saveChange(res.summary || "新史已定格载入编年，现世亲历的羁绊本心仍获保留。");
        }
        case "singularity-trigger": {
          if (typeof E.triggerWorldlineSingularity !== "function") return toast("世界线特异点引擎暂未就绪。");
          const srcArg = id && id !== "auto" ? id : undefined;
          const res = E.triggerWorldlineSingularity(w, { sourceType: srcArg, force: true });
          if (!res) return toast("未能结晶世界线特异点（可能已有活跃特异点，请先处置）。");
          ui.tab = "rift";
          ui.riftSub = "branches";
          saveChange(`世界线特异点已结晶：「${res.title || "星界分岔"}」（${res.motifLabel || res.motifShort || "异象"} · 锚点：${res.anchorName || "当前城邦"}）`);
          const mainEl = q("main");
          if (mainEl) {
            if (typeof mainEl.scrollTo === "function") mainEl.scrollTo(0, 0);
            else mainEl.scrollTop = 0;
          }
          return;
        }
        case "singularity-advance":
        case "singularity-shatter":
        case "singularity-absorb":
        case "singularity-extend": {
          if (typeof E.resolveWorldlineSingularity !== "function") return toast("世界线特异点引擎暂未就绪。");
          const actKey = String(action || "").replace("singularity-", "");
          const prevSing = w.activeSingularity ? { ...w.activeSingularity } : null;
          const res = E.resolveWorldlineSingularity(w, actKey);
          if (!res || res.ok === false) return toast(res?.reason || "当前没有活跃的世界线特异点。");
          if (res.branch?.id) ui.branch = res.branch.id;
          else if (res.linkedBranch?.id) ui.branch = res.linkedBranch.id;
          const fallbackDrafts = {
            advance: `我循着「${prevSing?.anchorName || "此地"}」周围残留的星界微澜展开实地查证，细心核对起「${prevSing?.title || "异常星象"}」在现世留下的蛛丝马迹。`,
            shatter: `我以现世确凿实证与沉稳意志直面「${prevSing?.title || "星界重影"}」，当场击碎围绕「${prevSing?.anchorName || "此地"}」蔓延的异常渗漏，稳住正史秩序。`,
            absorb: `我趁旁人尚未察觉「${prevSing?.title || "异界微光"}」的真正去向，顺势循着「${prevSing?.anchorName || "此地"}」的线索抢先截胡吸纳这份分岔遗泽。`,
            extend: `我没有急于抹除围绕「${prevSing?.anchorName || "此地"}」浮现的「${prevSing?.title || "星界分岔"}」，而是以法环星盘将其轨迹完整记录下来，收编入常驻观测星图。`
          };
          const draft = res.draftText || fallbackDrafts[actKey] || "";
          const filled = Boolean(draft && bridge.fillChatInput?.(draft));
          return saveChange((res.summary || "已完成世界线特异点互动。") + (filled ? " · 自然正文草稿已填入输入框（可修改后发送）。" : ""));
        }
        case "jump-genealogy":
          ui.genCharId = id || "player";
          ui.tab = "people";
          ui.peopleSub = "bloodline";
          ui.sheet = null;
          return render(true);
        case "cue-house": {
          const hg = E.getAllHouseGenealogies(w)[id || ui.genCharId];
          if (!hg) return;
          const links = E.getHouseTreeLinks(w, id || ui.genCharId).slice(0, 2).map(l => `${l.typeLabel}「${l.targetHouseName}」`).join("、");
          w.directorCues.push({ id: E.uid("cue"), text: `请在下一轮剧情中自然带出一句与「${hg.houseName}」（祖地${hg.ancestralSeat}${hg.motto ? "，家训：" + hg.motto : ""}${links ? "，跨族血脉关联：" + links : ""}）相关的往事、信物或旁人议论。`, createdAt: Date.now() });
          return saveChange(`已放好「${hg.houseName}」的纸条，下幕剧情将自然提起`);
        }
        case "gen-nation-story": return runGenNationStory(id);
        case "gen-family-history": return runGenFamilyHistory(id);
        case "deep-relations": return runDeepRelations();
        case "npc-undercurrents": return runNpcUndercurrents();
        case "expose-undercurrent": {
          const u = E.exposeUndercurrentToStory(w, id);
          if (!u) return;
          return saveChange(`已安排「${u.title}」在下幕正文自然露出蛛丝马迹！`);
        }
        case "sync-on-mvu-only": settings.syncOnMvuOnly = settings.syncOnMvuOnly === false; break;
        case "auto-drama": settings.autoTurnDrama = !settings.autoTurnDrama; break;
        case "auto-world-events": settings.autoWorldEvents = settings.autoWorldEvents === false; break;
        case "ecosystem-yield": settings.ecosystemYield = settings.ecosystemYield === false; renderStoryBar(); break;
        case "mvu-quest-sync": settings.mvuQuestSync = settings.mvuQuestSync === false; break;
        case "auto-update": settings.autoCheckUpdate = settings.autoCheckUpdate === false; break;
        case "check-update": {
          const url = val("updateUrl") || settings.updateManifestUrl || "";
          settings.updateManifestUrl = url;
          saveSettings();
          return run("正在并行测速检查云端最新版本…", async active => {
            const info = await E.checkPluginUpdate(url, CURRENT_VERSION, bridge);
            if (!active()) return;
            ui.updateInfo = info;
            renderSheet();
            toast(info.hasUpdate ? `发现新版本 v${info.latestVersion}（${info.via || "云端"}）！点「立即原地热更新」即可秒升。` : `当前已是最新版本 v${CURRENT_VERSION}（${info.via || "已核对"}）。`);
          });
        }
        case "hot-reload": {
          const rawUrl = (val("updateUrl") || settings.updateManifestUrl || "").trim();
          settings.updateManifestUrl = rawUrl;
          saveSettings();
          // 自动清除旧版可能残留的死锁版本 URL（防永远卡在 v3.7.0！）
          try {
            const prevLock = win.localStorage.getItem("aether_chronicle_loader_url") || "";
            if (/oju706\/aether-chronicle|jsdelivr\.net|aether-chronicle-latest\.js/i.test(prevLock)) {
              win.localStorage.removeItem("aether_chronicle_loader_url");
            }
          } catch (_) {}
          return run("正在多节点并行拉取最新版并原地热更新…", async active => {
            let candidates = [];
            let targetVer = "";
            const isDirectJs = /\.js(?:$|\?)/i.test(rawUrl);
            if (isDirectJs) {
              candidates = [rawUrl];
              if (!/oju706\/aether-chronicle/i.test(rawUrl)) {
                try { win.localStorage.setItem("aether_chronicle_loader_url", rawUrl); } catch (_) {}
              }
            } else {
              const info = await E.checkPluginUpdate(rawUrl, CURRENT_VERSION, bridge);
              if (!active()) return;
              ui.updateInfo = info;
              targetVer = info.tag || ("v" + info.latestVersion);
              candidates = Array.isArray(info.cdnUrls) && info.cdnUrls.length ? info.cdnUrls : [info.scriptUrl].filter(Boolean);
            }
            if (!candidates.length) throw new Error("未解析出可用的远程脚本地址。");

            const fetchOne = async (u) => {
              const bust = u + (u.includes("?") ? "&" : "?") + "_t=" + Date.now();
              try {
                const res = await (bridge.hostFetch ? bridge.hostFetch(bust, { cache: "no-store" }) : fetch(bust, { cache: "no-store" }));
                if (!res.ok) throw new Error("HTTP " + res.status);
                return await res.text();
              } catch (err) {
                if (!bridge.isInSillyTavern?.()) throw err;
                const res = await bridge.hostFetch("/proxy/" + encodeURIComponent(bust), { headers: bridge.getStRequestHeaders?.() || {} });
                if (!res.ok) throw new Error("代理 HTTP " + res.status);
                return await res.text();
              }
            };

            let updated = false, lastErr = "";
            // 通道 1：四节点容灾 fetch + 在酒馆助手脚本 iframe 原生作用域执行（同时写入本地离线缓存）
            for (const u of candidates) {
              try {
                const code = await fetchOne(u);
                if (!active()) return;
                if (!code || !code.includes("AETHER_UI_MODULE")) throw new Error("脚本校验未通过");
                await idbSet("aether_chronicle_loader_cache", code);
                try {
                  win.localStorage.removeItem("aether_chronicle_loader_cache");
                  if (targetVer) win.localStorage.setItem("aether_chronicle_loader_ver", targetVer);
                } catch (_) {}
                if (typeof bridge.execInScriptScope === "function") bridge.execInScriptScope(code);
                else (new Function(code))();
                updated = true;
                break;
              } catch (err) {
                lastErr = err?.message || "节点失败";
              }
            }
            // 通道 2（终极抗 CORS / 抗 CSP 兜底）：直接在酒馆助手 iframe 内注入 <script src="..."> 加载
            if (!updated && typeof bridge.loadScriptTagInIframe === "function") {
              for (const u of candidates.filter(x => /jsdelivr\.net/i.test(x))) {
                try {
                  await bridge.loadScriptTagInIframe(u, 9000);
                  if (targetVer) {
                    try { win.localStorage.setItem("aether_chronicle_loader_ver", targetVer); } catch (_) {}
                  }
                  updated = true;
                  break;
                } catch (err) {
                  lastErr = err?.message || "脚本标签失败";
                }
              }
            }
            if (!updated) throw new Error(`全部云端节点均未拉取成功（${lastErr}），请检查网络或下载离线包。`);
            setTimeout(() => {
              try { win.__aetherChronicleOpen?.(); } catch (_) {}
            }, 150);
          });
        }
        case "download-update": {
          if (!id) return;
          try { win.open(id, "_blank", "noopener,noreferrer"); } catch (_) {}
          return toast("已打开最新版脚本下载链接，下载后在酒馆助手导入覆盖即可（API 配置与存档自动保留）。");
        }
        case "toggle-history-order":
          ui.historyOrder = ui.historyOrder === "desc" ? "asc" : "desc";
          return render();
        case "sync-polity-wb": {
          if (sandbox() || (!bridge.readPolityWorldbookCore && !bridge.readActiveWorldbooks)) return toast("示范沙盒已内置全部 10 大势力原典设定；真实存档中点击可从酒馆世界书全量扫描补全。");
          return run("正在全量扫描世界书全部政权设定与真实领导人…", async active => {
            const wb = bridge.readPolityWorldbookCore ? await bridge.readPolityWorldbookCore() : await bridge.readActiveWorldbooks(24000);
            if (!active()) return;
            const res = E.extractPolityWorldbookProfiles(w, wb?.text || "");
            saveChange(res.matchedCount ? `已从世界书精准同步 ${res.matchedCount} 个政权的原典设定${res.leaderUpdatedCount ? `（同步 ${res.leaderUpdatedCount} 国真实领导人）` : ""}！` : "当前世界书中未找到匹配的政权词条。", ui.sheet?.kind === "polity" ? ui.sheet : null);
          });
        }
        case "sync": return syncArchive();
        case "rebuild": return syncArchive("", { fullRebuild: true });
        case "enrich-kin": return runEnrichKinAndPolities();
        case "politics-turn": return runWorldPoliticsTurn();
        case "adopt-politics": {
          if (sheet?.kind !== "politics-result" || !sheet.turn) return;
          if (!E.applyWorldPoliticsTurn(w, sheet.turn)) return toast("本轮没有涉及现存国家的有效变动。");
          return saveChange("诸国风云已写入正史并联动正文注入");
        }
        case "if-intervene": {
          const [bid, idxStr] = id.split("|");
          const br = byId(w.branches, bid);
          const iv = br?.interventions?.[Number(idxStr)];
          if (!br || !iv) return;
          return runIfIntervention(bid, iv.title, iv.tone || "hope");
        }
        case "if-salvage": {
          const [bid, rid] = id.split("|");
          const rel = E.salvageBranchRelic(w, bid, rid);
          if (!rel) return toast("这件异物已打捞，或来源世界线已失效。");
          return saveChange(`已打捞【${rel.name}】进下幕主世界正文！`);
        }
        case "if-converge": {
          const [bid, pid] = id.split("|");
          const pol = E.convergeBranchPolity(w, bid, pid);
          if (!pol) return;
          return saveChange(`已将异线「${pol.name}」格局收束进现世正史！`);
        }
        case "kin-mode": {
          const currentlyVertical = ui.kinView === "tree" || (ui.kinView === "auto" && ui.narrow);
          ui.kinView = currentlyVertical ? "svg" : "tree";
          return render();
        }
        case "toggle-kin": ui.showAllKin = !ui.showAllKin; return render();
        case "auto-sync":
          settings.autoRealtimeSync = !settings.autoRealtimeSync;
          if (!settings.autoRealtimeSync) {
            clearTimeout(syncDelay); clearTimeout(autoTimer); pendingReplies.clear();
            live.autoProgress.turns = 0;
            if (!sandbox()) persist(live);
          }
          ui.cooldown = 0; ui.autoFailStreak = 0;
          saveSettings();
          render();
          return;
        case "char-entries": settings.enableCharEntries = !settings.enableCharEntries; break;
        case "clear-book": return changePromptMode("inject");
        case "budget-preset":
          settings.tokenBudget = Math.trunc(E.clamp(Number(id), 0, E.MAX_TOKEN_BUDGET || 12000));
          break;
        case "purge-legacy": {
          const res = E.purgeLegacyCache(win.localStorage, { keepApi: true, clearCurrentChats: false });
          trimLocalStorageChats(live.chatId);
          renderSheet();
          return toast(res.removedCount ? `已释放 ${res.removedCount} 项冗余缓存（腾出约 ${Math.max(1, Math.round((res.freedBytes || 0) / 1024))} KB localStorage），当前聊天与设置已保留。` : "当前 localStorage 已最精简，无需清理。");
        }
        case "custom":
          settings.apiProvider = "custom";
          saveSettings();
          return showSheet("settings");
        case "diplomacy": {
          const r = E.applyDiplomacyAction(w,sheet.id,val("target"),id);
          if (!r) return toast("请选择另一个势力。");
          w.archiveInitialized = true;
          return saveChange(r.summary);
        }
        case "conflict": {
          const result = E.simulateFactionConflictLocally(w,sheet.id,val("target"));
          if (!result) return toast("请选择另一个势力。");
          return showSheet("conflict",id,{result});
        }
        case "adopt": case "alternate": {
          const r = E.settleConflict(w,sheet.result,action === "alternate");
          return action === "adopt" ? saveChange("冲突结果已写入正史") : reveal(r,"已另存为 IF 平行世界");
        }
        case "fork": return showSheet("if",id);
        case "quick": return speculate("if",D.HYPOTHESES[Number(id)]);
        case "years": return speculate("future","",Number(id));
        case "select-branch":
          ui.branch = id;
          return render();
        case "compare": {
          const y = el.getBoundingClientRect().top;
          ui.branch = ui.branch === id ? null : id;
          render();
          const button = qa('[data-act="compare"]').find(btn => btn.dataset.id === id);
          if (button && q("main")) q("main").scrollTop += button.getBoundingClientRect().top - y;
          return;
        }
        case "level": {
          const line = byId(w.branches,sheet.id);
          if (!line || line.prophecyState === "shattered") return;
          if (!E.setRiftTension(w,["off","whisper","relic","visitor"].indexOf(id)*25,
            {planeId:"void_sea",branchId:id === "off" ? "" : line.id})) return toast("战时不能切换裂隙来源。");
          return saveChange(id === "off" ? "此线渗漏已关闭" : "下幕渗漏 · " + D.SEEPAGE[id]);
        }
        case "shatter": {
          const b = byId(w.branches,id);
          if (!b || b.prophecyState === "shattered") return;
          const rect = el.getBoundingClientRect();
          if (w.rift.branchId === id && !w.dimensionalWar?.active) E.setRiftTension(w,0,{branchId:""});
          b.prophecyState = "shattered"; b.seepageLevel = "off";
          persist(); refreshPrompt(); render();
          sound("playProphecyShatter");
          ui.burst?.();
          ui.burst = V.triggerShatterBurst(root,rect.left + rect.width/2,rect.top + rect.height/2);
          return toast("预言已击碎，此线不再渗入正文。");
        }
        case "seed": return download(byId(w.branches,id));
        case "send-rumor": return cue(sheet.result.refractedText,sheet.id);
        case "flip": {
          const next = views[(views.indexOf(ui.view.get(id) || "official")+1)%views.length];
          ui.view.set(id,next);
          const record = el.closest(".record");
          if (record) {
            record.querySelector("p").textContent = byId(w.chronicle,id).views[next] || "尚无记载。";
            el.innerHTML = icon("sync",18)+D.VIEWS[next];
          }
          sound("playPageTurn");
          return;
        }
        case "cue": {
          const e = byId(w.chronicle,id);
          return cue(`历史回响·${e.title}：${e.summary || e.views?.official}`,id);
        }
        case "more": ui.more += 20; return render();
        case "preset": {
          const p = D.API_PRESETS[id];
          if (p.endpoint !== settings.apiBaseUrl) settings.apiKey = "";
          settings.apiBaseUrl = p.endpoint;
          settings.apiModel = p.model;
          settings.fetchedModels = [];
          diagnostic(id === "4h" ? "填写你的 4H 中转地址与 Key，然后拉取模型。" : "填写 Key 后即可拉取模型。");
          saveSettings();
          return repaintApi();
        }
        case "models": return requestApi(true);
        case "test": return requestApi(false);
        case "mute": settings.enabled = !settings.enabled; break;
        case "clear-cues": w.directorCues = []; ui.cueInFlight = ""; persist(); break;
        case "night": case "paper": settings.theme = action === "night" ? "celestial" : "parchment"; break;
        case "sound":
          settings.soundEnabled = !settings.soundEnabled;
          if (settings.soundEnabled) sound("playPageTurn"); else audio.dispose();
          break;
        case "sandbox": case "live": return switchMode(action);
        case "export": return download();
        case "import": return q('[name="importFile"]')?.click();
        case "accept": {
          if (!["replace","reset","purge-all"].includes(sheet?.kind)) return;
          if (sheet.kind === "purge-all") return clearResiduals(true);
          const imported = sheet.kind === "replace";
          if (sandbox()) demo = E.sanitizeWorldData(imported ? sheet.data : D.createDemoSandboxState());
          else {
            storageWarning = "";
            live = E.sanitizeWorldData(imported ? sheet.data : D.createFreshWorldState(live.chatId));
          }
          resetView();
          saveChange(imported ? "世界线已导入" : "当前存档已重置");
          if (q("main")) q("main").scrollTop = 0;
          return;
        }
        default: return;
      }
      const scroll = q(".drawer")?.scrollTop || 0;
      saveSettings();
      refreshPrompt();
      tone();
      renderSheet();
      if (q(".drawer")) q(".drawer").scrollTop = scroll;
    }

    function changePromptMode(mode) {
      if (sandbox() || bridge.preview || loading || waitingForMvu() || ui.busy || ui.syncing) {
        renderSheet();
        return toast(sandbox() ? "请先返回真实存档。" : "请等待当前同步结束。");
      }
      settings.promptMode = mode === "inject" ? "inject" : "worldbook";
      saveSettings();
      if (mode === "inject") {
        refreshPrompt(true);
        return clearResiduals(false);
      }
      refreshPrompt(true);
      renderSheet();
    }
    function handleChange(event) {
      const target = event.target;
      switch (target.name) {
        case "promptMode": return changePromptMode(target.value);
        case "polityTrigger":
          settings.polityTrigger = target.value === "constant" ? "constant" : "selective";
          saveSettings(); refreshPrompt(true); return;
        case "retentionFloors":
          settings.retentionFloors = Math.trunc(E.clamp(Number(target.value) || 15, 1, 9999));
          target.value = String(settings.retentionFloors);
          saveSettings(); refreshPrompt(true); return;
        case "warCity": {
          const city = living(world()).flatMap(p=>p.settlements || []).find(c=>c.id===target.value);
          if (!city) return render();
          for (const node of qa("[data-war-location]")) node.textContent = city.name;
          return;
        }
        case "provider":
          settings.apiProvider = target.value;
          ui.autoFailStreak = 0;
          diagnostic("");
          saveSettings();
          return repaintApi();
        case "autoEvery":
          settings.autoSyncEvery = Math.trunc(E.clamp(Number(target.value), 1, 5));
          saveSettings();
          return;
        case "autoPolityDrama": {
          settings.autoPolityDrama = E.normalizePolityDramaMode ? E.normalizePolityDramaMode(target.value) : target.value;
          saveSettings();
          const msg = settings.autoPolityDrama === "calendar_smart" ? "诸国军事与外交已切为「MVU 历法智能：和平每 1 天 / 战时每半天」（穿越自动重锚）。"
            : settings.autoPolityDrama === "calendar_half" ? "诸国军事与外交已切为「MVU 历法固定每半天」。"
            : settings.autoPolityDrama === "calendar_day" ? "诸国军事与外交已切为「MVU 历法固定每天」。"
            : settings.autoPolityDrama === "calendar_3days" ? "诸国军事与外交已切为「MVU 历法每 3 天」。"
            : (Number(settings.autoPolityDrama) > 0 ? `诸国军事与外交已设为每 ${settings.autoPolityDrama} 轮自动轮转推演。` : "已暂停诸国自主演化（改为仅手动推演）。");
          toast(msg);
          return;
        }
        case "wbBudget":
          settings.worldbookBudget = Math.trunc(E.clamp(Number(target.value), 8000, 1000000));
          saveSettings();
          toast(`已将世界书读取深度调整为 ${settings.worldbookBudget.toLocaleString()} 字（独立高上下文 API 最高支持 100 万字）`);
          return;
        case "endpoint": case "key": case "model": saveApiInput(); diagnostic(""); return;
        case "updateUrl": settings.updateManifestUrl = target.value.trim(); saveSettings(); return;
        case "models":
          q('[name="model"]').value = target.value;
          saveApiInput();
          return;
        case "budget": case "budgetNum":
          settings.tokenBudget = Math.trunc(E.clamp(Number(target.value), 0, E.MAX_TOKEN_BUDGET || 12000));
          if (q('[name="budget"]')) q('[name="budget"]').value = String(settings.tokenBudget);
          if (q('[name="budgetNum"]')) q('[name="budgetNum"]').value = String(settings.tokenBudget);
          saveSettings(); refreshPrompt();
          if (q("#receipt")) q("#receipt").innerHTML = previewMarkup();
          updateCost(); return;
        case "importFile": {
          const file = target.files?.[0];
          target.value = "";
          if (!file) return;
          return run("正在检查世界线…",async active => {
            let data;
            try { data = E.restoreWorld(JSON.parse(await file.text()),world().chatId); }
            catch (_) { throw new Error("无法识别此世界线。当前存档未被替换。"); }
            if (active()) showSheet("replace","",{data});
          });
        }
      }
    }
    function handleInput(event) {
      const field = event.target;
      if (field.name === "paste") ui.pasted = field.value;
      if (field.name === "genHouse") ui.genHouseInput = field.value;
      if (field.name === "genHint") ui.genHintInput = field.value;
      if (field.name === "budget" || field.name === "budgetNum") {
        settings.tokenBudget = Math.trunc(E.clamp(Number(field.value), 0, E.MAX_TOKEN_BUDGET || 12000));
        if (field.name === "budget" && q('[name="budgetNum"]')) q('[name="budgetNum"]').value = String(settings.tokenBudget);
        if (field.name === "budgetNum" && q('[name="budget"]')) q('[name="budget"]').value = String(settings.tokenBudget);
        refreshPrompt();
        if (q("#receipt")) q("#receipt").innerHTML = previewMarkup();
      }
      if (field.name === "endpoint" && field.value.trim() !== settings.apiBaseUrl) {
        // 改投另一个服务时，不携带原服务的密钥。
        try {
          if (new URL(settings.apiBaseUrl).origin !== new URL(field.value).origin) q('[name="key"]').value = "";
        } catch (_) { q('[name="key"]').value = ""; }
        const models = q('[name="models"]');
        if (models) models.closest("label").remove();
      }
    }
    function handleKey(ev) {
      if (ev.isComposing || !ui.open) return;
      ev.stopPropagation();
      if (ev.key === "Escape") {
        ev.preventDefault();
        return ui.sheet ? showSheet(null) : closePanel();
      }
      if (ev.key === "Tab") {
        const scope = q(".drawer") || q(".shell");
        const list = Array.from(scope.querySelectorAll('button:not(:disabled),input:not([hidden]),select,textarea,[tabindex="0"]'))
          .filter(e => e.getClientRects().length);
        if (ev.shiftKey && (shadow.activeElement === list[0] || !list.includes(shadow.activeElement))) {
          ev.preventDefault(); list.at(-1)?.focus();
        } else if (!ev.shiftKey && shadow.activeElement === list.at(-1)) {
          ev.preventDefault(); list[0]?.focus();
        }
      }
      if (["Enter"," "].includes(ev.key) && ev.target.matches('[role="button"][data-act]')) {
        ev.preventDefault(); onAction(ev.target);
      }
    }
    root.addEventListener("click",e => {
      e.stopPropagation();
      if (e.target.classList.contains("veil")) return showSheet(null);
      const button = e.target.closest("[data-act]");
      if (button && !button.disabled) {
        try { onAction(button); } catch (err) { toast(err.message); }
      }
    });
    root.addEventListener("submit",e => { try { onSubmit(e); } catch (err) { toast(err.message); } });
    root.addEventListener("input",handleInput);
    root.addEventListener("change",handleChange);
    root.addEventListener("keydown",handleKey);
    win.addEventListener("resize",viewportThrottled);
    win.visualViewport?.addEventListener("resize",viewportThrottled);
    win.visualViewport?.addEventListener("scroll",viewportThrottled);
    viewport();
    receipt = compile(world());
    render();
    observeChatFolios();
    scheduleDecorateFolios();
    if (!sandbox()) loadWorld();

    // ===== 模块 E：三态就绪对账 + 防 503/截断/重复处理三重护栏状态机 =====
    function reconcileLatestFloor(triggerSource = "generation_ended", meta = {}) {
      if (disposed || cleaning || sandbox() || isDormantCard()) return Promise.resolve();
      const isMvuEnded = triggerSource === "mvu_ended";
      const isMvuSettled = isMvuEnded || triggerSource === "mvu_timeout";
      if (isMvuEnded && meta?.hasStatData) mvuObservedInSession = true;
      const hasTicket = Boolean(genTicket.active || pendingReconcile);
      if (!hasTicket && !isMvuEnded) {
        scheduleDecorateFolios();
        return Promise.resolve();
      }
      const key = bridge.latestReplyKey?.();
      if (!key || !validReply(key)) {
        if (triggerSource === "generation_ended" || triggerSource === "mvu_timeout") {
          genTicket.active = false;
          pendingReconcile = null;
        }
        return safeSyncMvu();
      }
      // 护栏 1（楼层无变化拦截）：即便误收 received 或 generation_ended，只要 key === beforeKey 说明 503/取消没产生任何新楼，直接清票 0 调用！
      if (genTicket.active && key === genTicket.beforeKey && !pendingReconcile) {
        genTicket.active = false;
        pendingReconcile = null;
        return safeSyncMvu();
      }
      // 护栏 2（503 / 429 / 空楼 / 未闭合标签截断废楼硬过滤）：绝不递增 turns、绝不调用副 API！
      const hasTextReader = typeof bridge.getLatestAiMessageText === "function" || typeof bridge.getRecentChatText === "function";
      const latestText = hasTextReader ? getLatestAiRawText() : "";
      if (hasTextReader && isInvalidReply(latestText)) {
        genTicket.active = false;
        pendingReconcile = null;
        pendingReplies.delete(key);
        scheduleDecorateFolios();
        return safeSyncMvu();
      }
      // 自动通道与 MVU 重复处理去重：同一楼或正文内容未变化 → 仅刷新本地 MVU，严格 0 次副 API 调用！
      if (isAlreadySyncedFloor(live, key, latestText)) {
        genTicket.active = false;
        pendingReconcile = null;
        pendingReplies.delete(key);
        scheduleDecorateFolios();
        return safeSyncMvu();
      }
      // 防止同一楼已排队或正在后台同步时重复入队（含 mvu_ended 先于 generation_ended 到达场景）
      if (inFlightAutoKey === key || (pendingReconcile && pendingReconcile.key === key && pendingReconcile.session === session && !pendingReconcile.waitingMvu)) {
        return Promise.resolve();
      }
      // 护栏 3（MVU 更新门控）：默认仅识别到原卡 MVU 更新后才触发副 API
      const mvuGated = settings.syncOnMvuOnly !== false && hasHostMvu();
      if (mvuGated && !isMvuSettled) {
        genTicket.ended = true;
        pendingReconcile = { key, session, waitingMvu: true, triggerSource };
        scheduleDecorateFolios();
        return safeSyncMvu();
      }
      const version = session;
      pendingReconcile = { key, session: version, waitingMvu: false, triggerSource };
      pendingReplies.add(key);

      const current = () => !disposed && !cleaning && session === version && validReply(key);
      const capture = async () => {
        if (!current()) return;
        if (waitingForMvu() && triggerSource !== "mvu_timeout") {
          syncDelay = setTimeout(capture, 300);
          return;
        }
        await safeSyncMvu();
        if (!current()) return;
        const textAtCapture = hasTextReader ? getLatestAiRawText() : "";
        if (hasTextReader && isInvalidReply(textAtCapture)) {
          genTicket.active = false;
          pendingReconcile = null;
          pendingReplies.delete(key);
          scheduleDecorateFolios();
          return;
        }
        if (isAlreadySyncedFloor(live, key, textAtCapture)) {
          genTicket.active = false;
          pendingReconcile = null;
          pendingReplies.delete(key);
          scheduleDecorateFolios();
          return;
        }
        const completedTurns = Math.max(1, pendingReplies.size);
        pendingReplies.clear();
        if (live.autoProgress.lastReply !== key) {
          E.trackFloorChanges(live, () => {
            live.autoProgress.lastReply = key;
            live.autoProgress.turns = Math.min(5, (live.autoProgress.turns || 0) + completedTurns);
          });
          persist(live);
          refreshPrompt();
        }
        scheduleDecorateFolios();
        if (live.autoProgress.turns < settings.autoSyncEvery) {
          genTicket.active = false;
          pendingReconcile = null;
          return;
        }
        clearTimeout(autoTimer);
        const dispatch = () => {
          const textAtDispatch = hasTextReader ? getLatestAiRawText() : "";
          if (!current() || (hasTextReader && isInvalidReply(textAtDispatch)) || isAlreadySyncedFloor(live, key, textAtDispatch)) {
            genTicket.active = false;
            pendingReconcile = null;
            return;
          }
          if ((waitingForMvu() && triggerSource !== "mvu_timeout") || ui.busy || ui.syncing) {
            autoTimer = setTimeout(dispatch, 500);
            return;
          }
          genTicket.active = false;
          pendingReconcile = null;
          inFlightAutoKey = key;
          Promise.resolve(syncArchive("", { silent: true, reply: key, rounds: live.autoProgress.turns, triggerSource }))
            .finally(() => { if (inFlightAutoKey === key) inFlightAutoKey = ""; });
        };
        autoTimer = setTimeout(dispatch, 450);
      };
      clearTimeout(syncDelay);
      syncDelay = setTimeout(capture, 160);
      return Promise.resolve();
    }

    return {
      openPanel, closePanel, safeSyncMvu, mirroring, decorateChatFolios,
      togglePanel() { if (ui.open) closePanel(); else openPanel(); },
      handleChatChanged() {
        if (disposed) return;
        genTicket = { active: false, session: 0, startedAt: 0, beforeKey: "", source: "", received: false, ended: false };
        pendingReconcile = null;
        inFlightAutoKey = "";
        mvuObservedInSession = false;
        resetView(); storageWarning = "";
        return loadWorld();
      },
      handleHistoryChanged() {
        if (disposed || sandbox()) return;
        // 关键护栏：若正处于生成期凭证激活中（例如划卡 Swipe 触发新生成），保留凭证绝不误杀！
        const keepTicket = Boolean(genTicket.active && (Date.now() - genTicket.startedAt) < 180000);
        clearTimeout(syncDelay); clearTimeout(autoTimer);
        lastSyncedTextByChat.delete(live.chatId);
        if (!keepTicket) {
          pendingReplies.clear();
          pendingReconcile = null;
          inFlightAutoKey = "";
        }
        task++; session++; busy(""); ui.cueInFlight = ""; ui.recentStat = {};
        ui.sheet = null;
        if (keepTicket) genTicket.session = session;
        return loadWorld();
      },
      handleGenerationStart(source = "unknown") {
        if (disposed || sandbox() || isDormantCard()) return;
        const dupStart = Boolean(genTicket.active && (Date.now() - genTicket.startedAt) < 1500 && genTicket.session === session);
        if (!dupStart) {
          syncFloorDriftIfNeeded();
          pendingReconcile = null;
          inFlightAutoKey = "";
        }
        const beforeKey = genTicket.active && (Date.now() - genTicket.startedAt) < 15000
          ? genTicket.beforeKey
          : (bridge.latestReplyKey?.() || "");
        genTicket = {
          active: true,
          session,
          startedAt: dupStart ? genTicket.startedAt : Date.now(),
          beforeKey,
          source: String(source || "unknown"),
          received: genTicket.received && dupStart,
          ended: false
        };
        if (!dupStart) {
          refreshPrompt(true);
          ui.cueInFlight = appliedPacket || bridge.bookActive() ? receipt.cueId : "";
        }
      },
      handleMessageReceived() {
        if (disposed || sandbox() || isDormantCard()) return;
        if (!genTicket.active) {
          genTicket = {
            active: true,
            session,
            startedAt: Date.now(),
            beforeKey: live.autoProgress?.lastReply || "",
            source: "message_received",
            received: true,
            ended: false
          };
        } else {
          genTicket.received = true;
        }
      },
      handleMessageRendered() {
        if (disposed || cleaning || isDormantCard()) return;
        observeChatFolios();
        scheduleDecorateFolios();
      },
      handleFloorSettled(reason = "mvu_ended", meta = {}) {
        if (disposed || cleaning || sandbox() || isDormantCard()) return;
        scheduleDecorateFolios();
        const isMvuEnded = reason === "mvu_ended";
        if (isMvuEnded && meta?.hasStatData) mvuObservedInSession = true;
        const hasPending = Boolean(pendingReconcile || (genTicket.active && (genTicket.ended || genTicket.received || reason === "mvu_timeout")));
        if (hasPending || (isMvuEnded && settings.autoRealtimeSync)) {
          reconcileLatestFloor(reason, meta);
        }
      },
      handleGenerationEnded(completed) {
        if (disposed || sandbox() || isDormantCard()) return;
        const hadTicket = genTicket.active;
        const beforeKey = genTicket.beforeKey;
        if (!completed) {
          genTicket.active = false;
          pendingReconcile = null;
          ui.cueInFlight = "";
          return safeSyncMvu();
        }
        const key = bridge.latestReplyKey?.();
        if (key && key !== beforeKey && ui.cueInFlight) {
          live.directorCues = live.directorCues.filter(c => c.id !== ui.cueInFlight || !c.once);
          persist(live); refreshPrompt();
        }
        ui.cueInFlight = "";
        if (!hadTicket || genTicket.session !== session) {
          scheduleDecorateFolios();
          return safeSyncMvu();
        }
        genTicket.ended = true;
        scheduleDecorateFolios();
        return reconcileLatestFloor("generation_ended");
      },
      dispose() {
        if (disposed) return;
        if (!cleaning && ringFlushTimer) flushFloorRingNow(live?.chatId);
        disposed = true; task++; session++;
        genTicket.active = false; pendingReconcile = null;
        clearTimeout(ringFlushTimer); ringFlushTimer = 0;
        clearTimeout(retryMvu); clearTimeout(syncDelay); clearTimeout(autoTimer); clearTimeout(ui.toastTimer); clearTimeout(ui.apiNoticeTimer); clearTimeout(vpTimer); clearTimeout(probeTimer);
        cleanupChatFolios();
        ui.burst?.(); audio.dispose();
        win.removeEventListener("resize",viewportThrottled);
        win.visualViewport?.removeEventListener("resize",viewportThrottled);
        win.visualViewport?.removeEventListener("scroll",viewportThrottled);
        try { bridge.uninjectPrompts([E.PROMPT_ID, ...(E.LEGACY_PROMPT_IDS || [])]); } catch (_) {}
        storyBarHost.remove();
        host.remove();
      }
    };
  }
  return { ROOT_ID, BUTTON_NAME, createApp };
})();
