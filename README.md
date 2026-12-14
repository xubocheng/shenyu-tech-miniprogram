# 深屿科技（SHENYU TECH）官方品牌与服务展示微信小程序（前后端全栈版）

面向**对外信任建立、品牌宣传与专业服务展示**打造的微信小程序与配套可视化内容管理后台（CMS）。  
全站采用 **Apple Cupertino × Leica 极简影棚美学**：纯白画布 `#FFFFFF` × 浅灰雕琢面 `#F5F5F7` × 墨黑排版 `#1D1D1F` × 单一交互蓝 `#0071E3`，零冗余装饰，配以 10 张专属影棚级无字艺术视觉，让深屿科技在科研赋能、软件开发与品牌设计领域的专业实力清晰呈现。

---

## 界面实机效果预览

### 1. 小程序核心页面

| 首页 · 首屏 Hero 与核心数据 | 首页 · 三大核心技术板块 | 板块细分 · 科研领域（8 项） |
| :---: | :---: | :---: |
| <img src="docs/screenshots/01-home.png" width="260" alt="首页首屏"/> | <img src="docs/screenshots/02-home-domains.png" width="260" alt="三大核心技术板块"/> | <img src="docs/screenshots/03-domain-research.png" width="260" alt="板块细分"/> |

| 服务详情 · 案例、流程与付费说明 | 产品矩阵 · 自研产品生态 | 产品详情 · 全生命周期纸媒软件 |
| :---: | :---: | :---: |
| <img src="docs/screenshots/04-service-detail.png" width="260" alt="服务详情"/> | <img src="docs/screenshots/05-products.png" width="260" alt="产品矩阵"/> | <img src="docs/screenshots/06-product-detail.png" width="260" alt="产品详情"/> |

| 关于我们 · 团队、26 家合作伙伴与联络方式 |
| :---: |
| <img src="docs/screenshots/07-about.png" width="260" alt="关于我们"/> |

### 2. 配套 Web 可视化内容与素材管理后台（CMS）

团队成员无需改代码，在浏览器打开管理后台即可实时上传微信二维码、真实案例图片、产品封面图，编辑服务报价、流程与关联小程序 `AppID`：

<p align="center">
  <img src="docs/screenshots/08-admin-cms.png" width="880" alt="深屿科技小程序内容管理后台"/>
</p>

---

## 核心功能与业务架构

### 小程序前端（原生 WXML / WXSS / JS）
1. **首页（`pages/home/home`）**
   - 极简排版 Hero + 磨砂光学棱镜 × CNC 阳极氧化铝影棚主图
   - 核心信任指标：`千卡级` GPU 集群资源支撑、`4,182` 4 天汇聚的硕博用户、`1,200+` 相关科研付费订单
   - **三大核心技术板块**：科研领域（8 项）、开发领域（4 项）、设计领域（7 项）
   - 自研产品 Pro 黑卡入口 + 26+ 顶尖高校与标杆企业信任背书
2. **板块细分页（`pages/domain/domain`）**
   - 原生 iOS 分段控制器，支持在「科研 / 开发 / 设计」三大板块间无缝切换
   - 双列小模块网格呈现全部 19 项细分服务
3. **服务详情页（`pages/service-detail/service-detail`）**
   - 完整覆盖：**服务概述与标准交付清单**、**代表案例展示（支持大图点击全屏预览）**、**服务过程流程**、**透明付费说明与服务保障**、**商务微信一键复制咨询卡**
4. **自研产品矩阵（`pages/products/products` & `pages/product-detail/product-detail`）**
   - 收录 **FloLab**、**Floloo**、**星小匣**、**深屿量化平台**、**全生命周期纸媒处理软件** 五大产品
   - 支持按「全部 / 小程序 / 平台与软件」筛选
   - **微信小程序类产品**：配置 `miniProgramAppId` 后支持 `wx.navigateToMiniProgram` 一键直达（未配置时优雅引导查看内部介绍）
   - **Web / 桌面软件类产品**：支持内部全维度查阅定位、核心能力架构、适用场景，并支持一键复制官网链接或预约演示
5. **关于我们（`pages/about/about`）**
   - 极简建筑天窗光影主图 + 品牌理念「技术的深度，与创作的温度」
   - 跨学科三轨团队介绍（科研与算法 / 全栈与智能体工程 / 视觉与产品设计）
   - 四大基础能力 + 26 家顶尖高校与企业客户墙（浙大、清华、复旦、哈佛、剑桥、中国中检、前方科技、科兴等）
   - iOS 分组列表式「找到我们」：支持研发中心地图一键导航（`wx.openLocation`）、微信号/邮箱一键复制与服务时间说明

### 后端服务与 CMS 管理后台（`server/`）
- **零外部依赖纯 Node.js（>=18）架构**：无需复杂环境或数据库安装，一行命令即可启动，开箱即用。
- **数据持久化**：自动从 `data/*.js` 初始化种子数据至 `server/storage/db.json`，原子落盘写入，安全可靠。
- **图片素材上传**：支持直接在管理后台上传 PNG / JPG / WebP / GIF（单张最大 10MB），自动落盘至 `server/uploads/` 并生成可访问路径 `/uploads/...`。
- **前后端智能联调与离线降级（`utils/api.js`）**：
  - 小程序启动及下拉刷新时自动请求后端 `/api/v1/bootstrap` 同步最新内容与上传素材，并写入本地缓存；
  - 若后端未启动或处于弱网/离线状态，自动平滑降级为内置 `data/*.js` 静态数据，绝不白屏或报错。

---

## 工程目录结构

```text
├── app.js / app.json / app.wxss     # 小程序入口、路由与 Apple 极简全局样式令牌
├── config.js                        # 前后端接口地址配置（API_ORIGIN）
├── project.config.json              # 微信开发者工具工程配置
├── assets/
│   ├── icons/                       # 超细单色线框 TabBar 图标
│   └── visuals/                     # 10 张影棚级无字艺术配图（总计仅 415KB）
├── components/
│   ├── nav-bar/                     # 全端自适应状态栏毛玻璃导航栏
│   └── contact-card/                # 商务微信/官网/地图咨询卡片
├── custom-tab-bar/                  # iOS 风格半透明毛玻璃底部导航栏
├── data/                            # 离线兜底与后端种子数据（brand / services / products）
├── pages/                           # 6 大核心页面（home / domain / service-detail / products / product-detail / about）
├── utils/
│   ├── api.js                       # 远端拉取 + 本地缓存 + 离线降级数据引擎
│   └── helper.js                    # 剪贴板复制、小程序跳转、地图导航工具
├── server/                          # 后端 API 服务 + 可视化 CMS 管理后台
│   ├── index.js                     # HTTP 服务、REST API、HMAC 鉴权与图片上传
│   ├── config.js                    # 端口、默认密码与上传路径配置
│   ├── store.js                     # 原子 JSON 持久化与种子初始化
│   ├── public/admin/index.html      # 苹果极简风 Web 内容与素材管理后台
│   ├── storage/                     # 运行时持久化数据（db.json）
│   └── uploads/                     # 后台上传的微信二维码、真实案例与产品图片
├── preview/
│   └── 深屿科技小程序预览.html        # 1:1 单文件离线可转发预览版（双击即看）
├── scripts/
│   ├── build-preview.js             # 自动同步 data/ 生成离线 HTML 预览
│   └── capture-screenshots.py       # Playwright 自动截取全站高分预览图
└── docs/screenshots/                # README 展示截图
```

---

## 快速启动指南

### 1. 启动后端与可视化管理后台（CMS）
```bash
cd server
node index.js
```
启动后即可访问：
- **可视化内容与素材管理后台**：`http://127.0.0.1:3000/admin`（默认管理密码：`shenyu2026`，生产环境请通过环境变量 `ADMIN_PASSWORD=你的强密码` 覆盖）
- **小程序聚合数据接口**：`http://127.0.0.1:3000/api/v1/bootstrap`

### 2. 打开微信小程序联调预览
1. 使用 **微信开发者工具** 导入项目根目录。
2. 本地联调时，在开发者工具右上角「详情 → 本地设置」中勾选 **不校验合法域名**，小程序即可实时读取 `http://127.0.0.1:3000` 的管理后台更新（在首页/产品/关于我们页面**下拉刷新**即刻生效）。
3. 正式发布前：
   - 将后端部署至带有 HTTPS 域名的服务器（如 `https://api.flolab.cn`），并在微信公众平台配置 `request` 与 `downloadFile` 合法域名；
   - 修改根目录 [config.js](config.js) 中的 `API_ORIGIN`；
   - 修改 [project.config.json](project.config.json) 中的 `appid` 为深屿科技正式小程序 AppID。

### 3. 浏览器快速离线预览（无需开发者工具）
直接双击打开 `preview/深屿科技小程序预览.html` 即可在任意桌面或手机浏览器中 1:1 交互体验（支持直接转发团队审阅）。

---

## 后端 API 接口速览

| 方法 | 路径 | 鉴权 | 说明 |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/health` | 公开 | 服务健康检查与最近更新时间 |
| `GET` | `/api/v1/bootstrap` | 公开 | 小程序一次性拉取全部品牌、板块、服务与产品数据 |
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

### 生产环境 Docker 一键部署
```bash
cd server
cp .env.example .env   # 修改 ADMIN_PASSWORD 与 TOKEN_SECRET
docker compose up -d --build
```
配合 Nginx 反向代理（HTTPS）指向 `127.0.0.1:3000`，即可作为深屿科技正式小程序线上后端长期运行。
