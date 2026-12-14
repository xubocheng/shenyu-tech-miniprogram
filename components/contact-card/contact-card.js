const api = require('../../utils/api');
const { copyWithToast, openOfficeMap } = require('../../utils/helper');

Component({
  properties: {
    heading: {
      type: String,
      value: '开启合作与咨询'
    },
    subtitle: {
      type: String,
      value: '添加深屿科技商务微信，获取专属方案与透明报价。'
    },
    showWebsite: {
      type: Boolean,
      value: true
    },
    showLocation: {
      type: Boolean,
      value: false
    }
  },

  data: {
    contact: {}
  },

  lifetimes: {
    attached() {
      const local = api.getCachedOrLocal();
      this.setData({ contact: local.contact || {} });
      api.fetchBootstrap(false).then((data) => {
        if (data && data.contact) {
          this.setData({ contact: data.contact });
        }
      });
    }
  },

  methods: {
    onCopyWechat() {
      copyWithToast(this.data.contact.wechat, '微信号已复制，去微信添加');
    },
    onCopyWebsite() {
      copyWithToast(this.data.contact.website, '官网地址已复制');
    },
    onCopyEmail() {
      copyWithToast(this.data.contact.email, '商务邮箱已复制');
    },
    onOpenMap() {
      openOfficeMap(this.data.contact);
    },
    onOpenInquiry() {
      wx.navigateTo({
        url: '/pages/inquiry/inquiry'
      });
    },
    onPreviewQr() {
      const qr = this.data.contact.qrImage;
      if (qr) {
        wx.previewImage({ urls: [qr], current: qr });
      } else {
        this.onCopyWechat();
      }
    }
  }
});
