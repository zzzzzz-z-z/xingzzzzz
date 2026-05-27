/**
 * ╔══════════════════════════════════════════════════════╗
 * ║  星座网站 · 核心脚本 app.js                           ║
 * ║  包含：星座数据库 / 星空背景 / 日报生成算法 / 路由控制  ║
 * ╚══════════════════════════════════════════════════════╝
 */

/* ─────────────────────────────────────────────────────
   1. 星座数据库
   ───────────────────────────────────────────────────── */
const ZODIACS = [
  {
    id: 'aries',
    name: '白羊座',
    en: 'Aries',
    symbol: '♈',
    emoji: '🐏',
    dateRange: '3/21 - 4/19',
    element: '火',
    elementEn: 'Fire',
    elementClass: 'element-fire',
    planet: '火星',
    quality: '开创',
    color: '#ef5350',
    traits: ['勇敢', '热情', '冲动', '直接', '好胜', '乐观', '独立'],
    keywords: ['行动力', '领导力', '开拓精神'],
    desc: '白羊座是黄道第一宫，象征春天的开始与新生。火星赋予了白羊座无穷的行动力与竞争欲。白羊座的人思维敏捷、个性直率，是天生的行动派与领导者。',
    personality: '白羊座性格热情洋溢、充满干劲，做事雷厉风行，不喜欢拖泥带水。他们有强烈的自我意识和独立精神，面对困难时第一反应是冲上去解决，而非退缩观望。在人际关系中，他们坦诚直接，有时略显莽撞，但出发点永远是真诚。',
    love: '感情中白羊座热烈而主动，一旦锁定目标便全力追求。他们不善于隐藏感情，爱了就表白，不爱了也会明说。与白羊座相处，你会感受到充沛的激情，但也要做好他们偶尔"点火就着"的心理准备。最佳搭档：狮子座、射手座、双子座。',
    career: '白羊座在职场中天生具有领导气场，适合创业、销售、运动、军事、急救等需要快速决策和强执行力的领域。他们对重复性工作耐心不足，更适合挑战性强、节奏快的岗位。',
    health: '白羊座主管头部，容易有头痛、偏头痛及面部皮肤问题。运动过度也是常见困扰，需注意避免冲动行事导致的意外受伤。规律的有氧运动和充足睡眠是保持状态的关键。',
    famous: ['梵高（3/30）', '埃隆·马斯克（6/28 金星在白羊）', '小罗伯特·唐尼（4/4）']
  },
  {
    id: 'taurus',
    name: '金牛座',
    en: 'Taurus',
    symbol: '♉',
    emoji: '🐂',
    dateRange: '4/20 - 5/20',
    element: '土',
    elementEn: 'Earth',
    elementClass: 'element-earth',
    planet: '金星',
    quality: '固定',
    color: '#66bb6a',
    traits: ['稳定', '务实', '耐心', '占有欲', '享乐', '固执', '可靠'],
    keywords: ['稳定感', '物质满足', '审美力'],
    desc: '金牛座是土象星座，由象征美与爱的金星守护，兼具务实的土象特质和对美好事物的追求。',
    personality: '金牛座以稳定、踏实著称。他们不喜欢变化，倾向于建立稳固的生活节奏。对承诺非常认真，一旦答应的事就会做到。有强烈的五感享受，热爱美食、音乐、自然和物质安全感。',
    love: '金牛座在感情中表现为慢热但忠诚，一旦确定了就会全力守护。他们重视稳定的关系，不喜欢无疾而终的恋情。占有欲强，但同时也会给伴侣无与伦比的安全感。最佳搭档：处女座、摩羯座、巨蟹座。',
    career: '金牛座适合金融、银行、地产、农业、艺术、设计等与物质和美学相关的领域。执行力强，能持之以恒地完成长期目标。财商高，善于积累财富。',
    health: '金牛座主管颈部和喉咙，容易有扁桃体炎、甲状腺问题及颈椎不适。需要注意体重管理，因为他们对美食的热爱可能带来摄入过多的风险。',
    famous: ['莎士比亚（4/23）', '奥黛丽·赫本（5/4）', '马克·扎克伯格（5/14）']
  },
  {
    id: 'gemini',
    name: '双子座',
    en: 'Gemini',
    symbol: '♊',
    emoji: '👯',
    dateRange: '5/21 - 6/21',
    element: '风',
    elementEn: 'Air',
    elementClass: 'element-air',
    planet: '水星',
    quality: '变动',
    color: '#4fc3f7',
    traits: ['聪明', '善变', '好奇', '口才', '多面', '机智', '社交'],
    keywords: ['信息处理', '沟通力', '适应性'],
    desc: '双子座由水星守护，具有超强的信息处理和沟通能力，思维灵活多变，永远对新事物充满好奇。',
    personality: '双子座思维活跃，能同时关注多个话题。他们健谈、风趣，是聚会上的焦点。内心常有两个声音在对话，因此有"双面人"之称，但这正是他们看问题全面的体现。',
    love: '双子座感情丰富但难以专注，需要能和他们进行思想交流的伴侣。他们害怕乏味，需要新鲜感和刺激。最佳搭档：天秤座、水瓶座、白羊座。',
    career: '双子座适合媒体、写作、教育、销售、公关、翻译等与沟通相关的职业。学习能力极强，但专注度有时不足，需有意识地完成既定目标。',
    health: '双子座主管肺和手臂，容易有呼吸系统问题和神经系统紧张。过度用脑会导致失眠和焦虑，需注意劳逸结合。',
    famous: ['玛丽莲·梦露（6/1）', '安吉丽娜·朱莉（6/4）', '马斯克（不是金牛就是双子区）']
  },
  {
    id: 'cancer',
    name: '巨蟹座',
    en: 'Cancer',
    symbol: '♋',
    emoji: '🦀',
    dateRange: '6/22 - 7/22',
    element: '水',
    elementEn: 'Water',
    elementClass: 'element-water',
    planet: '月亮',
    quality: '开创',
    color: '#ce93d8',
    traits: ['敏感', '关爱', '家庭', '情绪化', '直觉', '保护', '依恋'],
    keywords: ['情感深度', '家庭归属', '直觉力'],
    desc: '巨蟹座由月亮守护，是十二星座中最具母性关怀的星座，情感丰富，重视家庭与安全感。',
    personality: '巨蟹座情感细腻，对身边的人充满关爱与保护欲。他们直觉非常准确，能感受到他人的情绪变化。外表看似坚硬，内心却极度敏感，需要被理解和接纳。',
    love: '巨蟹座在感情上极度投入，一旦爱上便无怨无悔地付出。他们重视情感安全感，害怕被抛弃。是十二星座中最忠诚的伴侣之一。最佳搭档：天蝎座、双鱼座、金牛座。',
    career: '巨蟹座适合医护、教育、心理咨询、餐饮、房地产及艺术创作等领域。他们有出色的同理心，擅长照顾和服务他人。',
    health: '巨蟹座主管胸部和胃部，情绪波动时容易出现消化问题。需要学会情绪管理，避免将压力积压在身体里。',
    famous: ['黛安娜王妃（7/1）', '梅丽尔·斯特里普（6/22）', '林肯（2/12, 上升巨蟹）']
  },
  {
    id: 'leo',
    name: '狮子座',
    en: 'Leo',
    symbol: '♌',
    emoji: '🦁',
    dateRange: '7/23 - 8/22',
    element: '火',
    elementEn: 'Fire',
    elementClass: 'element-fire',
    planet: '太阳',
    quality: '固定',
    color: '#ffd54f',
    traits: ['自信', '慷慨', '戏剧性', '骄傲', '创造力', '热情', '领袖气质'],
    keywords: ['表现欲', '荣誉感', '创造力'],
    desc: '狮子座由太阳守护，象征光芒与荣耀。天生具有舞台感和领袖气质，充满创造力和感染力。',
    personality: '狮子座热情、大方、自信，天生爱出风头。他们喜欢被关注，也懂得如何回报他人的爱。有强烈的荣誉感和尊严，不能接受轻视。骨子里慷慨大方，是朋友圈里最温暖的存在。',
    love: '狮子座在感情中主动而热烈，擅长制造浪漫。他们需要被崇拜和欣赏，同样也会全心全意地宠爱伴侣。最佳搭档：白羊座、射手座、天秤座。',
    career: '狮子座适合表演艺术、娱乐、管理、政治及任何需要领导力的领域。他们在聚光灯下表现最佳，适合担任领导者或代言人角色。',
    health: '狮子座主管心脏和背部，需要注意心血管健康。过于好强有时会带来高压，注意释放压力和适当休息。',
    famous: ['拿破仑（8/15）', '欧巴马（8/4）', '麦当娜（8/16）']
  },
  {
    id: 'virgo',
    name: '处女座',
    en: 'Virgo',
    symbol: '♍',
    emoji: '👧',
    dateRange: '8/23 - 9/22',
    element: '土',
    elementEn: 'Earth',
    elementClass: 'element-earth',
    planet: '水星',
    quality: '变动',
    color: '#a5d6a7',
    traits: ['细致', '完美主义', '分析', '服务', '健康意识', '谦逊', '挑剔'],
    keywords: ['精确度', '分析力', '服务精神'],
    desc: '处女座由水星守护，以细致、分析力和完美主义著称，是十二星座中最注重细节的星座。',
    personality: '处女座思维缜密，做事有条不紊。对自己和周围的人都有很高的标准，追求完美。服务精神强，愿意帮助他人解决实际问题。有时过于苛求自己，容易焦虑。',
    love: '处女座在感情中理性与感性并存，不轻易表白，但一旦爱了就非常用心地经营关系。他们用行动而非言语表达爱意。最佳搭档：金牛座、摩羯座、巨蟹座。',
    career: '处女座适合医疗、科研、会计、编辑、质检、程序员等需要精确和分析能力的职业。他们是职场上最靠谱的那类人。',
    health: '处女座主管消化系统，容易因焦虑导致肠胃问题。冥想、规律作息和减少自我批评是保持健康的关键。',
    famous: ['比昂斯（9/4）', '基努·里维斯（9/2）', '迈克尔·杰克逊（8/29）']
  },
  {
    id: 'libra',
    name: '天秤座',
    en: 'Libra',
    symbol: '♎',
    emoji: '⚖️',
    dateRange: '9/23 - 10/23',
    element: '风',
    elementEn: 'Air',
    elementClass: 'element-air',
    planet: '金星',
    quality: '开创',
    color: '#f48fb1',
    traits: ['公平', '优雅', '外交', '犹豫', '合作', '审美', '和谐'],
    keywords: ['平衡感', '外交智慧', '审美力'],
    desc: '天秤座由金星守护，追求公平、美与和谐，是十二星座中最具外交才能的星座。',
    personality: '天秤座天生具有公平意识和审美眼光，善于倾听各方观点，是最好的调解者。他们重视关系，不喜欢冲突。有时因过于在意他人感受而难以做出决定。',
    love: '天秤座天生浪漫，重视伴侣关系，爱情是生活的重要部分。他们懂得制造情调，但有时优柔寡断让感情发展缓慢。最佳搭档：双子座、水瓶座、狮子座。',
    career: '天秤座适合法律、外交、设计、艺术、公关、咨询等需要平衡和美感的职业。他们在需要协调人际关系的环境中发挥最佳。',
    health: '天秤座主管肾脏和腰部，需注意肾脏健康和保持水分摄入。心理上容易因犹豫不决而内耗，需学会果断。',
    famous: ['甘地（10/2）', '奥斯卡·王尔德（10/16）', '布鲁诺·马尔斯（10/8）']
  },
  {
    id: 'scorpio',
    name: '天蝎座',
    en: 'Scorpio',
    symbol: '♏',
    emoji: '🦂',
    dateRange: '10/24 - 11/22',
    element: '水',
    elementEn: 'Water',
    elementClass: 'element-water',
    planet: '冥王星',
    quality: '固定',
    color: '#9c27b0',
    traits: ['深刻', '神秘', '执着', '洞察力', '独占欲', '变革', '力量'],
    keywords: ['洞察力', '变革力', '心理深度'],
    desc: '天蝎座由冥王星守护，是十二星座中最神秘、最具深度的星座，拥有强大的洞察力和变革力量。',
    personality: '天蝎座是十二星座中最具深度的存在。他们拥有强大的直觉和洞察力，能看穿人心。感情专一而强烈，同时也有强烈的占有欲和控制欲。经历过磨难后能完全蜕变，如凤凰涅槃。',
    love: '天蝎座在感情中极度投入，要么不爱，爱了就是灵魂级别的羁绊。他们需要深度的情感连接，不接受表面的关系。最佳搭档：双鱼座、巨蟹座、摩羯座。',
    career: '天蝎座适合侦探、心理学、研究、金融、外科、政治等需要深度洞察和不懈探索的领域。他们是天生的战略家。',
    health: '天蝎座主管生殖系统，需要注意泌尿生殖健康。情绪压抑是健康的大敌，学会释放和转化内心能量至关重要。',
    famous: ['毕加索（10/25）', '比尔·盖茨（10/28）', '莱昂纳多·迪卡普里奥（11/11）']
  },
  {
    id: 'sagittarius',
    name: '射手座',
    en: 'Sagittarius',
    symbol: '♐',
    emoji: '🏹',
    dateRange: '11/23 - 12/21',
    element: '火',
    elementEn: 'Fire',
    elementClass: 'element-fire',
    planet: '木星',
    quality: '变动',
    color: '#ff8a65',
    traits: ['自由', '乐观', '哲学', '旅行', '直率', '冒险', '博学'],
    keywords: ['自由精神', '哲学思想', '探索欲'],
    desc: '射手座由木星守护，是追求自由和真理的哲学家，热爱旅行、探索和一切未知的领域。',
    personality: '射手座是十二星座中最自由奔放的灵魂。他们乐观、开朗，对世界充满好奇，渴望了解不同的文化和思想。直言不讳，有时过于直接，但出发点始终是诚实。',
    love: '射手座在感情中需要自由和空间，害怕被束缚。他们是有趣的伴侣，能带来无尽的欢笑和冒险。最佳搭档：白羊座、狮子座、水瓶座。',
    career: '射手座适合教育、旅游、出版、法律、哲学、体育等领域。他们在有发展空间和挑战性的工作环境中最能发挥。',
    health: '射手座主管臀部和大腿，容易有坐骨神经痛和运动损伤。他们倾向于过度运动或放纵，需保持平衡。',
    famous: ['史蒂芬·霍金（1/8, 月亮射手）', '布拉德·皮特（12/18）', '泰勒·斯威夫特（12/13）']
  },
  {
    id: 'capricorn',
    name: '摩羯座',
    en: 'Capricorn',
    symbol: '♑',
    emoji: '🐐',
    dateRange: '12/22 - 1/19',
    element: '土',
    elementEn: 'Earth',
    elementClass: 'element-earth',
    planet: '土星',
    quality: '开创',
    color: '#90a4ae',
    traits: ['野心', '自律', '责任', '务实', '耐心', '保守', '成就导向'],
    keywords: ['目标感', '自律精神', '长期规划'],
    desc: '摩羯座由土星守护，是十二星座中最具野心和自律精神的星座，相信通过努力可以征服一切。',
    personality: '摩羯座是十二星座中最有野心的一个。他们制定长期目标，并以惊人的耐心和毅力去实现。外表冷静、内心坚定。随着年龄增长，他们的人生往往越来越好。',
    love: '摩羯座在感情上较为保守，不轻易敞开心扉。但一旦认定对方，就会稳定而长久地经营关系，是靠谱的伴侣。最佳搭档：金牛座、处女座、天蝎座。',
    career: '摩羯座适合金融、管理、政治、建筑、工程等需要规划和执行能力的领域。他们是十二星座中最有可能成为CEO的星座。',
    health: '摩羯座主管骨骼和膝盖，容易有关节炎和骨骼问题。工作狂倾向是最大的健康威胁，需学会休息。',
    famous: ['贝多芬（12/17）', '斯蒂芬·霍金（1/8）', '米歇尔·奥巴马（1/17）']
  },
  {
    id: 'aquarius',
    name: '水瓶座',
    en: 'Aquarius',
    symbol: '♒',
    emoji: '🏺',
    dateRange: '1/20 - 2/18',
    element: '风',
    elementEn: 'Air',
    elementClass: 'element-air',
    planet: '天王星',
    quality: '固定',
    color: '#7986cb',
    traits: ['独立', '创新', '人道主义', '反叛', '理智', '博爱', '超前'],
    keywords: ['独立思考', '创新精神', '人道主义'],
    desc: '水瓶座由天王星守护，是最具革命精神和创新意识的星座，永远走在时代前沿。',
    personality: '水瓶座思想独特，不受传统束缚。他们关心社会议题，有强烈的人道主义精神，但同时在个人关系中会保持一定距离感。是十二星座中最有可能改变世界的一个。',
    love: '水瓶座需要在精神上和思想上与伴侣相通，感情中重视平等和独立空间。不喜欢被过度束缚，需要一定的自由。最佳搭档：双子座、天秤座、射手座。',
    career: '水瓶座适合科技、互联网、社会工作、航空、研究、媒体等创新型领域。他们是打破常规的先行者。',
    health: '水瓶座主管踝关节和循环系统，需注意血液循环和静脉健康。精神压力容易影响整体状态，冥想和社交活动有助于减压。',
    famous: ['爱迪生（2/11）', '查尔斯·达尔文（2/12）', '奥普拉·温弗瑞（1/29）']
  },
  {
    id: 'pisces',
    name: '双鱼座',
    en: 'Pisces',
    symbol: '♓',
    emoji: '🐟',
    dateRange: '2/19 - 3/20',
    element: '水',
    elementEn: 'Water',
    elementClass: 'element-water',
    planet: '海王星',
    quality: '变动',
    color: '#4dd0e1',
    traits: ['感性', '直觉', '艺术', '逃避', '同情心', '灵性', '梦幻'],
    keywords: ['同理心', '艺术灵感', '灵性深度'],
    desc: '双鱼座由海王星守护，是十二星座最后一个，融合了前十一个星座的所有特质，最具同理心和艺术气质。',
    personality: '双鱼座情感丰富，富有同情心，对世界有独特的感知方式。他们想象力超群，是天生的艺术家和治愈者。有时过于沉浸在自己的内心世界，需要与现实保持连接。',
    love: '双鱼座在感情中浪漫而无私，愿意为爱付出一切。他们敏感细腻，能感受到伴侣的情绪变化。需要精神上的契合和情感上的安全感。最佳搭档：天蝎座、巨蟹座、金牛座。',
    career: '双鱼座适合艺术、音乐、写作、心理咨询、医护、宗教及任何需要同理心和创造力的领域。他们是最好的倾听者。',
    health: '双鱼座主管脚部和免疫系统，容易有脚部问题和过敏反应。情绪化的生活方式会影响免疫力，需要规律作息和正向的精神环境。',
    famous: ['爱因斯坦（3/14）', '肖邦（3/1）', '史蒂夫·乔布斯（月亮双鱼）']
  }
];

/* ─────────────────────────────────────────────────────
   2. 日报生成算法
   ═══════════════════════════════════════════════════════
   算法说明（科学性声明）：
   本日报基于 「日期哈希伪随机」 生成，非灵性预测。
   核心思路：将当前日期（YYYYMMDD）与星座索引组合，
   经过线性同余生成器（LCG）产生 [0,1) 伪随机数，
   再映射到预设文本池，确保同一天同一星座的运势
   内容固定可复现（可验证），体现「一致性」原则。
   ───────────────────────────────────────────────────── */

/**
 * 线性同余生成器（Linear Congruential Generator）
 * 参数来自 Knuth's MMIX: a=6364136223846793005, c=1442695040888963407
 * 简化为32位版本以兼容JS整数精度
 * @param {number} seed 种子值
 * @returns {function} 返回 [0,1) 的伪随机数生成函数
 */
function createLCG(seed) {
  let state = seed >>> 0; // 转为无符号32位整数
  return function() {
    // 参数参考 Numerical Recipes: a=1664525, c=1013904223, m=2^32
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 0x100000000; // 除以 2^32 得到 [0,1)
  };
}

/**
 * 生成日期种子
 * @param {Date} date
 * @param {number} zodiacIndex 星座索引 0-11
 * @returns {number}
 */
function dateSeed(date, zodiacIndex) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  // 将日期和星座混合为一个整数种子
  return (y * 10000 + m * 100 + d) * 13 + zodiacIndex;
}

// 运势文本池（每类 8 条，保证足够变化）
const FORTUNE_POOL = {
  love: [
    '今日桃花运旺盛，与异性的互动将带来意想不到的火花。保持真实的自我，真诚最能打动人心。',
    '感情方面宜沉淀思考，避免冲动表达。内心的感受值得被认真对待，找个合适时机诉说。',
    '与伴侣之间可能有小摩擦，关键在于倾听而非辩解。给彼此一些空间，关系会更稳固。',
    '单身的你可能遇到让心动的人，不妨主动展示你的魅力。缘分需要勇气去靠近。',
    '旧情可能出现在生活中，冷静处理过去的情感。现在更需要向前看，而非回头。',
    '今天的感情运势平稳，适合与伴侣进行深度交流。一次坦诚的对话胜过百次猜测。',
    '桃花运平平，但不必着急。充实自身反而是最好的磁场，吸引同频的人自然靠近。',
    '感情中需要注意边界感，给予对方适度的空间是关系长久的秘诀。今天是个梳理关系的好时机。'
  ],
  career: [
    '职场运势上升，你的想法容易获得领导和同事的认可。今天适合提出新方案或寻求合作机会。',
    '工作中遇到阻力时不要气馁，问题的答案往往藏在细节里。耐心拆解，逐步推进。',
    '与同事的协作顺畅，团队氛围良好。把握机会展示你的专业能力，积累信任资本。',
    '今天适合处理需要高度专注的任务，避免多线并行。一件事做到极致，效率反而更高。',
    '工作中可能有突发状况，灵活应对是关键。你的随机应变能力今天会发挥重要作用。',
    '职场贵人运旺，留意身边愿意指导你的前辈。一句真诚的请教，可能开启一段重要关系。',
    '今天适合做规划和复盘，而不是冲刺执行。清晰的方向比蛮力推进更有价值。',
    '有可能收到新的项目机会，评估清楚再接手。不要因为面子或冲动而承接超出能力范围的任务。'
  ],
  wealth: [
    '财运平稳，适合记录支出、审视预算。小的节流胜过大的进账，理性消费是今日关键词。',
    '意外之财的可能性较高，但也要警惕过度乐观导致的冲动投资。稳健优先。',
    '今天不适合大额消费或高风险投资。将精力放在提升技能上，长期回报远大于短期博弈。',
    '财运有小幅提升，可以处理一些积压的财务事项，例如理账、还款或调整定投计划。',
    '可能有意想不到的小收入，享受这份惊喜的同时，也要保持对财务的清醒认知。',
    '今天消费欲望可能偏高，购物前先问自己：这是需要还是想要？延迟满足是理财的基本功。',
    '财运中性，稳中有升。避免被周围的"赚钱机会"冲昏头脑，做好尽职调查是基本原则。',
    '今天适合规划中长期财务目标，把模糊的"想存钱"转化为具体的数字和时间节点。'
  ],
  health: [
    '今天身体状态良好，但别忘了补水。每天摄入充足的水分对代谢和专注力都有显著帮助。',
    '注意用眼卫生，长时间盯屏幕后，记得每隔一小时远眺或做眼部运动，保护视力。',
    '睡眠质量可能受到影响，尽量在23点前入睡，睡前避免手机屏幕的蓝光刺激。',
    '今天适合进行中等强度的有氧运动，如快走、游泳或骑行。运动能有效调节情绪和睡眠。',
    '饮食上注意清淡，减少高糖高盐食物的摄入。肠胃舒适是一天好状态的基础。',
    '颈肩可能有些僵硬，可以做几组颈部拉伸和肩部旋转运动，缓解久坐带来的不适。',
    '整体健康状况平稳，心理健康同样重要。找一个你信任的人聊聊最近的感受，释放压力。',
    '今天免疫力较强，但天气变化时注意增减衣物。预防永远优于治疗，好习惯每天坚持。'
  ],
  overall: [
    '今天整体运势积极向上，是启动新计划的好时机。保持专注和行动力，会有不错的收获。',
    '运势平稳，适合巩固已有的成果，而非盲目扩张。脚踏实地的一天同样有其价值。',
    '今天可能面临一些选择，相信自己的直觉，同时收集足够的信息再做决定，不用急于求成。',
    '运势有小幅波动，保持心态平稳最重要。情绪稳定本身就是一种强大的竞争力。',
    '今天是充电的好日子，去做一件让自己感到放松和快乐的事，为接下来的高效状态储能。',
    '运势上升通道，主动出击会有好结果。很多机会不是等来的，而是争取来的。',
    '今天贵人运旺，多与人交流、拓展人脉。有时候一个关键连接能改变很多事情的走向。',
    '今天适合内省和整理思路，把近期的混乱梳理清楚，为下一阶段打好基础。'
  ]
};

const LUCKY_COLORS = ['深蓝', '翡翠绿', '玫瑰红', '金橙色', '薰衣草紫', '珊瑚橙', '星空蓝', '玉白色', '深紫', '樱花粉', '苔藓绿', '蜜橙色'];
const LUCKY_NUMBERS = [1,2,3,4,5,6,7,8,9];
const LUCKY_STARS = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'];
const LUCKY_TIPS = [
  '今天左手边的人是你的贵人，多观察。',
  '穿上你最喜欢的颜色，自信感会加倍。',
  '下午三点到五点是今天效率最高的时间段。',
  '喝一杯热饮，给自己五分钟安静的时间。',
  '今天开口说"谢谢"的次数越多越好。',
  '出门前深呼吸三次，今天会比你想象的顺利。',
  '把今天最难的事排到上午完成，下午会很轻松。',
  '与其担忧，不如行动——今天是付诸实践的好日子。'
];

/**
 * 为指定星座和日期生成完整日报数据
 * @param {number} zodiacIndex
 * @param {Date} date
 * @returns {object}
 */
function generateDailyFortune(zodiacIndex, date) {
  const seed = dateSeed(date, zodiacIndex);
  const rand = createLCG(seed);

  function pick(arr) {
    return arr[Math.floor(rand() * arr.length)];
  }
  function scoreInRange(min, max) {
    return Math.round(min + rand() * (max - min));
  }

  return {
    overall : pick(FORTUNE_POOL.overall),
    love    : pick(FORTUNE_POOL.love),
    career  : pick(FORTUNE_POOL.career),
    wealth  : pick(FORTUNE_POOL.wealth),
    health  : pick(FORTUNE_POOL.health),
    scores: {
      love   : scoreInRange(50, 99),
      career : scoreInRange(50, 99),
      wealth : scoreInRange(50, 99),
      health : scoreInRange(55, 99),
    },
    lucky: {
      color  : pick(LUCKY_COLORS),
      number : pick(LUCKY_NUMBERS),
      star   : pick(LUCKY_STARS.filter((_, i) => i !== zodiacIndex)),
      tip    : pick(LUCKY_TIPS),
    }
  };
}

/* ─────────────────────────────────────────────────────
   3. 12星座星图数据
   每个星座包含：
     stars  — 恒星相对坐标 [x, y]（0~1 归一化）
     lines  — 连线索引对 [[a,b], ...]
     bright — 各星亮度 0~1（影响半径和光晕）
   坐标参考真实星座形状，经艺术化简化处理
   ───────────────────────────────────────────────────── */
const CONSTELLATION_DATA = {
  /* ─── 白羊座 Aries：牡羊弯角 ───────────────
     真实星图简化：弯曲的羊角从头部延伸。
     α Hamal / β Sheratan / γ Mesarthim 构成面部三角
  */
  aries: {
    stars:  [[0.22,0.46],[0.31,0.40],[0.42,0.34],[0.52,0.30],[0.62,0.28],
             [0.71,0.26],[0.78,0.30],[0.82,0.38],[0.79,0.48],[0.72,0.56],
             [0.62,0.54],[0.50,0.48],[0.38,0.52],[0.28,0.58],[0.20,0.64],
             [0.34,0.68],[0.44,0.64],[0.55,0.44],[0.68,0.36]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,2],[0,12],[12,13],[13,14],[14,15],[15,16],[16,11],
             [3,17],[17,18],[18,7]],
    bright: [0.6,0.8,0.9,1.0,0.7,0.6,0.8,0.5,0.7,0.6,0.5,0.7,0.5,0.4,0.4,0.5,0.5,0.6,0.5]
  },
  /* ─── 金牛座 Taurus：牛角+昴星团+毕宿五 ──────
     V形毕星团构成牛脸，上方昴星团(M45)，长角向两侧伸展。
     α Aldebaran（毕宿五）是V形最亮顶点
  */
  taurus: {
    stars:  [[0.14,0.58],[0.22,0.50],[0.30,0.44],[0.40,0.40],[0.50,0.38],
             [0.44,0.28],[0.36,0.20],[0.28,0.14],[0.42,0.16],[0.52,0.22],
             [0.58,0.28],[0.64,0.34],[0.72,0.40],[0.78,0.48],[0.74,0.56],
             [0.64,0.62],[0.54,0.62],[0.44,0.58],[0.34,0.62],[0.26,0.68]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[6,8],[8,9],[9,10],
             [10,11],[11,4],[4,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,3],
             [2,18],[18,19],[19,0]],
    bright: [0.6,0.8,0.9,1.0,0.8,0.6,0.7,0.5,0.8,0.6,0.7,0.6,0.8,0.7,0.6,0.7,0.5,0.6,0.5,0.5]
  },
  /* ─── 双子座 Gemini：双星平行线 ─────────────
     Castor(α)和Pollux(β)为头部亮星，两条身体线向下延伸
  */
  gemini: {
    stars:  [[0.30,0.14],[0.28,0.24],[0.26,0.36],[0.24,0.48],[0.22,0.60],
             [0.20,0.72],[0.18,0.82],[0.26,0.78],[0.32,0.68],[0.34,0.56],
             [0.36,0.44],[0.34,0.32],[0.62,0.14],[0.60,0.24],[0.58,0.36],
             [0.56,0.48],[0.54,0.60],[0.52,0.72],[0.50,0.82],[0.42,0.78]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],
             [12,13],[13,14],[14,15],[15,16],[16,17],[17,18],[18,19],[19,18],
             [2,10],[14,15],[8,10],[16,17]],
    bright: [1.0,0.6,0.5,0.6,0.5,0.4,0.4,0.5,0.6,0.5,0.6,0.5,1.0,0.6,0.5,0.6,0.5,0.4,0.4,0.5]
  },
  /* ─── 巨蟹座 Cancer：蟹形 ──────────────────
     主体菱形壳 + 两侧蟹钳延伸
     δ Asellus Australis / γ Asellus Borealis 为壳上亮星
  */
  cancer: {
    stars:  [[0.40,0.28],[0.48,0.34],[0.54,0.42],[0.52,0.54],[0.44,0.62],
             [0.34,0.64],[0.26,0.58],[0.24,0.46],[0.30,0.36],[0.38,0.34],
             [0.60,0.48],[0.68,0.42],[0.74,0.34],[0.78,0.28],[0.72,0.24],
             [0.20,0.52],[0.14,0.58],[0.12,0.64],[0.18,0.68]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],
             [2,10],[10,11],[11,12],[12,13],[13,14],[7,15],[15,16],[16,17],[17,18]],
    bright: [0.6,0.8,1.0,0.7,0.7,0.6,0.5,0.6,0.7,0.8,0.7,0.6,0.5,0.4,0.4,0.5,0.4,0.4,0.4]
  },
  /* ─── 狮子座 Leo：镰刀狮头+狮身狮尾 ──────────
     著名的"镰刀"形状(反S)为狮头鬃毛，α Regulus 为心脏。
     身体向右延伸至尾星β Denebola
  */
  leo: {
    stars:  [[0.16,0.58],[0.22,0.44],[0.30,0.32],[0.38,0.24],[0.48,0.18],
             [0.56,0.20],[0.64,0.26],[0.70,0.34],[0.74,0.44],[0.70,0.54],
             [0.60,0.64],[0.50,0.66],[0.40,0.64],[0.30,0.58],[0.34,0.42],
             [0.44,0.14],[0.52,0.30],[0.80,0.36],[0.86,0.44],[0.82,0.54]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,12],[12,13],[13,0],[2,14],[14,7],[6,15],[5,16],
             [7,17],[17,18],[18,19]],
    bright: [0.6,0.8,0.9,1.0,0.7,0.6,0.9,0.8,0.7,0.5,0.6,0.5,0.6,0.7,0.6,0.8,0.5,0.7,0.6,0.7]
  },
  /* ─── 处女座 Virgo：少女Y形 ─────────────────
     α Spica 为最亮星(右下),Y形双臂向上展开
  */
  virgo: {
    stars:  [[0.30,0.22],[0.38,0.28],[0.46,0.26],[0.54,0.32],[0.62,0.28],
             [0.68,0.36],[0.72,0.46],[0.66,0.56],[0.56,0.62],[0.46,0.66],
             [0.38,0.70],[0.30,0.66],[0.26,0.56],[0.28,0.44],[0.36,0.40],
             [0.48,0.44],[0.56,0.48],[0.42,0.56],[0.24,0.38]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,12],[12,13],[13,14],[14,1],[3,15],[15,16],[16,7],
             [12,17],[17,9],[13,18]],
    bright: [0.6,0.8,0.7,1.0,0.7,0.9,0.8,0.6,0.7,0.5,0.6,0.5,0.4,0.5,0.6,0.6,0.5,0.5,0.4]
  },
  /* ─── 天秤座 Libra：天平 ───────────────────
     横梁+两条下垂的秤链+两端托盘
  */
  libra: {
    stars:  [[0.18,0.60],[0.28,0.52],[0.38,0.44],[0.50,0.40],[0.62,0.44],
             [0.72,0.52],[0.82,0.60],[0.50,0.28],[0.52,0.54],[0.44,0.64],
             [0.34,0.72],[0.28,0.78],[0.56,0.64],[0.66,0.72],[0.72,0.78],
             [0.40,0.70],[0.60,0.70],[0.50,0.80]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[2,8],[8,9],[9,10],[10,11],
             [4,12],[12,13],[13,14],[9,15],[13,16],[15,17],[16,17]],
    bright: [0.7,0.8,0.9,1.0,0.9,0.8,0.7,0.5,0.8,0.6,0.5,0.4,0.6,0.5,0.4,0.4,0.4,0.4]
  },
  /* ─── 天蝎座 Scorpio：S形蝎尾 ──────────────
     头部三连星→心脏α Antares→身体→标志性弯尾带毒刺
  */
  scorpio: {
    stars:  [[0.12,0.28],[0.18,0.34],[0.26,0.38],[0.34,0.44],[0.44,0.48],
             [0.54,0.50],[0.64,0.46],[0.72,0.40],[0.78,0.44],[0.82,0.54],
             [0.80,0.64],[0.74,0.74],[0.68,0.80],[0.60,0.76],[0.20,0.24],
             [0.14,0.18],[0.28,0.28],[0.58,0.56],[0.66,0.66],[0.72,0.70]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,12],[12,13],[0,14],[14,15],[0,16],[5,17],[6,18],
             [9,19],[19,11]],
    bright: [0.6,0.7,0.8,0.9,1.0,0.9,0.8,0.7,0.8,0.6,0.7,0.9,0.8,0.6,0.5,0.4,0.5,0.5,0.6,0.5]
  },
  /* ─── 射手座 Sagittarius：茶壶+弓箭 ──────────
     "茶壶"四星+壶嘴+壶把+壶盖上方的箭
  */
  sagittarius: {
    stars:  [[0.26,0.72],[0.34,0.62],[0.30,0.50],[0.34,0.40],[0.44,0.30],
             [0.54,0.24],[0.64,0.28],[0.72,0.36],[0.78,0.44],[0.72,0.54],
             [0.62,0.58],[0.52,0.56],[0.42,0.52],[0.50,0.64],[0.58,0.68],
             [0.76,0.32],[0.84,0.28],[0.88,0.34],[0.48,0.16]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,12],[12,3],[10,13],[13,14],[14,0],[6,15],[15,16],[16,17],
             [4,18]],
    bright: [0.5,0.8,0.7,0.9,1.0,0.8,0.9,0.7,0.6,0.7,0.5,0.6,0.8,0.5,0.5,0.5,0.5,0.4,0.8]
  },
  /* ─── 摩羯座 Capricorn：羊角鱼尾 ────────────
     头部三角+身体向右侧弯+鱼尾回勾
  */
  capricorn: {
    stars:  [[0.20,0.28],[0.28,0.22],[0.38,0.26],[0.48,0.32],[0.58,0.28],
             [0.68,0.34],[0.74,0.42],[0.76,0.52],[0.72,0.62],[0.64,0.70],
             [0.54,0.72],[0.44,0.68],[0.36,0.62],[0.28,0.54],[0.22,0.46],
             [0.26,0.36],[0.44,0.42],[0.58,0.48],[0.68,0.56],[0.60,0.66]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],
             [10,11],[11,12],[12,13],[13,14],[14,15],[15,0],[3,16],[16,12],
             [5,17],[17,18],[8,19],[19,10]],
    bright: [0.7,0.8,0.6,1.0,0.7,0.8,0.7,0.6,0.8,0.9,0.6,0.7,0.5,0.6,0.5,0.6,0.5,0.6,0.5,0.5]
  },
  /* ─── 水瓶座 Aquarius：宝瓶+水流 ────────────
     瓶身为小三角菱形，向下之字形水流
  */
  aquarius: {
    stars:  [[0.22,0.30],[0.32,0.26],[0.42,0.30],[0.50,0.26],[0.58,0.30],
             [0.50,0.36],[0.38,0.34],[0.34,0.46],[0.26,0.52],[0.34,0.60],
             [0.44,0.54],[0.56,0.60],[0.64,0.54],[0.72,0.60],[0.66,0.70],
             [0.56,0.76],[0.44,0.72],[0.36,0.78],[0.28,0.74]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,1],[2,6],[6,7],[7,8],[8,9],
             [9,10],[10,6],[3,11],[11,12],[12,13],[9,14],[14,15],[15,16],[16,17],[17,18]],
    bright: [0.6,0.9,0.7,1.0,0.7,0.5,0.8,0.6,0.5,0.7,0.9,0.6,0.5,0.5,0.6,0.5,0.5,0.5,0.4,0.4]
  },
  /* ─── 双鱼座 Pisces：双鱼+连接线 ─────────────
     两条鱼分别形成环状，中间V形连线
  */
  pisces: {
    stars:  [[0.20,0.32],[0.28,0.26],[0.38,0.28],[0.44,0.36],[0.44,0.46],
             [0.38,0.56],[0.28,0.60],[0.20,0.54],[0.16,0.44],[0.24,0.40],
             [0.56,0.32],[0.64,0.26],[0.74,0.30],[0.78,0.40],[0.74,0.50],
             [0.64,0.56],[0.56,0.52],[0.50,0.42],[0.44,0.62],[0.50,0.68],
             [0.58,0.66]],
    lines:  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],
             [10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,10],
             [3,17],[4,18],[18,19],[19,20],[20,5]],
    bright: [0.7,0.8,0.6,1.0,0.7,0.6,0.8,0.7,0.5,0.6,0.7,0.9,0.8,0.7,0.6,0.8,0.7,0.6,0.5,0.5,0.5]
  }
};

/* ─────────────────────────────────────────────────────
   4. 全局星空背景（首页 / 日报页通用）
   多层粒子 + 流星效果
   ───────────────────────────────────────────────────── */
function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;

  // ── 三层星星（远/中/近）
  function makeLayer(count, rMin, rMax, alphaMin, alphaMax, speedMax, color) {
    return Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: rMin + Math.random() * (rMax - rMin),
      alpha: alphaMin + Math.random() * (alphaMax - alphaMin),
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      speed: Math.random() * speedMax,
      color
    }));
  }

  const layerFar  = makeLayer(180, 0.2, 0.7,  0.05, 0.35, 0.0,  '200,195,255');
  const layerMid  = makeLayer(80,  0.5, 1.2,  0.15, 0.55, 0.0,  '185,165,255');
  const layerNear = makeLayer(30,  1.0, 2.2,  0.4,  0.9,  0.0,  '220,210,255');

  // ── 流星池
  const meteors = [];
  function spawnMeteor() {
    if (meteors.length > 4) return;
    meteors.push({
      x: Math.random() * W * 0.8,
      y: Math.random() * H * 0.4,
      len: 80 + Math.random() * 120,
      speed: 6 + Math.random() * 8,
      alpha: 0.9,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      life: 1.0
    });
  }
  setInterval(spawnMeteor, 2800 + Math.random() * 2000);

  // ── 绘制
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    // 绘制三层星星
    [layerFar, layerMid, layerNear].forEach(layer => {
      layer.forEach(s => {
        // 闪烁
        s.alpha += s.alphaDir * 0.008;
        if (s.alpha > 0.95 || s.alpha < 0.03) s.alphaDir *= -1;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color},${s.alpha.toFixed(3)})`;
        ctx.fill();

        // 亮星加光晕
        if (s.r > 1.5) {
          const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
          grd.addColorStop(0, `rgba(${s.color},${(s.alpha * 0.4).toFixed(3)})`);
          grd.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }
      });
    });

    // 绘制流星
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += Math.cos(m.angle) * m.speed;
      m.y += Math.sin(m.angle) * m.speed;
      m.life -= 0.018;
      if (m.life <= 0) { meteors.splice(i, 1); continue; }

      const tx = m.x - Math.cos(m.angle) * m.len;
      const ty = m.y - Math.sin(m.angle) * m.len;
      const grd = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grd.addColorStop(0, `rgba(255,255,255,${(m.life * 0.9).toFixed(2)})`);
      grd.addColorStop(0.3, `rgba(200,190,255,${(m.life * 0.5).toFixed(2)})`);
      grd.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = grd;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });
}

/* ─────────────────────────────────────────────────────
   5. 星座专属星空（星座详情页专用）
   背景星空 + 该星座真实星图叠加（居中绘制，带入场动画）
   ───────────────────────────────────────────────────── */
function initConstellationStarfield(zodiacId, zodiacColor) {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;

  const data = CONSTELLATION_DATA[zodiacId];
  if (!data) { initStarfield(); return; }

  // 解析星座颜色为 RGB
  const hex = zodiacColor || '#8b6be8';
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);

  // ── 背景星星（同 initStarfield 精简版）
  const bgStars = Array.from({ length: 200 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.2 + Math.random() * 1.0,
    alpha: 0.05 + Math.random() * 0.4,
    dir: Math.random() > 0.5 ? 1 : -1
  }));

  // 流星
  const meteors = [];
  setInterval(() => {
    if (meteors.length < 3) {
      meteors.push({
        x: Math.random() * W * 0.7,
        y: Math.random() * H * 0.3,
        len: 70 + Math.random() * 100,
        speed: 7 + Math.random() * 7,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        life: 1.0
      });
    }
  }, 3200);

  // ── 星座星图布局
  // 星图绘制区：屏幕中央 60% 宽 40% 高的矩形内
  const MAP_W = Math.min(W * 0.55, 600);
  const MAP_H = MAP_W * 0.65;
  const MAP_X = (W - MAP_W) / 2;
  const MAP_Y = (H - MAP_H) / 2 - 30;

  // 将归一化坐标映射到实际画布坐标
  function toScreen(nx, ny) {
    return {
      sx: MAP_X + nx * MAP_W,
      sy: MAP_Y + ny * MAP_H
    };
  }

  // 入场动画进度
  let progress = 0;       // 0→1 线条描绘进度
  let starAlpha = 0;      // 0→1 星点淡入
  const ANIM_SPEED = 0.012;

  // 总连线长度（用于分段描绘）
  const totalLines = data.lines.length;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // ── 背景星星
    bgStars.forEach(s => {
      s.alpha += s.dir * 0.006;
      if (s.alpha > 0.45 || s.alpha < 0.03) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,195,255,${s.alpha.toFixed(3)})`;
      ctx.fill();
    });

    // ── 流星
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += Math.cos(m.angle) * m.speed;
      m.y += Math.sin(m.angle) * m.speed;
      m.life -= 0.02;
      if (m.life <= 0) { meteors.splice(i, 1); continue; }
      const tx = m.x - Math.cos(m.angle) * m.len;
      const ty = m.y - Math.sin(m.angle) * m.len;
      const grd = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grd.addColorStop(0, `rgba(255,255,255,${(m.life*0.9).toFixed(2)})`);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty);
      ctx.strokeStyle = grd; ctx.lineWidth = 1.5; ctx.stroke();
    }

    // ── 动画进度推进
    progress = Math.min(1, progress + ANIM_SPEED);
    starAlpha = Math.min(1, starAlpha + ANIM_SPEED * 0.8);

    // ── 绘制连线（逐条描绘）
    const linesToDraw = Math.floor(progress * totalLines);
    const partial      = (progress * totalLines) - linesToDraw; // 0~1 当前线条进度

    for (let i = 0; i < linesToDraw; i++) {
      const [ai, bi] = data.lines[i];
      const a = toScreen(data.stars[ai][0], data.stars[ai][1]);
      const bPt = toScreen(data.stars[bi][0], data.stars[bi][1]);

      // 线条发光效果
      ctx.save();
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${r},${g},${b},0.6)`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(bPt.sx, bPt.sy);
      ctx.strokeStyle = `rgba(${r},${g},${b},0.35)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // 正在描绘的当前线段（partial）
    if (linesToDraw < totalLines) {
      const [ai, bi] = data.lines[linesToDraw];
      const a  = toScreen(data.stars[ai][0], data.stars[ai][1]);
      const bPt = toScreen(data.stars[bi][0], data.stars[bi][1]);
      const ex = a.sx + (bPt.sx - a.sx) * partial;
      const ey = a.sy + (bPt.sy - a.sy) * partial;
      ctx.save();
      ctx.shadowBlur = 10;
      ctx.shadowColor = `rgba(${r},${g},${b},0.8)`;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(ex, ey);
      ctx.strokeStyle = `rgba(${r},${g},${b},0.5)`;
      ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }

    // ── 绘制星点
    data.stars.forEach(([nx, ny], idx) => {
      const { sx, sy } = toScreen(nx, ny);
      const bright = data.bright[idx] || 0.7;
      const radius = 1.8 + bright * 3.5;
      const alpha  = starAlpha * (0.6 + bright * 0.4);

      // 外光晕
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 3.5);
      glow.addColorStop(0, `rgba(${r},${g},${b},${(alpha*0.5).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.arc(sx, sy, radius * 3.5, 0, Math.PI*2);
      ctx.fillStyle = glow; ctx.fill();

      // 星点核心
      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = `rgba(${r},${g},${b},0.9)`;
      ctx.beginPath(); ctx.arc(sx, sy, radius, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,250,240,${alpha.toFixed(3)})`;
      ctx.fill();
      ctx.restore();

      // 亮星十字光芒
      if (bright > 0.85) {
        ctx.save();
        ctx.globalAlpha = alpha * 0.5;
        [[radius*4,0],[0,radius*4]].forEach(([dx,dy]) => {
          const g2 = ctx.createLinearGradient(sx-dx,sy-dy,sx+dx,sy+dy);
          g2.addColorStop(0,'rgba(255,255,255,0)');
          g2.addColorStop(0.5,`rgba(${r},${g},${b},0.8)`);
          g2.addColorStop(1,'rgba(255,255,255,0)');
          ctx.beginPath(); ctx.moveTo(sx-dx,sy-dy); ctx.lineTo(sx+dx,sy+dy);
          ctx.strokeStyle=g2; ctx.lineWidth=1; ctx.stroke();
        });
        ctx.restore();
      }
    });

    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });
}

/* ─────────────────────────────────────────────────────
   6. 工具函数
   ───────────────────────────────────────────────────── */
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${y}年${m}月${d}日 · 星期${weekdays[date.getDay()]}`;
}

function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function getZodiacById(id) {
  return ZODIACS.find(z => z.id === id) || ZODIACS[0];
}

function getZodiacIndex(id) {
  return ZODIACS.findIndex(z => z.id === id);
}

/** 渲染分数条 */
function animateScoreBars() {
  document.querySelectorAll('.score-fill').forEach(el => {
    const pct = el.dataset.pct || 0;
    setTimeout(() => { el.style.width = pct + '%'; }, 100);
  });
}

/* 暴露全局（供各页面使用） */
window.APP = {
  ZODIACS, CONSTELLATION_DATA,
  generateDailyFortune, formatDate,
  getUrlParam, getZodiacById, getZodiacIndex,
  initStarfield, initConstellationStarfield, animateScoreBars
};
