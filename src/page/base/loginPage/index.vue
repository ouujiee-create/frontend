<template>
  <div class="login-container">
    <el-form
      class="login-form"
      :rules="rules"
      ref="login_form"
      :model="loginform"
    >
      <div class="header">
        <h1>您好！</h1>
        <h2>欢迎使用</h2>
        <br />
      </div>
      <el-form-item class="form-item" prop="account">
        <el-input
          class="form-input"
          placeholder="请输入账号"
          v-model.trim="loginform.account"
          type="account"
          clearable
        >
          <i slot="prefix" class="el-input__icon el-icon-user"></i>
        </el-input>
      </el-form-item>
      <el-form-item class="form-item" prop="password">
        <el-input
          class="form-input"
          placeholder="请输入密码"
          v-model="loginform.password"
          type="password"
          clearable
          show-password
        >
          <i slot="prefix" class="el-input__icon el-icon-lock"></i>
        </el-input>
      </el-form-item>
      <el-checkbox
        v-model="rememberPassword"
        @change="handleRemember"
        style="width: 400px; height: 10px; text-align: right; padding-top: 20px"
        >记住密码</el-checkbox
      >
      <el-button
        type="primary"
        class="login-btn"
        @click="handleLogin"
        :loading="loading"
        >登录</el-button
      >
    </el-form>
  </div>
</template>

<script>
import { login } from "@/axios/base/login";
export default {
  name: "PageLogin",
  data() {
    return {
      loginform: {
        account: "",
        password: "",
      },
      rules: {
        account: [
          { required: true, message: "请输入账号", trigger: "blur" },
          { min: 6, max: 12, message: "账号长度为6-12位", trigger: "blur" },
        ],
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 12, message: "密码长度为6-12位", trigger: "blur" },
        ],
      },
      loading: false,
      rememberPassword: false,
    };
  },
  created() {
    // 加载保存的密码
    const savedAccount = localStorage.getItem("loginAccount");
    const savedPassword = localStorage.getItem("loginPassword");
    if (savedAccount && savedPassword) {
      this.loginform.account = savedAccount;
      this.loginform.password = savedPassword;
      this.rememberPassword = true;
    }
  },
  methods: {
    handleRemember() {
      if (this.rememberPassword) {
        // 保存密码到localStorage
        localStorage.setItem("loginAccount", this.loginform.account);
        localStorage.setItem("loginPassword", this.loginform.password);
      } else {
        // 清除保存的密码
        localStorage.removeItem("loginAccount");
        localStorage.removeItem("loginPassword");
      }
    },
    handleLogin() {
      this.$refs.login_form.validate((valid) => {
        if (valid) {
          this.loading = true;
          setTimeout(() => {
            login(this.loginform)
              .then((res) => {
                if (res.status === 200) {
                  this.$message({
                    message: res.data.message || "登录成功",
                    type: "success",
                  });
                  // 登录成功时保存密码
                  if (this.rememberPassword) {
                    localStorage.setItem(
                      "loginAccount",
                      this.loginform.account
                    );
                    localStorage.setItem(
                      "loginPassword",
                      this.loginform.password
                    );
                  }
                  this.loading = false;
                  // 登录成功后，将用户信息存储到store中
                  // console.log("登录成功后，将用户信息存储到store中：");
                  // console.log(res.data.data);
                  this.$store.commit("user/setUserInfo", res.data.data);
                  this.$router.push({ name: "StudentHome" });
                } else {
                  this.$message({
                    message: res.data.message || "登录失败",
                    type: "error",
                  });
                  this.loading = false;
                }
              })
              .catch((err) => {
                this.$message({
                  message: "登录失败" + err,
                  type: "error",
                });
                this.loading = false;
              });
          }, 1000);
        } else {
          console.log("校验失败");
        }
      });
    },
  },
};
</script>

<style scoped>
.login-container {
  height: 100%;
  min-height: 900px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgb(233, 240, 247);
}
.login-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 400px;
  height: 400px;
  padding: 40px 30px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}
.login-btn {
  width: 100%;
  height: 40px;
  margin-top: 30px;
}
.form-input {
  width: 400px;
  height: 40px;
  margin: 20px 0px 0px 0px;
}
.form-item {
  width: 400px;
  padding-top: 20px;
  margin: 0;
}

.header {
  display: block;
  width: 400px;
}
</style>
