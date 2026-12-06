<template>
  <div>
    <h1 class="page-title text-left">Gestão do Animalec</h1>

    <!-- Cartões de acesso às entidades -->
    <b-row>
      <b-col sm="6" xl="4" v-for="box in boxes" :key="box.routeName">
        <AdminOptionBox
          :routeName="box.routeName"
          :iconName="box.iconName"
          :title="box.title"
          :count="counts ? counts[box.key] : null"
          :countLabel="box.label(counts)"
          :isNew="box.isNew"
        />
      </b-col>
    </b-row>

    <!-- Animais "por cobrir": sem patrocinador ativo ou sem especialista disponível -->
    <b-card class="mt-2" header="Animais por cobrir" header-class="font-weight-bold">
      <p class="small text-muted">Animais sem patrocinador ativo e/ou sem especialista disponível para validar o conteúdo.</p>
      <p v-if="porCobrir && !porCobrir.length" class="mb-0 text-success">Todos os animais estão cobertos. 🎉</p>
      <ul v-else class="list-unstyled mb-0">
        <li v-for="a in porCobrir" :key="a._id" class="py-1 border-bottom">
          <strong>{{ a.name }}</strong>
          <router-link v-if="a.semSponsor" :to="{ name: 'addSponsor', query: { animal: a._id } }" class="chip ml-2">
            <i class="fas fa-plus mr-1"></i>sem patrocinador
          </router-link>
          <router-link v-if="a.semExpert" :to="{ name: 'addExpert', query: { animal: a._id } }" class="chip ml-1">
            <i class="fas fa-plus mr-1"></i>sem especialista
          </router-link>
        </li>
      </ul>
    </b-card>
  </div>
</template>

<script>
import AdminOptionBox from "@/components/AdminOptionBox.vue";
import { statsService } from "@/api/stats.service";

export default {
  name: "Admin",
  components: { AdminOptionBox },
  data() {
    return {
      counts: null,
      porCobrir: null,
      boxes: [
        { routeName: "listUsers", iconName: "users", title: "Utilizadores", key: "users", label: () => "registos" },
        { routeName: "listAnimals", iconName: "dog", title: "Animais", key: "animals", label: () => "registos" },
        { routeName: "listQuizzes", iconName: "file-alt", title: "Quizzes", key: "quizzes", label: () => "registos" },
        { routeName: "listQuestions", iconName: "question-circle", title: "Questões", key: "questions", label: () => "registos" },
        {
          routeName: "listSponsors",
          iconName: "hand-holding-heart",
          title: "Patrocinadores",
          key: "sponsors",
          isNew: true,
          label: (c) => (c ? `registos · ${c.sponsorsAtivos} ativos` : ""),
        },
        {
          routeName: "listExperts",
          iconName: "user-graduate",
          title: "Especialistas",
          key: "experts",
          isNew: true,
          label: (c) => (c ? `registos · ${c.expertsDisponiveis} disponíveis` : ""),
        },
      ],
    };
  },
  created() {
    statsService
      .get()
      .then((stats) => {
        this.counts = stats.counts;
        this.porCobrir = stats.porCobrir;
      })
      .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
  },
};
</script>
