export default [
  {
    path: "/StudentHome",
    name: "StudentHome",
    component: () => import("@/page/user/homePage"),
    meta: {
      title: "学生首页",
      isAuth: true,
    },
  },
  {
    path: "/UserHome",
    name: "UserHome",
    component: () => import("@/page/user/userHome"),
    meta: {
      title: "个人主页",
      isAuth: true,
    },
  },
  {
    path: "/SelectPage",
    name: "SelectPage",
    component: () => import("@/page/user/selectPage"),
    meta: {
      title: "请选择您的操作",
      isAuth: true,
    },
  },
  {
    path: "/algorithm",
    name: "algorithm",
    component: () => import("@/page/user/selectPage/selectAlgorithm"),
    meta: {
      title: "算法分配寝室",
      isAuth: true,
    },
  },
  {
    path: "/manual",
    name: "manual",
    component: () => import("@/page/user/selectPage/selectManual"),
    meta: {
      title: "自主选择寝室",
      isAuth: true,
    },
  },
  {
    path: "/MapPage",
    name: "MapPage",
    component: () => import("@/page/user/mapPage"),
    meta: {
      title: "地图",
      isAuth: true,
    },
  },
  {
    path: "/ResultPage",
    name: "结果页面",
    component: () => import("@/page/user/resultPage"),
    meta: {
      title: "查看结果",
      isAuth: true,
    },
  },
];
