const api = require('../../utils/api');

Page({
  data: {
    domains: [],
    allServices: [],
    currentKey: 'research',
    domain: null,
    services: [],
    countStr: '00'
  },

  onLoad(options) {
    const key = (options && options.key) || 'research';
    this.applyData(api.getCachedOrLocal(), key);
    api.fetchBootstrap(false).then((data) => this.applyData(data, this.data.currentKey));
  },

  applyData(data, key) {
    const domains = data.domains || [];
    const allServices = data.services || [];
    const domain = domains.find((d) => d.key === key) || domains[0];
    const services = domain ? allServices.filter((s) => s.domain === domain.key) : [];
    this.setData({
      domains,
      allServices,
      currentKey: domain ? domain.key : key,
      domain,
      services,
      countStr: String(services.length).padStart(2, '0')
    });
  },

  onSwitchDomain(e) {
    const { key } = e.currentTarget.dataset;
    if (key === this.data.currentKey) return;
    const domain = this.data.domains.find((d) => d.key === key) || this.data.domains[0];
    const services = domain ? this.data.allServices.filter((s) => s.domain === domain.key) : [];
    this.setData({
      currentKey: domain.key,
      domain,
      services,
      countStr: String(services.length).padStart(2, '0')
    });
  },

  onOpenService(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/service-detail/service-detail?id=${id}` });
  },

  onShareAppMessage() {
    const d = this.data.domain;
    return {
      title: `深屿科技｜${d ? d.name : '核心技术板块'}细分服务`,
      path: `/pages/domain/domain?key=${this.data.currentKey}`
    };
  }
});
