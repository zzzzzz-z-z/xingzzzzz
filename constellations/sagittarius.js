/* ─── 射手座 Sagittarius — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / Messier Catalog / APOD
 * 坐标：中心 RA 19h 0m, Dec -25°（夏夜南天低空）
 *
 * 结构：
 *   著名的茶壶星群（Teapot Asterism）是辨识关键
 *   壶盖：Kaus Borealis(λ)
 *   壶嘴：Alnasl(γ)
 *   壶把：Nunki(σ) → Tau(τ) → Phi(φ)
 *   壶身：Kaus Media(δ) + Kaus Australis(ε) + Ascella(ζ)
 *
 * 深空天体极丰富！射手座含银河系中心方向
 *   礁湖星云 M8、三裂星云 M20、天鹅星云 M17（Omega）
 *   M22、M28 球状星团
 *   银河中心人马座 A*（Sgr A*）超大质量黑洞
 *   发射星云密集，造星活跃
 *
 * 射手座面积第15位
 */

const SAGITTARIUS = {
  id: 'sagittarius',
  name: '射手座',
  nameEn: 'Sagittarius',
  symbol: '♐',
  dateRange: '11/23 — 12/21',
  element: '火象',
  rulingPlanet: '木星',
  colorTheme: '#ff8a65',
  colorAccent: '#ffcc44',
  colorNebula1: '#ff6633',
  colorNebula2: '#ff4444',
  colorDust:   '#331111',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 茶壶盖 ──
    { id:'kaus_borealis',name:'斗宿二',x:0.34, y:0.18, mag:2.82, color:'#ffdd88', spectral:'K0 III',    distLy:78,   note:'λ Sgr, 壶盖'               },

    // ── 壶身菱形 ──
    { id:'kaus_media',   name:'箕宿二',x:0.48, y:0.36, mag:2.72, color:'#ffdd88', spectral:'K3 III',    distLy:306,  note:'δ Sgr, 壶身中'             },
    { id:'kaus_australis',name:'箕宿三',x:0.54, y:0.42, mag:1.79, color:'#ccddff', spectral:'B9.5 III', distLy:143,  note:'ε Sgr, 茶壶最亮 ★'        },
    { id:'ascella',      name:'斗宿六',x:0.56, y:0.30, mag:2.60, color:'#ccddff', spectral:'A2 IV',     distLy:89,   note:'ζ Sgr'                     },

    // ── 壶嘴 ──
    { id:'alnasl',       name:'箕宿一',x:0.64, y:0.44, mag:2.98, color:'#ffdd88', spectral:'K0 III',    distLy:96,   note:'γ Sgr, 壶嘴尖'           },

    // ── 壶把 ──
    { id:'nunki',        name:'斗宿四',x:0.28, y:0.44, mag:2.05, color:'#ccddff', spectral:'B2.5 V',    distLy:228,  note:'σ Sgr, 壶把起点 ★'        },
    { id:'tau_sgr',      name:'斗宿五',x:0.22, y:0.50, mag:3.32, color:'#ffdd88', spectral:'K1 III',    distLy:120,  note:'τ Sgr'                     },
    { id:'phi_sgr',      name:'斗宿一',x:0.18, y:0.44, mag:3.17, color:'#bbddff', spectral:'B8 III',    distLy:239,  note:'φ Sgr'                     },

    // ── 弓箭 ──
    { id:'eta_sgr',      name:'',        x:0.38, y:0.28, mag:3.10, color:'#ffbb66', spectral:'M3.5 III', distLy:149,  note:'η Sgr'                    },
    { id:'theta1_sgr',   name:'',        x:0.44, y:0.22, mag:4.37, color:'#ccddff', spectral:'B2.5 IV',  distLy:585,  note:'θ¹ Sgr'                  },

    // ── 点缀 ──
    { id:'rho1_sgr',     name:'',        x:0.52, y:0.50, mag:3.92, color:'#eecc88', spectral:'F0 III',   distLy:122,  note:'ρ¹ Sgr'                  },
    { id:'mu_sgr',       name:'',        x:0.44, y:0.50, mag:3.84, color:'#ccddff', spectral:'B8 III',   distLy:3776, note:'μ Sgr, 蓝超巨星'          },
    { id:'beta1_sgr',    name:'天渊二',  x:0.36, y:0.46, mag:3.96, color:'#ccddff', spectral:'B9 V',     distLy:378,  note:'β¹ Sgr, Arkab Prior'     },
    { id:'iota_sgr',     name:'',        x:0.46, y:0.28, mag:4.12, color:'#ffdd88', spectral:'K0 III',   distLy:189,  note:'ι Sgr'                    },

    // ── 银河中心附近 — Sgr A* 区域 ──
    { id:'sgrA_field',   name:'Sgr A*',  x:0.62, y:0.56, mag:99,   color:'#ffffff', spectral:'-',        distLy:26000,note:'银河中心超大质量黑洞'  },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 茶壶盖 → 壶身
    ['kaus_borealis', 'theta1_sgr'],
    ['theta1_sgr', 'iota_sgr'],
    ['iota_sgr', 'kaus_media'],

    // 壶身菱形
    ['kaus_borealis', 'ascella'],
    ['ascella', 'kaus_australis'],
    ['kaus_australis', 'kaus_media'],
    ['kaus_media', 'ascella'],

    // 壶嘴
    ['kaus_australis', 'alnasl'],

    // 壶把
    ['kaus_media', 'nunki'],
    ['nunki', 'tau_sgr'],
    ['tau_sgr', 'phi_sgr'],
    ['nunki', 'beta1_sgr'],
    ['beta1_sgr', 'kaus_media'],

    // 弓箭
    ['kaus_borealis', 'eta_sgr'],
    ['eta_sgr', 'nunki'],

    // 下方
    ['kaus_australis', 'rho1_sgr'],
    ['kaus_media', 'mu_sgr'],
    ['rho1_sgr', 'mu_sgr'],

    // 银河中心
    ['alnasl', 'sgrA_field'],
    ['rho1_sgr', 'sgrA_field'],
  ],

  /* ═══════════════════════════════════════════
   *  星云 — 银河中心方向的壮丽发射星云！
   *  人马座拥有全天最壮观的星云聚集区
   * ═══════════════════════════════════════════ */
  nebulae: [
    // M8 礁湖星云（大型发射星云 + 疏散星团 NGC 6530）
    { x:0.70, y:0.50, r:0.10, color:'#ff5533', opacity:0.45, type:'emission',   falloff:2.2, name:'M8 礁湖星云'              },
    { x:0.70, y:0.50, r:0.14, color:'#ff4422', opacity:0.28, type:'emission',   falloff:3.0, name:'M8 外晕'                  },
    { x:0.70, y:0.50, r:0.08, color:'#ff6644', opacity:0.35, type:'emission',   falloff:1.8, name:'M8 核心'                  },

    // M20 三裂星云（被暗尘带分隔为三瓣）
    { x:0.72, y:0.46, r:0.06, color:'#ff4422', opacity:0.38, type:'emission',   falloff:1.8, name:'M20 三裂星云'            },
    { x:0.72, y:0.46, r:0.03, color:'#4488ff', opacity:0.30, type:'reflection', falloff:1.5, name:'M20 反射瓣'              },

    // M17 天鹅星云（Omega / Swan / Horseshoe Nebula）
    { x:0.74, y:0.38, r:0.07, color:'#ff6644', opacity:0.40, type:'emission',   falloff:2.0, name:'M17 天鹅星云'            },
    { x:0.74, y:0.38, r:0.10, color:'#ff5533', opacity:0.24, type:'emission',   falloff:2.8, name:'M17 外晕'                },

    // M16 鹰状星云（创世之柱所在）
    { x:0.78, y:0.42, r:0.06, color:'#ff5533', opacity:0.32, type:'emission',   falloff:2.0, name:'M16 鹰状星云'            },

    // 银河系中心区域（Sgr A* 周围密集星云）
    { x:0.62, y:0.56, r:0.12, color:'#ff8844', opacity:0.30, type:'emission',   falloff:2.5, name:'银河中心星云复合体'      },
    { x:0.62, y:0.56, r:0.18, color:'#ff6633', opacity:0.16, type:'emission',   falloff:3.5, name:'银河中心外晕'            },

    // 大尺度银河面弥散光
    { x:0.60, y:0.40, r:0.30, color:'#441111', opacity:0.12, type:'diffuse',    falloff:4.0, name:'银河面弥散光'            },
    { x:0.60, y:0.40, r:0.45, color:'#220011', opacity:0.06, type:'diffuse',    falloff:5.5, name:'远区银河光'              },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m8',      name:'M8',           x:0.70, y:0.50, mag:6.0,  type:'nebula',   size:0.08, color:'#ff5533', note:'礁湖星云, 发射星云, 4100 ly'       },
    { id:'m20',     name:'M20',          x:0.72, y:0.46, mag:6.3,  type:'nebula',   size:0.05, color:'#ff4422', note:'三裂星云, 发射/反射/暗'           },
    { id:'m17',     name:'M17',          x:0.74, y:0.38, mag:6.0,  type:'nebula',   size:0.06, color:'#ff6644', note:'天鹅星云, 欧米伽星云'             },
    { id:'m22',     name:'M22',          x:0.60, y:0.34, mag:5.1,  type:'globular', size:0.05, color:'#ffdd88', note:'人马座大星团, 10600 ly'           },
    { id:'m28',     name:'M28',          x:0.56, y:0.36, mag:6.8,  type:'globular', size:0.03, color:'#ffcc66', note:'球状星团, 17900 ly'               },
    { id:'m16',     name:'M16',          x:0.78, y:0.42, mag:6.0,  type:'nebula',   size:0.05, color:'#ff5533', note:'鹰状星云, 创世之柱, 7000 ly'     },
  ],

  fieldStars: {
    count: 450,
    colors: [
      [255,245,220], [220,225,255], [200,210,240],
      [255,210,180], [210,200,255], [190,200,220],
      [255,220,190], [200,220,255], [255,200,170]
    ],
    densityBias: [
      { x:0.64, y:0.48, r:0.22, weight:5.0 },  // 银河中心 + M8/M20 极高密度
      { x:0.62, y:0.56, r:0.14, weight:4.0 },  // Sgr A* 区
      { x:0.50, y:0.36, r:0.18, weight:3.0 },  // M22 区
    ]
  },
};

if (typeof window !== 'undefined') {
  window.SAGITTARIUS = SAGITTARIUS;
}
