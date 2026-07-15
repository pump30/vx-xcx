const { tools } = require('../../utils/tools')

Page({
  data: {
    tools,
    currentIndex: 0,
    statusBarHeight: 44
  },

  onLoad() {
    const sysInfo = wx.getWindowInfo()
    this.setData({ statusBarHeight: sysInfo.statusBarHeight || 44 })
  },

  onSwiperChange(e) {
    this.setData({ currentIndex: e.detail.current })
  },

  onCardTap(e) {
    const { url } = e.detail
    if (!url) return
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
    })
  }
})
