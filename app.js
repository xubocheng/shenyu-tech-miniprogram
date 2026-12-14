App({
  globalData: {
    statusBarHeight: 20,
    navBarHeight: 44,
    totalNavHeight: 64,
    menuButtonRight: 96,
    safeBottom: 0
  },

  onLaunch() {
    try {
      const windowInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
      const menuBtn = wx.getMenuButtonBoundingClientRect();
      const statusBarHeight = windowInfo.statusBarHeight || 20;
      const navBarHeight =
        menuBtn && menuBtn.top
          ? (menuBtn.top - statusBarHeight) * 2 + menuBtn.height
          : 44;
      const safeArea = windowInfo.safeArea || {};
      const safeBottom = windowInfo.screenHeight && safeArea.bottom
        ? Math.max(0, windowInfo.screenHeight - safeArea.bottom)
        : 0;

      this.globalData = {
        statusBarHeight,
        navBarHeight,
        totalNavHeight: statusBarHeight + navBarHeight,
        menuButtonRight: menuBtn ? windowInfo.windowWidth - menuBtn.left + 12 : 96,
        safeBottom
      };
    } catch (e) {
      // 兜底默认尺寸，兼容旧基础库或异常环境
    }
  }
});
