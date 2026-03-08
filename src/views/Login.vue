<!-- 登录页面 双模式页面 -->

<template>
  <div class = 'login'>
    <s-header :name="state.type == 'login' ? '登录' : '注册'" :back="'/home'"></s-header>
    <img class="logo" src="https://s.yezgea02.com/1604045825972/newbee-mall-vue3-app-logo.png" alt="logo" />
    <div class = "login-body">
      <van-form @submit="onSubmit">
        <van-field
          v-model="state.username"
          name = "username"
          label="用户名"
          placeholder="请输入用户名"
          :rules="[{required: true,message: '请填写用户名'}]"
          />
        <van-field
          v-model="state.password"
          name = "password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{required: true,message: '请填写密码'}]"
          />
        <van-field
          center
          clearable
          label="验证码"
          placeholder="输入验证码"
          v-model="state.verify"
        >
          <template #button>
            <vue-img-verify ref="verifyRef" />
          </template>
        </van-field>

        <div>
          <div class="link-text" @click="toggleMode">
            {{ state.type == 'login' ? '没有账号？去注册' : '已有账号？去登录' }}
          </div>
          <van-button round block type="primary" native-type="submit">
            {{ state.type == 'login' ? '登录' : '注册' }}
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup>
  import { reactive,ref } from 'vue';
  import sHeader from '@/components/SimpleHeader.vue';
  import VueImgVerify from '@/components/VueImageVerify.vue';
  import { showSuccessToast, showFailToast, showToast } from 'vant';
  import { login,register } from '@/service/user';
  import md5 from 'js-md5' // 引入 MD5 加密库
  import { setLocal } from '@/common/js/utils' // 引入存储工具

  // 获取验证码组件实例
  const verifyRef = ref(null);

  const state = reactive({
    username: '',
    password: '',
    type: 'login', //当前模式：login 登录 register 注册
    verify: '', // 用户输入的验证码
  })
  //切换模式
  const toggleMode = () => {
    state.type = state.type == 'login' ? 'register' : 'login';
    state.verify = ''; //清除验证码
  }
  // 表单提交函数
  // const onSubmit = async () => {
    
  //   const imgCode = verifyRef.value.state.imgCode || ''; // 获取验证码组件生成的验证码
  //   //1. 验证码校验
  //   if(state.verify.toLocaleLowerCase() != imgCode.toLocaleLowerCase()){
  //     showFailToast('验证码错误，请重新输入');
  //     state.verify = '';
  //     verifyRef.value.handleDraw(); // 重新绘制验证码
  //     return;
  //   }
  //   //2.
  //   if(state.type=='login'){
  //     // login
  //     const {data} = await login({
  //       "loginName":value.username,
  //       "passwordMd5":md5(value.password)
  //     })
  //     // 登录成功
  //     setLocal('token',data)
  //     // 跳转回首页
  //     window.location.href = '/'
  //   }else{
  //     //注册
  //     await register({
  //       "loginName":value.username,
  //       "passwordMd5":md5(value.password)
  //     })
  //     showSuccessToast('注册成功，请登录');
  //     // 切换回登录模式`
  //     toggleMode();
  //   }
  // }

  //改进
  const submitting = ref(false); // 防止重复提交
  const onSubmit = async () => {
    const imgCode = verifyRef.value?.state.imgCode || '';
    if (state.verify.toLowerCase() !== imgCode.toLowerCase()) {
      showFailToast('验证码错误，请重新输入');
      state.verify = '';
      verifyRef.value.handleDraw();
      return;
    }

    if (submitting.value) return; // 如果正在提交，直接返回
    submitting.value = true; // 设置为正在提交
    const loading = showToast({
      type: 'loading',
      message: '提交中...',
      duration: 0,
    });
    try {
      if (state.type === 'login') {
      // 假设 login 返回的是后端业务数据（直接是 token 或对象）
      const resp = await login({
        loginName: state.username,
        passwordMd5: md5(state.password)
      });
      const token = resp?.data ?? resp; // 根据实际返回结构调整
      setLocal('token', token);
      window.location.href = '/';
    }
    else {
      await register({
        loginName: state.username,
        passwordMd5: md5(state.password)
      });
      showSuccessToast('注册成功，请登录');
      toggleMode();
    }
    } 
    catch (error) {
      //error 可能是axios错误对象或者拦截器reject的业务对象
      const message = error?.response?.data?.message || '提交失败，请稍后重试';
      showFailToast(message);
    } 
    finally {
      submitting.value = false; // 重置提交状态
      loading.clear?.(); // 关闭加载提示
    }
  }

</script>
<style lang="less" scoped>
  .login {
    .logo {
      width: 120px;
      height: 120px;
      display: block;
      margin: 80px auto 20px;
    }
    .login-body {
      padding: 0 20px;
    }
    .link-text {
      font-size: 14px;
      margin-bottom: 20px;
      color: #1989fa;
      display: inline-block;
      cursor: pointer;
    }
  }
</style>