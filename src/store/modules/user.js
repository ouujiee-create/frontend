export default {
  namespaced: true, //开启命名空间，防止模块之间的状态冲突
  state: {
    userInfo: {}, //用户信息
  },
  mutations: {
    setUserInfo(state, userInfo) {
      //设置用户信息
      state.userInfo = userInfo;
    },

  },

  actions: {},
  getters: {
    getUserInfo(state) {
      //获取用户信息
      return state.userInfo;
    },
  },
};
