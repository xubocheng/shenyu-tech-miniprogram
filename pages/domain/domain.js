const { DOMAINS, getDomainByKey, getServicesByDomain } = require('../../data/services');

Page({
  data: {
    domains: DOMAINS,
    currentKey: 'research',
    domain: null,
    services: [],
    countStr: '00'
  },

  onLoad(options) {
    const key = (options && options.key) || 'research';
    this.loadDomain(key);
  },

  loadDomain(key) {
    const domain = getDomainByKey(key);
    const services = getServicesByDomain(domain.key);
    this.setData({
      currentKey: domain.key,
      domain,
      services,
      countStr: String(services.length).padStart(2, '0')
    });
  },

  onSwitchDomain(e) {
    const { key } = e.currentTarget.dataset;
    if (key === this.data.currentKey) return;
    this.loadDomain(key);
  },

  onOpenService(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/service-detail/service-detail?id=${id}`
    });
  },

  onShareAppMessage() {
    const d = this.data.domain;
    return {
      title: `深屿科技｜${d ? d.name : '核心技术板块'}细分服务`,
      path: `/pages/domain/domain?key=${this.data.currentKey}`
    };
  }
});
