// src/data_v434.js
// 《虚海纪年仪 · AETHER CHRONICLE v3.0》官方 v4.3.4 初始史料 & 零污染示范沙盒

const AETHER_DATA_MODULE = (() => {
  const OFFICIAL_PREHISTORY = [
    {
      id: "era_genesis",
      year: -30000,
      dateLabel: "创世纪元（数万年前）",
      eraName: "创世纪元",
      planeId: "astaria",
      title: "诸神开辟阿斯塔利亚与古龙诞生",
      level: "位面级",
      polityIds: ["kemash"],
      characterIds: [],
      views: {
        official: "诸神自虚海开辟物理法则稳定的阿斯塔利亚位面，缔造首批与世界同寿的智慧造物「古龙」。",
        folklore: "吟游诗人唱道，第一缕晨光落在龙脊山脉之巅时，世界才有了名字。",
        secret: "虚海深处仍留有创世坐标，神迹群山脉络与源能节点天然呼应。"
      },
      divergenceImpact: 0,
      counterfactualHint: "原典基准起点，无分歧。",
      isCanonicalSeed: true
    },
    {
      id: "era_gods",
      year: -10000,
      dateLabel: "神明纪元（约万年前）",
      eraName: "神明纪元",
      planeId: "void_sea",
      title: "众神远行虚海与精灵王庭勃兴",
      level: "位面级",
      polityIds: ["lusentia", "augustum"],
      characterIds: [],
      views: {
        official: "初次小型位面震荡被平息后，诸神或归神国或远行虚海。精灵主导大陆秩序，古人类帝国兴于东方。",
        folklore: "自那以后，天空不再回应每一次祈祷，只留下神国高悬于星海彼端。",
        secret: "部分精灵贵族暗中触碰蚀界之力被判异端，埋下千年内战与暗精灵分裂的种子。"
      },
      divergenceImpact: 0,
      counterfactualHint: "原典基准起点，无分歧。",
      isCanonicalSeed: true
    },
    {
      id: "era_inv1",
      year: -1350,
      dateLabel: "复兴前 1350–1000 年",
      eraName: "英雄纪元",
      planeId: "corrosion",
      title: "第一次位面交汇入侵与精灵千年分裂",
      level: "位面级",
      polityIds: ["lusentia"],
      characterIds: [],
      views: {
        official: "大规模位面交汇撕开空间屏障，战火绵延三百五十载，精灵王庭元气大伤并爆发持久分裂。",
        folklore: "人们仍忌讳血月低垂之夜，传言外海暗澜群岛的叹息便是当年被带走的魂灵。",
        secret: "空间屏障自此留有周期性薄弱带，各势力开始测算交汇潮汐。"
      },
      divergenceImpact: 0,
      counterfactualHint: "原典基准起点，无分歧。",
      isCanonicalSeed: true
    },
    {
      id: "era_inv2",
      year: -230,
      dateLabel: "复兴前 230–1 年",
      eraName: "英雄纪元",
      planeId: "undead_plane",
      title: "第二次位面交汇与南部古国覆灭",
      level: "位面级",
      polityIds: ["vannia", "karash", "solentis"],
      characterIds: [],
      views: {
        official: "亡灵位面与主位面重叠吞没南部古国，蚀界残痕扩散。翼民圣光与兽族巡天巨兽联军封印通道，开启复兴纪元。",
        folklore: "秋日古战场的血色残阳至今不散，老兵说风里还能听见异界号角。",
        secret: "封印仅暂缓周期潮汐，多份预言指向复兴五世纪末的下一次大交汇。"
      },
      divergenceImpact: 0,
      counterfactualHint: "原典基准起点，无分歧。",
      isCanonicalSeed: true
    },
    {
      id: "era_488",
      year: 488,
      dateLabel: "复兴纪元 488 年",
      eraName: "脆弱和平",
      planeId: "astaria",
      title: "旧英雄谢幕，新生代与交汇阴影并起",
      level: "大陆级",
      polityIds: ["lusentia", "augustum", "solentis", "vannia", "karash", "norsgard"],
      characterIds: [],
      views: {
        official: "复兴纪元 488 年，大陆维持脆弱和平。帝国扩张、王庭衰落、奴隶贸易矛盾与异域残留暗流涌动。",
        folklore: "酒馆里都在传，这片平静怕是撑不过下一个十年。",
        secret: "下一次位面交汇的预言正在应验，任何一次剧烈干预都可能改写整片大陆的命运。"
      },
      divergenceImpact: 0,
      counterfactualHint: "当前存档起点（复兴纪元 488 年）。",
      isCanonicalSeed: true
    }
  ];

  const INITIAL_PLANES = [
    {
      id: "astaria",
      name: "阿斯塔利亚",
      enName: "ASTARIA",
      kind: "main",
      color: "#d8b46c",
      orbitRadius: 0,
      angle: 0,
      rate: [1, 1],
      localDays: 488 * 365,
      remainder: 0,
      convergenceStage: "stable", // unknown | omen | overlap | limited | ebb | residue | stable
      convergencePct: 18,
      permeability: { sound: true, light: true, matter: true, living: true },
      laws: ["物理法则稳定", "虚海源能自然转化", "大陆通行艾瑟伦语"],
      summary: "诸神开辟的主位面，一主大陆与无尽海构成，当前处于复兴纪元488年的脆弱和平。",
      playerImprint: "旅途起点",
      active: true
    },
    {
      id: "void_sea",
      name: "虚海",
      enName: "VOID SEA",
      kind: "cosmic",
      color: "#76a9fa",
      orbitRadius: 68,
      angle: 35,
      rate: [1, 2],
      localDays: 244 * 365,
      remainder: 0,
      convergenceStage: "omen",
      convergencePct: 42,
      permeability: { sound: false, light: true, matter: false, living: false },
      laws: ["第五生命层级以下不可在位面外虚空存活", "源能原始发源地", "空间无固定方位"],
      summary: "无限多位面漂浮其中的宏大宇宙与位面外虚空。",
      playerImprint: "尚未踏足深海",
      active: true
    },
    {
      id: "undead_plane",
      name: "亡灵位面",
      enName: "NECRO REALM",
      kind: "foreign",
      color: "#7dd3c0",
      orbitRadius: 108,
      angle: 140,
      rate: [1, 2],
      localDays: 244 * 365,
      remainder: 0,
      convergenceStage: "omen",
      convergencePct: 54,
      permeability: { sound: true, light: false, matter: false, living: false },
      laws: ["生机持续流失", "死灵源能增幅", "古战场秋日易生回响"],
      summary: "第二次位面入侵时曾与大陆南部重叠的死寂异界，裂隙边偶传冰寒鸣响。",
      playerImprint: "尚无直接干涉",
      active: true
    },
    {
      id: "elemental_rift",
      name: "元素裂隙",
      enName: "ELEMENTAL RIFT",
      kind: "foreign",
      color: "#f59e0b",
      orbitRadius: 142,
      angle: 235,
      rate: [2, 1],
      localDays: 976 * 365,
      remainder: 0,
      convergenceStage: "limited",
      convergencePct: 62,
      permeability: { sound: true, light: true, matter: true, living: false },
      laws: ["同属元素免疫与极化", "高浓度魔力潮汐", "时间流速为主位面二倍"],
      summary: "元素生命栖息的动荡界域，夏季魔力潮汐期常见通道短暂开启。",
      playerImprint: "尚无直接干涉",
      active: true
    },
    {
      id: "corrosion",
      name: "蚀界残痕",
      enName: "EROSION SCAR",
      kind: "foreign",
      color: "#c084fc",
      orbitRadius: 174,
      angle: 315,
      rate: [3, 2],
      localDays: 732 * 365,
      remainder: 0,
      convergenceStage: "residue",
      convergencePct: 48,
      permeability: { sound: true, light: true, matter: false, living: false },
      laws: ["缓慢侵蚀理智与法术结构", "暗精灵秘术与古残痕共振"],
      summary: "两次交汇战争遗留的异域侵蚀层，在暗澜群岛与南部废墟间隐隐搏动。",
      playerImprint: "尚无直接干涉",
      active: true
    }
  ];

  // 官方 v4.3.4 复兴纪元 488 年初始政权/地域格局（附带地理归属关键词，用于“不提国名也能自动命中”）
  const INITIAL_POLITIES = [
    {
      id: "lusentia",
      planeId: "astaria",
      name: "精灵王庭·卢森提亚",
      originalName: "精灵王庭·卢森提亚",
      regime: "古老精灵王庭",
      status: "衰落与复兴悬而未决",
      power: 68,
      stability: 52,
      arcana: 88,
      morale: 54,
      x: 22,
      y: 62,
      color: "#6ee7b7",
      locations: ["卢森提亚", "精灵王庭", "世界树", "半岛", "暗澜群岛", "白汐渡", "银帆城", "翠微港", "精灵领"],
      namingRule: "现行统治体制为古老精灵王庭，以王庭长老与奥术贵族为主导。",
      ambientFacets: [
        "奥术与自然魔法高度发达，三面临海背靠世界树。",
        "王庭内部守旧与革新派拉锯，外海暗澜群岛盘踞叛离的黑暗精灵。"
      ],
      summary: "曾主导大陆文明秩序的精灵王庭，如今退守半岛，暗流涌动。",
      leaders: [
        { name: "王庭大长老会", title: "古老精灵最高执政团", faction: "守旧贵族", note: "固守血统与古法，内部派系林立" },
        { name: "世界树大祭司", title: "自然圣殿守望者", faction: "世界树教团", note: "专注维系世界树魔力脉络" }
      ],
      powerDistribution: [
        { faction: "守旧长老院与古贵族", share: 46, color: "#d6b77c", stance: "固守血统特权与旧王庭法统" },
        { faction: "世界树自然教团", share: 24, color: "#8fcdbb", stance: "维系魔网平衡、超然物外" },
        { faction: "巡林军团与革新派", share: 18, color: "#60a5fa", stance: "主张打破闭关、整军抗敌" },
        { faction: "港口商会与外族自由民", share: 12, color: "#c4b2d9", stance: "渴望平等贸易与政治席位" }
      ],
      worldbookLore: "原典设定：卢森提亚精灵王庭曾主导神明纪元后的大陆文明秩序，因第一次位面交汇与暗精灵千年分裂而衰落，退守三面临海、背靠世界树的卢森提亚半岛。",
      changed: false,
      historyChain: ["复兴488年：古老精灵王庭（衰落与复兴未定）"]
    },
    {
      id: "augustum",
      planeId: "astaria",
      name: "奥古斯提姆帝国",
      originalName: "奥古斯提姆帝国",
      regime: "中央集权人类帝国",
      status: "强盛扩张",
      power: 88,
      stability: 74,
      arcana: 64,
      morale: 72,
      x: 56,
      y: 44,
      color: "#f59e0b",
      locations: ["奥古斯提姆", "帝都", "帝国", "中东部", "铁砧城", "皇城"],
      namingRule: "中东部人类霸权帝国，尊皇帝与帝国军政体系。",
      ambientFacets: [
        "军团纪律严明，行省商路繁忙，帝国徽记随处可见。",
        "对外保持扩张态势，内部存在奴隶贸易争议与暗中研究位面交汇的机构。"
      ],
      summary: "中东部腹地的人类核心霸权帝国，国力雄厚。",
      leaders: [
        { name: "奥古斯提姆现任皇帝", title: "帝国最高君主", faction: "帝国皇室", note: "手握中央禁卫与行省任免大权" },
        { name: "帝国西境大元帅", title: "边防重骑最高统帅", faction: "军方鹰派", note: "掌管帝国最精锐的西境兵团" }
      ],
      powerDistribution: [
        { faction: "皇室与宫廷禁卫", share: 38, color: "#d6b77c", stance: "维护中央集权与绝对君权" },
        { faction: "帝国边防军团（军方）", share: 30, color: "#eda096", stance: "强硬扩张、推崇武力威慑" },
        { faction: "元老院传统贵族", share: 19, color: "#c4b2d9", stance: "把持行省封地与奴隶商税" },
        { faction: "南方开明商派与学者", share: 13, color: "#8fcdbb", stance: "主张外贸开放与温和改革" }
      ],
      worldbookLore: "原典设定：兴起于中东部腹地的人类强权帝国，军团纪律严明、行政体系完备；对外奉行扩张策略，内部暗藏奴隶贸易争议与秘密研究位面交汇的机构。",
      changed: false,
      historyChain: ["复兴488年：人类强权帝国"]
    },
    {
      id: "solentis",
      planeId: "astaria",
      name: "索伦蒂斯王国",
      originalName: "索伦蒂斯王国",
      regime: "封建商业王国",
      status: "外贸繁荣·隐患暗藏",
      power: 64,
      stability: 66,
      arcana: 58,
      morale: 68,
      x: 44,
      y: 74,
      color: "#60a5fa",
      locations: ["索伦蒂斯", "无尽树海", "南关", "王都", "南部沿海"],
      namingRule: "南部人类王国，邻近无尽树海与南部古战场。",
      ambientFacets: [
        "商会与公会活跃，与东方大陆及沿海群岛往来密切。",
        "邻近无尽树海与南部古战场遗迹，边境偶有蚀界残痕警报。"
      ],
      summary: "毗邻无尽树海与南境商路的王国。",
      leaders: [
        { name: "索伦蒂斯国王", title: "南境商业王国君主", faction: "王室与港口税署", note: "依托海港关税平衡诸侯" },
        { name: "南洋总商会会长", title: "跨海商盟首席代表", faction: "自由商会", note: "掌控东方大陆与群岛贸易命脉" }
      ],
      powerDistribution: [
        { faction: "王室与直属领地", share: 34, color: "#d6b77c", stance: "维系王权与南关防线" },
        { faction: "南洋大商会与公会", share: 36, color: "#8fcdbb", stance: "商贸优先、维持海路和平" },
        { faction: "南部边防领主", share: 20, color: "#eda096", stance: "警戒无尽树海与古战场异动" },
        { faction: "冒险者行会联盟", share: 10, color: "#c4b2d9", stance: "探索遗迹与清剿蚀界魔物" }
      ],
      worldbookLore: "原典设定：位于大陆南部沿海的人类封建商业王国，紧邻无尽树海与第二次位面交汇遗留的南部古战场，是连接内陆与群岛航路的重要枢纽。",
      changed: false,
      historyChain: ["复兴488年：南境商业王国"]
    },
    {
      id: "vannia",
      planeId: "astaria",
      name: "翼民圣国·梵尼亚",
      originalName: "翼民圣国·梵尼亚",
      regime: "圣光神权圣国",
      status: "高踞神迹群山",
      power: 76,
      stability: 82,
      arcana: 80,
      morale: 84,
      x: 48,
      y: 28,
      color: "#fef08a",
      locations: ["梵尼亚", "神迹群山", "圣城", "圣国", "光尘高地"],
      namingRule: "盘踞大陆中央神迹群山的翼民神权圣国，信仰圣光净化。",
      ambientFacets: [
        "高山白石建筑与光尘圣徽随处可见，圣光骑士团严防亡灵与蚀界污染。",
        "在诸国间享有崇高宗教调停权，但对异端法术态度严苛。"
      ],
      summary: "掌控大陆中央高原与圣光净化体系的翼民圣国。",
      leaders: [
        { name: "圣光大教宗", title: "梵尼亚最高神权领袖", faction: "圣光大教堂", note: "享有诸国间的宗教仲裁威望" },
        { name: "炽羽大团长", title: "圣光骑士团统帅", faction: "净化骑士团", note: "负责巡查亡灵与蚀界裂隙" }
      ],
      powerDistribution: [
        { faction: "圣光大教堂枢机团", share: 48, color: "#d6b77c", stance: "坚守神圣秩序与大陆调停权" },
        { faction: "圣光净化骑士团", share: 32, color: "#8fcdbb", stance: "铁血清剿亡灵与蚀界污染" },
        { faction: "神迹山观星修士院", share: 20, color: "#c4b2d9", stance: "测算第三次位面交汇星象" }
      ],
      worldbookLore: "原典设定：盘踞大陆中央神迹群山的翼民神权圣国，第二次位面交汇中与兽族联军封印亡灵通道，凭借圣光净化体系在大陆拥有极高宗教与道德话语权。",
      changed: false,
      historyChain: ["复兴488年：神迹群山圣光圣国"]
    },
    {
      id: "karash",
      planeId: "astaria",
      name: "卡拉什兽族联盟",
      originalName: "卡拉什兽族联盟",
      regime: "部族草原联盟",
      status: "西部草原霸权",
      power: 72,
      stability: 60,
      arcana: 46,
      morale: 78,
      x: 25,
      y: 36,
      color: "#fb7185",
      locations: ["卡拉什", "兽族草原", "西部草原", "巡天营地", "龙脊山脉"],
      namingRule: "西部大草原兽族部族联盟，以战功与巡天巨兽契约立威。",
      ambientFacets: [
        "部落图腾林立，尚武重诺，对人类奴隶贸易深恶痛绝。",
        "毗邻龙脊山脉活火山带，常有古龙目击传闻。"
      ],
      summary: "纵横大陆西部草原的兽族霸权联盟。",
      leaders: [
        { name: "卡拉什草原大汗", title: "部族联盟共主", faction: "王帐部族", note: "凭战功与大议会推举统领诸部" },
        { name: "巡天巨兽大萨满", title: "巨兽契约守护者", faction: "先祖萨满团", note: "维系巡天巨兽与古龙边境默契" }
      ],
      powerDistribution: [
        { faction: "大汗王帐与铁骑部族", share: 40, color: "#eda096", stance: "尚武重诺、强硬反对帝国奴隶贸易" },
        { faction: "巡天巨兽萨满长老团", share: 28, color: "#8fcdbb", stance: "守护自然图腾与巨兽契约" },
        { faction: "草原自由氏族联盟", share: 22, color: "#d6b77c", stance: "各自自治、战时响应号召" },
        { faction: "边境互市商部", share: 10, color: "#c4b2d9", stance: "换取粮食与精铁军械" }
      ],
      worldbookLore: "原典设定：盘踞大陆西部无尽草原的兽族部族联盟，曾在二次位面交汇中驱策巡天巨兽力挽狂澜；毗邻龙脊山脉，与奥古斯提姆帝国长期因奴隶与边境问题摩擦。",
      changed: false,
      historyChain: ["复兴488年：西部兽族部族联盟"]
    },
    {
      id: "norsgard",
      planeId: "astaria",
      name: "诺斯加德联盟",
      originalName: "诺斯加德联盟",
      regime: "北方航海城邦联盟",
      status: "海权强盛",
      power: 70,
      stability: 78,
      arcana: 62,
      morale: 76,
      x: 72,
      y: 22,
      color: "#38bdf8",
      locations: ["诺斯加德", "风切半岛", "碎冕冰脊", "北方港", "放逐之地"],
      namingRule: "北方 U 型大陆的人类航海与海军联盟。",
      ambientFacets: [
        "造船厂、海商议会与远洋舰队发达，受海洋气候调节较为宜居。",
        "西倚碎冕冰脊，北望极北放逐之地永冻冰原。"
      ],
      summary: "拥有全大陆最发达航海术与海军的北方联盟。",
      leaders: [
        { name: "海商议会首席执政官", title: "诺斯加德最高执政", faction: "远洋商团", note: "统筹港口关税与舰队护航" },
        { name: "北方舰队大提督", title: "破冰海军统帅", faction: "海军城邦", note: "守卫碎冕冰脊与远洋航线" }
      ],
      powerDistribution: [
        { faction: "海商大议会与船主行会", share: 44, color: "#8fcdbb", stance: "海权自由、航道利益至上" },
        { faction: "远洋海军与造船城邦", share: 32, color: "#60a5fa", stance: "维持绝对海上霸权与破冰战力" },
        { faction: "碎冕冰脊守望军团", share: 14, color: "#d6b77c", stance: "防备极北放逐之地异变" },
        { faction: "独立航海探险家公会", share: 10, color: "#c4b2d9", stance: "开拓虚海航道与未知海域" }
      ],
      worldbookLore: "原典设定：位于大陆北方 U 型半岛的人类航海城邦联盟，掌握全大陆最先进的造船与远洋海军技术，西倚碎冕冰脊、北临极寒放逐之地。",
      changed: false,
      historyChain: ["复兴488年：北方航海联盟"]
    },
    {
      id: "shattered_isles",
      planeId: "astaria",
      name: "碎星群岛与远东航路",
      originalName: "碎星群岛与远东航路",
      regime: "自由港与海商势力",
      status: "自由混杂",
      power: 54,
      stability: 50,
      arcana: 60,
      morale: 66,
      x: 80,
      y: 68,
      color: "#a78bfa",
      locations: ["碎星群岛", "无尽海", "东方大陆", "自由港", "克摩什大陆"],
      namingRule: "东南群岛自由港与通往东方大陆、极西克摩什龙陆的远洋航道。",
      ambientFacets: [
        "香料、织物与违禁异域遗物在此交汇流通，各族船客混居。",
        "海雾深处偶有位面裂隙异象与远洋海怪。"
      ],
      summary: "群岛星罗棋布的自由海域与跨洋贸易枢纽。",
      leaders: [
        { name: "自由港七海领主议会", title: "群岛港口共治者", faction: "自由港商枭", note: "各占岛屿港口、凭实力与契约共治" },
        { name: "暗澜流亡主祭", title: "外海黑暗精灵领袖", faction: "暗澜流亡议会", note: "盘踞外海雾岛、暗中图谋旧大陆" }
      ],
      powerDistribution: [
        { faction: "自由港海商与黑市财阀", share: 42, color: "#d6b77c", stance: "无视大陆禁令、唯利是图" },
        { faction: "远东商队与独立船长", share: 26, color: "#8fcdbb", stance: "维系跨洋香料与奇货航线" },
        { faction: "暗澜黑暗精灵势力", share: 20, color: "#c4b2d9", stance: "私研蚀界秘术、伺机反攻半岛" },
        { faction: "海盗王与私掠舰队", share: 12, color: "#eda096", stance: "劫掠帝国与王国商船" }
      ],
      worldbookLore: "原典设定：星罗棋布于东南无尽海的自由群岛与通往东方大陆、极西克摩什巨龙大陆的跨洋枢纽，各族鱼龙混杂，也是叛离精灵王庭的黑暗精灵流亡藏身之处。",
      changed: false,
      historyChain: ["复兴488年：自由港与远洋航道"]
    }
  ];

  // 创建干净的真实存档初始世界状态
  function createFreshWorldState(chatId) {
    return {
      schemaVersion: 3,
      archiveInitialized: false,
      lastSourceHash: "",
      directorCues: [],
      chatId: chatId || "default",
      updatedAt: Date.now(),
      currentEraName: "脆弱和平",
      currentDateLabel: "复兴纪元 488 年",
      currentYear: 488,
      currentDayTotal: 488 * 365,
      currentPlaneId: "astaria",
      currentLocation: "",
      divergencePct: 0,
      planes: JSON.parse(JSON.stringify(INITIAL_PLANES)),
      polities: JSON.parse(JSON.stringify(INITIAL_POLITIES)),
      diplomacy: [
        { id: "dip_1", fromId: "augustum", toId: "karash", status: "embargo", label: "奴隶与边境摩擦", tension: -58, publicStance: "帝国以边境治安为由限制对草原铁器与粮盐流通，兽族大帐则谴责帝国纵容奴隶贩子。", secretAgenda: "帝国西境贵族仍依赖廉价兽族奴工，而草原各部暗中寻求绕开帝国的新商路。", fromView: "视草原各部为必须以军威与贸易锁喉压制的潜在骑兵威胁，既警惕其铁骑南下，又盘算继续攫取边贸红利。", toView: "痛恨帝国纵容奴隶商团掠夺族人并以禁运卡脖，一边加强边线巡骑戒备，一边物色能打破帝国封锁的外部盟友。", historyNote: "自二次交汇大战后，双方因奴隶贸易与草场划界积怨日深。" },
        { id: "dip_2", fromId: "vannia", toId: "karash", status: "ally", label: "昔日抗战旧盟", tension: 56, publicStance: "共同铭记二次位面交汇并肩封印亡灵通道的旧谊，维持圣使与草原大帐的定期互访。", secretAgenda: "圣国希望草原巡天巨兽在第三次交汇来临时再度充当南方前锋，草原各部则借圣光背书制衡帝国。", fromView: "珍视草原战士在抵御亡灵潮时的英勇与忠诚，愿以圣光庇佑与调停威望维系这条抗交汇防线。", toView: "敬重翼民圣国在古战场上的并肩之谊，也借圣国的中立威望与补给渠道牵制帝国的步步紧逼。", historyNote: "复兴前由翼民圣光军团与兽族巡天巨兽联手缔结的血火同盟。" },
        { id: "dip_3", fromId: "solentis", toId: "shattered_isles", status: "ally", label: "远洋商路互市", tension: 40, publicStance: "南境自由港向群岛船队开放中转泊位，维持外海香料、秘药与奇货贸易。", secretAgenda: "索伦蒂斯商会靠灰产赚得盆满钵满，群岛势力则借商船网络把触角伸向大陆腹地。", fromView: "将群岛视作利润惊人的外海奇货来源，只要不直接烧到自由港码头，便乐得在灰色航道上各取所需。", toView: "把索伦蒂斯自由港当作物资补给、销赃与刺探大陆情报的最佳跳板，既合作通商又提防商会随时翻脸。", historyNote: "数百年远洋贸易形成的亦商亦盗默契。" },
        { id: "dip_4", fromId: "lusentia", toId: "augustum", status: "neutral", label: "冷眼相望", tension: -18, publicStance: "互派礼节性使节维持表面和平，但对彼此在西境与外海的动向高度戒备。", secretAgenda: "帝国觊觎精灵古老奥术遗产并静观王庭内耗，王庭保守派则鄙夷人类帝国的短视与扩张野心。", fromView: "视奥古斯提姆为野心勃勃、迟早西进的陆权巨兽，虽在礼节上维持克制，实则时刻提防帝国趁虚而入。", toView: "认为古老精灵王庭已步入黄昏，表面敬重其昔日荣光，暗地里却把西境半岛当作未来的扩张与吞并目标。", historyNote: "复兴纪元以来大陆东西两大旧秩序的长期冷对峙。" }
      ],
      chronicle: JSON.parse(JSON.stringify(OFFICIAL_PREHISTORY)),
      characters: {}, // key -> CharacterHistoryRecord
      lineageEdges: [], // { id, fromId, toId, kind, label, branchId }
      branches: [
        {
          id: "main",
          name: "现世正史",
          kind: "main", // main | canonical | if | future
          parentBranchId: null,
          forkEventId: null,
          forkHypothesis: "",
          divergencePct: 0,
          eraName: "脆弱和平",
          targetYear: 488,
          summary: "你亲手走过的真实世界线。",
          seepageLevel: "off", // off | whisper | relic | visitor
          seepageAnchor: "",
          prophecyState: "none", // none | active | shattered | fulfilled
          polityOverrides: {},
          characterFates: {},
          lineageOverrides: [],
          events: []
        },
        {
          id: "canon_baseline",
          name: "原典无你线（基准）",
          kind: "canonical",
          parentBranchId: "main",
          forkEventId: "era_488",
          forkHypothesis: "若你从未踏入阿斯塔利亚，大陆按复兴 488 年原始惯性演化。",
          divergencePct: 0,
          eraName: "缓慢崩解",
          targetYear: 493,
          summary: "精灵王庭在内斗与蚀界渗漏中持续萎缩，奥古斯提姆与兽族冲突加剧，大陆毫无准备地迎接第三次位面交汇。",
          seepageLevel: "off",
          seepageAnchor: "",
          prophecyState: "none",
          polityOverrides: {
            lusentia: { name: "衰败的精灵王庭", regime: "残存王庭", status: "内战消耗·日渐萎缩", power: 42, stability: 30 },
            augustum: { name: "奥古斯提姆帝国", regime: "扩张帝国", status: "向南渗透·军费高企", power: 90, stability: 62 }
          },
          characterFates: {},
          lineageOverrides: [],
          events: [
            { year: 490, title: "王庭革新派流产，暗澜群岛袭扰加剧", summary: "缺乏外力破局，精灵王庭陷入漫长党争。" },
            { year: 493, title: "交汇前兆爆发，诸国各自为战", summary: "南部古战场再现亡灵潮，各国猜忌难成联军。" }
          ]
        }
      ],
      ripples: [], // 延迟余波队列 { id, title, planeId, polityId, triggerDay, createdDay, effectText, polityPatch, resolved }
      worldQuests: [], // 反向创造的世界剧情任务线（可驱动主剧情并合规挂载 qa_event_hooks）
      nationStories: [], // 国家与个人故事集（家国列传：谁缔造了它、谁效忠它、谁被它通缉）
      npcUndercurrents: [], // 背着主角发生的 NPC 幕后暗流（私下密谈/争执/交易/吃醋）
      playerGenealogy: null, // 主角百年家族谱系快捷引用（同步自 houseGenealogies.player）
      houseGenealogies: {}, // key(charId, 如 "player" / "npc_sylva") -> 百年家族谱系与跨家族血脉树联动
      syncLogs: [], // API 自动/手动更新运行记录（方便玩家一眼看清是否调用 API、更新了什么或为何失败）
      floorChain: [], // Swipe / 删楼防诈尸指纹链
      pinnedFactIds: [],
      mutedFactIds: [],
      lastReceipt: null
    };
  }

  // 一键示范沙盒数据（完全隔离、绝不污染真实存档！直接演绎「精灵王庭 → 联邦国家·阿斯塔利亚 + 人物列传/家族树 + IF 平行世界 + 未来视界」）
  function createDemoSandboxState() {
    const base = createFreshWorldState("__DEMO_SANDBOX__");
    base.archiveInitialized = true;
    base.currentEraName = "联邦曙光期";
    base.currentDateLabel = "复兴纪元 492 年 · 5月";
    base.currentYear = 492;
    base.currentDayTotal = 492 * 365 + 135;
    base.currentPlaneId = "astaria";
    const astPlane = base.planes.find(p => p.id === "astaria");
    if (astPlane) astPlane.localDays = base.currentDayTotal;
    base.currentLocation = "联邦首都·银帆城（原卢森提亚半岛）";
    base.divergencePct = 46.8;

    // 1. 政权格局真实演变：精灵王国 → 联邦国家·阿斯塔利亚
    const lus = base.polities.find(p => p.id === "lusentia");
    lus.name = "联邦国家·阿斯塔利亚";
    lus.regime = "多族裔议会联邦";
    lus.status = "新生强盛·奥术工业勃兴";
    lus.power = 86;
    lus.stability = 80;
    lus.color = "#4ade80";
    lus.locations = Array.from(new Set(lus.locations.concat(["联邦首都", "联邦国家", "阿斯塔利亚联邦", "苍银议会厅", "星港"])));
    lus.namingRule = "原「精灵王庭·卢森提亚」已成前朝历史，现国号为「联邦国家·阿斯塔利亚」，废除世袭王权，由多族裔联邦议会共治。";
    lus.leaders = [
      { name: "希尔薇娅·月枝", title: "联邦首任执剑议长", faction: "多族裔革新议会", characterId: "npc_sylva", note: "亲手签署《联邦宪章》，掌控行政与最高议会协调权" },
      { name: "凯伦·铁鬃", title: "联邦卫戍军总指挥", faction: "联邦卫戍军团", characterId: "npc_kaelen", note: "统领多族裔常备军，是联邦废奴法最坚定的铁壁" },
      { name: "你（执炬变革者）", title: "联邦幕后奠基者", faction: "苍银星庭 / 革新核心", characterId: "player", note: "不居官位却拥有无与伦比的时代威望" }
    ];
    lus.powerDistribution = [
      { faction: "多族裔革新议会", share: 42, color: "#8fcdbb", stance: "执政核心，推动平等宪章与奥术工业" },
      { faction: "联邦卫戍军团", share: 26, color: "#60a5fa", stance: "效忠宪章与边防，力挺废奴与多族裔共治" },
      { faction: "星海商会与观象院", share: 20, color: "#d6b77c", stance: "掌握财政贸易、星港建设与交汇测算" },
      { faction: "旧精灵王庭遗老", share: 12, color: "#eda096", stance: "由原典 46% 跌至边缘，暗中掣肘并寻机反扑" }
    ];
    lus.ambientFacets = [
      "街巷流通联邦星盾币与议会公报，巡卫佩戴双叶星环徽章，精灵、人类与兽族自由民同席议政。",
      "旧王庭守旧贵族残余仍在私下怀念古制，街头酒馆常议论那场改写半岛命运的变法与奠基者。"
    ];
    lus.summary = "由原精灵王庭改制并吸纳周边自由港与兽族自由民建立的跨族裔联邦，正成为抵御第三次位面交汇的新轴心。";
    lus.changed = true;
    lus.historyChain = [
      "复兴488年：精灵王庭·卢森提亚（衰落与复兴未定）",
      "复兴490年：世界树议政变法，废除纯血议席与奴隶贸易",
      "复兴492年：定国号「联邦国家·阿斯塔利亚」，与诺斯加德缔结星海商约"
    ];

    const nor = base.polities.find(p => p.id === "norsgard");
    nor.status = "联邦海上盟友·共研虚海航标";
    nor.power = 78;
    nor.changed = true;
    nor.ambientFacets = [
      "港口常停泊挂联邦星环旗的奥术蒸汽帆船，两地商税互免。",
      "北方水手热衷传唱关于银帆城变法与远海裂隙的歌谣。"
    ];
    nor.historyChain.push("复兴492年：与联邦国家·阿斯塔利亚签署星海同盟");
    nor.leaders = [
      { name: "弗蕾雅·破浪", title: "海商议会执政官", faction: "远洋商团", characterId: "npc_freya", note: "力排众议打通星海联邦商约，声望如日中天" },
      { name: "北方舰队大提督", title: "破冰海军统帅", faction: "海军城邦", note: "负责护航星海商道并戒备帝国舰队" }
    ];

    const aug = base.polities.find(p => p.id === "augustum");
    aug.status = "戒备西境·军政承压";
    aug.stability = 61;
    aug.changed = true;
    aug.leaders = [
      { name: "奥古斯提姆现任皇帝", title: "帝国最高君主", faction: "帝国皇室", note: "坐镇帝都，默许西境对联邦施压" },
      { name: "瓦伦丁·铁冠", title: "帝国西境戒严大元帅", faction: "西境铁冠军团", characterId: "npc_valentin", note: "主导对阿斯塔利亚的战略禁运，帝国最清醒的鹰派宿将" }
    ];
    aug.powerDistribution = [
      { faction: "皇室与宫廷禁卫", share: 35, color: "#d6b77c", stance: "力保帝制权威，警惕西部思潮倒灌" },
      { faction: "西境铁冠军团（军方）", share: 34, color: "#eda096", stance: "因禁运扩权，力主备战威慑联邦" },
      { faction: "元老院守旧贵族", share: 17, color: "#c4b2d9", stance: "痛恨联邦废奴法，推动全面封锁" },
      { faction: "南方开明商派与学者", share: 14, color: "#8fcdbb", stance: "因禁运受损，暗中与银帆港私下通商" }
    ];
    const isles = base.polities.find(p => p.id === "shattered_isles");
    if (isles) {
      isles.leaders = [
        { name: "自由港七海领主议会", title: "群岛港口共治者", faction: "自由港财阀", note: "维持中立黑市与南洋航线" },
        { name: "莫瓦尔·黯枝", title: "暗澜流亡议会主祭", faction: "暗澜黑暗精灵", characterId: "npc_morvath", note: "败走半岛后盘踞外海，手握蚀界秘钥伺机反扑" }
      ];
    }
    aug.ambientFacets = [
      "帝都元老院频频发函斥责西部联邦制度动摇君权，边境关卡盘查趋严。",
      "民间自由商人与年轻学者暗中向往阿斯塔利亚联邦的开放风气。"
    ];
    aug.historyChain.push("复兴492年：宣布对联邦实施部分战略禁运");

    base.diplomacy = [
      { id: "dip_d1", fromId: "lusentia", toId: "norsgard", status: "ally", label: "星海联邦商约", tension: 78, publicStance: "互免海港关税，共建跨海星辉航道与联防哨塔", secretAgenda: "诺斯加德商团希望借联邦奥术工业反制帝国垄断，顺势掌握北方海权", fromView: "将诺斯加德视作打破帝国陆路封锁的关键海上生命线，愿以奥术工业与自由港股权换取北方商道与联防后盾。", toView: "看中联邦的新锐奥术工业与关税红利，愿借结盟共同反制奥古斯提姆的商路垄断，顺势确立北方海权主导地位。", historyNote: "复兴491年由弗蕾雅·破浪与希尔薇娅共同签署，扭转了半岛孤立局面。" },
      { id: "dip_d2", fromId: "lusentia", toId: "augustum", status: "embargo", label: "帝国西境禁运对峙", tension: -68, publicStance: "帝国封锁陆路商关并斥联邦为乱党，联邦则对等查扣帝国违禁船货", secretAgenda: "帝国西境元帅瓦伦丁正评估闪电突袭的胜算，而帝国南方开明商派却在私下与银帆港走私通商", fromView: "视帝国为当前头号军政威胁，一边严防西境铁骑压境与经济锁喉，一边暗中拉拢帝国南方开明商派瓦解封锁。", toView: "把多族裔联邦视作动摇帝国法统的危险异端，既忌惮其奥术动员力与废奴思潮扩散，又盘算以禁运拖垮后择机闪电击溃。", historyNote: "自复兴490年精灵王庭改制为多族裔联邦以来，帝国贵族视之为动摇君权的心腹大患。" },
      { id: "dip_d3", fromId: "lusentia", toId: "karash", status: "ally", label: "废奴自由民协约", tension: 66, publicStance: "承认兽族自由民在联邦享有平等公民权，联合打击边境奴隶贩子", secretAgenda: "卡拉什草原各部藉此获得稳定粮铁补给，减轻对奥古斯提姆帝国的经济依赖", fromView: "将草原大帐视作牵制帝国侧翼的天然陆上盟友，通过废奴协约与粮铁互换换取可靠的边防协同与骑兵威慑。", toView: "感激联邦给予兽族自由民平等地位并重创奴隶贩子，借银帆港稳定的粮铁补给逐步摆脱对帝国的依附。", historyNote: "凯伦·铁鬃在银帆城立下战功后，亲手促成联邦与草原大帐互派常驻使节。" },
      { id: "dip_d4", fromId: "vannia", toId: "augustum", status: "neutral", label: "圣光审慎观望", tension: 12, publicStance: "名义上维持神权中立，敦促各方克制以备战第三次位面交汇", secretAgenda: "梵尼亚圣殿高层暗中派遣观星使同时接触联邦与帝国，评估谁更能扛住亡灵潮", fromView: "承认帝国拥有最庞大的常备军力，但担忧其傲慢扩张与内耗会削弱大陆整体防线，故保持审慎中立并暗中押注多方。", toView: "敬畏梵尼亚的圣光威望与观星预言，不愿在东西两线树敌，极力游说圣殿站在正统帝国一边而非姑息联邦新政。", historyNote: "圣国自二次交汇大战后便极度警惕凡人帝国内斗消耗世界防线。" },
      { id: "dip_d5", fromId: "solentis", toId: "shattered_isles", status: "ally", label: "南洋香料航路", tension: 42, publicStance: "开放南境自由商港，默认群岛船队在公海自由贸易", secretAgenda: "暗澜流亡主祭莫瓦尔正借南洋商船的掩护，向大陆腹地暗中渗透蚀界遗物", fromView: "把群岛船队当作垄断外海奇货与巨额关税的摇钱树，对暗精灵的灰产睁一只眼闭一只眼，只求维持南洋航道畅通。", toView: "把索伦蒂斯商港视作最易收买的渗透缺口，一面用高利润奇货喂饱商会，一面借其商队把蚀界遗物悄悄送入大陆腹地。", historyNote: "索伦蒂斯商会长期依赖群岛奇货，对海盗与暗精灵的灰产睁一只眼闭一只眼。" }
    ];

    // 2. 新增主角开辟的神国位面 + 更新位面交汇度
    base.planes.push({
      id: "godrealm_player",
      name: "苍银星庭（神国）",
      enName: "SILVER SANCTUM",
      kind: "godrealm",
      color: "#f472b6",
      orbitRadius: 92,
      angle: 285,
      rate: [3, 1],
      localDays: 492 * 365 + 405,
      remainder: 0,
      convergenceStage: "limited",
      convergencePct: 74,
      permeability: { sound: true, light: true, matter: true, living: true },
      laws: ["时间流速为主位面 3 倍", "仅凭星庭印记或信仰锚点可踏入", "庇护联邦与盟友英灵"],
      summary: "由高阶登神长阶在虚海边缘开辟的独立神国，正以三倍时间流速孕育星穹秘典。",
      playerImprint: "神国之主 / 缔造者",
      active: true
    });
    const und = base.planes.find(p => p.id === "undead_plane");
    if (und) { und.convergencePct = 68; und.convergenceStage = "overlap"; und.playerImprint = "曾封堵其前哨裂隙"; }

    // 3. 玩家真实行动沉淀的编年史
    base.chronicle.push(
      {
        id: "ev_demo_490",
        year: 490,
        dateLabel: "复兴纪元 490 年 · 秋",
        eraName: "变法前夜",
        planeId: "astaria",
        title: "世界树之夜：废黜旧王庭长老院",
        level: "大陆级",
        polityIds: ["lusentia"],
        characterIds: ["player", "npc_sylva", "npc_kaelen"],
        loreAnchor: "世界书原典中，卢森提亚精灵王庭深陷长老院党争与暗澜分裂，正沿千年旧制缓慢衰退。",
        summary: "复兴490年秋，变革派联合你在世界树穹顶揭露蚀界私通案，旧精灵长老院解体，临时多族裔议会正式宣告成立。",
        aftermath: "奥古斯提姆情报司将此役标为帝国西方最危险的制度变数，民间则传唱世界树降下金色光雨的奇闻。",
        views: {
          official: "复兴490年秋，变革派联合外来旅者在世界树穹顶揭露蚀界私通案，旧精灵长老院解体，临时多族裔议会成立。",
          folklore: "酒馆老人总压低声音说，那一夜世界树落下金色光雨，连暗澜群岛的海妖都停了歌声。",
          secret: "奥古斯提姆情报司标注：此役令半岛摆脱缓慢死亡，成为帝国西方最危险的制度变量。"
        },
        divergenceImpact: 24.5,
        counterfactualHint: "若当年未揭露私通案，蚀界残痕将在491年反噬世界树，王庭彻底覆灭。",
        floorRange: "第 42–68 轮"
      },
      {
        id: "ev_demo_492",
        year: 492,
        dateLabel: "复兴纪元 492 年 · 春",
        eraName: "联邦曙光期",
        planeId: "astaria",
        title: "《阿斯塔利亚联邦宪章》颁布，精灵王国成为历史",
        level: "位面级",
        polityIds: ["lusentia", "norsgard", "augustum"],
        characterIds: ["player", "npc_sylva", "npc_lyra"],
        views: {
          official: "复兴492年春，原精灵王庭正式更名为「联邦国家·阿斯塔利亚」，确立多族裔共治与废奴宪章，与诺斯加德结盟。",
          folklore: "如今半岛的孩子只认联邦星盾，老人口中的“精灵王庭”听起来像上个世纪的传说。",
          secret: "神迹群山翼民圣国密档：新联邦不再尊奉单一神权，但已具备联合对抗下一次位面交汇的潜力。"
        },
        divergenceImpact: 22.3,
        counterfactualHint: "原典线中此地本应分裂为暗精灵割据地与帝国附庸省。",
        floorRange: "第 115–148 轮"
      },
      {
        id: "ev_demo_492_god",
        year: 492,
        dateLabel: "复兴纪元 492 年 · 夏",
        eraName: "联邦曙光期",
        planeId: "godrealm_player",
        title: "虚海边缘升起新贝层：苍银星庭开辟",
        level: "位面级",
        polityIds: ["lusentia"],
        characterIds: ["player", "npc_sylva"],
        loreAnchor: "世界书原典设定复兴五世纪众神远行虚海、凡世尚无新登神者开辟独立神国。",
        summary: "虚海星象出现前所未有的银蓝光弧，你在登神长阶开辟独立神国「苍银星庭」，时间流速达主位面三倍。",
        aftermath: "亡灵位面与蚀界观测到新神国坐标，跨界低语开始试探边界，观星学徒夜里可见一颗新增银星。",
        views: {
          official: "虚海星象出现前所未有的银蓝光弧，高阶登神者开辟独立神国「苍银星庭」，时间流速达主位面三倍。",
          folklore: "观星台学徒发誓，月圆之夜抬头能看见一颗原本不存在的银星。",
          secret: "亡灵位面与蚀界观测到新神国坐标，跨界低语开始试探边界。"
        },
        divergenceImpact: 14.0,
        counterfactualHint: "原典中复兴五世纪并无新神国诞生。",
        floorRange: "第 188 轮"
      }
    );

    // 4. 人物列传 + 家族/世系树 + 势力人物归属（把角色设定变成真实历史！）
    base.characters = {
      player: {
        id: "player",
        name: "你（执炬变革者）",
        race: "主角",
        tier: "第五层级",
        level: 17,
        polityId: "lusentia",
        house: "苍银星庭 / 联邦奠基系",
        relationToPlayer: "本人",
        present: true,
        initialSetting: "复兴488年踏入阿斯塔利亚的旅者",
        currentHistoricalTitle: "阿斯塔利亚联邦幕后奠基者 · 苍银星庭之主",
        titleEvolution: ["488年 无名旅者", "490年 世界树变法推手", "492年 联邦奠基者 / 星庭之主"],
        historicalSummary: "亲手终结精灵王庭旧制、促成联邦国家·阿斯塔利亚诞生的核心变数。",
        folkloreSummary: "民间称作「改写星轨之人」，有人敬为圣贤，帝国斥为乱世枭雄。",
        knownTruths: ["蚀界私通真相", "苍银星庭坐标", "第三次交汇倒计时"]
      },
      npc_sylva: {
        id: "npc_sylva",
        name: "希尔薇娅·月枝",
        race: "精灵",
        tier: "第四层级",
        level: 14,
        mvuSynced: true,
        mvuFavor: 96,
        mvuLocation: "联邦首都·银帆城",
        mvuMood: "沉稳信赖",
        polityId: "lusentia",
        house: "月枝氏族",
        relationToPlayer: "挚爱 / 誓约同盟",
        present: true,
        initialSetting: "原精灵王庭郁郁不得志的末代巡林官",
        currentHistoricalTitle: "联邦国家·阿斯塔利亚首任执剑议长",
        titleEvolution: ["488年 王庭巡林官", "490年 革新派领袖", "492年 联邦首任执剑议长"],
        historicalSummary: "与你并肩推翻腐朽长老院，亲手签署《联邦宪章》，将衰落王庭带入多族裔新生。",
        objectiveProfile: "冷静克制、重视契约与平民安危，精通自然剑术与月刃结界；痛恨血统特权与蚀界交易，绝不以无辜者为代价换取胜利。",
        familyHistory: {
          startYear: 488,
          summary: "出身卢森提亚古老月枝氏族旁支。父辈曾任王庭巡林校尉，因反对守旧长老院闭关与血统清洗遭排挤失势，令希尔薇娅自幼看透王庭腐朽。",
          milestones: [
            "复兴468年：生于世界树西麓月枝林邸，随父习得月刃基础剑术。",
            "复兴479年：同宗堂兄莫瓦尔私触蚀界秘典遭逐，月枝氏族内部彻底分裂。",
            "复兴486年：父辈郁郁而终后被发配边陲林地任末代巡林官，直至488年风暴前夕。"
          ],
          familySecret: "月枝林旧宅地窖里仍封存着父亲当年未能呈上长老院的《多族裔共治建言残稿》。"
        },
        folkloreSummary: "歌谣里传唱她与无名旅者共立誓约，以月刃劈开千年陈规。",
        knownTruths: ["蚀界私通真相", "苍银星庭坐标"]
      },
      npc_kaelen: {
        id: "npc_kaelen",
        name: "凯伦·铁鬃",
        race: "兽族（自由民）",
        tier: "第三层级",
        level: 11,
        mvuSynced: true,
        mvuFavor: 82,
        mvuLocation: "银帆城卫戍营",
        mvuMood: "斗志昂扬",
        polityId: "lusentia",
        house: "铁鬃氏族",
        relationToPlayer: "生死战友 / 盟友",
        present: false,
        initialSetting: "被帝国追捕的卡拉什逃亡战士",
        currentHistoricalTitle: "联邦第一多族裔卫戍军总指挥",
        titleEvolution: ["488年 逃亡兽族战士", "490年 世界树护卫队长", "492年 联邦卫戍军总指挥"],
        historicalSummary: "率兽族自由民守住银帆城防线，成为联邦废奴法最坚定的铁壁。",
        objectiveProfile: "豪爽刚直、护短重义，精通重斧近战与草原冲锋阵法；对奴隶制深恶痛绝，厌恶弯弯绕绕的宫廷阴谋。",
        folkloreSummary: "城门口新兵都爱听他当年一斧劈断奴隶枷锁的旧事。",
        knownTruths: ["世界树之夜内情"]
      },
      npc_lyra: {
        id: "npc_lyra",
        name: "莱拉·星帆",
        race: "人类/精灵混血",
        tier: "第二层级",
        level: 7,
        mvuSynced: true,
        mvuFavor: 88,
        mvuLocation: "联邦星海观象院",
        mvuMood: "专注求知",
        polityId: "lusentia",
        house: "月枝氏族",
        relationToPlayer: "亲传门徒 / 义女",
        present: false,
        initialSetting: "银帆城孤儿院的混血少女",
        currentHistoricalTitle: "联邦星海观象院首席学徒",
        titleEvolution: ["489年 银帆城孤女", "491年 拜师习法", "492年 观象院首席学徒"],
        historicalSummary: "联邦首批不受血统歧视的新生代象征，正协助测绘第三次位面交汇潮汐。",
        objectiveProfile: "敏锐聪慧、好奇心旺盛，擅长星象奥术测算但正面近战偏弱（二层级战力）；极度珍视师承与收养她的月枝氏族。",
        familyHistory: {
          startYear: 488,
          summary: "母亲是流亡银帆港的落魄人类观星学徒，父亲疑为远洋精灵水手。复兴484年海难后成为银帆城孤儿，靠替船坞抄写星历图勉强糊口。",
          milestones: [
            "复兴477年：生于银帆城下城区破旧灯塔旁，自幼展现对星象魔力的异常亲和。",
            "复兴484年：母亲在风暴海难中失踪，留下半枚刻有未知星环的黄铜星盘。",
            "复兴488年：因混血身份屡遭王庭学院拒之门外，只能在孤儿院阁楼偷偷临摹星图。"
          ],
          familySecret: "她母亲留下的那半枚黄铜星盘，背面隐约刻着与苍银星庭同源的古老虚海坐标。"
        },
        folkloreSummary: "人们说她眼底映着苍银星庭的微光。",
        knownTruths: ["交汇潮汐测算"]
      },
      npc_morvath: {
        id: "npc_morvath",
        name: "莫瓦尔·黯枝",
        race: "黑暗精灵",
        tier: "第四层级",
        level: 15,
        mvuSynced: true,
        mvuFavor: -75,
        mvuLocation: "外海暗澜群岛",
        mvuMood: "阴鸷戒备",
        polityId: "shattered_isles",
        house: "月枝氏族（黯枝分家）",
        relationToPlayer: "宿敌 / 暗澜密谋者",
        present: false,
        initialSetting: "外海暗澜群岛的黑暗精灵密使",
        currentHistoricalTitle: "暗澜流亡议会主祭（联邦头号通缉犯）",
        titleEvolution: ["488年 暗澜密使", "490年 蚀界私通主谋（败逃）", "492年 暗澜流亡主祭"],
        historicalSummary: "曾试图借蚀界之力颠覆王庭，被你与希尔薇娅挫败后退守外海伺机反扑。",
        objectiveProfile: "阴鸷偏执、精通蚀界暗法与谍报渗透，对旧王庭与正统月枝一脉抱有强烈执念；行事重利谋定而后动，绝非无脑狂徒。",
        folkloreSummary: "孩童夜啼时，大人会说黯枝主祭正乘黑雾船巡海。",
        knownTruths: ["蚀界裂隙秘钥"]
      },
      npc_valentin: {
        id: "npc_valentin",
        name: "瓦伦丁·铁冠",
        race: "人类",
        tier: "第四层级",
        level: 15,
        mvuSynced: true,
        mvuFavor: -30,
        mvuLocation: "帝国西境要塞",
        mvuMood: "冷峻审视",
        polityId: "augustum",
        house: "铁冠军阀世家",
        relationToPlayer: "帝国强硬对手",
        present: false,
        initialSetting: "奥古斯提姆西境铁骑统帅",
        currentHistoricalTitle: "帝国西境戒严大元帅",
        titleEvolution: ["488年 帝国边防将军", "492年 西境戒严大元帅"],
        historicalSummary: "主导对阿斯塔利亚联邦的战略禁运，视多族裔联邦为帝制心腹大患。",
        objectiveProfile: "铁腕务实、忠于帝国法统与军纪的贵族宿将，擅长大兵团重骑指挥与外交施压；尊重强者但不轻易背弃帝国核心利益。",
        folkloreSummary: "边境商贩提起他的铁盔便噤若寒蝉。",
        knownTruths: ["帝国西征密案"]
      },
      npc_freya: {
        id: "npc_freya",
        name: "弗蕾雅·破浪",
        race: "人类",
        tier: "第三层级",
        level: 12,
        mvuSynced: true,
        mvuFavor: 70,
        mvuLocation: "北方风切港",
        mvuMood: "务实友善",
        polityId: "norsgard",
        house: "破浪海商家族",
        relationToPlayer: "星海商约盟友",
        present: false,
        initialSetting: "北方风切港远洋舰长",
        currentHistoricalTitle: "诺斯加德海商议会执政官",
        titleEvolution: ["488年 远洋舰长", "492年 海商议会执政官"],
        historicalSummary: "促成诺斯加德与联邦缔结星海商约，正共同筹建虚海航标网。",
        objectiveProfile: "精明果敢、信守商约与航道自由，通晓远洋航海术与海战指挥；在商言商但绝不屈服于帝国封锁。",
        folkloreSummary: "水手们称她的旗舰曾穿过三次虚海迷雾而不沉。",
        knownTruths: ["虚海航标图纸"]
      }
    };

    base.lineageEdges = [
      { id: "e1", fromId: "player", toId: "npc_sylva", kind: "spouse", label: "誓约同盟 / 挚爱", branchId: "main", publicFace: "联邦执剑议长与幕后奠基者", aToB: "将新世界的火种与后背托付给她", bToA: "既视你为毕生挚爱，也暗自担心苍银星庭的登神之路会让你离凡世越来越远", secret: "两人曾在世界树穹顶下立过唯有彼此知晓的星辉私誓", trust: 96, tension: 18 },
      { id: "e2", fromId: "player", toId: "npc_lyra", kind: "mentor", label: "亲传门徒 / 传承", branchId: "main", publicFace: "星庭之主与观象院首席学徒", aToB: "寄望她成为不受血统束缚的新世代领路人", bToA: "敬仰如师如父，私下拼命熬夜钻研星图只想早日替你分忧", secret: "她偷偷保留着你当年在孤儿院门口随手递给她的一枚旧铜星徽", trust: 91, tension: 10 },
      { id: "e3", fromId: "npc_sylva", toId: "npc_lyra", kind: "heir", label: "义女 / 联邦衣钵", branchId: "main", publicFace: "执剑议长与月枝氏族养女", aToB: "嘴上要求极严，实则已把莱拉当成未来托付联邦的接班人", bToA: "极力想让希尔薇娅骄傲，却偶尔害怕自己混血的身份会给义母招来旧贵族非议", secret: "希尔薇娅私下悄悄压下了三份针对莱拉血统的议会弹劾案，从未告诉她", trust: 88, tension: 24 },
      { id: "e4", fromId: "player", toId: "npc_kaelen", kind: "comrade", label: "生死战友 / 共创联邦", branchId: "main", publicFace: "联邦卫戍总指挥与奠基者", aToB: "最信得过的战阵铁壁", bToA: "甘愿为你赴汤蹈火，但对联邦文官的拖沓议程颇有微词", secret: "他在帝国边关还留有一笔未了的族人血债，一直瞒着没想拖联邦下水", trust: 86, tension: 20 },
      { id: "e5", fromId: "npc_sylva", toId: "npc_morvath", kind: "vendetta", label: "月枝同宗决裂", branchId: "main", publicFace: "联邦议长与头号通缉犯", aToB: "痛恨他勾结蚀界出卖族人，但偶尔仍会想起少年时同在月枝林习剑的旧影", bToA: "既恨她亲手毁掉古老精灵王庭的荣耀，又病态地想向她证明只有绝对力量才能熬过交汇", secret: "复兴490年世界树之夜，希尔薇娅的最后一剑故意偏了半寸，才让重伤的莫瓦尔逃入外海", trust: 6, tension: 95 },
      { id: "e6", fromId: "player", toId: "npc_morvath", kind: "rival", label: "宿敌（败走暗澜）", branchId: "main", publicFace: "联邦缔造者与蚀界密谋者", aToB: "高度警惕他在外海暗澜群岛卷土重来", bToA: "视你为毁掉自己千年谋划的最大变数，暗中收集关于苍银星庭的一切情报", secret: "他手握半块能提前诱发南部蚀界共鸣的古残片", trust: 5, tension: 92 },
      { id: "e7", fromId: "npc_kaelen", toId: "npc_valentin", kind: "vendetta", label: "帝国追缉旧仇", branchId: "main", publicFace: "联邦卫戍总指挥与帝国西境元帅", aToB: "绝不忘当年铁冠骑兵追杀铁鬃氏族逃奴的旧恨", bToA: "视凯伦为帝国叛奴与军纪之耻，却暗自承认他是罕见的实战猛将", secret: "两人三年前曾在黑水河畔单挑百合未分胜负，各自留下暗伤", trust: 10, tension: 89 },
      { id: "e8", fromId: "npc_valentin", toId: "npc_sylva", kind: "schemer", label: "西境禁运对手", branchId: "main", publicFace: "帝国西境大元帅与联邦执剑议长", aToB: "表面严词封锁，私下却佩服她把一盘散沙的精灵半岛整合成铁板一块", bToA: "提防他随时挥军南下，同时也知道他是帝国少有讲军誉、可谈判的务实派", secret: "两人曾通过诺斯加德海商暗中交换过一次关于亡灵位面异动的边境密报", trust: 32, tension: 76 },
      { id: "e9", fromId: "npc_freya", toId: "npc_sylva", kind: "ally", label: "星海商约盟友", branchId: "main", publicFace: "诺斯加德执政官与联邦议长", aToB: "欣赏希尔薇娅说话算话，但也暗中盯着联邦蒸汽帆船会不会抢走北方商队饭碗", bToA: "把弗蕾雅当打破帝国海上封锁的命脉盟友，处处礼遇却不肯让渡银帆港关税主权", secret: "弗蕾雅私下替联邦运送过两批未登记的奥术核心原料，以此换取苍银星庭航标优先权", trust: 74, tension: 35 }
    ];

    base.characters.player.house = "星陨·亚尔维斯氏族";
    base.houseGenealogies = {
      player: {
        id: "house_player",
        ownerCharId: "player",
        houseName: "星陨·亚尔维斯氏族",
        race: "人类（含微末古星灵血脉）",
        spanYears: 350,
        startYear: 488,
        foundedYearLabel: "复兴纪元 138 年",
        ancestralSeat: "西境星落岬旧堡（后迁银帆城南麓）",
        motto: "星沉长夜时，执炬者不退",
        crestDesc: "深靛盾面上斜贯一道苍银流星，下托三枚交叠的渡海罗盘环",
        overview: "自复兴138年由旧历观星骑士立族起，星陨氏族历三百五十载六代起伏：先以护航星图与奥术铸造兴盛于西境商道，中世因与月枝精灵游学者联姻而融入古星血脉、又因卷入帝国边境摩擦失却祖堡，至近代父辈隐居银帆港重整旧档，终在你这一代借时代变局重燃门楣。",
        heirlooms: [
          { name: "残缺星轨浑天铜盘", origin: "第1代始祖于复兴145年自外海古遗迹拓印铸成，可感应位面交汇潮汐微震，现存于你身侧。" },
          { name: "《西境海图与暗潮手记》", origin: "第3代女家主亲笔抄录的秘传航册，夹页中记录着三条绕开帝国海关的隐秘海道。" }
        ],
        familySecret: "第2代先祖曾与月枝氏族一位高阶观星使立下「三百年守望之约」——待第三次位面交汇前兆降临，须凭浑天铜盘开启西境古塔的封存星门。",
        linkedHouses: [
          { targetCharId: "npc_sylva", targetHouseName: "月枝精灵世家", relationType: "bloodline", fromGen: 2, label: "母系同源血统 · 精灵联姻", detail: "第2代家主卡西乌斯迎娶月枝氏族游学者艾琳，令星陨后裔与月枝氏族同流一脉古星灵血统。" },
          { targetCharId: "npc_freya", targetHouseName: "破浪海商世家", relationType: "marriage", fromGen: 2, label: "跨海联姻分枝", detail: "第2代长女莉亚娜远嫁诺斯加德破浪氏族，两家在霜港与银帆港维持着跨越两百余年的海商旧谊。" },
          { targetCharId: "npc_valentin", targetHouseName: "铁冠军事世家", relationType: "rival", fromGen: 4, label: "失堡旧怨", detail: "第4代堡主因拒向帝国鹰派交出星轨铜盘与古海图，遭铁冠骑兵团联手施压封锁，最终变卖祖堡。" }
        ],
        generations: [
          { gen: 1, eraLabel: "第 1 代 · 开基始祖", phase: "肇兴", patriarch: "雷文·亚尔维斯", spouse: "瑟琳娜（旧港测绘师）", title: "星落岬守望骑士", lifespan: "复兴 112–186 年", deed: "复兴138年凭改良星轨航标率商队穿越暗礁海，获封西境星落岬微末采邑，正式定下「星陨」族号与家训。", branches: ["幼弟洛兰一脉：留守奥古斯提姆北境从军，后渐与主家音讯疏远"] },
          { gen: 2, eraLabel: "第 2 代 · 守望拓业", phase: "拓业", patriarch: "卡西乌斯·亚尔维斯", spouse: "艾琳·月枝（月枝精灵游学者）", title: "西境星塔典仪官", lifespan: "复兴 156–234 年", deed: "迎娶月枝氏族远房游学者艾琳并秘密缔结「三百年守望之约」，将家族工坊扩建为兼营奥术罗盘与海图测绘的西境名门。", branches: ["长女莉亚娜一脉：远嫁诺斯加德破浪海商世家，至今在霜港仍有旧谊"] },
          { gen: 3, eraLabel: "第 3 代 · 黄金盛世", phase: "鼎盛", patriarch: "伊索尔德·亚尔维斯", spouse: "马尔科姆（远洋船长）", title: "银帆商盟执事长", lifespan: "复兴 215–292 年", deed: "氏族首位女家主，亲绘《西境海图与暗潮手记》，鼎盛时坐拥十二艘远洋星帆船，资助过多座边境灯塔。", branches: ["次子索伦一脉：分家南迁索伦蒂斯经营香料与药剂行，形成南洋旁支"] },
          { gen: 4, eraLabel: "第 4 代 · 边烽失堡", phase: "中衰", patriarch: "奥德里克·亚尔维斯", spouse: "薇拉（旧贵族遗孤）", title: "星落岬末代堡主", lifespan: "复兴 280–354 年", deed: "复兴332年拒绝向帝国铁冠军系交出古海图与星轨铜盘，遭联手排挤并因海难折损主力船队，被迫变卖祖堡退居银帆城。", branches: ["族叔加雷斯一脉：变卖田产后转投卡拉什边贸商队，销声匿迹数十年"] },
          { gen: 5, eraLabel: "第 5 代 · 潜晦守火", phase: "潜晦", patriarch: "维克托·亚尔维斯", spouse: "克拉拉（银帆港医官）", title: "旧港档案修补师 / 隐退剑士", lifespan: "复兴 422–484 年（父辈）", deed: "隐去昔日贵族头衔，在银帆城默默收集散落的家谱与先祖残卷，临终前将残缺星轨浑天铜盘交托予你，叮嘱静待星潮再起。", branches: ["远房堂兄艾德温：仍在帝国南方商会任职，与你偶有匿名书信往来"] },
          { gen: 6, eraLabel: "第 6 代 · 当世承继", phase: "当世", patriarch: "你（主角）", spouse: "—", title: "星陨氏族当代传人 · 执炬变革者", lifespan: "复兴 488 年起步入时代正史", deed: "承继三百五十载沉浮血脉与先祖残盘，于复兴488年脆弱和平中踏上阿斯塔利亚舞台，以一己之力改写诸国与家族命运。", branches: [] }
        ],
        updatedAt: Date.now()
      },
      npc_sylva: {
        id: "house_npc_sylva",
        ownerCharId: "npc_sylva",
        houseName: "月枝精灵世家",
        race: "高等精灵（长生古族）",
        spanYears: 800,
        startYear: 488,
        foundedYearLabel: "复兴前 312 年",
        ancestralSeat: "卢森提亚·世界树西麓银月林庭",
        motto: "银枝虽折，月影长照众生",
        crestDesc: "霜白底纹上绘一柄缠绕新月嫩枝的细剑，枝梢垂落七枚星露",
        overview: "跨越八百载六代长生世系的卢森提亚古剑贵族。自二次位面交汇前便拱卫世界树外环，中世因蚀界禁术之争与同宗暗澜一脉决裂，又曾有游学支脉下嫁西境人类星陨氏族而播下同源血统；至复兴488年由希尔薇娅执剑破旧立新。",
        heirlooms: [
          { name: "霜月细剑「星折」", origin: "第1代林庭剑圣以世界树枯枝与星银锻成，遇蚀界雾气剑脊会泛起冷青微光。" }
        ],
        familySecret: "月枝主家秘阁封存着一份手抄血脉册，记载着当年远嫁星陨氏族的艾琳实为月枝观星嫡脉，其后人天生带有微弱的世界树亲和。",
        linkedHouses: [
          { targetCharId: "player", targetHouseName: "星陨·亚尔维斯氏族", relationType: "bloodline", fromGen: 4, label: "血统外传 · 带有月枝血脉的家族", detail: "第4代游学者艾琳·月枝远嫁人类星陨氏族，令星陨一脉至今流淌着月枝精灵的古星血统。" },
          { targetCharId: "npc_morvath", targetHouseName: "暗澜流亡氏族", relationType: "offshoot", fromGen: 2, label: "同宗分裂 · 暗精灵支脉", detail: "第2代二次交汇时期，次子一脉因触碰蚀界禁术被逐出林庭，远遁外海演变为今日莫瓦尔所属的暗澜支脉。" }
        ],
        generations: [
          { gen: 1, eraLabel: "第 1 代 · 林庭始祖", phase: "肇兴", patriarch: "奥瑞利安·月枝", spouse: "塞莱丝特（观星祭司）", title: "世界树西麓守林剑圣", lifespan: "复兴前 340 – 复兴前 82 年", deed: "在第二次位面交汇前夕建立银月林庭剑卫，率精灵游侠抵御南部亡灵渗透，奠定月枝氏族在王庭的军政清望。", branches: ["林庭祭司旁支：专司世界树花期与星象记录"] },
          { gen: 2, eraLabel: "第 2 代 · 蚀界裂宗", phase: "裂变", patriarch: "西尔瓦努斯·月枝", spouse: "莉兰妮（银叶贵族）", title: "王庭护法剑主", lifespan: "复兴前 195 – 复兴 68 年", deed: "二次交汇惨烈收尾后，胞弟一脉主张借蚀界之力复兴王庭，西尔瓦努斯忍痛挥剑逐其出海，埋下数百年同宗血仇。", branches: ["逐出支脉（暗澜前身）：率残部退往暗澜群岛，渐与蚀界共鸣"] },
          { gen: 3, eraLabel: "第 3 代 · 银月鼎盛", phase: "鼎盛", patriarch: "艾拉瑞亚·月枝", spouse: "范德林（奥术建筑师）", title: "王庭首席女议官", lifespan: "复兴 24 – 复兴 260 年", deed: "主持重修银帆港与世界树外环结界，推动精灵与外界商船有限通商，是月枝氏族威望最盛的一代。", branches: [] },
          { gen: 4, eraLabel: "第 4 代 · 星海通婚", phase: "拓业", patriarch: "洛萨林·月枝", spouse: "米拉贝尔（白塔学者）", title: "王庭星象典籍官", lifespan: "复兴 132 – 复兴 368 年", deed: "纵容爱女艾琳离岛游学并下嫁西境人类星陨氏族，虽遭长老院申斥，却悄然在人类世界播下了月枝血脉与守望旧约。", branches: ["艾琳·月枝一脉：融入星陨·亚尔维斯氏族，血脉延续至今"] },
          { gen: 5, eraLabel: "第 5 代 · 长老院暗礁", phase: "中衰", patriarch: "凯勒布林·月枝", spouse: "伊莉丝（林庭剑师）", title: "旧王庭左翼指挥官（父辈）", lifespan: "复兴 275 – 复兴 486 年", deed: "因反对保守派长老私通蚀界而被排挤出核心，临终前将霜月细剑「星折」与革新遗志交予独女希尔薇娅。", branches: [] },
          { gen: 6, eraLabel: "第 6 代 · 当世执剑", phase: "当世", patriarch: "希尔薇娅·月枝", spouse: "—", title: "月枝当代家主 · 联邦执剑议长", lifespan: "复兴 488 年起执剑变法", deed: "斩断腐朽长老院枷锁，收养混血孤女莱拉打破血统门第，携手你开启多族裔联邦新纪元。", branches: ["义女莱拉一脉：承继月枝与苍银星庭双重学统"] }
        ],
        updatedAt: Date.now()
      },
      npc_valentin: {
        id: "house_npc_valentin",
        ownerCharId: "npc_valentin",
        houseName: "铁冠军事世家",
        race: "人类（帝国北境将门）",
        spanYears: 500,
        startYear: 488,
        foundedYearLabel: "复兴前 12 年",
        ancestralSeat: "奥古斯提姆帝国·西境铁冠要塞",
        motto: "法统以铁铸，疆界以血守",
        crestDesc: "玄黑铁盾中央嵌一顶带双翼剑棘的暗金铁冠",
        overview: "自二次位面交汇末期以军功起家的帝国五大将门之一，五百年来七代皆掌西境重骑。忠于帝国法统与军纪，却也因铁腕扩张在第四代逼退星陨氏族、第五代追剿草原逃奴而与西境多方结下深怨。",
        heirlooms: [
          { name: "铁冠统帅黑钢权杖", origin: "复兴元年由初代帝国皇帝亲赐，历代铁冠家主凭此杖可先斩后奏节制西境诸营。" }
        ],
        familySecret: "第3代先祖曾在一份密折中警告皇帝：若帝国一味靠奴隶制与军事高压维系扩张，终会在第三次交汇前夕四面树敌——此折至今藏于铁冠要塞密室。",
        linkedHouses: [
          { targetCharId: "player", targetHouseName: "星陨·亚尔维斯氏族", relationType: "rival", fromGen: 4, label: "西境封锁旧怨", detail: "第4代家主在复兴332年带队封锁星落岬航道，迫使星陨氏族变卖祖堡远走银帆城。" },
          { targetCharId: "npc_kaelen", targetHouseName: "铁鬃草原氏族", relationType: "rival", fromGen: 6, label: "边关追缉血仇", detail: "帝国西境骑兵团长期清剿越境兽族，令铁冠世家与铁鬃氏族积怨如山。" }
        ],
        generations: [
          { gen: 1, eraLabel: "第 1 代 · 铁血封侯", phase: "肇兴", patriarch: "马库斯·铁冠", spouse: "海伦娜（皇室旁系）", title: "初代铁冠伯爵", lifespan: "复兴前 42 – 复兴 38 年", deed: "复兴前12年率重骑死守帝国西境山口挡住亡灵偏师，复兴元年获赐「铁冠」封号与世袭要塞。", branches: [] },
          { gen: 2, eraLabel: "第 2 代 · 铸垒固边", phase: "拓业", patriarch: "提比略·铁冠", spouse: "奥古斯塔（军械世家）", title: "西境总督", lifespan: "复兴 18 – 复兴 96 年", deed: "扩建黑水河防线与铁冠要塞，将重骑兵规写入帝国陆军操典。", branches: ["次子一脉：调任帝都禁卫军，成为皇室近臣"] },
          { gen: 3, eraLabel: "第 3 代 · 鼎盛元帅", phase: "鼎盛", patriarch: "卢修斯·铁冠", spouse: "科妮莉亚（枢密院之女）", title: "帝国大元帅", lifespan: "复兴 120 – 复兴 204 年", deed: "北压草原、西慑海盗，声望一时无两，却暗中写下忧虑奴隶制反噬的密折封存密室。", branches: [] },
          { gen: 4, eraLabel: "第 4 代 · 鹰派锁海", phase: "扩张", patriarch: "赛维鲁斯·铁冠", spouse: "莉薇娅（贵族商团）", title: "西境封锁总司令", lifespan: "复兴 288 – 复兴 366 年", deed: "力主对西境自由商港实施铁腕关税，复兴332年带兵施压星陨氏族交出古海图，自此与星陨一脉结下深怨。", branches: ["远房支脉：经商派转驻帝国南方行省，主张与银帆港通商"] },
          { gen: 5, eraLabel: "第 5 代 · 边烽宿将", phase: "守成", patriarch: "康斯坦丁·铁冠", spouse: "瓦莱丽亚（铁壁女骑士）", title: "黑水河防务统帅（父辈）", lifespan: "复兴 412 – 复兴 480 年", deed: "严苛治军一生未尝败绩，却也在高压征奴与边关清剿中埋下兽族与流民的反叛火种。", branches: [] },
          { gen: 6, eraLabel: "第 6 代 · 当世铁壁", phase: "当世", patriarch: "瓦伦丁·铁冠", spouse: "—", title: "铁冠当代家主 · 帝国西境大元帅", lifespan: "复兴 488 年起镇守西境", deed: "恪守军誉与帝国法统的务实铁腕宿将，面对新兴多族裔联邦与交汇阴云，正站在忠君与破局的十字路口。", branches: [] }
        ],
        updatedAt: Date.now()
      }
    };
    base.playerGenealogy = base.houseGenealogies.player;

    // 5. IF 平行世界 & 未来世界视界（可干预推进、可打捞奇物进主世界、可收束/击碎！）
    base.branches.push(
      {
        id: "if_erosion_fall",
        name: "IF 平行世界 · 蚀界焦土线",
        kind: "if",
        parentBranchId: "main",
        forkEventId: "ev_demo_490",
        forkHypothesis: "若复兴490年你未介入世界树之夜，任由莫瓦尔引爆蚀界残痕……",
        divergencePct: 78.4,
        resonance: 62,
        stability: 44,
        step: 1,
        eraName: "枯树灰烬纪",
        targetYear: 492,
        summary: "世界树枯萎，卢森提亚半岛沦为蚀界焦土；奥古斯提姆帝国趁机封锁海峡并吞并南部行省，暗澜流亡政权割据外海。",
        worldBible: {
          atmosphere: "半岛终年笼罩在紫灰色的蚀界薄雾里，昔日璀璨的世界树只剩炭黑巨干，银帆港改悬奥古斯提姆双鹰黑旗，海风里带着焦木与铁锈气味。",
          divergentLaw: "没有多族裔联邦也没有苍银星庭——大陆滑向铁血军管与血统隔离，凡携带微弱蚀界污染者皆被帝国流放或处决。",
          dailyLife: "幸存的精灵与混血平民缩居在宵禁隔离区，用帝国配给粮票换取发霉黑面包；酒馆里没人敢提旧王庭，只在深夜低声传唱《焦叶挽歌》。"
        },
        sceneSnippet: "残雨敲打在银帆城半塌的钟楼上，一只左目缠满浸药白布的精灵女子擦净缺口月刃。楼下帝国重骑的铁蹄踏过积水，通缉令上写着她的名字——「灰烬守钟人·希尔薇娅」。她望着空无一人的海峡轻声自语：若两年前真有谁能推开穹顶那扇门，这片海或许不会变成焦炭。",
        seepageLevel: "whisper",
        seepageAnchor: "虚海裂隙偶有灰烬漂流：另一条世界线里，世界树已化为焦炭，幸存的月枝遗民正徒劳呼唤从未到来的旅者。",
        prophecyState: "none",
        interventions: [
          { id: "iv_1", title: "向废墟投送「苍银星庭」微光信标", impact: "共振+16 / 稳定+10 · 希尔薇娅或许会发现平行世界的你", tone: "hope" },
          { id: "iv_2", title: "暗中截断奥古斯提姆南下粮道", impact: "共振+10 / 稳定-8 · 帝国南征受挫，流民反攻银帆港", tone: "chaos" },
          { id: "iv_3", title: "任由莫瓦尔吞噬残余世界树核心", impact: "共振+22 / 稳定-18 · 蚀界彻底降临，异线奇物剧烈外溢", tone: "dark" }
        ],
        salvageRelics: [
          { id: "rel_1", name: "焦黑的世界树银叶", kind: "异线遗物", desc: "来自枯树灰烬纪的炭化叶片，在主世界世界树附近会发出微弱哀鸣，令精灵族感到莫名心悸。", salvaged: false },
          { id: "rel_2", name: "灰烬守钟人的残破手札", kind: "平行密卷", desc: "署名希尔薇娅的血污日记残页，记录着一条从未诞生过联邦、你从未到来的悲怆时间线。", salvaged: false }
        ],
        polityOverrides: {
          lusentia: { name: "卢森提亚蚀界焦土", regime: "无主污染废墟", status: "世界树枯萎·生灵涂炭", power: 18, stability: 12, color: "#c084fc" },
          augustum: { name: "大奥古斯提姆帝国", regime: "战时戒严帝国", status: "趁乱扩张·强征重税", power: 94, stability: 55 },
          solentis: { name: "索伦蒂斯难民王国", regime: "危机王权", status: "难民涌入·边境失守", power: 46, stability: 34 }
        },
        characterFates: {
          npc_sylva: "孤身死守断壁三年，左目遭蚀界污染，沦为「灰烬守钟人」（未曾建起联邦）。",
          npc_kaelen: "在帝国边境围剿中战死，铁鬃氏族流散草原。",
          npc_lyra: "未能走出沦陷的银帆城，音讯全无。",
          npc_morvath: "加冕为「蚀雾僭主」，盘踞枯萎的世界树残骸。"
        },
        lineageOverrides: [
          { fromId: "npc_sylva", toId: "npc_morvath", kind: "rival", label: "废墟血仇（孤身复仇）" }
        ],
        events: [
          { year: 490, title: "世界树穹顶沦陷，蚀界雾潮吞没半岛", summary: "缺乏你的干预，长老院一夜倾覆。" },
          { year: 491, title: "帝国铁骑南下，借清剿异端之名瓜分疆域", summary: "大陆彻底倒向高压集权。" },
          { year: 492, title: "焦土遗民向虚海发出求救回响", summary: "绝望的祈愿在位面交汇前夕渗向平行世界。" }
        ]
      },
      {
        id: "future_505",
        name: "未来视界 · 复兴 505 年（星海大联邦）",
        kind: "future",
        parentBranchId: "main",
        forkEventId: "ev_demo_492_god",
        forkHypothesis: "沿当前「联邦国家·阿斯塔利亚 + 苍银星庭」轨迹向后推演 13 年（跨过第三次位面交汇）",
        divergencePct: 69.2,
        resonance: 54,
        stability: 72,
        step: 1,
        eraName: "星海大联邦纪元",
        targetYear: 505,
        summary: "联邦国家·阿斯塔利亚挺过复兴498年第三次位面交汇，吸收诺斯加德与部分索伦蒂斯城邦升格为「阿斯塔利亚星海联邦」，但东岸裂隙仍面临亡灵位面反扑预警。",
        worldBible: {
          atmosphere: "银帆港已扩建为三层立体星港，奥术空艇拖着淡蓝尾焰穿梭云端；世界树顶冠与高悬虚海的苍银星庭遥相辉映，入夜时整座半岛如星河倒悬。",
          divergentLaw: "《星海大宪章》彻底废除了世袭血统壁垒，多族裔议会与跨位面航行局并立，人类、精灵与兽族学徒同乘星舰勘测虚海新岛。",
          dailyLife: "街头报童叫卖印着各异位面潮汐时刻表的《星海日报》，老兵在港口咖啡馆争论东岸亡灵防线的军费预算，孩子把双环联邦币抛向喷泉许愿当上星舰领航员。"
        },
        sceneSnippet: "复兴505年秋，星港观象塔顶层灯火通明。已成长为大奥术师的莱拉展开东岸潮汐星图，指尖划过三处泛红的裂隙坐标；窗外传来卸任议长希尔薇娅与年轻女孩艾琳·月枝的笑声。黄金十年正盛，但星图边缘那抹来自亡灵位面的冷光，提醒着所有人新的风暴正在逼近。",
        seepageLevel: "off",
        seepageAnchor: "来自十三年后的星象预言：复兴498年冬，亡灵潮将直扑联邦东岸星港。",
        prophecyState: "active",
        interventions: [
          { id: "iv_f1", title: "提前在东岸星港修筑圣光共鸣塔", impact: "共振+12 / 稳定+14 · 提前化解 498 年亡灵潮危机", tone: "hope" },
          { id: "iv_f2", title: "推动奥古斯提姆宪政派暗中倒戈", impact: "共振+15 / 稳定-6 · 帝国提前分裂或转向立宪联邦", tone: "chaos" },
          { id: "iv_f3", title: "开启苍银星庭远洋星舰试航", impact: "共振+18 / 稳定+4 · 阿斯塔利亚率先跨入虚海大航海时代", tone: "hope" }
        ],
        salvageRelics: [
          { id: "rel_f1", name: "复兴498年东岸潮汐星图残片", kind: "未来预兆", desc: "标有十三年后亡灵位面裂隙精确坐标的残缺星图，可令主世界提前洞悉未来危机。", salvaged: false },
          { id: "rel_f2", name: "星海大联邦纪念双环币", kind: "未来遗物", desc: "印着复兴505年年号与新国徽的未知铸币，莫名出现在当代集市摊位角落。", salvaged: false }
        ],
        polityOverrides: {
          lusentia: { name: "阿斯塔利亚星海联邦", regime: "跨海奥术共和联邦", status: "大陆核心强权·开启虚海远航", power: 95, stability: 84, color: "#38bdf8" },
          augustum: { name: "奥古斯提姆立宪帝国", regime: "被迫改制帝国", status: "受联邦思潮冲击·内部宪政动荡", power: 78, stability: 56 },
          vannia: { name: "梵尼亚圣光共议国", regime: "圣光联邦盟友", status: "与联邦共建交汇净化防线", power: 80, stability: 85 }
        },
        characterFates: {
          npc_sylva: "卸任执剑议长，与你共育一女「艾琳·月枝」，并被载入联邦国史首卷。",
          npc_kaelen: "受封联邦大元帅，其子接掌西部巡天骑兵团。",
          npc_lyra: "成长为第四层级大奥术师，出任联邦虚海航道总督。",
          npc_morvath: "在复兴498年交汇大战中与蚀界裂隙一同陨落。"
        },
        lineageOverrides: [
          { fromId: "player", toId: "future_heir_elene", kind: "heir", label: "未来血脉子嗣：艾琳·月枝（复兴496年生）" }
        ],
        events: [
          { year: 496, title: "联邦奥术空艇首航成功，星庭-月枝新世代诞生", summary: "跨族裔黄金十年拉开序幕。" },
          { year: 498, title: "【宿命预言】第三次位面交汇爆发，东岸星港告急", summary: "若未提前封堵暗澜裂隙，联邦东岸将蒙受惨重伤亡。" },
          { year: 505, title: "星海大联邦确立，人类与非人纪元开启", summary: "阿斯塔利亚正式迈入跨位面大航海时代。" }
        ]
      }
    );

    // 6. 未爆延迟余波
    base.ripples = [
      {
        id: "rip_demo_1",
        title: "奥古斯提姆禁运反噬与边境走私潮",
        planeId: "astaria",
        polityId: "augustum",
        createdDay: 492 * 365 + 120,
        triggerDay: 492 * 365 + 150,
        effectText: "帝国禁运满30日后，南方商会开辟暗海走私航线，帝国边境关税收不抵支。",
        resolved: false
      },
      {
        id: "rip_demo_2",
        title: "苍银星庭三倍流速下的第一代秘典熟成",
        planeId: "godrealm_player",
        polityId: "lusentia",
        createdDay: 492 * 365 + 100,
        triggerDay: 492 * 365 + 160,
        effectText: "主位面仅过两月，神国内已逾半年，星庭观星法典正式成书并可反哺联邦学院。",
        resolved: false
      }
    ];

    // 7. 示范世界剧情任务线（由现世世界格局反向生成，可直接驱动正文并联动命定任务助手）
    base.worldQuests = [
      {
        id: "wq_demo_star_charter",
        title: "星海宪章与铁冠暗影",
        premise: "奥古斯提姆禁运反噬引发暗海走私潮，暗澜主祭与帝国鹰派暗中接触，企图扼杀阿斯塔利亚联邦的新兴星辉航道。",
        status: "active",
        stageIndex: 0,
        polityIds: ["lusentia", "augustum", "norsgard"],
        characterIds: ["npc_sylva", "npc_valentin", "npc_freya"],
        skeleton: "阵营调停",
        micros: ["平衡势力", "舆论掌控"],
        syncToQuestAssistant: true,
        hookYieldMainBoard: false,
        stages: [
          { title: "暗流浮现", goal: "追查银帆港失踪星辉商船，揪出在议会外围通风报信的暗线", clue: "弗蕾雅的远洋账簿显示，帝国西境巡逻舰提前三天精准截获了免税货船。" },
          { title: "南北博弈", goal: "前往边境自由港与瓦伦丁·铁冠的密使对峙，争取帝国开明商派倒戈或彻底斩断暗澜补给", clue: "希尔薇娅截获一份加盖双鹰蜡印的密令，指向外海暗澜群岛。" },
          { title: "星海定约", goal: "在联邦与诺斯加德联合峰会上揭晓真相，重塑南北大陆商贸与军事新秩序", clue: "你的抉择将决定阿斯塔利亚迎来黄金商路，还是提前引爆南北全面战争。" }
        ],
        rewardOutcome: "打通跨海星辉航道，确立联邦在大陆上的商贸与外交主导权",
        createdYear: 492
      }
    ];

    // 8. 国家与个人故事集（家国列传：体现国家与具体个人的真实命运羁绊！）
    base.nationStories = [
      {
        id: "ns_demo_1", polityId: "lusentia", characterId: "player", roleTag: "幕后缔造者", year: 490,
        title: "无冕之炬：把垂死王庭推向多族裔联邦的人",
        story: "你从未在联邦议会占据一个正式席位，但银帆城的法典序言、世界树下的废奴石碑和每枚星盾币背面的双叶星环，都留着你的烙印。市民把你传成改写时代星轨的传奇，旧贵族残余却在暗室里视你为颠覆千年血统的罪魁。",
        impact: "在阿斯塔利亚境内，普通民众与革新派对主角天然抱有敬重，而旧王庭遗老则暗中忌惮。"
      },
      {
        id: "ns_demo_2", polityId: "lusentia", characterId: "npc_sylva", roleTag: "执剑议长", year: 491,
        title: "从末代巡林官到《联邦宪章》首位签署人",
        story: "昔日被精灵长老院排挤到边陲林地的希尔薇娅，在世界树之夜手刃叛党后接下了满目疮痍的半岛。两年间她顶住贵族撤资与帝国禁运，硬是把精灵王庭改造成容得下人类与兽族自由民的新生联邦。",
        impact: "希尔薇娅的声望与联邦兴衰深度绑定，联邦稳则她威望日隆，联邦动荡则旧派必先拿她开刀。"
      },
      {
        id: "ns_demo_3", polityId: "augustum", characterId: "npc_kaelen", roleTag: "帝国眼中钉", year: 489,
        title: "斩断铁枷的逃奴，成了帝国西境最头疼的敌军统帅",
        story: "奥古斯提姆西境官署至今还挂着凯伦·铁鬃的陈年通缉令。三年前他带着十二名同族冲破帝国奴隶营逃入半岛，如今却身披联邦卫戍军铠甲镇守银帆防线，成了鼓舞帝国境内兽族反抗的活旗帜。",
        impact: "帝国强硬派绝不容忍凯伦，双方在边境一触即发；帝国奴隶与自由民则暗中敬仰其名。"
      },
      {
        id: "ns_demo_4", polityId: "augustum", characterId: "npc_valentin", roleTag: "帝国铁壁", year: 492,
        title: "手握禁运大权的西境元帅，守着帝国最后的威严",
        story: "元老院高谈阔论之时，是瓦伦丁·铁冠亲赴西境雪线整顿军纪、筑起对联邦的封锁带。他比任何政客都清楚帝国的腐朽，却坚信若放任西部联邦思潮倒灌，整个帝国将在第三次位面交汇前分崩离析。",
        impact: "瓦伦丁代表帝国最清醒也最难缠的军政理性，既可能挥师南下，也可能在大劫面前促成有条件停战。"
      },
      {
        id: "ns_demo_5", polityId: "norsgard", characterId: "npc_freya", roleTag: "航道推手", year: 491,
        title: "一场豪赌：用北方舰队打通星海联邦商约",
        story: "当帝国威胁谁敢与阿斯塔利亚通商就封杀谁时，弗蕾雅·破浪力排海商议会众议，亲自率三艘破冰旗舰撞破海雾驶入银帆港。这笔豪赌让破浪家族财富翻倍，也让诺斯加德在大陆格局中一跃成为举足轻重的海洋强权。",
        impact: "诺斯加德与联邦的同盟成败直接维系于弗蕾雅的政治生命与航道安全。"
      }
    ];

    // 9. 背着主角发生的 NPC 幕后暗流（让配角之间在主角不在场时也活着！）
    base.npcUndercurrents = [
      {
        id: "uc_demo_1", charIds: ["npc_sylva", "npc_valentin"], year: 492, exposed: false,
        title: "银帆港暗码密信：南北两位宿敌的秘密情报交换",
        detail: "趁你闭关苍银星庭期间，希尔薇娅通过诺斯加德海商转交，收到瓦伦丁·铁冠亲笔封蜡的边境密报——里面没有威胁，只有一份帝国东境观测到的亡灵裂隙异常坐标。两人在公开场合剑拔弩张，私下却默契地为大交汇留了一道暗门。",
        cueHint: "希尔薇娅书案角落多出一枚刮去双鹰纹样的陌生红蜡印，若被问起她会微微一顿。"
      },
      {
        id: "uc_demo_2", charIds: ["npc_sylva", "npc_lyra"], year: 492, exposed: false,
        title: "观象院深夜熄灯后：被偷偷压下的血统弹劾案",
        detail: "几名守旧精灵议员联合上书质疑混血少女莱拉执掌观象院秘典的资格。希尔薇娅连夜驳回弹劾并扣下卷宗，没让莱拉知道半个字；但莱拉无意间在议会走廊听见只言片语，最近练法比平时更拼命，眼底藏着不想拖累义母的倔强。",
        cueHint: "莱拉见你时比平时更急于展示新测算的星图，而希尔薇娅看她的眼神带着一丝心疼。"
      },
      {
        id: "uc_demo_3", charIds: ["npc_kaelen", "npc_freya"], year: 492, exposed: false,
        title: "港口酒馆的暗中交易：拦截帝国私掠船的默契",
        detail: "凯伦私下找弗蕾雅打听一艘悬挂帝国军徽的走私船去向——船上疑有当年贩卖铁鬃族人的旧仇人。弗蕾雅卖了凯伦一个顺水人情，把航线图画在了酒杯底，但提醒他别把联邦和诺斯加德直接拖进全面海战。",
        cueHint: "凯伦腰间多了一张画着北方暗礁的海图，提到北方商船时语气透着难得的赞许。"
      }
    ];

    // 10. 示范 API 更新日志（展示每次自动调用 API 的清晰回执）
    base.syncLogs = [
      { id: "log_demo_2", time: "23:42:18", status: "ok", trigger: "每回合自动更新", mode: "世界书+最新正文", model: "gemini-2.5-flash", summary: "写入 1 条编年、2 条国史、1 条幕后暗流", detail: "新增《苍银星庭开辟》、更新联邦与帝国国史及银帆港密信暗流" },
      { id: "log_demo_1", time: "23:35:04", status: "ok", trigger: "首次自动建档", mode: "世界书+龙血数据库", model: "gemini-2.5-flash", summary: "完成 7 国格局、9 条角色视角关系与 5 篇家国故事建档", detail: "已自动直读世界书既有政权设定与龙血玄黄数据库纪要表" }
    ];

    return base;
  }

  return {
    RELATIONS: {
      spouse: "伴侣/婚约",
      lover: "爱慕/暧昧",
      blood: "血亲/同宗",
      heir: "子嗣/继承",
      mentor: "师承/授业",
      oath: "契约/血誓",
      sovereign: "君臣/隶属",
      comrade: "战友/同袍",
      ally: "盟友/合作",
      patron: "恩主/庇护",
      neutral: "故交/观望",
      schemer: "博弈/暗算",
      rival: "宿敌/竞争",
      vendetta: "血仇/决裂",
      bond: "誓约/伴侣"
    },
    DIPLOMACY: { ally: "同盟", embargo: "禁运", war: "交战", vassal: "成员邦", neutral: "中立" },
    SEEPAGE: { off: "关", whisper: "低语", relic: "遗物", visitor: "来客" },
    VIEWS: { official: "客观正史", folklore: "民间野史", secret: "势力密卷" },
    HYPOTHESES: ["若当年改制失败", "若与帝国全面开战", "若提前爆发位面交汇"],
    API_PRESETS: {
      flash: { label: "Gemini Flash", endpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", model: "gemini-2.5-flash" },
      "4h": { label: "4H 中转", endpoint: "", model: "gemini-4-hydrogen" },
      deepseek: { label: "DeepSeek", endpoint: "https://api.deepseek.com/v1/chat/completions", model: "deepseek-chat" }
    },
    OFFICIAL_PREHISTORY,
    INITIAL_PLANES,
    INITIAL_POLITIES,
    createFreshWorldState,
    createDemoSandboxState
  };
})();
