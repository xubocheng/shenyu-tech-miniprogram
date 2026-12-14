/**
 * 深屿科技（SHENYU TECH）品牌、团队、客户与联系方式配置
 * 补充真实素材时，只需修改此文件中的 CONTACT 与 TEAM 等配置，无需改动页面代码。
 */

const BRAND = {
  name: '深屿科技',
  enName: 'SHENYU TECH',
  tagline: '技术的深度，与创作的温度。',
  heroEyebrow: 'SHENYU TECH · RESEARCH / ENGINEERING / DESIGN',
  heroTitleLine1: '科研、开发',
  heroTitleLine2: '与',
  heroTitleAccent: '设计服务',
  heroSubtitle: '从科研支持、软件工程到品牌视觉，让专业想法成为清晰可见、经得起验证的成果。',
  footerText: '深屿科技 SHENYU TECH · 科研 / 开发 / 设计',
  foundedNote: '深耕科研赋能 · 软件研发 · 品牌设计'
};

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
    '深屿科技是一支由高校硕博科研背景人才、资深全栈与 AI 算法工程师、以及品牌视觉设计师共同组成的跨学科技术团队。我们以算力基础设施与工程能力为底座，围绕科研赋能、软件产品定制与专业视觉设计三大方向，为高校课题组、科研院所与科技企业提供高标准、可落地的交付服务。',
  groups: [
    {
      index: '01',
      name: '科研与算法团队',
      en: 'RESEARCH & ALGORITHM',
      membersNote: '国内外知名高校硕博为核心',
      desc: '具备丰富的 SCI 论文发表、国自然基金申报、实验设计与深度学习算法研发经验，深谙学术逻辑与工程落地之间的桥梁。',
      tags: ['论文与基金', '生信/AI算法', 'OCR与图像处理', '数据统计']
    },
    {
      index: '02',
      name: '全栈与智能体工程团队',
      en: 'FULL-STACK & AI AGENT',
      membersNote: '资深产品架构与前后端工程师',
      desc: '专注于微信小程序、Web 平台、量化系统、桌面端软件及大模型 Agent/Skills 工作流编排，坚持高可用架构与清晰代码交付。',
      tags: ['微信小程序', 'Web平台', 'Agent编排', '桌面软件']
    },
    {
      index: '03',
      name: '视觉与产品设计团队',
      en: 'VISUAL & PRODUCT DESIGN',
      membersNote: '科研绘图与商业设计双轨专家',
      desc: '将严谨的信息架构与克制的高级美学结合，打造兼具辨识度与专业信任感的科研机制图、品牌识别系统与交互界面。',
      tags: ['科研绘图', 'UI/UX规范', '品牌VI', '路演PPT']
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
  TRUST_HIGHLIGHTS,
  TEAM_INTRO,
  CLIENTS,
  CONTACT
};
