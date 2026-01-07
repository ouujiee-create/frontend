export default [
  {
    path: '/StudentHome',
    name: 'StudentHome',
    component: () => import('@/page/user/homePage'),
    meta: {
      title: '学生首页',
      isAuth: true,
    },

  },
    {
    path: '/UserHome',
    name: 'UserHome',
    component: () => import('@/page/user/userHome'),
    meta: {
      title: '个人主页',
      isAuth: true,
    },

  },
  {
    path: '/SelectPage',
    name: 'SelectPage',
    component: () => import('@/page/user/selectPage'),
    meta: {
      title: '请选择您的操作',
      isAuth: true,
    },
  },
  {
    path: '/MapPage',
    name: 'MapPage',
    component: () => import('@/page/user/mapPage'),
    meta: {
      title: '地图',
      isAuth: true,
    },
  },
  {
    path: '/ResultPage',
    name: 'ResultPage',
    component: () => import('@/page/user/ResultPage'),
    meta: {
      title: '查看结果',
      isAuth: true,
    },
  },
]
