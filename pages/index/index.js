const { tools } = require('../../utils/tools')
const app = getApp()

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
    const fullUrl = app.globalData.nasBaseUrl + url
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(fullUrl)}`
    })
  }
})
