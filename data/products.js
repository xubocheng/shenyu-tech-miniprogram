/**
 * 深屿科技自研产品矩阵配置（结合 flolab.cn、WIZORA AI 科研家 28 页资料与 Floloo 智交所真实信息）
 */

const PRODUCTS = [
  {
    id: 'flolab',
    index: '01',
    name: 'FloLab · 万智源流',
    enName: 'FLOLAB · WIZORA AI RESEARCHER',
    productGroup: 'platform',
    categoryLabel: '网站与平台 · 一站式 AI 科研生态',
    linkType: 'miniprogram',
    linkBadge: '网站与平台',
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: 'https://flolab.cn',
    tagline: '嵌入 WPS 的一站式 AI 科研工作台，覆盖科研全生命周期 29+ 细分场景',
    summary:
      '深屿科技旗舰科研生态平台，整合「WIZORA AI 科研家」与「课题组智脑」，覆盖科研方案与成果、学术写作、论文润色与优化、投稿与返修、商业研究五大核心板块。无需在多工具间来回切换，直接产出可继续编辑的 Word 论文、国自然基金本子、SVG 矢量科研图与演示文稿。',
    accentColor: '#2868D9',
    accentTint: '#EDF3FC',
    heroGradient: 'linear-gradient(135deg, #0D1B35 0%, #19376B 60%, #2868D9 100%)',
    statusText: '已上线运营',
    coverImage: '/assets/visuals/prod-flolab.jpg',
    darkTheme: true,
    metrics: [
      { value: '29+', label: '科研全周期细分场景' },
      { value: '4,182', label: '4天汇聚硕博用户' },
      { value: '1,200+', label: '科研付费服务交付' }
    ],
    modules: [
      {
        name: '科研方案与成果',
        items: '国自然基金设计 · 实验设计 · AutoResearch（Idea 到 Paper）· 可编辑 SVG 科研绘图 · 组会与答辩 PPT'
      },
      {
        name: '学术写作与润色优化',
        items: '文献综述 · 研究性论文 · 毕业论文 · 学术润色 · 术语与格式规范 · AI 率优化与降重'
      },
      {
        name: '投稿返修与商业研究',
        items: '全文审阅批注 · Cover Letter / Highlights · 审稿回复全流程 · 全球管线分析 · 技术尽调 · 投研 PPT'
      }
    ],
    features: [
      {
        title: '原生融入 WPS，直接交付可编辑成稿',
        desc: '拒绝无法落地的对话碎片——基金申请书、多版本修订稿、EndNote 引用与 SVG 矢量科研图均直接返回当前文档，随时可二次修改。'
      },
      {
        title: 'AutoResearch：从 Idea 到 Paper 全链路引擎',
        desc: '输入研究想法，自动完成文献检索梳理、科学问题与贡献提炼、章节提纲搭建及可修订论文初稿生成，支持按需单章调用。'
      },
      {
        title: '严格证据边界，不代填未验证事实',
        desc: '在技术尽调与投研报告场景中，自动核对产品主张与测试材料，明确区分“现有证据”与“尚未证明的部分”，保留反面证据与风险提示。'
      }
    ],
    scenarios: [
      '国自然基金与省部级课题申报全周期筹备',
      'SCI 论文写作、润色、格式整理与审稿返修回复',
      '高校课题组文献管理与组会/答辩 PPT 制作',
      '生物医药管线分析、仪器竞品研究与硬科技技术尽调'
    ],
    ctaLabel: '打开 FloLab 小程序',
    secondaryCtaLabel: '复制官网地址'
  },
  {
    id: 'floloo',
    index: '02',
    name: 'Floloo · 智交所',
    enName: 'FLOLOO TECH & RESEARCH EXCHANGE',
    productGroup: 'miniapp',
    categoryLabel: '小游戏与小程序 · 科研技术交易与协作',
    linkType: 'miniprogram',
    linkBadge: '小游戏与小程序',
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: 'https://flolab.cn',
    tagline: '以 AI 需求澄清与清单化里程碑，重塑科研技术交易信任底座',
    summary:
      '深屿科技旗下科研技术交易与项目协作平台。直击科研与技术外包中“需求模糊、验收标准不一、容易扯皮”的行业痛点，通过 AI 介入需求澄清、自动生成清单化交付合同、里程碑验收节点全程可视化，将一次性撮合升级为标准化交付基础设施。',
    accentColor: '#1F6E78',
    accentTint: '#E9F4F5',
    heroGradient: 'linear-gradient(135deg, #0D2228 0%, #16444D 60%, #1F6E78 100%)',
    statusText: '微信小程序直达',
    coverImage: '/assets/visuals/prod-floloo.jpg',
    darkTheme: false,
    metrics: [
      { value: 'AI 澄清', label: '模糊需求结构化拆解' },
      { value: '清单合同', label: '交付边界清晰无扯皮' },
      { value: '节点验收', label: '里程碑进度全程透明' }
    ],
    modules: [
      {
        name: 'AI 智能需求澄清',
        items: '引导需求方明确输入数据、技术指标、交付物格式与时间红线，避免口头沟通偏差'
      },
      {
        name: '清单化标准合同',
        items: '将抽象合作拆解为可逐项核对的模块与交付清单，双方权责对等透明'
      },
      {
        name: '里程碑可视化协作',
        items: '按阶段拆解付款与验收节点，每一步成果留痕可追溯，大幅降低合作信任成本'
      }
    ],
    features: [
      {
        title: '从“盲盒式外包”到“清单化透明交付”',
        desc: '在项目启动前即锁定核心交付物清单与验收标准，彻底告别沟通反复、需求蔓延与交付争议。'
      },
      {
        title: '精准匹配顶尖高校与产业技术专家',
        desc: '依托深屿科技汇聚的浙大等高校硕博与产业工程师网络，让科研计算、算法开发与设计需求高效匹配对口专家。'
      },
      {
        title: '全流程留痕与正规对公保障',
        desc: '支持分阶段里程碑验收、保密协议（NDA）及正规科研/企业报销开票流程。'
      }
    ],
    scenarios: [
      '高校课题组跨学科算法、绘图与生信协作委托',
      '科技企业研发外包、AI 智能体定制与技术验证合作',
      '技术专家承接标准化、有保障的科研与工程项目'
    ],
    ctaLabel: '打开 Floloo 小程序',
    secondaryCtaLabel: '复制官网链接'
  },
  {
    id: 'xingxiaoxia',
    index: '03',
    name: '星小匣',
    enName: 'STARBOX MINI PROGRAM',
    productGroup: 'miniapp',
    categoryLabel: '小游戏与小程序 · 轻量化效率与灵感工具',
    linkType: 'miniprogram',
    linkBadge: '小游戏与小程序',
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: '',
    tagline: '收纳高频工具与灵感的精致随身数字匣',
    summary:
      '深屿科技自研的微信原生轻量化工具小程序。围绕日常高频碎片化需求，将实用小工具、灵感片段与常用资料以高度秩序化的模块化方式收纳于一处，即开即用、零冗余干扰。',
    accentColor: '#6C52B8',
    accentTint: '#F2EEFB',
    heroGradient: 'linear-gradient(135deg, #16132B 0%, #2D235C 60%, #5B43A6 100%)',
    statusText: '微信小程序直达',
    coverImage: '/assets/visuals/prod-starbox.jpg',
    darkTheme: false,
    metrics: [
      { value: '即开即用', label: '微信原生秒级启动' },
      { value: '模块收纳', label: '高频工具井然有序' },
      { value: '克制美学', label: '零广告纯净交互' }
    ],
    modules: [
      {
        name: '高频实用工具箱',
        items: '围绕日常办公、学习与效率场景精选实用工具，三步直达无需下载多款 App'
      },
      {
        name: '轻量灵感收纳匣',
        items: '随时记录一闪而过的想法、链接与备忘片段，自动归类检索'
      }
    ],
    features: [
      {
        title: '极致轻盈的微信原生体验',
        desc: '无开屏广告、无繁杂弹窗，打开即进入核心功能界面，尊重用户的每一次停留。'
      },
      {
        title: '高度秩序的模块化架构',
        desc: '延续深屿科技一贯的精致排版与顺滑微交互，让日常效率工具同样具备审美品味。'
      }
    ],
    scenarios: ['日常高频效率小工具速用', '个人灵感碎片与常用信息随身收纳', '微信生态轻量数字助手'],
    ctaLabel: '打开星小匣小程序',
    secondaryCtaLabel: '咨询产品详情'
  },
  {
    id: 'quant-platform',
    index: '04',
    name: '深屿量化平台',
    enName: 'SHENYU QUANT ENGINE',
    productGroup: 'platform',
    categoryLabel: '网站与平台 · 策略研发与多因子回测',
    linkType: 'web',
    linkBadge: '网站与平台',
    miniProgramAppId: '',
    miniProgramPath: '',
    websiteUrl: 'https://flolab.cn',
    tagline: '拒绝过拟合的机构级多因子挖掘、样本外回测与风控归因平台',
    summary:
      '面向量化投研团队与金融工程实验室打造的系统化策略研发平台。内置自动化复权与防未来函数校验机制，支持高速向量化与事件驱动双引擎回测、真实滑点与冲击成本建模、Walk-Forward 样本外滚动验证及多维组合归因分析。',
    accentColor: '#1E4C8A',
    accentTint: '#ECF2FA',
    heroGradient: 'linear-gradient(135deg, #091324 0%, #132C52 60%, #1E4C8A 100%)',
    statusText: '内部展示 / 预约演示',
    coverImage: '/assets/visuals/prod-quant.jpg',
    darkTheme: true,
    metrics: [
      { value: '双引擎', label: '向量化 + 事件驱动回测' },
      { value: '零前视', label: '严格防未来函数与幸存偏差' },
      { value: '全归因', label: '夏普 / 最大回撤 / 行业暴露' }
    ],
    modules: [
      {
        name: '高质量行情与因子底座',
        items: '多市场历史数据清洗、自动复权对齐、停牌与涨跌停约束校验'
      },
      {
        name: '压力测试与稳健性验证',
        items: '参数高原扫描、样本外滚动测试（Walk-Forward）、真实滑点与手续费冲击建模'
      },
      {
        name: '组合归因与风控看板',
        items: '收益曲线对比、最大回撤区间定位、风格因子暴露与换手率实时监控'
      }
    ],
    features: [
      {
        title: '以工程机制杜绝“回测漂亮、实盘亏损”',
        desc: '内置未来函数扫描、幸存者偏差隔离与严格交易成本模型，让每一条收益曲线经得起实盘检验。'
      },
      {
        title: '从因子研究到组合风控的闭环工作流',
        desc: '支持自定义因子快速评测（IC / RankIC / 分层回测），一键衔接组合优化与风险暴露归因。'
      },
      {
        title: '支持机构私有化部署与高校教学定制',
        desc: '可根据投研团队数据接口或高校金融工程课程体系灵活定制部署，保障策略代码与数据完全私有。'
      }
    ],
    scenarios: ['私募与自营量化策略研发验证', '高校金融工程与量化实训教学平台', '企业级投研因子回测基础设施'],
    ctaLabel: '查阅平台说明',
    secondaryCtaLabel: '预约产品演示'
  },
  {
    id: 'paper-media-suite',
    index: '05',
    name: '全生命周期纸媒处理软件',
    enName: 'PRINT MEDIA LIFECYCLE SUITE',
    productGroup: 'enterprise',
    categoryLabel: '企业智能化 · 纸媒全生命周期数字化系统',
    linkType: 'software',
    linkBadge: '企业智能化',
    miniProgramAppId: '',
    miniProgramPath: '',
    websiteUrl: '',
    tagline: '脱胎于前方科技标杆合作项目，覆盖历史报刊与档案数字化全流程',
    summary:
      '面向报社、图书馆、档案馆与出版机构研发的纸媒全生命周期智能数字化桌面软件。针对历史扫描报纸普遍存在的背透干扰、油污墨渍、纸张发黄、版面倾斜与模糊残缺文字等行业难题，提供从批量扫描接入、AI 图像复原、复杂多栏版面切分、高精度 OCR 识别到结构化归档的完整闭环。',
    accentColor: '#A46B33',
    accentTint: '#F8F1E8',
    heroGradient: 'linear-gradient(135deg, #1E1710 0%, #4A341D 60%, #8C5B2B 100%)',
    statusText: '产业落地 / 定制部署',
    coverImage: '/assets/visuals/prod-papermedia.jpg',
    darkTheme: false,
    metrics: [
      { value: '全流程', label: '扫描→复原→版面→OCR→入库' },
      { value: '自研算法', label: '专攻背透 / 发黄 / 油污 / 模糊' },
      { value: '产业验证', label: '前方科技真实项目沉淀' }
    ],
    modules: [
      {
        name: '历史纸媒深度图像复原',
        items: '一键消除背面透字干扰、去除油污折痕与椒盐噪点、还原泛黄纸底至洁净出版白'
      },
      {
        name: '复杂多栏版面智能分析',
        items: '精准识别报纸多栏排布、跨栏大标题、插图与表格边界，还原自然阅读顺序'
      },
      {
        name: '高精度 OCR 与结构化导出',
        items: '针对模糊粘连与竖排异体字专项优化，批量输出双层可检索 PDF、XML/JSON 与全文数据库'
      }
    ],
    features: [
      {
        title: '专攻历史报刊的极端图像退化难题',
        desc: '区别于通用办公扫描软件，深度算法专门针对数十年历史报刊的背透字迹、严重发黄与低清晰度文字训练调优。'
      },
      {
        title: '批量流水线作业，大幅降低人工校对成本',
        desc: '支持万页级扫描影像自动排队处理与人工可视化微调复核，显著提升档案数字化工程交付效率。'
      },
      {
        title: '离线私有部署，保障珍贵文献数据安全',
        desc: '全流程支持局域网离线运行与 GPU 本地加速，满足档案馆与出版单位的严格数据安全合规要求。'
      }
    ],
    scenarios: ['报社历史报刊资产抢救与数字化入库', '图书馆、档案馆古旧文献高清复原与检索', '出版机构纸质书刊结构化再出版'],
    ctaLabel: '查阅软件详情',
    secondaryCtaLabel: '申请试用与部署'
  }
];

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

module.exports = {
  PRODUCTS,
  getProductById
};
