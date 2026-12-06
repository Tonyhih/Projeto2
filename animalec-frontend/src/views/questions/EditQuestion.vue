<template>
  <div>
    <HeaderPage
      title="Editar questão"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Questões', to: { name: 'listQuestions' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <QuestionForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import QuestionForm from "@/components/QuestionForm.vue";
import { questionService } from "@/api/question.service";
import { MODULE_NAME, EDIT_QUESTION } from "@/store/question/question.constants";

export default {
  name: "EditQuestion",
  components: { HeaderPage, QuestionForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("question", ["getQuestionById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.questionId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getQuestionById(id);
    if (item) {
      this.item = item;
    } else {
      questionService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_QUESTION}`, { ...payload, _id: this.$route.params.questionId })
        .then(() => {
          this.$alert(this.getMessage, "Questão atualizada!", "success");
          this.$router.push({ name: "listQuestions" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
