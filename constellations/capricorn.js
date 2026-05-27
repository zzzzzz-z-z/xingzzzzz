/* ─── 摩羯座 Capricornus — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium
 * 坐标：中心 RA 21h 0m, Dec -20°（秋季南天低空）
 *
 * 结构：
 *   黄道最暗淡的星座之一，但形状独特——海山羊
 *   头三角：Algedi(α²) + Dabih(β) + Nashira(γ)
 *   弯曲身体：Deneb Algedi(δ) → Omega(ω) → Psi(ψ) → 尾部
 *   整体呈倒 V 或船形，面积紧凑但辨识度尚可
 *
 * 深空：M30 球状星团、一些暗弱星系
 */

const CAPRICORNUS = {
  id: 'capricorn',
  name: '摩羯座',
  nameEn: 'Capricornus',
  symbol: '♑',
  dateRange: '12/22 — 1/19',
  element: '土象',
  rulingPlanet: '土星',
  colorTheme: '#90a4ae',
  colorAccent: '#ccddee',
  colorNebula1: '#88aacc',
  colorNebula2: '#667788',
  colorDust:   '#112222',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  δ Cap 是著名的食双星（2.81-3.05 等变化）
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 头部三角 ──
    { id:'algedi',     name:'牛宿二',  x:0.26, y:0.24, mag:3.58, color:'#ffdd88', spectral:'G8 III',    distLy:109,  note:'α² Cap, 光学双星'         },
    { id:'dabih',      name:'牛宿一',  x:0.44, y:0.22, mag:3.05, color:'#eecc88', spectral:'F8 V+A0 V', distLy:328,  note:'β Cap, 多星系统'           },
    { id:'nashira',    name:'垒壁阵三',x:0.50, y:0.38, mag:3.69, color:'#eecc88', spectral:'F2 V',      distLy:139,  note:'γ Cap'                     },

    // ── 弯曲身体 ──
    { id:'deneb_algedi',name:'垒壁阵四',x:0.56, y:0.54, mag:2.85, color:'#ccddff', spectral:'A7 III',   distLy:39,   note:'δ Cap, 食双星(1.02d) ★'   },
    { id:'omega_cap',  name:'',         x:0.62, y:0.56, mag:4.12, color:'#ffbb66', spectral:'M0 III',    distLy:628,  note:'ω Cap'                    },
    { id:'psi_cap',    name:'',         x:0.64, y:0.46, mag:4.13, color:'#eecc88', spectral:'F5 V',      distLy:48,   note:'ψ Cap'                    },
    { id:'zeta_cap',   name:'燕',       x:0.60, y:0.66, mag:3.77, color:'#ffdd88', spectral:'G4 III',    distLy:398,  note:'ζ Cap'                    },

    // ── 身体连接 ──
    { id:'theta_cap',  name:'秦',       x:0.38, y:0.42, mag:4.08, color:'#ccddff', spectral:'A1 V',      distLy:162,  note:'θ Cap'                    },
    { id:'iota_cap',   name:'',         x:0.42, y:0.48, mag:4.28, color:'#ffdd88', spectral:'G8 III',    distLy:215,  note:'ι Cap'                    },
    { id:'epsilon_cap',name:'',         x:0.34, y:0.38, mag:4.55, color:'#ccddff', spectral:'B2.5 V',    distLy:1060, note:'ε Cap'                    },

    // ── 角部 ──
    { id:'nu_cap',     name:'',         x:0.30, y:0.20, mag:4.75, color:'#ccddff', spectral:'B9 V',      distLy:272,  note:'ν Cap'                    },
    { id:'rho_cap',    name:'',         x:0.30, y:0.14, mag:4.77, color:'#eecc88', spectral:'F2 V',      distLy:99,   note:'ρ Cap'                    },

    // ── 尾鳍 ──
    { id:'eta_cap',    name:'',         x:0.48, y:0.56, mag:4.82, color:'#ccddff', spectral:'A5 V',      distLy:158,  note:'η Cap'                    },
    { id:'kappa_cap',  name:'',         x:0.46, y:0.64, mag:4.72, color:'#ffdd88', spectral:'G8 III',    distLy:294,  note:'κ Cap'                    },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 头角
    ['nu_cap', 'rho_cap'],
    ['nu_cap', 'algedi'],
    ['algedi', 'dabih'],

    // 头三角
    ['dabih', 'nashira'],
    ['algedi', 'nashira'],

    // 身体弯曲
    ['nashira', 'deneb_algedi'],
    ['dabih', 'theta_cap'],
    ['theta_cap', 'iota_cap'],
    ['iota_cap', 'deneb_algedi'],
    ['nashira', 'theta_cap'],

    // 尾
    ['deneb_algedi', 'omega_cap'],
    ['omega_cap', 'zeta_cap'],
    ['deneb_algedi', 'psi_cap'],
    ['psi_cap', 'omega_cap'],

    // 尾鳍
    ['deneb_algedi', 'eta_cap'],
    ['iota_cap', 'kappa_cap'],
    ['kappa_cap', 'eta_cap'],

    // 散落
    ['algedi', 'epsilon_cap'],
    ['epsilon_cap', 'theta_cap'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 摩羯座无显著发射星云
   *  仅放置极淡光晕
   * ═══════════════════════════════════════════ */
  nebulae: [
    { x:0.50, y:0.40, r:0.20, color:'#223344', opacity:0.08, type:'diffuse', falloff:4.0, name:'星际弥散'      },
    { x:0.50, y:0.40, r:0.28, color:'#112233', opacity:0.04, type:'diffuse', falloff:5.5, name:'远区弥漫'      },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体 — M30 球状星团
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m30',     name:'M30',          x:0.70, y:0.64, mag:7.2,  type:'globular', size:0.03, color:'#ffdd88', note:'球状星团, 27100 ly, 逆行轨道' },
    { id:'ngc6907', name:'NGC 6907',     x:0.80, y:0.28, mag:11.3, type:'galaxy',    size:0.022,color:'#ddccff', note:'SBbc 棒旋星系, 1.2 亿 ly'     },
  ],

  fieldStars: {
    count: 230,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [240,215,200], [210,205,255], [185,205,225],
      [255,230,210]
    ],
    densityBias: [
      { x:0.50, y:0.42, r:0.18, weight:1.5 },
    ]
  },
};

if (typeof window !== 'undefined') {
  window.CAPRICORNUS = CAPRICORNUS;
}
