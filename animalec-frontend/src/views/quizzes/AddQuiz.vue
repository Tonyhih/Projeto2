<template>
  <div>
    <HeaderPage
      title="Novo quiz"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Quizzes', to: { name: 'listQuizzes' } }, { text: 'Novo' }]"
    />
    <QuizForm @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import QuizForm from "@/components/QuizForm.vue";
import { MODULE_NAME, ADD_QUIZ } from "@/store/quiz/quiz.constants";

export default {
  name: "AddQuiz",
  components: { HeaderPage, QuizForm },
  computed: {
    ...mapGetters("quiz", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_QUIZ}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Quiz adicionado!", "success");
          this.$router.push({ name: "listQuizzes" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
