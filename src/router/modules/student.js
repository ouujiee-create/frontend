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
]
