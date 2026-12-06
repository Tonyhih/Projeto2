// Módulo Vuex da autenticação
import { authService } from "@/api/auth.service";
import { STORAGE_ACCESS_TOKEN, STORAGE_USER_PROFILE } from "@/api/config";
import {
  AUTH_LOGIN,
  AUTH_REGISTER,
  AUTH_LOGIN_SUCCESS,
  AUTH_LOGOUT_SUCCESS,
  SET_PROFILE,
  SET_MESSAGE,
} from "./auth.constants";

const state = {
  message: "",
  token: localStorage.getItem(STORAGE_ACCESS_TOKEN) || sessionStorage.getItem(STORAGE_ACCESS_TOKEN) || "",
  profile: JSON.parse(
    localStorage.getItem(STORAGE_USER_PROFILE) || sessionStorage.getItem(STORAGE_USER_PROFILE) || "{}"
  ),
};

const getters = {
  isUserLoggedIn: (state) => state.token !== "",
  getProfile: (state) => state.profile,
  getProfileName: (state) => state.profile.name,
  getUserType: (state) => state.profile.type,
  getToken: (state) => state.token,
  getMessage: (state) => state.message,
};

const actions = {
  [AUTH_LOGIN]: ({ commit }, payload) => {
    return new Promise((resolve, reject) => {
      authService
        .login(payload)
        .then((res) => {
          commit(AUTH_LOGIN_SUCCESS, { token: res.token, profile: res.profile });
          commit(SET_MESSAGE, `Bem-vindo, ${res.profile.name}!`);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
  [AUTH_REGISTER]: ({ commit }, payload) => {
    return new Promise((resolve, reject) => {
      authService
        .register(payload)
        .then((res) => {
          commit(SET_MESSAGE, `Utilizador ${res.name} registado! Já podes entrar.`);
          resolve(res);
        })
        .catch((err) => reject(err));
    });
  },
};

const mutations = {
  [AUTH_LOGIN_SUCCESS]: (state, data) => {
    state.token = data.token;
    localStorage.setItem(STORAGE_ACCESS_TOKEN, data.token);
    state.profile = data.profile;
    localStorage.setItem(STORAGE_USER_PROFILE, JSON.stringify(data.profile));
  },
  [AUTH_LOGOUT_SUCCESS]: (state) => {
    state.token = "";
    state.profile = {};
    localStorage.removeItem(STORAGE_ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_USER_PROFILE);
  },
  // Atualiza o perfil guardado (depois de editar o perfil ou de completar um quiz)
  [SET_PROFILE]: (state, profile) => {
    state.profile = profile;
    localStorage.setItem(STORAGE_USER_PROFILE, JSON.stringify(profile));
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
