const { BRAND, HERO_STATS, CLIENTS } = require('../../data/brand');
const { DOMAINS, SERVICES } = require('../../data/services');
const { PRODUCTS } = require('../../data/products');

Page({
  data: {
    brand: BRAND,
    heroStats: HERO_STATS,
    domains: [],
    featuredProducts: [],
    clientCount: CLIENTS.length,
    featuredClients: CLIENTS.slice(0, 8)
  },

  onLoad() {
    const domainsWithCount = DOMAINS.map((d) => {
      const items = SERVICES.filter((s) => s.domain === d.key);
      return {
        ...d,
        count: items.length,
        countStr: String(items.length).padStart(2, '0'),
        previewItems: items.slice(0, 4)
      };
    });

    this.setData({
      domains: domainsWithCount,
      featuredProducts: PRODUCTS.slice(0, 3)
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    }
  },

  onOpenDomain(e) {
    const { key } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/domain/domain?key=${key}`
    });
  },

  onOpenService(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/service-detail/service-detail?id=${id}`
    });
  },

  onGoProducts() {
    wx.switchTab({
      url: '/pages/products/products'
    });
  },

  onGoAbout() {
    wx.switchTab({
      url: '/pages/about/about'
    });
  },

  onShareAppMessage() {
    return {
      title: '深屿科技｜科研赋能 · 软件开发 · 品牌设计',
      path: '/pages/home/home'
    };
  }
});
