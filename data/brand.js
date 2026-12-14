/**
 * 深屿科技（SHENYU TECH）品牌定位、核心技术壁垒、愿景、合作方式与联系方式配置
 */

const BRAND = {
  name: '深屿科技',
  enName: 'SHENYU TECH',
  kicker: '深屿科技 · 原生 AI 系统与科研工程团队',
  tagline: '技术的深度，与创作的温度',
  heroTitleLine1: '从底层算法',
  heroTitleLine2: '到真实交付',
  heroSubtitle:
    '不做浅层套壳，专注原生 AI 系统研发、顶层与底层算法攻坚及高标准软件工程。依托千卡级算力资源与跨学科硕博团队，把复杂技术需求变成可落地、可掌控的确定性资产。',
  footerText: '深屿科技 SHENYU TECH · 科研 / 开发 / 设计',
  foundedNote: '原生 AI 系统 · 底层算法 · 高标准软件与视觉工程'
};

const HERO_STATS = [
  {
    value: '千卡',
    unit: '级',
    label: 'GPU 算力中心支撑'
  },
  {
    value: '4,182',
    unit: '',
    label: '4天汇聚的硕博用户'
  },
  {
    value: '1,200',
    unit: '+',
    label: '真实科研与工程订单'
  }
];

/**
 * 首页「为什么选择深屿」核心能力矩阵（纯技术与工程壁垒，不与产品混淆）
 */
const CORE_MOATS = [
  {
    id: 'native-ai',
    icon: '/assets/icons/moat-engine.png',
    metric: '全栈原生',
    title: '原生 AI 系统开发',
    desc: '不做浅层套壳与拼装，从底层模型推理、私有知识库、多智能体工具链到业务系统全栈原生研发。',
    featured: true
  },
  {
    id: 'algo',
    icon: '/assets/icons/domain-research.png',
    metric: '底层攻坚',
    title: '顶层与底层算法研发',
    desc: '深入图像复原、复杂版面 OCR、多模态分析、量化回测与生信计算等核心算法底层。',
    featured: false
  },
  {
    id: 'gpu',
    icon: '/assets/icons/moat-gpu.png',
    metric: '千卡级算力',
    title: '高性能算力中心支撑',
    desc: '具备可调度的千卡级 GPU 算力资源，直接支撑模型训练、微调与高并发推理落地。',
    featured: false
  },
  {
    id: 'team',
    icon: '/assets/icons/moat-team.png',
    metric: '浙大本硕博',
    title: '跨学科同组攻坚',
    desc: '科研学者、全栈架构师与出版级设计师直接对接，彻底消除跨专业沟通断层。',
    featured: false
  },
  {
    id: 'editable',
    icon: '/assets/icons/moat-editable.png',
    metric: '100% 可掌控',
    title: '源码与源文件真交付',
    desc: '交付完整可运行源码、算法模型、可编辑文档与 SVG 矢量资产，拒绝黑盒与扁平图。',
    featured: false
  },
  {
    id: 'shield',
    icon: '/assets/icons/moat-shield.png',
    metric: '26+ 标杆验证',
    title: '清单化边界与里程碑验收',
    desc: '签约前锁定交付清单与证据标准，按节点确认付款；服务浙大、清华、哈佛、中国中检、前方科技等真实项目。',
    featured: false
  }
];

const ABOUT_VISION = {
  whyWeStart:
    '在科研与产业一线，高价值想法常常卡在“最后一公里”：高校课题组缺稳定可靠的工程与算法落地伙伴，科技企业缺真正懂底层算法、不做浅层套壳的原生 AI 研发团队，而常规外包往往标准模糊、交付粗糙、难以二次迭代。',
  whereWeGo:
    '深屿科技以底层算法能力、原生 AI 系统工程与克制的美学标准为支点，致力于成为高校科研团队与前沿科技企业最值得长期托付的技术研发引擎——让复杂技术真正沉淀为可运行、可复现、可增长的现实资产。'
};

const SUPPORTED_BUSINESS = [
  {
    code: '01',
    title: '高校与课题组科研攻坚',
    desc: '覆盖国自然基金方案、实验设计、生信与深度学习算法开发、数据统计可视化、论文润色返修及可编辑 SVG 科研绘图。'
  },
  {
    code: '02',
    title: '企业原生 AI 系统与智能化改造',
    desc: '围绕企业真实业务流定制 Multi-Agent 智能体中枢、私有知识库、自定义 Skills 及行业专用视觉/OCR 数字化软件。'
  },
  {
    code: '03',
    title: '定制软件、网站与微信生态开发',
    desc: '承接品牌官网、量化/科研 Web 平台、微信小程序与小游戏的全栈设计与源码级交付，支持私有化部署。'
  },
  {
    code: '04',
    title: '高定品牌视觉与出版级表达',
    desc: '提供品牌标志 VI、产品 UI/UX 设计系统、企业画册、投研与答辩汇报 PPT 等兼顾秩序感与专业信任的视觉全案。'
  }
];

const PARTNERSHIP_INFO = {
  whoWeWelcome: [
    '追求高交付标准与严谨证据边界的高校导师、硕博课题组及科研院所',
    '正在推进原生 AI 落地、业务智能化升级或核心算法研发的科技企业与产业机构',
    '希望从 0 到 1 打造高质感软件、小程序、网站或品牌形象的创始人与产品团队'
  ],
  modes: [
    { name: '项目制清单交付', desc: '需求拆解清晰、锁定交付清单与验收标准，按里程碑分期付款。' },
    { name: '联合研发与共创', desc: '针对前沿课题或创新产品，与客户团队深度共创算法与工程架构。' },
    { name: '长期技术顾问', desc: '为课题组或企业提供持续的算力支持、系统迭代、设计维护与 AI 提效。' }
  ]
};

const TRUST_HIGHLIGHTS = [
  {
    code: '01',
    title: '原生 AI 与算法攻坚',
    desc: '深入底层算法与原生 AI 系统架构，涵盖图像复原、复杂 OCR、多模态分析与智能体编排。',
    accent: '#1D1D1F'
  },
  {
    code: '02',
    title: '千卡级算力支撑',
    desc: '具备可调度的高性能 GPU 算力资源，服务大规模模型训练、在线推理与科研计算。',
    accent: '#1D1D1F'
  },
  {
    code: '03',
    title: '全栈工程交付',
    desc: '覆盖网站平台、企业智能化软件、微信小程序与小游戏，坚持源码 100% 归属客户。',
    accent: '#1D1D1F'
  },
  {
    code: '04',
    title: '出版级视觉设计',
    desc: '科研绘图、投研与答辩 PPT、品牌 VI 与产品 UI，坚持克制的高级美学与可编辑规范。',
    accent: '#1D1D1F'
  }
];

const TEAM_INTRO = {
  summary:
    '杭州深屿科技有限公司由浙江大学本、硕、博团队创立，是一家以底层算法、原生 AI 系统研发与高标准工程设计立身的技术驱动型公司。我们不做流水线模板外包，坚持“核对已有证据、交付可继续编辑的真实源码与成果”，已累计服务 26+ 所国内外顶尖高校与科技企业。',
  groups: [
    {
      index: '01',
      name: '科研与算法团队',
      en: 'RESEARCH & ALGORITHM',
      membersNote: '浙江大学等顶尖高校硕博为核心',
      desc: '深耕国自然基金设计、多模态医学与生信算法、复杂版面 OCR 图像复原及商业技术尽调，交付全部可编辑 Word/SVG/代码成稿。',
      tags: ['国自然基金', '底层算法', 'OCR与图像处理', '技术尽调']
    },
    {
      index: '02',
      name: '全栈与原生 AI 工程团队',
      en: 'FULL-STACK & NATIVE AI',
      membersNote: '资深系统架构与 AI 工程团队',
      desc: '专注原生 AI 系统、企业智能化软件、Web 平台与微信小程序/小游戏全栈开发，坚持清晰代码架构与私有化可部署交付。',
      tags: ['原生AI系统', 'Web平台', '企业智能化', '小程序与小游戏']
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
  wechat: 'ShenyuTech_BD',
  wechatNote: '添加商务微信，备注“合作咨询”优先响应',
  qrImage: '',
  website: 'https://flolab.cn',
  websiteDisplay: 'flolab.cn',
  email: 'contact@flolab.cn',
  workHours: '周一至周日 09:00 - 22:00（全年在线响应）',
  locationName: '深屿科技 · 杭州研发中心',
  address: '浙江省杭州市（支持全国线上协同与驻场深度对接）',
  latitude: 30.2741,
  longitude: 120.1551
};

module.exports = {
  BRAND,
  HERO_STATS,
  CORE_MOATS,
  ABOUT_VISION,
  SUPPORTED_BUSINESS,
  PARTNERSHIP_INFO,
  TRUST_HIGHLIGHTS,
  TEAM_INTRO,
  CLIENTS,
  CONTACT
};
