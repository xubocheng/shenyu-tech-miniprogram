const api = require('../../utils/api');
const { openMiniProgramProduct, copyWithToast } = require('../../utils/helper');

Page({
  data: {
    filter: 'all',
    allProducts: [],
    allCount: 0,
    miniCount: 0,
    softCount: 0,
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

  applyData(data) {
    const allProducts = data.products || [];
    const filter = this.data.filter;
    let filtered = allProducts;
    if (filter === 'miniprogram') filtered = allProducts.filter((p) => p.linkType === 'miniprogram');
    else if (filter === 'software') filtered = allProducts.filter((p) => p.linkType !== 'miniprogram');

    this.setData({
      allProducts,
      allCount: allProducts.length,
      miniCount: allProducts.filter((p) => p.linkType === 'miniprogram').length,
      softCount: allProducts.filter((p) => p.linkType !== 'miniprogram').length,
      products: filtered
    });
  },

  onFilterChange(e) {
    const { filter } = e.currentTarget.dataset;
    const allProducts = this.data.allProducts;
    let filtered = allProducts;
    if (filter === 'miniprogram') filtered = allProducts.filter((p) => p.linkType === 'miniprogram');
    else if (filter === 'software') filtered = allProducts.filter((p) => p.linkType !== 'miniprogram');
    this.setData({ filter, products: filtered });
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
      title: '深屿科技｜自研产品矩阵（FloLab · Floloo · 星小匣 · 量化平台 · 纸媒软件）',
      path: '/pages/products/products'
    };
  }
});
