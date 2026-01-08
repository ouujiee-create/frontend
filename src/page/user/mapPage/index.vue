<template>
  <div class="map-page">
    <div class="map-page-title">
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
    <div class="map-page-content">
      <h2>地点地图</h2>
        <iframe
          src="https://www.720yun.com/t/0bvkshdw5d9#scene_id=111463761"
          allowfullscreen
            style="
    width: 90%; 
    max-width: 1100px;
    height: 800px;
    border: none; 
    border-radius: 30px;
  "
        ></iframe>
    </div>
  </div>
</template>

<script>
export default {
  name: "MapPage",
};
</script>

<style scoped>
.map-page {
  height: 890px;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.map-page-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #f5f5f5;
}
.map-page-content {
  box-sizing: border-box;
  height: 870px;
  width: 100%;
  text-align: center;
  background-color: #f5f5f5;
  padding-top: 20px;
}

</style>
