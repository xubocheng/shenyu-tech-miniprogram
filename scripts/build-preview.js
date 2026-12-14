/**
 * 生成 1:1 还原微信小程序视觉与交互的单文件离线预览 HTML
 * 直接读取 data/brand.js、data/services.js、data/products.js 与 assets/ 中的真实资源，
 * 生成 preview/深屿科技小程序预览.html，双击即可在任意浏览器交互体验。
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const { BRAND, HERO_STATS, TRUST_HIGHLIGHTS, TEAM_INTRO, CLIENTS, CONTACT } = require(path.join(rootDir, 'data/brand.js'));
const { DOMAINS, SERVICES } = require(path.join(rootDir, 'data/services.js'));
const { PRODUCTS } = require(path.join(rootDir, 'data/products.js'));

function toDataUri(relPath) {
  const full = path.join(rootDir, relPath);
  const buf = fs.readFileSync(full);
  return 'data:image/png;base64,' + buf.toString('base64');
}

const ASSETS = {
  heroArt: toDataUri('assets/visuals/hero-isometric.png'),
  tabHome: toDataUri('assets/icons/tab-home.png'),
  tabHomeActive: toDataUri('assets/icons/tab-home-active.png'),
  tabProducts: toDataUri('assets/icons/tab-products.png'),
  tabProductsActive: toDataUri('assets/icons/tab-products-active.png'),
  tabAbout: toDataUri('assets/icons/tab-about.png'),
  tabAboutActive: toDataUri('assets/icons/tab-about-active.png')
};

const DATA = {
  BRAND,
  HERO_STATS,
  TRUST_HIGHLIGHTS,
  TEAM_INTRO,
  CLIENTS,
  CONTACT,
  DOMAINS,
  SERVICES,
  PRODUCTS,
  ASSETS
};

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0B1426">
<title>深屿科技｜官方品牌与服务展示小程序预览</title>
<style>
:root {
  --bg-paper: #F5F7FB;
  --bg-card: #FFFFFF;
  --bg-navy: #0B1426;
  --ink-primary: #132033;
  --ink-secondary: #53637A;
  --ink-muted: #8492A6;
  --line-subtle: #E6ECF4;
  --accent-blue: #2868D9;
  --accent-gold: #C9A96E;
  --sans: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
[hidden] { display: none !important; }
body {
  margin: 0;
  min-height: 100dvh;
  background: radial-gradient(circle at 20% 20%, #E7EEF8 0%, #DCE4F0 100%);
  color: var(--ink-primary);
  font-family: var(--sans);
  font-size: 14px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
button { font: inherit; border: 0; background: none; color: inherit; cursor: pointer; padding: 0; }
h1, h2, h3, p { margin: 0; }
.tabular-nums { font-variant-numeric: tabular-nums; }

/* 桌面端左侧品牌导览 */
.desktop-aside {
  width: 280px;
  margin-right: 54px;
  flex-shrink: 0;
}
.aside-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.aside-monogram {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: linear-gradient(135deg, #2868D9, #5B9BFF);
  position: relative;
  box-shadow: 0 6px 18px rgba(40, 104, 217, 0.35);
}
.aside-monogram:before {
  content: "";
  position: absolute;
  width: 15px; height: 3px; border-radius: 3px; background: #fff;
  top: 9px; left: 7px;
}
.aside-monogram:after {
  content: "";
  position: absolute;
  width: 10px; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.85);
  bottom: 9px; left: 7px;
}
.aside-brand-text { font-size: 22px; font-weight: 700; letter-spacing: 1px; color: #0B1426; }
.aside-kicker { margin-top: 28px; font-size: 10px; font-weight: 700; letter-spacing: 2.4px; color: #75869E; }
.desktop-aside h1 { margin-top: 14px; font-size: 32px; line-height: 1.45; font-weight: 700; color: #0B1426; }
.desktop-aside p { margin-top: 16px; font-size: 13px; line-height: 1.9; color: #5D6E85; }
.aside-divider { width: 42px; height: 2px; background: linear-gradient(90deg, #2868D9, #C9A96E); margin: 26px 0 20px; }
.aside-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.aside-pill {
  padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,0.75);
  border: 1px solid #CFDCEB; font-size: 11px; color: #3A4D66; font-weight: 600;
  transition: all .15s;
}
.aside-pill:hover { background: #0B1426; color: #fff; border-color: #0B1426; }
.aside-foot { margin-top: 22px; font-size: 11px; color: #7C8CA2; letter-spacing: 0.6px; }

/* 手机模拟外壳 */
.phone {
  width: 400px;
  height: min(856px, calc(100dvh - 40px));
  min-height: 620px;
  background: var(--bg-paper);
  border: 8px solid #1C273B;
  border-radius: 44px;
  overflow: hidden;
  box-shadow: 0 34px 86px rgba(11, 20, 38, 0.24), 0 1px 0 rgba(255,255,255,0.5) inset;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* 状态栏 & 导航栏 */
.status-bar {
  height: 36px; flex: none; padding: 0 24px 6px;
  display: flex; align-items: flex-end; justify-content: space-between;
  background: var(--bg-navy); color: #fff; font-size: 12px; font-weight: 600;
  transition: background .2s, color .2s;
}
.topbar {
  height: 48px; flex: none; position: relative;
  display: flex; align-items: center; justify-content: center;
  background: var(--bg-navy); color: #fff;
  border-bottom: 1px solid transparent;
  transition: background .2s, color .2s;
}
.phone.light-header .status-bar,
.phone.light-header .topbar { background: rgba(255,255,255,0.97); color: var(--ink-primary); }
.phone.light-header .topbar { border-bottom-color: var(--line-subtle); }
.phone.light-header .capsule { border-color: #E2E8F2; }

.nav-back {
  position: absolute; left: 10px; width: 34px; height: 34px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
.nav-back:hover { background: rgba(128,148,178,0.14); }
.nav-back-chevron {
  width: 9px; height: 9px; border-left: 2px solid currentColor; border-bottom: 2px solid currentColor;
  transform: rotate(45deg); margin-left: 4px;
}
.nav-brand { display: flex; align-items: center; gap: 6px; }
.nav-monogram {
  width: 18px; height: 18px; border-radius: 5px;
  background: linear-gradient(135deg, #2868D9, #5B9BFF);
  position: relative; box-shadow: 0 2px 8px rgba(40,104,217,0.45);
}
.nav-monogram:before { content:""; position:absolute; width:9px; height:2px; border-radius:2px; background:#fff; top:5px; left:4px; }
.nav-monogram:after { content:""; position:absolute; width:6px; height:2px; border-radius:2px; background:#E8C98F; bottom:5px; left:4px; }
.brand-cn { font-size: 16px; font-weight: 700; letter-spacing: 0.8px; }
.brand-dot { opacity: .45; }
.brand-en { font-size: 10px; font-weight: 600; letter-spacing: 1.5px; opacity: .72; }
.nav-title { font-size: 16px; font-weight: 600; letter-spacing: 0.4px; }

.capsule {
  position: absolute; right: 14px; top: 9px; height: 28px; padding: 0 10px;
  border-radius: 14px; border: 1px solid rgba(255,255,255,0.22);
  display: flex; align-items: center; gap: 10px;
}
.capsule:after { content:""; position:absolute; left:33px; top:6px; bottom:6px; width:1px; background:currentColor; opacity:.16; }
.cap-dots { font-size: 12px; letter-spacing: 1px; margin-top: -3px; }
.cap-circle { width: 13px; height: 13px; border: 1.8px solid currentColor; border-radius: 50%; position: relative; margin-left: 2px; }
.cap-circle:after { content:""; position:absolute; inset:3px; border-radius:50%; background:currentColor; }

/* 滚动视口 */
.viewport {
  flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; position: relative;
}
.viewport::-webkit-scrollbar { display: none; }
.page { animation: fadeUp .18s ease; }
@keyframes fadeUp { from { opacity: .7; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

/* 悬浮毛玻璃 TabBar */
.tabbar-wrap {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 30;
  padding: 0 14px 14px; pointer-events: none;
}
.tabbar-glass {
  pointer-events: auto; height: 60px; border-radius: 19px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(215, 226, 240, 0.88);
  box-shadow: 0 10px 26px rgba(11, 20, 38, 0.11), 0 1px 0 rgba(255,255,255,0.9) inset;
  display: flex; align-items: center; justify-content: space-around; padding: 0 10px;
}
.tabbar-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; height: 100%;
}
.tabbar-pill {
  width: 48px; height: 27px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  transition: background .18s;
}
.tabbar-pill.is-active { background: #EBF2FE; }
.tabbar-icon { width: 21px; height: 21px; object-fit: contain; }
.tabbar-label { font-size: 10px; font-weight: 500; color: #8894A6; }
.tabbar-item.is-active .tabbar-label { color: #2868D9; font-weight: 600; }

/* 通用排版 */
.eyebrow { font-size: 9.5px; font-weight: 600; letter-spacing: 1.8px; text-transform: uppercase; line-height: 1.3; }
.tab-bottom { height: 90px; }
.detail-bottom { height: 34px; }
.brand-footer { display: flex; flex-direction: column; align-items: center; padding: 28px 16px 12px; }
.brand-footer-line { width: 34px; height: 1px; background: linear-gradient(90deg, transparent, #C2CFE0, transparent); margin-bottom: 12px; }
.brand-footer-row { display: flex; align-items: center; gap: 8px; }
.brand-footer-mark { font-size: 13px; font-weight: 700; letter-spacing: 1px; color: #5D6F88; }
.brand-footer-dot { width: 4px; height: 4px; border-radius: 50%; background: #C9A96E; }
.brand-footer-sub { font-size: 10px; color: #95A3B5; letter-spacing: 1px; }

/* ==================== 首页 ==================== */
.hero-section {
  position: relative; overflow: hidden;
  background: linear-gradient(168deg, #0B1426 0%, #101E38 62%, #162B4E 100%);
  color: #fff; padding: 14px 20px 0;
}
.hero-grid-bg {
  position: absolute; inset: 0;
  background-image: radial-gradient(rgba(146,174,236,0.22) 1px, transparent 1px);
  background-size: 17px 17px; opacity: .55; pointer-events: none;
}
.hero-glow-orb {
  position: absolute; width: 220px; height: 220px; right: -60px; top: -40px; border-radius: 50%;
  background: radial-gradient(circle, rgba(64,130,245,0.28) 0%, transparent 70%); pointer-events: none;
}
.hero-art {
  position: absolute; right: -14px; top: 14px; width: 162px; height: 170px; opacity: .94; pointer-events: none; object-fit: contain;
}
.hero-inner { position: relative; z-index: 2; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.14);
}
.hero-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: #C9A96E; box-shadow: 0 0 6px rgba(201,169,110,0.85); }
.hero-eyebrow { color: #B4C5DF; font-size: 8.5px; letter-spacing: 1.3px; }
.hero-title { margin-top: 14px; font-size: 32px; font-weight: 700; line-height: 1.32; letter-spacing: 1px; }
.hero-title-accent { color: #93B8FF; }
.hero-subtitle { margin-top: 11px; max-width: 235px; font-size: 12px; line-height: 1.85; color: #A9BAD2; }
.stats-bar {
  margin-top: 22px; padding: 16px 0 19px; border-top: 1px solid rgba(255,255,255,0.12);
  display: flex;
}
.stat-item { flex: 1; min-width: 0; }
.stat-item + .stat-item { border-left: 1px solid rgba(255,255,255,0.12); padding-left: 12px; }
.stat-num-row { display: flex; align-items: baseline; gap: 2px; }
.stat-num { font-size: 22px; font-weight: 700; line-height: 1.1; }
.stat-unit { font-size: 13px; font-weight: 600; color: #93B8FF; }
.stat-label { margin-top: 6px; font-size: 10px; color: #9FB1CA; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.quick-strip { display: flex; background: #fff; border-bottom: 1px solid var(--line-subtle); padding: 13px 10px; }
.quick-tab { flex: 1; display: flex; align-items: center; justify-content: center; gap: 5px; padding: 3px 0; }
.quick-tab + .quick-tab { border-left: 1px solid var(--line-subtle); }
.quick-dot { width: 6px; height: 6px; border-radius: 50%; }
.quick-name { font-size: 12.5px; font-weight: 600; }
.quick-count { font-size: 10px; color: var(--ink-muted); }

.content-wrap { padding: 20px 16px 0; }
.section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 13px; }
.section-eyebrow { display: block; color: var(--ink-muted); margin-bottom: 4px; }
.section-title { font-size: 19px; font-weight: 700; }
.section-meta { font-size: 11px; color: var(--ink-muted); }

.domain-list { display: flex; flex-direction: column; gap: 12px; }
.domain-card {
  position: relative; overflow: hidden; background: #fff; border-radius: 15px;
  border: 1px solid var(--line-subtle); padding: 17px 16px 15px;
  box-shadow: 0 5px 16px rgba(19,32,51,0.04); text-align: left; width: 100%;
  transition: transform .15s, border-color .15s;
}
.domain-card:hover { border-color: #B9CDE8; transform: translateY(-1px); }
.domain-accent-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; }
.domain-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.domain-index-pill {
  display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 999px;
  border: 1px solid transparent; font-size: 9px; font-weight: 700; letter-spacing: 0.8px;
}
.domain-name { margin-top: 8px; font-size: 19px; font-weight: 700; }
.domain-count-box { text-align: right; }
.domain-count-num { font-size: 23px; font-weight: 700; line-height: 1; }
.domain-count-unit { font-size: 9.5px; color: var(--ink-muted); margin-top: 3px; }
.domain-desc { margin-top: 8px; font-size: 12px; line-height: 1.75; color: var(--ink-secondary); }
.domain-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.domain-chip {
  padding: 5px 10px; border-radius: 6px; background: #F4F7FB; border: 1px solid #E5ECF5;
  font-size: 11px; color: #364860; font-weight: 500;
}
.domain-chip:hover { background: #E9F0FA; }
.domain-chip.chip-more { background: transparent; border-style: dashed; color: var(--ink-muted); }
.domain-card-foot {
  margin-top: 13px; padding-top: 11px; border-top: 1px solid #EEF2F7;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.domain-tagline { font-size: 10.5px; color: var(--ink-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.domain-enter { font-size: 11.5px; font-weight: 600; flex-shrink: 0; }

.products-banner {
  position: relative; overflow: hidden; margin-top: 16px; border-radius: 15px; width: 100%; text-align: left;
  background: linear-gradient(145deg, #0D1A32 0%, #152A4E 65%, #1E3E72 100%);
  padding: 18px 17px; color: #fff; box-shadow: 0 9px 22px rgba(11,20,38,0.14);
}
.banner-head { display: flex; align-items: flex-start; justify-content: space-between; }
.banner-eyebrow { color: #C9A96E; display: block; margin-bottom: 4px; }
.banner-title { font-size: 18px; font-weight: 700; }
.banner-cta {
  padding: 5px 11px; border-radius: 999px; background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.2); font-size: 11px;
}
.banner-desc { margin-top: 8px; font-size: 11.5px; color: #B4C5DF; line-height: 1.7; }
.banner-tags { display: flex; gap: 7px; margin-top: 12px; }
.banner-tag {
  flex: 1; padding: 8px; border-radius: 8px; background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
}
.banner-tag-name { font-size: 12px; font-weight: 600; }
.banner-tag-type { font-size: 9px; color: #93B8FF; margin-top: 2px; }

.trust-card {
  margin-top: 14px; border-radius: 15px; background: #EDF2FA; border: 1px solid #DCE6F5;
  padding: 17px 16px; width: 100%; text-align: left;
}
.trust-top { display: flex; align-items: center; justify-content: space-between; }
.trust-eyebrow { color: #5E7699; display: block; margin-bottom: 4px; }
.trust-title { font-size: 16px; font-weight: 700; }
.trust-arrow-circle {
  width: 32px; height: 32px; border-radius: 50%; background: #fff; color: #2868D9;
  display: grid; place-items: center; font-size: 14px; font-weight: 700;
  box-shadow: 0 3px 10px rgba(40,104,217,0.12);
}
.trust-marquee { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; }
.trust-client { padding: 4px 8px; border-radius: 5px; background: rgba(255,255,255,0.85); font-size: 10px; font-weight: 600; color: #465B76; }
.trust-foot { margin-top: 10px; font-size: 11px; color: #6B7E97; }

/* ==================== 板块细分页 ==================== */
.domain-switcher { display: flex; gap: 8px; padding: 10px 16px; background: #fff; border-bottom: 1px solid var(--line-subtle); }
.switch-pill {
  flex: 1; height: 34px; border-radius: 8px; background: #F4F6FA; border: 1px solid #E7ECF4;
  color: #5C6C82; font-size: 12.5px; font-weight: 600; display: flex; align-items: center; justify-content: center;
}
.domain-hero { padding: 18px 18px 19px; border-bottom: 1px solid var(--line-subtle); }
.domain-hero-top { display: flex; align-items: center; justify-content: space-between; }
.domain-hero-count { padding: 4px 10px; border-radius: 999px; border: 1px solid transparent; font-size: 13px; font-weight: 700; background: #fff; }
.domain-hero-title { margin-top: 8px; font-size: 24px; font-weight: 700; }
.domain-hero-sub { margin-top: 7px; font-size: 12px; line-height: 1.8; color: var(--ink-secondary); }
.modules-wrap { padding: 17px 15px 0; }
.modules-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 12px; }
.modules-title { font-size: 16px; font-weight: 700; }
.modules-hint { font-size: 10.5px; color: var(--ink-muted); }
.modules-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.module-card {
  background: #fff; border: 1px solid var(--line-subtle); border-radius: 13px; padding: 13px 12px 12px;
  display: flex; flex-direction: column; text-align: left; box-shadow: 0 4px 12px rgba(19,32,51,0.035);
}
.module-card:hover { border-color: #B4C8E6; }
.module-top { display: flex; align-items: center; justify-content: space-between; }
.module-badge { padding: 3px 8px; border-radius: 5px; font-size: 10.5px; font-weight: 700; }
.module-name { margin-top: 10px; font-size: 14.5px; font-weight: 700; line-height: 1.4; }
.module-note { margin-top: 4px; font-size: 10px; color: var(--ink-muted); }
.module-short { margin-top: 7px; font-size: 11px; line-height: 1.65; color: var(--ink-secondary); flex: 1; }
.module-foot { margin-top: 10px; padding-top: 8px; border-top: 1px solid #F0F3F8; font-size: 10.5px; font-weight: 600; }

/* ==================== 服务详情页 ==================== */
.detail-hero { position: relative; overflow: hidden; padding: 18px 18px 20px; border-bottom: 1px solid var(--line-subtle); }
.hero-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; position: relative; z-index: 2; }
.hero-cat-pill { padding: 4px 10px; border-radius: 999px; border: 1px solid transparent; background: #fff; font-size: 10.5px; font-weight: 600; }
.hero-name { margin-top: 11px; font-size: 24px; font-weight: 700; position: relative; z-index: 2; }
.hero-short { margin-top: 7px; font-size: 12.5px; color: var(--ink-secondary); line-height: 1.75; position: relative; z-index: 2; }
.hero-watermark { position: absolute; right: 14px; bottom: -12px; font-size: 82px; font-weight: 800; line-height: 1; opacity: .06; }
.detail-body { padding: 6px 16px 0; }
.detail-section { margin-top: 20px; }
.sec-head { display: flex; align-items: baseline; gap: 7px; margin-bottom: 10px; }
.sec-no { font-size: 12px; font-weight: 700; }
.sec-title { font-size: 16.5px; font-weight: 700; }
.card-block { background: #fff; border: 1px solid var(--line-subtle); border-radius: 13px; padding: 16px 15px; }
.intro-text { font-size: 13px; line-height: 1.95; color: #3E4F66; text-align: justify; }
.deliverables-wrap { margin-top: 14px; padding-top: 12px; border-top: 1px solid #EEF2F7; }
.sub-label { font-size: 11px; font-weight: 600; color: var(--ink-muted); margin-bottom: 8px; display: block; }
.deliver-item { display: flex; align-items: center; gap: 7px; margin-bottom: 6px; font-size: 12px; font-weight: 500; }
.deliver-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }
.case-card { background: #fff; border: 1px solid var(--line-subtle); border-radius: 13px; padding: 15px; }
.case-card-head { display: flex; align-items: center; justify-content: space-between; }
.case-tag { padding: 3px 8px; border-radius: 5px; font-size: 10px; font-weight: 600; }
.case-verified { font-size: 10px; color: var(--ink-muted); }
.case-title { margin-top: 9px; font-size: 15px; font-weight: 700; line-height: 1.45; }
.case-summary { margin-top: 6px; font-size: 12px; line-height: 1.85; color: var(--ink-secondary); }
.case-metrics { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.case-metric { padding: 4px 8px; border-radius: 5px; background: #F4F7FB; font-size: 10.5px; color: #384A63; font-weight: 500; }
.more-case-bar {
  margin-top: 10px; background: #EEF3FA; border: 1px solid #DCE6F5; border-radius: 10px;
  padding: 11px 13px; display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; text-align: left;
}
.more-case-text { font-size: 11px; color: #546883; line-height: 1.5; }
.more-case-link { font-size: 11px; font-weight: 600; flex-shrink: 0; }
.step-row { display: flex; gap: 11px; }
.step-rail { display: flex; flex-direction: column; align-items: center; width: 26px; flex-shrink: 0; }
.step-node { width: 24px; height: 24px; border-radius: 50%; border: 1px solid transparent; display: grid; place-items: center; font-size: 10px; font-weight: 700; flex-shrink: 0; }
.step-line { width: 1px; flex: 1; min-height: 22px; background: #E2EAF4; margin: 4px 0; }
.step-content { flex: 1; padding-bottom: 15px; }
.step-row:last-child .step-content { padding-bottom: 2px; }
.step-title { font-size: 14px; font-weight: 700; }
.step-desc { margin-top: 4px; font-size: 11.5px; line-height: 1.7; color: var(--ink-secondary); }
.pricing-card { background: #fff; border: 1px solid #DCE5F2; border-radius: 14px; overflow: hidden; }
.pricing-top { padding: 15px; background: linear-gradient(135deg, #F8FAFD, #EEF4FC); border-bottom: 1px solid #E5EDF8; }
.pricing-eyebrow { font-size: 9px; letter-spacing: 1.5px; color: #7D91AD; font-weight: 600; }
.pricing-mode { margin-top: 5px; font-size: 15px; font-weight: 700; }
.pricing-ref { margin-top: 4px; font-size: 11.5px; color: var(--ink-secondary); }
.pricing-milestones { padding: 13px 15px; }
.milestone-item { display: flex; align-items: flex-start; gap: 8px; margin-top: 8px; font-size: 12px; }
.milestone-num { width: 18px; height: 18px; border-radius: 50%; background: #EDF3FC; color: #2868D9; font-size: 10px; font-weight: 700; display: grid; place-items: center; flex-shrink: 0; margin-top: 2px; }
.pricing-guarantee { padding: 11px 15px 13px; background: #FAFBFD; border-top: 1px solid #EEF2F7; display: flex; align-items: flex-start; gap: 8px; font-size: 11px; color: var(--ink-secondary); }
.guarantee-badge { padding: 2px 6px; border-radius: 4px; background: rgba(201,169,110,0.18); color: #8E6A2A; font-size: 9.5px; font-weight: 700; flex-shrink: 0; margin-top: 2px; }

/* ==================== 产品页 & 产品详情 ==================== */
.catalog-hero { position: relative; overflow: hidden; background: #fff; padding: 18px 19px 17px; }
.catalog-watermark { position: absolute; right: 17px; top: 14px; font-size: 86px; font-weight: 800; line-height: 1; color: #EEF2F7; letter-spacing: -4px; }
.catalog-title { position: relative; z-index: 1; margin-top: 8px; font-size: 26px; font-weight: 700; line-height: 1.35; }
.catalog-sub { position: relative; z-index: 1; margin-top: 8px; font-size: 11.5px; line-height: 1.75; color: var(--ink-secondary); }
.filter-bar { display: flex; gap: 8px; padding: 8px 16px 13px; background: #fff; border-bottom: 1px solid var(--line-subtle); }
.filter-pill { flex: 1; height: 34px; border-radius: 8px; background: #F3F6FA; color: #6B7B90; font-size: 11.5px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 4px; }
.filter-pill.is-active { background: #0F1D35; color: #fff; }
.catalog-body { padding: 15px 15px 0; }
.product-list { display: flex; flex-direction: column; gap: 14px; }
.product-card { background: #fff; border-radius: 15px; border: 1px solid var(--line-subtle); overflow: hidden; box-shadow: 0 6px 18px rgba(19,32,51,0.055); }
.product-banner { position: relative; overflow: hidden; padding: 15px; color: #fff; }
.banner-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.banner-index { font-size: 9px; letter-spacing: 1px; color: rgba(255,255,255,0.72); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.type-badge { padding: 3px 8px; border-radius: 999px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.25); font-size: 9.5px; font-weight: 600; flex-shrink: 0; }
.banner-name-row { margin-top: 10px; display: flex; align-items: baseline; justify-content: space-between; }
.product-name { font-size: 20px; font-weight: 700; }
.product-status { font-size: 10px; color: #E2C58E; }
.product-tagline { margin-top: 5px; font-size: 11.5px; color: rgba(255,255,255,0.85); }
.product-body { padding: 14px 15px 15px; }
.product-summary { font-size: 12px; line-height: 1.8; color: var(--ink-secondary); }
.product-metrics { margin-top: 12px; padding: 10px 9px; border-radius: 10px; background: #F6F8FC; border: 1px solid #EAF0F7; display: flex; gap: 6px; }
.p-metric { flex: 1; min-width: 0; }
.p-metric + .p-metric { border-left: 1px solid #E3EAF3; padding-left: 7px; }
.p-metric-val { font-size: 13px; font-weight: 700; }
.p-metric-lab { font-size: 9.5px; color: var(--ink-muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.product-actions { margin-top: 12px; display: flex; gap: 8px; }
.btn-primary { flex: 1.3; height: 38px; border-radius: 9px; color: #fff; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 5px; }
.btn-ghost { flex: 1; height: 38px; border-radius: 9px; background: #F4F7FB; border: 1px solid #E2E9F3; color: #364860; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; }

.pdetail-hero { position: relative; overflow: hidden; padding: 14px 19px 22px; color: #fff; }
.hero-cta-row { margin-top: 16px; display: flex; gap: 8px; }
.hero-btn-primary { flex: 1; height: 41px; border-radius: 10px; background: #fff; color: #0F1D35; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 5px; }
.hero-btn-secondary { flex: 1; height: 41px; border-radius: 10px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28); color: #fff; font-size: 12.5px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.feature-card { background: #fff; border: 1px solid var(--line-subtle); border-radius: 12px; padding: 14px; margin-bottom: 9px; }
.feature-top { display: flex; align-items: center; gap: 8px; }
.feature-num { width: 24px; height: 24px; border-radius: 7px; font-size: 10.5px; font-weight: 700; display: grid; place-items: center; }
.feature-title { font-size: 14.5px; font-weight: 700; }
.feature-desc { margin-top: 7px; font-size: 12px; line-height: 1.8; color: var(--ink-secondary); }

/* ==================== 关于我们 ==================== */
.about-hero { position: relative; overflow: hidden; background: linear-gradient(165deg, #0B1426 0%, #11203B 65%, #172D54 100%); color: #fff; padding: 20px 21px 28px; }
.about-orbit { position: absolute; border-radius: 50%; border: 1px solid rgba(147,184,255,0.16); pointer-events: none; }
.orbit-1 { width: 220px; height: 220px; right: -85px; top: -20px; }
.orbit-2 { width: 165px; height: 165px; right: -58px; top: 8px; border-color: rgba(201,169,110,0.2); }
.about-title { margin-top: 12px; font-size: 28px; font-weight: 700; line-height: 1.42; }
.about-sub { margin-top: 11px; font-size: 12px; line-height: 1.85; color: #A7B8D1; }
.about-body { padding: 6px 16px 0; }
.about-section { margin-top: 22px; }
.ab-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 10px; }
.ab-title { font-size: 18px; font-weight: 700; }
.team-card { background: #fff; border: 1px solid var(--line-subtle); border-radius: 13px; padding: 15px; margin-bottom: 10px; }
.team-card-top { display: flex; align-items: center; gap: 10px; }
.team-index { width: 28px; height: 28px; border-radius: 8px; background: #0F1D35; color: #E2C58E; font-size: 11px; font-weight: 700; display: grid; place-items: center; }
.team-name { font-size: 15px; font-weight: 700; }
.team-en { font-size: 8.5px; letter-spacing: 1px; color: var(--ink-muted); }
.team-member-note { display: inline-block; margin-top: 9px; padding: 3px 8px; border-radius: 5px; background: #EDF3FC; color: #2868D9; font-size: 10px; font-weight: 600; }
.team-desc { margin-top: 7px; font-size: 12px; line-height: 1.8; color: var(--ink-secondary); }
.team-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 9px; }
.team-tag { padding: 3px 8px; border-radius: 999px; background: #F4F7FB; border: 1px solid #E5ECF5; font-size: 10px; color: #50627A; }
.cap-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.cap-card { background: #fff; border: 1px solid var(--line-subtle); border-radius: 12px; padding: 14px 12px; }
.cap-card.cap-featured { background: #EAF1FC; border-color: #D7E5FA; }
.cap-title { font-size: 14px; font-weight: 700; margin-top: 8px; }
.cap-desc { font-size: 10.5px; line-height: 1.75; color: var(--ink-secondary); margin-top: 6px; }
.client-wall {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  background: #fff; border-top: 1px solid #E2E8F0; border-left: 1px solid #E2E8F0;
  border-radius: 12px; overflow: hidden;
}
.client-cell {
  min-height: 50px; padding: 8px 9px; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;
  display: flex; align-items: center; justify-content: center; text-align: center;
  font-size: 12px; font-weight: 600; color: #53647A;
}
.client-cell.is-inst { color: #1D3458; font-weight: 700; }
.find-card { background: #fff; border: 1px solid var(--line-subtle); border-radius: 12px; padding: 14px 15px; margin-bottom: 9px; width: 100%; text-align: left; }
.find-label { font-size: 10px; color: var(--ink-muted); }
.find-val { margin-top: 4px; font-size: 14px; font-weight: 700; }
.find-sub { margin-top: 4px; font-size: 11px; color: var(--ink-secondary); }
.find-action { margin-top: 8px; font-size: 11px; font-weight: 600; color: #2868D9; }

/* 咨询卡片 */
.contact-card {
  position: relative; overflow: hidden; border-radius: 16px; margin-top: 20px;
  background: linear-gradient(155deg, #0D1930 0%, #132545 65%, #18325D 100%);
  padding: 20px 18px 16px; color: #fff; box-shadow: 0 11px 28px rgba(11,20,38,0.16);
}
.contact-eyebrow { font-size: 9px; letter-spacing: 1.8px; color: #C9A96E; font-weight: 600; }
.contact-title { margin-top: 5px; font-size: 18px; font-weight: 700; }
.contact-sub { margin-top: 5px; font-size: 11.5px; color: #A6B8D2; }
.contact-main { display: flex; align-items: center; gap: 14px; margin-top: 16px; }
.qr-box {
  width: 86px; height: 86px; flex-shrink: 0; border-radius: 11px; background: #fff; padding: 6px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; color: #132033;
}
.wechat-id { font-size: 15px; font-weight: 700; margin-top: 3px; }
.copy-btn {
  margin-top: 8px; display: inline-flex; align-items: center; gap: 5px; padding: 6px 13px; border-radius: 999px;
  background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.24); font-size: 11px; font-weight: 600; color: #fff;
}
.info-row {
  margin-top: 13px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: space-between; width: 100%; font-size: 11.5px; color: #E7EEF9;
}
.info-action { font-size: 10px; color: #C9A96E; padding: 2px 8px; border-radius: 999px; background: rgba(201,169,110,0.16); }

/* Toast */
.toast {
  position: absolute; z-index: 50; bottom: 86px; left: 50%; transform: translate(-50%, 8px);
  background: rgba(15, 29, 53, 0.94); color: #fff; padding: 9px 16px; border-radius: 10px;
  font-size: 12px; opacity: 0; pointer-events: none; transition: all .18s; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 900px) {
  .desktop-aside { display: none; }
}
@media (max-width: 480px) {
  body { padding: 0; background: var(--bg-paper); }
  .phone { width: 100%; height: 100dvh; border: 0; border-radius: 0; box-shadow: none; }
}
</style>
</head>
<body>
<aside class="desktop-aside">
  <div class="aside-brand">
    <div class="aside-monogram"></div>
    <span class="aside-brand-text">深屿科技</span>
  </div>
  <div class="aside-kicker">WECHAT MINI PROGRAM · LIVE PREVIEW</div>
  <h1>深海礁屿，<br>精密科技美学。</h1>
  <p>1:1 还原微信小程序真实数据与页面交互。可直接在右侧手机框内点击体验全部 3 个主页面、三大技术板块细分、19 项服务详情与 5 款自研产品。</p>
  <div class="aside-divider"></div>
  <div class="aside-pills">
    <button class="aside-pill" onclick="go('home')">首页</button>
    <button class="aside-pill" onclick="go('domain/research')">科研细分</button>
    <button class="aside-pill" onclick="go('service/06')">算法案例详情</button>
    <button class="aside-pill" onclick="go('products')">产品矩阵</button>
    <button class="aside-pill" onclick="go('product/paper-media-suite')">纸媒软件详情</button>
    <button class="aside-pill" onclick="go('about')">关于我们</button>
  </div>
  <div class="aside-foot">SHENYU TECH · 3 主页面 · 19 服务 · 5 自研产品</div>
</aside>

<div class="phone" id="phone">
  <div class="status-bar"><span>9:41</span><span>5G · 100%</span></div>
  <header class="topbar" id="topbar"></header>
  <main class="viewport" id="viewport"></main>
  <nav class="tabbar-wrap" id="tabbar"></nav>
  <div class="toast" id="toast"></div>
</div>

<script>
const D = ${JSON.stringify(DATA)};
let current = 'home', historyStack = [], productFilter = 'all', toastTimer;

function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function showToast(msg){
  const el = document.getElementById('toast');
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.classList.add('show');
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}
function copyText(text, msg){
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(()=>{});
  showToast(msg || '已复制到剪贴板');
}
function go(route, push = true){
  if (push && current && current !== route) historyStack.push(current);
  current = route;
  render();
  document.getElementById('viewport').scrollTop = 0;
}
function back(){
  const prev = historyStack.pop();
  go(prev || 'home', false);
}

function footerHtml(sub){
  return '<div class="brand-footer"><div class="brand-footer-line"></div><div class="brand-footer-row"><span class="brand-footer-mark">深屿科技</span><span class="brand-footer-dot"></span><span class="brand-footer-sub">' + esc(sub || 'SHENYU TECH · 科研 / 开发 / 设计') + '</span></div></div>';
}

function contactHtml(heading, subtitle, showLoc){
  const c = D.CONTACT;
  return \`<div class="contact-card">
    <div class="contact-eyebrow">DIRECT CONSULTATION</div>
    <div class="contact-title">\${esc(heading)}</div>
    <div class="contact-sub">\${esc(subtitle)}</div>
    <div class="contact-main">
      <button class="qr-box" onclick="copyText('\${esc(c.wechat)}','微信号已复制，去微信添加')">
        <strong style="font-size:11px;letter-spacing:1px;">WECHAT</strong>
        <span style="font-size:9px;color:#74849B;margin-top:4px;">点击复制微信</span>
      </button>
      <div style="flex:1;min-width:0;">
        <div style="font-size:10px;color:#93B5F6;">商务微信 · 1对1顾问</div>
        <div class="wechat-id">\${esc(c.wechat)}</div>
        <div style="font-size:10px;color:#9EB0CA;margin-top:2px;">\${esc(c.wechatNote)}</div>
        <button class="copy-btn" onclick="copyText('\${esc(c.wechat)}','微信号已复制，去微信添加')">复制微信号 <span style="color:#C9A96E">→</span></button>
      </div>
    </div>
    <button class="info-row" onclick="copyText('\${esc(c.website)}','官网地址已复制')">
      <span style="color:#9EB0CA">官方网站</span><span>\${esc(c.websiteDisplay)} <span class="info-action">复制</span></span>
    </button>
    \${showLoc ? \`<button class="info-row" onclick="copyText('\${esc(c.email)}','商务邮箱已复制')"><span style="color:#9EB0CA">商务邮箱</span><span>\${esc(c.email)} <span class="info-action">复制</span></span></button>
    <button class="info-row" onclick="showToast('微信端将一键唤起地图导航至研发中心')"><span style="color:#9EB0CA">研发中心</span><span>\${esc(c.locationName)} <span class="info-action">导航</span></span></button>\` : ''}
  </div>\`;
}

function renderHome(){
  const domainsHtml = D.DOMAINS.map(d => {
    const items = D.SERVICES.filter(s => s.domain === d.key);
    const countStr = String(items.length).padStart(2, '0');
    const chips = items.slice(0, 4).map(s => \`<span class="domain-chip" onclick="event.stopPropagation();go('service/\${s.id}')">\${esc(s.name)}</span>\`).join('')
      + (items.length > 4 ? \`<span class="domain-chip chip-more">+\${items.length - 4} 更多</span>\` : '');
    return \`<div class="domain-card" onclick="go('domain/\${d.key}')">
      <div class="domain-accent-bar" style="background:\${d.color}"></div>
      <div class="domain-card-top">
        <div>
          <span class="domain-index-pill" style="color:\${d.color};background:\${d.tint};border-color:\${d.borderTint}">\${d.index} / \${d.en}</span>
          <div class="domain-name">\${esc(d.name)}</div>
        </div>
        <div class="domain-count-box">
          <div class="domain-count-num tabular-nums" style="color:\${d.color}">\${countStr}</div>
          <div class="domain-count-unit">项细分</div>
        </div>
      </div>
      <div class="domain-desc">\${esc(d.subtitle)}</div>
      <div class="domain-chips">\${chips}</div>
      <div class="domain-card-foot">
        <span class="domain-tagline">\${esc(d.tagline)}</span>
        <span class="domain-enter" style="color:\${d.color}">进入细分板块 →</span>
      </div>
    </div>\`;
  }).join('');

  return \`<div class="page">
    <section class="hero-section">
      <div class="hero-grid-bg"></div>
      <div class="hero-glow-orb"></div>
      <img class="hero-art" src="\${D.ASSETS.heroArt}" alt="">
      <div class="hero-inner">
        <div class="hero-badge"><span class="hero-badge-dot"></span><span class="eyebrow hero-eyebrow">\${esc(D.BRAND.heroEyebrow)}</span></div>
        <h1 class="hero-title">\${esc(D.BRAND.heroTitleLine1)}<br>\${esc(D.BRAND.heroTitleLine2)}<span class="hero-title-accent">\${esc(D.BRAND.heroTitleAccent)}</span></h1>
        <p class="hero-subtitle">\${esc(D.BRAND.heroSubtitle)}</p>
        <div class="stats-bar">
          \${D.HERO_STATS.map(s => \`<div class="stat-item"><div class="stat-num-row tabular-nums"><span class="stat-num">\${esc(s.value)}</span><span class="stat-unit">\${esc(s.unit)}</span></div><div class="stat-label">\${esc(s.label)}</div></div>\`).join('')}
        </div>
      </div>
    </section>
    <div class="quick-strip">
      \${D.DOMAINS.map(d => \`<button class="quick-tab" onclick="go('domain/\${d.key}')"><span class="quick-dot" style="background:\${d.color}"></span><span class="quick-name">\${esc(d.name)}</span><span class="quick-count tabular-nums">\${String(D.SERVICES.filter(s=>s.domain===d.key).length).padStart(2,'0')}</span></button>\`).join('')}
    </div>
    <div class="content-wrap">
      <div class="section-head">
        <div><span class="eyebrow section-eyebrow">CORE CAPABILITIES</span><div class="section-title">三大核心技术板块</div></div>
        <span class="section-meta tabular-nums">03 大板块 · 19 项服务</span>
      </div>
      <div class="domain-list">\${domainsHtml}</div>
      <button class="products-banner" onclick="go('products')">
        <div class="banner-head">
          <div><span class="eyebrow banner-eyebrow">SELF-DEVELOPED PRODUCTS</span><div class="banner-title">深屿自研产品矩阵</div></div>
          <span class="banner-cta">全部产品 →</span>
        </div>
        <div class="banner-desc">FloLab · Floloo · 星小匣 · 深屿量化平台 · 全生命周期纸媒处理软件</div>
        <div class="banner-tags">
          \${D.PRODUCTS.slice(0,3).map(p => \`<div class="banner-tag"><div class="banner-tag-name">\${esc(p.name)}</div><div class="banner-tag-type">\${esc(p.linkBadge)}</div></div>\`).join('')}
        </div>
      </button>
      <button class="trust-card" onclick="go('about')">
        <div class="trust-top">
          <div><span class="eyebrow trust-eyebrow">TRUSTED BY \${D.CLIENTS.length}+ INSTITUTIONS</span><div class="trust-title">每份交付，都有专业支撑</div></div>
          <span class="trust-arrow-circle">→</span>
        </div>
        <div class="trust-marquee">\${D.CLIENTS.slice(0,8).map(c => \`<span class="trust-client">\${esc(c.name)}</span>\`).join('')}</div>
        <div class="trust-foot">了解深屿科技团队、核心算力与全部合作伙伴</div>
      </button>
      \${footerHtml()}
    </div>
    <div class="tab-bottom"></div>
  </div>\`;
}

function renderDomain(key){
  const d = D.DOMAINS.find(x => x.key === key) || D.DOMAINS[0];
  const list = D.SERVICES.filter(s => s.domain === d.key);
  return \`<div class="page">
    <div class="domain-switcher">
      \${D.DOMAINS.map(x => \`<button class="switch-pill" style="\${x.key===d.key ? 'background:'+x.color+';color:#fff;border-color:'+x.color : ''}" onclick="go('domain/\${x.key}', false)">\${esc(x.name)}</button>\`).join('')}
    </div>
    <div class="domain-hero" style="background:linear-gradient(135deg,\${d.tint},#fff);border-bottom-color:\${d.borderTint}">
      <div class="domain-hero-top">
        <span class="eyebrow" style="color:\${d.color}">\${d.index} / \${d.en}</span>
        <span class="domain-hero-count tabular-nums" style="color:\${d.color};border-color:\${d.borderTint}">\${String(list.length).padStart(2,'0')} 项服务</span>
      </div>
      <div class="domain-hero-title">\${esc(d.name)}</div>
      <div class="domain-hero-sub">\${esc(d.subtitle)}</div>
    </div>
    <div class="modules-wrap">
      <div class="modules-head"><span class="modules-title">细分服务模块</span><span class="modules-hint">点击查看案例、流程与付费说明</span></div>
      <div class="modules-grid">
        \${list.map(s => \`<button class="module-card" onclick="go('service/\${s.id}')">
          <div class="module-top"><span class="module-badge tabular-nums" style="color:\${d.color};background:\${d.tint}">\${s.id}</span><span style="color:\${d.color};font-weight:700">→</span></div>
          <div class="module-name">\${esc(s.name)}</div>
          <div class="module-note">\${esc(s.homeNote)}</div>
          <div class="module-short">\${esc(s.short)}</div>
          <div class="module-foot" style="color:\${d.color}">查看案例与报价</div>
        </button>\`).join('')}
      </div>
      \${contactHtml('未找到您的定制需求？','深屿科技支持跨科研、软件与设计的联合定制方案，欢迎直接沟通。',false)}
      \${footerHtml()}
    </div>
    <div class="detail-bottom"></div>
  </div>\`;
}

function renderService(id){
  const s = D.SERVICES.find(x => x.id === id) || D.SERVICES[0];
  const d = D.DOMAINS.find(x => x.key === s.domain);
  return \`<div class="page">
    <div class="detail-hero" style="background:linear-gradient(135deg,\${d.tint},#fff);border-bottom-color:\${d.borderTint}">
      <div class="hero-top-row">
        <span class="hero-cat-pill" style="color:\${d.color};border-color:\${d.borderTint}">\${esc(d.name)} / \${s.id}</span>
        <span class="eyebrow" style="color:var(--ink-muted)">\${s.en}</span>
      </div>
      <div class="hero-name">\${esc(s.name)}</div>
      <div class="hero-short">\${esc(s.short)}</div>
      <div class="hero-watermark tabular-nums" style="color:\${d.color}">\${s.id}</div>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${d.color}">01</span><span class="sec-title">服务介绍与交付物</span></div>
        <div class="card-block">
          <div class="intro-text">\${esc(s.intro)}</div>
          <div class="deliverables-wrap">
            <span class="sub-label">标准交付清单</span>
            \${s.deliverables.map(item => \`<div class="deliver-item"><span class="deliver-dot" style="background:\${d.color}"></span><span>\${esc(item)}</span></div>\`).join('')}
          </div>
        </div>
      </div>
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${d.color}">02</span><span class="sec-title">代表案例展示</span></div>
        \${s.cases.map(c => \`<div class="case-card">
          <div class="case-card-head"><span class="case-tag" style="color:\${d.color};background:\${d.tint}">\${esc(c.tag)}</span><span class="case-verified">真实项目沉淀</span></div>
          <div class="case-title">\${esc(c.title)}</div>
          <div class="case-summary">\${esc(c.summary)}</div>
          <div class="case-metrics">\${c.metrics.map(m => \`<span class="case-metric"><strong style="color:\${d.color}">✓</strong> \${esc(m)}</span>\`).join('')}</div>
        </div>\`).join('')}
        <button class="more-case-bar" onclick="copyText('\${esc(D.CONTACT.wechat)}','已复制微信号，欢迎联系查阅脱敏案例')">
          <span class="more-case-text">涉及保密协议的高校与企业完整脱敏案例，可联系顾问定向查阅</span>
          <span class="more-case-link" style="color:\${d.color}">获取案例 →</span>
        </button>
      </div>
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${d.color}">03</span><span class="sec-title">服务过程流程</span></div>
        <div class="card-block">
          \${s.flow.map((f, i) => \`<div class="step-row">
            <div class="step-rail">
              <div class="step-node tabular-nums" style="background:\${d.tint};color:\${d.color};border-color:\${d.borderTint}">0\${i+1}</div>
              \${i < s.flow.length - 1 ? '<div class="step-line"></div>' : ''}
            </div>
            <div class="step-content"><div class="step-title">\${esc(f.title)}</div><div class="step-desc">\${esc(f.desc)}</div></div>
          </div>\`).join('')}
        </div>
      </div>
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${d.color}">04</span><span class="sec-title">付费说明与服务保障</span></div>
        <div class="pricing-card">
          <div class="pricing-top">
            <div class="pricing-eyebrow">TRANSPARENT PRICING</div>
            <div class="pricing-mode">\${esc(s.pricing.mode)}</div>
            <div class="pricing-ref">\${esc(s.pricing.reference)}</div>
          </div>
          <div class="pricing-milestones">
            <span class="sub-label" style="margin-bottom:2px">付款节点说明</span>
            \${s.pricing.milestones.map((m, i) => \`<div class="milestone-item"><span class="milestone-num">\${i+1}</span><span>\${esc(m)}</span></div>\`).join('')}
          </div>
          <div class="pricing-guarantee"><span class="guarantee-badge">交付保障</span><span>\${esc(s.pricing.guarantee)}</span></div>
        </div>
      </div>
      \${contactHtml('咨询「' + s.name + '」','发送您的需求背景或资料，我们将在第一时间提供清晰方案与报价单。',false)}
      \${footerHtml()}
    </div>
    <div class="detail-bottom"></div>
  </div>\`;
}

function renderProducts(){
  const list = productFilter === 'all' ? D.PRODUCTS
    : productFilter === 'miniprogram' ? D.PRODUCTS.filter(p => p.linkType === 'miniprogram')
    : D.PRODUCTS.filter(p => p.linkType !== 'miniprogram');
  const miniCount = D.PRODUCTS.filter(p => p.linkType === 'miniprogram').length;
  const softCount = D.PRODUCTS.length - miniCount;

  return \`<div class="page">
    <div class="catalog-hero">
      <span class="eyebrow" style="color:var(--ink-muted)">SELF-DEVELOPED PRODUCTS</span>
      <div class="catalog-watermark tabular-nums">0\${D.PRODUCTS.length}</div>
      <div class="catalog-title">深屿自研<br>产品矩阵。</div>
      <div class="catalog-sub">微信小程序一键直达，软件与 Web 平台可在内部深度查阅架构与功能说明。</div>
    </div>
    <div class="filter-bar">
      <button class="filter-pill \${productFilter==='all'?'is-active':''}" onclick="productFilter='all';render()">全部产品 <small>\${D.PRODUCTS.length}</small></button>
      <button class="filter-pill \${productFilter==='miniprogram'?'is-active':''}" onclick="productFilter='miniprogram';render()">微信小程序 <small>\${miniCount}</small></button>
      <button class="filter-pill \${productFilter==='software'?'is-active':''}" onclick="productFilter='software';render()">平台与软件 <small>\${softCount}</small></button>
    </div>
    <div class="catalog-body">
      <div class="product-list">
        \${list.map(p => \`<div class="product-card" onclick="go('product/\${p.id}')">
          <div class="product-banner" style="background:\${p.heroGradient}">
            <div class="banner-top"><span class="banner-index">\${p.index} / \${p.enName}</span><span class="type-badge">\${esc(p.linkBadge)}</span></div>
            <div class="banner-name-row"><span class="product-name">\${esc(p.name)}</span><span class="product-status">\${esc(p.statusText)}</span></div>
            <div class="product-tagline">\${esc(p.tagline)}</div>
          </div>
          <div class="product-body">
            <div class="product-summary">\${esc(p.summary)}</div>
            <div class="product-metrics">
              \${p.metrics.map(m => \`<div class="p-metric"><div class="p-metric-val tabular-nums" style="color:\${p.accentColor}">\${esc(m.value)}</div><div class="p-metric-lab">\${esc(m.label)}</div></div>\`).join('')}
            </div>
            <div class="product-actions">
              \${p.linkType === 'miniprogram'
                ? \`<button class="btn-primary" style="background:\${p.accentColor}" onclick="event.stopPropagation();showToast('微信端配置 AppID 后将一键直达 \${esc(p.name)} 小程序')">打开小程序 ↗</button>
                   <button class="btn-ghost" onclick="event.stopPropagation();go('product/\${p.id}')">查看详情</button>\`
                : \`<button class="btn-primary" style="background:\${p.accentColor}" onclick="event.stopPropagation();go('product/\${p.id}')">内部查阅说明 →</button>
                   <button class="btn-ghost" onclick="event.stopPropagation();\${p.websiteUrl ? "copyText('"+esc(p.websiteUrl)+"','官网链接已复制')" : "go('product/"+p.id+"')"}">\${p.websiteUrl ? '复制网址' : '架构与演示'}</button>\`
              }
            </div>
          </div>
        </div>\`).join('')}
      </div>
      \${footerHtml('SHENYU TECH · 自研产品生态')}
    </div>
    <div class="tab-bottom"></div>
  </div>\`;
}

function renderProductDetail(id){
  const p = D.PRODUCTS.find(x => x.id === id) || D.PRODUCTS[0];
  return \`<div class="page">
    <div class="pdetail-hero" style="background:\${p.heroGradient}">
      <div class="banner-top"><span class="type-badge">\${esc(p.linkBadge)}</span><span class="product-status">\${esc(p.statusText)}</span></div>
      <div class="eyebrow" style="margin-top:14px;color:rgba(255,255,255,0.65)">\${p.enName}</div>
      <div style="margin-top:6px;font-size:26px;font-weight:700">\${esc(p.name)}</div>
      <div style="margin-top:7px;font-size:12.5px;color:rgba(255,255,255,0.85)">\${esc(p.tagline)}</div>
      <div class="stats-bar" style="margin-top:16px;padding:14px 0 0">
        \${p.metrics.map(m => \`<div class="stat-item"><div class="stat-num" style="font-size:15px">\${esc(m.value)}</div><div class="stat-label">\${esc(m.label)}</div></div>\`).join('')}
      </div>
      <div class="hero-cta-row">
        \${p.linkType==='miniprogram' ? \`<button class="hero-btn-primary" onclick="showToast('微信端将调用 wx.navigateToMiniProgram 跳转')">\${esc(p.ctaLabel)} ↗</button>\` : ''}
        \${p.websiteUrl ? \`<button class="hero-btn-secondary" onclick="copyText('\${esc(p.websiteUrl)}','官网地址已复制')">复制官网链接</button>\` : ''}
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${p.accentColor}">01</span><span class="sec-title">产品定位与概述</span></div>
        <div class="card-block">
          <span class="case-tag" style="color:\${p.accentColor};background:\${p.accentTint};display:inline-block;margin-bottom:9px">\${esc(p.categoryLabel)}</span>
          <div class="intro-text">\${esc(p.summary)}</div>
        </div>
      </div>
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${p.accentColor}">02</span><span class="sec-title">核心能力与架构亮点</span></div>
        \${p.features.map((f, i) => \`<div class="feature-card">
          <div class="feature-top"><span class="feature-num" style="background:\${p.accentTint};color:\${p.accentColor}">0\${i+1}</span><span class="feature-title">\${esc(f.title)}</span></div>
          <div class="feature-desc">\${esc(f.desc)}</div>
        </div>\`).join('')}
      </div>
      <div class="detail-section">
        <div class="sec-head"><span class="sec-no" style="color:\${p.accentColor}">03</span><span class="sec-title">典型应用场景</span></div>
        <div class="card-block">
          \${p.scenarios.map(sc => \`<div class="deliver-item"><span class="deliver-dot" style="background:\${p.accentColor}"></span><span>\${esc(sc)}</span></div>\`).join('')}
        </div>
      </div>
      \${contactHtml('体验 / 定制部署「'+p.name+'」','如需获取产品演示账号、私有化部署方案或二次定制开发，欢迎添加微信联系。',false)}
      \${footerHtml('SHENYU TECH · 自研产品矩阵')}
    </div>
    <div class="detail-bottom"></div>
  </div>\`;
}

function renderAbout(){
  const c = D.CONTACT;
  return \`<div class="page">
    <section class="about-hero">
      <div class="about-orbit orbit-1"></div>
      <div class="about-orbit orbit-2"></div>
      <div style="position:relative;z-index:2">
        <span class="eyebrow" style="color:#C9A96E">ABOUT SHENYU TECH</span>
        <h1 class="about-title">技术的深度，<br>与<span style="color:#93B8FF">创作的温度。</span></h1>
        <p class="about-sub">科研赋能 · 软件研发 · 品牌设计<br>让研究、业务与产品构想得到可信赖的专业支撑。</p>
      </div>
    </section>
    <div class="about-body">
      <div class="about-section">
        <div class="ab-head"><span class="ab-title">认识深屿科技</span><span class="eyebrow" style="color:#9BA8B9">WHO WE ARE</span></div>
        <div class="card-block"><div class="intro-text">\${esc(D.TEAM_INTRO.summary)}</div></div>
      </div>
      <div class="about-section">
        <div class="ab-head"><span class="ab-title">跨学科专业团队</span><span class="eyebrow" style="color:#9BA8B9">OUR TEAM</span></div>
        \${D.TEAM_INTRO.groups.map(g => \`<div class="team-card">
          <div class="team-card-top"><span class="team-index">\${g.index}</span><div><div class="team-name">\${esc(g.name)}</div><div class="team-en">\${g.en}</div></div></div>
          <span class="team-member-note">\${esc(g.membersNote)}</span>
          <div class="team-desc">\${esc(g.desc)}</div>
          <div class="team-tags">\${g.tags.map(t => \`<span class="team-tag">\${esc(t)}</span>\`).join('')}</div>
        </div>\`).join('')}
      </div>
      <div class="about-section">
        <div class="ab-head"><span class="ab-title">专业，从基础做起</span><span class="eyebrow" style="color:#9BA8B9">FOUNDATION</span></div>
        <div class="cap-grid">
          \${D.TRUST_HIGHLIGHTS.map((cap, i) => \`<div class="cap-card \${i===0?'cap-featured':''}">
            <div style="display:flex;align-items:center;justify-content:space-between"><span class="tabular-nums" style="font-size:11px;font-weight:700;color:\${cap.accent}">\${cap.code}</span><span style="width:6px;height:6px;border-radius:50%;background:\${cap.accent}"></span></div>
            <div class="cap-title">\${esc(cap.title)}</div>
            <div class="cap-desc">\${esc(cap.desc)}</div>
          </div>\`).join('')}
        </div>
      </div>
      <div class="about-section">
        <div class="ab-head"><span class="ab-title">客户与合作伙伴</span><span class="eyebrow" style="color:#9BA8B9">CLIENTS</span></div>
        <div class="client-wall">\${D.CLIENTS.map(cl => \`<div class="client-cell \${cl.type==='institution'?'is-inst':''}">\${esc(cl.name)}</div>\`).join('')}</div>
      </div>
      <div class="about-section">
        <div class="ab-head"><span class="ab-title">如何找到我们</span><span class="eyebrow" style="color:#9BA8B9">FIND US</span></div>
        <button class="find-card" onclick="showToast('微信端将一键打开地图导航至研发中心')">
          <div class="find-label">研发中心位置</div>
          <div class="find-val">\${esc(c.locationName)}</div>
          <div class="find-sub">\${esc(c.address)}</div>
          <div class="find-action">打开地图导航 →</div>
        </button>
        <button class="find-card" onclick="copyText('\${esc(c.email)}','商务邮箱已复制')">
          <div class="find-label">服务响应时间</div>
          <div class="find-val">\${esc(c.workHours)}</div>
          <div class="find-sub">商务邮箱：\${esc(c.email)}</div>
          <div class="find-action">点击复制邮箱 →</div>
        </button>
        \${contactHtml('联系深屿科技','添加商务微信，发送您的合作想法、科研需求或产品咨询。',true)}
      </div>
      \${footerHtml()}
    </div>
    <div class="tab-bottom"></div>
  </div>\`;
}

function render(){
  const phone = document.getElementById('phone');
  const topbar = document.getElementById('topbar');
  const viewport = document.getElementById('viewport');
  const tabbar = document.getElementById('tabbar');

  const isTab = current === 'home' || current === 'products' || current === 'about';
  const isLight = current === 'products' || current.startsWith('domain/') || current.startsWith('service/');
  phone.classList.toggle('light-header', isLight);

  let titleHtml = '';
  if (current === 'home') {
    titleHtml = '<div class="nav-brand"><span class="nav-monogram"></span><span class="brand-cn">深屿科技</span><span class="brand-dot">·</span><span class="brand-en">SHENYU</span></div>';
  } else if (current === 'products') {
    titleHtml = '<span class="nav-title">产品矩阵</span>';
  } else if (current === 'about') {
    titleHtml = '<span class="nav-title">关于我们</span>';
  } else if (current.startsWith('domain/')) {
    const d = D.DOMAINS.find(x => x.key === current.split('/')[1]) || D.DOMAINS[0];
    titleHtml = '<span class="nav-title">' + esc(d.name) + '</span>';
  } else if (current.startsWith('service/')) {
    const s = D.SERVICES.find(x => x.id === current.split('/')[1]) || D.SERVICES[0];
    titleHtml = '<span class="nav-title">' + esc(s.name) + '</span>';
  } else if (current.startsWith('product/')) {
    const p = D.PRODUCTS.find(x => x.id === current.split('/')[1]) || D.PRODUCTS[0];
    titleHtml = '<span class="nav-title">' + esc(p.name) + '</span>';
  }

  topbar.innerHTML = (isTab ? '' : '<button class="nav-back" onclick="back()" aria-label="返回"><span class="nav-back-chevron"></span></button>')
    + titleHtml
    + '<div class="capsule"><span class="cap-dots">•••</span><span class="cap-circle"></span></div>';

  tabbar.hidden = !isTab;
  if (isTab) {
    const tabs = [
      ['home', '首页', D.ASSETS.tabHome, D.ASSETS.tabHomeActive],
      ['products', '产品', D.ASSETS.tabProducts, D.ASSETS.tabProductsActive],
      ['about', '关于我们', D.ASSETS.tabAbout, D.ASSETS.tabAboutActive]
    ];
    tabbar.innerHTML = '<div class="tabbar-glass">' + tabs.map(([r, label, ic, icA]) => {
      const active = current === r;
      return \`<button class="tabbar-item \${active?'is-active':''}" onclick="go('\${r}', false)">
        <span class="tabbar-pill \${active?'is-active':''}"><img class="tabbar-icon" src="\${active?icA:ic}" alt=""></span>
        <span class="tabbar-label">\${label}</span>
      </button>\`;
    }).join('') + '</div>';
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
const outPath = path.join(rootDir, 'preview', '深屿科技小程序预览.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Preview generated:', outPath);
