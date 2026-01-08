<template>
  <div class="feature-list">
    <div class="feature-title">
      <h1 style="color: #ffffff">核心功能</h1>
    </div>
    <div class="feature-item">
      <div class="feature-item-title" v-on:click="handleClick('UserHome')">
        <i class="el-icon-user" style="font-size: 120px"></i>
        <h2>个人主页</h2>
      </div>
      <div class="feature-item-title" v-on:click="handleClick('SelectPage')">
        <i class="el-icon-monitor" style="font-size: 120px"></i>
        <h2>智能匹配</h2>
      </div>
      <div class="feature-item-title" v-on:click="handleClick('MapPage')">
        <i class="el-icon-guide" style="font-size: 120px"></i>
        <h2>全图预览</h2>
      </div>
      <div class="feature-item-title" v-on:click="handleClick('ResultPage')">
        <i class="el-icon-search" style="font-size: 120px"></i>
        <h2>查看结果</h2>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FeatureList",
  methods: {
    async handleClick(name) {
      await this.$router.push({ path: name });
      
    },
  },
};
</script>

<style scoped>
.feature-list {
  height: 350px;
  width: 1100px;
  margin: 0px;
  padding: 0px;
}
.feature-title {
  height: 100px;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.feature-item {
  height: 250px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  display: flex;
}
.feature-item-title {
  box-sizing: border-box;
  height: 250px;
  width: 270px;
  margin: 0px 10px;
  padding: 0px;
  border-radius: 10px;
  background-color: #0f276f;
  color: #ffffff;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.feature-item-title:hover {
  background-color: #3b4874a8;
  color: #5d5959;
}
</style>
