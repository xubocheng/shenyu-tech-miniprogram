# 深屿科技（SHENYU TECH）官方品牌与服务展示微信小程序（前后端全栈版）

面向**对外信任建立、品牌宣传、服务转化与产品矩阵展示**打造的微信小程序与配套可视化内容管理后台（CMS）。  
全站采用 **Apple Cupertino × Leica 极简影棚美学**：纯白画布 `#FFFFFF` × 浅灰雕琢面 `#F5F5F7` × 墨黑排版 `#1D1D1F` × 单一交互蓝 `#0071E3`，零冗余装饰，配以 10 张与业务内容强关联的影棚级无字艺术视觉及 9 枚超细精密图标，清晰传递深屿科技**「从底层算法，到真实交付」**的核心实力。

---

## 界面实机效果预览

### 1. 小程序核心页面

| 首页 · 定位 Hero 与高细节主图 | 首页 · 为什么选择深屿（核心壁垒矩阵） | 板块细分 · 科研领域（8 项） |
| :---: | :---: | :---: |
| <img src="docs/screenshots/01-home.png" width="260" alt="首页首屏"/> | <img src="docs/screenshots/02-home-domains.png" width="260" alt="核心壁垒图标矩阵"/> | <img src="docs/screenshots/03-domain-research.png" width="260" alt="板块细分"/> |

| 服务详情 · 案例、流程与付费说明 | 产品矩阵 · 三大业务栏目 | 产品详情 · 全生命周期纸媒软件 |
| :---: | :---: | :---: |
| <img src="docs/screenshots/04-service-detail.png" width="260" alt="服务详情"/> | <img src="docs/screenshots/05-products.png" width="260" alt="产品矩阵"/> | <img src="docs/screenshots/06-product-detail.png" width="260" alt="产品详情"/> |

| 关于我们 · 愿景、支持业务与合作方式 |
| :---: |
| <img src="docs/screenshots/07-about.png" width="260" alt="关于我们"/> |

### 2. 配套 Web 可视化内容与线索管理后台（CMS）

团队成员无需改代码，在浏览器打开管理后台即可实时上传微信二维码、真实案例图片、产品封面图，编辑服务报价、产品栏目与小程序 `AppID`，并实时跟进客户提交的合作咨询线索：

<p align="center">
  <img src="docs/screenshots/08-admin-cms.png" width="880" alt="深屿科技小程序内容管理后台"/>
</p>

---

## 核心功能与业务架构

### 小程序前端（原生 WXML / WXSS / JS · 7 大页面）
1. **首页（`pages/home/home`）**
   - 定位 Hero：`从底层算法 / 到真实交付`，高细节复合影棚主图（算力模块 × 科研图谱 × 光学水晶 × 设计画册）
   - 核心指标：`千卡级` GPU 算力中心支撑、`4,182` 4 天汇聚的硕博用户、`1,200+` 真实科研与工程订单
   - **为什么选择深屿（核心壁垒图标矩阵）**：1 + 2×2 + 1 对称 Apple Bento 布局，展示 6 大纯技术与工程壁垒（原生 AI 系统开发、顶层与底层算法研发、高性能算力中心支撑、浙大本硕博跨学科同组攻坚、源码与源文件真交付、清单化边界与里程碑验收）
   - **三大核心板块**：科研领域（8 项）、开发领域（4 项）、设计领域（7 项），配备领域精密图标、影棚主图与交付标准承诺
2. **板块细分页（`pages/domain/domain`）**
   - 原生 iOS 分段控制器，支持在「科研 / 开发 / 设计」三大板块间无缝切换
   - 双列小模块网格呈现全部 19 项细分服务
3. **服务详情页（`pages/service-detail/service-detail`）**
   - 完整呈现：**服务概述与标准交付清单**、**代表案例展示（支持点击大图全屏预览）**、**服务过程流程**、**透明付费说明与服务保障**、**深屿三大交付原则**、**商务微信复制与在线提交需求卡**
4. **产品矩阵与详情页（`pages/products/products` & `pages/product-detail/product-detail`）**
   - 按三大业务栏目组织：**`网站与平台`**（FloLab · 万智源流、深屿量化平台）、**`企业智能化`**（全生命周期纸媒处理软件）、**`小游戏与小程序`**（Floloo · 智交所、星小匣）
   - **微信小程序类产品**：配置 `miniProgramAppId` 后支持 `wx.navigateToMiniProgram` 一键直达
   - **Web / 桌面软件类产品**：支持内部完整查阅产品概述、功能板块矩阵、核心能力与典型场景，支持复制官网链接或预约演示
5. **关于我们（`pages/about/about`）**
   - 深度呈现：**我们是谁** → **愿景与出发点（为什么出发 / 走向哪里）** → **我们支持的 4 大业务形态** → **期待与谁同行（欢迎的伙伴与 3 种合作方式）** → **跨学科团队** → **26 家真实高校与企业客户墙** → **iOS 分组列表式找到我们（地图导航 / 微信 / 邮箱 / 响应时间）**
6. **在线合作需求提交页（`pages/inquiry/inquiry`）**
   - 任何咨询卡片均可一键进入，客户选择合作方向并留下称呼、微信/手机号与需求简述后，直达后端 CMS「合作咨询线索」列表；离线时自动弹窗引导复制商务微信。

### 后端服务与 CMS 管理后台（`server/`）
- **零外部依赖纯 Node.js（>=18）架构**：一行命令启动，附带完整 `Dockerfile` 与 `docker-compose.yml`。
- **数据持久化**：自动从 `data/*.js` 初始化种子数据至 `server/storage/db.json`，原子落盘写入。
- **图片素材上传**：支持在 CMS 后台上传 PNG / JPG / WebP / GIF（单张最大 10MB），保存至 `server/uploads/` 并通过 `/uploads/*` 对外提供访问。
- **智能联调与离线降级（`utils/api.js`）**：启动及下拉刷新自动请求 `/api/v1/bootstrap` 同步最新内容与素材；弱网或后端未启动时自动降级使用本地 `data/*.js`，确保零白屏。

---

## 工程目录结构

```text
├── app.js / app.json / app.wxss     # 小程序入口、7 大页面路由与全局样式令牌
├── config.js                        # 前后端接口地址配置（API_ORIGIN）
├── project.config.json              # 微信开发者工具工程配置（已配置忽略 server/docs/preview）
├── assets/
│   ├── icons/                       # TabBar 线框图标 + 9 枚 SF-Symbols 级精密图标
│   └── visuals/                     # 10 张内容强关联影棚艺术配图（总计约 445KB）
├── components/
│   ├── nav-bar/                     # 全端自适应状态栏毛玻璃导航栏
│   └── contact-card/                # 商务微信复制 + 在线提交需求 + 官网/地图卡片
├── custom-tab-bar/                  # iOS 风格半透明毛玻璃底部导航栏
├── data/                            # 离线兜底与后端种子数据（brand / services / products）
├── pages/                           # 7 大核心页面（home / domain / service-detail / products / product-detail / about / inquiry）
├── utils/
│   ├── api.js                       # 远端拉取 + 本地缓存 + 在线留资 + 离线降级引擎
│   └── helper.js                    # 剪贴板复制、小程序跳转、地图导航工具
├── server/                          # 后端 API 服务 + 可视化 CMS 管理后台 + Docker 部署套件
│   ├── index.js                     # HTTP 服务、REST API、HMAC 鉴权与图片上传
│   ├── config.js                    # 端口、环境变量与路径配置
│   ├── store.js                     # 原子 JSON 持久化与种子初始化
│   ├── public/admin/index.html      # 苹果极简风 Web 内容与线索管理后台
│   ├── Dockerfile / docker-compose.yml / .env.example
│   ├── storage/                     # 运行时持久化数据（已 gitignore）
│   └── uploads/                     # 后台上传素材（已 gitignore）
├── preview/
│   └── 深屿科技小程序预览.html        # 1:1 单文件离线可转发预览版（双击即看）
├── scripts/
│   ├── build-preview.js             # 自动同步 data/ 生成离线 HTML 预览
│   ├── capture-screenshots.py       # Playwright 自动截取全站高分预览图
│   └── e2e-verify.js                # 全栈端到端自动化校验脚本
└── docs/screenshots/                # README 展示截图
```

---

## 快速启动与联调指南

### 1. 启动后端与可视化管理后台（CMS）
```bash
cd server
node index.js
```
启动后访问：
- **可视化内容与线索管理后台**：`http://127.0.0.1:3000/admin`（默认密码：`shenyu2026`）
- **小程序聚合数据接口**：`http://127.0.0.1:3000/api/v1/bootstrap`

### 2. 运行全栈端到端自检
```bash
node scripts/e2e-verify.js
```

### 3. 生产环境 Docker 一键部署
```bash
cd server
cp .env.example .env   # 务必修改 ADMIN_PASSWORD 与 TOKEN_SECRET
docker compose up -d --build
```
配合 Nginx 反向代理（配置 HTTPS 证书）指向 `127.0.0.1:3000` 即可对外提供稳定服务。

---

## 后端 API 接口速览

| 方法 | 路径 | 鉴权 | 说明 |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/health` | 公开 | 服务健康检查与最近更新时间 |
| `GET` | `/api/v1/bootstrap` | 公开 | 小程序一次性拉取全部品牌、壁垒、板块、服务与产品数据 |
| `GET` | `/api/v1/services?domain=research` | 公开 | 按板块获取细分服务列表 |
| `GET` | `/api/v1/products` | 公开 | 获取自研产品矩阵列表 |
| `POST` | `/api/v1/inquiries` | 公开 | 小程序端在线提交合作意向与联系方式（直达 CMS 线索管理） |
| `POST` | `/api/v1/admin/login` | 公开 | 管理后台密码登录，签发 HMAC Bearer Token |
| `PUT` | `/api/v1/admin/brand` | 需鉴权 | 更新品牌定位、愿景、核心指标、团队介绍、客户墙与联系方式 |
| `POST/PUT/DELETE` | `/api/v1/admin/services[/:id]` | 需鉴权 | 增删改细分服务、案例图片、交付流程与付费说明 |
| `POST/PUT/DELETE` | `/api/v1/admin/products[/:id]` | 需鉴权 | 增删改自研产品、栏目分类、小程序 `AppID`、官网链接与封面图 |
| `GET/PUT/DELETE` | `/api/v1/admin/inquiries[/:id]` | 需鉴权 | 查看小程序端提交的合作线索、更新跟进状态（待跟进/跟进中/已完成） |
| `POST` | `/api/v1/admin/upload` | 需鉴权 | 上传图片素材（Base64 DataURL），返回 `/uploads/...` |
| `GET` | `/api/v1/admin/uploads` | 需鉴权 | 获取已上传素材库列表 |

---

## 距离正式上线版本的完整行动方案（Launch Roadmap）

当前版本已完成全部前后端开发、视觉升级与本地全栈 E2E 验证。推进至**微信正式全量上线**还需按以下 4 个阶段逐项打勾落地：

### 阶段一：微信资质、备案与账号配置（P0 · 提审硬前置）
- [ ] **小程序主体注册与认证**：在微信公众平台（mp.weixin.qq.com）完成「杭州深屿科技有限公司」企业主体小程序注册与微信认证。
- [ ] **完成工信部小程序 ICP 备案**：中国大陆上线强制前置条件，建议尽早提交（一般审核周期 3–10 个工作日）。
- [ ] **替换正式 AppID**：将 [project.config.json](project.config.json) 中的 `appid` 由 `touristappid` 替换为深屿科技正式小程序 AppID。
- [ ] **服务类目与隐私协议配置**：
  - 选择与营业执照一致的服务类目（推荐：`IT科技 → 软件服务提供商`、`商业服务 → 企业管理`）；
  - 在「设置 → 服务内容声明 → 用户隐私保护指引」中补充声明：用户主动填写的合作咨询表单信息（称呼、微信号/手机号）、剪贴板复制及地图位置展示。

### 阶段二：云端后端部署与安全加固（P0 · 线上稳定运行）
- [ ] **云服务器与 HTTPS 域名部署**：
  - 准备 2C2G 及以上云服务器与已备案二级域名（如 `https://api.flolab.cn`）；
  - 通过 `server/docker-compose.yml` 启动后端，配置 Nginx 反向代理 + SSL 证书（HTTPS 443）。
- [ ] **更换生产密钥与密码**：在 `server/.env` 中设置强密码 `ADMIN_PASSWORD` 与随机 32 位以上 `TOKEN_SECRET`（严禁线上保留默认密码 `shenyu2026`）。
- [ ] **配置微信合法域名与前端指向**：
  - 在微信公众平台「开发管理 → 服务器域名」中将正式域名加入 `request 合法域名` 与 `downloadFile 合法域名`；
  - 将前端 [config.js](config.js) 中的 `API_ORIGIN` 改为正式 HTTPS 域名。
- [ ] **数据备份与线索通知（推荐）**：
  - 配置服务器每日定时备份 `server/storage/db.json` 与 `server/uploads/`；
  - （可选）在 `POST /api/v1/inquiries` 中接入飞书 / 企业微信群机器人 Webhook，客户提交需求后秒级推送提醒至商务群。

### 阶段三：真实业务素材与联系方式替换（P1 · 商业转化闭环）
登录线上管理后台（`https://你的域名/admin`）直接可视化完成以下替换：
- [ ] **商务微信与二维码**：替换占位微信号 `ShenyuTech_BD` 为正式商务微信，并上传高清商务微信二维码图片。
- [ ] **研发中心精确位置**：在 `data/brand.js` 或后台更新杭州研发中心精确地址及真实经纬度（`latitude` / `longitude`），确保地图一键导航精准落点。
- [ ] **关联小程序 AppID**：为 `FloLab`、`Floloo`、`星小匣` 填入已发布的正式 `miniProgramAppId` 与目标路径，开启一键跳转。
- [ ] **上传真实脱敏案例图**：为重点高价值服务（国自然基金框架图、可编辑科研绘图、纸媒 OCR 前后对比、定制软件/小程序截图等）上传真实脱敏案例图，点击支持全屏高清预览。
- [ ] **合作伙伴展示合规复核**：核对 26 家合作高校与企业名称的对外展示口径。

### 阶段四：真机多端验收、合规自检与提审发布（P1 · 顺利过审）
- [ ] **iOS & Android 真机实测**：使用微信开发者工具生成体验版，在主流 iOS（刘海屏/灵动岛）与 Android 机型上完整走查：
  - 顶部自定义 `nav-bar` 与微信右上角胶囊水平对齐；
  - 底部 `custom-tab-bar` 全面屏底部安全区适配；
  - 首页/产品/关于页下拉刷新同步；
  - 在线提交需求表单键盘弹起、提交成功与 CMS 后台实时入库；
  - 微信小程序跳转、官网复制、图片全屏预览与地图导航。
- [ ] **微信审核合规自查**：
  - **学术表述红线**：严禁出现“论文代写/代发/保录”等违规字眼，确保所有后台新增文案均严格限定在“学术润色、格式排版、科研绘图、算法研发、工具软件与技术咨询”合规范围内；
  - **包体积检查**：主包（含全部 10 张影棚图与图标）当前约 500 KB，远低于微信 2 MB 上限；提审前确认 `project.config.json` 已忽略 `server/`、`docs/`、`preview/`、`scripts/`。
- [ ] **提交审核与全量发布**：体验版验收无误后提交微信官方审核（通常 1–3 个工作日），过审后全量发布并下载官方小程序太阳码，用于官网挂载、PPT 尾页、宣传册与商务名片对外传播。
