/**
 * 深屿科技自研产品矩阵配置
 *
 * linkType 说明：
 * - 'miniprogram'：微信小程序产品，配置真实 miniProgramAppId 后可一键 wx.navigateToMiniProgram 跳转，
 *                  同时支持进入内部产品详情页深度了解。
 * - 'web'：网页 / 在线平台，支持内部详情查阅与一键复制访问地址。
 * - 'software'：桌面端 / 行业专业软件，支持内部全维度功能展示、架构说明与演示预约。
 */

const PRODUCTS = [
  {
    id: 'flolab',
    index: '01',
    name: 'FloLab',
    enName: 'FLOLAB RESEARCH WORKSPACE',
    categoryLabel: '科研工作台 · 微信小程序 / Web',
    linkType: 'miniprogram',
    linkBadge: '微信小程序',
    // 填入已关联的 FloLab 真实小程序 AppID 后即可一键直达
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: 'https://flolab.cn',
    tagline: '面向科研工作者的一站式智能科研与成果转化平台',
    summary:
      '聚合文献深度梳理、实验思路构建、数据分析可视化与科研服务协同，4 天汇聚 4,182 名硕博用户，让专业研究高效落地。',
    accentColor: '#2868D9',
    accentTint: '#EDF3FC',
    heroGradient: 'linear-gradient(135deg, #0D1B35 0%, #19376B 60%, #2868D9 100%)',
    statusText: '已上线运营',
    coverImage: '/assets/visuals/prod-flolab.jpg',
    darkTheme: true,
    metrics: [
      { value: '4,182', label: '4天汇聚硕博用户' },
      { value: '1,200+', label: '科研付费服务交付' },
      { value: '千卡级', label: '底层算力集群支撑' }
    ],
    features: [
      {
        title: '全链路科研协同',
        desc: '串联文献检索、方案设计、数据统计、论文润色与顶刊科研绘图，减少跨工具切换成本。'
      },
      {
        title: '垂直学术智能体引擎',
        desc: '结合领域知识库与结构化工作流，输出严谨可溯源的科研辅助结果。'
      },
      {
        title: '专家级质量把关',
        desc: 'AI 提效与顶尖高校硕博专家复核双轨结合，确保学术表达与图表质量。'
      }
    ],
    scenarios: ['高校课题组日常科研', 'SCI 论文投稿与返修', '国自然基金申报筹备', '科研团队协作管理'],
    ctaLabel: '打开 FloLab 小程序',
    secondaryCtaLabel: '复制官网地址'
  },
  {
    id: 'floloo',
    index: '02',
    name: 'Floloo',
    enName: 'FLOLOO SMART COMPANION',
    categoryLabel: '轻量化智能应用 · 微信小程序',
    linkType: 'miniprogram',
    linkBadge: '微信小程序',
    // 填入 Floloo 真实小程序 AppID 后即可一键直达
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: '',
    tagline: '极简流畅的移动端智能效率与轻协作小程序',
    summary:
      '专为高频移动场景设计的轻量化产品，将复杂的信息处理与日常协作化繁为简，即开即用，带来零负担的指尖体验。',
    accentColor: '#1F6E78',
    accentTint: '#E9F4F5',
    heroGradient: 'linear-gradient(135deg, #0D2228 0%, #16444D 60%, #1F6E78 100%)',
    statusText: '微信小程序直达',
    coverImage: '/assets/visuals/prod-floloo.jpg',
    darkTheme: false,
    metrics: [
      { value: '即开即用', label: '无需下载安装' },
      { value: '轻量流畅', label: '原生交互体验' },
      { value: '持续迭代', label: '深屿自研产品' }
    ],
    features: [
      {
        title: '极简交互架构',
        desc: '摒弃冗余层级，核心操作三步直达，适配碎片化移动办公与学习场景。'
      },
      {
        title: '智能内容处理',
        desc: '内置轻量化 AI 辅助能力，快速完成信息记录、整理与结构化沉淀。'
      },
      {
        title: '微信生态无缝联动',
        desc: '支持一键转发分享与高效协作，天然融入日常沟通工作流。'
      }
    ],
    scenarios: ['移动端轻量记录与整理', '微信生态快速协作分享', '日常效率提升工具'],
    ctaLabel: '打开 Floloo 小程序',
    secondaryCtaLabel: '咨询产品详情'
  },
  {
    id: 'xingxiaoxia',
    index: '03',
    name: '星小匣',
    enName: 'STARBOX MINI PROGRAM',
    categoryLabel: '创意工具生态 · 微信小程序',
    linkType: 'miniprogram',
    linkBadge: '微信小程序',
    // 填入星小匣真实小程序 AppID 后即可一键直达
    miniProgramAppId: '',
    miniProgramPath: 'pages/index/index',
    websiteUrl: '',
    tagline: '收纳灵感与实用工具的精致随身数字匣',
    summary:
      '聚焦个人日常高频需求与精致交互体验，将实用功能与温润克制的视觉美学融于一体，打造令人爱不释手的微信原生工具小程序。',
    accentColor: '#6C52B8',
    accentTint: '#F2EEFB',
    heroGradient: 'linear-gradient(135deg, #16132B 0%, #2D235C 60%, #5B43A6 100%)',
    statusText: '微信小程序直达',
    coverImage: '/assets/visuals/prod-starbox.jpg',
    darkTheme: false,
    metrics: [
      { value: '多维工具', label: '一站式随身收纳' },
      { value: '美学优先', label: '精致微交互打磨' },
      { value: '微信原生', label: '丝滑启动响应' }
    ],
    features: [
      {
        title: '模块化功能百宝箱',
        desc: '围绕日常记录、查询与实用小工具进行清晰分区，打开即用、井然有序。'
      },
      {
        title: '高质感视觉体验',
        desc: '延续深屿科技一贯的精致排版与柔和动效，让工具产品同样具备审美温度。'
      },
      {
        title: '安全轻量化存储',
        desc: '注重用户隐私与数据轻盈同步，随时随地安心留存重要片段。'
      }
    ],
    scenarios: ['日常实用工具速查', '个人灵感与信息收纳', '微信端轻量数字助手'],
    ctaLabel: '打开星小匣小程序',
    secondaryCtaLabel: '咨询产品详情'
  },
  {
    id: 'quant-platform',
    index: '04',
    name: '深屿量化平台',
    enName: 'SHENYU QUANT ENGINE',
    categoryLabel: '策略研发与回测 · Web 平台',
    linkType: 'web',
    linkBadge: 'Web 平台',
    miniProgramAppId: '',
    miniProgramPath: '',
    websiteUrl: 'https://flolab.cn',
    tagline: '面向量化投研的因子挖掘、策略回测与风控分析平台',
    summary:
      '集成多市场历史行情数据清洗、高速向量化与事件驱动回测引擎、参数稳健性压力测试及组合归因分析，帮助研究团队系统化验证交易逻辑。',
    accentColor: '#1E4C8A',
    accentTint: '#ECF2FA',
    heroGradient: 'linear-gradient(135deg, #091324 0%, #132C52 60%, #1E4C8A 100%)',
    statusText: '内部展示 / 预约演示',
    coverImage: '/assets/visuals/prod-quant.jpg',
    darkTheme: true,
    metrics: [
      { value: '毫秒级', label: '历史行情回测引擎' },
      { value: '多维度', label: '夏普/回撤/归因评估' },
      { value: '全流程', label: '数据→因子→风控闭环' }
    ],
    features: [
      {
        title: '高质量行情与因子底座',
        desc: '自动化数据清洗与复权对齐，杜绝未来函数与幸存者偏差，保障研究结论真实可信。'
      },
      {
        title: '真实滑点与交易成本建模',
        desc: '精细模拟手续费、冲击成本与流动性约束，支持样本外滚动验证（Walk-Forward）与蒙特卡洛压力测试。'
      },
      {
        title: '可视化归因与风控看板',
        desc: '直观呈现收益曲线、最大回撤区间、行业暴露与因子贡献度，辅助策略持续迭代。'
      }
    ],
    scenarios: ['量化策略研发与验证', '高校金融工程教学实训', '机构投研因子回测系统'],
    ctaLabel: '查阅平台说明',
    secondaryCtaLabel: '预约产品演示'
  },
  {
    id: 'paper-media-suite',
    index: '05',
    name: '全生命周期纸媒处理软件',
    enName: 'PRINT MEDIA LIFECYCLE SUITE',
    categoryLabel: '纸媒数字化 · 专业桌面软件',
    linkType: 'software',
    linkBadge: '专业软件',
    miniProgramAppId: '',
    miniProgramPath: '',
    websiteUrl: '',
    tagline: '面向报社、档案馆与出版机构的纸媒全生命周期智能数字化系统',
    summary:
      '脱胎于前方科技真实产业合作项目，集成批量扫描接入、背透消除、油污噪点修复、发黄文档还原、复杂多栏版面分析与高精度 OCR 识别归档全流程。',
    accentColor: '#A46B33',
    accentTint: '#F8F1E8',
    heroGradient: 'linear-gradient(135deg, #1E1710 0%, #4A341D 60%, #8C5B2B 100%)',
    statusText: '产业落地 / 定制部署',
    coverImage: '/assets/visuals/prod-papermedia.jpg',
    darkTheme: false,
    metrics: [
      { value: '全流程', label: '扫描→修复→OCR→归档' },
      { value: '自研算法', label: '专攻背透/发黄/模糊' },
      { value: '批量高效', label: '支持海量历史报刊处理' }
    ],
    features: [
      {
        title: '历史纸媒深度图像复原',
        desc: '针对扫描报纸与古旧档案中的背透字迹、油污墨渍、折痕噪点及纸张泛黄，实现自动化无损级增强修复。'
      },
      {
        title: '复杂多栏版面智能切分',
        desc: '精准识别报纸多栏排版、跨栏标题、插图与表格区域，还原符合人类阅读顺序的逻辑结构。'
      },
      {
        title: '高精度 OCR 与结构化入库',
        desc: '针对低清晰度、粘连及异体字专项优化识别引擎，一键导出双层 PDF、XML/JSON 与全文检索数据库。'
      }
    ],
    scenarios: ['报社历史报刊数字化工程', '图书馆与档案馆文献抢救', '出版机构纸质资产结构化入库'],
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
