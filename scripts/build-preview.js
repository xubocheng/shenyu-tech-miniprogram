/**
 * 生成 1:1 还原深屿科技微信小程序（Apple 极简美学版）的单文件离线预览 HTML
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const { BRAND, HERO_STATS, CORE_MOATS, ABOUT_VISION, SUPPORTED_BUSINESS, PARTNERSHIP_INFO, TRUST_HIGHLIGHTS, TEAM_INTRO, CLIENTS, CONTACT } = require(path.join(rootDir, 'data/brand.js'));
const { DOMAINS, SERVICES } = require(path.join(rootDir, 'data/services.js'));
const { PRODUCTS } = require(path.join(rootDir, 'data/products.js'));

function toDataUri(relPath) {
  const full = path.join(rootDir, relPath);
  const ext = path.extname(relPath).toLowerCase();
  const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
  return `data:${mime};base64,` + fs.readFileSync(full).toString('base64');
}

const ASSETS = {
  tabHome: toDataUri('assets/icons/tab-home.png'),
  tabHomeActive: toDataUri('assets/icons/tab-home-active.png'),
  tabProducts: toDataUri('assets/icons/tab-products.png'),
  tabProductsActive: toDataUri('assets/icons/tab-products-active.png'),
  tabAbout: toDataUri('assets/icons/tab-about.png'),
  tabAboutActive: toDataUri('assets/icons/tab-about-active.png'),
  '/assets/visuals/hero-studio.jpg': toDataUri('assets/visuals/hero-studio.jpg'),
  '/assets/visuals/domain-research.jpg': toDataUri('assets/visuals/domain-research.jpg'),
  '/assets/visuals/domain-development.jpg': toDataUri('assets/visuals/domain-development.jpg'),
  '/assets/visuals/domain-design.jpg': toDataUri('assets/visuals/domain-design.jpg'),
  '/assets/visuals/prod-flolab.jpg': toDataUri('assets/visuals/prod-flolab.jpg'),
  '/assets/visuals/prod-floloo.jpg': toDataUri('assets/visuals/prod-floloo.jpg'),
  '/assets/visuals/prod-starbox.jpg': toDataUri('assets/visuals/prod-starbox.jpg'),
  '/assets/visuals/prod-quant.jpg': toDataUri('assets/visuals/prod-quant.jpg'),
  '/assets/visuals/prod-papermedia.jpg': toDataUri('assets/visuals/prod-papermedia.jpg'),
  '/assets/visuals/about-studio.jpg': toDataUri('assets/visuals/about-studio.jpg'),
  '/assets/icons/moat-gpu.png': toDataUri('assets/icons/moat-gpu.png'),
  '/assets/icons/moat-team.png': toDataUri('assets/icons/moat-team.png'),
  '/assets/icons/moat-engine.png': toDataUri('assets/icons/moat-engine.png'),
  '/assets/icons/moat-editable.png': toDataUri('assets/icons/moat-editable.png'),
  '/assets/icons/moat-shield.png': toDataUri('assets/icons/moat-shield.png'),
  '/assets/icons/moat-verified.png': toDataUri('assets/icons/moat-verified.png'),
  '/assets/icons/domain-research.png': toDataUri('assets/icons/domain-research.png'),
  '/assets/icons/domain-development.png': toDataUri('assets/icons/domain-development.png'),
  '/assets/icons/domain-design.png': toDataUri('assets/icons/domain-design.png')
};

const DATA = { BRAND, HERO_STATS, CORE_MOATS, ABOUT_VISION, SUPPORTED_BUSINESS, PARTNERSHIP_INFO, TRUST_HIGHLIGHTS, TEAM_INTRO, CLIENTS, CONTACT, DOMAINS, SERVICES, PRODUCTS, ASSETS };

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#FFFFFF">
<title>深屿科技｜微信小程序预览</title>
<style>
:root {
  --canvas: #FFFFFF;
  --surface: #F5F5F7;
  --surface-dark: #1D1D1F;
  --ink: #1D1D1F;
  --ink-2: #6E6E73;
  --ink-3: #86868B;
  --hairline: rgba(0, 0, 0, 0.08);
  --blue: #0071E3;
  --blue-dark: #2997FF;
  --sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Helvetica Neue", sans-serif;
}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
[hidden] { display: none !important; }
body {
  margin: 0;
  min-height: 100dvh;
  background: #F5F5F7;
  color: var(--ink);
  font-family: var(--sans);
  font-size: 14px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
button { font: inherit; border: 0; background: none; color: inherit; cursor: pointer; padding: 0; }
h1, h2, h3, p { margin: 0; }
.tabular-nums { font-variant-numeric: tabular-nums; }

/* 桌面端极简导览 */
.desktop-aside {
  width: 268px;
  margin-right: 64px;
  flex-shrink: 0;
}
.aside-brand {
  font-size: 15px;
  font-weight: 600;
  color: var(--ink-2);
  letter-spacing: 0.4px;
}
.desktop-aside h1 {
  margin-top: 14px;
  font-size: 36px;
  line-height: 1.18;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.desktop-aside p {
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ink-2);
}
.aside-links {
  margin-top: 28px;
  border-top: 1px solid var(--hairline);
}
.aside-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 0;
  border-bottom: 1px solid var(--hairline);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  transition: color .15s;
}
.aside-link:hover { color: var(--blue); }
.aside-link span:last-child { color: var(--ink-3); }
.aside-link:hover span:last-child { color: var(--blue); }

/* 手机真机画框 */
.phone {
  width: 393px;
  height: min(852px, calc(100dvh - 48px));
  min-height: 620px;
  background: var(--canvas);
  border: 9px solid #1D1D1F;
  border-radius: 48px;
  overflow: hidden;
  box-shadow: 0 36px 90px rgba(0, 0, 0, 0.14);
  position: relative;
  display: flex;
  flex-direction: column;
}

.status-bar {
  height: 38px; flex: none; padding: 0 26px 6px;
  display: flex; align-items: flex-end; justify-content: space-between;
  background: rgba(255, 255, 255, 0.88);
  color: var(--ink); font-size: 12px; font-weight: 600;
}
.topbar {
  height: 46px; flex: none; position: relative;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  color: var(--ink);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.nav-back {
  position: absolute; left: 10px; width: 34px; height: 34px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
.nav-back:hover { opacity: 0.55; }
.nav-back-chevron {
  width: 9px; height: 9px; border-left: 2px solid currentColor; border-bottom: 2px solid currentColor;
  transform: rotate(45deg); margin-left: 4px;
}
.nav-title { font-size: 15.5px; font-weight: 600; letter-spacing: 0.2px; }
.capsule {
  position: absolute; right: 14px; top: 9px; height: 28px; padding: 0 10px;
  border-radius: 14px; border: 1px solid rgba(0, 0, 0, 0.10);
  display: flex; align-items: center; gap: 10px; color: var(--ink);
}
.capsule:after { content:""; position:absolute; left:33px; top:6px; bottom:6px; width:1px; background:rgba(0,0,0,0.12); }
.cap-dots { font-size: 12px; letter-spacing: 1px; margin-top: -3px; }
.cap-circle { width: 13px; height: 13px; border: 1.6px solid currentColor; border-radius: 50%; position: relative; margin-left: 2px; }
.cap-circle:after { content:""; position:absolute; inset:3px; border-radius:50%; background:currentColor; }

/* 滚动视口 */
.viewport { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; background: #FFFFFF; }
.viewport::-webkit-scrollbar { display: none; }
.page { animation: fadeIn .16s ease; }
@keyframes fadeIn { from { opacity: .75; } to { opacity: 1; } }

/* iOS 半透明毛玻璃底栏 */
.tabbar-wrap {
  flex: none;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  border-top: 1px solid var(--hairline);
  padding: 8px 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-around;
}
.tabbar-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
}
.tabbar-icon { width: 22px; height: 22px; object-fit: contain; }
.tabbar-label { font-size: 10px; font-weight: 500; color: var(--ink-3); }
.tabbar-item.is-active .tabbar-label { color: var(--blue); font-weight: 600; }

.brand-footer { padding: 34px 20px 18px; text-align: center; font-size: 11px; color: var(--ink-3); letter-spacing: 0.6px; }

/* ==================== 首页 ==================== */
.hero { padding: 28px 22px 22px; }
.hero-kicker { font-size: 13px; font-weight: 600; color: var(--ink-2); }
.hero-title { margin-top: 8px; font-size: 38px; font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; color: var(--ink); }
.hero-sub { margin-top: 14px; font-size: 14.5px; line-height: 1.65; color: var(--ink-2); }
.hero-visual { width: 100%; height: 184px; margin-top: 20px; border-radius: 18px; display: block; object-fit: cover; background: var(--surface); }
.hero-stats {
  margin-top: 22px; padding-top: 20px; border-top: 1px solid var(--hairline);
  display: flex;
}
.stat { flex: 1; min-width: 0; }
.stat + .stat { border-left: 1px solid var(--hairline); padding-left: 12px; }
.stat-val { font-size: 22px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; }
.stat-unit { font-size: 13px; font-weight: 600; margin-left: 1px; }
.stat-lab { margin-top: 6px; font-size: 10.5px; color: var(--ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.section { padding: 26px 20px 0; }
.section-head { margin-bottom: 14px; }
.section-title { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; }
.section-lead { margin-top: 4px; font-size: 12.5px; color: var(--ink-2); }

.moat-hero { background: var(--surface-dark); border-radius: 18px; padding: 20px 19px; color: #F5F5F7; margin-bottom: 10px; }
.moat-hero-top { display: flex; align-items: center; justify-content: space-between; }
.moat-icon-lg { width: 30px; height: 30px; object-fit: contain; }
.moat-hero-metric { font-size: 13px; font-weight: 600; color: #F5F5F7; }
.moat-hero-title { margin-top: 13px; font-size: 18px; font-weight: 700; color: #fff; }
.moat-hero-desc { margin-top: 6px; font-size: 12.5px; line-height: 1.7; color: #A1A1A6; }

.moat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.moat-card { background: var(--surface); border-radius: 16px; padding: 16px 14px 15px; display: flex; flex-direction: column; }
.moat-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
.moat-card-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.moat-icon { width: 24px; height: 24px; object-fit: contain; flex-shrink: 0; }
.moat-metric { font-size: 10.5px; font-weight: 600; color: var(--ink-2); text-align: right; }
.moat-title { margin-top: 12px; font-size: 14.5px; font-weight: 700; color: var(--ink); line-height: 1.3; }
.moat-desc { margin-top: 5px; font-size: 11px; line-height: 1.65; color: var(--ink-2); }

.domain-title-row { display: flex; align-items: center; gap: 7px; }
.domain-icon { width: 21px; height: 21px; object-fit: contain; }
.domain-proof { margin-top: 7px; font-size: 11.5px; font-weight: 600; color: var(--ink); line-height: 1.55; }

.domain-stack { display: flex; flex-direction: column; gap: 12px; }
.domain-card {
  background: var(--surface); border-radius: 18px; overflow: hidden;
  text-align: left; width: 100%; transition: opacity .15s;
}
.domain-cover { width: 100%; height: 162px; display: block; object-fit: cover; }
.domain-inner { padding: 18px 19px 17px; }
.domain-card:hover { opacity: .88; }
.domain-top { display: flex; align-items: baseline; justify-content: space-between; }
.domain-name { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
.domain-count { font-size: 12px; color: var(--ink-3); font-weight: 500; }
.domain-desc { margin-top: 8px; font-size: 13px; line-height: 1.65; color: var(--ink-2); }
.domain-foot {
  margin-top: 15px; padding-top: 12px; border-top: 1px solid rgba(0,0,0,0.06);
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.domain-tagline { font-size: 11px; color: var(--ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.domain-link { font-size: 12.5px; font-weight: 500; color: var(--blue); flex-shrink: 0; }

.pro-card {
  background: var(--surface-dark); border-radius: 18px; overflow: hidden;
  color: #F5F5F7; text-align: left; width: 100%; transition: opacity .15s;
}
.pro-cover { width: 100%; height: 170px; display: block; object-fit: cover; }
.pro-inner { padding: 20px 20px 22px; }
.pro-card:hover { opacity: .94; }
.pro-kicker { font-size: 11.5px; font-weight: 600; color: #A1A1A6; }
.pro-title { margin-top: 7px; font-size: 24px; font-weight: 700; line-height: 1.22; letter-spacing: -0.02em; color: #fff; }
.pro-desc { margin-top: 9px; font-size: 12.5px; line-height: 1.7; color: #A1A1A6; }
.pro-link { display: inline-block; margin-top: 15px; font-size: 13.5px; font-weight: 500; color: var(--blue-dark); }

.trust-row {
  background: var(--surface); border-radius: 16px; padding: 18px;
  width: 100%; text-align: left; transition: opacity .15s;
}
.trust-row:hover { opacity: .88; }
.trust-title { font-size: 15px; font-weight: 600; }
.trust-sub { margin-top: 4px; font-size: 11.5px; color: var(--ink-2); }
.trust-link { display: inline-block; margin-top: 10px; font-size: 12.5px; font-weight: 500; color: var(--blue); }

/* ==================== 分段控制器 ==================== */
.seg-wrap { padding: 12px 20px 8px; }
.seg-track { display: flex; background: var(--surface); border-radius: 10px; padding: 3px; }
.seg-item {
  flex: 1; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
  font-size: 10.5px; font-weight: 500; color: var(--ink-2); white-space: nowrap; padding: 0 3px; transition: all .16s;
}
.seg-item.is-active { background: #fff; color: var(--ink); font-weight: 600; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }

/* ==================== 板块细分 ==================== */
.domain-head { padding: 18px 20px 18px; }
.domain-title { font-size: 28px; font-weight: 700; letter-spacing: -0.025em; }
.domain-sub { margin-top: 8px; font-size: 13px; line-height: 1.65; color: var(--ink-2); }
.domain-banner { width: 100%; height: 164px; margin-top: 16px; border-radius: 16px; display: block; object-fit: cover; background: var(--surface); }
.modules-wrap { padding: 4px 20px 0; }
.modules-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.module-card {
  background: var(--surface); border-radius: 16px; padding: 15px 14px 14px;
  display: flex; flex-direction: column; min-height: 138px; text-align: left; transition: opacity .15s;
}
.module-card:hover { opacity: .86; }
.module-no { font-size: 10.5px; font-weight: 600; color: var(--ink-3); }
.module-name { margin-top: 8px; font-size: 15px; font-weight: 600; line-height: 1.35; }
.module-short { margin-top: 6px; font-size: 11.5px; line-height: 1.6; color: var(--ink-2); flex: 1; }
.module-arrow { margin-top: 10px; font-size: 11.5px; font-weight: 500; color: var(--blue); }

/* ==================== 详情页 ==================== */
.detail-head { padding: 22px 22px 22px; border-bottom: 1px solid var(--hairline); }
.detail-cat { font-size: 12px; font-weight: 600; color: var(--ink-3); }
.detail-title { margin-top: 7px; font-size: 28px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.2; }
.detail-lead { margin-top: 9px; font-size: 14px; line-height: 1.65; color: var(--ink-2); }
.detail-body { padding: 6px 22px 0; }
.sec { margin-top: 28px; }
.sec-title { font-size: 19px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 12px; }
.prose { font-size: 13.5px; line-height: 1.85; color: #424245; text-align: justify; }
.group-label { display: block; margin-top: 18px; margin-bottom: 6px; font-size: 11.5px; font-weight: 600; color: var(--ink-3); }
.hairline-row { padding: 11px 0; border-bottom: 1px solid var(--hairline); font-size: 13px; }
.surface-card { background: var(--surface); border-radius: 16px; padding: 18px 17px; }
.case-media-card { padding: 0; overflow: hidden; }
.case-cover { width: 100%; height: 160px; display: block; object-fit: cover; }
.case-inner { padding: 17px 17px 18px; }
.card-kicker { font-size: 11px; font-weight: 600; color: var(--ink-3); }
.card-title { margin-top: 5px; font-size: 16px; font-weight: 600; line-height: 1.4; }
.card-copy { margin-top: 7px; font-size: 12.5px; line-height: 1.75; color: var(--ink-2); }
.card-metrics { margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.06); display: flex; flex-direction: column; gap: 4px; font-size: 11.5px; font-weight: 500; }
.link-note { display: inline-block; margin-top: 11px; font-size: 12px; font-weight: 500; color: var(--blue); }

.flow-list { border-top: 1px solid var(--hairline); }
.flow-row { display: flex; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--hairline); }
.flow-no { font-size: 11.5px; font-weight: 600; color: var(--ink-3); width: 22px; flex-shrink: 0; padding-top: 2px; }
.flow-title { font-size: 14px; font-weight: 600; }
.flow-desc { margin-top: 4px; font-size: 12px; line-height: 1.65; color: var(--ink-2); }
.milestone-list { margin-top: 13px; padding-top: 11px; border-top: 1px solid rgba(0,0,0,0.06); display: flex; flex-direction: column; gap: 7px; }
.milestone-row { display: flex; gap: 8px; font-size: 12.5px; }
.milestone-idx { font-size: 10.5px; font-weight: 600; color: var(--ink-3); padding-top: 2px; }
.guarantee-note { margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.06); font-size: 11.5px; line-height: 1.65; color: var(--ink-2); }

/* ==================== 产品页 ==================== */
.catalog-head { padding: 22px 22px 14px; }
.catalog-title { font-size: 35px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; }
.catalog-sub { margin-top: 8px; font-size: 13.5px; line-height: 1.6; color: var(--ink-2); }
.catalog-body { padding: 6px 20px 0; }
.product-list { display: flex; flex-direction: column; gap: 14px; }
.product-card { background: var(--surface); border-radius: 18px; overflow: hidden; color: var(--ink); text-align: left; }
.product-cover { width: 100%; height: 172px; display: block; object-fit: cover; }
.product-inner { padding: 18px 19px 19px; }
.product-card.is-dark { background: var(--surface-dark); color: #F5F5F7; }
.card-meta-row { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-2); font-weight: 600; }
.product-card.is-dark .card-meta-row { color: #A1A1A6; }
.product-name { margin-top: 8px; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; }
.product-tagline { margin-top: 6px; font-size: 13.5px; font-weight: 500; color: #424245; }
.product-card.is-dark .product-tagline { color: #E5E5EA; }
.product-summary { margin-top: 8px; font-size: 12px; line-height: 1.75; color: var(--ink-2); }
.product-card.is-dark .product-summary { color: #A1A1A6; }
.product-metrics { margin-top: 15px; padding-top: 13px; border-top: 1px solid var(--hairline); display: flex; gap: 8px; }
.product-card.is-dark .product-metrics { border-top-color: rgba(255,255,255,0.12); }
.p-metric { flex: 1; min-width: 0; }
.p-metric-val { font-size: 14px; font-weight: 600; }
.p-metric-lab { font-size: 9.5px; color: var(--ink-3); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.product-actions { margin-top: 17px; display: flex; align-items: center; gap: 16px; }
.btn-primary {
  height: 38px; padding: 0 18px; border-radius: 999px; background: var(--blue); color: #fff;
  font-size: 12.5px; font-weight: 500; display: inline-flex; align-items: center; justify-content: center;
}
.btn-link { font-size: 12.5px; font-weight: 500; color: var(--blue); }
.product-card.is-dark .btn-link { color: var(--blue-dark); }

/* ==================== 关于我们 ==================== */
.about-head { padding: 24px 22px 22px; border-bottom: 1px solid var(--hairline); }
.about-title { margin-top: 8px; font-size: 32px; font-weight: 700; line-height: 1.2; letter-spacing: -0.03em; }
.about-cover { width: 100%; height: 182px; margin-top: 18px; border-radius: 16px; display: block; object-fit: cover; background: var(--surface); }
.about-prose { margin-top: 15px; font-size: 13.5px; line-height: 1.85; color: #424245; text-align: justify; }
.team-card { background: var(--surface); border-radius: 16px; padding: 18px 17px; margin-bottom: 10px; }
.vision-card { background: var(--surface); border-radius: 16px; padding: 18px 17px; margin-bottom: 10px; }
.vision-card.is-dark { background: var(--surface-dark); color: #F5F5F7; }
.vision-card.is-dark .card-kicker { color: #A1A1A6; }
.vision-card.is-dark .card-copy { color: #F5F5F7; }
.client-wall { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 1px solid var(--hairline); border-left: 1px solid var(--hairline); }
.client-cell {
  min-height: 48px; padding: 8px; border-right: 1px solid var(--hairline); border-bottom: 1px solid var(--hairline);
  display: flex; align-items: center; justify-content: center; text-align: center;
  font-size: 12px; font-weight: 500; color: var(--ink-2);
}
.client-cell.is-inst { color: var(--ink); font-weight: 600; }
.ios-group { background: var(--surface); border-radius: 16px; padding: 0 17px; }
.ios-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid rgba(0,0,0,0.06); width: 100%; text-align: left; }
.ios-row:last-child { border-bottom: 0; }
.ios-label { font-size: 10.5px; color: var(--ink-3); }
.ios-val { margin-top: 3px; font-size: 13px; font-weight: 500; color: var(--ink); }
.ios-action { font-size: 12.5px; font-weight: 500; color: var(--blue); }

/* 咨询卡 */
.contact-card { border-radius: 18px; background: var(--surface-dark); padding: 24px 20px 22px; color: #F5F5F7; margin-top: 24px; }
.contact-title { font-size: 20px; font-weight: 600; color: #fff; }
.contact-sub { margin-top: 7px; font-size: 12.5px; line-height: 1.65; color: #A1A1A6; }
.contact-btn {
  margin-top: 17px; display: inline-flex; align-items: center; justify-content: center;
  height: 42px; padding: 0 19px; border-radius: 999px; background: #fff; color: var(--ink);
  font-size: 13px; font-weight: 600;
}
.contact-links { margin-top: 18px; border-top: 1px solid rgba(255,255,255,0.12); }
.c-link-row { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 12.5px; }
.c-link-row:last-child { border-bottom: 0; padding-bottom: 0; }

/* Toast */
.toast {
  position: absolute; z-index: 50; bottom: 84px; left: 50%; transform: translate(-50%, 6px);
  background: rgba(29, 29, 31, 0.92); color: #fff; padding: 9px 16px; border-radius: 999px;
  font-size: 12px; opacity: 0; pointer-events: none; transition: all .18s; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 900px) { .desktop-aside { display: none; } }
@media (max-width: 480px) {
  body { padding: 0; background: #fff; }
  .phone { width: 100%; height: 100dvh; border: 0; border-radius: 0; box-shadow: none; }
}
</style>
</head>
<body>
<aside class="desktop-aside">
  <div class="aside-brand">深屿科技 · SHENYU TECH</div>
  <h1>极简，<br>亦极致</h1>
  <p>纯白画布、克制留白与精密排版。无冗余色块，无多余装饰，在右侧真机框内体验全部页面。</p>
  <div class="aside-links">
    <button class="aside-link" onclick="go('home')"><span>首页</span><span>›</span></button>
    <button class="aside-link" onclick="go('domain/research')"><span>科研领域细分</span><span>›</span></button>
    <button class="aside-link" onclick="go('service/06')"><span>算法开发详情</span><span>›</span></button>
    <button class="aside-link" onclick="go('products')"><span>自研产品矩阵</span><span>›</span></button>
    <button class="aside-link" onclick="go('product/paper-media-suite')"><span>纸媒处理软件</span><span>›</span></button>
    <button class="aside-link" onclick="go('about')"><span>关于我们</span><span>›</span></button>
  </div>
</aside>

<div class="phone">
  <div class="status-bar"><span>9:41</span><span>5G</span></div>
  <header class="topbar" id="topbar"></header>
  <main class="viewport" id="viewport"></main>
  <nav class="tabbar-wrap" id="tabbar"></nav>
  <div class="toast" id="toast"></div>
</div>

<script>
const D = ${JSON.stringify(DATA)};
let current = 'home', historyStack = [], productFilter = 'all', toastTimer;

function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function imgSrc(p){ return D.ASSETS[p] || p; }
function showToast(msg){
  const el = document.getElementById('toast');
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.classList.add('show');
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}
function copyText(text, msg){
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(()=>{});
  showToast(msg || '已复制');
}
function go(route, push = true){
  if (push && current && current !== route) historyStack.push(current);
  current = route;
  render();
  document.getElementById('viewport').scrollTop = 0;
}
function back(){ go(historyStack.pop() || 'home', false); }

function contactHtml(heading, subtitle){
  const c = D.CONTACT;
  return \`<div class="contact-card">
    <div class="contact-title">\${esc(heading)}</div>
    <div class="contact-sub">\${esc(subtitle)}</div>
    <button class="contact-btn" onclick="copyText('\${esc(c.wechat)}','微信号已复制')">复制微信号 · \${esc(c.wechat)}</button>
    <div class="contact-links">
      <button class="c-link-row" onclick="copyText('\${esc(c.website)}','官网已复制')"><span style="color:#86868B">官网</span><span>\${esc(c.websiteDisplay)} ›</span></button>
    </div>
  </div>\`;
}

function renderHome(){
  const featuredMoat = (D.CORE_MOATS || []).find(m => m.featured) || D.CORE_MOATS[0];
  const moats = (D.CORE_MOATS || []).filter(m => !featuredMoat || m.id !== featuredMoat.id);
  return \`<div class="page">
    <section class="hero">
      <div class="hero-kicker">\${esc(D.BRAND.kicker)}</div>
      <h1 class="hero-title">\${esc(D.BRAND.heroTitleLine1)}<br>\${esc(D.BRAND.heroTitleLine2)}</h1>
      <p class="hero-sub">\${esc(D.BRAND.heroSubtitle)}</p>
      <img class="hero-visual" src="\${imgSrc('/assets/visuals/hero-studio.jpg')}" alt="">
      <div class="hero-stats">
        \${D.HERO_STATS.map(s => \`<div class="stat"><div class="stat-val tabular-nums">\${esc(s.value)}<span class="stat-unit">\${esc(s.unit)}</span></div><div class="stat-lab">\${esc(s.label)}</div></div>\`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head"><div class="section-title">为什么选择深屿</div><div class="section-lead">原生 AI 系统研发、底层算法攻坚与千卡级算力底座</div></div>
      \${featuredMoat ? \`<div class="moat-hero">
        <div class="moat-hero-top"><img class="moat-icon-lg" src="\${imgSrc(featuredMoat.icon)}" alt=""><span class="moat-hero-metric tabular-nums">\${esc(featuredMoat.metric)}</span></div>
        <div class="moat-hero-title">\${esc(featuredMoat.title)}</div>
        <div class="moat-hero-desc">\${esc(featuredMoat.desc)}</div>
      </div>\` : ''}
      <div class="moat-grid">
        \${moats.map(m => \`<div class="moat-card">
          <div class="moat-card-top"><img class="moat-icon" src="\${imgSrc(m.icon)}" alt=""><span class="moat-metric tabular-nums">\${esc(m.metric)}</span></div>
          <div class="moat-title">\${esc(m.title)}</div>
          <div class="moat-desc">\${esc(m.desc)}</div>
        </div>\`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head"><div class="section-title">三大核心板块</div><div class="section-lead">覆盖科研、工程与设计 19 项可编辑交付服务</div></div>
      <div class="domain-stack">
        \${D.DOMAINS.map(d => {
          const count = D.SERVICES.filter(s => s.domain === d.key).length;
          return \`<button class="domain-card" onclick="go('domain/\${d.key}')">
            <img class="domain-cover" src="\${imgSrc(d.coverImage)}" alt="">
            <div class="domain-inner">
              <div class="domain-top"><div class="domain-title-row"><img class="domain-icon" src="\${imgSrc(d.icon)}" alt=""><span class="domain-name">\${esc(d.name)}</span></div><span class="domain-count tabular-nums">\${count} 项细分</span></div>
              <div class="domain-desc">\${esc(d.subtitle)}</div>
              \${d.deliverableProof ? \`<div class="domain-proof">\${esc(d.deliverableProof)}</div>\` : ''}
              <div class="domain-foot"><span class="domain-tagline">\${esc(d.tagline)}</span><span class="domain-link">查看全部 ›</span></div>
            </div>
          </button>\`;
        }).join('')}
      </div>
    </section>

    <section class="section">
      <button class="pro-card" onclick="go('products')">
        <img class="pro-cover" src="\${imgSrc('/assets/visuals/prod-flolab.jpg')}" alt="">
        <div class="pro-inner">
          <div class="pro-kicker">自研产品矩阵</div>
          <div class="pro-title">从工具到平台，<br>皆为自研打磨</div>
          <div class="pro-desc">FloLab · 万智源流、Floloo · 智交所、星小匣、深屿量化平台与全生命周期纸媒处理软件。</div>
          <div class="pro-link">探索全部产品 ›</div>
        </div>
      </button>
    </section>

    <section class="section">
      <button class="trust-row" onclick="go('about')">
        <div class="trust-title">服务 \${D.CLIENTS.length}+ 所顶尖高校与科技企业</div>
        <div class="trust-sub">浙江大学、清华大学、复旦大学、哈佛大学、剑桥大学、中国中检、前方科技、科兴等</div>
        <div class="trust-link">了解团队与联系我们 ›</div>
      </button>
    </section>

    <div class="brand-footer">深屿科技 SHENYU TECH</div>
  </div>\`;
}

function renderDomain(key){
  const d = D.DOMAINS.find(x => x.key === key) || D.DOMAINS[0];
  const list = D.SERVICES.filter(s => s.domain === d.key);
  return \`<div class="page">
    <div class="seg-wrap"><div class="seg-track">
      \${D.DOMAINS.map(x => \`<button class="seg-item \${x.key===d.key?'is-active':''}" onclick="go('domain/\${x.key}', false)">\${esc(x.shortName)}</button>\`).join('')}
    </div></div>
    <div class="domain-head">
      <div class="domain-title">\${esc(d.name)}</div>
      <div class="domain-sub">\${esc(d.subtitle)}</div>
      <img class="domain-banner" src="\${imgSrc(d.coverImage)}" alt="">
    </div>
    <div class="modules-wrap">
      <div class="modules-grid">
        \${list.map(s => \`<button class="module-card" onclick="go('service/\${s.id}')">
          <span class="module-no tabular-nums">\${s.id}</span>
          <div class="module-name">\${esc(s.name)}</div>
          <div class="module-short">\${esc(s.short)}</div>
          <div class="module-arrow">了解详情 ›</div>
        </button>\`).join('')}
      </div>
      \${contactHtml('定制合作咨询','支持跨科研、软件与设计的联合定制方案。')}
      <div class="brand-footer">深屿科技 SHENYU TECH</div>
    </div>
  </div>\`;
}

function renderService(id){
  const s = D.SERVICES.find(x => x.id === id) || D.SERVICES[0];
  const d = D.DOMAINS.find(x => x.key === s.domain);
  return \`<div class="page">
    <div class="detail-head">
      <div class="detail-cat">\${esc(d.name)} · \${s.id}</div>
      <div class="detail-title">\${esc(s.name)}</div>
      <div class="detail-lead">\${esc(s.short)}</div>
    </div>
    <div class="detail-body">
      <div class="sec">
        <div class="sec-title">服务概述</div>
        <div class="prose">\${esc(s.intro)}</div>
        <span class="group-label">交付清单</span>
        \${s.deliverables.map(item => \`<div class="hairline-row">\${esc(item)}</div>\`).join('')}
      </div>
      <div class="sec">
        <div class="sec-title">代表案例</div>
        \${s.cases.map(c => \`<div class="surface-card case-media-card">
          <img class="case-cover" src="\${imgSrc(c.image || d.coverImage)}" alt="">
          <div class="case-inner">
            <div class="card-kicker">\${esc(c.tag)}</div>
            <div class="card-title">\${esc(c.title)}</div>
            <div class="card-copy">\${esc(c.summary)}</div>
            <div class="card-metrics">\${c.metrics.map(m => \`<div>\${esc(m)}</div>\`).join('')}</div>
          </div>
        </div>\`).join('')}
        <button class="link-note" onclick="copyText('\${esc(D.CONTACT.wechat)}','已复制微信号')">联系顾问获取完整脱敏案例 ›</button>
      </div>
      <div class="sec">
        <div class="sec-title">服务流程</div>
        <div class="flow-list">
          \${s.flow.map((f, i) => \`<div class="flow-row"><span class="flow-no tabular-nums">0\${i+1}</span><div><div class="flow-title">\${esc(f.title)}</div><div class="flow-desc">\${esc(f.desc)}</div></div></div>\`).join('')}
        </div>
      </div>
      <div class="sec">
        <div class="sec-title">付费说明</div>
        <div class="surface-card">
          <div class="card-title">\${esc(s.pricing.mode)}</div>
          <div class="card-copy">\${esc(s.pricing.reference)}</div>
          <div class="milestone-list">
            \${s.pricing.milestones.map((m, i) => \`<div class="milestone-row"><span class="milestone-idx tabular-nums">0\${i+1}</span><span>\${esc(m)}</span></div>\`).join('')}
          </div>
          <div class="guarantee-note">\${esc(s.pricing.guarantee)}</div>
        </div>
      </div>
      <div class="sec">
        <div class="sec-title">交付原则</div>
        <div class="flow-list">
          <div class="flow-row"><span class="flow-no tabular-nums">01</span><div><div class="flow-title">证据边界清晰</div><div class="flow-desc">所有研究、数据与技术方案严格以已有材料为准，区分已验证结论与待补证事项，不夸大、不代填。</div></div></div>
          <div class="flow-row"><span class="flow-no tabular-nums">02</span><div><div class="flow-title">全部可继续编辑</div><div class="flow-desc">拒绝一次性扁平图片或零散建议，交付 Word、PPT、SVG 矢量图或完整源码，方便团队后续复用迭代。</div></div></div>
          <div class="flow-row"><span class="flow-no tabular-nums">03</span><div><div class="flow-title">清单化里程碑保障</div><div class="flow-desc">签约前锁定交付物清单与验收标准，按节点确认后分期付款，支持保密协议（NDA）与正规对公开票。</div></div></div>
        </div>
      </div>
      \${contactHtml('咨询「'+s.name+'」','发送您的需求背景，我们将提供清晰的方案与报价。')}
      <div class="brand-footer">深屿科技 SHENYU TECH</div>
    </div>
  </div>\`;
}

function renderProducts(){
  const list = productFilter === 'all' ? D.PRODUCTS : D.PRODUCTS.filter(p => p.productGroup === productFilter);

  return \`<div class="page">
    <div class="catalog-head">
      <div class="catalog-title">产品</div>
      <div class="catalog-sub">自研产品是深屿工程实力的直接注脚——从科研工作台、企业智能化系统到微信原生应用，每一款都经过真实场景打磨</div>
    </div>
    <div class="seg-wrap"><div class="seg-track">
      <button class="seg-item \${productFilter==='all'?'is-active':''}" onclick="productFilter='all';render()">全部</button>
      <button class="seg-item \${productFilter==='platform'?'is-active':''}" onclick="productFilter='platform';render()">网站与平台</button>
      <button class="seg-item \${productFilter==='enterprise'?'is-active':''}" onclick="productFilter='enterprise';render()">企业智能化</button>
      <button class="seg-item \${productFilter==='miniapp'?'is-active':''}" onclick="productFilter='miniapp';render()">小游戏与小程序</button>
    </div></div>
    <div class="catalog-body">
      <div class="product-list">
        \${list.map(p => \`<div class="product-card \${p.darkTheme ? 'is-dark' : ''}" onclick="go('product/\${p.id}')">
          <img class="product-cover" src="\${imgSrc(p.coverImage)}" alt="">
          <div class="product-inner">
            <div class="card-meta-row"><span>\${esc(p.linkBadge)}</span><span>\${esc(p.statusText)}</span></div>
            <div class="product-name">\${esc(p.name)}</div>
            <div class="product-tagline">\${esc(p.tagline)}</div>
            <div class="product-summary">\${esc(p.summary)}</div>
            <div class="product-metrics">\${p.metrics.map(m => \`<div class="p-metric"><div class="p-metric-val tabular-nums">\${esc(m.value)}</div><div class="p-metric-lab">\${esc(m.label)}</div></div>\`).join('')}</div>
            <div class="product-actions">
              \${p.linkType === 'miniprogram'
                ? \`<button class="btn-primary" onclick="event.stopPropagation();showToast('微信端配置 AppID 后将一键直达 \${esc(p.name)}')">打开小程序</button>
                   <button class="btn-link" onclick="event.stopPropagation();go('product/\${p.id}')">了解更多 ›</button>\`
                : \`<button class="btn-primary" onclick="event.stopPropagation();go('product/\${p.id}')">查看说明</button>
                   <button class="btn-link" onclick="event.stopPropagation();\${p.websiteUrl ? "copyText('"+esc(p.websiteUrl)+"','官网链接已复制')" : "go('product/"+p.id+"')"}">\${p.websiteUrl ? '复制网址 ›' : '架构与演示 ›'}</button>\`
              }
            </div>
          </div>
        </div>\`).join('')}
      </div>
      <div class="brand-footer">深屿科技 SHENYU TECH</div>
    </div>
  </div>\`;
}

function renderProductDetail(id){
  const p = D.PRODUCTS.find(x => x.id === id) || D.PRODUCTS[0];
  return \`<div class="page">
    <div class="detail-head">
      <div class="detail-cat">\${esc(p.linkBadge)} · \${esc(p.statusText)}</div>
      <div class="detail-title">\${esc(p.name)}</div>
      <div class="detail-lead">\${esc(p.tagline)}</div>
      <img class="about-cover" src="\${imgSrc(p.coverImage)}" alt="">
      <div class="product-actions" style="margin-top:16px">
        \${p.linkType==='miniprogram' ? \`<button class="btn-primary" onclick="showToast('微信端将调用 wx.navigateToMiniProgram 跳转')">\${esc(p.ctaLabel)}</button>\` : ''}
        \${p.websiteUrl ? \`<button class="btn-link" onclick="copyText('\${esc(p.websiteUrl)}','官网地址已复制')">复制官网链接 ›</button>\` : ''}
      </div>
      <div class="hero-stats" style="margin-top:22px;padding-top:16px">
        \${p.metrics.map(m => \`<div class="stat"><div class="stat-val" style="font-size:15px">\${esc(m.value)}</div><div class="stat-lab">\${esc(m.label)}</div></div>\`).join('')}
      </div>
    </div>
    <div class="detail-body">
      <div class="sec"><div class="sec-title">产品概述</div><div class="prose">\${esc(p.summary)}</div></div>
      \${p.modules && p.modules.length ? \`<div class="sec"><div class="sec-title">功能板块</div><div style="border-top:1px solid var(--hairline)">\${p.modules.map(m => \`<div class="hairline-row"><div style="font-weight:600;color:var(--ink)">\${esc(m.name)}</div><div style="margin-top:4px;font-size:12px;color:var(--ink-2);line-height:1.65">\${esc(m.items)}</div></div>\`).join('')}</div></div>\` : ''}
      <div class="sec">
        <div class="sec-title">核心能力</div>
        \${p.features.map((f, i) => \`<div class="team-card"><div class="card-kicker tabular-nums">0\${i+1}</div><div class="card-title">\${esc(f.title)}</div><div class="card-copy">\${esc(f.desc)}</div></div>\`).join('')}
      </div>
      <div class="sec">
        <div class="sec-title">适用场景</div>
        <div style="border-top:1px solid var(--hairline)">\${p.scenarios.map(sc => \`<div class="hairline-row">\${esc(sc)}</div>\`).join('')}</div>
      </div>
      \${contactHtml('体验「'+p.name+'」','如需演示账号、私有化部署或定制开发，欢迎联系我们。')}
      <div class="brand-footer">深屿科技 SHENYU TECH</div>
    </div>
  </div>\`;
}

function renderAbout(){
  const c = D.CONTACT;
  const v = D.ABOUT_VISION || {};
  const pInfo = D.PARTNERSHIP_INFO || {};
  return \`<div class="page">
    <div class="about-head">
      <div class="hero-kicker">深屿科技 · 杭州</div>
      <h1 class="about-title">技术的深度，<br>与创作的温度</h1>
      <img class="about-cover" src="\${imgSrc('/assets/visuals/about-studio.jpg')}" alt="">
      <p class="about-prose">\${esc(D.TEAM_INTRO.summary)}</p>
    </div>
    <div class="detail-body">
      <div class="sec">
        <div class="sec-title">愿景与出发点</div>
        <div class="vision-card"><div class="card-kicker">为什么出发</div><div class="card-copy" style="text-align:justify">\${esc(v.whyWeStart)}</div></div>
        <div class="vision-card is-dark"><div class="card-kicker">走向哪里</div><div class="card-copy" style="text-align:justify">\${esc(v.whereWeGo)}</div></div>
      </div>
      <div class="sec">
        <div class="sec-title">我们支持的业务</div>
        <div class="flow-list">
          \${(D.SUPPORTED_BUSINESS || []).map(b => \`<div class="flow-row"><span class="flow-no tabular-nums">\${b.code}</span><div><div class="flow-title">\${esc(b.title)}</div><div class="flow-desc">\${esc(b.desc)}</div></div></div>\`).join('')}
        </div>
      </div>
      <div class="sec">
        <div class="sec-title">期待与谁同行</div>
        <div class="surface-card">
          <div class="card-kicker">我们欢迎这样的伙伴</div>
          <div class="milestone-list" style="margin-top:8px;padding-top:0;border-top:0">
            \${(pInfo.whoWeWelcome || []).map((w, i) => \`<div class="milestone-row"><span class="milestone-idx tabular-nums">0\${i+1}</span><span>\${esc(w)}</span></div>\`).join('')}
          </div>
          <div class="card-kicker" style="margin-top:16px">灵活的合作方式</div>
          <div style="margin-top:6px;border-top:1px solid rgba(0,0,0,0.08)">
            \${(pInfo.modes || []).map(m => \`<div style="padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.06)"><div style="font-size:13px;font-weight:600">\${esc(m.name)}</div><div style="margin-top:3px;font-size:11.5px;color:var(--ink-2)">\${esc(m.desc)}</div></div>\`).join('')}
          </div>
        </div>
      </div>
      <div class="sec">
        <div class="sec-title">我们的团队</div>
        \${D.TEAM_INTRO.groups.map(g => \`<div class="team-card"><div class="card-kicker">\${esc(g.membersNote)}</div><div class="card-title">\${esc(g.name)}</div><div class="card-copy">\${esc(g.desc)}</div></div>\`).join('')}
      </div>
      <div class="sec">
        <div class="sec-title">合作伙伴</div>
        <div class="client-wall">\${D.CLIENTS.map(cl => \`<div class="client-cell \${cl.type==='institution'?'is-inst':''}">\${esc(cl.name)}</div>\`).join('')}</div>
      </div>
      <div class="sec">
        <div class="sec-title">找到我们</div>
        <div class="ios-group">
          <button class="ios-row" onclick="showToast('微信端将一键打开地图导航')"><div><div class="ios-label">研发中心</div><div class="ios-val">\${esc(c.locationName)}</div></div><span class="ios-action">导航 ›</span></button>
          <button class="ios-row" onclick="copyText('\${esc(c.wechat)}','微信号已复制')"><div><div class="ios-label">商务微信</div><div class="ios-val">\${esc(c.wechat)}</div></div><span class="ios-action">复制 ›</span></button>
          <button class="ios-row" onclick="copyText('\${esc(c.email)}','邮箱已复制')"><div><div class="ios-label">商务邮箱</div><div class="ios-val">\${esc(c.email)}</div></div><span class="ios-action">复制 ›</span></button>
          <div class="ios-row"><div><div class="ios-label">响应时间</div><div class="ios-val">\${esc(c.workHours)}</div></div></div>
        </div>
        \${contactHtml('开启合作','添加商务微信，与我们的技术顾问直接沟通')}
      </div>
      <div class="brand-footer">深屿科技 SHENYU TECH</div>
    </div>
  </div>\`;
}

function render(){
  const topbar = document.getElementById('topbar');
  const viewport = document.getElementById('viewport');
  const tabbar = document.getElementById('tabbar');
  const isTab = current === 'home' || current === 'products' || current === 'about';

  let title = '深屿科技';
  if (current === 'products') title = '产品';
  else if (current === 'about') title = '关于我们';
  else if (current.startsWith('domain/')) title = (D.DOMAINS.find(x => x.key === current.split('/')[1]) || D.DOMAINS[0]).name;
  else if (current.startsWith('service/')) title = (D.SERVICES.find(x => x.id === current.split('/')[1]) || D.SERVICES[0]).name;
  else if (current.startsWith('product/')) title = (D.PRODUCTS.find(x => x.id === current.split('/')[1]) || D.PRODUCTS[0]).name;

  topbar.innerHTML = (isTab ? '' : '<button class="nav-back" onclick="back()"><span class="nav-back-chevron"></span></button>')
    + '<span class="nav-title">' + esc(title) + '</span>'
    + '<div class="capsule"><span class="cap-dots">•••</span><span class="cap-circle"></span></div>';

  tabbar.hidden = !isTab;
  if (isTab) {
    const tabs = [
      ['home', '首页', D.ASSETS.tabHome, D.ASSETS.tabHomeActive],
      ['products', '产品', D.ASSETS.tabProducts, D.ASSETS.tabProductsActive],
      ['about', '关于我们', D.ASSETS.tabAbout, D.ASSETS.tabAboutActive]
    ];
    tabbar.innerHTML = tabs.map(([r, label, ic, icA]) => {
      const active = current === r;
      return \`<button class="tabbar-item \${active?'is-active':''}" onclick="go('\${r}', false)">
        <img class="tabbar-icon" src="\${active?icA:ic}" alt="">
        <span class="tabbar-label">\${label}</span>
      </button>\`;
    }).join('');
  }

  if (current === 'home') viewport.innerHTML = renderHome();
  else if (current === 'products') viewport.innerHTML = renderProducts();
  else if (current === 'about') viewport.innerHTML = renderAbout();
  else if (current.startsWith('domain/')) viewport.innerHTML = renderDomain(current.split('/')[1]);
  else if (current.startsWith('service/')) viewport.innerHTML = renderService(current.split('/')[1]);
  else if (current.startsWith('product/')) viewport.innerHTML = renderProductDetail(current.split('/')[1]);
}
render();
</script>
</body>
</html>`;

fs.mkdirSync(path.join(rootDir, 'preview'), { recursive: true });
const outZh = path.join(rootDir, 'preview', '深屿科技小程序预览.html');
const outIdx = path.join(rootDir, 'preview', 'index.html');
fs.writeFileSync(outZh, html, 'utf8');
fs.writeFileSync(outIdx, html, 'utf8');
console.log('Apple-minimal preview rebuilt successfully!');
