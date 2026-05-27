/* ─── 天秤座 Libra — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium
 * 坐标：中心 RA 15h 10m, Dec -15°（夏夜南天低空）
 *
 * 结构：
 *   天秤座是唯一没有动物/人物形象的黄道星座（天平）
 *   四个主要星构成平行四边形天平盘
 *   Zubenelgenubi(α) + Zubeneschamali(β) → 天平横梁
 *   Zubenelakrab(γ) + Zubenelakribi(δ) → 天平盘
 *   面积较紧凑但结构清晰
 *
 * 缺少显著星云，有一两个暗星系
 */

const LIBRA = {
  id: 'libra',
  name: '天秤座',
  nameEn: 'Libra',
  symbol: '♎',
  dateRange: '9/23 — 10/23',
  element: '风象',
  rulingPlanet: '金星',
  colorTheme: '#f48fb1',
  colorAccent: '#ffccdd',
  colorNebula1: '#ee88aa',
  colorNebula2: '#cc6688',
  colorDust:   '#331122',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  β Lib 是唯一肉眼可见绿色的恒星（有争议）
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 天平横梁（左右双星）──
    { id:'zubenelgenubi',name:'氐宿一', x:0.28, y:0.32, mag:2.75, color:'#ffffff', spectral:'F3 V+A3 V',  distLy:77,   note:'α² Lib, 宽双星(231″) ★'  },
    { id:'zubeneschamali',name:'氐宿四',x:0.66, y:0.28, mag:2.61, color:'#bbffbb', spectral:'B8 V',       distLy:185,  note:'β Lib, 传闻唯一绿星 ★'  },

    // ── 天平盘（下方两星）──
    { id:'zubenelakrab', name:'氐宿三',x:0.48, y:0.54, mag:3.91, color:'#ffdd88', spectral:'K0 III',     distLy:152,  note:'γ Lib, 橙巨星'           },
    { id:'zubenelakribi',name:'氐宿增一',x:0.40, y:0.60, mag:4.91, color:'#ccddff', spectral:'B9.5 V',    distLy:356,  note:'δ Lib, 食双星'          },

    // ── 横梁中部 ──
    { id:'brachium',   name:'折威七',  x:0.48, y:0.34, mag:3.29, color:'#ffbb66', spectral:'M3 III',     distLy:288,  note:'σ Lib, 红巨星'            },
    { id:'epsilon_lib',name:'',         x:0.52, y:0.26, mag:4.92, color:'#eecc88', spectral:'F4 V',       distLy:106,  note:'ε Lib'                    },

    // ── 支柱/侧边 ──
    { id:'upsilon_lib',name:'',         x:0.38, y:0.42, mag:3.60, color:'#ffdd88', spectral:'K3 III',     distLy:195,  note:'υ Lib'                    },
    { id:'tau_lib',    name:'',         x:0.34, y:0.48, mag:3.66, color:'#bbddff', spectral:'B2.5 V',     distLy:445,  note:'τ Lib'                    },

    // ── 装饰 ──
    { id:'theta_lib',  name:'',         x:0.30, y:0.40, mag:4.13, color:'#ffdd88', spectral:'K0 III',     distLy:163,  note:'θ Lib'                    },
    { id:'iota_lib',   name:'',         x:0.46, y:0.44, mag:4.54, color:'#ccddff', spectral:'B9 V',       distLy:377,  note:'ι Lib'                    },
    { id:'eta_lib',    name:'',         x:0.56, y:0.40, mag:5.41, color:'#eecc88', spectral:'F2 V',       distLy:147,  note:'η Lib'                    },
    { id:'kappa_lib',  name:'',         x:0.60, y:0.32, mag:4.75, color:'#ffdd88', spectral:'K5 III',     distLy:310,  note:'κ Lib'                    },

    // ── 横梁外侧 ──
    { id:'alpha1_lib', name:'氐宿增七',x:0.26, y:0.30, mag:5.15, color:'#eecc88', spectral:'F4 V',       distLy:77,   note:'α¹ Lib'                  },
    { id:'mu_lib',     name:'',         x:0.22, y:0.36, mag:5.32, color:'#ccddff', spectral:'A1 V',       distLy:235,  note:'μ Lib'                    },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 横梁
    ['zubenelgenubi', 'epsilon_lib'],
    ['epsilon_lib', 'kappa_lib'],
    ['kappa_lib', 'zubeneschamali'],

    // 左盘
    ['zubenelgenubi', 'alpha1_lib'],
    ['zubenelgenubi', 'theta_lib'],
    ['theta_lib', 'tau_lib'],
    ['tau_lib', 'zubenelakribi'],

    // 右盘
    ['zubeneschamali', 'eta_lib'],
    ['eta_lib', 'brachium'],
    ['brachium', 'zubenelakrab'],

    // 横梁连接盘
    ['epsilon_lib', 'upsilon_lib'],
    ['kappa_lib', 'iota_lib'],
    ['upsilon_lib', 'iota_lib'],
    ['upsilon_lib', 'zubenelakribi'],
    ['iota_lib', 'zubenelakrab'],
    ['theta_lib', 'mu_lib'],

    // 盘之间
    ['zubenelakrab', 'zubenelakribi'],
    ['brachium', 'upsilon_lib'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 天秤座无显著弥散星云
   *  仅放置极淡光晕
   * ═══════════════════════════════════════════ */
  nebulae: [
    { x:0.46, y:0.36, r:0.18, color:'#331122', opacity:0.08, type:'diffuse', falloff:4.0, name:'星际尘埃'      },
    { x:0.46, y:0.36, r:0.25, color:'#221122', opacity:0.04, type:'diffuse', falloff:5.5, name:'远区弥漫'     },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体 — NGC 5897 球状星团
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'ngc5897', name:'NGC 5897',     x:0.54, y:0.46, mag:8.5,  type:'globular', size:0.035, color:'#ffdd88', note:'球状星团, 40100 ly, 松散结构' },
    { id:'ngc5792', name:'NGC 5792',     x:0.80, y:0.32, mag:11.6, type:'galaxy',    size:0.022, color:'#ddccff', note:'SBb 棒旋星系'                  },
  ],

  fieldStars: {
    count: 240,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [255,215,185], [210,200,255], [185,205,225],
      [255,230,210]
    ],
    densityBias: [
      { x:0.46, y:0.38, r:0.20, weight:1.5 },
    ]
  },
};

if (typeof window !== 'undefined') {
  window.LIBRA = LIBRA;
}
