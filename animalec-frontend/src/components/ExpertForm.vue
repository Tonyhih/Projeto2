<template>
  <b-row>
    <b-col lg="8">
      <form @submit.prevent="submit" novalidate ref="form">
        <!-- Identificação -->
        <fieldset class="form-section">
          <legend>Identificação</legend>
          <b-form-row>
            <b-col sm="5">
              <b-form-group label="Título académico" label-for="sltTitulo" label-class="obrigatorio">
                <b-form-select id="sltTitulo" v-model="expert.titulo" required>
                  <option value="">-- SELECIONA --</option>
                  <option v-for="t in titulos" :key="t" :value="t">{{ t }}</option>
                </b-form-select>
              </b-form-group>
            </b-col>
            <b-col sm="7">
              <b-form-group label="Nome" label-for="txtNome" label-class="obrigatorio">
                <b-form-input id="txtNome" v-model.trim="expert.nome" required maxlength="80" placeholder="p. ex. Ana Ribeiro" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-row>
            <b-col sm="5">
              <b-form-group label="País" label-for="txtPais">
                <b-form-input id="txtPais" v-model.trim="expert.pais" autocomplete="country-name" placeholder="Portugal" />
              </b-form-group>
            </b-col>
            <b-col sm="7">
              <b-form-group label="Fotografia (URL)" label-for="txtFoto">
                <b-form-input id="txtFoto" v-model.trim="expert.fotografia" type="url" placeholder="https://" />
              </b-form-group>
            </b-col>
          </b-form-row>
        </fieldset>

        <!-- Afiliação e contacto -->
        <fieldset class="form-section">
          <legend>Afiliação e contacto</legend>
          <b-form-group label="Instituição" label-for="txtInstituicao" label-class="obrigatorio">
            <b-form-input id="txtInstituicao" v-model.trim="expert.instituicao" required maxlength="120" placeholder="Instituto de Biologia da Conservação" />
          </b-form-group>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Email" label-for="txtEmail" label-class="obrigatorio">
                <b-form-input id="txtEmail" v-model.trim="expert.email" type="email" required placeholder="nome@instituicao.pt" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="ORCID" label-for="txtOrcid" description="Formato 0000-0000-0000-000X">
                <b-form-input id="txtOrcid" v-model.trim="expert.orcid" pattern="\d{4}-\d{4}-\d{4}-\d{3}[\dX]" placeholder="0000-0002-1825-0097" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-group label="Página pessoal" label-for="txtWebsite">
            <b-form-input id="txtWebsite" v-model.trim="expert.website" type="url" placeholder="https://" />
          </b-form-group>
        </fieldset>

        <!-- Especialidade -->
        <fieldset class="form-section">
          <legend>Especialidade</legend>
          <b-form-row class="align-items-center">
            <b-col sm="7">
              <b-form-group
                label="Família ou espécie"
                label-for="txtEspecialidade"
                label-class="obrigatorio"
                description="Ao escolher uma família, os animais dessa família são marcados."
              >
                <b-form-input
                  id="txtEspecialidade"
                  v-model.trim="expert.especialidade"
                  list="especialidades"
                  required
                  placeholder="p. ex. Felidae"
                  @change="markByEspecialidade"
                />
                <datalist id="especialidades">
                  <option v-for="f in families" :key="'f-' + f" :value="f">família</option>
                  <option v-for="a in getAnimals" :key="'a-' + a._id" :value="a.name">espécie</option>
                </datalist>
              </b-form-group>
            </b-col>
            <b-col sm="5">
              <b-form-checkbox v-model="expert.disponivel" switch>Disponível para validar conteúdos</b-form-checkbox>
            </b-col>
          </b-form-row>

          <p id="lblAnimais" class="font-weight-bold mb-1 obrigatorio">Animais associados</p>
          <AnimalChecklist v-model="expert.animais" :animals="getAnimals" labelId="lblAnimais" :touched="touched" />

          <b-form-group label="Biografia" label-for="txtBio" class="mt-3 mb-0">
            <b-form-textarea id="txtBio" v-model="expert.biografia" rows="3" maxlength="600" placeholder="Investiga a ecologia do lince-ibérico há 15 anos..." />
            <small class="text-muted">{{ expert.biografia.length }}/600</small>
          </b-form-group>
        </fieldset>

        <div class="text-right mb-4">
          <b-button variant="outline-secondary" class="mr-2" :to="{ name: 'listExperts' }">Cancelar</b-button>
          <b-button type="submit" variant="success"><i class="fas fa-save mr-2"></i>Guardar</b-button>
        </div>
      </form>
    </b-col>

    <!-- Pré-visualização -->
    <b-col lg="4">
      <aside class="preview card p-3 mb-4" aria-label="Pré-visualização">
        <h2 class="h6 text-muted text-uppercase">Pré-visualização</h2>
        <div class="d-flex align-items-center">
          <img v-if="expert.fotografia" :src="expert.fotografia" alt="" class="preview-img mr-3" />
          <span v-else class="preview-img mr-3" aria-hidden="true"><i class="fas fa-user"></i></span>
          <div>
            <strong>{{ expert.titulo }} {{ expert.nome || "Nome do especialista" }}</strong>
            <div class="small text-muted">{{ expert.instituicao || "Instituição" }}</div>
          </div>
        </div>
        <p class="small mt-2 mb-1" v-if="expert.especialidade">Especialidade: {{ expert.especialidade }}</p>
        <div>
          <span v-for="a in selectedAnimals" :key="a._id" class="chip">{{ a.name }}</span>
        </div>
        <span class="badge mt-2" :class="expert.disponivel ? 'badge-success' : 'badge-secondary'">
          {{ expert.disponivel ? "Disponível" : "Indisponível" }}
        </span>
      </aside>
    </b-col>
  </b-row>
</template>

<script>
import { mapGetters } from "vuex";
import AnimalChecklist from "@/components/AnimalChecklist.vue";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "ExpertForm",
  components: { AnimalChecklist },
  props: {
    value: { type: Object, default: null },
    initialAnimal: { type: String, default: "" },
  },
  data() {
    const base = {
      titulo: "",
      nome: "",
      instituicao: "",
      especialidade: "",
      animais: this.initialAnimal ? [this.initialAnimal] : [],
      email: "",
      orcid: "",
      website: "",
      fotografia: "",
      pais: "Portugal",
      biografia: "",
      disponivel: true,
    };
    const expert = this.value ? { ...base, ...JSON.parse(JSON.stringify(this.value)) } : base;
    expert.animais = expert.animais.map((a) => a._id || a);
    expert.biografia = expert.biografia || "";
    return {
      expert,
      touched: false,
      titulos: ["Doutor(a)", "Mestre", "Licenciado(a)", "Professor(a)"],
    };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"]),
    families() {
      return [...new Set(this.getAnimals.map((a) => a.family).filter(Boolean))].sort();
    },
    selectedAnimals() {
      return this.getAnimals.filter((a) => this.expert.animais.includes(a._id));
    },
  },
  created() {
    if (!this.getAnimals.length) this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
  },
  methods: {
    // Escolher uma família marca os seus animais; escolher uma espécie marca esse animal
    markByEspecialidade() {
      const value = this.expert.especialidade.toLowerCase();
      const matches = this.getAnimals.filter(
        (a) => (a.family || "").toLowerCase() === value || a.name.toLowerCase() === value
      );
      const ids = new Set([...this.expert.animais, ...matches.map((a) => a._id)]);
      this.expert.animais = [...ids];
    },
    submit() {
      this.touched = true;
      const form = this.$refs.form;
      if (!form.checkValidity()) return form.reportValidity();
      if (!this.expert.animais.length) return this.$alert("Associa pelo menos um animal.", "Dados em falta", "warning");
      this.$emit("submit", { ...this.expert });
    },
  },
};
</script>
