<template>
  <b-container class="py-4">
    <p v-if="!quiz" class="text-center text-muted">A carregar...</p>

    <template v-else>
      <h1 class="page-title text-center">Quiz n.º {{ quiz.level }} — {{ quiz.name }}</h1>

      <b-card no-body>
        <b-tabs v-model="tabIndex" pills card vertical nav-wrapper-class="col-md-3">
          <!-- Lista de questões -->
          <b-tab
            v-for="(question, index) in quiz.questions"
            :key="question._id"
            :title="`Questão ${index + 1}`"
            :disabled="index !== current || finished"
          >
            <b-card>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h2 class="h5 mb-0">{{ question.name }}</h2>
                <span class="badge badge-pill p-2" :class="seconds <= 10 ? 'badge-danger' : 'badge-success'">
                  <i class="fa fa-stopwatch mr-1"></i>TEMPO: {{ seconds }}
                </span>
              </div>
              <p class="small text-muted mb-2">Escolha múltipla</p>
              <div class="mb-3" v-html="question.description"></div>

              <b-form-radio-group
                v-model="selected"
                :options="question.answers.map((a, i) => ({ text: a.answer, value: i }))"
                stacked
                :name="`q-${question._id}`"
              />
              <b-button class="mt-3" variant="success" :disabled="selected === null" @click="answer()">
                <i class="fa fa-check mr-2"></i>Responder
              </b-button>
            </b-card>
          </b-tab>

          <!-- Aba de resultados -->
          <b-tab title="Resultados" :disabled="!finished">
            <b-card class="text-center">
              <h2 class="h4">Resultados</h2>
              <p class="h5">
                <span class="text-success"><i class="fa fa-check"></i> {{ correct }} certas</span>
                <span class="text-danger ml-3"><i class="fa fa-times"></i> {{ wrong }} erradas</span>
              </p>
              <p v-if="wrong === 0" class="lead">Parabéns! Ganhaste {{ quiz.points }} pontos.</p>
              <p v-else class="lead">Tens de acertar em todas para ganhar pontos. Tenta outra vez!</p>
              <b-button variant="success" class="m-1" @click="restart()"><i class="fa fa-redo mr-2"></i>JOGAR DE NOVO</b-button>
              <b-button variant="outline-success" class="m-1" :to="{ name: 'quizzes' }"><i class="fa fa-list mr-2"></i>QUIZZES</b-button>
              <b-button variant="outline-success" class="m-1" :to="{ name: 'animals' }"><i class="fa fa-paw mr-2"></i>VER ANIMAIS</b-button>
            </b-card>
          </b-tab>
        </b-tabs>
      </b-card>
    </template>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { SET_PROFILE } from "@/store/auth/auth.constants";
import { MODULE_NAME, FETCH_QUIZZES } from "@/store/quiz/quiz.constants";
import { EDIT_USER } from "@/store/user/user.constants";

const TIME = 30;

export default {
  name: "Quiz",
  data: () => ({
    tabIndex: 0,
    current: 0,
    selected: null,
    answers: [],
    seconds: TIME,
    run: null,
    finished: false,
  }),
  computed: {
    ...mapGetters("quiz", ["getQuizById"]),
    ...mapGetters("auth", ["getProfile", "getUserType"]),
    quiz() {
      return this.getQuizById(this.$route.params.quizId);
    },
    correct() {
      return this.answers.filter((a) => a).length;
    },
    wrong() {
      return this.answers.length - this.correct;
    },
  },
  created() {
    if (this.quiz) return this.start();
    this.$store
      .dispatch(`${MODULE_NAME}/${FETCH_QUIZZES}`)
      .then(() => this.start())
      .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
  },
  beforeDestroy() {
    clearInterval(this.run);
  },
  methods: {
    start() {
      if (!this.quiz) return;
      this.startTimer();
    },
    // Cronómetro de 30 segundos por questão
    startTimer() {
      clearInterval(this.run);
      this.seconds = TIME;
      this.run = setInterval(() => {
        this.seconds--;
        if (this.seconds === 0) {
          clearInterval(this.run);
          this.$confirm("Queres jogar novamente?", "Tempo excedido!", "warning", {
            confirmButtonText: "Sim",
            cancelButtonText: "Não",
          })
            .then(() => this.restart())
            .catch(() => this.$router.push({ name: "quizzes" }));
        }
      }, 1000);
    },
    answer() {
      const question = this.quiz.questions[this.current];
      this.answers.push(question.answers[this.selected].correct);
      this.selected = null;
      if (this.current + 1 < this.quiz.questions.length) {
        this.current++;
        this.tabIndex = this.current;
        this.startTimer();
      } else {
        clearInterval(this.run);
        this.finished = true;
        this.$nextTick(() => (this.tabIndex = this.quiz.questions.length));
        if (this.wrong === 0) this.complete();
      }
    },
    // Todas certas: soma os pontos (só na primeira vez que o nível é resolvido)
    complete() {
      const profile = this.getProfile;
      if (this.getUserType === "admin" || this.quiz.level !== profile.gamification.quiz + 1) return;
      const payload = {
        _id: profile._id,
        gamification: {
          points: profile.gamification.points + this.quiz.points,
          quiz: this.quiz.level,
        },
      };
      this.$store
        .dispatch(`user/${EDIT_USER}`, payload)
        .then((updated) => {
          this.$store.commit(`auth/${SET_PROFILE}`, updated);
          this.$alert(`Ganhaste ${this.quiz.points} pontos e desbloqueaste o nível seguinte!`, "Quiz completado", "success");
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
    restart() {
      this.current = 0;
      this.answers = [];
      this.selected = null;
      this.finished = false;
      this.tabIndex = 0;
      this.startTimer();
    },
  },
};
</script>
