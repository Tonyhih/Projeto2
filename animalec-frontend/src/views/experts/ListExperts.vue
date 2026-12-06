<template>
  <div>
    <HeaderPage
      title="Especialistas (Experts)"
      subtitle="Biólogos e investigadores que validam o conteúdo científico de cada animal."
      :crumbs="[{ text: 'Especialistas' }]"
    >
      <template #actions>
        <b-button variant="success" :to="{ name: 'addExpert' }"><i class="fas fa-plus mr-2"></i>Novo especialista</b-button>
      </template>
    </HeaderPage>

    <!-- Filtros (enviados à API como query string) -->
    <b-card class="mb-3">
      <b-form-row class="align-items-end">
        <b-col md="4" class="mb-2">
          <label for="txtQ" class="small font-weight-bold">Pesquisar</label>
          <b-form-input id="txtQ" v-model="filters.q" type="search" placeholder="Nome, instituição ou email" debounce="300" />
        </b-col>
        <b-col sm="4" md="3" class="mb-2">
          <label for="sltEsp" class="small font-weight-bold">Família / espécie</label>
          <b-form-select id="sltEsp" v-model="filters.especialidade">
            <option value="">Todas</option>
            <option v-for="e in especialidades" :key="e" :value="e">{{ e }}</option>
          </b-form-select>
        </b-col>
        <b-col sm="4" md="2" class="mb-2">
          <label for="sltDisp" class="small font-weight-bold">Validação</label>
          <b-form-select id="sltDisp" v-model="filters.disponivel">
            <option value="">Todos</option>
            <option value="true">Disponível</option>
            <option value="false">Indisponível</option>
          </b-form-select>
        </b-col>
        <b-col sm="4" md="3" class="mb-2">
          <label for="sltAnimal" class="small font-weight-bold">Animal</label>
          <b-form-select id="sltAnimal" v-model="filters.animal">
            <option value="">Todos</option>
            <option v-for="a in getAnimals" :key="a._id" :value="a._id">{{ a.name }}</option>
          </b-form-select>
        </b-col>
      </b-form-row>
      <small class="text-muted" aria-live="polite">{{ getExperts.length }} {{ getExperts.length === 1 ? "especialista" : "especialistas" }}</small>
    </b-card>

    <p v-if="!loading && !getExperts.length" class="text-center text-muted py-4">Nenhum especialista encontrado com estes filtros.</p>

    <!-- Cartões -->
    <b-row>
      <b-col v-for="e in getExperts" :key="e._id" md="6" xl="4" class="mb-4">
        <b-card class="h-100 card-hover">
          <div class="d-flex align-items-center mb-2">
            <img v-if="e.fotografia" :src="e.fotografia" alt="" class="preview-img mr-3" />
            <span v-else class="preview-img mr-3" aria-hidden="true"><i class="fas fa-user"></i></span>
            <div>
              <h2 class="h6 mb-0">{{ e.titulo }} {{ e.nome }}</h2>
              <div class="small text-muted">{{ e.instituicao }}</div>
            </div>
          </div>
          <p class="small mb-1"><strong>Especialidade:</strong> {{ e.especialidade }}</p>
          <div class="mb-2">
            <span v-for="a in e.animais" :key="a._id" class="chip">{{ a.name }}</span>
          </div>
          <span class="badge" :class="e.disponivel ? 'badge-success' : 'badge-secondary'">
            {{ e.disponivel ? "Disponível" : "Indisponível" }}
          </span>
          <template #footer>
            <b-button size="sm" variant="outline-primary" class="mr-1" :to="{ name: 'editExpert', params: { expertId: e._id } }" :aria-label="`Editar ${e.nome}`">
              <i class="fa fa-edit"></i> Editar
            </b-button>
            <b-button size="sm" variant="outline-warning" class="mr-1" @click="viewExpert(e)" :aria-label="`Ver ${e.nome}`">
              <i class="fa fa-search"></i> Ver
            </b-button>
            <b-button size="sm" variant="outline-danger" @click="removeExpert(e)" :aria-label="`Remover ${e.nome}`">
              <i class="fa fa-trash-alt"></i> Remover
            </b-button>
          </template>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import { escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_EXPERTS, REMOVE_EXPERT } from "@/store/expert/expert.constants";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "ListExperts",
  components: { HeaderPage },
  data() {
    const q = this.$route.query;
    return {
      loading: true,
      filters: { q: q.q || "", especialidade: q.especialidade || "", disponivel: q.disponivel || "", animal: q.animal || "" },
    };
  },
  computed: {
    ...mapGetters("expert", ["getExperts", "getMessage"]),
    ...mapGetters("animal", ["getAnimals"]),
    // famílias e espécies conhecidas (dos animais)
    especialidades() {
      const families = this.getAnimals.map((a) => a.family).filter(Boolean);
      const names = this.getAnimals.map((a) => a.name);
      return [...new Set(families)].sort().concat(names.sort((a, b) => a.localeCompare(b, "pt")));
    },
  },
  watch: {
    filters: {
      deep: true,
      handler() {
        const query = Object.fromEntries(Object.entries(this.filters).filter(([, v]) => v !== ""));
        this.$router.replace({ query }).catch(() => {});
        this.fetchExperts();
      },
    },
  },
  created() {
    this.fetchExperts();
    if (!this.getAnimals.length) this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
  },
  methods: {
    fetchExperts() {
      this.loading = true;
      this.$store
        .dispatch(`${MODULE_NAME}/${FETCH_EXPERTS}`, this.filters)
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        .finally(() => (this.loading = false));
    },
    viewExpert(e) {
      const row = (label, value) => (value ? `<p class="mb-1"><strong>${label}:</strong> ${value}</p>` : "");
      this.$fire({
        title: `${escapeHtml(e.titulo)} ${escapeHtml(e.nome)}`,
        imageUrl: e.fotografia || undefined,
        imageWidth: 120,
        imageAlt: e.fotografia ? `Fotografia de ${e.nome}` : undefined,
        html: `<div style="text-align:left">
          ${row("Instituição", escapeHtml(e.instituicao))}
          ${row("Especialidade", escapeHtml(e.especialidade))}
          ${row("Animais", e.animais.map((a) => escapeHtml(a.name)).join(", "))}
          ${row("Email", escapeHtml(e.email))}
          ${row("ORCID", escapeHtml(e.orcid))}
          ${row("Página pessoal", e.website ? `<a href="${escapeHtml(e.website)}" target="_blank" rel="noopener">${escapeHtml(e.website)}</a>` : "")}
          ${row("País", escapeHtml(e.pais))}
          ${row("Validação", e.disponivel ? "Disponível" : "Indisponível")}
          ${e.biografia ? `<p class="mt-2">${escapeHtml(e.biografia)}</p>` : ""}
        </div>`,
      });
    },
    // Regra 5: confirmação antes de remover
    removeExpert(e) {
      this.$confirm(
        "Esta ação não pode ser desfeita. Se sim, clique em OK",
        `Remover o especialista “${e.nome}”?`,
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      )
        .then(() =>
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_EXPERT}`, e._id)
            .then(() => this.$alert(this.getMessage, "Especialista removido!", "success"))
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        )
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
