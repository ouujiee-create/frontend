<template>
  <div class="footer">
    <p>&copy; 2025 {{ LAYOUT_CONSTANTS.SHOOL_NAME }} 版权所有</p>
  </div>
</template>

<script>
export default {
  name: 'LayoutFooter',
    data() {
    return {
      LAYOUT_CONSTANTS: window.LAYOUT_CONSTANTS,
    };
  },
}
</script>

<style scoped>
.footer {
   display: flex;
  align-items: center; 
  justify-content: flex-end;
  height: 100%;
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;

}
.footer p {
  color: #fff;    margin-right: 60px;

}
</style>