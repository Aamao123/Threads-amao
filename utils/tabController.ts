type TabIndex = 0 | 1 | 2 | 3 | 4

let tabbarRef: any = null

export const tabController = {
  setTabbarRef(ref: any) {
    tabbarRef = ref
  },

  switchTab(index: TabIndex) {
    if (tabbarRef && typeof tabbarRef.setSelectedIndex === 'function') {
      tabbarRef.setSelectedIndex(index)
      console.log('切换到 tab:', index)
      return true
    }
    console.warn('tabbarRef 未设置或 setSelectedIndex 不存在')
    return false
  },

  switchToHome() {
    return this.switchTab(0)
  },

  switchToSearch() {
    return this.switchTab(1)
  },

  switchToMessage() {
    return this.switchTab(3)
  },

  switchToMy() {
    return this.switchTab(4)
  }
}
