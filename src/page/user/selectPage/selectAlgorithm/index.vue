<template>
  <div class="select-algorithm-container">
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
          >算法分配</el-breadcrumb-item
        >
      </el-breadcrumb>
    </div>
    <div class="info-container">
      <h1>算法分配</h1>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectAlgorithm",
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
</style>
