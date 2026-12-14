const app = getApp();

Component({
  properties: {
    title: {
      type: String,
      value: '深屿科技'
    },
    brandMode: {
      type: Boolean,
      value: false
    },
    theme: {
      type: String,
      value: 'dark' // 'dark' | 'light'
    },
    showBack: {
      type: Boolean,
      value: false
    }
  },

  data: {
    statusBarHeight: 20,
    navBarHeight: 44,
    totalNavHeight: 64
  },

  lifetimes: {
    attached() {
      const g = app.globalData || {};
      this.setData({
        statusBarHeight: g.statusBarHeight || 20,
        navBarHeight: g.navBarHeight || 44,
        totalNavHeight: g.totalNavHeight || 64
      });
    }
  },

  methods: {
    onBack() {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack({ delta: 1 });
      } else {
        wx.switchTab({ url: '/pages/home/home' });
      }
    }
  }
});
