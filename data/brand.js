/**
 * 深屿科技（SHENYU TECH）品牌、团队、客户与联系方式配置
 * 补充真实素材时，只需修改此文件中的 CONTACT 与 TEAM 等配置，无需改动页面代码。
 */

const BRAND = {
  name: '深屿科技',
  enName: 'SHENYU TECH',
  kicker: '深屿科技 · 浙大本硕博创立的 AI 科研与工程团队',
  tagline: '技术的深度，与创作的温度',
  heroTitleLine1: 'AI 科研与工程',
  heroTitleLine2: '全链路交付伙伴',
  heroSubtitle:
    '依托千卡级 GPU 算力与自研 WIZORA / Floloo 平台，交付可直接投稿的科研成果、可部署的软件智能体与出版级视觉资产——不止给建议，交付真实可编辑的确定性成果。',
  footerText: '深屿科技 SHENYU TECH · 科研 / 开发 / 设计',
  foundedNote: '深耕科研赋能 · 软件研发 · 品牌设计'
};

const CORE_MOATS = [
  {
    id: 'gpu',
    icon: '/assets/icons/moat-gpu.png',
    metric: '千卡级 GPU',
    title: '自有高性能算力底座',
    desc: '直接支撑大模型训练、多模态科研计算、生信分析与大规模 OCR 算法调优，无需排队等算力。',
    featured: true
  },
  {
    id: 'team',
    icon: '/assets/icons/moat-team.png',
    metric: '浙大本硕博',
    title: '跨学科同组攻坚',
    desc: '科研学者、全栈架构师与顶刊设计师直接对接，彻底消除跨专业沟通断层。',
    featured: false
  },
  {
    id: 'engine',
    icon: '/assets/icons/moat-engine.png',
    metric: '29+ 自研引擎',
    title: 'WIZORA 科研底座',
    desc: '自研嵌入 WPS 的 AI 科研家与 AutoResearch 引擎，效率与深度远超通用工具。',
    featured: false
  },
  {
    id: 'editable',
    icon: '/assets/icons/moat-editable.png',
    metric: '100% 可编辑',
    title: '源文件级真交付',
    desc: '交付带修订痕迹 Word、EndNote 引用、SVG 矢量科研图与完整源码，拒绝不可修改的扁平图。',
    featured: false
  },
  {
    id: 'shield',
    icon: '/assets/icons/moat-shield.png',
    metric: '清单化验收',
    title: '证据边界 · 零扯皮',
    desc: '遵循 Floloo 机制，签约前锁定交付清单与里程碑节点，不夸大、不代填未验证事实。',
    featured: false
  },
  {
    id: 'verified',
    icon: '/assets/icons/moat-verified.png',
    metric: '26+ 标杆客户',
    title: '高校与产业双验证',
    desc: '服务浙大、清华、哈佛、中国中检、前方科技、科兴等，1,200+ 真实订单经得起复核。',
    featured: false
  }
];

const HERO_STATS = [
  {
    value: '千卡',
    unit: '级',
    label: 'GPU集群资源支撑'
  },
  {
    value: '4,182',
    unit: '',
    label: '4天汇聚的硕博用户'
  },
  {
    value: '1,200',
    unit: '+',
    label: '相关科研付费订单'
  }
];

const TRUST_HIGHLIGHTS = [
  {
    code: '01',
    title: '算力支撑',
    desc: '千卡级 GPU 集群资源支撑，服务大模型训练、在线推理与大规模科研计算。',
    accent: '#2868D9'
  },
  {
    code: '02',
    title: '科研支持',
    desc: '打通文献筛选、实验方案、算法研发、数据统计与高质量学术成果表达。',
    accent: '#2B5FC7'
  },
  {
    code: '03',
    title: '软件开发',
    desc: '覆盖微信小程序、品牌网站、Agent 智能体编排与自定义 Skills 工程化交付。',
    accent: '#1F6E78'
  },
  {
    code: '04',
    title: '视觉设计',
    desc: '涵盖科研绘图、学术与路演 PPT、品牌标志、宣传物料及产品界面视觉规范。',
    accent: '#A46B33'
  }
];

const TEAM_INTRO = {
  summary:
    '杭州深屿科技有限公司由浙江大学本、硕、博团队创立，汇聚跨学科科研学者、全栈与 AI 算法工程师以及品牌视觉设计师。我们以千卡级 GPU 算力与自研 WIZORA AI 科研家、Floloo 智交所等基础设施为底座，坚持“只陈述有证据支持的能力，交付可继续编辑的真实成果”，已累计服务 26+ 所国内外顶尖高校与科技企业。',
  groups: [
    {
      index: '01',
      name: '科研与算法团队',
      en: 'RESEARCH & ALGORITHM',
      membersNote: '浙江大学等顶尖高校硕博为核心',
      desc: '深耕国自然基金设计、多模态医学与生信算法、复杂版面 OCR 图像复原及商业技术尽调，交付全部可编辑 Word/SVG/代码成稿，而非零散建议。',
      tags: ['国自然基金', 'AutoResearch', 'OCR与图像处理', '技术尽调']
    },
    {
      index: '02',
      name: '全栈与智能体工程团队',
      en: 'FULL-STACK & AI AGENT',
      membersNote: '自研平台架构与 AI 工程团队',
      desc: '主导研发万智源流（FloLab）、Floloo 智交所、量化回测平台与纸媒数字化软件，擅长微信小程序、Web 系统、Multi-Agent 编排与自定义 Skills 落地。',
      tags: ['微信小程序', 'Web平台', 'Agent编排', '桌面软件']
    },
    {
      index: '03',
      name: '视觉与产品设计团队',
      en: 'VISUAL & PRODUCT DESIGN',
      membersNote: '顶刊科研绘图与苹果级品牌美学',
      desc: '兼顾科学逻辑严谨性与出版级视觉质感，提供可编辑矢量科研机制图、投研/答辩 PPT、品牌识别系统与高定产品界面设计。',
      tags: ['可编辑SVG科研图', 'UI/UX规范', '品牌VI', '投研与答辩PPT']
    }
  ]
};

const CLIENTS = [
  { name: '浙江大学', fullName: '浙江大学', type: 'institution' },
  { name: '清华大学', fullName: '清华大学', type: 'institution' },
  { name: '复旦大学', fullName: '复旦大学', type: 'institution' },
  { name: '厦门大学', fullName: '厦门大学', type: 'institution' },
  { name: '中国农业大学', fullName: '中国农业大学', type: 'institution' },
  { name: '哈佛大学', fullName: '哈佛大学', type: 'institution' },
  { name: '剑桥大学', fullName: '剑桥大学', type: 'institution' },
  { name: '帝国理工学院', fullName: '帝国理工学院', type: 'institution' },
  { name: '奥斯陆市政府', fullName: '奥斯陆市政府', type: 'institution' },
  { name: '中国中检', fullName: '中国中检', type: 'enterprise' },
  { name: '前方科技', fullName: '前方科技', type: 'enterprise' },
  { name: '科兴', fullName: '科兴', type: 'enterprise' },
  { name: '百普赛斯', fullName: '百普赛斯', type: 'enterprise' },
  { name: '百诚医药', fullName: '百诚医药', type: 'enterprise' },
  { name: '国浩律师事务所', fullName: '国浩律师（杭州）事务所', type: 'enterprise' },
  { name: '诗迈集团', fullName: '诗迈集团', type: 'enterprise' },
  { name: '海昶生物', fullName: '海昶生物', type: 'enterprise' },
  { name: '尚健生物', fullName: '杭州尚健生物技术股份有限公司', type: 'enterprise' },
  { name: '纽安津生物', fullName: '杭州纽安津生物科技有限公司', type: 'enterprise' },
  { name: '东抗生物', fullName: '东抗生物', type: 'enterprise' },
  { name: '中农颖泰', fullName: '中农颖泰', type: 'enterprise' },
  { name: '康佰裕', fullName: '康佰裕', type: 'enterprise' },
  { name: '旭瑞生物', fullName: '浙江旭瑞生物科技有限公司', type: 'enterprise' },
  { name: '京科助研', fullName: '京科助研（北京）科技有限公司', type: 'enterprise' },
  { name: '三京生物', fullName: '杭州三京生物科技有限公司', type: 'enterprise' },
  { name: '立顶医疗', fullName: '南京立顶医疗科技有限公司', type: 'enterprise' }
];

const CONTACT = {
  // 填入真实商务微信号后，页面将自动开启一键复制功能
  wechat: 'ShenyuTech_BD',
  wechatNote: '添加商务微信，备注“合作咨询”优先响应',
  // 如已有微信二维码图片，放入 assets/visuals/wechat-qr.png 并取消下行注释即可展示
  qrImage: '',
  website: 'https://flolab.cn',
  websiteDisplay: 'flolab.cn',
  email: 'contact@flolab.cn',
  workHours: '周一至周日 09:00 - 22:00（全年在线响应）',
  locationName: '深屿科技 · 杭州研发中心',
  address: '浙江省杭州市（支持全国线上协同与驻场深度对接）',
  // 配置真实经纬度后可点击一键唤起微信地图导航
  latitude: 30.2741,
  longitude: 120.1551
};

module.exports = {
  BRAND,
  HERO_STATS,
  CORE_MOATS,
  TRUST_HIGHLIGHTS,
  TEAM_INTRO,
  CLIENTS,
  CONTACT
};
