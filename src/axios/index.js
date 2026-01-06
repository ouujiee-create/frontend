import axios from "axios";
import qs from "qs";

let service = axios.create({
  //创建axios实例
  withCredentials: false, // 跨域请求时是否需要使用凭证（如 Cookie）
  timeout: 1000 * 60 * 5, //设置超时时间
});

export function get(url, params) {
  return new Promise((resolve, reject) => {
    service
      .get(url, { params: params })
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        reject(err);
      });
  });
}

export function post(url, params) {
  return new Promise((resolve, reject) => {
    service
      .post(url, qs.stringify(params))
      .then((res) => {
        resolve(res);
      })
      .catch((err) => {
        reject(err);
      });
  });
}
// 导出实例，供全局使用
export default service;
