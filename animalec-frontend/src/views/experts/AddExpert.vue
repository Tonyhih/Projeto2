<template>
  <div>
    <HeaderPage
      title="Novo especialista"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Especialistas', to: { name: 'listExperts' } }, { text: 'Novo' }]"
    />
    <ExpertForm :initialAnimal="$route.query.animal" @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import ExpertForm from "@/components/ExpertForm.vue";
import { MODULE_NAME, ADD_EXPERT } from "@/store/expert/expert.constants";

export default {
  name: "AddExpert",
  components: { HeaderPage, ExpertForm },
  computed: {
    ...mapGetters("expert", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_EXPERT}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Especialista adicionado!", "success");
          this.$router.push({ name: "listExperts" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
