/* ─── 金牛座 Taurus — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / APOD / Messier Catalog
 * 坐标：中心 RA 4h 0m, Dec +17°（冬季北天星座）
 *
 * 结构：
 *   牛头 V 形（毕星团 Hyades）：Aldebaran(α) 是红眼，周围星构成 V 字脸
 *   牛角尖：Elnath(β) 和 Zeta(ζ) 向两侧延伸
 *   昴星团（M45 / Pleiades）：肩部 7 姐妹疏散星团
 *   蟹状星云（M1）：ζ 附近，1054 年超新星遗迹
 *
 * 金牛座面积第17位，是冬季星空最壮观的星座之一
 */

const TAURUS = {
  id: 'taurus',
  name: '金牛座',
  nameEn: 'Taurus',
  symbol: '♉',
  dateRange: '4/20 — 5/20',
  element: '土象',
  rulingPlanet: '金星',
  colorTheme: '#66bb6a',
  colorAccent: '#ffcc44',
  colorNebula1: '#ff8844',
  colorNebula2: '#4477cc',
  colorDust:   '#112211',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 毕星团 V 形脸 ──
    { id:'aldebaran',  name:'毕宿五',  x:0.48, y:0.46, mag:0.87, color:'#ff7744', spectral:'K5 III',     distLy:65,   note:'α Tau, 红巨星 ★ 金牛之眼' },
    { id:'epsilon_tau',name:'毕宿一',  x:0.44, y:0.36, mag:3.53, color:'#ffdd88', spectral:'K0 III',     distLy:147,  note:'ε Tau, Ain'              },
    { id:'delta_tau',  name:'毕宿二',  x:0.42, y:0.30, mag:3.77, color:'#ffdd88', spectral:'K0 III',     distLy:153,  note:'δ Tau'                    },
    { id:'gamma_tau',  name:'毕宿四',  x:0.40, y:0.34, mag:3.65, color:'#ffdd88', spectral:'G8 III',     distLy:154,  note:'γ Tau, Hyadum I'         },
    { id:'theta1_tau', name:'毕宿六',  x:0.50, y:0.34, mag:3.84, color:'#ffdd88', spectral:'K0 III',     distLy:153,  note:'θ¹ Tau'                  },
    { id:'theta2_tau', name:'',         x:0.50, y:0.32, mag:3.40, color:'#ccddff', spectral:'A7 III',     distLy:149,  note:'θ² Tau'                  },

    // ── 牛角尖 ──
    { id:'elnath',     name:'五车五',  x:0.66, y:0.18, mag:1.65, color:'#bbddff', spectral:'B7 III',     distLy:134,  note:'β Tau, 与御夫座共用 ★' },
    { id:'zeta_tau',   name:'天关',    x:0.28, y:0.42, mag:2.97, color:'#bbddff', spectral:'B2 IV',      distLy:440,  note:'ζ Tau, 南角尖'           },

    // ── 昴星团（肩部）──
    { id:'alcyone',    name:'昴宿六',  x:0.42, y:0.18, mag:2.85, color:'#ccddff', spectral:'B7 III',     distLy:444,  note:'η Tau, 昴星团最亮 ★'   },
    { id:'atlas',      name:'昴宿七',  x:0.40, y:0.16, mag:3.62, color:'#ccddff', spectral:'B8 III',     distLy:431,  note:'27 Tau, Atlas'          },
    { id:'electra',    name:'昴宿一',  x:0.44, y:0.16, mag:3.72, color:'#ccddff', spectral:'B6 III',     distLy:404,  note:'17 Tau'                  },
    { id:'maia',       name:'昴宿四',  x:0.42, y:0.14, mag:3.87, color:'#bbddff', spectral:'B8 III',     distLy:383,  note:'20 Tau'                  },
    { id:'merope',     name:'昴宿五',  x:0.44, y:0.12, mag:4.14, color:'#bbccff', spectral:'B6 IV',      distLy:380,  note:'23 Tau, 周围反射星云'   },
    { id:'taygeta',   name:'昴宿二',  x:0.38, y:0.16, mag:4.30, color:'#aaccff', spectral:'B6 V',       distLy:370,  note:'19 Tau'                  },
    { id:'pleione',    name:'昴宿增十二',x:0.40, y:0.12, mag:5.05, color:'#aaccff', spectral:'B8 V',    distLy:392,  note:'28 Tau'                  },

    // ── 身体补充 ──
    { id:'lambda_tau', name:'毕宿八',  x:0.38, y:0.50, mag:3.41, color:'#ccddff', spectral:'B3 V',       distLy:480,  note:'λ Tau, 食双星'          },
    { id:'omicron_tau',name:'',         x:0.52, y:0.50, mag:3.61, color:'#ffdd88', spectral:'G9 III',     distLy:212,  note:'ο Tau'                   },
    { id:'xi_tau',     name:'',         x:0.46, y:0.56, mag:3.74, color:'#ccddff', spectral:'B9 V',       distLy:222,  note:'ξ Tau'                   },
    { id:'nu_tau',     name:'',         x:0.56, y:0.44, mag:3.90, color:'#ccddff', spectral:'A1 V',       distLy:126,  note:'ν Tau'                   },

    // ── 角间星 ──
    { id:'m1_area',    name:'天关增',  x:0.26, y:0.36, mag:4.30, color:'#aaccff', spectral:'B2 V',       distLy:440,  note:'M1 附近, 蟹状星云宿主' },
    { id:'37_tau',     name:'',         x:0.32, y:0.30, mag:4.36, color:'#ffdd88', spectral:'K0 III',     distLy:177,  note:'A1 Tau'                  },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 昴星团内连线
    ['atlas', 'pleione'],
    ['atlas', 'alcyone'],
    ['alcyone', 'electra'],
    ['alcyone', 'maia'],
    ['maia', 'merope'],
    ['atlas', 'taygeta'],
    ['taygeta', 'electra'],

    // 毕星团 V 形
    ['epsilon_tau', 'delta_tau'],
    ['delta_tau', 'gamma_tau'],
    ['gamma_tau', 'aldebaran'],
    ['aldebaran', 'theta1_tau'],
    ['theta1_tau', 'theta2_tau'],

    // 昴星团 → 脸
    ['alcyone', 'epsilon_tau'],

    // 角
    ['delta_tau', 'elnath'],
    ['epsilon_tau', 'elnath'],
    ['gamma_tau', 'zeta_tau'],
    ['zeta_tau', 'lambda_tau'],
    ['lambda_tau', 'aldebaran'],

    // 身体
    ['aldebaran', 'omicron_tau'],
    ['aldebaran', 'xi_tau'],
    ['theta1_tau', 'nu_tau'],

    // M1 连线
    ['zeta_tau', 'm1_area'],
    ['m1_area', 'lambda_tau'],
    ['37_tau', 'gamma_tau'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 昴星团反射星云 + M1 蟹状星云
   * ═══════════════════════════════════════════ */
  nebulae: [
    // M45 昴星团反射星云（蓝紫色调，照明星为 B 型蓝白星）
    { x:0.42, y:0.15, r:0.12, color:'#5588cc', opacity:0.40, type:'reflection', falloff:2.5, name:'M45 昴星团反射星云'     },
    { x:0.42, y:0.15, r:0.16, color:'#4477bb', opacity:0.28, type:'reflection', falloff:3.2, name:'M45 外晕'               },
    { x:0.43, y:0.16, r:0.08, color:'#6699dd', opacity:0.35, type:'reflection', falloff:2.0, name:'Merope 反射星云 NGC 1435' },

    // M1 蟹状星云（超新星遗迹，红/蓝/绿丝状结构）
    { x:0.26, y:0.36, r:0.04, color:'#66dd88', opacity:0.35, type:'emission',   falloff:1.8, name:'M1 蟹状星云'             },
    { x:0.26, y:0.36, r:0.06, color:'#44aa66', opacity:0.20, type:'emission',   falloff:2.5, name:'M1 外晕'                 },
    { x:0.26, y:0.36, r:0.05, color:'#cc4444', opacity:0.18, type:'emission',   falloff:2.0, name:'M1 Hα发射'               },

    // 全区弥散
    { x:0.44, y:0.36, r:0.35, color:'#221111', opacity:0.08, type:'diffuse',    falloff:4.5, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m45',    name:'M45',         x:0.42, y:0.15, mag:1.6,  type:'open',     size:0.08, color:'#aaccff', note:'昴星团, 444 ly, 7 姐妹'         },
    { id:'m1',     name:'M1',          x:0.26, y:0.36, mag:8.4,  type:'nebula',   size:0.035,color:'#66dd88', note:'蟹状星云, 超新星遗迹, 6500 ly'  },
    { id:'ngc1647',name:'NGC 1647',    x:0.54, y:0.36, mag:6.4,  type:'open',     size:0.04, color:'#ddcc88', note:'疏散星团, 1800 ly'               },
    { id:'ngc1555',name:'NGC 1555',    x:0.44, y:0.28, mag:9.0,  type:'nebula',   size:0.02, color:'#ffcc66', note:'Hind 变光星云'                   },
  ],

  fieldStars: {
    count: 350,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [240,210,200], [210,200,255], [180,200,220],
      [255,230,200], [200,220,255]
    ],
    densityBias: [
      { x:0.42, y:0.15, r:0.14, weight:3.0 },  // 昴星团区
      { x:0.44, y:0.40, r:0.15, weight:2.5 },  // 毕星团区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.TAURUS = TAURUS;
}
