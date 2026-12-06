// Serviço de contactos — envia a mensagem ao administrador
import { request } from "./api";

export const contactService = {
  send: (payload) => request("POST", "/contacts", payload),
};

export default contactService;
