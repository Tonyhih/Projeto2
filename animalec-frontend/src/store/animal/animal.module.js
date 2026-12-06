// Módulo Vuex da entidade Animal
import { animalService } from "@/api/animal.service";
import {
  FETCH_ANIMALS,
  ADD_ANIMAL,
  EDIT_ANIMAL,
  REMOVE_ANIMAL,
  SET_ANIMALS,
  SET_MESSAGE,
} from "./animal.constants";

const state = {
  animals: [],
  message: "",
};

const getters = {
  getAnimals: (state) => state.animals,
  getAnimalsById: (state) => (id) => state.animals.find((item) => item._id === id),
  // N.º de animais de que um utilizador gostou
  getStarsByUserId: (state) => (id) =>
    state.animals.filter((animal) => animal.evaluation.map(String).includes(String(id))).length,
  // N.º de comentários feitos por um utilizador
  getCommentsByUserId: (state) => (id) => {
    let count = 0;
    state.animals.forEach((animal) => {
      count += animal.comments.filter((comment) => String(comment.user && comment.user._id ? comment.user._id : comment.user) === String(id)).length;
    });
    return count;
  },
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_ANIMALS]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      animalService
        .getAll(filters)
        .then((res) => {
          commit(SET_ANIMALS, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_ANIMAL]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      animalService
        .add(payload)
        .then((res) => {
          commit(SET_ANIMALS, [...state.animals, res]);
          commit(SET_MESSAGE, "Animal adicionado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_ANIMAL]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      animalService
        .edit(payload)
        .then((res) => {
          commit(SET_ANIMALS, state.animals.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Animal atualizado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_ANIMAL]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      animalService
        .remove(id)
        .then(() => {
          commit(SET_ANIMALS, state.animals.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Animal removido com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_ANIMALS]: (state, animals) => {
    state.animals = animals;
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
