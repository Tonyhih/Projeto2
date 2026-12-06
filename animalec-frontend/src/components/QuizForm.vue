<template>
  <form @submit.prevent="submit">
    <b-form-row>
      <b-col md="6">
        <b-form-group label="Nome" label-for="txtName" label-class="obrigatorio">
          <b-form-input id="txtName" v-model="quiz.name" required />
        </b-form-group>
      </b-col>
      <b-col md="3">
        <b-form-group label="Nível" label-for="sltLevel" label-class="obrigatorio">
          <b-form-select id="sltLevel" v-model.number="quiz.level" required @change="questions = []">
            <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
          </b-form-select>
        </b-form-group>
      </b-col>
      <b-col md="3">
        <b-form-group label="Pontos" label-for="txtPoints" label-class="obrigatorio">
          <b-form-input id="txtPoints" v-model.number="quiz.points" type="number" min="0" required />
        </b-form-group>
      </b-col>
    </b-form-row>

    <!-- Associar questões existentes do mesmo nível -->
    <fieldset class="form-section">
      <legend>Questões do nível {{ quiz.level }}</legend>
      <p v-if="!available.length" class="text-muted small mb-0">Não há questões deste nível. Cria-as primeiro em Questões.</p>
      <b-form-checkbox-group v-model="questions" stacked>
        <b-form-checkbox v-for="q in available" :key="q._id" :value="q._id">{{ q.name }}</b-form-checkbox>
      </b-form-checkbox-group>
    </fieldset>

    <b-button type="submit" variant="success" class="mr-2"><i class="fas fa-save mr-2"></i>{{ value ? "ATUALIZAR" : "ADICIONAR" }}</b-button>
    <b-button variant="outline-secondary" :to="{ name: 'listQuizzes' }"><i class="fas fa-times mr-2"></i>CANCELAR</b-button>
  </form>
</template>

<script>
import { mapGetters } from "vuex";
import { FETCH_QUESTIONS } from "@/store/question/question.constants";

export default {
  name: "QuizForm",
  props: { value: { type: Object, default: null } },
  data() {
    const quiz = this.value ? JSON.parse(JSON.stringify(this.value)) : { name: "", level: 1, points: 50, questions: [] };
    return { quiz, questions: quiz.questions.map((q) => q._id || q) };
  },
  computed: {
    ...mapGetters("question", ["getQuestions"]),
    available() {
      return this.getQuestions.filter((q) => q.level === this.quiz.level);
    },
  },
  created() {
    this.$store.dispatch(`question/${FETCH_QUESTIONS}`).catch(() => {});
  },
  methods: {
    submit() {
      this.$emit("submit", { ...this.quiz, questions: this.questions });
    },
  },
};
</script>
