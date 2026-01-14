<template>
  <div class="select-manual-container">
    <div class="user-home-title">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item
          :to="{ path: '/StudentHome' }"
          style="font-size: 20px"
          >用户首页</el-breadcrumb-item
        >
        <el-breadcrumb-item
          :to="{ path: '/SelectPage' }"
          style="font-size: 20px"
          >选择页面</el-breadcrumb-item
        >
        <el-breadcrumb-item style="font-size: 20px"
          >自主选择</el-breadcrumb-item
        >
      </el-breadcrumb>
    </div>
    <div class="info-container">
      <h1>自主选择</h1>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectManual",
};
</script>

<style scoped>
.user-home-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #f5f5f5;
}
.info-container {
  height: 870px;
  width: 100%;
  text-align: center;

  background-color: #f5f5f5;
}
</style>
