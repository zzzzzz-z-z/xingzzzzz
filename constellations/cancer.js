/* ─── 巨蟹座 Cancer — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / Messier Catalog
 * 坐标：中心 RA 8h 40m, Dec +20°（春季北天星座）
 *
 * 结构：
 *   巨蟹座是黄道最暗淡的星座（最亮星仅 3.5 等）
 *   主体呈倒 Y 形：Acubens(α) 为中心钳状
 *   但它的亮点不在恒星，而在深空天体！
 *   鬼宿星团 M44（蜂巢星团/Beehive Cluster）是整个星座的核心景观
 *   肉眼可见的疏散星团，伽利略最早用望远镜观测到
 *   M67 是已知最古老的疏散星团之一（40亿年）
 *
 * 巨蟹座面积第31位
 */

const CANCER = {
  id: 'cancer',
  name: '巨蟹座',
  nameEn: 'Cancer',
  symbol: '♋',
  dateRange: '6/22 — 7/22',
  element: '水象',
  rulingPlanet: '月亮',
  colorTheme: '#ce93d8',
  colorAccent: '#ffccdd',
  colorNebula1: '#cc99dd',
  colorNebula2: '#9988dd',
  colorDust:   '#221133',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星 — 整体偏暗，最亮约 3.5 等
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 身体核心（倒 Y 形）──
    { id:'acubens',    name:'柳宿增三',x:0.48, y:0.44, mag:4.26, color:'#ffffff', spectral:'A5m',       distLy:174,  note:'α Cnc, 双星 11″'       },
    { id:'tarf',       name:'柳宿增十',x:0.44, y:0.30, mag:3.54, color:'#ffcc66', spectral:'K4 III',     distLy:290,  note:'β Cnc, 最亮星'          },
    { id:'ase_borealis',name:'鬼宿三', x:0.32, y:0.22, mag:3.94, color:'#ccddff', spectral:'A1 V',       distLy:158,  note:'γ Cnc, Asellus Borealis' },
    { id:'ase_australis',name:'鬼宿四',x:0.36, y:0.16, mag:3.96, color:'#ffdd88', spectral:'K0 III',     distLy:136,  note:'δ Cnc, Asellus Australis' },

    // ── 蟹钳及延伸 ──
    { id:'meleph',     name:'',         x:0.56, y:0.28, mag:4.67, color:'#bbddff', spectral:'A3 V',       distLy:548,  note:'ε Cnc, 分光双星'       },
    { id:'tegmine',    name:'水位三',   x:0.52, y:0.38, mag:5.00, color:'#eecc88', spectral:'G8 V',       distLy:83,   note:'ζ Cnc, 多星系统'       },
    { id:'eta_cnc',    name:'鬼宿二',   x:0.42, y:0.20, mag:5.33, color:'#ffdd88', spectral:'K3 III',     distLy:312,  note:'η Cnc'                   },
    { id:'theta_cnc',  name:'',         x:0.54, y:0.20, mag:5.33, color:'#ffdd88', spectral:'K5 III',     distLy:460,  note:'θ Cnc'                  },
    { id:'iota_cnc_a', name:'',         x:0.54, y:0.44, mag:4.03, color:'#ffdd88', spectral:'G8 III',     distLy:330,  note:'ι Cnc A'                },
    { id:'iota_cnc_b', name:'',         x:0.56, y:0.45, mag:6.58, color:'#ccddff', spectral:'A2 V',       distLy:330,  note:'ι Cnc B'                },
    { id:'mu_cnc',     name:'',         x:0.44, y:0.52, mag:5.30, color:'#ffdd88', spectral:'G1 V',       distLy:76,   note:'μ Cnc, 类日恒星'       },
    
    // ── 点缀 ──
    { id:'xi_cnc',     name:'',         x:0.60, y:0.34, mag:5.16, color:'#ffdd88', spectral:'K0 III',     distLy:396,  note:'ξ Cnc'                  },
    { id:'kappa_cnc',  name:'',         x:0.50, y:0.50, mag:5.23, color:'#bbddff', spectral:'B8 III',     distLy:484,  note:'κ Cnc, α2 CVn 变星'    },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 上半身
    ['tarf', 'acubens'],
    ['tarf', 'ase_borealis'],
    ['ase_borealis', 'ase_australis'],
    ['tarf', 'tegmine'],
    ['acubens', 'tegmine'],

    // 钳子
    ['tarf', 'meleph'],
    ['tarf', 'theta_cnc'],
    ['ase_australis', 'eta_cnc'],
    ['eta_cnc', 'theta_cnc'],
    ['meleph', 'xi_cnc'],

    // 下半身
    ['acubens', 'iota_cnc_a'],
    ['iota_cnc_a', 'iota_cnc_b'],
    ['acubens', 'kappa_cnc'],
    ['acubens', 'mu_cnc'],
    ['kappa_cnc', 'mu_cnc'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — M44 鬼宿星团（蜂巢星团）居核心地位
   *  M44 是肉眼可见疏散星团，含约 1000 颗星
   * ═══════════════════════════════════════════ */
  nebulae: [
    // M44 鬼宿星团 光晕（γ 和 δ 之间）
    { x:0.34, y:0.20, r:0.10, color:'#eeddff', opacity:0.38, type:'reflection', falloff:2.0, name:'M44 鬼宿星团'           },
    { x:0.34, y:0.20, r:0.14, color:'#ccbbff', opacity:0.24, type:'reflection', falloff:3.0, name:'M44 外晕'               },
    { x:0.35, y:0.19, r:0.07, color:'#ffffff', opacity:0.30, type:'reflection', falloff:1.8, name:'M44 核心'               },

    // M67 疏散星团（最古老之一，40 亿年）
    { x:0.50, y:0.62, r:0.06, color:'#ffdd99', opacity:0.28, type:'reflection', falloff:2.2, name:'M67 古疏散星团'        },
    { x:0.50, y:0.62, r:0.09, color:'#ddbb88', opacity:0.16, type:'reflection', falloff:3.5, name:'M67 外晕'               },

    // 弥散
    { x:0.42, y:0.34, r:0.32, color:'#221133', opacity:0.06, type:'diffuse',    falloff:5.0, name:'全星座弥散'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m44',     name:'M44',          x:0.34, y:0.20, mag:3.7,  type:'open',     size:0.09, color:'#ffddff', note:'鬼宿星团/蜂巢星团, 577 ly'       },
    { id:'m67',     name:'M67',          x:0.50, y:0.62, mag:6.1,  type:'open',     size:0.05, color:'#ffcc88', note:'最古疏散星团, 40亿年, 2700 ly' },
    { id:'ngc2775', name:'NGC 2775',     x:0.60, y:0.28, mag:10.4, type:'galaxy',   size:0.03, color:'#ddccff', note:'SA(r)ab 旋涡星系'                },
  ],

  fieldStars: {
    count: 280,
    colors: [
      [255,245,220], [230,215,255], [200,210,240],
      [240,210,200], [210,200,255], [180,200,220],
      [255,220,240]
    ],
    densityBias: [
      { x:0.34, y:0.20, r:0.14, weight:3.5 },  // M44 区极高密度
      { x:0.50, y:0.62, r:0.08, weight:2.2 },  // M67 区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.CANCER = CANCER;
}
