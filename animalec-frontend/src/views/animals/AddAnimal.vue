<template>
  <div>
    <HeaderPage
      title="Novo animal"
      subtitle="Campos com * são obrigatórios."
      :crumbs="[{ text: 'Animais', to: { name: 'listAnimals' } }, { text: 'Novo' }]"
    />
    <AnimalForm @submit="add" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import AnimalForm from "@/components/AnimalForm.vue";
import { MODULE_NAME, ADD_ANIMAL } from "@/store/animal/animal.constants";

export default {
  name: "AddAnimal",
  components: { HeaderPage, AnimalForm },
  computed: {
    ...mapGetters("animal", ["getMessage"]),
  },
  methods: {
    add(payload) {
      this.$store
        .dispatch(`${MODULE_NAME}/${ADD_ANIMAL}`, payload)
        .then(() => {
          this.$alert(this.getMessage, "Animal adicionado!", "success");
          this.$router.push({ name: "listAnimals" });
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
