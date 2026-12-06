// Módulo Vuex da entidade Questão
import { questionService } from "@/api/question.service";
import {
  FETCH_QUESTIONS,
  ADD_QUESTION,
  EDIT_QUESTION,
  REMOVE_QUESTION,
  SET_QUESTIONS,
  SET_MESSAGE,
} from "./question.constants";

const state = {
  questions: [],
  message: "",
};

const getters = {
  getQuestions: (state) => state.questions,
  getQuestionById: (state) => (id) => state.questions.find((item) => item._id === id),
  getMessage: (state) => state.message,
};

const actions = {
  // Obtém a lista (aceita filtros opcionais, enviados na query string)
  [FETCH_QUESTIONS]: ({ commit }, filters) => {
    return new Promise((resolve, reject) => {
      questionService
        .getAll(filters)
        .then((res) => {
          commit(SET_QUESTIONS, res);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [ADD_QUESTION]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      questionService
        .add(payload)
        .then((res) => {
          commit(SET_QUESTIONS, [...state.questions, res]);
          commit(SET_MESSAGE, "Questão adicionada com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [EDIT_QUESTION]: ({ commit, state }, payload) => {
    return new Promise((resolve, reject) => {
      questionService
        .edit(payload)
        .then((res) => {
          commit(SET_QUESTIONS, state.questions.map((item) => (item._id === res._id ? res : item)));
          commit(SET_MESSAGE, "Questão atualizada com sucesso!");
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [REMOVE_QUESTION]: ({ commit, state }, id) => {
    return new Promise((resolve, reject) => {
      questionService
        .remove(id)
        .then(() => {
          commit(SET_QUESTIONS, state.questions.filter((item) => item._id !== id));
          commit(SET_MESSAGE, "Questão removida com sucesso!");
          resolve();
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [SET_QUESTIONS]: (state, questions) => {
    state.questions = questions;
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
