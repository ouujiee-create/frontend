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
          <br>
        </div>
        <el-form-item class="form-item" prop="account">
          <!-- label 是 <el-form-item> 的核心属性，用于设置当前表单项的「标签文字」（如 “账号”“密码”），会显示在输入框左侧。
            prop 是 <el-form-item> 的关键属性，用于「关联 <el-form> 绑定的 rules 校验规则」—— 必须和 rules 中定义的规则名、form 数据对象的属性名一致。 -->
          <el-input
          class="form-input"
            placeholder="请输入账号"
            v-model.trim="loginform.account"
                        type="account"

            clearable
          >
            <!-- @input="input1jt" 实时监听这个输入框，可以用来执行去除非法符号方法 -->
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
          <el-link icon="el-icon-edit" @click="handleRemember('password')">记住密码？</el-link>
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
          { min: 5, max: 12, message: "账号长度为5-12位", trigger: "blur" },
        ],
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 12, message: "密码长度为6-12位", trigger: "blur" },
        ],
      },
      loading: false,
    };
  },
  methods: {
    handleRemember(field) {
      alert(field);
  },
    handleLogin() {
      this.$refs.login_form.validate((valid) => {
        if (valid) {
          this.loading = true;
          setTimeout(() => {

            login(this.loginform).then((res) => {
              if (res.code === 200) {
                this.$message({
                  message: "登录成功",
                  type: "success",
                });
                this.loading = false;
                this.$router.push({ name: "StudentHome" });
              } else {
                this.$message({
                  message: res.msg,
                  type: "error",
                });
                this.loading = false;
              }
            }).catch((err) => {
              this.$message({
                message: "登录失败"+err,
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
  }
}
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
  padding:0;
  margin: 0;
}

.header {
  display: block;
  width: 400px;
}
</style>