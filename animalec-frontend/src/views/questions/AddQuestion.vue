<template>
  <div>
    <HeaderPage
      title="Nova questão"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Questões', to: { name: 'listQuestions' } }, { text: 'Nova' }]"
    />
    <QuestionForm @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import QuestionForm from "@/components/QuestionForm.vue";
import { MODULE_NAME, ADD_QUESTION } from "@/store/question/question.constants";

export default {
  name: "AddQuestion",
  components: { HeaderPage, QuestionForm },
  computed: {
    ...mapGetters("question", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_QUESTION}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Questão adicionada!", "success");
          this.$router.push({ name: "listQuestions" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
