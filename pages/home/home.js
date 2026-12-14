const api = require('../../utils/api');

Page({
  data: {
    brand: {},
    heroStats: [],
    featuredMoat: null,
    moats: [],
    domains: [],
    featuredProducts: [],
    clientCount: 0,
    featuredClients: []
  },

  onLoad() {
    this.applyData(api.getCachedOrLocal());
    this.syncRemote(false);
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    }
  },

  onPullDownRefresh() {
    this.syncRemote(true).finally(() => wx.stopPullDownRefresh());
  },

  syncRemote(force) {
    return api.fetchBootstrap(force).then((data) => this.applyData(data));
  },

  applyData(data) {
    const allMoats = data.coreMoats || [];
    const featuredMoat = allMoats.find((m) => m.featured) || allMoats[0] || null;
    const moats = allMoats.filter((m) => !featuredMoat || m.id !== featuredMoat.id);

    const domainsWithCount = (data.domains || []).map((d) => {
      const items = (data.services || []).filter((s) => s.domain === d.key);
      return {
        ...d,
        count: items.length,
        countStr: String(items.length).padStart(2, '0'),
        previewItems: items.slice(0, 4)
      };
    });
    const clients = data.clients || [];
    this.setData({
      brand: data.brand || {},
      heroStats: data.heroStats || [],
      featuredMoat,
      moats,
      domains: domainsWithCount,
      featuredProducts: (data.products || []).slice(0, 3),
      clientCount: clients.length,
      featuredClients: clients.slice(0, 8)
    });
  },

  onOpenDomain(e) {
    const { key } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/domain/domain?key=${key}` });
  },

  onOpenService(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/service-detail/service-detail?id=${id}` });
  },

  onGoProducts() {
    wx.switchTab({ url: '/pages/products/products' });
  },

  onGoAbout() {
    wx.switchTab({ url: '/pages/about/about' });
  },

  onShareAppMessage() {
    return {
      title: '深屿科技｜AI 科研与工程全链路交付伙伴',
      path: '/pages/home/home'
    };
  }
});
