<template>
  <div>
    <HeaderPage title="Gestão de animais" :crumbs="[{ text: 'Animais' }]">
      <template #actions>
        <b-button variant="success" class="mr-2" :to="{ name: 'addAnimal' }"><i class="fas fa-plus mr-2"></i>ADICIONAR ANIMAL</b-button>
        <b-button variant="outline-secondary" :to="{ name: 'admin' }"><i class="fas fa-bars mr-2"></i>MENU PRINCIPAL</b-button>
      </template>
    </HeaderPage>

    <div class="table-responsive">
      <table class="table table-striped bg-white">
        <thead class="thead-dark">
          <tr>
            <th scope="col">
              NOME
              <i :class="sortType === 1 ? 'fas fa-arrow-up' : 'fas fa-arrow-down'" role="button" aria-label="Ordenar por nome" @click="sortAnimals()"></i>
            </th>
            <th scope="col">GRUPO</th>
            <th scope="col">NÍVEL</th>
            <th scope="col" title="Patrocinadores ativos / total">PATROCINADORES</th>
            <th scope="col" title="Especialistas associados">ESPECIALISTAS</th>
            <th scope="col">AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="animal of animals" :key="animal._id">
            <td>
              {{ animal.name }}
              <div v-if="animal.family" class="small text-muted font-italic">{{ animal.family }}</div>
            </td>
            <td>{{ animal.group }}</td>
            <td>{{ animal.level }}</td>
            <!-- Ligações para as listas filtradas pelo animal -->
            <td>
              <router-link :to="{ name: 'listSponsors', query: { animal: animal._id } }" class="chip">
                {{ countSponsors(animal._id) }}
              </router-link>
            </td>
            <td>
              <router-link :to="{ name: 'listExperts', query: { animal: animal._id } }" class="chip">
                {{ countExperts(animal._id) }}
              </router-link>
            </td>
            <td class="text-nowrap">
              <router-link :to="{ name: 'editAnimal', params: { animalId: animal._id } }" class="btn btn-sm btn-primary mr-1">
                <i class="fa fa-edit"></i> EDITAR
              </router-link>
              <button type="button" class="btn btn-sm btn-warning mr-1" @click="viewAnimal(animal._id)"><i class="fa fa-search"></i> VER</button>
              <button type="button" class="btn btn-sm btn-danger" @click="removeAnimal(animal._id)"><i class="fa fa-trash-alt"></i> REMOVER</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import { mediaUrl } from "@/api/api";
import { escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_ANIMALS, REMOVE_ANIMAL } from "@/store/animal/animal.constants";
import { FETCH_SPONSORS } from "@/store/sponsor/sponsor.constants";
import { FETCH_EXPERTS } from "@/store/expert/expert.constants";

export default {
  name: "ListAnimals",
  components: { HeaderPage },
  data: () => ({ animals: [], sortType: 1 }),
  computed: {
    ...mapGetters("animal", ["getAnimals", "getMessage"]),
    ...mapGetters("sponsor", ["getSponsors"]),
    ...mapGetters("expert", ["getExperts"]),
  },
  created() {
    this.fetchAnimals();
    this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`).catch(() => {});
    this.$store.dispatch(`expert/${FETCH_EXPERTS}`).catch(() => {});
  },
  methods: {
    fetchAnimals() {
      this.$store
        .dispatch(`${MODULE_NAME}/${FETCH_ANIMALS}`)
        .then(() => (this.animals = [...this.getAnimals]))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
    hasAnimal(item, id) {
      return item.animais.some((a) => (a._id || a) === id);
    },
    countSponsors(id) {
      const all = this.getSponsors.filter((s) => this.hasAnimal(s, id));
      return `${all.filter((s) => s.ativo).length} / ${all.length}`;
    },
    countExperts(id) {
      return this.getExperts.filter((e) => this.hasAnimal(e, id)).length;
    },
    sortAnimals() {
      this.animals.sort((a1, a2) => a1.name.localeCompare(a2.name, "pt") * this.sortType);
      this.sortType *= -1;
    },
    viewAnimal(id) {
      const animal = this.animals.find((animal) => animal._id === id);
      const photo = animal.links.find((l) => l.type === "photo");
      const links = animal.links
        .map((l, i) => `<a href="${escapeHtml(mediaUrl(l.url))}" target="_blank" rel="noopener">${i + 1}. ${l.type}</a>`)
        .join("<br>");
      this.$fire({
        title: animal.name,
        html: `
          <div style="text-align:left">
            <p class="mb-1">Grupo: ${escapeHtml(animal.group)} ${animal.family ? `(<em>${escapeHtml(animal.family)}</em>)` : ""}</p>
            <p class="mb-1">Nível: ${animal.level}</p>
            <p>${escapeHtml(animal.description)}</p>
            <p class="mb-1"><strong>Multimédia</strong><br>${links || "—"}</p>
            <p class="mb-0"><i class="fa fa-star" style="color:red"></i> ${animal.evaluation.length} gostos ·
              <i class="fa fa-comment"></i> ${animal.comments.length} comentários</p>
          </div>`,
        imageUrl: photo ? mediaUrl(photo.url) : undefined,
        imageWidth: 320,
        imageAlt: animal.name,
      });
    },
    removeAnimal(id) {
      this.$confirm(
        "Os patrocinadores e especialistas deixam de estar associados a este animal. Se sim, clique em OK",
        "Deseja mesmo remover o animal?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      )
        .then(() => {
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_ANIMAL}`, id)
            .then(() => {
              this.$alert(this.getMessage, "Animal removido!", "success");
              this.fetchAnimals();
              this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`).catch(() => {});
              this.$store.dispatch(`expert/${FETCH_EXPERTS}`).catch(() => {});
            })
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
        })
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
