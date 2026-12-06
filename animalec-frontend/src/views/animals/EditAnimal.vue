<template>
  <div>
    <HeaderPage
      title="Editar animal"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Animais', to: { name: 'listAnimals' } }, { text: 'Editar' }]"
    />
    <p v-if="!item" class="text-muted">A carregar...</p>
    <AnimalForm v-else :value="item" @submit="update" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import AnimalForm from "@/components/AnimalForm.vue";
import { animalService } from "@/api/animal.service";
import { MODULE_NAME, EDIT_ANIMAL } from "@/store/animal/animal.constants";

export default {
  name: "EditAnimal",
  components: { HeaderPage, AnimalForm },
  data: () => ({ item: null }),
  computed: {
    ...mapGetters("animal", ["getAnimalsById", "getMessage"]),
  },
  created() {
    const id = this.$route.params.animalId;
    // usa o registo que já está no estado; se a página for aberta diretamente, pede-o à API
    const item = this.getAnimalsById(id);
    if (item) {
      this.item = item;
    } else {
      animalService
        .getOne(id)
        .then((res) => (this.item = res))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
  },
  methods: {
    update(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_ANIMAL}`, { ...payload, _id: this.$route.params.animalId })
        .then(() => {
          this.$alert(this.getMessage, "Animal atualizado!", "success");
          this.$router.push({ name: "listAnimals" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
