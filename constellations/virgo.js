/* ─── 处女座 Virgo — 详细星座数据 ───────────────
 *
 * 数据来源：IAU / Stellarium / Messier Catalog / Virgo Cluster Survey
 * 坐标：中心 RA 13h 0m, Dec 0°（春夏季天赤道附近）
 *
 * 结构：
 *   黄道第二大星座（面积第2位，仅次于长蛇座）
 *   主体 Y 形：Spica(α, 角宿一) 是东方最亮星中的一颗（0.98 等）
 *   上半身：Vindemiatrix(ε) + Heze(ζ) + Porrima(γ) + Minelauva(δ)
 *   Spica 为麦穗标记
 *
 * 深空天体极其丰富：室女座星系团（Virgo Cluster）包含超过 2000 个星系！
 *   M87 巨椭圆星系 — 第一张黑洞照片拍摄目标
 *   M49, M58, M59, M60, M61, M84, M86, M89, M90…
 *   这是本星系群之外最大的星系聚集区
 *
 * 处女座面积第2位
 */

const VIRGO = {
  id: 'virgo',
  name: '处女座',
  nameEn: 'Virgo',
  symbol: '♍',
  dateRange: '8/23 — 9/22',
  element: '土象',
  rulingPlanet: '水星',
  colorTheme: '#a5d6a7',
  colorAccent: '#ffcc88',
  colorNebula1: '#88ccaa',
  colorNebula2: '#6688cc',
  colorDust:   '#112211',

  texSize: 512,

  /* ═══════════════════════════════════════════
   *  主要恒星
   *  Spica 是除太阳外全天第 16 亮星
   * ═══════════════════════════════════════════ */
  stars: [
    // ── 主星 Spica — 麦穗 ──
    { id:'spica',      name:'角宿一',  x:0.64, y:0.72, mag:0.98, color:'#aaccff', spectral:'B1 III-IV+B2 V',distLy:250,note:'α Vir, 双星(0.12″) ★ 麦穗'     },

    // ── 上半身（头部/躯干）──
    { id:'vindemiatrix',name:'太微左垣二',x:0.58, y:0.24, mag:2.83, color:'#ffdd88', spectral:'G8 III',   distLy:102,  note:'ε Vir, 葡萄收获者'           },
    { id:'porrima',    name:'太微左垣三',x:0.48, y:0.32, mag:2.74, color:'#eecc88', spectral:'F0 V+F0 V', distLy:38,   note:'γ Vir, 双星(3.8″) 最著名的视觉双星之一'},
    { id:'heze',       name:'角宿二',  x:0.52, y:0.48, mag:3.38, color:'#ccddff', spectral:'A3 V',       distLy:75,   note:'ζ Vir, Heze'                 },
    { id:'minelauva',  name:'亢宿四',  x:0.44, y:0.56, mag:3.39, color:'#ffbb66', spectral:'M3 III',     distLy:198,  note:'δ Vir, 红巨星'               },
    { id:'zaniah',     name:'太微左垣一',x:0.40, y:0.40, mag:3.89, color:'#eecc88', spectral:'F2 V',      distLy:265,  note:'η Vir, 三星系统'             },

    // ── 身上 ──
    { id:'auva',       name:'亢宿一',  x:0.54, y:0.56, mag:4.08, color:'#ccddff', spectral:'B9 V',       distLy:300,  note:'δ Vir 北邻'                 },
    { id:'syrma',      name:'亢宿二',  x:0.50, y:0.66, mag:4.07, color:'#eecc88', spectral:'F2 V',       distLy:62,   note:'ι Vir, Syrma'              },
    { id:'khambalia',  name:'亢宿三',  x:0.58, y:0.62, mag:4.54, color:'#ccddff', spectral:'A1 V',       distLy:172,  note:'λ Vir'                      },

    // ── 手臂 ──
    { id:'theta_vir',  name:'',         x:0.40, y:0.22, mag:4.38, color:'#ccddff', spectral:'A1 V',       distLy:415,  note:'θ Vir'                      },
    { id:'nu_vir',     name:'',         x:0.38, y:0.28, mag:4.04, color:'#ffbb66', spectral:'M1 III',     distLy:313,  note:'ν Vir'                      },

    // ── 腰带/裙子 — 构成 M 群星聚集 ──
    { id:'omicron_vir',name:'',         x:0.34, y:0.46, mag:4.12, color:'#ffdd88', spectral:'G8 III',     distLy:171,  note:'ο Vir'                      },
    { id:'tau_vir',    name:'',         x:0.46, y:0.46, mag:4.26, color:'#ccddff', spectral:'A3 V',       distLy:218,  note:'τ Vir'                      },
    
    // ── 脚下 ──
    { id:'mu_vir',     name:'亢宿增五',x:0.50, y:0.78, mag:3.87, color:'#eecc88', spectral:'F2 V',       distLy:61,   note:'μ Vir, Rijl al Awwa'        },
    { id:'109_vir',    name:'',         x:0.56, y:0.82, mag:3.73, color:'#ffffff', spectral:'A0 V',       distLy:134,  note:'109 Vir'                    },
  ],

  /* ═══════════════════════════════════════════
   *  连线
   * ═══════════════════════════════════════════ */
  lines: [
    // 头部
    ['vindemiatrix', 'theta_vir'],
    ['theta_vir', 'nu_vir'],
    ['nu_vir', 'porrima'],
    ['porrima', 'vindemiatrix'],

    // 身体
    ['porrima', 'zaniah'],
    ['porrima', 'heze'],
    ['heze', 'auva'],
    ['heze', 'syrma'],
    ['syrma', 'mu_vir'],
    ['mu_vir', '109_vir'],

    // 手臂 → Spica
    ['heze', 'khambalia'],
    ['khambalia', 'spica'],
    ['auva', 'spica'],

    // 右侧
    ['zaniah', 'minelauva'],
    ['minelauva', 'mu_vir'],
    ['syrma', 'minelauva'],

    // 横腰
    ['zaniah', 'omicron_vir'],
    ['heze', 'tau_vir'],
    ['tau_vir', 'porrima'],

    // 底部连线
    ['spica', '109_vir'],
  ],
  // 修正 nosv_connector
  _connector_fix: null,

  /* ═══════════════════════════════════════════
   *  星云 — 室女座星系团！
   *  不要传统弥散星云，而是用大面积、多层次的
   *  发光区域模拟数千个星系的集体光晕
   *  星系团核心位于 RA 12h 27m, Dec +12° 附近
   * ═══════════════════════════════════════════ */
  nebulae: [
    // M87 巨椭圆星系（Vir A, 黑洞照片来源）
    { x:0.42, y:0.22, r:0.04, color:'#eeddcc', opacity:0.38, type:'emission',   falloff:1.8, name:'M87 巨椭圆星系 (Vir A)'   },
    { x:0.42, y:0.22, r:0.07, color:'#ccbbaa', opacity:0.22, type:'emission',   falloff:2.8, name:'M87 射流区'                },

    // 马卡良星系链（Markarian's Chain: M84, M86, NGC 4438 等）
    { x:0.40, y:0.26, r:0.08, color:'#ddeeff', opacity:0.30, type:'reflection', falloff:2.5, name:'马卡良星系链'            },
    { x:0.40, y:0.26, r:0.12, color:'#ccddee', opacity:0.18, type:'reflection', falloff:3.5, name:'星系链外晕'              },

    // 室女座星系团核心区（超大弥散区域）
    { x:0.44, y:0.28, r:0.18, color:'#aaccdd', opacity:0.15, type:'reflection', falloff:4.0, name:'室女座星系团核心'        },
    { x:0.44, y:0.28, r:0.26, color:'#88aacc', opacity:0.08, type:'reflection', falloff:5.5, name:'星系团大尺度光晕'        },

    // M49/M61 区
    { x:0.46, y:0.40, r:0.06, color:'#ddeeff', opacity:0.18, type:'reflection', falloff:2.2, name:'M49/M61 星系区'          },

    // 全区弥散星系光
    { x:0.44, y:0.38, r:0.40, color:'#112233', opacity:0.06, type:'diffuse',    falloff:6.0, name:'室女星系团弥散光'        },
  ],

  /* ═══════════════════════════════════════════
   *  深空天体 — 室女座星系团最著名成员
   * ═══════════════════════════════════════════ */
  deepSky: [
    { id:'m87',     name:'M87',          x:0.42, y:0.22, mag:8.6,  type:'galaxy',  size:0.035, color:'#ddccaa', note:'巨椭圆星系, 黑洞照片, 5340 万 ly'     },
    { id:'m49',     name:'M49',          x:0.44, y:0.30, mag:8.4,  type:'galaxy',  size:0.03,  color:'#ccddff', note:'室女团最亮椭圆星系, 5590 万 ly'       },
    { id:'m84',     name:'M84',          x:0.40, y:0.24, mag:9.1,  type:'galaxy',  size:0.022, color:'#ddccff', note:'透镜星系, 马卡良链'                     },
    { id:'m86',     name:'M86',          x:0.40, y:0.26, mag:8.9,  type:'galaxy',  size:0.025, color:'#ddeeff', note:'E3 椭圆, 马卡良链'                       },
    { id:'m58',     name:'M58',          x:0.46, y:0.26, mag:9.6,  type:'galaxy',  size:0.02,  color:'#ccddff', note:'SBc 棒旋星系'                            },
    { id:'m61',     name:'M61',          x:0.52, y:0.40, mag:9.6,  type:'galaxy',  size:0.025, color:'#ddccff', note:'SABbc 旋涡, 超新星工厂'                  },
  ],

  fieldStars: {
    count: 380,
    colors: [
      [255,245,220], [220,230,255], [200,210,240],
      [240,210,200], [210,205,255], [185,205,225],
      [255,230,200], [200,225,255]
    ],
    densityBias: [
      { x:0.44, y:0.28, r:0.24, weight:4.0 },  // 室女星系团核心 — 极高密度！
      { x:0.44, y:0.22, r:0.14, weight:3.0 },  // M87 附近
      { x:0.52, y:0.40, r:0.10, weight:2.0 },  // M61 附近
    ]
  },
};

if (typeof window !== 'undefined') {
  window.VIRGO = VIRGO;
}
