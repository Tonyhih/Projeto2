<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Registo</h1>
    <b-row class="justify-content-center">
      <b-col md="8" lg="6">
        <form @submit.prevent="register">
          <b-form-group label="Nome" label-for="txtName">
            <b-form-input id="txtName" v-model="name" required maxlength="80" placeholder="escreve o teu nome" />
          </b-form-group>
          <b-form-group label="Data de nascimento" label-for="txtBirth">
            <b-form-input id="txtBirth" v-model="birth_date" type="date" required />
          </b-form-group>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Cidade" label-for="txtCity">
                <b-form-input id="txtCity" v-model="city" placeholder="escreve a cidade onde vives" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="País" label-for="txtCountry">
                <b-form-input id="txtCountry" v-model="country" autocomplete="country-name" placeholder="escreve o teu país" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-group label="Username" label-for="txtUsername">
            <b-form-input id="txtUsername" v-model="username" required autocomplete="username" placeholder="escreve o teu username" />
          </b-form-group>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Password" label-for="txtPassword">
                <b-form-input id="txtPassword" v-model="password" type="password" required minlength="4" autocomplete="new-password" placeholder="escreve a password" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="Confirmar password" label-for="txtPassword2">
                <b-form-input id="txtPassword2" v-model="password2" type="password" required autocomplete="new-password" placeholder="confirma a password" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-button type="submit" variant="success" class="mr-2"><i class="fa fa-user-plus mr-2"></i>REGISTAR</b-button>
          <b-button variant="outline-secondary" :to="{ name: 'login' }"><i class="fa fa-times mr-2"></i>CANCELAR</b-button>
        </form>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, AUTH_REGISTER } from "@/store/auth/auth.constants";

export default {
  name: "Register",
  data: () => ({
    name: "",
    birth_date: "",
    city: "",
    country: "Portugal",
    username: "",
    password: "",
    password2: "",
  }),
  computed: {
    ...mapGetters("auth", ["getMessage"]),
  },
  methods: {
    register() {
      if (this.password !== this.password2) {
        this.$alert("As passwords não coincidem", "Erro", "error");
        return;
      }
      const payload = {
        name: this.name,
        birth_date: this.birth_date,
        location: { city: this.city, country: this.country },
        auth: { username: this.username, password: this.password },
      };
      this.$store
        .dispatch(`${MODULE_NAME}/${AUTH_REGISTER}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Registo", "success");
          this.$router.push({ name: "login" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
