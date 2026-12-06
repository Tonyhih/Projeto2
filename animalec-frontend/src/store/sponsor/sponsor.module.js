// Módulo Vuex da entidade Patrocinador
import { sponsorService } from "@/api/sponsor.service";
import {
  FETCH_SPONSORS,
  ADD_SPONSOR,
  EDIT_SPONSOR,
  REMOVE_SPONSOR,
  SET_SPONSORS,
  SET_MESSAGE,
} from "./sponsor.constants";

const state = {
  sponsors: [],
  message: "",
};

const getters = {
  getSponsors: (state) => state.sponsors,
  getSponsorById: (state) => (id) => state.sponsors.find((item) => item._id === id),
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_SPONSORS]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      sponsorService
        .getAll(filters)
        .then((res) => {
          commit(SET_SPONSORS, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_SPONSOR]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      sponsorService
        .add(payload)
        .then((res) => {
          commit(SET_SPONSORS, [...state.sponsors, res]);
          commit(SET_MESSAGE, "Patrocinador adicionado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_SPONSOR]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      sponsorService
        .edit(payload)
        .then((res) => {
          commit(SET_SPONSORS, state.sponsors.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Patrocinador atualizado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_SPONSOR]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      sponsorService
        .remove(id)
        .then(() => {
          commit(SET_SPONSORS, state.sponsors.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Patrocinador removido com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_SPONSORS]: (state, sponsors) => {
    state.sponsors = sponsors;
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
