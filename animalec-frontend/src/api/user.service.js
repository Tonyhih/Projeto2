// Serviço da entidade Utilizador — pedidos REST à API (/users)
import { request, toQuery } from "./api";

export const userService = {
  getAll: (filters) => request("GET", `/users${toQuery(filters)}`),
  getOne: (id) => request("GET", `/users/${id}`),
  add: (payload) => request("POST", "/users", payload),
  edit: (payload) => request("PUT", `/users/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/users/${id}`),
  // ranking público (só nome e pontos)
  getRanking: () => request("GET", "/users/ranking"),
};

export default userService;
