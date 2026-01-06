<template>
  <div class="home-page">
    <feature-list></feature-list>

  </div>
</template>

<script>
  import FeatureList from './feature-list';
export default {
  name: "StudentHome",
  components: {
    FeatureList,
  },
};
</script>

<style scoped>
.home-page {
  height: 890px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-image: url("@/assets/user/home-page/background.png"); 
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
display: flex;
align-items: end;
justify-content: center;
padding-bottom: 100px;
box-sizing: border-box;
}

</style>
