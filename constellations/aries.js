/* ─── 白羊座 Aries — 详细星座数据 ───────────────
 *
 * 数据来源：IAU Constellation Guide / Stellarium / Wikipedia
 * 坐标：中心 RA 2h 41m, Dec +20°（北天秋季星座）
 *
 * 结构：
 *   头部弯曲：Hamal(α) → Sheratan(β) → Mesarthim(γ) — 三颗星构成弯角
 *   身体延伸：Bharani(41 Ari) 标记身体下端
 *   它是黄道第一宫，面积较小但辨识度高
 *
 * 白羊座面积第39（共88），无显著星云，有少量星系
 */

const ARIES = {
  id: 'aries',
  name: '白羊座',
  nameEn: 'Aries',
  symbol: '♈',
  dateRange: '3/21 — 4/19',
  element: '火象',
  rulingPlanet: '火星',
  colorTheme: '#ef5350',
  colorAccent: '#ff8a65',
  colorNebula1: '#ff6644',
  colorNebula2: '#cc4422',
  colorDust:   '#331111',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  Hamal 是唯一亮于 2 等的星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 头部弯角（左上区域）──
    { id:'hamal',      name:'娄宿三',  x:0.38, y:0.22, mag:2.01, color:'#ffcc66', spectral:'K2 III',     distLy:66,   note:'α Ari, 橙巨星 ★' },
    { id:'sheratan',   name:'娄宿一',  x:0.44, y:0.30, mag:2.64, color:'#ffffff', spectral:'A5 V',        distLy:59,   note:'β Ari, 分光双星' },
    { id:'mesarthim',  name:'娄宿二',  x:0.50, y:0.24, mag:3.88, color:'#ccddff', spectral:'A2 IV+B9 V',  distLy:164,  note:'γ Ari, 双星(7.8″)' },

    // ── 身体延伸 ──
    { id:'bharani',    name:'胃宿三',  x:0.46, y:0.44, mag:3.61, color:'#bbccff', spectral:'B8 V',        distLy:160,  note:'41 Ari, 蓝白主序' },
    { id:'delta_ari',  name:'天阴四',  x:0.50, y:0.52, mag:4.35, color:'#ffdd88', spectral:'K2 III',      distLy:168,  note:'δ Ari, 橙巨星'    },
    { id:'epsilon_ari',name:'天阿',    x:0.54, y:0.38, mag:4.63, color:'#ffffff', spectral:'A2 IV',       distLy:340,  note:'ε Ari, 双星'      },

    // ── 羊角延伸点 ──
    { id:'zeta_ari',   name:'天阴三',  x:0.30, y:0.18, mag:4.87, color:'#ccddff', spectral:'A1 V',        distLy:340,  note:'ζ Ari'            },
    { id:'eta_ari',    name:'天阴二',  x:0.34, y:0.14, mag:5.23, color:'#eecc88', spectral:'F5 V',        distLy:98,   note:'η Ari'            },
    { id:'iota_ari',   name:'胃宿一',  x:0.56, y:0.44, mag:5.12, color:'#ddccff', spectral:'K1 III',      distLy:660,  note:'ι Ari'            },

    // ── 亮星扩展 ──
    { id:'lambda_ari', name:'',         x:0.28, y:0.28, mag:4.79, color:'#eecc88', spectral:'F0 V',       distLy:133,  note:'λ Ari'            },
    { id:'rho3_ari',   name:'',         x:0.60, y:0.30, mag:5.63, color:'#eecc88', spectral:'F6 V',       distLy:115,  note:'ρ³ Ari'          },
    { id:'mu_ari',     name:'',         x:0.52, y:0.20, mag:5.74, color:'#ccddff', spectral:'A0 V',       distLy:340,  note:'μ Ari'            },
    { id:'xi_ari',     name:'',         x:0.58, y:0.16, mag:5.48, color:'#ffddbb', spectral:'F7 V',       distLy:126,  note:'ξ Ari'            },
  ],

  /* ═══════════════════════════════════════════
   *  连线 — 形成双角弯曲形状
   * ═══════════════════════════════════════════ */
  lines: [
    // 左角 → 头中心
    ['zeta_ari', 'eta_ari'],
    ['eta_ari', 'hamal'],
    ['mesarthim', 'hamal'],
    // 右角
    ['sheratan', 'hamal'],
    ['sheratan', 'mesarthim'],
    // 头 → 身体
    ['hamal', 'bharani'],
    ['mesarthim', 'epsilon_ari'],
    ['epsilon_ari', 'bharani'],
    ['bharani', 'delta_ari'],
    ['bharani', 'iota_ari'],
    // 散落
    ['sheratan', 'mu_ari'],
    ['mesarthim', 'mu_ari'],
    ['rho3_ari', 'epsilon_ari'],
    ['lambda_ari', 'hamal'],
    ['xi_ari', 'mu_ari'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 白羊座无显著弥散星云
   *  仅放置极淡的面纱光晕模拟暗弱 ISM
   * ═══════════════════════════════════════════ */
  nebulae: [
    { x:0.42, y:0.32, r:0.16, color:'#331111', opacity:0.10, type:'diffuse', falloff:3.0, name:'星际尘埃薄层' },
    { x:0.44, y:0.28, r:0.20, color:'#221111', opacity:0.06, type:'diffuse', falloff:4.0, name:'远区弥漫' },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体 — 少量星系
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'ngc772',  name:'NGC 772',  x:0.52, y:0.18, mag:11.1, type:'galaxy',  size:0.04, color:'#ccddff', note:'SA(s)b 旋涡星系, 1.3亿 ly' },
    { id:'ngc877',  name:'NGC 877',  x:0.62, y:0.20, mag:11.8, type:'galaxy',  size:0.025, color:'#ddccff', note:'SAB(rs)bc 星系'          },
  ],

  fieldStars: {
    count: 220,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [240,210,200], [210,200,255], [180,200,220],
      [255,230,210]
    ],
    densityBias: [
      { x:0.42, y:0.30, r:0.22, weight:1.8 },
    ]
  },
};

if (typeof window !== 'undefined') {
  window.ARIES = ARIES;
}
