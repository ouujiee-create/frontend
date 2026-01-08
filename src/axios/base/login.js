import { post } from "@/axios";
const prefix = window.apiURL.BASE_URL1;
export function login(params) {
  return post(`${prefix}/login`, params);
}
