<template>
  <div>
    <HeaderPage
      title="Editar especialista"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Especialistas', to: { name: 'listExperts' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <ExpertForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import ExpertForm from "@/components/ExpertForm.vue";
import { expertService } from "@/api/expert.service";
import { MODULE_NAME, EDIT_EXPERT } from "@/store/expert/expert.constants";

export default {
  name: "EditExpert",
  components: { HeaderPage, ExpertForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("expert", ["getExpertById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.expertId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getExpertById(id);
    if (item) {
      this.item = item;
    } else {
      expertService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_EXPERT}`, { ...payload, _id: this.$route.params.expertId })
        .then(() => {
          this.$alert(this.getMessage, "Especialista atualizado!", "success");
          this.$router.push({ name: "listExperts" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
