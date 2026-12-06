<template>
  <div>
    <HeaderPage
      title="Novo utilizador"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Utilizadores', to: { name: 'listUsers' } }, { text: 'Novo' }]"
    />
    <UserForm @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import UserForm from "@/components/UserForm.vue";
import { MODULE_NAME, ADD_USER } from "@/store/user/user.constants";

export default {
  name: "AddUser",
  components: { HeaderPage, UserForm },
  computed: {
    ...mapGetters("user", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_USER}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Utilizador adicionado!", "success");
          this.$router.push({ name: "listUsers" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
