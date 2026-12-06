<template>
  <div>
    <HeaderPage
      title="Editar quiz"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Quizzes', to: { name: 'listQuizzes' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <QuizForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import QuizForm from "@/components/QuizForm.vue";
import { quizService } from "@/api/quiz.service";
import { MODULE_NAME, EDIT_QUIZ } from "@/store/quiz/quiz.constants";

export default {
  name: "EditQuiz",
  components: { HeaderPage, QuizForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("quiz", ["getQuizById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.quizId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getQuizById(id);
    if (item) {
      this.item = item;
    } else {
      quizService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_QUIZ}`, { ...payload, _id: this.$route.params.quizId })
        .then(() => {
          this.$alert(this.getMessage, "Quiz atualizado!", "success");
          this.$router.push({ name: "listQuizzes" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
