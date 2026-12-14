const { getProductById } = require('../../data/products');
const { openMiniProgramProduct, copyWithToast } = require('../../utils/helper');

Page({
  data: {
    product: null
  },

  onLoad(options) {
    const id = (options && options.id) || 'flolab';
    const product = getProductById(id) || getProductById('flolab');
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
