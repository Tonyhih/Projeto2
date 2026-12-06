<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Editar perfil</h1>
    <b-row class="justify-content-center">
      <b-col md="8" lg="6">
        <form @submit.prevent="update">
          <b-form-group label="Nome" label-for="txtName">
            <b-form-input id="txtName" v-model="user.name" required maxlength="80" />
          </b-form-group>
          <b-form-group label="Data de nascimento" label-for="txtBirth">
            <b-form-input id="txtBirth" v-model="user.birth_date" type="date" />
          </b-form-group>
          <b-form-group label="Descrição" label-for="txtDescription">
            <b-form-textarea id="txtDescription" v-model="user.description" rows="3" maxlength="500" />
          </b-form-group>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Cidade" label-for="txtCity">
                <b-form-input id="txtCity" v-model="user.location.city" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="País" label-for="txtCountry">
                <b-form-input id="txtCountry" v-model="user.location.country" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-group label="Nova password (opcional)" label-for="txtPassword">
            <b-form-input id="txtPassword" v-model="password" type="password" minlength="4" autocomplete="new-password" />
          </b-form-group>
          <b-button type="submit" variant="success" class="mr-2"><i class="fa fa-save mr-2"></i>ATUALIZAR</b-button>
          <b-button variant="outline-secondary" :to="{ name: 'profile' }"><i class="fa fa-arrow-left mr-2"></i>VOLTAR</b-button>
        </form>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { toInputDate } from "@/helpers/format";
import { SET_PROFILE } from "@/store/auth/auth.constants";
import { MODULE_NAME, EDIT_USER } from "@/store/user/user.constants";

export default {
  name: "EditProfile",
  data: () => ({
    user: { location: {} },
    password: "",
  }),
  computed: {
    ...mapGetters("auth", ["getProfile"]),
    ...mapGetters("user", ["getMessage"]),
  },
  created() {
    // cópia do perfil, para não alterar o estado antes de gravar
    const profile = JSON.parse(JSON.stringify(this.getProfile));
    profile.location = profile.location || {};
    profile.birth_date = toInputDate(profile.birth_date);
    this.user = profile;
  },
  methods: {
    update() {
      const payload = { ...this.user };
      payload.auth = this.password ? { password: this.password } : undefined;
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_USER}`, payload)
        .then((updated) => {
          this.$store.commit(`auth/${SET_PROFILE}`, updated);
          this.$alert(this.getMessage, "Perfil", "success");
          this.$router.push({ name: "profile" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
