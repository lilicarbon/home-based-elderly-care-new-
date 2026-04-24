export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/discover/discover',
    'pages/community/community',
    'pages/orders/orders',
    'pages/profile/profile',
    'pages/service-detail/service-detail',
    'pages/publish-order/publish-order'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0369A1',
    navigationBarTitleText: '老有意思',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#64748B',
    selectedColor: '#0369A1',
    backgroundColor: '#ffffff',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: 'assets/tabbar/home.png',
        selectedIconPath: 'assets/tabbar/home-active.png'
      },
      {
        pagePath: 'pages/discover/discover',
        text: '发现',
        iconPath: 'assets/tabbar/discover.png',
        selectedIconPath: 'assets/tabbar/discover-active.png'
      },
      {
        pagePath: 'pages/community/community',
        text: '社区',
        iconPath: 'assets/tabbar/community.png',
        selectedIconPath: 'assets/tabbar/community-active.png'
      },
      {
        pagePath: 'pages/orders/orders',
        text: '订单',
        iconPath: 'assets/tabbar/orders.png',
        selectedIconPath: 'assets/tabbar/orders-active.png'
      },
      {
        pagePath: 'pages/profile/profile',
        text: '我的',
        iconPath: 'assets/tabbar/profile.png',
        selectedIconPath: 'assets/tabbar/profile-active.png'
      }
    ]
  }
})
