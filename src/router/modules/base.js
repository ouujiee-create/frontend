export default [
  {
    path: '/',
    name: 'PageHome',
    // component: () => import('@/page/base/homePage'),

    component: () => import('@/page/user/selectPage'),
    meta: {
      title: '首页',
      isAuth: true,
    },

  },
  {
    path: '/login',
    name: 'PageLogin',
    component: () => import('@/page/base/loginPage'),
    meta: {
      title: '登录',
      isAuth: false,
    },
  },
]

