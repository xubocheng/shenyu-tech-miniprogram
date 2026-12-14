const api = require('../../utils/api');
const { copyWithToast } = require('../../utils/helper');

Page({
  data: {
    service: null,
    domain: null,
    contact: {}
  },

  onLoad(options) {
    const id = (options && options.id) || '01';
    this.serviceId = id;
    this.applyData(api.getCachedOrLocal(), id);
    api.fetchBootstrap(false).then((data) => this.applyData(data, this.serviceId));
  },

  applyData(data, id) {
    const services = data.services || [];
    const domains = data.domains || [];
    const service = services.find((s) => s.id === id) || services[0] || null;
    const domain = service ? domains.find((d) => d.key === service.domain) || domains[0] : null;
    this.setData({
      service,
      domain,
      contact: data.contact || {}
    });
  },

  onPreviewCaseImage(e) {
    const { url, urls } = e.currentTarget.dataset;
    if (url) {
      wx.previewImage({
        current: url,
        urls: urls && urls.length ? urls : [url]
      });
    }
  },

  onQuickConsult() {
    copyWithToast(this.data.contact.wechat, '已复制微信号，欢迎联系了解详细案例与报价');
  },

  onShareAppMessage() {
    const s = this.data.service;
    return {
      title: `深屿科技｜${s ? s.name : '专业服务详情'}`,
      path: `/pages/service-detail/service-detail?id=${s ? s.id : '01'}`
    };
  }
});
