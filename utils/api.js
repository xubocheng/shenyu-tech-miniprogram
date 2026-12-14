/**
 * 前后端数据拉取与离线降级引擎
 * 优先请求后端 /api/v1/bootstrap 实时同步 CMS 内容；若后端未启动或离线，自动降级使用本地 data/*.js 兜底。
 */

const { API_ORIGIN, ENABLE_REMOTE_API, REQUEST_TIMEOUT } = require('../config');
const localBrand = require('../data/brand');
const localServices = require('../data/services');
const localProducts = require('../data/products');

const STORAGE_KEY = 'shenyu_cms_bootstrap_v1';
let memoryCache = null;

function resolveAssetUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  if (url.startsWith('/uploads/')) {
    return API_ORIGIN.replace(/\/$/, '') + url;
  }
  return url;
}

function normalizeDataset(raw) {
  const data = JSON.parse(JSON.stringify(raw));
  if (data.contact && data.contact.qrImage) {
    data.contact.qrImage = resolveAssetUrl(data.contact.qrImage);
  }
  if (Array.isArray(data.domains)) {
    data.domains = data.domains.map((d) => ({
      ...d,
      coverImage: resolveAssetUrl(d.coverImage)
    }));
  }
  if (Array.isArray(data.services)) {
    data.services = data.services.map((s) => ({
      ...s,
      cases: (s.cases || []).map((c) => ({
        ...c,
        image: c.image ? resolveAssetUrl(c.image) : ''
      }))
    }));
  }
  if (Array.isArray(data.products)) {
    data.products = data.products.map((p) => ({
      ...p,
      coverImage: resolveAssetUrl(p.coverImage)
    }));
  }
  return data;
}

function getLocalFallback() {
  return normalizeDataset({
    brand: localBrand.BRAND,
    heroStats: localBrand.HERO_STATS,
    coreMoats: localBrand.CORE_MOATS,
    aboutVision: localBrand.ABOUT_VISION,
    supportedBusiness: localBrand.SUPPORTED_BUSINESS,
    partnershipInfo: localBrand.PARTNERSHIP_INFO,
    trustHighlights: localBrand.TRUST_HIGHLIGHTS,
    teamIntro: localBrand.TEAM_INTRO,
    clients: localBrand.CLIENTS,
    contact: localBrand.CONTACT,
    domains: localServices.DOMAINS,
    services: localServices.SERVICES,
    products: localProducts.PRODUCTS
  });
}

function getCachedOrLocal() {
  if (memoryCache) return memoryCache;
  try {
    const saved = wx.getStorageSync(STORAGE_KEY);
    if (saved && saved.brand && saved.services && saved.products) {
      memoryCache = normalizeDataset(saved);
      return memoryCache;
    }
  } catch (e) {
    // 忽略本地缓存异常
  }
  memoryCache = getLocalFallback();
  return memoryCache;
}

function fetchBootstrap(force = false) {
  if (!ENABLE_REMOTE_API) {
    return Promise.resolve(getLocalFallback());
  }
  if (memoryCache && !force) {
    return Promise.resolve(memoryCache);
  }
  return new Promise((resolve) => {
    wx.request({
      url: `${API_ORIGIN.replace(/\/$/, '')}/api/v1/bootstrap`,
      method: 'GET',
      timeout: REQUEST_TIMEOUT,
      success(res) {
        if (res.statusCode === 200 && res.data && res.data.ok && res.data.data) {
          const normalized = normalizeDataset(res.data.data);
          memoryCache = normalized;
          try {
            wx.setStorageSync(STORAGE_KEY, res.data.data);
          } catch (e) {}
          resolve(normalized);
        } else {
          resolve(getCachedOrLocal());
        }
      },
      fail() {
        resolve(getCachedOrLocal());
      }
    });
  });
}

function submitInquiry(payload) {
  return new Promise((resolve, reject) => {
    if (!ENABLE_REMOTE_API) {
      reject(new Error('OFFLINE_MODE'));
      return;
    }
    wx.request({
      url: `${API_ORIGIN.replace(/\/$/, '')}/api/v1/inquiries`,
      method: 'POST',
      timeout: REQUEST_TIMEOUT,
      header: { 'Content-Type': 'application/json' },
      data: payload,
      success(res) {
        if ((res.statusCode === 200 || res.statusCode === 201) && res.data && res.data.ok) {
          resolve(res.data.data);
        } else {
          reject(new Error((res.data && res.data.message) || '提交失败'));
        }
      },
      fail() {
        reject(new Error('NETWORK_ERROR'));
      }
    });
  });
}

module.exports = {
  getCachedOrLocal,
  fetchBootstrap,
  submitInquiry,
  resolveAssetUrl
};
