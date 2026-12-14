const api = require('../../utils/api');
const { copyWithToast } = require('../../utils/helper');

const TOPICS = [
  '科研领域服务',
  '开发与原生AI系统',
  '品牌与视觉设计',
  '自研产品演示与部署',
  '联合研发 / 长期顾问'
];

Page({
  data: {
    topics: TOPICS,
    topicIndex: 0,
    name: '',
    contact: '',
    message: '',
    submitting: false,
    submitted: false,
    wechatId: ''
  },

  onLoad(options) {
    const local = api.getCachedOrLocal();
    const wechatId = (local.contact && local.contact.wechat) || 'ShenyuTech_BD';
    let topicIndex = 0;
    if (options && options.topic) {
      const decoded = decodeURIComponent(options.topic);
      const found = TOPICS.findIndex((t) => decoded.indexOf(t) !== -1);
      if (found >= 0) topicIndex = found;
    }
    this.setData({ wechatId, topicIndex });
  },

  onSelectTopic(e) {
    this.setData({ topicIndex: Number(e.currentTarget.dataset.index) });
  },

  onInputName(e) {
    this.setData({ name: e.detail.value });
  },

  onInputContact(e) {
    this.setData({ contact: e.detail.value });
  },

  onInputMessage(e) {
    this.setData({ message: e.detail.value });
  },

  onSubmit() {
    if (this.data.submitting) return;
    const name = this.data.name.trim();
    const contact = this.data.contact.trim();
    const message = this.data.message.trim();
    const topic = this.data.topics[this.data.topicIndex];

    if (!name) {
      wx.showToast({ title: '请填写您的称呼', icon: 'none' });
      return;
    }
    if (!contact) {
      wx.showToast({ title: '请填写微信号或手机号', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    api
      .submitInquiry({ name, contact, topic, message })
      .then(() => {
        this.setData({ submitting: false, submitted: true });
      })
      .catch((err) => {
        this.setData({ submitting: false });
        if (err && (err.message === 'NETWORK_ERROR' || err.message === 'OFFLINE_MODE')) {
          wx.showModal({
            title: '暂未连接在线服务',
            content: `您可以直接复制商务微信号（${this.data.wechatId}）添加顾问，即时沟通需求。`,
            confirmText: '复制微信',
            confirmColor: '#0071E3',
            success: (res) => {
              if (res.confirm) copyWithToast(this.data.wechatId, '微信号已复制');
            }
          });
        } else {
          wx.showToast({ title: (err && err.message) || '提交失败，请重试', icon: 'none' });
        }
      });
  },

  onCopyWechat() {
    copyWithToast(this.data.wechatId, '微信号已复制');
  },

  onBackHome() {
    wx.switchTab({ url: '/pages/home/home' });
  }
});
