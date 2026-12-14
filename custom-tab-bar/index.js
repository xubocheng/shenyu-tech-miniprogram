Component({
  data: {
    selected: 0,
    list: [
      {
        pagePath: '/pages/home/home',
        text: '首页',
        iconPath: '/assets/icons/tab-home.png',
        selectedIconPath: '/assets/icons/tab-home-active.png'
      },
      {
        pagePath: '/pages/products/products',
        text: '产品',
        iconPath: '/assets/icons/tab-products.png',
        selectedIconPath: '/assets/icons/tab-products-active.png'
      },
      {
        pagePath: '/pages/about/about',
        text: '关于我们',
        iconPath: '/assets/icons/tab-about.png',
        selectedIconPath: '/assets/icons/tab-about-active.png'
      }
    ]
  },

  methods: {
    switchTab(e) {
      const { path, index } = e.currentTarget.dataset;
      if (index === this.data.selected) return;
      wx.switchTab({
        url: path
      });
    }
  }
});
