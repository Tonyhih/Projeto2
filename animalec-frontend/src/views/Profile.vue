<template>
  <b-container class="py-4">
    <b-card class="overflow-hidden mt-3 mx-auto" style="max-width: 960px">
      <b-row>
        <!-- Avatar e estatísticas -->
        <b-col md="6" align="center" class="py-3">
          <b-card-img
            :src="require(`@/assets/avatars/${level.avatar}.svg`)"
            :alt="`Avatar ${level.name}`"
            style="max-width: 180px"
          />
          <h2 class="h5 mt-2 text-animalec">{{ level.name }}</h2>
          <b-row class="mt-4 text-center">
            <b-col cols="4" class="mb-3">
              <i class="fa fa-piggy-bank fa-lg text-animalec"></i>
              <div class="h4 mb-0">{{ user.gamification.points }}</div>
              <small>pontos atuais</small>
            </b-col>
            <b-col cols="4" class="mb-3">
              <i class="fa fa-list-alt fa-lg text-animalec"></i>
              <div class="h4 mb-0">{{ user.gamification.quiz }}</div>
              <small>último quiz completo</small>
            </b-col>
            <b-col cols="4" class="mb-3">
              <i class="fa fa-trophy fa-lg text-animalec"></i>
              <div class="h4 mb-0">{{ rankingPosition || "—" }}</div>
              <small>posição no ranking</small>
            </b-col>
            <b-col cols="6">
              <i class="fa fa-star fa-lg" style="color: red"></i>
              <div class="h4 mb-0">{{ getStarsByUserId(user._id) }}</div>
              <small>animais gostados</small>
            </b-col>
            <b-col cols="6">
              <i class="fa fa-comment fa-lg text-muted"></i>
              <div class="h4 mb-0">{{ getCommentsByUserId(user._id) }}</div>
              <small>comentários feitos</small>
            </b-col>
          </b-row>
        </b-col>

        <!-- Dados pessoais, conta e gamificação -->
        <b-col md="6">
          <b-card-body title="PERFIL" align="center">
            <b-card-text align="left">
              <h3 class="h6 text-uppercase text-muted mt-3">Dados pessoais</h3>
              <p class="mb-1"><strong>{{ user.name }}</strong></p>
              <p class="mb-1" v-if="user.birth_date">Nascimento: {{ user.birth_date.slice(0, 10) }}</p>
              <p class="mb-1" v-if="user.location">{{ user.location.city }} {{ user.location.country }}</p>
              <p class="mb-1 font-italic" v-if="user.description">“{{ user.description }}”</p>

              <h3 class="h6 text-uppercase text-muted mt-3">Conta</h3>
              <p class="mb-1">Username: {{ user.auth.username }}</p>
              <p class="mb-1">Registo: {{ formatDate(user.registration_date) }}</p>

              <h3 class="h6 text-uppercase text-muted mt-3">Gamificação</h3>
              <p class="mb-1">Nível {{ level.level }} — {{ level.name }} ({{ user.gamification.points }} pontos)</p>
            </b-card-text>

            <!-- Botões edição de perfil, ranking e logout -->
            <b-button variant="success" class="m-1" @click="$router.push({ name: 'editProfile' })">
              <i class="fa fa-user-edit mr-2"></i>EDITAR PERFIL
            </b-button>
            <b-button variant="warning" class="m-1" @click="$router.push({ name: 'ranking' })">
              <i class="fa fa-chart-line mr-2"></i>VER RANKING
            </b-button>
            <b-button variant="danger" class="m-1" @click="logout()">
              <i class="fa fa-sign-out-alt mr-2"></i>LOGOUT
            </b-button>
          </b-card-body>
        </b-col>
      </b-row>
    </b-card>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { formatDate } from "@/helpers/format";
import { MODULE_NAME, AUTH_LOGOUT_SUCCESS } from "@/store/auth/auth.constants";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";
import { FETCH_RANKING } from "@/store/user/user.constants";

export default {
  name: "Profile",
  data: () => ({ rankingPosition: null }),
  computed: {
    ...mapGetters({ user: "auth/getProfile" }),
    ...mapGetters("animal", ["getStarsByUserId", "getCommentsByUserId"]),
    ...mapGetters(["getUserLevelByPoints"]),
    level() {
      return this.getUserLevelByPoints(this.user.gamification.points);
    },
  },
  created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
    this.$store
      .dispatch(`user/${FETCH_RANKING}`)
      .then((users) => {
        const i = users.findIndex((u) => u._id === this.user._id);
        this.rankingPosition = i >= 0 ? `${i + 1}º` : null;
      })
      .catch(() => {});
  },
  methods: {
    formatDate,
    logout() {
      this.$confirm("Se sim, clique em OK", "Queres mesmo sair do Animalec?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar",
      })
        .then(() => {
          this.$store.commit(`${MODULE_NAME}/${AUTH_LOGOUT_SUCCESS}`);
          this.$router.push({ name: "home" });
          this.$alert("Estás de volta à página principal", "Informação", "info");
        })
        .catch(() => {});
    },
  },
};
</script>
