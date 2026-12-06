// Módulo Vuex da entidade Especialista
import { expertService } from "@/api/expert.service";
import {
  FETCH_EXPERTS,
  ADD_EXPERT,
  EDIT_EXPERT,
  REMOVE_EXPERT,
  SET_EXPERTS,
  SET_MESSAGE,
} from "./expert.constants";

const state = {
  experts: [],
  message: "",
};

const getters = {
  getExperts: (state) => state.experts,
  getExpertById: (state) => (id) => state.experts.find((item) => item._id === id),
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_EXPERTS]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      expertService
        .getAll(filters)
        .then((res) => {
          commit(SET_EXPERTS, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_EXPERT]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      expertService
        .add(payload)
        .then((res) => {
          commit(SET_EXPERTS, [...state.experts, res]);
          commit(SET_MESSAGE, "Especialista adicionado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_EXPERT]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      expertService
        .edit(payload)
        .then((res) => {
          commit(SET_EXPERTS, state.experts.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Especialista atualizado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_EXPERT]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      expertService
        .remove(id)
        .then(() => {
          commit(SET_EXPERTS, state.experts.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Especialista removido com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_EXPERTS]: (state, experts) => {
    state.experts = experts;
  },
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
