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

    <!-- 主内容区域 -->
    <div class="container">
      <!-- 算法分配说明 -->
      <div class="algorithm-info">
        <div class="algorithm-icon">🤖</div>
        <h3 class="algorithm-title">智能匹配，找到最适合你的室友</h3>
        <p class="algorithm-description">
          我们的智能算法将基于您的生活习惯、作息时间、兴趣爱好等多维度信息，为您匹配最适合的室友和寝室。
          通过科学的数据分析，提高寝室生活质量，帮助您找到志同道合的室友。
        </p>
      </div>

      <!-- 分配步骤 -->
      <div class="allocation-steps">
        <h3 class="steps-title">分配流程</h3>
        <div class="steps-grid">
          <div class="step-item">
            <div class="step-number">1</div>
            <h4 class="step-title">提交问卷</h4>
            <p class="step-description">
              填写详细的生活习惯、作息时间、兴趣爱好等信息
            </p>
          </div>
          <div class="step-item">
            <div class="step-number">2</div>
            <h4 class="step-title">智能匹配</h4>
            <p class="step-description">
              系统算法根据多维度数据进行智能分析和匹配
            </p>
          </div>
          <div class="step-item">
            <div class="step-number">3</div>
            <h4 class="step-title">查看结果</h4>
            <p class="step-description">查看系统为您推荐的最佳寝室和室友组合</p>
          </div>
          <div class="step-item">
            <div class="step-number">4</div>
            <h4 class="step-title">确认入住</h4>
            <p class="step-description">确认分配结果或申请重新分配</p>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button type="primary" class="btn btn-primary" @click="startMatching"
          >开始智能匹配</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectAlgorithm",
  methods: {
    startMatching() {
      // 开始智能匹配的逻辑
      this.$router.push({ name: "ResultPage" });
    },
  },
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

.select-algorithm-container {
  width: 100%;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
}

/* 主内容区域 */
.container {
  width: 800px;
  margin: 0 auto;
  padding-top: 20px;
  height: 870px;
  box-sizing: border-box;
}

/* 算法分配说明 */
.algorithm-info {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 10px;
  margin-bottom: 30px;
  text-align: center;
}

.algorithm-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.algorithm-title {
  font-size: 28px;
  color: #1a237e;
  margin-bottom: 20px;
}

.algorithm-description {
  font-size: 16px;
  line-height: 1.8;
  color: #666;
  max-width: 800px;
  margin: 0 auto 30px;
}

/* 分配步骤 */
.allocation-steps {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 10px;
  margin-bottom: 30px;
}

.steps-title {
  font-size: 20px;
  color: #1a237e;
  margin-bottom: 20px;
  text-align: center;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.step-item {
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #ddd;
  text-align: center;
}

.step-number {
  display: inline-block;
  width: 40px;
  height: 40px;
  background-color: #1a237e;
  color: white;
  border-radius: 50%;
  line-height: 40px;
  font-size: 20px;
  margin-bottom: 15px;
}

.step-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.step-description {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 30px 0;
}

.btn {
  padding: 12px 30px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background-color: #1a237e;
  color: white;
}

.btn-primary:hover {
  background-color: #3f51b5;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(26, 35, 126, 0.3);
}

.btn-secondary {
  background-color: #f0f0f0;
  color: #333;
}

.btn-secondary:hover {
  background-color: #e0e0e0;
}
</style>
