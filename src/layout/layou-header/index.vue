<template>
  <div class="header">
    <img src="" alt="logo" width="100px" height="100px" />
    <div class="system-menu-items">
    <h1>{{ LAYOUT_CONSTANTS.SHOOL_NAME }}</h1>
    <p>{{ LAYOUT_CONSTANTS.SHOOL_ENGLISH_NAME }}</p></div>
  </div>
</template>

<script>
export default {
  name: "LayoutHeader",
  data() {
    return {
      LAYOUT_CONSTANTS: window.LAYOUT_CONSTANTS,
    };
  },
};
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background: rgba(31, 80, 227);
}
.system-menu-items {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column; /* 垂直排列 */
  height: 100%;
  width: 440px;
  color: #fff;
}
</style>
