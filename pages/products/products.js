const api = require('../../utils/api');
const { openMiniProgramProduct, copyWithToast } = require('../../utils/helper');

Page({
  data: {
    filter: 'platform',
    allProducts: [],
    products: []
  },

  onLoad() {
    this.applyData(api.getCachedOrLocal());
    api.fetchBootstrap(false).then((data) => this.applyData(data));
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 });
    }
  },

  onPullDownRefresh() {
    api.fetchBootstrap(true).then((data) => this.applyData(data)).finally(() => wx.stopPullDownRefresh());
  },

  filterList(allProducts, filter) {
    if (filter === 'all') return allProducts;
    return allProducts.filter((p) => p.productGroup === filter);
  },

  applyData(data) {
    const allProducts = data.products || [];
    this.setData({
      allProducts,
      products: this.filterList(allProducts, this.data.filter)
    });
  },

  onFilterChange(e) {
    const { filter } = e.currentTarget.dataset;
    this.setData({
      filter,
      products: this.filterList(this.data.allProducts, filter)
    });
  },

  onOpenProductDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
  },

  onLaunchMiniProgram(e) {
    const { id } = e.currentTarget.dataset;
    const product = this.data.allProducts.find((p) => p.id === id);
    if (!product) return;
    openMiniProgramProduct(product, () => {
      wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
    });
  },

  onCopyUrl(e) {
    const { url } = e.currentTarget.dataset;
    copyWithToast(url, '官网链接已复制，可在浏览器打开');
  },

  onShareAppMessage() {
    return {
      title: '深屿科技｜自研产品矩阵（网站与平台 · 企业智能化 · 小游戏与小程序）',
      path: '/pages/products/products'
    };
  }
});
