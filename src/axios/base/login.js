import { get, post } from "@/axios";
const prefix = "/base/login";
export function findTask(params) {
  return post(`${prefix}/project/findProject`, params);
}