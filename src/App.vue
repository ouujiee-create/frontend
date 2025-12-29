<template>
  <div id="app">
    <page-layout>
    </page-layout>
  </div>
</template>
<script>
import pageLayout from "./layout";
export default {
  name: "App",
  components: {
    pageLayout,
  },
};
</script>
<style scoped>
  * {
    margin: 0px;
    padding: 0px;
  }
#app {
  height: 100%;
  width: 100%;
  margin: 0px;
  padding: 0px;
  box-sizing: border-box;
}
</style>
