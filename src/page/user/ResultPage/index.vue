<template>
  <div class="result-page">
    <div class="result-page-title">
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
    <div class="result-page-content">
      <div class="result-page-content-title">
        <h2>结果</h2>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ResultPage",
};
</script>

<style scoped>
.result-page {
  height: 890px;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.result-page-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #f5f5f5;
}
.result-page-content {
  box-sizing: border-box;
  height: 870px;
  width: 100%;
  display: flex;
  justify-content: center;
  background-color: #f5f5f5;
  padding-top: 20px;
}
</style>
