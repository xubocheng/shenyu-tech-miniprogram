const { PRODUCTS } = require('../../data/products');
const { openMiniProgramProduct, copyWithToast } = require('../../utils/helper');

Page({
  data: {
    filter: 'all',
    allCount: PRODUCTS.length,
    miniCount: PRODUCTS.filter((p) => p.linkType === 'miniprogram').length,
    softCount: PRODUCTS.filter((p) => p.linkType !== 'miniprogram').length,
    products: PRODUCTS
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 });
    }
  },

  onFilterChange(e) {
    const { filter } = e.currentTarget.dataset;
    let filtered = PRODUCTS;
    if (filter === 'miniprogram') {
      filtered = PRODUCTS.filter((p) => p.linkType === 'miniprogram');
    } else if (filter === 'software') {
      filtered = PRODUCTS.filter((p) => p.linkType !== 'miniprogram');
    }
    this.setData({
      filter,
      products: filtered
    });
  },

  onOpenProductDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${id}`
    });
  },

  onLaunchMiniProgram(e) {
    const { id } = e.currentTarget.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    openMiniProgramProduct(product, () => {
      wx.navigateTo({
        url: `/pages/product-detail/product-detail?id=${id}`
      });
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
