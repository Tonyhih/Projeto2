// Módulo Vuex dos contactos
import { contactService } from "@/api/contact.service";
import { SEND_EMAIL, SET_MESSAGE } from "./contact.constants";

const state = { message: "" };

const getters = {
  getMessage: (state) => state.message,
};

const actions = {
  [SEND_EMAIL]: ({ commit }, payload) => {
    return new Promise((resolve, reject) => {
      contactService
        .send(payload)
        .then(() => {
          commit(SET_MESSAGE, `Obrigado, ${payload.name}! A tua mensagem foi enviada.`);
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  },
};

export default { namespaced: true, state, getters, actions, mutations };
