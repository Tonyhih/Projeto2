<template>
  <div>
    <HeaderPage
      title="Novo patrocinador"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Patrocinadores', to: { name: 'listSponsors' } }, { text: 'Novo' }]"
    />
    <SponsorForm :initialAnimal="$route.query.animal" @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import SponsorForm from "@/components/SponsorForm.vue";
import { MODULE_NAME, ADD_SPONSOR } from "@/store/sponsor/sponsor.constants";

export default {
  name: "AddSponsor",
  components: { HeaderPage, SponsorForm },
  computed: {
    ...mapGetters("sponsor", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_SPONSOR}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Patrocinador adicionado!", "success");
          this.$router.push({ name: "listSponsors" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
