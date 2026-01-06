<template>
  <div class="user-home">
    <div class="user-home-title">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item
          :to="{ path: '/StudentHome' }"
          style="font-size: 20px"
          >用户首页</el-breadcrumb-item
        >
        <el-breadcrumb-item style="font-size: 20px"
          >个人主页</el-breadcrumb-item
        >
      </el-breadcrumb>
    </div>
    <div class="user-home-content">
      <user-info />
      <dorm-info />
    </div>
  </div>
</template>

<script>
import UserInfo from "./user-info";
import DormInfo from "./dorm-info";
export default {
  name: "UserHome",
  components: {
    UserInfo,
    DormInfo,
  },
  methods: {},
};
</script>

<style scoped>
.user-home {
  height: 890px;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.user-home-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;

  background-color: #ffffff;
}
.user-home-content {
  height: 870px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #ffffff;
}
</style>
