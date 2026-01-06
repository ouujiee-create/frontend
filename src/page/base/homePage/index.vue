<template>
  <div class="home-container">
    <section id="home" class="hero">
      <div class="hero-content">
        <h2>欢迎来到湖南信息学院</h2>
        <p>培养创新人才 · 引领科技未来</p>
        <p class="hero-subtitle">湖南省重点本科院校 · 信息技术人才培养基地</p>
      </div>
    </section>

    <section id="about" class="about">
      <div class="container">
        <p class="section-title">学院概况</p>
        <div class="about-content">
          <div class="about-text">
            <p>
              湖南信息学院是一所全日制普通本科高校，位于湖南省长沙市。学校秉承"厚德博学、求真创新"的校训，致力于培养具有创新精神和实践能力的高素质人才。
            </p>
            <p>
              学院设有计算机科学、软件工程、人工智能、数据科学等多个热门专业，拥有先进的实验设施和优秀的师资队伍。毕业生就业率常年保持在95%以上，深受用人单位好评。
            </p>
          </div>
          <div class="about-stats">
            <div class="stat-item">
              <span class="stat-number">30+</span>
              <span class="stat-label">年办学历史</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">20000+</span>
              <span class="stat-label">在校学生</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">1000+</span>
              <span class="stat-label">教职员工</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">95%</span>
              <span class="stat-label">就业率</span>
            </div>
          </div>
        </div>
      </div>
      <div class="login-btn">
        <el-button
          type="primary"
          style="height: 100px; width: 1000px; font-size: 36px"
          round
          @click="handleLoginClick"
          >点击进入寝室管理系统</el-button
        >
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "PageHome",
  methods: {
    handleLoginClick() {
      this.$router.push({ name: "PageLogin" });
    },
  },
};
</script>

<style scoped>
.home-container {
  background: url("@/assets/base/system-home/beijin1.png") no-repeat center center fixed;
  background-size: cover;
  width: 100%;
  min-height: 100vh;
}

.hero {
  height: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
  padding-top: 70px;
}

.hero-content h2 {
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: bold;
}

.hero-content p {
  font-size: 24px;
  margin-bottom: 10px;
}

.hero-subtitle {
  font-size: 18px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-title {
  text-align: center;
  font-size: 36px;
  color: #333;
  margin-bottom: 50px;
}

.about {
  padding: 100px 0;
  background: #f8f9fa;
}

.about-content {
  display: flex;
  gap: 60px;
  align-items: center;
}

.about-text {
  flex: 1;
}

.about-text p {
  font-size: 16px;
  line-height: 1.8;
  color: #666;
  margin-bottom: 20px;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  flex: 1;
}

.stat-item {
  background: #fff;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
}

.stat-item:hover {
  transform: translateY(-5px);
}

.stat-number {
  display: block;
  font-size: 36px;
  font-weight: bold;
  color: #1a5f7a;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}
.login-btn {
  margin-top: 30px;
  height: 250px;
  width: 100%;
  border-radius: 10px;
  text-align: center;
  line-height: 250px;
}
</style>
