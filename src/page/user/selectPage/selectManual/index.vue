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
      <div class="filter-container">
        <div class="filter-container-title">
          楼栋选择
          <el-select v-model="value" placeholder="请选择" style="width: 600px">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="filter-container-title">
          楼层选择
          <el-select v-model="value" placeholder="请选择" style="width: 600px">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="filter-container-title">
          寝室选择
          <el-select v-model="value" placeholder="请选择" style="width: 600px">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <el-button type="primary" style="width: 200px" round
          >主要按钮</el-button
        >
      </div>
      <div class="content-container">
        <div class="infinite-list-header">
          <span>楼栋</span>
          <span>楼层</span>
          <span>寝室</span>
          <span>寝室类型</span>
          <span>剩余床位</span>
          <span >操作</span>
        </div>
        <ul
          class="infinite-list"
          v-infinite-scroll="load"
          style="overflow: auto"
        >
          <li v-for="i in options" :key="i.value" class="infinite-list-item">
            <span>{{ i.Building }}</span>
          <span>{{ i.Floor }}</span>
          <span>{{ i.Room }}</span>
          <span>{{ i.Room_type }}</span>
          <span>{{ i.Vacant_beds }}</span>
          <span style="text-align: center; color: blue;" >{{ i.Operation }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectManual",
  data() {
    return {
      currentPage: 1,
      total: 100,
      value: "",
      options: [
        {
          Building: "1栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "2栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "3栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "4栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "5栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "6栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
        {
          Building: "7栋",
          Floor: "1楼",
          Room: "101",
          Room_type: "4人寝室",
          Vacant_beds: "4",
          Operation: "选择",
        },
      ],
    };
  },
  methods: {
    handleCurrentChange(val) {
      console.log(val);
      this.currentPage = val;
    },
  },
};
</script>

<style scoped>
.select-manual-container {
  height: 890px;
  width: 100%;
  background-color: #fdfdfd;
}
.user-home-title {
  height: 20px;
  width: 100%;
  margin: 0px;
  padding: 0px;
  background-color: #ffffff;
}
.info-container {
  height: 870px;
  width: 900px;
  margin: 50px auto;
  text-align: center;
}
.filter-container {
  flex-direction: column;
  height: 300px;
  width: 100%;
  margin: 0 auto;
  padding: 0px;
  border: 1px solid #ddd;
  border-radius: 13px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
}
.content-container {
  height: 400px;
  width: 100%;
  margin: 50px auto;
  padding: 0px;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 13px;
}
.filter-container-title {
  font-size: 20px;
  color: #1a237e;
  margin-bottom: 20px;
  text-align: center;
  width: 800px;
  height: 40px;
  padding-top: 12px;
}
.infinite-list {
  height: 340px;
  border-radius: 0 0 13px 13px;
  width: 100%;
  margin-style-type: none;
  padding-left: 0;
  background-color: #1a237e;
}
.infinite-list-item {
  width: 900px;
  background-color: #ffffff;
  padding: 0;
  font-size: 24px;
  color: #666;
}
.infinite-list-header {
  text-align: center;
  width: 900px;
  height: 50px;
  padding: 12px 0 0 0;
  background-color: #f6f2f2;
  border-radius: 13px 13px 0 0;
}
.infinite-list-header span {
  display: inline-block;
  font-size: 24px;
  color: #1a237e;
  width: 150px;
  height: 40px;
  line-height: 40px;
  font-weight: 900;
}
.infinite-list-item span {
  display: inline-block;
  font-size: 22px;
  color: #666;
  width: 150px;
  height: 55px;
  line-height: 55px;
  border-bottom: 1px solid #ddd;
}
</style>
