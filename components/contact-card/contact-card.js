const { CONTACT } = require('../../data/brand');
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
    contact: CONTACT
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
    onPreviewQr() {
      const qr = this.data.contact.qrImage;
      if (qr) {
        wx.previewImage({
          urls: [qr],
          current: qr
        });
      } else {
        this.onCopyWechat();
      }
    }
  }
});
