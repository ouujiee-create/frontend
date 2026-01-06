export default [
  {
    path: '/studenthome',
    name: 'StudentHome',
    component: () => import('@/page/user/homePage'),
    meta: {
      title: '学生首页',
      isAuth: true,
    },

  },
    {
    path: '/userhome',
    name: 'UserHome',
    component: () => import('@/page/user/userHome'),
    meta: {
      title: '个人主页',
      isAuth: true,
    },

  },
]
