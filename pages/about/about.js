const api = require('../../utils/api');
const { copyWithToast, openOfficeMap } = require('../../utils/helper');

Page({
  data: {
    brand: {},
    aboutVision: {},
    supportedBusiness: [],
    partnershipInfo: {},
    capabilities: [],
    team: {},
    clients: [],
    contact: {}
  },

  onLoad() {
    this.applyData(api.getCachedOrLocal());
    api.fetchBootstrap(false).then((data) => this.applyData(data));
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
    }
  },

  onPullDownRefresh() {
    api.fetchBootstrap(true).then((data) => this.applyData(data)).finally(() => wx.stopPullDownRefresh());
  },

  applyData(data) {
    this.setData({
      brand: data.brand || {},
      aboutVision: data.aboutVision || {},
      supportedBusiness: data.supportedBusiness || [],
      partnershipInfo: data.partnershipInfo || {},
      capabilities: data.trustHighlights || [],
      team: data.teamIntro || {},
      clients: data.clients || [],
      contact: data.contact || {}
    });
  },

  onCopyWechat() {
    copyWithToast(this.data.contact.wechat, '微信号已复制');
  },

  onCopyEmail() {
    copyWithToast(this.data.contact.email, '邮箱已复制');
  },

  onOpenLocation() {
    openOfficeMap(this.data.contact);
  },

  onShareAppMessage() {
    return {
      title: '关于深屿科技｜技术的深度，与创作的温度',
      path: '/pages/about/about'
    };
  }
});
