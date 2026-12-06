<template>
  <form @submit.prevent="submit">
    <b-form-row>
      <b-col md="6">
        <b-form-group label="Nome" label-for="txtName" label-class="obrigatorio">
          <b-form-input id="txtName" v-model="user.name" required maxlength="80" />
        </b-form-group>
      </b-col>
      <b-col md="6">
        <b-form-group label="Tipo de utilizador" label-for="sltType" label-class="obrigatorio">
          <b-form-select id="sltType" v-model="user.type" required>
            <option value="">-- SELECIONA TIPO --</option>
            <option value="user">Utilizador normal</option>
            <option value="admin">Administrador</option>
          </b-form-select>
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-form-row>
      <b-col md="4">
        <b-form-group label="Data de nascimento" label-for="txtBirth">
          <b-form-input id="txtBirth" v-model="user.birth_date" type="date" />
        </b-form-group>
      </b-col>
      <b-col md="4">
        <b-form-group label="Cidade" label-for="txtCity">
          <b-form-input id="txtCity" v-model="user.location.city" />
        </b-form-group>
      </b-col>
      <b-col md="4">
        <b-form-group label="País" label-for="txtCountry">
          <b-form-input id="txtCountry" v-model="user.location.country" />
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-form-group label="Descrição" label-for="txtDescription">
      <b-form-textarea id="txtDescription" v-model="user.description" rows="2" maxlength="500" />
    </b-form-group>
    <b-form-row>
      <b-col md="6">
        <b-form-group label="Pontos" label-for="txtPoints">
          <b-form-input id="txtPoints" v-model.number="user.gamification.points" type="number" min="0" />
        </b-form-group>
      </b-col>
      <b-col md="6">
        <b-form-group label="Último nível de quiz conquistado" label-for="txtQuiz">
          <b-form-input id="txtQuiz" v-model.number="user.gamification.quiz" type="number" min="0" max="5" />
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-form-row>
      <b-col md="6">
        <b-form-group label="Username" label-for="txtUsername" label-class="obrigatorio">
          <b-form-input id="txtUsername" v-model="user.auth.username" required autocomplete="off" />
        </b-form-group>
      </b-col>
      <b-col md="6">
        <b-form-group
          :label="editing ? 'Nova password (opcional)' : 'Password'"
          label-for="txtPassword"
          :label-class="editing ? '' : 'obrigatorio'"
        >
          <b-form-input id="txtPassword" v-model="password" type="password" minlength="4" :required="!editing" autocomplete="new-password" />
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-button type="submit" variant="success" class="mr-2"><i class="fas fa-save mr-2"></i>{{ editing ? "ATUALIZAR" : "ADICIONAR" }}</b-button>
    <b-button variant="outline-secondary" :to="{ name: 'listUsers' }"><i class="fas fa-times mr-2"></i>CANCELAR</b-button>
  </form>
</template>

<script>
import { toInputDate } from "@/helpers/format";

export default {
  name: "UserForm",
  props: {
    value: { type: Object, default: null },
  },
  data() {
    const base = {
      name: "",
      type: "user",
      birth_date: "",
      description: "",
      location: { city: "", country: "Portugal" },
      gamification: { points: 0, quiz: 0 },
      auth: { username: "" },
    };
    const user = this.value ? JSON.parse(JSON.stringify(this.value)) : base;
    user.location = user.location || {};
    user.birth_date = toInputDate(user.birth_date);
    return { user, password: "" };
  },
  computed: {
    editing() {
      return Boolean(this.value);
    },
  },
  methods: {
    submit() {
      const payload = { ...this.user, auth: { username: this.user.auth.username } };
      if (this.password) payload.auth.password = this.password;
      this.$emit("submit", payload);
    },
  },
};
</script>
