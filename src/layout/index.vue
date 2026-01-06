<template>
  <div class="layout">
    <div class="header" v-if="!$route.meta.showHeader">
      <layout-header></layout-header>
    </div>
    <div class="content">
      <router-view></router-view>
    </div>
    <div class="footer">
      <layout-footer></layout-footer>
    </div>
  </div>
</template>

<script>
import LayoutHeader from './layou-header';
import LayoutFooter from './layout-footer';
export default {
  name: 'PageLayout',
  components: {
    'layout-header': LayoutHeader,
    'layout-footer': LayoutFooter,
  },
}
</script>
<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  margin: 0px;
  padding: 0px;
    background: rgba(93, 123, 216);

}
.header {
  flex-shrink: 0;
  height: 100px;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.content {
  flex: 1;
  width: 100%;
  margin: 0px;
  padding: 0px;
}
.footer {
  flex-shrink: 0;
  height: 80px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background: rgba(93, 123, 216);
}
</style>