/* ─── 双子座 Gemini — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / Messier Catalog
 * 坐标：中心 RA 7h 0m, Dec +22°（冬季北天星座）
 *
 * 结构：
 *   头部双星：Castor(α) 和 Pollux(β) — "双子"头，并列左上
 *   身体腰线：Alhena(γ) → Mebsuta(ε) → Wasat(δ)
 *   脚部：Tejat(μ) + Propus(η) + Alzirr(ξ)
 *   经典矩形四肢形态，两条平行星光链向下延伸
 *
 * 双子座面积第30位，M35 疏散星团位于脚部附近
 */

const GEMINI = {
  id: 'gemini',
  name: '双子座',
  nameEn: 'Gemini',
  symbol: '♊',
  dateRange: '5/21 — 6/21',
  element: '风象',
  rulingPlanet: '水星',
  colorTheme: '#4fc3f7',
  colorAccent: '#ffcc44',
  colorNebula1: '#4488dd',
  colorNebula2: '#ff8844',
  colorDust:   '#112233',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  Castor 是六合星系统，Pollux 有系外行星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 头部双星 ──
    { id:'castor',     name:'北河二',  x:0.28, y:0.16, mag:1.58, color:'#ffffff', spectral:'A1 V+Am',    distLy:51,   note:'α Gem, 六合星系统 ★' },
    { id:'pollux',     name:'北河三',  x:0.40, y:0.14, mag:1.14, color:'#ffcc66', spectral:'K0 III',     distLy:34,   note:'β Gem, 有系外行星 ★' },

    // ── 上半身 ──
    { id:'alhena',     name:'井宿三',  x:0.48, y:0.28, mag:1.90, color:'#ccddff', spectral:'A0 IV',      distLy:109,  note:'γ Gem, 分光双星 ★'    },
    { id:'mebsuta',    name:'井宿五',  x:0.40, y:0.32, mag:3.06, color:'#ffdd88', spectral:'G8 Ib',      distLy:903,  note:'ε Gem, 黄超巨星'       },
    { id:'wasat',      name:'天樽二',  x:0.50, y:0.42, mag:3.50, color:'#eecc88', spectral:'F0 IV',      distLy:59,   note:'δ Gem, 双星 5.6″'      },

    // ── 左脚线 ──
    { id:'tejat',      name:'井宿一',  x:0.60, y:0.52, mag:2.87, color:'#ffbb66', spectral:'M3 III',     distLy:232,  note:'μ Gem, 红巨星'           },
    { id:'propus',     name:'钺',      x:0.64, y:0.54, mag:3.28, color:'#ffbb66', spectral:'M3 III',     distLy:350,  note:'η Gem, 半规则变星'       },

    // ── 右脚线 ──
    { id:'alzirr',     name:'井宿四',  x:0.34, y:0.42, mag:3.35, color:'#eecc88', spectral:'F5 IV',      distLy:57,   note:'ξ Gem'                    },
    { id:'kappa_gem',  name:'积薪',    x:0.28, y:0.50, mag:3.57, color:'#ffdd88', spectral:'G8 III',     distLy:143,  note:'κ Gem'                   },
    { id:'tau_gem',    name:'',         x:0.46, y:0.50, mag:4.41, color:'#ffdd88', spectral:'K2 III',     distLy:302,  note:'τ Gem'                   },
    { id:'iota_gem',   name:'',         x:0.44, y:0.48, mag:3.78, color:'#ffdd88', spectral:'K1 III',     distLy:120,  note:'ι Gem'                   },

    // ── 身体补充 ──
    { id:'theta_gem',  name:'五诸侯一',x:0.52, y:0.22, mag:3.60, color:'#ccddff', spectral:'A3 III',     distLy:186,  note:'θ Gem'                   },
    { id:'zeta_gem',   name:'井宿七',  x:0.46, y:0.36, mag:3.79, color:'#eecc88', spectral:'F7 IV+G0 V',distLy:120,  note:'ζ Gem, 造父变星'         },
    { id:'nu_gem',     name:'',         x:0.56, y:0.30, mag:4.16, color:'#bbddff', spectral:'B6 III',     distLy:565,  note:'ν Gem'                   },
    { id:'upsilon_gem',name:'',         x:0.36, y:0.24, mag:4.06, color:'#ffbb66', spectral:'M0 III',     distLy:240,  note:'υ Gem'                   },

    // ── 右臂延长 ──
    { id:'lambda_gem', name:'',         x:0.20, y:0.22, mag:3.58, color:'#ccddff', spectral:'A3 V',       distLy:101,  note:'λ Gem'                   },
    { id:'sigma_gem',  name:'',         x:0.42, y:0.20, mag:4.23, color:'#ffdd88', spectral:'K1 III',     distLy:122,  note:'σ Gem'                   },
  ],

  /* ═══════════════════════════════════════════
   *  连线 — 两条平行手臂向下
   * ═══════════════════════════════════════════ */
  lines: [
    // 头顶
    ['castor', 'pollux'],

    // 左臂 (Castor → 左脚)
    ['castor', 'upsilon_gem'],
    ['upsilon_gem', 'alzirr'],
    ['alzirr', 'kappa_gem'],

    // 右臂 (Pollux → 右脚)
    ['pollux', 'alhena'],
    ['alhena', 'wasat'],
    ['wasat', 'tejat'],
    ['tejat', 'propus'],
    ['tejat', 'tau_gem'],

    // 横向连接（身体）
    ['castor', 'lambda_gem'],
    ['pollux', 'sigma_gem'],
    ['pollux', 'mebsuta'],
    ['alhena', 'mebsuta'],
    ['alhena', 'zeta_gem'],
    ['zeta_gem', 'wasat'],
    ['mebsuta', 'iota_gem'],
    ['iota_gem', 'tau_gem'],
    ['alzirr', 'iota_gem'],

    // 肩膀横线
    ['theta_gem', 'alhena'],
    ['theta_gem', 'nu_gem'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 爱斯基摩星云 NGC 2392 + M35 星团区
   * ═══════════════════════════════════════════ */
  nebulae: [
    // NGC 2392 爱斯基摩星云（行星状星云，蓝绿双壳）
    { x:0.56, y:0.16, r:0.04, color:'#66ccaa', opacity:0.35, type:'emission',   falloff:2.0, name:'NGC 2392 爱斯基摩星云'  },
    { x:0.56, y:0.16, r:0.06, color:'#44aa88', opacity:0.20, type:'emission',   falloff:3.0, name:'NGC 2392 外晕'           },

    // M35 疏散星团区域
    { x:0.60, y:0.58, r:0.08, color:'#aaccee', opacity:0.25, type:'reflection', falloff:2.5, name:'M35 星团区域'             },
    { x:0.60, y:0.58, r:0.11, color:'#88aacc', opacity:0.15, type:'reflection', falloff:3.5, name:'M35 外晕'                 },

    // 弥散
    { x:0.42, y:0.32, r:0.30, color:'#112233', opacity:0.07, type:'diffuse',    falloff:4.5, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m35',      name:'M35',         x:0.60, y:0.58, mag:5.3,  type:'open',     size:0.07, color:'#bbddff', note:'疏散星团, 2800 ly, 200+ 星'  },
    { id:'ngc2392',  name:'NGC 2392',    x:0.56, y:0.16, mag:9.1,  type:'nebula',   size:0.025,color:'#66ccaa', note:'爱斯基摩星云, 行星状星云'     },
    { id:'ngc2371',  name:'NGC 2371-2',  x:0.50, y:0.14, mag:11.2, type:'nebula',   size:0.018,color:'#88ccaa', note:'双极行星状星云'               },
    { id:'ngc2158',  name:'NGC 2158',    x:0.58, y:0.56, mag:8.6,  type:'open',     size:0.03, color:'#ffdd88', note:'紧凑疏散星团, M35 旁'        },
  ],

  fieldStars: {
    count: 320,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [240,210,200], [210,200,255], [180,200,220],
      [255,230,200], [200,225,255]
    ],
    densityBias: [
      { x:0.60, y:0.58, r:0.10, weight:2.5 },  // M35 区
      { x:0.44, y:0.28, r:0.20, weight:1.8 },
    ]
  },
};

if (typeof window !== 'undefined') {
  window.GEMINI = GEMINI;
}
