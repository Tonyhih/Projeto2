<template>
  <div>
    <HeaderPage
      title="Patrocinadores (Sponsors)"
      subtitle="Empresas, organizações e particulares que se identificam com um ou mais animais."
      :crumbs="[{ text: 'Patrocinadores' }]"
    >
      <template #actions>
        <b-button variant="success" :to="{ name: 'addSponsor' }"><i class="fas fa-plus mr-2"></i>Novo patrocinador</b-button>
      </template>
    </HeaderPage>

    <b-card class="mb-4">
      <!-- Filtros (enviados à API como query string) -->
      <b-form-row class="align-items-end">
        <b-col md="4" class="mb-2">
          <label for="txtQ" class="small font-weight-bold">Pesquisar</label>
          <b-form-input id="txtQ" v-model="filters.q" type="search" placeholder="Nome ou email" debounce="300" />
        </b-col>
        <b-col sm="4" md="2" class="mb-2">
          <label for="sltNivel" class="small font-weight-bold">Nível</label>
          <b-form-select id="sltNivel" v-model="filters.nivel">
            <option value="">Todos</option>
            <option>Ouro</option>
            <option>Prata</option>
            <option>Bronze</option>
          </b-form-select>
        </b-col>
        <b-col sm="4" md="2" class="mb-2">
          <label for="sltEstado" class="small font-weight-bold">Estado</label>
          <b-form-select id="sltEstado" v-model="filters.ativo">
            <option value="">Todos</option>
            <option value="true">Ativo</option>
            <option value="false">Inativo</option>
          </b-form-select>
        </b-col>
        <b-col sm="4" md="4" class="mb-2">
          <label for="sltAnimal" class="small font-weight-bold">Animal</label>
          <b-form-select id="sltAnimal" v-model="filters.animal">
            <option value="">Todos</option>
            <option v-for="a in getAnimals" :key="a._id" :value="a._id">{{ a.name }}</option>
          </b-form-select>
        </b-col>
      </b-form-row>
      <small class="text-muted" aria-live="polite">{{ getSponsors.length }} {{ getSponsors.length === 1 ? "patrocinador" : "patrocinadores" }}</small>

      <div class="table-responsive mt-3">
        <table class="table bg-white mb-0">
          <caption class="small">Patrocinadores e animais patrocinados; o valor anual é só para gestão interna.</caption>
          <thead class="thead-dark">
            <tr>
              <th scope="col"><span class="sr-only">Logótipo</span></th>
              <th scope="col">NOME</th>
              <th scope="col">NÍVEL</th>
              <th scope="col">ANIMAIS</th>
              <th scope="col">PERÍODO</th>
              <th scope="col">ESTADO</th>
              <th scope="col">AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!loading && !getSponsors.length">
              <td colspan="7" class="text-center text-muted py-4">Nenhum patrocinador encontrado com estes filtros.</td>
            </tr>
            <tr v-for="s in getSponsors" :key="s._id">
              <td>
                <img v-if="s.logotipo" :src="s.logotipo" alt="" class="preview-img" style="width: 48px; height: 48px" />
                <span v-else class="preview-img" style="width: 48px; height: 48px; font-size: 1.1rem" aria-hidden="true">
                  <i class="fas fa-building"></i>
                </span>
              </td>
              <td>
                <strong>{{ s.nome }}</strong>
                <div class="small text-muted">{{ s.tipo }}</div>
              </td>
              <td><span :class="`chip nivel-${s.nivel}`">{{ s.nivel }}</span></td>
              <td>
                <span v-for="a in s.animais" :key="a._id" class="chip">{{ a.name }}</span>
              </td>
              <td class="small">{{ periodo(s) }}</td>
              <td>
                <span class="badge" :class="s.ativo ? 'badge-success' : 'badge-secondary'">{{ s.ativo ? "Ativo" : "Inativo" }}</span>
              </td>
              <td class="text-nowrap">
                <b-button size="sm" variant="outline-primary" class="mr-1" :to="{ name: 'editSponsor', params: { sponsorId: s._id } }" :aria-label="`Editar ${s.nome}`">
                  <i class="fa fa-edit"></i> Editar
                </b-button>
                <b-button size="sm" variant="outline-warning" class="mr-1" @click="viewSponsor(s)" :aria-label="`Ver ${s.nome}`">
                  <i class="fa fa-search"></i> Ver
                </b-button>
                <b-button size="sm" variant="outline-danger" @click="removeSponsor(s)" :aria-label="`Remover ${s.nome}`">
                  <i class="fa fa-trash-alt"></i> Remover
                </b-button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </b-card>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import HeaderPage from "@/components/HeaderPage.vue";
import { formatDay, formatEuro, escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_SPONSORS, REMOVE_SPONSOR } from "@/store/sponsor/sponsor.constants";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "ListSponsors",
  components: { HeaderPage },
  data() {
    const q = this.$route.query;
    return {
      loading: true,
      // os filtros iniciais podem vir do URL (p. ex. ligação a partir da lista de animais)
      filters: { q: q.q || "", nivel: q.nivel || "", ativo: q.ativo || "", animal: q.animal || "" },
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsors", "getMessage"]),
    ...mapGetters("animal", ["getAnimals"]),
  },
  watch: {
    filters: {
      deep: true,
      handler() {
        // mantém os filtros no URL (partilháveis) e volta a pedir a lista à API
        const query = Object.fromEntries(Object.entries(this.filters).filter(([, v]) => v !== ""));
        this.$router.replace({ query }).catch(() => {});
        this.fetchSponsors();
      },
    },
  },
  created() {
    this.fetchSponsors();
    if (!this.getAnimals.length) this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
  },
  methods: {
    fetchSponsors() {
      this.loading = true;
      this.$store
        .dispatch(`${MODULE_NAME}/${FETCH_SPONSORS}`, this.filters)
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        .finally(() => (this.loading = false));
    },
    periodo(s) {
      return `${formatDay(s.dataInicio)} – ${s.dataFim ? formatDay(s.dataFim) : "sem fim"}`;
    },
    viewSponsor(s) {
      const row = (label, value) => (value ? `<p class="mb-1"><strong>${label}:</strong> ${value}</p>` : "");
      this.$fire({
        title: escapeHtml(s.nome),
        imageUrl: s.logotipo || undefined,
        imageWidth: 120,
        imageAlt: s.logotipo ? `Logótipo de ${s.nome}` : undefined,
        html: `<div style="text-align:left">
          ${row("Tipo", escapeHtml(s.tipo))}
          ${row("Nível", escapeHtml(s.nivel))}
          ${row("Email", escapeHtml(s.email))}
          ${row("Telefone", escapeHtml(s.telefone))}
          ${row("Website", s.website ? `<a href="${escapeHtml(s.website)}" target="_blank" rel="noopener">${escapeHtml(s.website)}</a>` : "")}
          ${row("Animais", s.animais.map((a) => escapeHtml(a.name)).join(", "))}
          ${row("Período", this.periodo(s))}
          ${row("Valor anual", formatEuro(s.valorAnual))}
          ${row("Estado", s.ativo ? "Ativo" : "Inativo")}
          ${s.mensagem ? `<p class="font-italic mt-2">“${escapeHtml(s.mensagem)}”</p>` : ""}
        </div>`,
      });
    },
    // Regra 5: a remoção pede confirmação, porque não pode ser desfeita
    removeSponsor(s) {
      this.$confirm(
        "Esta ação não pode ser desfeita. Se sim, clique em OK",
        `Remover o patrocinador “${s.nome}”?`,
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      )
        .then(() =>
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_SPONSOR}`, s._id)
            .then(() => this.$alert(this.getMessage, "Patrocinador removido!", "success"))
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        )
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
