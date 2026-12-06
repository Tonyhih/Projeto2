<template>
  <div>
    <HeaderPage title="Gestão de questões" :crumbs="[{ text: 'Questões' }]">
      <template #actions>
        <b-button variant="success" class="mr-2" :to="{ name: 'addQuestion' }"><i class="fas fa-plus mr-2"></i>ADICIONAR QUESTÃO</b-button>
        <b-button variant="outline-secondary" :to="{ name: 'admin' }"><i class="fas fa-bars mr-2"></i>MENU PRINCIPAL</b-button>
      </template>
    </HeaderPage>

    <div class="table-responsive">
      <table class="table table-striped bg-white">
        <thead class="thead-dark">
          <tr>
            <th scope="col">QUESTÃO</th>
            <th scope="col">NÍVEL</th>
            <th scope="col">N.º RESPOSTAS</th>
            <th scope="col">AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="question of getQuestions" :key="question._id">
            <td>{{ question.name }}</td>
            <td>{{ question.level }}</td>
            <td>{{ question.answers.length }}</td>
            <td class="text-nowrap">
              <router-link :to="{ name: 'editQuestion', params: { questionId: question._id } }" class="btn btn-sm btn-primary mr-1">
                <i class="fa fa-edit"></i> EDITAR
              </router-link>
              <button type="button" class="btn btn-sm btn-warning mr-1" @click="viewQuestion(question)"><i class="fa fa-search"></i> VER</button>
              <button type="button" class="btn btn-sm btn-danger" @click="removeQuestion(question._id)"><i class="fa fa-trash-alt"></i> REMOVER</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import { escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_QUESTIONS, REMOVE_QUESTION } from "@/store/question/question.constants";

export default {
  name: "ListQuestions",
  components: { HeaderPage },
  computed: {
    ...mapGetters("question", ["getQuestions", "getMessage"]),
  },
  created() {
    this.$store.dispatch(`${MODULE_NAME}/${FETCH_QUESTIONS}`).catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
  },
  methods: {
    viewQuestion(question) {
      const answers = question.answers
        .map((a) => `${a.correct ? "✅" : "▫️"} ${escapeHtml(a.answer)}`)
        .join("<br>");
      this.$fire({
        title: question.name,
        html: `<div style="text-align:left"><p>Nível ${question.level} · escolha múltipla</p>${question.description || ""}<p class="mt-2">${answers}</p></div>`,
      });
    },
    removeQuestion(id) {
      this.$confirm("A questão também é retirada dos quizzes. Se sim, clique em OK", "Deseja mesmo remover a questão?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar",
      })
        .then(() =>
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_QUESTION}`, id)
            .then(() => this.$alert(this.getMessage, "Questão removida!", "success"))
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        )
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
