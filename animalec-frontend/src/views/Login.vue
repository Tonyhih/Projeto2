<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Login</h1>
    <b-row class="justify-content-center">
      <b-col md="6" lg="4">
        <form @submit.prevent="login">
          <b-form-group label="Username" label-for="txtUsername">
            <b-form-input
              id="txtUsername"
              v-model="username"
              required
              autocomplete="username"
              placeholder="escreve o teu username"
            />
          </b-form-group>
          <b-form-group label="Password" label-for="txtPassword">
            <b-form-input
              id="txtPassword"
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
              placeholder="escreve a tua password"
            />
          </b-form-group>
          <b-button type="submit" variant="success" class="mr-2">
            <i class="fa fa-sign-in-alt mr-2"></i>ENTRAR
          </b-button>
          <b-button variant="outline-success" :to="{ name: 'register' }">
            <i class="fa fa-user-plus mr-2"></i>REGISTAR
          </b-button>
        </form>
        <p class="small text-muted mt-4 mb-0">
          Contas de teste: <code>admin / admin</code> (administrador) e <code>joana / 1234</code> (utilizador).
        </p>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, AUTH_LOGIN } from "@/store/auth/auth.constants";

export default {
  name: "Login",
  data: function () {
    return {
      username: "",
      password: "",
    };
  },
  computed: {
    ...mapGetters("auth", ["getMessage"]),
  },
  methods: {
    login() {
      this.$store
        .dispatch(`${MODULE_NAME}/${AUTH_LOGIN}`, this.$data)
        .then(() => {
          this.$alert(this.getMessage, "Login", "success");
          this.$router.push(this.$route.query.redirect || { name: "home" });
        })
        .catch((err) => {
          this.$alert(`${err.message}`, "Erro", "error");
        });
    },
  },
};
</script>
