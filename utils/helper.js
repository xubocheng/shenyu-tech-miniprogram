/**
 * 通用工具函数：剪贴板复制、小程序跳转、地图导航等
 */

function copyWithToast(text, successMsg) {
  if (!text) {
    wx.showToast({
      title: '信息即将补充',
      icon: 'none'
    });
    return;
  }
  wx.setClipboardData({
    data: String(text),
    success() {
      wx.showToast({
        title: successMsg || '已复制到剪贴板',
        icon: 'none',
        duration: 1800
      });
    }
  });
}

/**
 * 尝试跳转至外部微信小程序；若尚未填入正式 AppID，则优雅提示并可进入内部详情页。
 */
function openMiniProgramProduct(product, onFallback) {
  if (!product) return;
  if (product.miniProgramAppId && product.miniProgramAppId.trim()) {
    wx.navigateToMiniProgram({
      appId: product.miniProgramAppId.trim(),
      path: product.miniProgramPath || '',
      envVersion: 'release',
      fail(err) {
        if (err && err.errMsg && err.errMsg.indexOf('cancel') !== -1) {
          return;
        }
        wx.showToast({
          title: '跳转未完成，已为您打开产品说明',
          icon: 'none'
        });
        if (typeof onFallback === 'function') {
          onFallback();
        }
      }
    });
  } else {
    wx.showModal({
      title: product.name,
      content:
        '该小程序的直达 AppID 正在关联配置中，您可以先在内部查阅完整产品介绍，或通过微信联系我们获取直达体验码。',
      confirmText: '查看介绍',
      cancelText: '知道了',
      confirmColor: '#2868D9',
      success(res) {
        if (res.confirm && typeof onFallback === 'function') {
          onFallback();
        }
      }
    });
  }
}

function openOfficeMap(contact) {
  if (!contact || !contact.latitude || !contact.longitude) {
    copyWithToast(contact && contact.address ? contact.address : '', '地址已复制');
    return;
  }
  wx.openLocation({
    latitude: contact.latitude,
    longitude: contact.longitude,
    name: contact.locationName || '深屿科技',
    address: contact.address || '',
    scale: 15,
    fail() {
      copyWithToast(contact.address || '深屿科技', '地址已复制');
    }
  });
}

module.exports = {
  copyWithToast,
  openMiniProgramProduct,
  openOfficeMap
};
