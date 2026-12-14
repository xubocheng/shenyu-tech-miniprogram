const api = require('../../utils/api');
const { openMiniProgramProduct, copyWithToast } = require('../../utils/helper');

Page({
  data: {
    product: null
  },

  onLoad(options) {
    const id = (options && options.id) || 'flolab';
    this.productId = id;
    this.applyData(api.getCachedOrLocal(), id);
    api.fetchBootstrap(false).then((data) => this.applyData(data, this.productId));
  },

  applyData(data, id) {
    const products = data.products || [];
    const product = products.find((p) => p.id === id) || products[0] || null;
    this.setData({ product });
  },

  onLaunchMiniProgram() {
    const product = this.data.product;
    if (!product) return;
    openMiniProgramProduct(product);
  },

  onCopyWebsite() {
    const product = this.data.product;
    if (!product || !product.websiteUrl) return;
    copyWithToast(product.websiteUrl, '网址已复制，可在浏览器打开体验');
  },

  onShareAppMessage() {
    const p = this.data.product;
    return {
      title: `深屿科技自研产品｜${p ? p.name : '产品介绍'}`,
      path: `/pages/product-detail/product-detail?id=${p ? p.id : 'flolab'}`
    };
  }
});
