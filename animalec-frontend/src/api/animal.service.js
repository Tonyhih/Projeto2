// Serviço da entidade Animal — pedidos REST à API (/animals)
import { request, toQuery } from "./api";

export const animalService = {
  getAll: (filters) => request("GET", `/animals${toQuery(filters)}`),
  getOne: (id) => request("GET", `/animals/${id}`),
  add: (payload) => request("POST", "/animals", payload),
  edit: (payload) => request("PUT", `/animals/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/animals/${id}`),
  // rotas públicas: patrocinadores ativos e especialistas disponíveis do animal
  getSponsors: (id) => request("GET", `/animals/${id}/sponsors`),
  getExperts: (id) => request("GET", `/animals/${id}/experts`),
};

export default animalService;
