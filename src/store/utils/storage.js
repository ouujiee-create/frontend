const STORAGE_PREFIX = "APP_STORAGE"; //存储前缀

export default class WebStorage {
  //web存储类
  constructor(
    options = {
      storage: window.localStorage, //存储对象（localStorage或sessionStorage）
      prefix: null, //存储前缀
    }
  ) {
    this.storage = options.storage; //存储对象
    this.prefix = options.prefix || STORAGE_PREFIX; //存储前缀
  }
  getKey(key) {
    //获取存储键名
    return `${this.prefix}_${key}`.toUpperCase();
  }
  set(key, value, expires = this.timeout) {
    //设置存储项
    const stringifValue = JSON.stringify({
      value,
      time: Date.now(),
      expires: expires != null ? Date.now() + expires * 1000 : null, //过期时间（单位：秒）
    });
    this.storage.setItem(this.getKey(key), stringifValue);
  }
  get(key) {
    //获取存储项
    const val = this.storage.getItem(this.getKey(key));
    if (val == null) {
      return null;
    }
    const { value, expires } = JSON.parse(val);
    if (expires != null && expires < Date.now()) {
      //如果过期时间不为null且已过期
      this.remove(key); //删除过期项
      return null;
    }
    return value;
  }
  remove(key) {
    //删除存储项
    this.storage.removeItem(this.getKey(key));
  }
  clear() {
    //清空所有存储项
    this.storage.clear();
  }
}
export const ss = new WebStorage(); //默认导出web存储实例
export const ls = new WebStorage({ storage: window.localStorage }); //导出localStorage实例
