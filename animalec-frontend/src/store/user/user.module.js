// Módulo Vuex da entidade Utilizador
import { userService } from "@/api/user.service";
import {
  FETCH_USERS,
  ADD_USER,
  EDIT_USER,
  REMOVE_USER,
  FETCH_RANKING,
  SET_USERS,
  SET_MESSAGE,
} from "./user.constants";

const state = {
  users: [],
  message: "",
};

const getters = {
  getUsers: (state) => state.users,
  getUsersById: (state) => (id) => state.users.find((item) => item._id === id),
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_USERS]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      userService
        .getAll(filters)
        .then((res) => {
          commit(SET_USERS, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_USER]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      userService
        .add(payload)
        .then((res) => {
          commit(SET_USERS, [...state.users, res]);
          commit(SET_MESSAGE, "Utilizador adicionado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_USER]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      userService
        .edit(payload)
        .then((res) => {
          commit(SET_USERS, state.users.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Utilizador atualizado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_USER]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      userService
        .remove(id)
        .then(() => {
          commit(SET_USERS, state.users.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Utilizador removido com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
  // Ranking público (só nome e pontos), ordenado por pontos
  [FETCH_RANKING]: () => userService.getRanking(),
};

const mutations = {
  [SET_USERS]: (state, users) => {
    state.users = users;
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
