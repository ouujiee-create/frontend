import { Message } from "element-ui";//引入 Element UI 的 Message 组件
import { isNil } from "lodash";//引入 Lodash 工具库的 isNil 函数，用于判断值是否为 null 或 undefined

const messageCache = new Map();// 用于存储已创建的 Message 实例，键名基于 cacheKey 或「类型-内容」拼接

export function showErrorMessage(option) {// 显示错误消息
// 生成消息缓存的唯一键名：优先使用自定义 cacheKey，无则用「类型-内容」拼接（避免重复）
  const key = option.cacheKey || `${option.type}-${option.message}`;

  // 从缓存中获取已存在的 Message 实例（根据唯一 key 匹配）
  let instance = messageCache.get(key);

  // 缓存命中：如果实例存在 且 实例处于可见状态（未关闭）
  if (instance && instance?.visible) {
    // 1. 清除实例原有自动关闭的定时器（避免旧定时器提前关闭新内容）
    instance.clearTimer();
    // 2. 更新实例的消息文本内容（覆盖原有内容）
    instance.message = option.message;
    // 3. 更新消息显示时长：
    //    - 如果传入的 duration 是 null/undefined，保留实例原有时长
    //    - 否则使用传入的新时长（isNil 仅判断 null/undefined，0 是有效值）
    instance.duration = isNil(option.duration) ? instance.duration : option.duration;
    // 4. 更新消息类型（比如从 error 改为 warning，适配样式变化）
    instance.type = option.type;
    // 5. 重新启动自动关闭定时器（基于新的 duration）
    instance.startTimer();
    // 6. 将更新后的实例 DOM 重新挂载到 body 中（确保消息能正常显示）
    document.body.appendChild(instance.$el);
  } else {
    // 缓存未命中：实例不存在 或 已关闭，创建新的 Message 实例
    instance = Message({
      // 解构合并配置项：将传入的所有配置（如 type/message/duration）透传给 Message 组件
      ...option,
      // 重写 Message 组件的 onClose 回调函数（核心：缓存清理 + 自定义回调）
      onClose: (...args) => {
        // 第一步：消息关闭后，从缓存中删除该实例（避免缓存堆积，内存泄漏）
        messageCache.delete(key);
        // 第二步：如果传入了自定义 onClose 回调，执行该回调（保持原有逻辑）
        // call 作用：将回调函数的 this 指向 Message 实例，参数透传
        option.onClose?.call(instance, ...args);
      },
    });
    // 将新创建的实例存入缓存，供下次调用时复用
    messageCache.set(key, instance);
  }

  // 返回 Message 实例：外部可通过实例手动操作（如 instance.close() 手动关闭）
  return instance;
}