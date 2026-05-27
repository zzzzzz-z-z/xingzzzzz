/* ─── 狮子座 Leo — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / Messier Catalog / APOD
 * 坐标：中心 RA 10h 40m, Dec +15°（春季北天星座）
 *
 * 结构：
 *   最具辨识度的黄道星座之一
 *   镰刀星群（Sickle）：Regulus(α) 为刀柄末端的亮星
 *      η → γ(Algieba) → ζ(Adhafera) → μ → ε(Rasalas) → 弯向 Regulus
 *   身体三角：Denebola(β) + Zosma(δ) + Chertan(θ) — 后臀+尾
 *
 * 深空天体丰富：狮子座三重星系（M65/M66/NGC 3628）
 *   M95/M96/M105 也在腹下
 *
 * 狮子座面积第12位，春季星空之王
 */

const LEO = {
  id: 'leo',
  name: '狮子座',
  nameEn: 'Leo',
  symbol: '♌',
  dateRange: '7/23 — 8/22',
  element: '火象',
  rulingPlanet: '太阳',
  colorTheme: '#ffd54f',
  colorAccent: '#ff8844',
  colorNebula1: '#ffcc44',
  colorNebula2: '#ff6622',
  colorDust:   '#332211',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  Regulus 是全天第 21 亮星（1.36 等）
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 镰刀星群（Sickle）──
    { id:'regulus',    name:'轩辕十四',x:0.44, y:0.50, mag:1.36, color:'#ccddff', spectral:'B7 V+K1 V',  distLy:79,   note:'α Leo, 四重星 ★ 狮子之心'    },
    { id:'eta_leo',    name:'轩辕十三',x:0.52, y:0.16, mag:3.48, color:'#ffffff', spectral:'A2 V',       distLy:2100, note:'η Leo, 超巨星'               },
    { id:'algieba',    name:'轩辕十二',x:0.46, y:0.22, mag:2.01, color:'#ffcc66', spectral:'K0 III+G7 III',distLy:126,note:'γ Leo, 双星(4.7″) ★'         },
    { id:'adhafera',   name:'轩辕十一',x:0.42, y:0.28, mag:3.43, color:'#eecc88', spectral:'F0 III',     distLy:274,  note:'ζ Leo, 速逃星'              },
    { id:'rasalas',    name:'轩辕九',  x:0.34, y:0.26, mag:2.97, color:'#ffcc66', spectral:'G1 II',      distLy:247,  note:'μ Leo, 北镰刀'              },
    { id:'alterf',     name:'轩辕八',  x:0.34, y:0.34, mag:4.32, color:'#ffdd88', spectral:'K5 III',     distLy:330,  note:'λ Leo'                      },

    // ── 身体三角 ──
    { id:'denebola',   name:'五帝座一',x:0.68, y:0.72, mag:2.14, color:'#ccddff', spectral:'A3 V',       distLy:36,   note:'β Leo, 狮子尾巴 ★'        },
    { id:'zosma',      name:'太微右垣五',x:0.60, y:0.62, mag:2.56, color:'#aaeeff', spectral:'A3 IV',    distLy:58,   note:'δ Leo, Zosma'             },
    { id:'chertan',    name:'太微右垣四',x:0.56, y:0.56, mag:3.33, color:'#ffffff', spectral:'A2 V',      distLy:165,  note:'θ Leo, Chort/Chertan'     },

    // ── 前腿 ──
    { id:'subra',      name:'太微右垣三',x:0.38, y:0.40, mag:3.88, color:'#ffdd88', spectral:'K0 III',   distLy:126,  note:'ο Leo, Subra'             },
    { id:'rho_leo',    name:'轩辕十六',x:0.66, y:0.22, mag:3.84, color:'#aa88ff', spectral:'B1 Ib',      distLy:5000, note:'ρ Leo, 蓝超巨星'           },
    
    // ── 狮头下方 ──
    { id:'sigma_leo',  name:'',         x:0.52, y:0.30, mag:4.04, color:'#bbddff', spectral:'B9.5 V',     distLy:214,  note:'σ Leo'                    },
    { id:'iota_leo',   name:'',         x:0.48, y:0.34, mag:4.00, color:'#eecc88', spectral:'F3 IV',      distLy:79,   note:'ι Leo'                   },

    // ── 腹部（M65/M66 附近）──
    { id:'tau_leo',    name:'',         x:0.60, y:0.50, mag:4.95, color:'#ffdd88', spectral:'G8 III',     distLy:621,  note:'τ Leo'                   },
    { id:'upsilon_leo',name:'',         x:0.56, y:0.46, mag:4.30, color:'#ffdd88', spectral:'G9 III',     distLy:178,  note:'υ Leo'                   },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 镰刀
    ['eta_leo', 'algieba'],
    ['algieba', 'adhafera'],
    ['adhafera', 'rasalas'],
    ['rasalas', 'alterf'],
    ['alterf', 'regulus'],

    // 身体三角
    ['regulus', 'subra'],
    ['regulus', 'chertan'],
    ['chertan', 'zosma'],
    ['zosma', 'denebola'],

    // 横腹
    ['chertan', 'iota_leo'],
    ['adhafera', 'sigma_leo'],
    ['sigma_leo', 'iota_leo'],
    ['sigma_leo', 'tau_leo'],
    ['tau_leo', 'upsilon_leo'],
    ['upsilon_leo', 'chertan'],

    // 前腿
    ['alterf', 'subra'],
    ['regulus', 'upsilon_leo'],
    
    // 边缘
    ['eta_leo', 'rho_leo'],
    ['regulus', 'tau_leo'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 狮子座三重星系 + M95/M96/M105
   * ═══════════════════════════════════════════ */
  nebulae: [
    // 狮子座三重星系区域（M65/M66/NGC 3628）
    { x:0.66, y:0.46, r:0.06, color:'#aaccee', opacity:0.28, type:'reflection', falloff:2.0, name:'狮子座三重星系群'      },
    { x:0.66, y:0.46, r:0.09, color:'#88aadd', opacity:0.16, type:'reflection', falloff:3.0, name:'三重星系外晕'            },

    // M95/M96/M105 星系群
    { x:0.52, y:0.54, r:0.06, color:'#ccddff', opacity:0.22, type:'reflection', falloff:2.2, name:'M96 星系群'              },
    { x:0.52, y:0.54, r:0.09, color:'#aaccff', opacity:0.12, type:'reflection', falloff:3.5, name:'M96 星系群外晕'          },

    // 弥散
    { x:0.52, y:0.40, r:0.35, color:'#332211', opacity:0.06, type:'diffuse',    falloff:5.0, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m65',      name:'M65',         x:0.64, y:0.46, mag:9.3,  type:'galaxy',  size:0.03,  color:'#ccddff', note:'Sa 旋涡星系, 3500 万 ly'   },
    { id:'m66',      name:'M66',         x:0.66, y:0.44, mag:8.9,  type:'galaxy',  size:0.035, color:'#ddccff', note:'Sb 旋涡星系, NGC 3627'      },
    { id:'ngc3628',  name:'NGC 3628',    x:0.68, y:0.48, mag:9.5,  type:'galaxy',  size:0.04,  color:'#bbddff', note:'汉堡星系, 侧向旋涡'          },
    { id:'m95',      name:'M95',         x:0.50, y:0.54, mag:9.7,  type:'galaxy',  size:0.025, color:'#ddccff', note:'SBb 棒旋星系, 3260 万 ly'  },
    { id:'m96',      name:'M96',         x:0.52, y:0.56, mag:9.2,  type:'galaxy',  size:0.028, color:'#ccddff', note:'SAab 旋涡, M96 群主导'      },
    { id:'m105',     name:'M105',        x:0.54, y:0.52, mag:9.3,  type:'galaxy',  size:0.02,  color:'#ddccff', note:'E1 椭圆星系'                  },
  ],

  fieldStars: {
    count: 340,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [255,230,200], [210,200,255], [180,200,220],
      [255,235,195], [200,220,255]
    ],
    densityBias: [
      { x:0.66, y:0.46, r:0.10, weight:2.5 },  // 三重星系区
      { x:0.52, y:0.54, r:0.08, weight:2.0 },  // M96 群区
      { x:0.44, y:0.36, r:0.18, weight:2.2 },  // 镰刀区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.LEO = LEO;
}
