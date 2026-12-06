<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Animais</h1>

    <!-- Filtros e ordenação -->
    <b-form class="bg-white border rounded p-3 mb-4" @submit.prevent>
      <b-form-row class="align-items-end">
        <b-col md="4" class="mb-2">
          <label for="txtFilterName" class="small font-weight-bold">Nome</label>
          <b-form-input id="txtFilterName" v-model="filterName" placeholder="procura pelo nome" />
        </b-col>
        <b-col md="3" class="mb-2">
          <label for="sltGroup" class="small font-weight-bold">Grupo</label>
          <b-form-select id="sltGroup" v-model="filterGroup">
            <option value="todos">todos</option>
            <option v-for="g in groups" :key="g" :value="g">{{ g }}</option>
          </b-form-select>
        </b-col>
        <b-col md="3" class="mb-2">
          <label for="sltLevel" class="small font-weight-bold">Nível</label>
          <b-form-select id="sltLevel" v-model="filterLevel">
            <option value="todos">todos</option>
            <option v-for="l in 5" :key="l" :value="l">nível {{ l }}</option>
          </b-form-select>
        </b-col>
        <b-col md="2" class="mb-2">
          <button type="button" class="btn btn-success btn-block" @click="sortAnimals()">
            <i :class="classSorter"></i> Ordenar
          </button>
        </b-col>
      </b-form-row>
      <small class="text-muted">
        {{ filteredAnimals.length }} animais
        <span v-if="getUserType !== 'admin'"> · vês os animais até ao nível {{ userLevel }}</span>
      </small>
    </b-form>

    <!-- Catálogo -->
    <b-row>
      <Animal v-for="animal in filteredAnimals" :key="animal._id" :animal="animal" />
    </b-row>
    <p v-if="!loading && !filteredAnimals.length" class="text-center text-muted">Nenhum animal encontrado.</p>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import Animal from "@/components/Animal.vue";
import { GROUPS } from "@/helpers/format";
import { MODULE_NAME, FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "Animals",
  components: { Animal },
  data() {
    return {
      loading: true,
      filterName: "",
      filterGroup: "todos",
      filterLevel: "todos",
      sortType: 0, // 0 = ordem de registo, 1 = A-Z, -1 = Z-A
      groups: GROUPS,
    };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"]),
    ...mapGetters("auth", ["getProfile", "getUserType"]),
    ...mapGetters(["getUserLevelByPoints"]),
    userLevel() {
      const points = this.getProfile.gamification ? this.getProfile.gamification.points : 0;
      return this.getUserLevelByPoints(points).level;
    },
    // Só os animais de nível inferior ou igual ao do utilizador (o admin vê todos)
    animals() {
      return this.getUserType === "admin"
        ? this.getAnimals
        : this.getAnimals.filter((animal) => animal.level <= this.userLevel);
    },
    filteredAnimals() {
      const result = this.animals.filter((animal) => {
        let filterNameResult = true,
          filterGroupResult = true,
          filterLevelResult = true;
        if (this.filterName !== "") {
          filterNameResult = animal.name.toLowerCase().includes(this.filterName.toLowerCase());
        }
        if (this.filterGroup !== "todos") {
          filterGroupResult = animal.group === this.filterGroup;
        }
        if (this.filterLevel !== "todos") {
          filterLevelResult = animal.level === this.filterLevel;
        }
        return filterNameResult && filterGroupResult && filterLevelResult;
      });
      return this.sortType ? [...result].sort(this.compareAnimalNames) : result;
    },
    classSorter() {
      return {
        "fas fa-sort-alpha-up": this.sortType === -1,
        "fas fa-sort-alpha-down": this.sortType !== -1,
      };
    },
  },
  created() {
    this.$store
      .dispatch(`${MODULE_NAME}/${FETCH_ANIMALS}`)
      .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
      .finally(() => (this.loading = false));
  },
  methods: {
    sortAnimals() {
      this.sortType = this.sortType === 1 ? -1 : 1;
    },
    compareAnimalNames(animal1, animal2) {
      return animal1.name.localeCompare(animal2.name, "pt") * this.sortType;
    },
  },
};
</script>
