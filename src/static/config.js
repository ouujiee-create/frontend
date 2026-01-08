const port = 8090; //端口号
const ip = "localhost"; //IP地址
let HTT_URL = ""; //HTTP地址
if (window.APP_NODE_ENV === "development") {
  //如果是开发环境
  HTT_URL = `http://${ip}:${port}`; //HTTP地址
}
const REQUEST_URL = {
  //请求URL
  AXIOS_TIMEOUT: 10000, //axios超时时间
  wsUrl: `ws://${ip}:${port}`, //WebSocket地址
  ApiUrlAuth: `${HTT_URL}`, //认证 / 授权相关接口地址
  ApiUrl1: `${HTT_URL}/api/base`, //api基础地址
  ApiUrl2: `${HTT_URL}`, //基础地址
};
const BASE_ERL = REQUEST_URL; //基础地址
const apiURL = {
  BASE_URL1: BASE_ERL.ApiUrl1, //基础地址
  BASE_URL2: BASE_ERL.ApiUrl2, //基础地址
};
window.apiURL = apiURL; //API地址

const config = {
  list: [{}],
};
window.logConfig = config; //日志配置
