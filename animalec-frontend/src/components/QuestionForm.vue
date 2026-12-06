<template>
  <form @submit.prevent="submit">
    <b-form-row>
      <b-col md="9">
        <b-form-group label="Questão" label-for="txtName" label-class="obrigatorio">
          <b-form-input id="txtName" v-model="question.name" required />
        </b-form-group>
      </b-col>
      <b-col md="3">
        <b-form-group label="Nível" label-for="sltLevel" label-class="obrigatorio">
          <b-form-select id="sltLevel" v-model.number="question.level" required>
            <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
          </b-form-select>
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-form-group label="Descrição (aceita HTML)" label-for="txtDescription">
      <b-form-textarea id="txtDescription" v-model="question.description" rows="2" />
    </b-form-group>

    <!-- Respostas: escolha múltipla com uma correta -->
    <fieldset class="form-section">
      <legend>Respostas (marca a correta)</legend>
      <div v-for="(a, index) in answers" :key="index" class="d-flex align-items-center mb-2">
        <b-form-radio v-model="correct" :value="index" name="correct" class="mr-2" :aria-label="`Resposta ${index + 1} é a correta`" />
        <b-form-input v-model="a.answer" required :placeholder="`Resposta ${index + 1}`" class="mr-2" />
        <b-button variant="outline-danger" :disabled="answers.length <= 2" @click="removeAnswer(index)" aria-label="Remover resposta">
          <i class="fa fa-trash"></i>
        </b-button>
      </div>
      <b-button variant="outline-success" size="sm" @click="answers.push({ answer: '' })"><i class="fas fa-plus mr-1"></i>ADICIONAR RESPOSTA</b-button>
    </fieldset>

    <b-button type="submit" variant="success" class="mr-2"><i class="fas fa-save mr-2"></i>{{ value ? "ATUALIZAR" : "ADICIONAR" }}</b-button>
    <b-button variant="outline-secondary" :to="{ name: 'listQuestions' }"><i class="fas fa-times mr-2"></i>CANCELAR</b-button>
  </form>
</template>

<script>
export default {
  name: "QuestionForm",
  props: { value: { type: Object, default: null } },
  data() {
    const question = this.value
      ? JSON.parse(JSON.stringify(this.value))
      : { name: "", level: 1, description: "", type: "multiple-choice", answers: [{ answer: "" }, { answer: "" }] };
    const correct = Math.max(0, question.answers.findIndex((a) => a.correct));
    return { question, answers: question.answers.map((a) => ({ answer: a.answer })), correct };
  },
  methods: {
    removeAnswer(index) {
      this.answers.splice(index, 1);
      if (this.correct >= this.answers.length) this.correct = 0;
    },
    submit() {
      const answers = this.answers.map((a, i) => ({ answer: a.answer, correct: i === this.correct }));
      this.$emit("submit", { ...this.question, answers });
    },
  },
};
</script>
