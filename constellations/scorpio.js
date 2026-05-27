/* ─── 天蝎座 Scorpius — 详细星座数据 ───────────────
 * 
 * 数据来源：Constellation Guide / Space.com / 百度百科天文
 * 坐标：中心 RA 16h 40m, Dec -36°（南天星座，夏季出现）
 * 
 * 结构（头→尾）：
 *   头部（西侧）：Acrab(β) + Dschubba(δ) + Fang(π) — 三连星构成蝎头
 *   心脏（中央）：Antares(α) — 红色超巨星，0.96 等
 *   身体：Paikauhale(τ) + Alniyat(σ) — 标记心脏血管
 *   尾部弯曲：Sargas(θ) → Larawag(ε) → Zeta(ζ) → 弯尾下行
 *   尾刺（东南）：Shaula(λ) + Lesath(υ) — "猫眼双星"
 *
 * 深空天体：
 *   - 围绕心宿二的反射/发射星云复合体（IC 4606 / Rho Ophiuchi 附近）
 *   - M4 球状星团（心宿二西侧 1.3°）
 *   - M6 (蝴蝶星团)、M7 (托勒密星团) 在尾刺附近
 *   - 猫爪星云 NGC 6334（活跃恒星形成区）
 */

const SCORPIO = {
  // ─── 基础信息
  id: 'scorpio',
  name: '天蝎座',
  nameEn: 'Scorpius',
  symbol: '♏',
  dateRange: '10/24 — 11/22',
  element: '水象',
  rulingPlanet: '冥王星（火星）',
  colorTheme: '#ff3822',   // 心宿二红色主调
  colorAccent: '#cc3366',   // 星云粉紫
  colorNebula1: '#ff2244',  // 发射星云红
  colorNebula2: '#8833cc',  // 反射星云紫
  colorDust:   '#331122',   // 暗尘带暗红

  // ─── 星图归一化尺寸（256×256 Canvas 纹理坐标）
  texSize: 512, // 升级到 512 以获得更精细的星云效果

  // ══════════════════════════════════════════════════════
  //  主要恒星（按真实结构排列，x/y ∈ [0,1]）
  //  mag 越小越亮 → renderSize 越大
  // ══════════════════════════════════════════════════════
  stars: [
    // ── 头部三连星（左上区域）
    { id:'acrab',     name:'房宿三',  x:0.22, y:0.18, mag:2.56, color:'#ccddee', spectral:'B型主序星',  distLy:530,  note:'β Sco, 多星系统'  },
    { id:'dschubba',  name:'房宿四',  x:0.28, y:0.14, mag:2.31, color:'#bbccff', spectral:'B0.3 IV',     distLy:444,  note:'δ Sco, 蝎子前额' },
    { id:'omega1',    name:'勾陈一',  x:0.16, y:0.24, mag:3.93, color:'#aaccff', spectral:'B1 V',        distLy:424,  note:'ω¹ Sco, 光学双星' },

    // ── 心脏 — 最亮星（中央偏上）
    { id:'antares',   name:'心宿二',  x:0.42, y:0.46, mag:0.96, color:'#ff4433', spectral:'M1.5 Iab-b', distLy:550,  note:'α Sco, 红色超巨星 ★' },

    // ── 心脏周围星（血管）
    { id:'paikauhale',name:'心宿一',  x:0.36, y:0.54, mag:2.82, color:'#bbddff', spectral:'B0.2 V',      distLy:470,  note:'τ Sco, 热蓝矮星' },
    { id:'alniyat',   name:'心宿三',  x:0.40, y:0.62, mag:2.88, color:'#aaccff', spectral:'B1 III',      distLy:568,  note:'σ Sco'           },

    // ── 头部其他星
    { id:'fang',      name:'房宿一',  x:0.26, y:0.32, mag:2.90, color:'#bbddff', spectral:'B1 V+B2 V',   distLy:590,  note:'π Sco, 三合星' },
    { id:'jabbah',    name:'折威七',  x:0.30, y:0.26, mag:4.00, color:'#99bbff', spectral:'B2 亚巨星',   distLy:437,  note:'ν Sco, 多重星'  },

    // ── 尾部弯曲（S形从身体延伸）
    { id:'sargas',    name:'尾宿五',  x:0.56, y:0.70, mag:1.87, color:'#ffeebb', spectral:'F0 II',       distLy:300,  note:'θ Sco, 黄亮巨星' },
    { id:'larawag',   name:'尾宿三',  x:0.68, y:0.68, mag:2.31, color:'#ffddbb', spectral:'K1 III',      distLy:64,   note:'ε Sco, 巨星'   },
    { id:'eta',       name:'尾宿四',  x:0.52, y:0.66, mag:3.33, color:'#ffeedd', spectral:'F5 IV',       distLy:74,   note:'η Sco'           },
    { id:'zeta2',     name:'尾宿二',  x:0.48, y:0.70, mag:3.59, color:'#ffcc88', spectral:'K4 III',      distLy:151,  note:'ζ² Sco'         },

    // ── 弯尾下行段
    { id:'girtab',    name:'尾宿六',  x:0.64, y:0.60, mag:2.39, color:'#bbccff', spectral:'B1.5 III',    distLy:460,  note:'κ Sco, 巨变星' },
    { id:'g_scorpii', name:'尾宿七',  x:0.56, y:0.58, mag:3.21, color:'#ffcc88', spectral:'K2 III',      distLy:126,  note:'G Sco, 橙巨星' },
    { id:'mu1',       name:'尾宿一',  x:0.60, y:0.52, mag:3.04, color:'#bbddff', spectral:'B1.5 V',      distLy:500,  note:'μ¹ Sco, Xamidimura' },
    { id:'mu2',       name:'尾宿二',  x:0.58, y:0.48, mag:3.56, color:'#99ccff', spectral:'B2 IV',       distLy:500,  note:'μ² Sco, Pipirima'  },

    // ── 尾刺双星（"猫眼"）
    { id:'shaula',    name:'尾宿八',  x:0.84, y:0.64, mag:1.63, color:'#ccddff', spectral:'B2 IV+',      distLy:700,  note:'λ Sco, 三合星 ★' },
    { id:'lesath',    name:'尾宿九',  x:0.80, y:0.58, mag:2.70, color:'#aaccff', spectral:'B2 IV',       distLy:580,  note:'υ Sco, "猫眼" ⊙' },

    // ── 额外点缀（尾部附近）
    { id:'rho',       name:'天蝎ρ',   x:0.38, y:0.68, mag:3.87, color:'#b4c8ff', spectral:'B2 IV-V',    distLy:409,  note:'ρ Sco'           },
  ],

  // ══════════════════════════════════════════════════════
  //  星座连线（连接主要恒星形成蝎子形状）
  // ══════════════════════════════════════════════════════
  lines: [
    // 头部三角 → 心脏
    ['acrab', 'dschubba'],
    ['acrab', 'fang'],
    ['dschubba', 'fang'],
    ['dschubba', 'jabbah'],
    ['jabbah', 'fang'],
    // 头部 → 心脏
    ['fang', 'antares'],
    ['jabbah', 'antares'],
    // 心脏 → 身体
    ['antares', 'paikauhale'],
    ['antares', 'alniyat'],
    ['paikauhale', 'alniyat'],
    // 身体 → 尾部
    ['paikauhale', 'mu2'],
    ['alniyat', 'eta'],
    ['eta', 'g_scorpii'],
    ['g_scorpii', 'mu1'],
    ['mu1', 'mu2'],
    ['mu1', 'girtab'],
    // 尾部弯曲
    ['girtab', 'larawag'],
    ['girtab', 'sargas'],
    ['zeta2', 'sargas'],
    ['zeta2', 'alniyat'],
    ['larawag', 'sargas'],
    // 尾刺
    ['larawag', 'shaula'],
    ['larawag', 'lesath'],
    ['shaula', 'lesath'],
    // 散落连线
    ['acrab', 'omega1'],
    ['fang', 'omega1'],
    ['rho', 'alniyat'],
    ['rho', 'zeta2'],
  ],

  // ══════════════════════════════════════════════════════
  //  星云数据 — 多层径向渐变模拟
  //  每层: {x,y,r,color,opacity,type,falloffExp}
  // ══════════════════════════════════════════════════════
  nebulae: [
    // 心宿二周围 反射/发射星云复合体（Rho Ophiuchi 附近延伸）
    { x:0.42, y:0.48, r:0.25, color:'#cc3355', opacity:0.42, type:'emission',   falloff:3.5, name:'IC 4606 发射星云' },
    { x:0.40, y:0.50, r:0.20, color:'#882244', opacity:0.30, type:'emission',   falloff:3.0, name:'暗红发射核心'     },
    { x:0.43, y:0.45, r:0.18, color:'#aa2244', opacity:0.35, type:'reflection', falloff:2.8, name:'反射星云'         },
    { x:0.45, y:0.48, r:0.15, color:'#ff2244', opacity:0.25, type:'emission',   falloff:2.5, name:'心宿二近距发光'   },

    // 紫色反射层（Rho Ophiuchi 云复合体特征）
    { x:0.38, y:0.46, r:0.22, color:'#7733aa', opacity:0.22, type:'reflection', falloff:3.2, name:'反射星云紫晕'     },
    { x:0.35, y:0.50, r:0.16, color:'#5533cc', opacity:0.18, type:'reflection', falloff:2.6, name:'深紫反射'         },

    // 暗尘带（横跨心宿二下方）
    { x:0.42, y:0.56, r:0.12, color:'#110011', opacity:0.35, type:'dark',       falloff:1.5, name:'暗尘带 1'         },
    { x:0.38, y:0.60, r:0.10, color:'#0a0011', opacity:0.30, type:'dark',       falloff:1.3, name:'暗尘带 2'         },

    // 尾部 M6/M7 星团区域
    { x:0.64, y:0.66, r:0.10, color:'#ff6644', opacity:0.22, type:'emission',   falloff:2.2, name:'M6/M7 星团区域'   },
    { x:0.66, y:0.64, r:0.07, color:'#ff8844', opacity:0.16, type:'emission',   falloff:1.8, name:'蝴蝶星团光晕'     },

    // 整区弥散光晕（维持远看星云感）
    { x:0.42, y:0.48, r:0.35, color:'#441122', opacity:0.12, type:'diffuse',    falloff:4.5, name:'全区弥散光晕'     },
    { x:0.42, y:0.48, r:0.42, color:'#220011', opacity:0.08, type:'diffuse',    falloff:5.0, name:'远区弥漫'         },
  ],

  // ══════════════════════════════════════════════════════
  //  深空天体标记（球状星团、疏散星团）
  // ══════════════════════════════════════════════════════
  deepSky: [
    { id:'m4',     name:'M4',        x:0.30, y:0.46, mag:5.9,  type:'globular',   size:0.04, color:'#ffdd88', note:'球状星团, 7200 ly, 心宿二西1.3°' },
    { id:'m80',    name:'M80',       x:0.36, y:0.38, mag:7.9,  type:'globular',   size:0.025, color:'#ffcc66', note:'球状星团, 32600 ly'             },
    { id:'m6',     name:'M6',        x:0.72, y:0.72, mag:4.2,  type:'open',       size:0.06,  color:'#ffccaa', note:'蝴蝶星团, 1600 ly'              },
    { id:'m7',     name:'M7',        x:0.82, y:0.74, mag:3.3,  type:'open',       size:0.07,  color:'#ffddcc', note:'托勒密星团, 980 ly'            },
    { id:'ngc6231',name:'NGC 6231',  x:0.50, y:0.75, mag:2.6,  type:'open',       size:0.035, color:'#bbddff', note:'北珠宝盒星团, 320万年'        },
  ],

  // ══════════════════════════════════════════════════════
  //  背景星场参数
  // ══════════════════════════════════════════════════════
  fieldStars: {
    count: 300,
    colors: [
      [255,240,220], [220,225,255], [200,210,240],
      [240,210,200], [210,200,255], [180,200,220],
      [255,220,210]
    ],
    densityBias: [
      { x:0.42, y:0.48, r:0.35, weight:2.5 },  // 星云区更密
      { x:0.65, y:0.66, r:0.12, weight:1.8 },  // M6/M7 区
    ]
  },
};

// 导出到全局
if (typeof window !== 'undefined') {
  window.SCORPIO = SCORPIO;
}
