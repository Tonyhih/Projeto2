<template>
  <div>
    <HeaderPage
      title="Editar patrocinador"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Patrocinadores', to: { name: 'listSponsors' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <SponsorForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import SponsorForm from "@/components/SponsorForm.vue";
import { sponsorService } from "@/api/sponsor.service";
import { MODULE_NAME, EDIT_SPONSOR } from "@/store/sponsor/sponsor.constants";

export default {
  name: "EditSponsor",
  components: { HeaderPage, SponsorForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("sponsor", ["getSponsorById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.sponsorId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getSponsorById(id);
    if (item) {
      this.item = item;
    } else {
      sponsorService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_SPONSOR}`, { ...payload, _id: this.$route.params.sponsorId })
        .then(() => {
          this.$alert(this.getMessage, "Patrocinador atualizado!", "success");
          this.$router.push({ name: "listSponsors" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
