// Serviço da entidade Sponsor (patrocinador) — pedidos REST à API (/sponsors)
import { request, toQuery } from "./api";

export const sponsorService = {
  getAll: (filters) => request("GET", `/sponsors${toQuery(filters)}`),
  getOne: (id) => request("GET", `/sponsors/${id}`),
  add: (payload) => request("POST", "/sponsors", payload),
  edit: (payload) => request("PUT", `/sponsors/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/sponsors/${id}`),
};

export default sponsorService;
