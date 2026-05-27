/* ─── 水瓶座 Aquarius — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium
 * 坐标：中心 RA 22h 20m, Dec -13°（秋季星座）
 *
 * 结构：
 *   黄道面积第10大星座，但无特别亮星（最亮仅 2.9 等）
 *   主体呈水流倾倒状 Y 形：
 *     Sadalmelik(α) + Sadalsuud(β) — 双肩
 *     Sadachbia(γ) — 水瓶
 *     Ancha(θ) — 底座
 *     水流线从 Sadalmelik 向下弯曲，经 Skat(δ) 等构成
 *
 * 深空天体明星：
 *   NGC 7293 螺旋星云（Helix Nebula）— 离地球最近的行星状星云
 *   NGC 7009 土星星云（Saturn Nebula）
 *   M2 球状星团
 *   M72 球状星团 + M73 星群
 */

const AQUARIUS = {
  id: 'aquarius',
  name: '水瓶座',
  nameEn: 'Aquarius',
  symbol: '♒',
  dateRange: '1/20 — 2/18',
  element: '风象',
  rulingPlanet: '天王星',
  colorTheme: '#7986cb',
  colorAccent: '#bbccff',
  colorNebula1: '#6688cc',
  colorNebula2: '#44aacc',
  colorDust:   '#112233',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 双肩（最为明亮）──
    { id:'sadalmelik', name:'危宿一',  x:0.38, y:0.22, mag:2.95, color:'#ffdd88', spectral:'G2 Ib',     distLy:520,  note:'α Aqr, 黄超巨星'           },
    { id:'sadalsuud',  name:'虚宿一',  x:0.52, y:0.18, mag:2.90, color:'#ffdd88', spectral:'G0 Ib',     distLy:540,  note:'β Aqr, 最亮星'             },

    // ── 水瓶（身体中段）──
    { id:'sadachbia',  name:'坟墓二',  x:0.42, y:0.32, mag:3.86, color:'#ccddff', spectral:'A0 V',      distLy:158,  note:'γ Aqr, 分光双星'          },
    { id:'sadalta',    name:'羽林军二十六',x:0.48, y:0.44, mag:4.05, color:'#ccddff', spectral:'A3 V',  distLy:740,  note:'λ Aqr'                     },

    // ── 水流线（从 Sadalmelik 右下弯曲）──
    { id:'skat',       name:'羽林军二十三',x:0.50, y:0.62, mag:3.27, color:'#ccddff', spectral:'A3 V',  distLy:160,  note:'δ Aqr, Skat/Seat'          },
    { id:'albali',     name:'女宿一',  x:0.44, y:0.50, mag:3.78, color:'#ccddff', spectral:'A1 V',      distLy:240,  note:'ε Aqr'                     },
    { id:'ancha',      name:'坟墓一',  x:0.58, y:0.52, mag:4.17, color:'#ffdd88', spectral:'G8 III',    distLy:191,  note:'θ Aqr'                     },
    { id:'zeta_aqr',   name:'坟墓三',  x:0.36, y:0.46, mag:3.65, color:'#eecc88', spectral:'F2 III-IV', distLy:92,   note:'ζ Aqr, 双星'               },

    // ── 水流延伸 ──
    { id:'eta_aqr',    name:'坟墓四',  x:0.40, y:0.56, mag:4.04, color:'#bbddff', spectral:'B9 V',      distLy:184,  note:'η Aqr'                     },
    { id:'iota_aqr',   name:'',         x:0.60, y:0.60, mag:4.29, color:'#bbddff', spectral:'B8 V',      distLy:173,  note:'ι Aqr'                     },
    { id:'pi_aqr',     name:'坟墓五',  x:0.48, y:0.54, mag:4.80, color:'#ccddff', spectral:'B1 IV',     distLy:1100, note:'π Aqr, 仙王 β 变星'      },

    // ── 上半补充 ──
    { id:'psi1_aqr',   name:'',         x:0.46, y:0.26, mag:4.24, color:'#ffdd88', spectral:'K0 III',    distLy:148,  note:'ψ¹ Aqr'                   },
    { id:'phi_aqr',    name:'',         x:0.50, y:0.30, mag:4.22, color:'#ffbb66', spectral:'M2 III',    distLy:222,  note:'φ Aqr'                     },
    { id:'nu_aqr',     name:'',         x:0.42, y:0.16, mag:4.50, color:'#ffdd88', spectral:'G8 III',    distLy:164,  note:'ν Aqr'                     },
    { id:'mu_aqr',     name:'',         x:0.36, y:0.14, mag:4.73, color:'#ccddff', spectral:'A3m',       distLy:155,  note:'μ Aqr'                     },
    { id:'tau2_aqr',   name:'',         x:0.56, y:0.36, mag:4.05, color:'#ffbb66', spectral:'M0 III',    distLy:355,  note:'τ² Aqr'                   },

    // ── 水流尾端 ──
    { id:'lambda_aqr', name:'',         x:0.62, y:0.68, mag:3.73, color:'#ffbb66', spectral:'M2 III',    distLy:392,  note:'λ Aqr, 红巨星'            },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 双肩水平
    ['sadalmelik', 'nu_aqr'],
    ['nu_aqr', 'sadalsuud'],

    // 水瓶中心
    ['sadalmelik', 'sadachbia'],
    ['sadalsuud', 'psi1_aqr'],
    ['psi1_aqr', 'sadachbia'],

    // 水流线（左→右下的弯曲）
    ['sadalmelik', 'mu_aqr'],
    ['sadalmelik', 'zeta_aqr'],
    ['zeta_aqr', 'eta_aqr'],
    ['sadachbia', 'albali'],
    ['albali', 'skat'],
    ['sadalta', 'albali'],
    ['sadalta', 'skat'],
    ['sadalta', 'ancha'],
    ['ancha', 'skat'],
    ['ancha', 'iota_aqr'],
    ['skat', 'iota_aqr'],
    ['iota_aqr', 'lambda_aqr'],

    // 身体横连
    ['sadachbia', 'sadalta'],
    ['zeta_aqr', 'albali'],
    ['zeta_aqr', 'eta_aqr'],
    ['pi_aqr', 'skat'],

    // 连接
    ['sadalsuud', 'phi_aqr'],
    ['phi_aqr', 'sadalta'],
    ['phi_aqr', 'tau2_aqr'],
    ['tau2_aqr', 'ancha'],

    // 顶
    ['psi1_aqr', 'phi_aqr'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 螺旋星云 + 土星星云
   * ═══════════════════════════════════════════ */
  nebulae: [
    // NGC 7293 螺旋星云（Helix Nebula）— 离地球最近的行星状星云（655 ly）
    { x:0.74, y:0.68, r:0.08, color:'#44ccaa', opacity:0.42, type:'emission',   falloff:1.8, name:'NGC 7293 螺旋星云'        },
    { x:0.74, y:0.68, r:0.12, color:'#33aa88', opacity:0.26, type:'emission',   falloff:2.8, name:'螺旋星云外晕'             },
    { x:0.74, y:0.68, r:0.05, color:'#66ddcc', opacity:0.35, type:'emission',   falloff:1.5, name:'螺旋星云核心'             },

    // NGC 7009 土星星云（Saturn Nebula, 像土星环的行星状星云）
    { x:0.40, y:0.80, r:0.03, color:'#66ddbb', opacity:0.38, type:'emission',   falloff:1.5, name:'NGC 7009 土星星云'        },
    { x:0.40, y:0.80, r:0.05, color:'#44ccaa', opacity:0.22, type:'emission',   falloff:2.2, name:'土星星云外晕'             },

    // 弥散
    { x:0.50, y:0.42, r:0.30, color:'#112244', opacity:0.06, type:'diffuse',    falloff:4.5, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m2',       name:'M2',          x:0.42, y:0.10, mag:6.5,  type:'globular', size:0.035, color:'#ffdd88', note:'球状星团, 37500 ly, 15 万星'     },
    { id:'m72',      name:'M72',         x:0.68, y:0.26, mag:9.3,  type:'globular', size:0.025, color:'#ffcc66', note:'球状星团, 55400 ly'              },
    { id:'m73',      name:'M73',         x:0.66, y:0.28, mag:9.0,  type:'open',     size:0.02,  color:'#ddccff', note:'星群（四合星?）, 2500 ly'      },
    { id:'ngc7293',  name:'NGC 7293',    x:0.74, y:0.68, mag:7.6,  type:'nebula',   size:0.06,  color:'#44ccaa', note:'螺旋星云, 离地最近行星状星云'  },
    { id:'ngc7009',  name:'NGC 7009',    x:0.40, y:0.80, mag:8.0,  type:'nebula',   size:0.02,  color:'#66ddbb', note:'土星星云, 3900 ly'              },
  ],

  fieldStars: {
    count: 320,
    colors: [
      [255,245,220], [220,230,255], [200,215,245],
      [240,210,200], [210,205,255], [190,205,230],
      [255,230,200], [200,225,255]
    ],
    densityBias: [
      { x:0.74, y:0.68, r:0.10, weight:2.8 },  // 螺旋星云区
      { x:0.40, y:0.80, r:0.04, weight:2.5 },  // 土星星云区
      { x:0.42, y:0.10, r:0.06, weight:2.2 },  // M2 区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.AQUARIUS = AQUARIUS;
}
