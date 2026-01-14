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
      <div class="info-container">
        <div class="info-box">
          <div class="info-box-left">
            <div class="info-name">
              <span style="font-size: 50px; color: #183282; font-weight: 800"
                >{{ userInfo.name }}</span
              ><el-tag type="info">未激活</el-tag>
            </div>
          </div>
          <div class="info-box-right">
            <div style="display: flex; align-items: center; margin-top: 40px">
              <i class="el-icon-office-building"></i>
              部门&nbsp;&nbsp;软件设计开发部门
            </div>
          </div>
        </div>
        <div
          class="info-box"
          style="border-top: 1px solid #837e7e; height: 600px"
        >
          <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="个人信息" name="first"
              ><UserInfo></UserInfo
            ></el-tab-pane>
            <el-tab-pane label="习惯管理" name="second"
              ><HabitInfo></HabitInfo
            ></el-tab-pane>
            <el-tab-pane label="部门信息" name="third"
              ><RoomInfo></RoomInfo
            ></el-tab-pane>
          </el-tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import UserInfo from "./user-info";
import HabitInfo from "./habit-info";
import RoomInfo from "./room-info";
export default {
  name: "UserHome",
  data() {
    return {
      activeName: "first",
      userInfo: null,

    };
  },
  created() {
    this.userInfo = this.$store.getters["user/getUserInfo"];
    if (!this.userInfo) {
      console.log("user-home_userInfo不存在");
      // 如果用户信息不存在，跳转到登录页
      this.$router.push({ name: "Login" });
    }
    else{
      console.log("user-home_userInfo存在:", this.userInfo);
    }
  },

  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
  },
  components: {
    UserInfo,
    HabitInfo,
    RoomInfo,
  },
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
  background-color: #f5f5f5;
}
.user-home-content {
  box-sizing: border-box;
  height: 870px;
  width: 100%;
  display: flex;
  justify-content: center;
  background-color: #f5f5f5;
  padding-top: 20px;
}
.info-container {
  height: 828px;
  width: 998px;
  border: 1px solid #716d6d31;
  background-color: #ffffff;
}

.info-box {
  /* 向左排列 */
  justify-content: flex-start;
  height: 160px;
  width: 950px;
  margin: 25px 25px 0px 25px;
}
.info-box-left {
  float: left;
  width: 350px;
  height: 150px;
  box-sizing: border-box;
  border-right: 1px solid #837e7e;
  justify-items: center;
  padding: auto;
}
.info-name {
  margin: 40px 0px 0px 0px;
  display: flex;
  align-items: center;
  width: 250px;
}
.info-box-right {
  float: left;
  justify-items: center;
  width: 600px;
  height: 150px;
  box-sizing: border-box;
  font-size: 20px;
  padding-top: 20px;
}
</style>
