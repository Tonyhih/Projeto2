// Serviço da entidade Questão — pedidos REST à API (/questions)
import { request, toQuery } from "./api";

export const questionService = {
  getAll: (filters) => request("GET", `/questions${toQuery(filters)}`),
  getOne: (id) => request("GET", `/questions/${id}`),
  add: (payload) => request("POST", "/questions", payload),
  edit: (payload) => request("PUT", `/questions/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/questions/${id}`),
};

export default questionService;
