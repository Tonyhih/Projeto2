<template>
  <b-navbar toggleable="lg" type="dark" class="bg-animalec shadow-sm">
    <b-navbar-brand :to="{ name: 'home' }" class="d-flex align-items-center">
      <img src="@/assets/animalec.svg" alt="" width="34" height="34" class="mr-2" />
      <strong>Animalec</strong>
    </b-navbar-brand>

    <b-navbar-toggle target="nav-collapse">
      <span class="small font-weight-bold">MENU</span>
    </b-navbar-toggle>

    <b-collapse id="nav-collapse" is-nav>
      <b-navbar-nav class="ml-auto align-items-lg-center">
        <b-nav-item :to="{ name: 'animals' }" :disabled="!isUserLoggedIn">ANIMAIS</b-nav-item>
        <b-nav-item :to="{ name: 'quizzes' }" :disabled="!isUserLoggedIn">QUIZZES</b-nav-item>
        <b-nav-item :to="{ name: 'home', hash: '#contactos' }">CONTACTOS</b-nav-item>

        <template v-if="isUserLoggedIn">
          <b-nav-item v-if="getUserType === 'user'" :to="{ name: 'profile' }" class="ml-lg-2">
            <img
              class="avatar"
              :src="require(`@/assets/avatars/${userLevel.avatar}.svg`)"
              :alt="`Perfil de ${getProfileName}`"
              :title="`${getProfileName} (${userLevel.name})`"
            />
          </b-nav-item>
          <template v-else>
            <b-nav-item :to="{ name: 'admin' }">
              <i class="fas fa-cog mr-1"></i>ADMIN
            </b-nav-item>
            <b-nav-item @click="logout" title="Sair">
              <i class="fas fa-sign-out-alt mr-1"></i>SAIR
            </b-nav-item>
          </template>
        </template>
        <b-nav-item v-else :to="{ name: 'login' }">LOGIN</b-nav-item>
      </b-navbar-nav>
    </b-collapse>
  </b-navbar>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, AUTH_LOGOUT_SUCCESS } from "@/store/auth/auth.constants";

export default {
  name: "NavBar",
  computed: {
    ...mapGetters("auth", ["isUserLoggedIn", "getProfileName", "getUserType", "getProfile"]),
    ...mapGetters(["getUserLevelByPoints"]),
    userLevel() {
      const points = this.getProfile.gamification ? this.getProfile.gamification.points : 0;
      return this.getUserLevelByPoints(points);
    },
  },
  methods: {
    logout() {
      this.$confirm("Se sim, clique em OK", "Queres mesmo sair do Animalec?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar",
      })
        .then(() => {
          this.$store.commit(`${MODULE_NAME}/${AUTH_LOGOUT_SUCCESS}`);
          if (this.$route.name !== "home") this.$router.push({ name: "home" });
          this.$alert("Até breve!", "Informação", "info");
        })
        .catch(() => {});
    },
  },
};
</script>
