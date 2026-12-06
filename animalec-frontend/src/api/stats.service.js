// Serviço do painel do back-office (contagens e animais por cobrir)
import { request } from "./api";

export const statsService = {
  get: () => request("GET", "/stats"),
};

export default statsService;
