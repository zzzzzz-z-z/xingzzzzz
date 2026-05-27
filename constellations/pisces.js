/* ─── 双鱼座 Pisces — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium
 * 坐标：中心 RA 0h 50m, Dec +10°（秋季星座，春分点所在）
 *
 * 结构：
 *   黄道面积第14位，由两条鱼和一条丝带组成
 *   北鱼（西侧）：由 Circlet 星群（γ, κ, λ, TX, ι, θ）构成小环
 *   南鱼（东侧）：η → ο → α(Alrescha) 构成
 *   丝带（V 形）：两条星光链从 Alrescha 分别连向两鱼
 *
 * 特别意义：春分点（白羊宫起点）实际位于双鱼座西部
 * 因岁差漂移，白羊宫第一点已不在白羊座
 *
 * 深空天体：M74 幻影星系（最漂亮的正向旋涡星系之一）
 */

const PISCES = {
  id: 'pisces',
  name: '双鱼座',
  nameEn: 'Pisces',
  symbol: '♓',
  dateRange: '2/19 — 3/20',
  element: '水象',
  rulingPlanet: '海王星',
  colorTheme: '#4dd0e1',
  colorAccent: '#aaccff',
  colorNebula1: '#44aacc',
  colorNebula2: '#4488aa',
  colorDust:   '#112233',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星 — 无亮于 3.6 等的星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 北鱼环（西侧 Circlet）──
    { id:'gamma_pis',  name:'霹雳二',  x:0.22, y:0.18, mag:3.70, color:'#ffdd88', spectral:'G9 III',    distLy:138,  note:'γ Psc, Circlet 最亮'      },
    { id:'kappa_pis',  name:'云雨一',  x:0.18, y:0.22, mag:4.95, color:'#ccddff', spectral:'A0 V',      distLy:162,  note:'κ Psc'                     },
    { id:'lambda_pis', name:'云雨四',  x:0.16, y:0.14, mag:4.49, color:'#ccddff', spectral:'A7 V',      distLy:101,  note:'λ Psc'                    },
    { id:'tx_pis',     name:'',         x:0.24, y:0.12, mag:5.04, color:'#ffdd88', spectral:'K0 III',    distLy:760,  note:'TX Psc (19 Psc)'          },
    { id:'iota_pis',   name:'霹雳五',  x:0.28, y:0.16, mag:4.13, color:'#eecc88', spectral:'F7 V',      distLy:45,   note:'ι Psc'                     },
    { id:'theta_pis',  name:'霹雳三',  x:0.26, y:0.24, mag:4.27, color:'#ffdd88', spectral:'K1 III',    distLy:159,  note:'θ Psc'                    },

    // ── 丝带连接中点（V 形顶点）──
    { id:'alrescha',   name:'外屏七',  x:0.42, y:0.42, mag:3.82, color:'#ccddff', spectral:'A2 V+A2 V',distLy:350,  note:'α Psc, 双星(1.8″)'        },
    { id:'delta_pis',  name:'外屏一',  x:0.46, y:0.38, mag:4.44, color:'#ffdd88', spectral:'K5 III',    distLy:305,  note:'δ Psc'                    },
    { id:'epsilon_pis',name:'外屏二',  x:0.40, y:0.34, mag:4.27, color:'#ffdd88', spectral:'K0 III',    distLy:190,  note:'ε Psc'                    },

    // ── 南鱼（东侧，eta → omicron → ...）──
    { id:'eta_pis',    name:'右更二',  x:0.52, y:0.56, mag:3.62, color:'#ffdd88', spectral:'G7 III',    distLy:350,  note:'η Psc, 最亮星'            },
    { id:'omicron_pis',name:'右更四',  x:0.56, y:0.52, mag:4.26, color:'#ffdd88', spectral:'K0 III',    distLy:258,  note:'ο Psc'                    },
    { id:'pi_pis',     name:'右更一',  x:0.50, y:0.48, mag:5.54, color:'#eecc88', spectral:'F0 V',      distLy:110,  note:'π Psc'                    },

    // ── 南鱼线 ──
    { id:'nu_pis',     name:'',         x:0.58, y:0.46, mag:4.45, color:'#ffdd88', spectral:'K3 III',    distLy:367,  note:'ν Psc'                    },
    { id:'tau_pis',    name:'',         x:0.54, y:0.44, mag:4.51, color:'#ffdd88', spectral:'K0 III-IV', distLy:162,  note:'τ Psc'                    },

    // ── 丝带北延 → 北鱼 ──
    { id:'mu_pis',     name:'外屏四',  x:0.32, y:0.30, mag:4.84, color:'#ffdd88', spectral:'K4 III',    distLy:360,  note:'μ Psc'                    },
    { id:'xi_pis',     name:'外屏五',  x:0.36, y:0.28, mag:4.61, color:'#ffdd88', spectral:'K0 III',    distLy:191,  note:'ξ Psc'                    },

    // ── 丝带南延 → 南鱼 ──
    { id:'chi_pis',    name:'',         x:0.46, y:0.50, mag:4.66, color:'#ffdd88', spectral:'K0 III',    distLy:440,  note:'χ Psc'                    },
    { id:'phi_pis',    name:'',         x:0.44, y:0.54, mag:4.67, color:'#ffdd88', spectral:'K0 III',    distLy:377,  note:'φ Psc'                    },
    { id:'upsilon_pis',name:'',         x:0.50, y:0.58, mag:4.74, color:'#ccddff', spectral:'A3 V',      distLy:311,  note:'υ Psc'                    },

    // ── 点缀 ──
    { id:'beta_pis',   name:'霹雳一',  x:0.66, y:0.46, mag:4.53, color:'#bbddff', spectral:'B6 V',      distLy:410,  note:'β Psc, Fum al Samakah'    },
    { id:'omega_pis',  name:'霹雳四',  x:0.30, y:0.10, mag:4.03, color:'#eecc88', spectral:'F4 IV',     distLy:106,  note:'ω Psc'                    },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 北鱼环（Circlet）
    ['gamma_pis', 'kappa_pis'],
    ['kappa_pis', 'lambda_pis'],
    ['lambda_pis', 'tx_pis'],
    ['tx_pis', 'iota_pis'],
    ['iota_pis', 'theta_pis'],
    ['theta_pis', 'gamma_pis'],

    // 北鱼 → 丝带中点
    ['gamma_pis', 'mu_pis'],
    ['mu_pis', 'xi_pis'],
    ['xi_pis', 'epsilon_pis'],
    ['epsilon_pis', 'alrescha'],

    // 丝带中点 V 形
    ['alrescha', 'delta_pis'],
    ['alrescha', 'epsilon_pis'],

    // 丝带中点 → 南鱼
    ['alrescha', 'chi_pis'],
    ['chi_pis', 'phi_pis'],
    ['phi_pis', 'upsilon_pis'],
    ['upsilon_pis', 'eta_pis'],

    // 南鱼
    ['eta_pis', 'omicron_pis'],
    ['eta_pis', 'pi_pis'],
    ['pi_pis', 'tau_pis'],
    ['tau_pis', 'nu_pis'],

    // 额外
    ['omicron_pis', 'nu_pis'],
    ['theta_pis', 'mu_pis'],
    ['omega_pis', 'gamma_pis'],
    ['beta_pis', 'nu_pis'],
    ['omicron_pis', 'beta_pis'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — M74 幻影星系
   * ═══════════════════════════════════════════ */
  nebulae: [
    // M74 幻影星系（完美正向旋涡，grand design spiral）
    { x:0.34, y:0.14, r:0.06, color:'#aaccff', opacity:0.35, type:'reflection', falloff:2.0, name:'M74 幻影星系'              },
    { x:0.34, y:0.14, r:0.09, color:'#88aadd', opacity:0.20, type:'reflection', falloff:3.0, name:'M74 外晕'                  },
    { x:0.34, y:0.14, r:0.04, color:'#cceeff', opacity:0.30, type:'reflection', falloff:1.5, name:'M74 核'                    },

    // 弥散
    { x:0.42, y:0.36, r:0.32, color:'#112233', opacity:0.06, type:'diffuse',    falloff:5.0, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m74',     name:'M74',          x:0.34, y:0.14, mag:9.4,  type:'galaxy',  size:0.05, color:'#aaccff', note:'幻影星系, Grand Design 旋涡, 3200 万 ly' },
    { id:'ngc488',  name:'NGC 488',      x:0.30, y:0.24, mag:10.3, type:'galaxy',  size:0.025, color:'#ddccff', note:'SA(r)b 旋涡, 9500 万 ly'               },
    { id:'ngc524',  name:'NGC 524',      x:0.42, y:0.26, mag:10.6, type:'galaxy',  size:0.022, color:'#ddccff', note:'SA0 透镜星系'                          },
  ],

  fieldStars: {
    count: 300,
    colors: [
      [255,245,220], [220,230,255], [200,215,245],
      [240,215,200], [210,205,255], [190,205,230],
      [255,230,200], [200,225,255]
    ],
    densityBias: [
      { x:0.34, y:0.14, r:0.08, weight:2.5 },  // M74 区
      { x:0.24, y:0.18, r:0.08, weight:2.0 },  // Circlet 区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.PISCES = PISCES;
}
