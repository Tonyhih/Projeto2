// Módulo Vuex da entidade Quiz
import { quizService } from "@/api/quiz.service";
import {
  FETCH_QUIZZES,
  ADD_QUIZ,
  EDIT_QUIZ,
  REMOVE_QUIZ,
  SET_QUIZZES,
  SET_MESSAGE,
} from "./quiz.constants";

const state = {
  quizzes: [],
  message: "",
};

const getters = {
  getQuizzes: (state) => state.quizzes,
  getQuizById: (state) => (id) => state.quizzes.find((item) => item._id === id),
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_QUIZZES]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      quizService
        .getAll(filters)
        .then((res) => {
          commit(SET_QUIZZES, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_QUIZ]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      quizService
        .add(payload)
        .then((res) => {
          commit(SET_QUIZZES, [...state.quizzes, res]);
          commit(SET_MESSAGE, "Quiz adicionado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_QUIZ]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      quizService
        .edit(payload)
        .then((res) => {
          commit(SET_QUIZZES, state.quizzes.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Quiz atualizado com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_QUIZ]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      quizService
        .remove(id)
        .then(() => {
          commit(SET_QUIZZES, state.quizzes.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Quiz removido com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_QUIZZES]: (state, quizzes) => {
    state.quizzes = quizzes;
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
