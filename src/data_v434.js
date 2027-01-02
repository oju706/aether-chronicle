// src/data_v434.js
// 《虚海纪年仪 · AETHER CHRONICLE v3.0》官方 v4.3.4 初始史料 & 零污染示范沙盒

const AETHER_DATA_MODULE = (() => {
  const OFFICIAL_PREHISTORY = [
    {
      id: "era_genesis",
      year: -30000,
      dateLabel: "创世纪元（约三万年前）",
      eraName: "创世纪元",
      eraTier: 0,
      branchTrack: "trunk",
      parentIds: [],
      planeId: "astaria",
      title: "诸神开辟阿斯塔利亚与古龙化域",
      level: "位面级",
      polityIds: ["lusentia", "vannia"],
      characterIds: [],
      loreAnchor: "世界书原典：诸神自虚海开辟物理法则稳定的主位面「阿斯塔利亚」，缔造与世界同寿的法则代行者「古龙」维系自然平衡。",
      summary: "无尽虚海的混沌潮汐中，众神锚定物理与源能法则，开辟出一块主大陆与无尽海构成的稳定位面「阿斯塔利亚」。首批智慧造物「古龙」随之诞生——它们本无固定血肉，而是高浓度自然法则的具象化，肩负调和山海地脉与压制虚海乱流之责。随着万古岁月流逝，绝大多数古龙选择与大地融为一体，庞大身躯化作龙脊山脉、星湖与奔腾大河，唯余极少数沉眠于世间秘境，成为日后凡人史诗中遥不可及的创世神迹。",
      aftermath: "神迹群山与龙脊山脉的地脉至今呼应创世源能节点，沉睡古龙偶尔的吐息与领域同化仍会在边荒掀起元素异象。",
      views: {
        official: "诸神自虚海开辟物理法则稳定的阿斯塔利亚位面，缔造首批与世界同寿的法则代行者「古龙」，多数古龙日后化作山川云海融入大地。",
        folklore: "吟游诗人唱道，第一缕晨光落在龙脊山脉之巅时，群山曾以古龙的脉搏一同呼吸。",
        secret: "虚海深处仍留有创世坐标，神迹群山脉络与源能节点天然呼应。"
      },
      divergenceImpact: 0,
      counterfactualHint: "原典基准起点，无分歧。",
      isCanonicalSeed: true
    },
    {
      id: "era_dragon_well",
      year: -18000,
      dateLabel: "太古纪元（约一万八千年前）",
      eraName: "太古纪元",
      eraTier: 1,
      branchTrack: "realm",
      parentIds: ["era_genesis"],
      planeId: "astaria",
      title: "巨龙之井贯通与百族蒙昧初开",
      level: "位面级",
      polityIds: ["norsgard", "karash"],
      characterIds: [],
      loreAnchor: "世界书原典：不同于创世古龙，来自地底泰坦世界的真龙通过「巨龙之井」踏入阿斯塔利亚，同时兽族、矮人与海族先民初现。",
      summary: "地壳深处撕开连通地底泰坦世界的古老通道「巨龙之井」，四足双翼、身覆元素鳞片的真龙自井口腾空而起，盘踞于活火山口、极寒冰原与古代遗迹之上。它们与创世古龙迥然不同，崇尚绝对独居与力量掠夺，每逢魔力饱和便沉入漫长「龙眠」。同一时期，世界树在西方半岛拔地而起，精灵、翼民、兽族与浅海人鱼等智慧族群陆续走出蒙昧，在巨龙威压与自然伟力之间摸索各自的语言、图腾与城邦雏形。",
      aftermath: "北方斯卡尔龙裔氏族与中西部荒原图腾皆可追溯至这一太古交锋，真龙巢穴成为后世历代冒险者梦寐以求又九死一生的禁地。",
      views: {
        official: "地底泰坦世界的真龙经由巨龙之井踏足阿斯塔利亚，同时精灵、人鱼、兽族与先民在主大陆与无尽海沿岸渐次萌芽。",
        folklore: "老猎人总告诫后辈，千万别去敲响火山口沉睡的石门，那里锁着从地底飞出来的暴君。",
        secret: "巨龙之井深处的空间锚点从未彻底闭合，仍与地底泰坦层隐隐相连。"
      },
      divergenceImpact: 0,
      counterfactualHint: "太古生态格局奠基节点。",
      isCanonicalSeed: true
    },
    {
      id: "era_gods",
      year: -10000,
      dateLabel: "神明纪元（约一万年前）",
      eraName: "神明纪元",
      eraTier: 1,
      branchTrack: "trunk",
      parentIds: ["era_genesis"],
      planeId: "void_sea",
      title: "众神远行虚海与精灵黄金王庭勃兴",
      level: "位面级",
      polityIds: ["lusentia", "vannia", "augustum"],
      characterIds: [],
      loreAnchor: "世界书原典：初次小型位面震荡平息后，众神或归神国或远行虚海；精灵以世界树为核心主导大陆秩序，古人类城邦兴起于东方。",
      summary: "阿斯塔利亚遭遇有史以来首次小型位面震荡，诸神亲临现世稳固天幕，并在平息余波后陆续收拢神迹——或退居高悬虚海的独立神国，或远航探寻更辽阔的星界彼端。神明淡出凡俗舞台后，得世界树庇佑的高等精灵正式建立横跨半岛与海疆的黄金王庭，以凤凰王与永恒女王二元宫廷统摄文明长子；神迹群山之巅的翼民高举辉煌女神圣徽，东方平原的人类先民则逐步走出部族时代，奠定日后帝国法统的遥远前身。",
      aftermath: "「神隐之后由凡人自行维系秩序」成为大陆共识，而精灵作为文明长子的优越感与人类急于追赶的野心亦自此埋下伏笔。",
      views: {
        official: "初次小型位面震荡平息后，诸神或归神国或远行虚海。精灵主导大陆秩序，翼民守望群山，古人类帝国兴于东方。",
        folklore: "自那以后，天空不再回应每一次祈祷，只留下神国高悬于星海彼端。",
        secret: "部分精灵贵族在震荡遗痕中暗中触碰蚀界之力，为千年后的分裂埋下祸根。"
      },
      divergenceImpact: 0,
      counterfactualHint: "神明隐退与凡人纪元交替节点。",
      isCanonicalSeed: true
    },
    {
      id: "era_vampire_origin",
      year: -6200,
      dateLabel: "神明纪元末期（约六千余年前）",
      eraName: "神明纪元末",
      eraTier: 2,
      branchTrack: "shadow",
      parentIds: ["era_gods"],
      planeId: "astaria",
      title: "绯月诅咒降世与血族十三氏族起源",
      level: "大陆级",
      polityIds: ["eternal_night", "vannia"],
      characterIds: [],
      loreAnchor: "世界书原典：神明纪元末期，一位触及禁忌领域的人类始祖借炼金术与诅咒升华为血族，演变为梵卓、托瑞朵、睿魔尔等十三氏族。",
      summary: "神明纪元余晖将尽之际，一位痴迷永生奥秘的人类炼金术士触碰禁忌领域，将古老血脉炼金与深渊诅咒融于一身，肉身不再衰老却永受鲜血渴求折磨。他通过「初拥礼」诞下首批眷属，历经数千年繁衍与分化，逐渐定型为各怀秘术的十三支血族氏族——梵卓精于权术，托瑞朵痴迷艺术，睿魔尔钻研血术，布鲁赫崇尚武力。面对凡人王国与辉煌教会的围剿，血族被迫退入悲鸣沼泽深处的半位面，酝酿出隐世万年的阴影秩序。",
      aftermath: "「绯红帷幕」避世铁律由此成型，血族不再明面称王，转而在暗夜中织就横跨人类贵族与灰色产业的隐秘网络。",
      views: {
        official: "人类始祖触及禁忌炼金与诅咒升华为血族，此后分化为十三氏族并退入阴影，构成永夜盟约的前身。",
        folklore: "每逢猩红月蚀，古老庄园的烛火都会无风自灭，据说那是夜之贵族在清点欠债。",
        secret: "炼金公会秘藏的破碎翠玉录残片中，仍隐约提及始祖当年未竟的血脉转化公式。"
      },
      divergenceImpact: 0,
      counterfactualHint: "暗夜隐世势力起源节点。",
      isCanonicalSeed: true
    },
    {
      id: "era_golden_age",
      year: -3200,
      dateLabel: "古纪元（复兴前三千余年）",
      eraName: "古纪元",
      eraTier: 2,
      branchTrack: "trunk",
      parentIds: ["era_gods", "era_dragon_well"],
      planeId: "astaria",
      title: "矮人地底大熔炉与海陆古商路初成",
      level: "大陆级",
      polityIds: ["lusentia", "solentis", "augustum"],
      characterIds: [],
      loreAnchor: "世界书原典：精灵海权殖民、人鱼赛瑞利亚共鸣圣地与矮人南部山脉王国鼎盛一时，炼金与锻造技艺初步定型。",
      summary: "在漫长而相对安宁的古纪元中，大陆各大文明迎来首次技艺飞跃。高精灵舰队横渡无尽海开辟多处海外殖民港，木精灵守护世界树与山林圣域；南方深山中的古代矮人王国挖掘出纵横千里的熔炉城邦，铸造出至今仍难以复刻的符文神兵与高阶物灵胚胎；东南浅海的人鱼族与沿海人类城邦缔结最初的海陆通商契约。炼金术、符文锻造与初期奥术学派在多族交流中百花齐放，构成第一次位面灾难前最后的繁华黄金时代。",
      aftermath: "这一时代遗落的远古遗迹、翠玉录残篇与高阶觉醒兵器散布世界各地，成为后世帝国、法环与冒险者争相发掘的战略遗产。",
      views: {
        official: "古纪元见证了精灵海权、矮人熔炉王国与东南人鱼商路的初次繁荣，奠定现代锻造、炼金与航海体系的基石。",
        folklore: "古董行里最值钱的从来不是当代金器，而是古纪元地底熔炉里打出来的老铁。",
        secret: "多件拥有独立意识的古兵器与战略巨舟正是在这一辉煌时代由顶尖工匠注入执念铸成。"
      },
      divergenceImpact: 0,
      counterfactualHint: "古代技术与物灵遗产源头。",
      isCanonicalSeed: true
    },
    {
      id: "era_inv1",
      year: -1350,
      dateLabel: "复兴前 1350–1000 年",
      eraName: "第一次位面战争",
      eraTier: 3,
      branchTrack: "trunk",
      parentIds: ["era_golden_age"],
      planeId: "corrosion",
      title: "第一次位面交汇入侵与三百五十载血火",
      level: "位面级",
      polityIds: ["lusentia", "vannia", "karash"],
      characterIds: [],
      loreRevision: 41,
      loreAnchor: "第一次位面交汇持续三百五十年。翼民的圣律天穹与古代圣造浮岛空舰，是后来断空战役的历史前提。",
      summary: "复兴前一千三百五十年，阿斯塔利亚上空裂开，蚀界灰烬沿天风飘入世界树外缘。精灵王庭的远洋舰队守得住海峡，却拦不住头顶降下的敌军。翼民以圣纹撑起圣律天穹，古代圣造浮岛空舰浴羽屿、月池屿巡行其间。地上的兽族与人类诸邦循着浮岛投下的阴影迁徙，把粮秣与伤员送过一道道崩坏的防线。三百五十年间，几代守军生死相替，直到复兴前一千年，联军才合拢主裂隙。归航时，精灵船长发现旧海图上那些可以靠泊补水的港口，许多已只剩一个地名。",
      aftermath: "精灵海权衰落，王庭在禁忌力量的取舍上分裂。翼民守卫圣律天穹，另一批幸存者走上了观测虚海、缔建伯伦斯法环的道路。",
      views: {
        official: "第一次位面战争中，圣律天穹与浴羽屿、月池屿构成空中防线。联军历时三百五十年合拢主裂隙。",
        folklore: "驿路上的老人说，云影逆风而行的时候，赶紧把伤员搬到路旁，那是浮岛上的翼民来接人了。",
        secret: "天穹守住了天空，裂隙闭合的旧址仍有潮汐起伏。后世的法环正是要测出它下一次回来的时刻。"
      },
      divergenceImpact: 0,
      counterfactualHint: "第一次大灾变基准节点。",
      isCanonicalSeed: true
    },
    {
      id: "era_elf_schism",
      year: -960,
      dateLabel: "复兴前 960 年",
      eraName: "裂冠之纪",
      eraTier: 4,
      branchTrack: "shadow",
      parentIds: ["era_inv1"],
      planeId: "astaria",
      title: "暗精灵叛离王庭与黑方舟远遁暗澜群岛",
      level: "大陆级",
      polityIds: ["lusentia"],
      characterIds: [],
      loreAnchor: "世界书原典：精灵王庭战后围绕力量与正统爆发持久内战，暗精灵被判叛离派系，退守外海暗澜群岛与黑方舟移动舰城。",
      summary: "第一次位面战争的创痛尚未平复，精灵王庭内部便围绕「是否汲取禁忌与暗影伟力自保」爆发惨烈决裂。主张铁血求存与颠覆旧制的派系与凤凰王宫廷、永恒女王正统彻底反目，内战蔓延数十年，令本已衰弱的精灵海权雪上加霜。最终，以至高家族为首的黑暗精灵携断裂星冠徽记与黑方舟移动舰城远遁外海暗澜群岛，高精灵退守中央半岛，木精灵则以世界树圣域自治体身份固守东方山林，精灵三支分裂的千年僵局就此定格。",
      aftermath: "「收复暗澜群岛、肃清叛离者」与「夺回王庭正统」成为高精灵与暗精灵延续近千年的血海死结，持续消耗精灵一族的元气。",
      views: {
        official: "战后内战导致精灵彻底分裂，黑暗精灵退守外海暗澜群岛与黑方舟，高精灵与木精灵维系二元王庭与圣域自治。",
        folklore: "外海渔民最怕在浓雾里听见低沉号角，因为那往往意味着暗澜黑方舟正在掠过航线。",
        secret: "王庭遗留的数具古代最终战略兵器在分裂动荡中流落四方，各自怀揣残存指令与傲慢执念。"
      },
      divergenceImpact: 0,
      counterfactualHint: "精灵王庭千年衰落之根源。",
      isCanonicalSeed: true
    },
    {
      id: "era_berens_founding",
      year: -880,
      dateLabel: "复兴前 880 年（一战战后）",
      eraName: "求索初光",
      eraTier: 4,
      branchTrack: "arcane",
      parentIds: ["era_inv1"],
      planeId: "void_sea",
      title: "伯伦斯法环立盟与理性三院初创",
      level: "大陆级",
      polityIds: ["berens", "vannia"],
      characterIds: [],
      loreAnchor: "世界书原典：伯伦斯法环成立于第一次位面战争后，确立「聆听虚海潮汐，守望此世之岸，求索众妙之门」与政治中立铁律。",
      summary: "痛感第一次位面战争中凡人对虚海法则一无所知的惨痛教训，一群跨越种族隔阂的传奇大法师在战后结盟，正式创立自治魔法机构「伯伦斯法环」。法环废除世俗君权与教阶束缚，确立日冕、月帷、衔尾蛇三院并立与「穹境三席」哲人王合议制，凡正式成员皆平等轮值行政，绝不卷入诸国领土纷争。然而，法环毫不避讳地以理性工具解构神明权能与宇宙公理，从诞生之初便埋下了与翼民圣国梵尼亚长达千年的理念鸿沟。",
      aftermath: "法环不仅成为全大陆最超然的学术圣地，其秘密启动的「公理圣球」大工程更在千年后深刻改变了东无尽海格局。",
      views: {
        official: "第一次位面战争后，大法师们创立中立自治机构「伯伦斯法环」，确立三院合议制以观测虚海、求索万物法则。",
        folklore: "听说在伯伦斯法环里，哪怕是最年轻的学徒也可以当面反驳六阶大法师的论文。",
        secret: "初代衔尾蛇院院长与现今巫妖院长浮士德的师承秘辛，至今只载于法环最深处的封存卷宗。"
      },
      divergenceImpact: 0,
      counterfactualHint: "大陆理性魔法中枢确立。",
      isCanonicalSeed: true
    },
    {
      id: "era_inv2",
      year: -230,
      dateLabel: "复兴前 230–1 年",
      eraName: "第二次位面战争",
      eraTier: 5,
      branchTrack: "trunk",
      parentIds: ["era_inv1", "era_elf_schism"],
      planeId: "undead_plane",
      title: "第二次位面交汇与南部古国悲歌",
      level: "位面级",
      polityIds: ["vannia", "karash", "augustum", "valentia"],
      characterIds: [],
      loreRevision: 41,
      loreAnchor: "第二次位面战争的断空战役、天穹自毁与圣眠所。红叶镇南郊的双剑镇眼和黑角民先祖的见证，至今保留着另一面战史。",
      summary: "复兴前二百三十年，亡灵位面与大陆南境重叠，古国城池相继陷落。断空战役中，翼民分翼奇袭，圣律天穹最终自毁，以崩解的圣纹封住通道。战事延续至复兴前一年。后人在圣眠所追念战死者，山中的羊族却把另一段往事传给了子孙。困在重灾区的先祖为求生饮下异神污染的水，换得耐受恶境的体质与黑魔法，也背上返祖诅咒。他们自称艾普迈斯，世人称之为黑角民。红叶镇南郊至今仍有一片花海，越过黑云，钟表与罗盘便一同失灵。战场深处黑白双剑交错而立，剑灵遵从旧主遗志，仍在斩杀从裂隙残痕里爬出的蚀界生物。",
      aftermath: "瓦伦蒂亚家族世守无尽地城封印区。红叶镇古战场的镇眼仍不可拔剑，黑角民在山中立下避世戒律，数百年间不断净化返祖诅咒。",
      views: {
        official: "断空战役分翼奇袭后，圣律天穹自毁封印裂隙。南方古国消亡，幸存者重建秩序，圣眠所长留战殁者的记忆。",
        folklore: "秋日黄昏，红叶镇南郊血色残阳下又有亡者厮杀。花海里那门白色魔导巨炮，每天仍准时自检。",
        secret: "越过中环云盖，传讯、定位与召唤尽断。双剑镇眼下的裂隙从未合拢，拔剑将解除镇压。"
      },
      divergenceImpact: 0,
      counterfactualHint: "复兴纪元开启前的决定性大灾变。",
      isCanonicalSeed: true
    },
    {
      id: "era_valentia_seal",
      year: -5,
      dateLabel: "复兴前 5 年–复兴元年",
      eraName: "封印立城",
      eraTier: 6,
      branchTrack: "arcane",
      parentIds: ["era_inv2"],
      planeId: "astaria",
      title: "瓦伦蒂亚封印地城建立与圣羽十三家族加冕",
      level: "大陆级",
      polityIds: ["valentia", "vannia", "lusentia"],
      characterIds: [],
      loreAnchor: "世界书原典：瓦伦蒂亚裁决家族自二战末期筑城镇压无尽地城与交汇出口；梵尼亚教廷通过圣羽加冕礼册封十三大家族（后除名一家余十二家）。",
      summary: "为彻底锁死第二次位面交汇留下的南境空间裂口，战功赫赫的瓦伦蒂亚裁决家族受托在无尽地城之上筑起宏伟要塞「诺瓦·瓦伦蒂亚城」，以铁血法治与各国联席议会世代镇压地城魔潮，日后演变为全大陆冒险者公会总部所在。同一时期，神迹群山之巅的翼民圣国梵尼亚举行盛大的「圣羽加冕礼」，册封在位面战争中立下不朽战功的十三大家族（数百年后其中一族因触犯忌讳被除名，现存十二大家族），以绝对政教合一的威严守护辉煌女神遗产。",
      aftermath: "瓦伦蒂亚公国由此成为诸国共同援助的南境防波堤，而翼民十二大家族对圣纹、圣职与荣耀的世代角逐亦延续至今。",
      views: {
        official: "瓦伦蒂亚家族建城世代镇压无尽地城封印口，梵尼亚教廷则借圣羽加冕礼册封十三大家族，奠定战后南北秩序。",
        folklore: "听说诺瓦·瓦伦蒂亚城每块城砖底下都刻着封魔圣纹，冒险者管它叫全大陆最安全也最危险的淘金窟。",
        secret: "被梵尼亚教廷除名的第十三翼民家族究竟因何获罪，至今仍是白羽裁庭严密封锁的禁忌档案。"
      },
      divergenceImpact: 0,
      counterfactualHint: "南境封印体系与翼民神权贵族确立。",
      isCanonicalSeed: true
    },
    {
      id: "era_resurrection_1",
      year: 1,
      dateLabel: "复兴纪元 1 年",
      eraName: "复兴纪元元年",
      eraTier: 6,
      branchTrack: "trunk",
      parentIds: ["era_inv2"],
      planeId: "astaria",
      title: "复兴纪元开启与奥古斯提姆帝国立基",
      level: "位面级",
      polityIds: ["augustum", "karash"],
      characterIds: [],
      loreAnchor: "世界书原典：大陆诸族共定「复兴纪元」历法；东方人类在战后废墟中整合行省，奥古斯提姆帝国以中央集权与铁血军团崛起为人类霸主。",
      summary: "随着第二次位面战争硝烟散尽，大陆诸文明共同翻开新历，将这一年定为「复兴纪元元年」。古老的精灵与矮人元气大伤，而繁衍迅速、善于整合军政的人类在东部平原迎来黄金崛起——奥古斯提姆皇室以双头狮鹫为徽，定都艾瑟嘉德，废除松散封君割据，推行中央集权行省制与大考选官制度，并仿照战时编制建立起威震大陆的七大战区与三十五军团体系。帝国的强势东扩与西进，很快便与中西部草原上崇尚自由的兽族联盟卡拉什利亚斯迎头相撞。",
      aftermath: "人类自此取代精灵成为大陆东部的绝对主导力量，奥古斯提姆与卡拉什利亚斯的边境宿怨亦成为绵延近五百年的地缘主轴。",
      views: {
        official: "复兴纪元元年正式启历，奥古斯提姆帝国推行中央集权行省制与大考选官，迅速崛起为大陆东部最强盛的人类霸权。",
        folklore: "艾瑟嘉德每年六月的大考月人山人海，寒门书生都梦想着一步登天穿上双头狮鹫官袍。",
        secret: "炼金公会总部翠玉之塔与魔法协会总部时钟塔城皆择址帝国腹地，与皇权形成既合作又暗中制衡的微妙格局。"
      },
      divergenceImpact: 0,
      counterfactualHint: "复兴纪元历法起点与帝国霸权崛起。",
      isCanonicalSeed: true
    },
    {
      id: "era_axiom_37",
      year: 37,
      dateLabel: "复兴纪元 37 年",
      eraName: "虚海铸星",
      eraTier: 6,
      branchTrack: "arcane",
      parentIds: ["era_berens_founding"],
      planeId: "void_sea",
      title: "「公理圣球」于无尽虚海铸造落成",
      level: "位面级",
      polityIds: ["berens"],
      characterIds: [],
      loreAnchor: "世界书原典精确纪年：公理圣球于复兴纪元 37 年在虚海制造完成，用于宏观观测诸位面轨线与虚海潮汐。",
      summary: "复兴纪元 37 年，伯伦斯法环倾尽数代传奇法圣心血与海量虚空奇材，终于在主位面之外的狂暴虚海深处铸造完成超大型观测奇观——「公理圣球」。这座空心巨球本身便是精密到极致的法则共鸣器，能够穿透位面壁垒捕捉虚海潮汐的细微脉动，提前预警下一次位面交汇。因工程浩大且须校准虚海星轨，圣球落成后并未立刻驶入阿斯塔利亚，而是在无尽虚海中独自漂航测绘长达两百余年，成为当时唯有法环高层知晓的绝密重器。",
      aftermath: "公理圣球的诞生让凡人首次拥有了直视虚海深渊的「理性之眼」，也为两百多年后东无尽海雾晶奇迹埋下种子。",
      views: {
        official: "复兴纪元37年，伯伦斯法环在虚海深处成功铸成大魔法观测设施「公理圣球」，开启凡人主动监测位面交汇的新篇章。",
        folklore: "极少数高阶占星师曾声称，在复兴初年的星象图上瞥见过一颗不属于任何神祇的淡金人造星辰。",
        secret: "圣球核心铭刻着日冕、月帷、衔尾蛇三院联合推演出的虚海常数，连教廷神谕都无法屏蔽其观测。"
      },
      divergenceImpact: 0,
      counterfactualHint: "伯伦斯法环原典精确年份里程碑。",
      isCanonicalSeed: true
    },
    {
      id: "era_solentis_rise",
      year: 145,
      dateLabel: "复兴纪元二世纪中叶（约 145 年）",
      eraName: "商海镀金",
      eraTier: 7,
      branchTrack: "realm",
      parentIds: ["era_resurrection_1"],
      planeId: "astaria",
      title: "索伦蒂斯双核君主国定鼎与金狮商会兴起",
      level: "大陆级",
      polityIds: ["solentis", "lusentia"],
      characterIds: [],
      loreAnchor: "世界书原典：人类与浅海人鱼共建索伦蒂斯王国（首都潮汐王座），深蓝议会明码标价，并与金狮商会形成共生经济命脉，与高精灵合建联合海防巡逻队。",
      summary: "随着战后远洋航道全面复苏，大陆东南沿海迎来海权与资本的狂飙年代。人类商阀与浅海人鱼领主以「海洋出资源武力、陆地出技术变现」的社会契约结为一体，在永不熄灭的海晶灯光下建起双核君主国「索伦蒂斯王国」，定都潮汐王座，并创设以纳税额决定席位的「深蓝议会」。韦尔家族垄断人鱼陆行药水与抗压结界专利，瓦雷利乌斯纯血人鱼公爵执掌远洋海军，跨国巨头「金狮商会」与王国结为共生体，并与高等精灵联手组建「联合海防巡逻队」，重塑了整片东南商海的金钱与航运法则。",
      aftermath: "珍珠湾的博彩霓虹、银帆城的自由港税与深蓝拍卖会的暗钱流动，让索伦蒂斯成为连帝国皇帝都不得不忌惮三分的全大陆洗钱中心与金融枢纽。",
      views: {
        official: "人类与人鱼共建索伦蒂斯双核王国与深蓝议会，携手金狮商会及高等精灵巡逻队掌握东南海贸与金融命脉。",
        folklore: "在潮汐王座流传着一句老话：在这里没有买不到的道德，只有还没开够的筹码。",
        secret: "永夜盟约血族早已悄然借金狮商会航线渗透各国港口，而菲尔德家族把持的地下灰产更牵动多方暗线。"
      },
      divergenceImpact: 0,
      counterfactualHint: "东南海权与跨国商业霸权成型。",
      isCanonicalSeed: true
    },
    {
      id: "era_norsgard_wall",
      year: 210,
      dateLabel: "复兴纪元三世纪初（约 210 年）",
      eraName: "霜垣同盟",
      eraTier: 7,
      branchTrack: "realm",
      parentIds: ["era_resurrection_1", "era_solentis_rise"],
      planeId: "astaria",
      title: "诺斯加德五大公国结盟共筑永夜长垣",
      level: "大陆级",
      polityIds: ["norsgard", "solentis", "augustum"],
      characterIds: [],
      loreAnchor: "世界书原典：维斯格拉德、诺德海姆、乌尔芬、埃吉尔海德与斯卡尔五大公国缔结议会共和制联邦，共守永夜长垣抵御周期性「白霜之潮」，掌控苍白海航道。",
      summary: "大陆极北永冻冰原上的周期性魔物南侵「白霜之潮」愈演愈烈，迫使彼此征伐的北境诸侯放下旧怨。维斯格拉德、诺德海姆琥珀、乌尔芬巨狼、霜风商会埃吉尔海德与斯卡尔龙裔长老会五大公国齐聚云息盆地，正式签署联邦盟约，建立由轮值议长与五大公共同治国的「诺斯加德联盟」。五国倾注海量矿铁与龙裔秘术，沿冰原边缘修筑起雄伟的「永夜长垣」，牢牢锁住苍白海航道主权，并与东南方的索伦蒂斯王国建立起互利互补的南北商海联动。",
      aftermath: "诺斯加德由此成为牵制奥古斯提姆帝国北上并屏障大陆北疆的铁血联邦，但五大公国与联邦议会间的权力角力始终暗流涌动。",
      views: {
        official: "北方五大公国组建议会共和制诺斯加德联盟，修筑永夜长垣遏制白霜之潮，掌控苍白海航道主权。",
        folklore: "北境水手常说，只要永夜长垣上的烽火还亮着，苍白海的冰层就冻不住诺斯加德的战船。",
        secret: "索伦蒂斯暗中持续向北境输送资金与远洋红利，只为让强盛的诺斯加德牢牢牵制奥古斯提姆的陆权野心。"
      },
      divergenceImpact: 0,
      counterfactualHint: "北境联邦与苍白海防线确立。",
      isCanonicalSeed: true
    },
    {
      id: "era_mistcrystal",
      year: 273,
      dateLabel: "复兴纪元 261–310 年",
      eraName: "三色雾晶时代",
      eraTier: 7,
      branchTrack: "arcane",
      parentIds: ["era_axiom_37"],
      planeId: "astaria",
      title: "公理圣球定驻东海、雾晶学院创立与雾晶港自治",
      level: "大陆级",
      polityIds: ["berens", "vannia"],
      characterIds: [],
      loreAnchor: "世界书原典精确纪年：公理圣球 261 年在东无尽海被发现，273 年定驻现址形成伯伦斯枢纽；298 年魔法协会创立雾晶学院；310 年雾晶港宣布港务委员会自治。",
      summary: "复兴纪元 261 年，东无尽海航船惊骇地目睹一座散发三色神光的人造天体撕开虚空降临海面——历时两百余年虚海测绘的「公理圣球」重返阿斯塔利亚。273 年，圣球在东北近海最终停泊定驻，伯伦斯法环顺势在球体四周建起凌空旋转的「伯伦斯枢纽」。圣球逸散的法则微粒将附近海域化作蕴含魔力的三色海雾，引来捕雾者、炼金凝晶秘社与各国船厂云集。298 年，魔法协会在此创办「雾晶学院」；310 年，在法环拒绝直接统治且拒绝诸国主权染指的默许下，雾晶港正式宣布由本地港务委员会实行自治。",
      aftermath: "东北沿海由此诞生了全大陆独一无二的「魔法自治特区」，雾晶盲盒拍卖与技术掮客灰市兴盛一时，而梵尼亚教廷对法环的敌意也随之攀升。",
      views: {
        official: "公理圣球261年现身东海、273年定驻形成伯伦斯枢纽；298年雾晶学院创立，310年雾晶港正式宣布港务委员会自治。",
        folklore: "雾晶港的码头工人总吹嘘，只要捞到一块拳头大的紫心雾晶，下半辈子就能在银帆城买下整条街。",
        secret: "法环流出的旧型压制机与技术资料正借雾晶港技术掮客流向诸国，悄悄加速了大陆魔导工程的迭代。"
      },
      divergenceImpact: 0,
      counterfactualHint: "伯伦斯法环与雾晶港原典精确年代群。",
      isCanonicalSeed: true
    },
    {
      id: "era_sahra_karash",
      year: 380,
      dateLabel: "复兴纪元四世纪（约 360–420 年）",
      eraName: "沙海与巡天",
      eraTier: 8,
      branchTrack: "shadow",
      parentIds: ["era_resurrection_1", "era_vampire_origin"],
      planeId: "astaria",
      title: "萨赫拉魔导火器崛起与兽族巡天王庭西峙帝国",
      level: "大陆级",
      polityIds: ["sahra", "karash", "augustum", "eternal_night"],
      characterIds: [],
      loreAnchor: "世界书原典：赤金沙海萨赫拉联邦形成瓦希德（明都阿兹哈尔）与静寂之王萨巴赫（暗都阿勒穆特）双核统治，研发魔晶武装与火器；卡拉什利亚斯依托巡天巨兽与礼狐商盟抗衡帝国。",
      summary: "复兴纪元第四世纪，非传统列强先后完成制度与军事蜕变。南方赤金沙海中，依托魔导理论、魔晶储能与炼金火器的商业城邦结成「萨赫拉联邦」——明面由阿兹哈尔的瓦希德家族主持行政议会与奴隶学院，暗面则由阿勒穆特刺客宗主「静寂之王」萨巴赫家族铁腕统摄全沙海，既与奥古斯提姆通商又同索伦蒂斯展开激烈商战。中西部风痕草原上，狼、熊、半人马、猫与狐族在「巡天巨兽」背负的移动首都巡天王庭下结成紧密的国家联盟「卡拉什利亚斯」，借魔物育种、战争平台与跨国礼狐商盟，与不断西探的帝国军团陷入寸步不让的漫长对峙。",
      aftermath: "大陆东西南北四大力量板块正式成型；与此同时，辉煌女神教会异端审判庭与血族永夜盟约苍棘之塔在各国阴影中的千年暗战亦进入白热化。",
      views: {
        official: "萨赫拉联邦凭借魔导火器与明暗双王架构称霸赤金沙海，兽族联盟卡拉什利亚斯依托巡天王庭与帝国形成持久西境对峙。",
        folklore: "跑南洋的商队宁愿遇上风暴也不愿得罪阿勒穆特的影子，跑草原的商队则只认狐族签发的风语通行证。",
        secret: "悲鸣沼泽游荡的亡灵正成为萨赫拉游牧部族的最大隐忧，而永夜盟约正暗中与亡灵势力有限合作以牵制教会。"
      },
      divergenceImpact: 0,
      counterfactualHint: "复兴四世纪多极格局定型节点。",
      isCanonicalSeed: true
    },
    {
      id: "era_violetta_reign",
      year: 465,
      dateLabel: "复兴纪元五世纪中后期（约 465 年）",
      eraName: "双狮盛世与隐忧",
      eraTier: 8,
      branchTrack: "trunk",
      parentIds: ["era_resurrection_1", "era_elf_schism", "era_solentis_rise"],
      planeId: "astaria",
      title: "维奥莱塔女皇亲政与精灵弦星区「未名之问」",
      level: "大陆级",
      polityIds: ["augustum", "lusentia", "solentis", "valentia"],
      characterIds: [],
      loreAnchor: "世界书原典：六阶女皇维奥莱塔·马克西姆·奥古斯塔统御奥古斯提姆，半人鱼女王安娜斯塔西娅稳坐潮汐王座，阿德莱德女大公镇守瓦伦蒂亚，而精灵年轻一代在弦星区发出复兴之问。",
      summary: "步入复兴纪元五世纪中后期，新一代传奇统治者陆续站上大陆权力之巅：第六层级强者维奥莱塔·马克西姆·奥古斯塔女皇以权威铁腕执掌奥古斯提姆帝国，整合七大战区与三十五军团，同时稳固对瓦伦蒂亚公国的宗主援防；能自由切换人型与人鱼姿态的「双界共主」安娜斯塔西娅女王坐镇潮汐王座，令索伦蒂斯金权机器高速运转；五阶女大公阿德莱德·梵·瓦伦蒂亚在南境死守无尽地城。反观古老的精灵王庭，凤凰王艾尔瑞安与永恒女王塞蕾诺亚虽勉力维持秩序，弦星区的年轻精灵却开始低声追问那句令长老院讳莫如深的「未名之问」——『复兴』二字，为何不能也是精灵的复兴？",
      aftermath: "十国表面维持着精致而危险的战略均衡，实则每个霸权内部都已蓄满变革、扩张或崩溃的火药。",
      views: {
        official: "女皇维奥莱塔、双界女王安娜斯塔西娅与女大公阿德莱德等当代强者坐镇各方，而精灵王庭内部复兴思潮暗涌。",
        folklore: "艾瑟嘉德的茶馆与潮汐王座的赌场里都在下注：帝国与兽族谁会先在风痕草原扣下第一发魔导炮？",
        secret: "伯伦斯法环月帷院院长埃拉拉·星视从公理圣球读出的最新虚海曲率显示，天幕薄弱期正加速逼近。"
      },
      divergenceImpact: 0,
      counterfactualHint: "开局前二十余年的当代强者就位期。",
      isCanonicalSeed: true
    },
    {
      id: "era_488",
      year: 488,
      dateLabel: "复兴纪元 488 年",
      eraName: "脆弱和平",
      eraTier: 9,
      branchTrack: "trunk",
      parentIds: ["era_violetta_reign", "era_mistcrystal", "era_sahra_karash", "era_valentia_seal", "era_norsgard_wall"],
      planeId: "astaria",
      title: "旧英雄谢幕，十国脆平和局与第三次交汇前兆",
      level: "位面级",
      polityIds: ["augustum", "karash", "vannia", "lusentia", "solentis", "norsgard", "berens", "sahra", "valentia", "eternal_night"],
      characterIds: [],
      loreAnchor: "世界书原典起点：复兴纪元 488 年，阿斯塔利亚十国表面和平却暗流激荡，昔日二次交汇英雄大多老去，第三次位面交汇阴影已隐现虚海。",
      summary: "复兴纪元 488 年，阿斯塔利亚表面迎来了近五百年来最繁华的脆弱和平。奥古斯提姆帝国铁骑陈兵西境，卡拉什利亚斯草原诸部枕戈待旦；梵尼亚圣翼骑士团俯瞰神迹群山，永夜盟约在绯红帷幕后操纵各国暗桩；伯伦斯法环穹境三席昼夜观测公理圣球，索伦蒂斯与萨赫拉在东南商海明争暗斗，诺斯加德死守永夜长垣，瓦伦蒂亚冒险者如潮涌入无尽地城，精灵王庭则在衰落与复兴之间悬而未决。昔日镇压灾变的旧英雄已渐次谢幕，异界信徒与捕奴暗流四处蠢动——就在第三次位面交汇将至未至的命运交叉口，你的脚步踏上了这片大地。",
      aftermath: "历史天平正悬于毫秒之间，此后你的每一次结盟、征伐、变法与羁绊抉择，都将化作真实史诗永久刻入本卷编年史。",
      views: {
        official: "复兴纪元 488 年，大陆十国维持脆弱和平。帝国扩张、王庭悬而未决、商海博弈与异界残留暗流涌动，第三次位面交汇阴影渐近。",
        folklore: "酒馆里都在传，这片平静怕是撑不过下一个十年，大人物和冒险者都在悄悄磨刀。",
        secret: "下一次位面交汇的预言正在应验，任何一次剧烈干预都可能将阿斯塔利亚推向截然不同的世界线。"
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

  // 官方《命定之诗与黄昏之歌》v4.3 原典 10 大势力（严格对齐角色卡世界书：统治者、首都、权力结构、重要家族与外交！）
  const INITIAL_POLITIES = [
    {
      id: "augustum",
      planeId: "astaria",
      name: "奥古斯提姆帝国",
      originalName: "奥古斯提姆帝国",
      regime: "中央集权行省制人类帝国",
      status: "东部平原霸主·强盛扩张",
      power: 92,
      stability: 78,
      arcana: 68,
      morale: 76,
      x: 56,
      y: 44,
      color: "#f59e0b",
      locations: ["奥古斯提姆", "艾瑟嘉德", "帝都", "帝国", "铁炉堡", "金谷城", "时钟塔城", "艾瑟尼亚省", "红丘省", "碧霜省", "索莱尔省", "维里迪斯省", "驰原省", "辰钟省"],
      namingRule: "中东部人类核心霸权帝国，双头狮鹫徽章，尊皇室与中央集权行省制。",
      ambientFacets: [
        "七大战区三十五军团纪律严明，双狮鹫旗帜与行省商路贯通东部平原。",
        "与兽族联盟-卡拉什利亚斯长期边境对峙，瓦伦蒂亚公国为其南方附庸。"
      ],
      summary: "统治大陆东部平原的人类霸主，中央集权行省制，当前实力最强盛的人类国家。",
      leaders: [
        { name: "维奥莱塔·马克西姆·奥古斯塔", title: "帝国女皇（第六层级 Lv24）", faction: "奥古斯塔皇室", note: "中央集权最高君主，手握皇家禁军与行省任免权" },
        { name: "帝国内阁与枢密院", title: "中央行政与军政中枢", faction: "大贵族与选官体系", note: "统筹七大战区与六大核心贵族（波流、霍亨伯格、施密特、戈登、雷文、温德姆）" }
      ],
      powerDistribution: [
        { faction: "奥古斯塔皇室与禁军", share: 42, color: "#d6b77c", stance: "维护帝国统一与中央集权" },
        { faction: "七大战区与三十五军团", share: 28, color: "#eda096", stance: "巩固西境边防、强势震慑兽族联盟" },
        { faction: "六大世袭贵族与枢密院", share: 18, color: "#c4b2d9", stance: "把持公爵/伯爵封地与行省政务" },
        { faction: "大考选官与时钟塔魔导学派", share: 12, color: "#8fcdbb", stance: "以大考与魔导技术支撑中央行政" }
      ],
      worldbookLore: "原典设定（v4.3）：东部平原人类霸主，首都艾瑟嘉德，现任统治者为维奥莱塔·马克西姆·奥古斯塔女皇（第六层级 Lv24）；设七大战区三十五军团，与兽族联盟长期对峙，瓦伦蒂亚为其附庸。",
      changed: false,
      historyChain: ["复兴纪元 488 年：维奥莱塔女皇亲政，奥古斯提姆帝国稳居人类最强霸权"]
    },
    {
      id: "karash",
      planeId: "astaria",
      name: "兽族联盟-卡拉什利亚斯",
      originalName: "兽族联盟-卡拉什利亚斯",
      regime: "部族与加盟国草原联盟",
      status: "中西部草原霸权·与帝国对峙",
      power: 86,
      stability: 66,
      arcana: 52,
      morale: 82,
      x: 24,
      y: 36,
      color: "#fb7185",
      locations: ["卡拉什利亚斯", "卡拉什", "兽族联盟", "风痕草原", "天镜湖", "巡天王庭", "风信子城", "龙渊京", "龙脊山脉"],
      namingRule: "中西部草原霸权兽族国家联盟，以巡天巨兽背负的移动首都「巡天王庭」为权力核心。",
      ambientFacets: [
        "巡天巨兽高耸于无尽风痕草原，狼、熊、半人马、猫、狐等氏族尚武重诺。",
        "狐族与半人马组成风语商队穿梭草原，与奥古斯提姆帝国边境摩擦频仍。"
      ],
      summary: "占据大陆中西部风痕草原与天镜湖的兽族超级霸权联盟，平时自治、战时集权。",
      leaders: [
        { name: "兽族联盟霸主", title: "诸族推举最高领袖", faction: "巡天王庭", note: "由各氏族推举最强者担任，任期至战死或罢免" },
        { name: "联盟议会（各大氏族酋长与萨满）", title: "最高决策机构", faction: "狼/熊/半人马/狐等诸族", note: "决策战争、资源分配与巡天巨兽移动首都事务" }
      ],
      powerDistribution: [
        { faction: "巡天王庭与狼/熊主力战族", share: 38, color: "#eda096", stance: "尚武重诺、硬抗帝国边境压力" },
        { faction: "联盟议会与先祖萨满团", share: 26, color: "#8fcdbb", stance: "维系自然盟约与魔物育种工艺" },
        { faction: "半人马骑兵与猫族斥候部", share: 20, color: "#d6b77c", stance: "掌控草原机动战力与商路护卫" },
        { faction: "狐族商部与鼠族/蝾螈加盟国", share: 16, color: "#c4b2d9", stance: "发行官方货币、掌风信子城与龙渊京" }
      ],
      worldbookLore: "原典设定（v4.3）：中西部无尽风痕草原与天镜湖的兽族国家联盟，移动首都为巡天巨兽背负的「巡天王庭」，由各氏族推举最强者任霸主并与联盟议会共决大事，与奥古斯提姆帝国长期对峙。",
      changed: false,
      historyChain: ["复兴纪元 488 年：巡天王庭统御风痕草原，与奥古斯提姆帝国隔界对峙"]
    },
    {
      id: "vannia",
      planeId: "astaria",
      name: "翼民圣国梵尼亚",
      originalName: "翼民圣国梵尼亚",
      regime: "政教合一圣光教国",
      status: "高踞神迹群山·空军独步大陆",
      power: 80,
      stability: 84,
      arcana: 82,
      morale: 86,
      x: 48,
      y: 26,
      color: "#fef08a",
      locations: ["梵尼亚", "翼民圣国", "神迹群山", "圣都", "浮岛空域", "光尘高地"],
      namingRule: "盘踞大陆中北部神迹群山与浮岛空域的翼民神权教国，侍奉辉煌女神。",
      ambientFacets: [
        "白羽与圣纹交相辉映，大陆最强空军「圣翼骑士团」巡弋于群山浮岛之上。",
        "骄傲保守、视伯伦斯法环解构法则为亵渎，与永夜盟约血族处于千年暗战。"
      ],
      summary: "侍奉辉煌女神的天空圣域教国，掌控大陆最强空军「圣翼骑士团」与圣纹力量。",
      leaders: [
        { name: "梵尼亚教皇与侍神圣女", title: "最高神权意志", faction: "圣座会议", note: "教皇敕令与圣女神谕即最高律法，凌驾于十二大家族之上" },
        { name: "圣座会议（十二枢机与圣翼团长）", title: "教廷与空军决策核心", faction: "圣翼骑士团 / 白羽裁庭", note: "统辖圣翼骑士团、白羽裁庭与圣仪院" }
      ],
      powerDistribution: [
        { faction: "教皇、侍神圣女与圣座会议", share: 46, color: "#d6b77c", stance: "政教合一、维护辉煌女神神圣秩序" },
        { faction: "圣翼骑士团与圣职卫队", share: 30, color: "#8fcdbb", stance: "大陆最强空军，严防位面残余与异端" },
        { faction: "白羽裁庭与圣仪院", share: 14, color: "#c4b2d9", stance: "掌圣纹传承、登记外来魔导器与宗教裁决" },
        { faction: "圣羽十二大家族", share: 10, color: "#60a5fa", stance: "凭战功与世袭职务辅佐教廷" }
      ],
      worldbookLore: "原典设定（v4.3）：大陆中北部神迹群山及浮岛空域的翼民政教合一教国，侍奉辉煌女神；由教皇、侍神圣女与圣座会议（十二枢机及圣翼骑士团长）统治，对精灵友善，敌视位面之敌、血族与亵渎神明的法环。",
      changed: false,
      historyChain: ["复兴纪元 488 年：辉煌女神教廷统御神迹群山，圣翼骑士团镇守天穹"]
    },
    {
      id: "lusentia",
      planeId: "astaria",
      name: "精灵王庭（卢森提亚）",
      originalName: "精灵王庭（卢森提亚）",
      regime: "二元宫廷联合王庭",
      status: "衰落与复兴悬而未决",
      power: 72,
      stability: 56,
      arcana: 90,
      morale: 58,
      x: 20,
      y: 62,
      color: "#6ee7b7",
      locations: ["卢森提亚", "精灵王庭", "卢泰西亚", "艾尔文海姆", "世界树", "星辰崖", "白焰港", "眠根谷", "暗澜群岛", "黑方舟", "沉月城", "星冕港"],
      namingRule: "古老精灵王庭，凤凰王宫廷与永恒女王宫廷二元共治，守护世界树与海上商路。",
      ambientFacets: [
        "首都卢泰西亚双宫并立，精灵语仍是大陆外交与学术通用语。",
        "木精灵自治于艾尔文海姆世界树圣域，叛离黑暗精灵则盘踞外海暗澜群岛与黑方舟。"
      ],
      summary: "阿斯塔利亚文明的长子，如今退守卢森提亚半岛，由凤凰王与永恒女王二元共治。",
      leaders: [
        { name: "凤凰王艾尔瑞安", title: "精灵王庭选举共主", faction: "凤凰王宫廷（高精灵正统）", note: "与永恒女王共掌军政，主导凤羽政务院与海巡龙舰" },
        { name: "永恒女王塞蕾诺亚", title: "精灵王庭世袭共主", faction: "永恒女王宫廷", note: "掌祭祀仪典与恒星仪典院，维系古精灵法统" },
        { name: "首席长老奥兰迪尔", title: "世界树圣域木精灵领袖", faction: "木精灵（世界树圣域）", note: "镇守艾尔文海姆与东部山林，对圣域事务享否决权" }
      ],
      powerDistribution: [
        { faction: "高精灵王庭正统（双宫与五院）", share: 48, color: "#d6b77c", stance: "凤羽/恒星/龙誓/星辉/银帆同盟维系王庭海权" },
        { faction: "木精灵世界树圣域（奥兰迪尔）", share: 26, color: "#8fcdbb", stance: "守护世界树与自然魔网、自治东部山林" },
        { faction: "黑暗精灵叛离派（主母萨雷菈）", share: 16, color: "#c4b2d9", stance: "盘踞暗澜群岛与黑方舟，延续千年内战" },
        { faction: "新生代革新精灵与北境矮人聚落", share: 10, color: "#60a5fa", stance: "呼吁打破保守，问出「复兴为何不能也是我们的」" }
      ],
      worldbookLore: "原典设定（v4.3）：首都卢泰西亚，由凤凰王艾尔瑞安（选举）与永恒女王塞蕾诺亚（世袭）二元共治；木精灵首席长老奥兰迪尔自治世界树圣域艾尔文海姆；叛离黑暗精灵主母萨雷菈盘踞暗澜群岛与黑方舟。",
      changed: false,
      historyChain: ["复兴纪元 488 年：凤凰王艾尔瑞安与永恒女王塞蕾诺亚共治半岛，暗澜内战未熄"]
    },
    {
      id: "solentis",
      planeId: "astaria",
      name: "索伦蒂斯王国",
      originalName: "索伦蒂斯王国",
      regime: "人类与人鱼双核金权君主国",
      status: "商贸奢靡·海陆共生",
      power: 74,
      stability: 70,
      arcana: 64,
      morale: 74,
      x: 44,
      y: 76,
      color: "#60a5fa",
      locations: ["索伦蒂斯", "潮汐王座", "珍珠湾", "风暴堡", "银帆城", "赛瑞利亚", "琉璃回廊", "珊瑚龙庭"],
      namingRule: "东南沿海人类与人鱼共同统治的双核商业娱乐王国，与金狮商会共生。",
      ambientFacets: [
        "首都潮汐王座海晶灯火彻夜不熄，深蓝议会席位按纳税额明码标价。",
        "人鱼瓦雷利乌斯家族统领海军，霍克与金狮商会掌控大陆最大远洋洗钱与贸易枢纽。"
      ],
      summary: "大陆东南角的商业娱乐强国，由半人鱼女王安娜斯塔西娅统御，人鱼掌海、人类掌陆。",
      leaders: [
        { name: "安娜斯塔西娅·佛罗伦丝·索伦蒂斯", title: "双界共主 / 女王（半人鱼·第六层级）", faction: "索伦蒂斯王室", note: "自由切换人形与人鱼姿态，仲裁陆地商业贵族与人鱼领主" },
        { name: "深蓝议会与五大家族", title: "金权董事会", faction: "瓦雷利乌斯/霍克/费舍尔/韦尔/菲尔德", note: "联合金狮商会主导金融、海军、魔导专利与地下产业" }
      ],
      powerDistribution: [
        { faction: "索伦蒂斯王室（安娜斯塔西娅女王）", share: 32, color: "#d6b77c", stance: "双界仲裁、维持陆海社会契约平衡" },
        { faction: "人鱼海军与资源领主（瓦雷利乌斯/费舍尔）", share: 26, color: "#60a5fa", stance: "掌控战略海军、矿脉与珍珠硬通货" },
        { faction: "人类商阀与金狮商会（霍克/韦尔）", share: 28, color: "#8fcdbb", stance: "主导跨国远洋贸易、金融与人鱼魔导专利" },
        { faction: "菲尔德家族地下娱乐与灰产集团", share: 14, color: "#c4b2d9", stance: "掌控珍珠湾赌场、情报网与灰色产业链" }
      ],
      worldbookLore: "原典设定（v4.3）：东南沿海人类与人鱼双核商业娱乐王国，首都潮汐王座（含银帆城、珍珠湾、风暴堡、赛瑞利亚）；统治者为半人鱼女王安娜斯塔西娅·佛罗伦丝·索伦蒂斯（第六层级），与金狮商会共生，资助诺斯加德与伯伦斯法环。",
      changed: false,
      historyChain: ["复兴纪元 488 年：安娜斯塔西娅女王坐镇潮汐王座，深蓝议会与金狮商会执掌东南商海"]
    },
    {
      id: "norsgard",
      planeId: "astaria",
      name: "诺斯加德联盟",
      originalName: "诺斯加德联盟",
      regime: "五大公国议会联邦制",
      status: "镇守北境·掌控苍白海",
      power: 76,
      stability: 78,
      arcana: 66,
      morale: 78,
      x: 68,
      y: 20,
      color: "#38bdf8",
      locations: ["诺斯加德", "白曜城", "苍白海", "永夜长垣", "碎冕冰脊", "风切半岛", "霜镜港", "龙吼堡垒", "林歌城", "琥珀加德", "挽歌堡", "灰岩镇"],
      namingRule: "大陆北境由五大公国与联邦直辖区构成的议会制联邦，背靠碎冕冰脊、环绕苍白海。",
      ambientFacets: [
        "永夜长垣常年防备「白霜之潮」魔物南侵，苍白海舰队牢控北方航道。",
        "白曜城凛冬大学与联邦出版署兴盛，五位大公与轮值议长共商北境军政。"
      ],
      summary: "环绕苍白海的北境五大公国联邦，以苍白海舰队与永夜长垣抵御白霜之潮并制衡帝国。",
      leaders: [
        { name: "埃德蒙·瓦尔克", title: "联邦议会现任轮值议长", faction: "联邦议会（云息盆地直辖区）", note: "主持白曜城联邦议会，协调五大公国与永夜长垣防务" },
        { name: "诺斯加德五大公国统治者", title: "五位第五层级大公/执政官", faction: "维斯格拉德/琥珀/乌尔芬/霜风商会/龙裔长老会", note: "瓦勒良·维斯格拉德、奥斯蒙·琥珀、瓦尔加德·乌尔芬、维克多·斯特林、萨里安" }
      ],
      powerDistribution: [
        { faction: "维斯格拉德与乌尔芬军事公国", share: 32, color: "#60a5fa", stance: "瓦勒良与瓦尔加德大公率部死守永夜长垣" },
        { faction: "霜风商会（埃吉尔海德）与琥珀公国", share: 30, color: "#8fcdbb", stance: "维克多·斯特林与奥斯蒙大公执掌海运与粮商" },
        { faction: "斯卡尔公国龙裔长老会（萨里安）", share: 20, color: "#d6b77c", stance: "掌龙吼堡垒与龙骑兵战力" },
        { faction: "白曜城联邦议会（埃德蒙·瓦尔克）", share: 18, color: "#c4b2d9", stance: "统管联邦直辖军、出版署与苍白海法度" }
      ],
      worldbookLore: "原典设定（v4.3）：首都白曜城，由五大公国（瓦勒良·维斯格拉德、奥斯蒙·琥珀、瓦尔加德·乌尔芬、维克多·斯特林、龙裔萨里安）与联邦议会（轮值议长埃德蒙·瓦尔克）共治，遏制白霜之潮、掌控苍白海航道。",
      changed: false,
      historyChain: ["复兴纪元 488 年：五大公国与轮值议长埃德蒙共治北境，严守永夜长垣与苍白海"]
    },
    {
      id: "berens",
      planeId: "astaria",
      name: "伯伦斯法环",
      originalName: "伯伦斯法环",
      regime: "哲人王三院合议自治魔法机构",
      status: "政治中立·观测虚海潮汐",
      power: 74,
      stability: 84,
      arcana: 96,
      morale: 76,
      x: 84,
      y: 34,
      color: "#a78bfa",
      locations: ["伯伦斯法环", "伯伦斯枢纽", "公理圣球", "雾晶港", "雾晶学院"],
      namingRule: "东北沿海围绕「公理圣球」建立的自治魔法机构，附庸港口雾晶港由港务委员会自治。",
      ambientFacets: [
        "浮空枢纽环绕公理圣球运转，三院成员轮值行政、成员间高度平等自由。",
        "雾晶港三色海雾弥漫，与魔法协会深度合作，但因解构神明法则而与梵尼亚教廷摩擦不断。"
      ],
      summary: "第一次位面战争后诞生的中立魔法圣地，由日冕、月帷、衔尾蛇三院院长组成「穹境三席」合议。",
      leaders: [
        { name: "亚瑟·赫利俄斯", title: "日冕院院长（人类·第六层级）", faction: "穹境三席 / 日冕院", note: "专攻塑能、咒法与现实干涉，三席核心之一" },
        { name: "埃拉拉·星视", title: "月帷院院长（高精灵·第五层级）", faction: "穹境三席 / 月帷院", note: "专攻预言、惑心与诸象洞察" },
        { name: "浮士德", title: "衔尾蛇院院长（巫妖·第五层级）", faction: "穹境三席 / 衔尾蛇院", note: "专攻变化与死生流转，传闻为初代院长小弟子" }
      ],
      powerDistribution: [
        { faction: "日冕院（亚瑟·赫利俄斯）", share: 32, color: "#d6b77c", stance: "能量具现与现实干涉、守望公理圣球" },
        { faction: "月帷院（埃拉拉·星视）", share: 26, color: "#c4b2d9", stance: "观测虚海潮汐与位面预言" },
        { faction: "衔尾蛇院（浮士德）", share: 24, color: "#8fcdbb", stance: "物质嬗变与死生边界研究" },
        { faction: "雾晶港务委员会与魔法协会", share: 18, color: "#60a5fa", stance: "负责后勤补给、雾晶贸易与学院运转" }
      ],
      worldbookLore: "原典设定（v4.3）：东北沿海自治魔法机构，驻地伯伦斯枢纽（公理圣球）与附庸港雾晶港；由穹境三席——日冕院亚瑟·赫利俄斯（人类六阶）、月帷院埃拉拉·星视（高精灵五阶）、衔尾蛇院浮士德（巫妖五阶）合议治理，政治中立。",
      changed: false,
      historyChain: ["复兴纪元 273 年：公理圣球定驻东无尽海；复兴310年雾晶港自治；复兴488年三院合议观测虚海"]
    },
    {
      id: "sahra",
      planeId: "astaria",
      name: "萨赫拉联邦",
      originalName: "萨赫拉联邦",
      regime: "奴隶制魔导商业城邦联邦",
      status: "赤金沙海强权·明暗双王",
      power: 74,
      stability: 68,
      arcana: 76,
      morale: 64,
      x: 68,
      y: 74,
      color: "#fb923c",
      locations: ["萨赫拉联邦", "赤金沙海", "阿兹哈尔", "阿勒穆特", "拜特·纳尔", "达尔·苏克", "巴哈尔港"],
      namingRule: "南方赤金沙海的奴隶制魔导商业城邦联邦，明面由瓦希德执政、暗面由静寂之王统摄。",
      ambientFacets: [
        "金色穹顶与烈日大角斗场耸立沙海，魔晶武装与炼金火器装备正规军。",
        "奴隶学院与工程学府并行，对内财富与技艺为尊，对外与索伦蒂斯竞合、与帝国通商。"
      ],
      summary: "赤金沙海的魔导科技与奴隶贸易联邦，明都阿兹哈尔与暗都阿勒穆特双核运作。",
      leaders: [
        { name: "法里斯·阿尔·瓦希德", title: "联邦首席执行官（第五层级）", faction: "瓦希德家族（明面统治者）", note: "坐镇阿兹哈尔行政议会，主持诸城邦商政" },
        { name: "哈桑·伊本·萨巴赫", title: "静寂之王（第六层级）", faction: "萨巴赫家族（刺客组织主宰）", note: "坐镇阿勒穆特，实为萨赫拉联邦背后真正统摄者" }
      ],
      powerDistribution: [
        { faction: "萨巴赫家族与阿勒穆特刺客宗主", share: 36, color: "#eda096", stance: "静寂之王哈桑幕后统摄沙漠城邦秩序" },
        { faction: "瓦希德家族与城邦行政议会", share: 30, color: "#d6b77c", stance: "法里斯执掌明面联邦行政与城邦上供" },
        { faction: "哈立德财阀（奴隶贸易与学院）", share: 18, color: "#c4b2d9", stance: "把持奴隶贸易网与捕奴船团" },
        { faction: "法希姆（宗教粮储）与阿克拉姆（外交外贸）", share: 16, color: "#8fcdbb", stance: "推动魔导工业、火器与跨国商路" }
      ],
      worldbookLore: "原典设定（v4.3）：中南部赤金沙海奴隶制商业城邦联邦，明都阿兹哈尔、暗都阿勒穆特；明面首席执行官为法里斯·阿尔·瓦希德（五阶），实际暗面统治者为静寂之王哈桑·伊本·萨巴赫（六阶），精于魔导武装与炼金火器。",
      changed: false,
      historyChain: ["复兴纪元 488 年：静寂之王哈桑与首席执行官法里斯明暗共治赤金沙海"]
    },
    {
      id: "valentia",
      planeId: "astaria",
      name: "瓦伦蒂亚公国",
      originalName: "瓦伦蒂亚公国",
      regime: "王权议会制冒险者桥头堡",
      status: "镇压无尽地城·帝国附庸",
      power: 62,
      stability: 78,
      arcana: 70,
      morale: 80,
      x: 52,
      y: 60,
      color: "#2dd4bf",
      locations: ["瓦伦蒂亚", "瓦伦蒂亚公国", "诺瓦·瓦伦蒂亚城", "瓦伦蒂亚城", "无尽地城", "冒险者之城", "封印区", "开拓港"],
      namingRule: "位于帝国辰钟省南方的独立邦国，数百年来镇压无尽地城、封印位面交汇出口。",
      ambientFacets: [
        "冒险者公会总部、炼金公会与万物集市云集诺瓦·瓦伦蒂亚城，法治高效。",
        "接受奥古斯提姆帝国军事经济援助并与各文明势力保持友好，齐力防范地城深处交汇异动。"
      ],
      summary: "镇压无尽地城与封印位面交汇出口的冒险者圣城邦国，由瓦伦蒂亚女大公与各国代表议会共治。",
      leaders: [
        { name: "阿德莱德·梵·瓦伦蒂亚", title: "瓦伦蒂亚女大公（第五层级 Lv19）", faction: "瓦伦蒂亚裁决家族", note: "世袭镇守无尽地城数百年，掌公爵禁军与最高裁决权" },
        { name: "瓦伦蒂亚各国代表议会", title: "跨国制衡议会", faction: "各国使节与冒险者公会", note: "由各国代表组成，与女大公共同任命爵位并协调援军" }
      ],
      powerDistribution: [
        { faction: "瓦伦蒂亚公爵府与禁军", share: 40, color: "#d6b77c", stance: "女大公阿德莱德铁律镇守地城与封印区" },
        { faction: "各国代表议会（帝国援军背景）", share: 28, color: "#60a5fa", stance: "协调帝国与诸国物资援助、制衡公权" },
        { faction: "冒险者公会总部与高阶冒险者", share: 22, color: "#8fcdbb", stance: "清剿地城魔物、支撑城市服务业" },
        { faction: "炼金公会与城内商坊", share: 10, color: "#c4b2d9", stance: "供应药剂装备、维系万物集市繁荣" }
      ],
      worldbookLore: "原典设定（v4.3）：帝国辰钟省南方的独立邦国，首都诺瓦·瓦伦蒂亚城（冒险者之城），负责镇压无尽地城与封印位面交汇出口；统治者为阿德莱德·梵·瓦伦蒂亚女大公（第五层级 Lv19），属奥古斯提姆帝国附庸并与诸国交好。",
      changed: false,
      historyChain: ["复兴纪元 488 年：阿德莱德女大公与各国议会共守无尽地城，各国冒险者云集"]
    },
    {
      id: "eternal_night",
      planeId: "astaria",
      name: "永夜盟约",
      originalName: "永夜盟约",
      regime: "血族十三氏族寡头元老共和制",
      status: "隐世幕后·维护绯红帷幕",
      power: 70,
      stability: 72,
      arcana: 84,
      morale: 70,
      x: 34,
      y: 52,
      color: "#e879f9",
      locations: ["永夜盟约", "诺克瓦罗斯", "悲鸣沼泽", "极乐馆", "苍棘之塔"],
      namingRule: "血族十三氏族共同构建的隐世政治实体，首都位于悲鸣沼泽深处半位面「诺克瓦罗斯」。",
      ambientFacets: [
        "恪守「绯红帷幕」避世铁律，在各大人类城市暗设「极乐馆」并渗透贵族与执法体系。",
        "与辉煌女神教会及异端审判庭展开长达千年的暗战，直属精英战力为「苍棘之塔」。"
      ],
      summary: "统辖全世界血族十三氏族的隐世政体，以永恒黑夜之都诺克瓦罗斯为中枢暗中操纵诸国。",
      leaders: [
        { name: "永夜元老院", title: "十三氏族最高立法与裁决机构", faction: "梵卓/托瑞朵/睿魔尔/布鲁赫等十三氏族", note: "由十三氏族领袖、太古者及现任亲王代表组成" },
        { name: "各区域血族亲王与苍棘之塔", title: "现世代理统治者与直属武力", faction: "内环亲王 / 苍棘之塔", note: "负责在各人类城市维持绯红帷幕并迎战教会审判庭" }
      ],
      powerDistribution: [
        { faction: "永夜元老院与太古长老", share: 42, color: "#c4b2d9", stance: "维护绯红帷幕铁律、投票裁决全族存亡" },
        { faction: "各区亲王与梵卓/托瑞朵权贵脉", share: 28, color: "#d6b77c", stance: "暗中渗透人类贵族与金狮商会航线" },
        { faction: "苍棘之塔与布鲁赫战团", share: 18, color: "#eda096", stance: "执行血族精英作战与千年圣战" },
        { faction: "睿魔尔血术学派与极乐馆网络", share: 12, color: "#8fcdbb", stance: "掌控鲜血秘术与地下灰色情报网" }
      ],
      worldbookLore: "原典设定（v4.3）：悲鸣沼泽深处半位面「诺克瓦罗斯」的血族十三氏族隐世政体；由永夜元老院与各区亲王统治，直属战力为苍棘之塔，暗中渗透人类贵族与金狮商会，与辉煌女神教会为千年死敌，与亡灵位面有限度合作。",
      changed: false,
      historyChain: ["复兴纪元 488 年：永夜元老院维持绯红帷幕，与辉煌女神教会的千年暗战仍在延续"]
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
      rift: { stage: 0, tension: 0, planeId: "", branchId: "", signal: "" },
      dimensionalWar: null,
      temporalParadox: null,
      timelineChanges: [],
      planarTrip: null,
      lastTimeGap: null,
      relics: [],
      autoProgress: { turns: 0, lastReply: "" },
      divergencePct: 0,
      planes: JSON.parse(JSON.stringify(INITIAL_PLANES)),
      polities: JSON.parse(JSON.stringify(INITIAL_POLITIES)),
      diplomacy: [
        { id: "dip_1", fromId: "augustum", toId: "karash", status: "embargo", label: "历史宿敌·边境对峙", tension: -65, publicStance: "帝国七大战区与兽族联盟在风痕草原边缘长期陈兵对峙，边贸与领土摩擦频发。", secretAgenda: "帝国视兽族联盟为西进最大障碍，兽族诸部则警惕帝国借附庸国与商路渗透草原。", fromView: "视卡拉什利亚斯为帝国西境头号历史宿敌，持续维持重兵威慑并防范其骑兵与巨兽突袭。", toView: "痛恨人类帝国的扩张野心，凭巡天王庭与狼熊半人马诸部寸步不让，寸土不予强权。", historyNote: "自帝国东扩以来，双方因边境领土与资源冲突长期紧张。" },
        { id: "dip_2", fromId: "augustum", toId: "valentia", status: "vassal", label: "宗主附庸·地城援防", tension: 74, publicStance: "奥古斯提姆帝国向瓦伦蒂亚公国提供持续军事与经济援助，共同镇压无尽地城与交汇出口。", secretAgenda: "帝国借宗主身份在南方维持战略支点，瓦伦蒂亚则借各国代表议会与中立立场避免被彻底吞并。", fromView: "视瓦伦蒂亚为守卫大陆南翼位面出口的关键附庸桥头堡，愿投入军费换取地城安稳与南方影响力。", toView: "珍视帝国的军备与财力援助，同时以法治议会和诸国友好平衡宗主压力，一心死守地城封印。", historyNote: "瓦伦蒂亚家族数百年镇守无尽地城，与帝国皇室渊源深厚。" },
        { id: "dip_3", fromId: "solentis", toId: "norsgard", status: "ally", label: "南北商海互助", tension: 62, publicStance: "索伦蒂斯王国与诺斯加德联盟维持密切远洋贸易，并暗中资助北境抵御帝国压力。", secretAgenda: "索伦蒂斯希望强盛的北境牵制帝国陆权，诺斯加德则需要东南商路的资金与补给守住永夜长垣。", fromView: "视诺斯加德为制衡奥古斯提姆陆权霸主的绝佳北境筹码，乐于以商路红利换取战略平衡。", toView: "看重索伦蒂斯与金狮商会的庞大财力，借南方外援巩固苍白海航道与北境防务。", historyNote: "南北两大海权势力围绕苍白海与东南商海形成的天然呼应。" },
        { id: "dip_4", fromId: "vannia", toId: "berens", status: "embargo", label: "神权与法环理念冲突", tension: -48, publicStance: "梵尼亚教廷斥责伯伦斯法环解构神明与宇宙法则为亵渎，法环则坚持政治中立与学术求索。", secretAgenda: "教廷担心法环公理圣球动摇辉煌女神神权根基，法环穹境三席则严防圣翼骑士团借宗教之名施压。", fromView: "视伯伦斯法环对神性与法则的冷酷解构为傲慢亵渎，对其在东北沿海的独立地位深怀戒心。", toView: "认为梵尼亚教廷过于骄傲保守，只要对方不武力越界，便坚持中立专注观测虚海潮汐。", historyNote: "公理圣球驻留东无尽海以来，神权秩序与理性法环间的理念拉锯从未止息。" },
        { id: "dip_5", fromId: "vannia", toId: "eternal_night", status: "war", label: "辉煌教会与血族千年暗战", tension: -90, publicStance: "辉煌女神教会异端审判庭将血族视为天敌，永夜盟约则依托绯红帷幕与苍棘之塔展开千年暗战。", secretAgenda: "永夜盟约暗中与亡灵位面有限合作以牵制教廷精力，教廷则四处清剿人类城市中的极乐馆暗桩。", fromView: "视永夜盟约及血族十三氏族为必须彻底净化的黑夜异端，异端审判庭千年追猎不休。", toView: "将辉煌女神教会视作唯一天敌，严守绯红帷幕并在幕后渗透诸国以抗衡圣光清剿。", historyNote: "跨越千年的光明神权与黑夜血族宿命之战。" },
        { id: "dip_6", fromId: "solentis", toId: "sahra", status: "neutral", label: "南境商贸竞合与劫掠", tension: -16, publicStance: "双方在东南沿海与赤金沙海商道上既存在大宗贸易往来，又时常爆发商道劫掠与制裁摩擦。", secretAgenda: "索伦蒂斯必要时会切断供应链制裁萨赫拉，萨赫拉财阀与刺客暗线则窥伺潮汐王座的巨额财富。", fromView: "将萨赫拉联邦视作既能做生意又必须随时提防的危险商战对手，随时准备动用供应链反制。", toView: "眼红索伦蒂斯的远洋垄断与金融霸权，一面高价交易魔导与奇货，一面默许商道暗中角力。", historyNote: "东南双商业强权在香料、魔导器与奴隶航路上的长期博弈。" },
        { id: "dip_7", fromId: "lusentia", toId: "vannia", status: "ally", label: "古族与圣国友善旧谊", tension: 52, publicStance: "精灵王庭与翼民圣国梵尼亚彼此尊重秩序与自然遗产，维持传统友善邦交。", secretAgenda: "精灵王庭乐见翼民在北方制衡人类帝国与亡灵，梵尼亚则看重世界树对阿斯塔利亚魔网的稳定作用。", fromView: "虽对翼民的傲慢偶有微词，仍珍视其作为对抗位面入侵与守护大陆秩序的可靠友邦。", toView: "敬重精灵作为阿斯塔利亚文明长子与世界树守护者的历史地位，维系传统友善关系。", historyNote: "两次位面战争以来守望相助铸就的古族友谊。" }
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
      worldQuests: [], // 当前世界的剧情任务线，仅随纪年档案保存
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
    lus.namingRule = "原「精灵王庭·卢森提亚」已成旧纪元历史，现国号为「联邦国家·阿斯塔利亚」，废除世袭王权，由多族裔联邦议会共治。";
    lus.leaders = [
      { name: "希尔薇娅·月枝", title: "联邦首任执剑议长", faction: "多族裔革新议会", characterId: "npc_sylva", note: "亲手签署《联邦宪章》，掌控行政与最高议会协调权" },
      { name: "凯伦·铁鬃", title: "联邦卫戍军总指挥", faction: "联邦卫戍军团", characterId: "npc_kaelen", note: "统领多族裔常备军，是联邦废奴法最坚定的铁壁" },
      { name: "你（执炬变革者）", title: "联邦幕后奠基者", faction: "苍银星庭 / 革新核心", characterId: "player", note: "不居官位却拥有无与伦比的时代威望" }
    ];
    lus.powerDistribution = [
      { faction: "多族裔革新议会", share: 42, color: "#8fcdbb", stance: "执政核心，推动平等宪章与奥术工业" },
      { faction: "联邦卫戍军团", share: 26, color: "#60a5fa", stance: "效忠宪章与边防，力挺废奴与多族裔共治" },
      { faction: "星海商会与观象院", share: 20, color: "#d6b77c", stance: "掌握财政贸易、星港建设与交汇测算" },
      { faction: "旧王庭保守派", share: 12, color: "#eda096", stance: "由原典 46% 跌至边缘，暗中掣肘并寻机反扑" }
    ];
    lus.ambientFacets = [
      "街巷流通联邦星盾币与议会公报，巡卫佩戴双叶星环徽章，精灵、人类与兽族自由民同席议政。",
      "旧王庭守旧贵族残余仍在私下怀念古制，街头酒馆常议论那场改写半岛命运的变法与奠基者。"
    ];
    lus.summary = "由原精灵王庭改制并吸纳周边自由港与兽族自由民建立的跨族裔联邦，正成为抵御第三次位面交汇的新轴心。";
    lus.changed = true;
    lus.lifecycle = "reformed";
    lus.customLore = lus.summary;
    Object.assign(lus.settlements[0], { lord: lus.leaders[0].name, lordTitle: lus.leaders[0].title, house: lus.leaders[0].faction, kind: "联邦首都" });
    lus.historyChain = [
      "复兴纪元 488 年：精灵王庭·卢森提亚（衰落与复兴未定）",
      "复兴纪元 490 年：世界树议政变法，废除纯血议席与奴隶贸易",
      "复兴纪元 492 年：定国号「联邦国家·阿斯塔利亚」，与诺斯加德缔结星海商约"
    ];

    const nor = base.polities.find(p => p.id === "norsgard");
    nor.status = "联邦海上盟友·共研虚海航标";
    nor.power = 78;
    nor.changed = true;
    nor.ambientFacets = [
      "港口常停泊挂联邦星环旗的奥术蒸汽帆船，两地商税互免。",
      "北方水手热衷传唱关于银帆城变法与远海裂隙的歌谣。"
    ];
    nor.historyChain.push("复兴纪元 492 年：与联邦国家·阿斯塔利亚签署星海同盟");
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
    aug.historyChain.push("复兴纪元 492 年：宣布对联邦实施部分战略禁运");

    base.diplomacy = [
      { id: "dip_d1", fromId: "lusentia", toId: "norsgard", status: "ally", label: "星海联邦商约", tension: 78, publicStance: "互免海港关税，共建跨海星辉航道与联防哨塔", secretAgenda: "诺斯加德商团希望借联邦奥术工业反制帝国垄断，顺势掌握北方海权", fromView: "将诺斯加德视作打破帝国陆路封锁的关键海上生命线，愿以奥术工业与自由港股权换取北方商道与联防后盾。", toView: "看中联邦的新锐奥术工业与关税红利，愿借结盟共同反制奥古斯提姆的商路垄断，顺势确立北方海权主导地位。", historyNote: "复兴491年由弗蕾雅·破浪与希尔薇娅共同签署，扭转了半岛孤立局面。" },
      { id: "dip_d2", fromId: "lusentia", toId: "augustum", status: "embargo", label: "帝国西境禁运对峙", tension: -68, publicStance: "帝国封锁陆路商关并斥联邦为乱党，联邦则对等查扣帝国违禁船货", secretAgenda: "帝国西境元帅瓦伦丁正评估闪电突袭的胜算，而帝国南方开明商派却在私下与银帆港走私通商", fromView: "视帝国为当前头号军政威胁，一边严防西境铁骑压境与经济锁喉，一边暗中拉拢帝国南方开明商派瓦解封锁。", toView: "把多族裔联邦视作动摇帝国法统的危险异端，既忌惮其奥术动员力与废奴思潮扩散，又盘算以禁运拖垮后择机闪电击溃。", historyNote: "自复兴490年精灵王庭改制为多族裔联邦以来，帝国贵族视之为动摇君权的心腹大患。" },
      { id: "dip_d3", fromId: "lusentia", toId: "karash", status: "ally", label: "废奴自由民协约", tension: 66, publicStance: "承认兽族自由民在联邦享有平等公民权，联合打击边境奴隶贩子", secretAgenda: "卡拉什草原各部藉此获得稳定粮铁补给，减轻对奥古斯提姆帝国的经济依赖", fromView: "将草原大帐视作牵制帝国侧翼的天然陆上盟友，通过废奴协约与粮铁互换换取可靠的边防协同与骑兵威慑。", toView: "感激联邦给予兽族自由民平等地位并重创奴隶贩子，借银帆港稳定的粮铁补给逐步摆脱对帝国的依附。", historyNote: "凯伦·铁鬃在银帆城立下战功后，亲手促成联邦与草原大帐互派常驻使节。" },
      { id: "dip_d4", fromId: "vannia", toId: "berens", status: "embargo", label: "神权与法环理念冲突", tension: -48, publicStance: "梵尼亚教廷斥责伯伦斯法环解构神明法则为亵渎，法环则坚持政治中立与虚海求索", secretAgenda: "梵尼亚圣殿高层暗中派遣观星使同时评估联邦、帝国与法环，警惕第三次交汇前的秩序失控", fromView: "视伯伦斯法环对神性与宇宙法则的冷酷解构为傲慢亵渎，对其独立于教权之外深怀戒心。", toView: "认为梵尼亚教廷过于骄傲保守，只要圣翼骑士团不武力越界，穹境三席便继续专注观测虚海。", historyNote: "自公理圣球驻留东无尽海以来，神权与法环的理念摩擦绵延百年。" },
      { id: "dip_d5", fromId: "solentis", toId: "sahra", status: "neutral", label: "南境商海竞合与暗战", tension: -18, publicStance: "潮汐王座与赤金沙海维持大宗商贸往来，但在远洋航路与魔导专利上明争暗斗", secretAgenda: "萨赫拉暗面静寂之王正借南洋商船渗透大陆情报，索伦蒂斯深蓝议会则随时准备切断其供应链", fromView: "把萨赫拉联邦视作既有利可图又必须紧盯的商战强敌，必要时直接联合金狮商会断供施压。", toView: "觊觎索伦蒂斯的东南海权与巨额金融红利，一面做魔导军火买卖，一面默许暗线试探潮汐王座。", historyNote: "东南沿海双商业强权长期在香料、魔导与奴隶商路上角力。" }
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
          summary: "出身卢森提亚古老月枝氏族旁支。父辈曾任王庭巡林骑士长，因反对守旧长老院闭关与血统清洗遭排挤失势，令希尔薇娅自幼看透王庭腐朽。",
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
            "复兴纪元 488 年：因混血身份屡遭王庭学院拒之门外，只能在孤儿院阁楼偷偷临摹星图。"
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
      { id: "e3", fromId: "npc_sylva", toId: "npc_lyra", kind: "heir", label: "义女 / 联邦继任者", branchId: "main", publicFace: "执剑议长与月枝氏族养女", aToB: "嘴上要求极严，实则已把莱拉当成未来托付联邦的接班人", bToA: "极力想让希尔薇娅骄傲，却偶尔害怕自己混血的身份会给义母招来旧贵族非议", secret: "希尔薇娅私下悄悄压下了三份针对莱拉血统的议会弹劾案，从未告诉她", trust: 88, tension: 24 },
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
        overview: "跨越八百载六代长生世系的卢森提亚古剑贵族。自二次位面交汇前便拱卫世界树外环，中世因蚀界禁术之争与同宗暗澜一脉决裂，又曾有游学支脉联姻西境人类星陨氏族而播下同源血统；至复兴488年由希尔薇娅执剑破旧立新。",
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
          { gen: 4, eraLabel: "第 4 代 · 星海通婚", phase: "拓业", patriarch: "洛萨林·月枝", spouse: "米拉贝尔（白塔学者）", title: "王庭星象典籍官", lifespan: "复兴 132 – 复兴 368 年", deed: "纵容爱女艾琳离岛游学并联姻西境人类星陨氏族，虽遭长老院申斥，却悄然在人类世界播下了月枝血脉与守望旧约。", branches: ["艾琳·月枝一脉：融入星陨·亚尔维斯氏族，血脉延续至今"] },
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

    // 7. 示范世界剧情任务线（由现世格局推演）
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
        impact: "在阿斯塔利亚境内，普通民众与革新派对主角天然抱有敬重，而旧王庭保守派则暗中忌惮。"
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
      { id: "log_demo_1", time: "23:35:04", status: "ok", trigger: "首次自动建档", mode: "世界书+前情建档", model: "gemini-2.5-flash", summary: "完成 10 国格局、9 条角色视角关系与 5 篇家国故事建档", detail: "已核对原典政权设定、近期正文和人物关系" }
    ];

    base.rift = { stage: 1, tension: 25, planeId: "void_sea", branchId: "if_erosion_fall", signal: RIFT_STAGES[1] };
    Object.assign(base.planes.find(p => p.id === "void_sea"), {
      convergencePct: 25, convergenceStage: "omen", permeability: { sound: true, light: true, matter: false, living: false }
    });
    return base;
  }

  // 官方 v4.3 十国全量下辖城市 / 行省 / 公国领 / 要塞 / 自治域与领主体系（42 座核心地标）
  const INITIAL_SETTLEMENTS_BY_POLITY = {
    augustum: [
      { id: "set_aug_capital", name: "艾瑟嘉德", kind: "帝国首都", lord: "维奥莱塔·马克西姆·奥古斯塔", lordTitle: "帝国女皇（直辖）", house: "奥古斯塔皇室", prosperity: 96, garrison: 95, order: 90, specialty: "皇权中枢 · 炼金公会翠玉之塔 · 圣灵教会总部 · 6月大考月", status: "繁华森严", rumor: "六月大考将近，六大世袭贵族正暗中争夺新一批行省督察席位。" },
      { id: "set_aug_ironforge", name: "铁炉堡", kind: "西境要塞", lord: "西境战区大元帅", lordTitle: "帝国西境战区司令", house: "霍亨伯格军勋世家", prosperity: 74, garrison: 96, order: 86, specialty: "西境铁壁 · 军工锻造 · 抗衡兽族联盟前沿", status: "戒备森严", rumor: "风痕草原斥候近来活动频密，铁炉堡连夜调拨了一批魔导重炮。" },
      { id: "set_aug_goldvalley", name: "金谷城", kind: "东部粮都", lord: "金谷省督", lordTitle: "帝国东部粮储总督", house: "波流家族", prosperity: 90, garrison: 70, order: 84, specialty: "帝国粮仓 · 运河商贸 · 贵族庄园群", status: "丰饶富庶", rumor: "波流家族与金狮商会的秋粮期约暗藏高额差价。" },
      { id: "set_aug_clocktower", name: "时钟塔城", kind: "魔法中心", lord: "魔法协会大导师议会", lordTitle: "时钟塔城联席执政", house: "魔法协会 / 温德姆家族", prosperity: 88, garrison: 74, order: 88, specialty: "魔法协会总部 · 奥术教育 · 魔导工坊", status: "学风鼎盛", rumor: "时钟塔城近来频繁与伯伦斯法环交流虚海观测数据，引来枢密院侧目。" },
      { id: "set_aug_chenzhong", name: "辰钟省（含边境领）", kind: "南境行省", lord: "辰钟省督与南境伯爵团", lordTitle: "行省总督（中央任命）", house: "施密特 / 戈登 / 雷文家族", prosperity: 78, garrison: 82, order: 76, specialty: "对瓦伦蒂亚补给通道 · 南境商税枢纽", status: "商旅络绎", rumor: "流向无尽地城的军备与药剂车队几乎日夜不绝。" }
    ],
    karash: [
      { id: "set_kar_court", name: "巡天王庭", kind: "移动首都", lord: "兽族联盟霸主", lordTitle: "诸族推举最高领袖", house: "巡天巨兽背负王庭", prosperity: 82, garrison: 96, order: 80, specialty: "巡天巨兽移动首都 · 联盟议会 · 战时最高号令", status: "巡游草原", rumor: "巡天巨兽本季向风痕草原东缘缓行，令帝国铁炉堡神经紧绷。" },
      { id: "set_kar_hyacinth", name: "风信子城", kind: "商贸加盟城", lord: "狐族大酋长", lordTitle: "货币发行与风语商盟主事", house: "狐族 / 礼狐商盟", prosperity: 88, garrison: 68, order: 82, specialty: "联盟官方货币铸行 · 风语商队总站 · 跨国银行", status: "商贾云集", rumor: "狐族商队正悄悄收购帝国与精灵两边的魔晶原矿。" },
      { id: "set_kar_longyuan", name: "龙渊京", kind: "水域重镇", lord: "蝾螈族水灵大萨满", lordTitle: "天镜湖水域城主", house: "蝾螈族 / 鼠族工匠盟", prosperity: 76, garrison: 78, order: 78, specialty: "天镜湖水师 · 灵气术法 · 魔物育种与移动平台工坊", status: "水泽灵秀", rumor: "天镜湖深处近日偶现异样元素波动，萨满们正在占卜。" },
      { id: "set_kar_windscar", name: "风痕草原诸部牧野", kind: "核心战族领", lord: "狼族、熊族与半人马大酋长", lordTitle: "三大战族共主", house: "狼族 / 熊族 / 半人马 / 猫族", prosperity: 70, garrison: 92, order: 74, specialty: "半人马铁骑 · 熊族破阵重兵 · 优育战兽牧群", status: "枕戈待旦", rumor: "边境奴隶贩子再度出没，猫族斥候已展开暗中猎杀。" }
    ],
    vannia: [
      { id: "set_van_capital", name: "梵蒂亚圣都", kind: "神权首都", lord: "梵尼亚教皇与侍神圣女", lordTitle: "最高神权执政", house: "圣座会议 / 辉煌教会", prosperity: 90, garrison: 94, order: 96, specialty: "辉煌女神圣殿 · 圣仪院 · 白羽裁庭 · 圣学院", status: "圣光肃穆", rumor: "白羽裁庭近日收紧了外来魔导器的强制登记审查。" },
      { id: "set_van_skydom", name: "神迹浮岛空域", kind: "空中要塞群", lord: "圣翼骑士团团长", lordTitle: "全大陆最强空军统帅", house: "圣翼骑士团", prosperity: 76, garrison: 98, order: 92, specialty: "立体云海交通 · 圣翼骑士团驻地 · 高空巡防", status: "云端严备", rumor: "圣翼巡逻队在东海云层边际曾与伯伦斯浮空探针短暂对峙。" },
      { id: "set_van_houses", name: "光尘高地（十二圣羽采邑）", kind: "圣羽贵族领", lord: "圣羽十二世家家主议会", lordTitle: "世袭荣誉家族（隶属教廷）", house: "圣羽十二大家族", prosperity: 80, garrison: 80, order: 88, specialty: "圣纹工坊 · 圣礼器锻造 · 比翼斗竞技场", status: "荣耀森严", rumor: "两家百年宿怨的圣羽贵族近日再度约定了比翼斗。" }
    ],
    lusentia: [
      { id: "set_lus_capital", name: "卢泰西亚", kind: "王庭首都", lord: "凤凰王艾尔瑞安 & 永恒女王塞蕾诺亚", lordTitle: "二元宫廷共主", house: "高精灵双宫与五院", prosperity: 86, garrison: 82, order: 78, specialty: "凤羽政务院 · 恒星仪典院 · 星辉学塔 · 弦星区", status: "华美迟暮", rumor: "弦星区年轻精灵私下传阅的「复兴之问」已令凤羽政务院倍感棘手。" },
      { id: "set_lus_elvenheim", name: "艾尔文海姆（世界树圣域）", kind: "木精灵自治体", lord: "奥兰迪尔", lordTitle: "木精灵首席长老", house: "世界树圣域长老议会", prosperity: 80, garrison: 84, order: 90, specialty: "世界树魔力源头 · 自然魔网守护 · 东部山林自治", status: "苍翠静谧", rumor: "世界树外围古根近日微微震颤，似乎感应到虚海潮汐提前逼近。" },
      { id: "set_lus_whiteflame", name: "白焰港 / 星冕港", kind: "精灵海权港", lord: "银帆同盟与龙誓骑团提督", lordTitle: "联合海防巡逻队高层", house: "银帆同盟 / 龙誓骑团", prosperity: 84, garrison: 80, order: 76, specialty: "精灵远洋商路 · 联合海防巡逻队基地 · 殖民补给", status: "海风紧张", rumor: "暗澜黑方舟近期在西南航道频频劫掠王庭商船。" },
      { id: "set_lus_darkisles", name: "暗澜群岛与黑方舟", kind: "叛离割据域", lord: "萨雷菈", lordTitle: "暗精灵至高家族主母", house: "至高家族 / 次席同盟 / 碎星市", prosperity: 74, garrison: 86, order: 64, specialty: "黑方舟移动舰城 · 碎星市黑市 · 暗影秘术", status: "诡谲备战", rumor: "碎星市黑市近日高价收购有关古精灵战略兵器与蚀界遗物的线索。" },
      { id: "set_lus_northdwarf", name: "龙脊北境矮人聚落", kind: "杂居自治领", lord: "山地矮人长老炉主", lordTitle: "迁徙矮人氏族首领", house: "二战南迁矮人余脉", prosperity: 70, garrison: 74, order: 82, specialty: "符文锻造 · 山脉矿道 · 木精灵北境协防", status: "炉火不息", rumor: "老矮人匠师仍保留着古纪元失落熔炉的残缺图纸。" }
    ],
    solentis: [
      { id: "set_sol_capital", name: "潮汐王座", kind: "双核首都", lord: "安娜斯塔西娅·佛罗伦丝·索伦蒂斯", lordTitle: "双界共主 / 女王", house: "索伦蒂斯王室 / 深蓝议会", prosperity: 98, garrison: 84, order: 78, specialty: "海晶不夜城 · 深蓝议会 · 深蓝拍卖会 · 洗钱与金融枢纽", status: "纸醉金迷", rumor: "深蓝议会空出一席高价席位，霍克与韦尔两家正暗中竞价角力。" },
      { id: "set_sol_pearl", name: "珍珠湾", kind: "娱乐与灰产之都", lord: "菲尔德伯爵与韦尔本家代表", lordTitle: "地下灰产与魔导权贵共辖", house: "菲尔德家族 / 韦尔家族", prosperity: 94, garrison: 68, order: 58, specialty: "博彩赌场 · 红灯区 · 地下情报网 · 典当古物街", status: "暗流翻涌", rumor: "珍珠湾典当行街流出疑似古精灵遗物，引来各方密探与黑市买家。" },
      { id: "set_sol_stormkeep", name: "风暴堡", kind: "海军总部", lord: "瓦雷利乌斯公爵", lordTitle: "王国海军大统帅（纯血人鱼）", house: "瓦雷利乌斯家族", prosperity: 78, garrison: 95, order: 88, specialty: "国家级远洋舰队 · 深海巨兽防线 · 剿灭海贼王联盟", status: "军港森严", rumor: "瓦雷利乌斯舰队正在整备重型海战编队，准备清剿南洋海盗王。" },
      { id: "set_sol_silversail", name: "银帆城", kind: "自由贸易港", lord: "霍克侯爵与金狮商会理事", lordTitle: "自由港贸易执政", house: "霍克家族 / 金狮商会", prosperity: 95, garrison: 76, order: 74, specialty: "全大陆最大远洋吞吐港 · 金狮商会总部脉 · 跨国商船", status: "百舸争流", rumor: "银帆港近期悄然提高了对萨赫拉商船的泊位与魔导器验关费。" },
      { id: "set_sol_cerelia", name: "赛瑞利亚", kind: "原生人鱼自治区", lord: "赛瑞利亚共鸣歌者议会", lordTitle: "人鱼文化宗主", house: "原生种人鱼 / 费舍尔家族", prosperity: 82, garrison: 80, order: 92, specialty: "海洋生态圣域 · 珍珠矿脉硬通货 · 万族歌声共鸣", status: "澄澈超然", rumor: "原生人鱼长老对潮汐王座日益失控的享乐主义与污染颇有微词。" }
    ],
    norsgard: [
      { id: "set_nor_whitecity", name: "白曜城（云息盆地）", kind: "联邦首都", lord: "埃德蒙·瓦尔克", lordTitle: "联邦议会轮值议长", house: "联邦议会直辖区", prosperity: 84, garrison: 80, order: 86, specialty: "联邦议会 · 凛冬大学 · 联邦出版署 · 苍白海法度", status: "政令通达", rumor: "五大公国代表正围绕新一年度永夜长垣军费分摊展开激烈辩论。" },
      { id: "set_nor_visgrad", name: "维斯格拉德公国", kind: "铁血军事公国", lord: "瓦勒良·维斯格拉德", lordTitle: "维斯格拉德大公（第五层级）", house: "维斯格拉德家族", prosperity: 74, garrison: 94, order: 84, specialty: "破碎黑皇冠铁链纹章 · 永夜长垣核心防区 · 重装北境军", status: "霜甲林立", rumor: "瓦勒良大公坚称今冬白霜之潮规模远超往年，要求全联盟提前动员。" },
      { id: "set_nor_nordheim", name: "诺德海姆公国（琥珀加德）", kind: "粮商公国", lord: "奥斯蒙·琥珀", lordTitle: "诺德海姆大公（第五层级）", house: "琥珀家族", prosperity: 86, garrison: 76, order: 84, specialty: "麦穗金琥珀纹章 · 北境粮仓 · 琥珀矿产与林歌城", status: "殷实稳健", rumor: "琥珀家族正与南方索伦蒂斯商船洽谈冬粮与毛皮大单。" },
      { id: "set_nor_ulfen", name: "乌尔芬公国", kind: "铁杉战狼公国", lord: "瓦尔加德·乌尔芬", lordTitle: "乌尔芬大公（第五层级）", house: "乌尔芬家族", prosperity: 72, garrison: 90, order: 80, specialty: "银色巨狼与铁杉纹章 · 冰原游骑兵 · 挽歌堡要塞", status: "悍勇守边", rumor: "乌尔芬游骑兵在永冻冰原前哨发现了未知异界残骸。" },
      { id: "set_nor_aegir", name: "埃吉尔海德公国（霜镜港）", kind: "海商公国", lord: "维克多·斯特林", lordTitle: "霜风商会执政官（第五层级）", house: "霜风商会联盟", prosperity: 90, garrison: 78, order: 82, specialty: "船锚双头鹰纹章 · 苍白海远洋航运 · 破冰商船队", status: "港贸兴旺", rumor: "维克多正密谋绕开帝国关税壁垒，开辟直通雾晶港的新航线。" },
      { id: "set_nor_skal", name: "斯卡尔公国（龙吼堡垒）", kind: "龙裔公国", lord: "萨里安", lordTitle: "斯卡尔大公（第五层级）", house: "龙裔长老会", prosperity: 76, garrison: 92, order: 86, specialty: "闪电龙翼纹章 · 龙吼堡垒 · 雷霆龙裔战团", status: "雷霆威严", rumor: "龙裔长老会近日感应到碎冕冰脊深处有古龙脉动苏醒的迹象。" }
    ],
    berens: [
      { id: "set_ber_hub", name: "伯伦斯枢纽（公理圣球）", kind: "浮空魔法中枢", lord: "亚瑟·赫利俄斯 / 埃拉拉·星视 / 浮士德", lordTitle: "穹境三席（三院合议）", house: "日冕院 / 月帷院 / 衔尾蛇院", prosperity: 92, garrison: 90, order: 94, specialty: "公理圣球虚海观测 · 轮值行政 · 顶尖魔法研究", status: "理性运转", rumor: "月帷院最新观测曲线显示，某处跨位面潮汐出现异常尖峰。" },
      { id: "set_ber_mistport", name: "雾晶港", kind: "自治港口特区", lord: "雾晶港务委员会", lordTitle: "本地七方联合自治议会", house: "金雾商行 / 凝晶秘社 / 捕雾者行会 / 造船厂", prosperity: 92, garrison: 74, order: 72, specialty: "三色海雾固化雾晶 · 雾晶盲盒拍卖 · 技术掮客灰市", status: "雾光繁华", rumor: "技术掮客圈传言有一份法环流出的旧型空间压制机蓝图即将现身拍卖。" },
      { id: "set_ber_academy", name: "雾晶学院", kind: "顶级魔法学府", lord: "魔法协会驻港院长团", lordTitle: "法环直连学府", house: "魔法协会（法环核心伙伴）", prosperity: 86, garrison: 72, order: 90, specialty: "复兴298年创立 · 跨国法师深造 · 法环预备考场", status: "英才云集", rumor: "今年通过法环授徽考查的年轻天才数量创下十年新高。" }
    ],
    sahra: [
      { id: "set_sah_azhar", name: "阿兹哈尔", kind: "明面首都", lord: "法里斯·阿尔·瓦希德", lordTitle: "联邦首席执行官（第五层级）", house: "瓦希德家族 / 行政议会", prosperity: 92, garrison: 82, order: 76, specialty: "金色穹顶 · 烈日大角斗场 · 城邦财阀行政议会", status: "赤金璀璨", rumor: "哈立德财阀在烈日角斗场推出了一批来历神秘的异族角斗士。" },
      { id: "set_sah_alamut", name: "阿勒穆特", kind: "暗面圣都", lord: "哈桑·伊本·萨巴赫", lordTitle: "静寂之王（第六层级）", house: "萨巴赫家族（刺客宗主）", prosperity: 78, garrison: 96, order: 94, specialty: "刺客圣地 · 联邦真正幕后统摄中枢 · 暗影情报网", status: "静寂莫测", rumor: "阿勒穆特的影子已悄然渗透进东南沿海多座港口城市。" },
      { id: "set_sah_baitnar", name: "拜特·纳尔", kind: "魔导工程都", lord: "魔导工程院大首席", lordTitle: "工程与炼金军工总管", house: "阿克拉姆 / 瓦希德资助", prosperity: 88, garrison: 80, order: 82, specialty: "工程师学院 · 魔晶储能标准化产线 · 炼金火器与魔导武装", status: "机巧轰鸣", rumor: "新一代魔晶连发步枪刚刚列装联邦精锐禁卫军。" },
      { id: "set_sah_darsuq", name: "达尔·苏克", kind: "沙海要塞", lord: "沙海边防军团统帅", lordTitle: "北部荒漠要塞司令", house: "法希姆 / 边防军阀", prosperity: 72, garrison: 90, order: 74, specialty: "军事要塞 · 抵御悲鸣沼泽游荡亡灵与沙漠天灾", status: "黄沙备战", rumor: "悲鸣沼泽边缘的亡灵群最近比往季更加躁动不安。" },
      { id: "set_sah_bahar", name: "巴哈尔港", kind: "炼金海港", lord: "阿克拉姆家族外贸主事", lordTitle: "联邦海港总督", house: "阿克拉姆家族 / 哈立德船团", prosperity: 86, garrison: 76, order: 68, specialty: "炼金外贸 · 奴隶学院航线 · 与索伦蒂斯商战前沿", status: "帆影暗涌", rumor: "索伦蒂斯的私掠船与巴哈尔港捕奴船团近日在南洋摩擦升级。" }
    ],
    valentia: [
      { id: "set_val_capital", name: "诺瓦·瓦伦蒂亚城", kind: "冒险者圣城", lord: "阿德莱德·梵·瓦伦蒂亚", lordTitle: "瓦伦蒂亚女大公（第五层级 Lv19）", house: "瓦伦蒂亚裁决家族 / 各国议会", prosperity: 90, garrison: 88, order: 88, specialty: "冒险者公会总部 · 炼金分部 · 万物集市 · 高效法治", status: "铁律繁荣", rumor: "冒险者公会总部刚刚挂出数份直指地城深层异动的 A 级与 S 级悬赏。" },
      { id: "set_val_dungeon", name: "无尽地城封印区", kind: "位面桥头堡", lord: "公爵禁军与各国联防督军", lordTitle: "地城封印镇守指挥部", house: "瓦伦蒂亚禁军 / 帝国援军", prosperity: 62, garrison: 96, order: 84, specialty: "封印第二次位面交汇出口 · 深层魔物清剿 · 古代异界矿材", status: "重兵封锁", rumor: "地城底层封魔圣纹上月出现了百年未见的微弱裂响。" },
      { id: "set_val_pioneer", name: "开拓港", kind: "外贸补给港", lord: "瓦伦蒂亚议会港务长", lordTitle: "跨国物资接收官", house: "各国代表议会 / 商坊", prosperity: 80, garrison: 74, order: 80, specialty: "接收帝国与诸国援防物资 · 冒险者远洋集散地", status: "货轮穿梭", rumor: "帝国与索伦蒂斯各自运抵的大批炼金药剂正在此清点入库。" }
    ],
    eternal_night: [
      { id: "set_en_capital", name: "诺克瓦罗斯", kind: "半位面圣都", lord: "永夜元老院", lordTitle: "十三氏族最高立法与裁决机构", house: "梵卓 / 托瑞朵 / 睿魔尔 / 布鲁赫等十三氏族", prosperity: 86, garrison: 92, order: 90, specialty: "悲鸣沼泽深处永恒黑夜半位面 · 初拥圣殿 · 鲜血晚宴", status: "猩红静谧", rumor: "元老院正就「是否趁第三次交汇前扩编外环血裔」发生激烈争吵。" },
      { id: "set_en_spire", name: "苍棘之塔", kind: "秘密执法堡垒", lord: "苍棘之塔大审判官", lordTitle: "元老院直属精英武力首脑", house: "苍棘之塔（布鲁赫/睿魔尔精英）", prosperity: 70, garrison: 96, order: 95, specialty: "执行绯红帷幕铁律 · 猎杀叛逆血族 · 对抗教会异端审判庭", status: "锋芒暗藏", rumor: "苍棘之塔刚派出小队清扫了一名在人类都市暴露行踪的年轻霓虹血族。" },
      { id: "set_en_elysium", name: "诸国「极乐馆」网络", kind: "隐秘现世据点", lord: "各人类城市血族亲王", lordTitle: "区域绯红帷幕代理人", house: "梵卓 / 托瑞朵内环亲王", prosperity: 88, garrison: 72, order: 76, specialty: "渗透人类贵族与执法体系 · 金狮商会暗线 · 地下灰色情报", status: "暗流织网", rumor: "帝都与潮汐王座的两座极乐馆近来成了贵族秘密交易禁物的首选场所。" }
    ]
  };
  for (const pol of INITIAL_POLITIES) {
    Object.assign(pol, { lifecycle: "active", fallenYear: null, successorId: "", successorName: "", fallenNote: "", customLore: "" });
    pol.settlements = JSON.parse(JSON.stringify(INITIAL_SETTLEMENTS_BY_POLITY[pol.id] || []));
  }
  // 战局为玩家可触发的分歧，与既定前史分开保存。
  const WAR_SCENARIOS = {
    parallel: {
      name: "平行世界入侵", planeId: "void_sea", city: "set_sol_pearl", parent: "era_488",
      faction: "镜海远征廷", commander: "镜像执政官", land: "倒影群岛",
      story: "镜像军团沿倒置的海岸线登陆，要把异线的疆界搬到现世。双方同名者的誓约互相牵制。"
    },
    convergence: {
      name: "第三次位面交汇", planeId: "undead_plane", city: "set_val_capital", parent: "era_inv2",
      faction: "灰潮亡国议庭", commander: "蚀界督军", land: "灰烬河谷",
      story: "瓦伦蒂亚无尽地城的封魔圣纹裂响，异界信徒里应外合。红叶镇古战场双剑镇眼松动，亡灵与蚀界大潮自南境涌来。"
    },
    relic: {
      name: "古兵器与英灵次元乱战", planeId: "elemental_rift", city: "set_ber_mistport", parent: "era_inv1",
      faction: "失落浮岛舰盟", commander: "断翼舰队长", land: "悬天列岛",
      story: "浴羽屿、月池屿与星冕巨舟·曦凤裁决争夺制空权。意识海深层的英灵座只投下从者，须由英灵认可契约，御主持续供魔。器灵有自己的意志。"
    },
    future: {
      name: "绝望未来逆行远征", planeId: "corrosion", city: "set_aug_ironforge", parent: "era_488",
      faction: "终夜远征政府", commander: "逆行军首席执政", land: "明日废土",
      story: "十年后大陆沦陷，携着今日死者名册的远征军穿越时间，宣称唯有铁血接管大陆才能阻止灭世。"
    }
  };
  const RIFT_STAGES = ["天幕平静", "跨界传闻与天象失真", "异界遗物与残骸现世", "镜像或未来来客降临", "天幕撕裂 · 次元战争"];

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
    WAR_SCENARIOS, RIFT_STAGES,
    OFFICIAL_PREHISTORY,
    INITIAL_PLANES,
    INITIAL_POLITIES,
    INITIAL_SETTLEMENTS_BY_POLITY,
    createFreshWorldState,
    createDemoSandboxState
  };
})();
