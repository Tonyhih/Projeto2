// Serviço da entidade Expert (especialista) — pedidos REST à API (/experts)
import { request, toQuery } from "./api";

export const expertService = {
  getAll: (filters) => request("GET", `/experts${toQuery(filters)}`),
  getOne: (id) => request("GET", `/experts/${id}`),
  add: (payload) => request("POST", "/experts", payload),
  edit: (payload) => request("PUT", `/experts/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/experts/${id}`),
};

export default expertService;
