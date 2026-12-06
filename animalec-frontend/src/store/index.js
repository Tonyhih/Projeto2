import Vue from "vue";
import Vuex from "vuex";

import auth from "./auth/auth.module";
import user from "./user/user.module";
import animal from "./animal/animal.module";
import quiz from "./quiz/quiz.module";
import question from "./question/question.module";
import contact from "./contact/contact.module";
import sponsor from "./sponsor/sponsor.module";
import expert from "./expert/expert.module";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    // Níveis dos utilizadores e respetivos avatares (Tabela A.2 do livro)
    userLevels: [
      { level: 1, name: "Iniciante", min: 0, max: 100, avatar: "iniciante" },
      { level: 2, name: "Aprendiz", min: 100, max: 200, avatar: "aprendiz" },
      { level: 3, name: "Júnior", min: 200, max: 300, avatar: "junior" },
      { level: 4, name: "Especialista", min: 300, max: 400, avatar: "especialista" },
      { level: 5, name: "Mestre", min: 400, max: Infinity, avatar: "mestre" },
    ],
  },
  getters: {
    getUserLevelByPoints: (state) => (points = 0) =>
      state.userLevels.find((userLevel) => points >= userLevel.min && points < userLevel.max) ||
      state.userLevels[0],
  },
  modules: {
    auth,
    user,
    animal,
    quiz,
    question,
    contact,
    sponsor,
    expert,
  },
});
