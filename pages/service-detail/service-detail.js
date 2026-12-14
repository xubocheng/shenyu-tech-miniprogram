const { getServiceById, getDomainByKey } = require('../../data/services');
const { CONTACT } = require('../../data/brand');
const { copyWithToast } = require('../../utils/helper');

Page({
  data: {
    service: null,
    domain: null
  },

  onLoad(options) {
    const id = (options && options.id) || '01';
    const service = getServiceById(id) || getServiceById('01');
    const domain = getDomainByKey(service.domain);
    this.setData({
      service,
      domain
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
    copyWithToast(CONTACT.wechat, '已复制微信号，欢迎联系了解详细案例与报价');
  },

  onShareAppMessage() {
    const s = this.data.service;
    return {
      title: `深屿科技｜${s ? s.name : '专业服务详情'}`,
      path: `/pages/service-detail/service-detail?id=${s ? s.id : '01'}`
    };
  }
});
