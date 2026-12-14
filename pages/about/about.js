const {
  BRAND,
  TRUST_HIGHLIGHTS,
  TEAM_INTRO,
  CLIENTS,
  CONTACT
} = require('../../data/brand');
const { copyWithToast, openOfficeMap } = require('../../utils/helper');

Page({
  data: {
    brand: BRAND,
    capabilities: TRUST_HIGHLIGHTS,
    team: TEAM_INTRO,
    clients: CLIENTS,
    contact: CONTACT
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
    }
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
