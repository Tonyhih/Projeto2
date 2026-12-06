<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Quizzes</h1>
    <b-row>
      <b-col v-for="quiz in quizzes" :key="quiz._id" sm="6" lg="4" class="mb-4">
        <b-card class="text-center h-100 card-hover" :border-variant="state(quiz).variant">
          <p class="text-muted mb-1">NÍVEL {{ quiz.level }}</p>
          <h2 class="h4 text-animalec">{{ quiz.name }}</h2>
          <p class="small mb-2">{{ quiz.questions.length }} questões · {{ quiz.points }} pontos</p>
          <b-button
            :variant="state(quiz).variant"
            :disabled="state(quiz).label === 'bloqueado'"
            @click="playQuiz(quiz._id)"
          >
            <i :class="`fa fa-${state(quiz).icon} mr-2`"></i>{{ state(quiz).label }}
          </b-button>
        </b-card>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, FETCH_QUIZZES } from "@/store/quiz/quiz.constants";

export default {
  name: "Quizzes",
  data: () => ({ quizzes: [] }),
  computed: {
    ...mapGetters("quiz", ["getQuizzes"]),
    ...mapGetters("auth", ["getProfile", "getUserType"]),
    lastQuiz() {
      return this.getProfile.gamification ? this.getProfile.gamification.quiz : 0;
    },
  },
  created() {
    this.$store
      .dispatch(`${MODULE_NAME}/${FETCH_QUIZZES}`)
      .then(() => {
        this.quizzes = [...this.getQuizzes].sort((q1, q2) => q1.level - q2.level);
      })
      .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
  },
  methods: {
    // Três estados possíveis: resolvido, a resolver e bloqueado
    state(quiz) {
      if (this.getUserType === "admin" || quiz.level === this.lastQuiz + 1) {
        return { label: "a resolver", variant: "success", icon: "play" };
      }
      if (quiz.level <= this.lastQuiz) return { label: "resolvido", variant: "info", icon: "check" };
      return { label: "bloqueado", variant: "secondary", icon: "lock" };
    },
    playQuiz(quizId) {
      this.$router.push({ name: "quiz", params: { quizId } });
    },
  },
};
</script>
