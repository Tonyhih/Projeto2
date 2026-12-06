<template>
  <div>
    <HeaderPage
      title="Editar utilizador"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Utilizadores', to: { name: 'listUsers' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <UserForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import UserForm from "@/components/UserForm.vue";
import { userService } from "@/api/user.service";
import { MODULE_NAME, EDIT_USER } from "@/store/user/user.constants";

export default {
  name: "EditUser",
  components: { HeaderPage, UserForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("user", ["getUsersById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.userId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getUsersById(id);
    if (item) {
      this.item = item;
    } else {
      userService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_USER}`, { ...payload, _id: this.$route.params.userId })
        .then(() => {
          this.$alert(this.getMessage, "Utilizador atualizado!", "success");
          this.$router.push({ name: "listUsers" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
