<template>
  <div>
    <HeaderPage title="Gestão de quizzes" :crumbs="[{ text: 'Quizzes' }]">
      <template #actions>
        <b-button variant="success" class="mr-2" :to="{ name: 'addQuiz' }"><i class="fas fa-plus mr-2"></i>ADICIONAR QUIZ</b-button>
        <b-button variant="outline-secondary" :to="{ name: 'admin' }"><i class="fas fa-bars mr-2"></i>MENU PRINCIPAL</b-button>
      </template>
    </HeaderPage>

    <div class="table-responsive">
      <table class="table table-striped bg-white">
        <thead class="thead-dark">
          <tr>
            <th scope="col">NOME</th>
            <th scope="col">NÍVEL</th>
            <th scope="col">PONTOS</th>
            <th scope="col">N.º QUESTÕES</th>
            <th scope="col">AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="quiz of getQuizzes" :key="quiz._id">
            <td>{{ quiz.name }}</td>
            <td>{{ quiz.level }}</td>
            <td>{{ quiz.points }}</td>
            <td>{{ quiz.questions.length }}</td>
            <td class="text-nowrap">
              <router-link :to="{ name: 'editQuiz', params: { quizId: quiz._id } }" class="btn btn-sm btn-primary mr-1">
                <i class="fa fa-edit"></i> EDITAR
              </router-link>
              <button type="button" class="btn btn-sm btn-warning mr-1" @click="viewQuiz(quiz)"><i class="fa fa-search"></i> VER</button>
              <button type="button" class="btn btn-sm btn-danger" @click="removeQuiz(quiz._id)"><i class="fa fa-trash-alt"></i> REMOVER</button>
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
import { MODULE_NAME, FETCH_QUIZZES, REMOVE_QUIZ } from "@/store/quiz/quiz.constants";

export default {
  name: "ListQuizzes",
  components: { HeaderPage },
  computed: {
    ...mapGetters("quiz", ["getQuizzes", "getMessage"]),
  },
  created() {
    this.$store.dispatch(`${MODULE_NAME}/${FETCH_QUIZZES}`).catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
  },
  methods: {
    viewQuiz(quiz) {
      const questions = quiz.questions.map((q, i) => `${i + 1}. ${escapeHtml(q.name)}`).join("<br>");
      this.$fire({
        title: quiz.name,
        html: `<div style="text-align:left"><p>Nível ${quiz.level} · ${quiz.points} pontos</p><p><strong>Questões</strong><br>${questions || "—"}</p></div>`,
      });
    },
    removeQuiz(id) {
      this.$confirm("Se sim, clique em OK", "Deseja mesmo remover o quiz?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar",
      })
        .then(() =>
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_QUIZ}`, id)
            .then(() => this.$alert(this.getMessage, "Quiz removido!", "success"))
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        )
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
