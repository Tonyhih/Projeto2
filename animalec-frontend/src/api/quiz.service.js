// Serviço da entidade Quiz — pedidos REST à API (/quizzes)
import { request, toQuery } from "./api";

export const quizService = {
  getAll: (filters) => request("GET", `/quizzes${toQuery(filters)}`),
  getOne: (id) => request("GET", `/quizzes/${id}`),
  add: (payload) => request("POST", "/quizzes", payload),
  edit: (payload) => request("PUT", `/quizzes/${payload._id}`, payload),
  remove: (id) => request("DELETE", `/quizzes/${id}`),
};

export default quizService;
