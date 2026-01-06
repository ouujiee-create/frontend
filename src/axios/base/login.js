import { get } from "@/axios";
const prefix = "/api";
export function findTask(params) {
  return get(`${prefix}/getTaskDetail`, params);
}
