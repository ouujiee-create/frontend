<template>
  <div class="select-page-container">
    <div class="user-home-title">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item
          :to="{ path: '/StudentHome' }"
          style="font-size: 20px"
          >用户首页</el-breadcrumb-item
        >
        <el-breadcrumb-item style="font-size: 20px"
          >选择页面</el-breadcrumb-item
        >
      </el-breadcrumb>
    </div>
    <div class="select-page-content">
      <div class="info-container">
        <h1>方式选择</h1>

        <div class="buttons-container">
          <div class="select-button" v-on:click="handleClick('algorithm')">
            <i class="el-icon-monitor" style="font-size: 80px"></i>
            <div class="button-text">算法分配</div>
          </div>

          <div class="select-button" v-on:click="handleClick('manual')">
            <i class="el-icon-thumb" style="font-size: 80px"></i>
            <div class="button-text">自主选择</div>
          </div>
        </div>

        <div class="description">
          <h2>分配方式说明</h2>
          <hr />

          <p>
            <strong>算法分配寝室：</strong
            >基于您的个性化问卷信息，系统将智能匹配最适合您的室友和寝室，帮助您找到生活习惯相似的同学，提高寝室生活质量。
          </p>
          <p>
            <strong>自主选择寝室：</strong
            >您可以根据自己的偏好，在可选范围内自由选择寝室和床位，适合已有明确室友或对寝室位置有特殊要求的同学。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectPage",
  methods: {
    async handleClick(type) {
      await this.$router.push({ name: type });
    },
  },
};
</script>

<style scoped>
.select-page-container {
  height: 890px;
  width: 100%;
  border: 1px solid #716d6d31;
}

.user-home-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #f5f5f5;
}
.select-page-content {
  height: 870px;
  width: 100%;
  margin: 0px;
  padding: 40px;
  background-color: #f5f5f5;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  justify-items: center;
}
.info-container {
  height: 800px;
  width: 1000px;
  text-align: center;

  background-color: #f5f5f5;
}
.buttons-container {
  height: 250px;
  box-sizing: border-box;
  width: 100%;
  margin: 0px;
  padding: 25px;
  background-color: f5f5f5;
}
.select-button {
  display: inline-block;
  box-sizing: border-box;
  height: 200px;
  width: 400px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  margin: 0 30px;
  padding-top: 30px;
}
.select-button:hover {
  transform: translateY(-5px);
  background-color: #e3e1e1;
}
.button-text {
  padding-top: 20px;
  font-size: 30px;
}
.description {
  height: 300px;
  width: 850px;
  margin: 0 auto;
  padding: 0px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}
.description p {
  font-size: 20px;
  line-height: 1.5;
  margin: 20px 0;
  padding: 0 20px;
}
</style>
