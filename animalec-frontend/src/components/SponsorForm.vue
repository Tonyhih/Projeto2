<template>
  <b-row>
    <b-col lg="8">
      <form @submit.prevent="submit" novalidate ref="form">
        <!-- Identificação -->
        <fieldset class="form-section">
          <legend>Identificação</legend>
          <b-form-group label="Nome" label-for="txtNome" label-class="obrigatorio">
            <b-form-input id="txtNome" v-model.trim="sponsor.nome" required maxlength="80" placeholder="p. ex. EcoVale Energia" />
          </b-form-group>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Tipo" label-for="sltTipo" label-class="obrigatorio">
                <b-form-select id="sltTipo" v-model="sponsor.tipo" required>
                  <option value="">-- SELECIONA TIPO --</option>
                  <option v-for="t in tipos" :key="t" :value="t">{{ t }}</option>
                </b-form-select>
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="Nível" label-for="sltNivel" label-class="obrigatorio">
                <b-form-select id="sltNivel" v-model="sponsor.nivel" required>
                  <option value="">-- SELECIONA NÍVEL --</option>
                  <option v-for="n in niveis" :key="n" :value="n">{{ n }}</option>
                </b-form-select>
              </b-form-group>
            </b-col>
          </b-form-row>
        </fieldset>

        <!-- Contactos -->
        <fieldset class="form-section">
          <legend>Contactos</legend>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Email" label-for="txtEmail" label-class="obrigatorio">
                <b-form-input id="txtEmail" v-model.trim="sponsor.email" type="email" required placeholder="geral@empresa.pt" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="Telefone" label-for="txtTelefone" description="9 a 15 dígitos; pode começar por +">
                <b-form-input id="txtTelefone" v-model.trim="sponsor.telefone" type="tel" pattern="\+?[0-9 ]{9,15}" placeholder="+351 220 000 000" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-row>
            <b-col sm="6">
              <b-form-group label="Website" label-for="txtWebsite">
                <b-form-input id="txtWebsite" v-model.trim="sponsor.website" type="url" placeholder="https://" />
              </b-form-group>
            </b-col>
            <b-col sm="6">
              <b-form-group label="Logótipo (URL)" label-for="txtLogotipo">
                <b-form-input id="txtLogotipo" v-model.trim="sponsor.logotipo" type="url" placeholder="https://" />
              </b-form-group>
            </b-col>
          </b-form-row>
        </fieldset>

        <!-- Animais patrocinados -->
        <fieldset class="form-section">
          <legend id="lblAnimais" class="obrigatorio">Animais patrocinados</legend>
          <AnimalChecklist v-model="sponsor.animais" :animals="getAnimals" labelId="lblAnimais" :touched="touched" />
        </fieldset>

        <!-- Acordo -->
        <fieldset class="form-section">
          <legend>Acordo</legend>
          <b-form-row>
            <b-col sm="6" md="4">
              <b-form-group label="Data de início" label-for="txtInicio" label-class="obrigatorio">
                <b-form-input id="txtInicio" v-model="sponsor.dataInicio" type="date" required />
              </b-form-group>
            </b-col>
            <b-col sm="6" md="4">
              <b-form-group label="Data de fim" label-for="txtFim" description="Vazio = sem fim">
                <b-form-input
                  id="txtFim"
                  v-model="sponsor.dataFim"
                  type="date"
                  :min="sponsor.dataInicio"
                  :state="datasValidas ? null : false"
                />
                <b-form-invalid-feedback :state="datasValidas">
                  A data de fim não pode ser anterior à de início.
                </b-form-invalid-feedback>
              </b-form-group>
            </b-col>
            <b-col md="4">
              <b-form-group label="Valor anual (€)" label-for="txtValor" description="Uso interno, nunca é público">
                <b-form-input id="txtValor" v-model="sponsor.valorAnual" type="number" min="0" step="0.01" />
              </b-form-group>
            </b-col>
          </b-form-row>
          <b-form-checkbox v-model="sponsor.ativo" switch>Ativo (mostrar no site público)</b-form-checkbox>
        </fieldset>

        <!-- Mensagem pública -->
        <fieldset class="form-section">
          <legend>Mensagem pública</legend>
          <b-form-textarea
            id="txtMensagem"
            v-model="sponsor.mensagem"
            rows="3"
            maxlength="300"
            aria-label="Mensagem pública"
            placeholder="Texto que aparece na página do animal"
          />
          <small class="text-muted">{{ sponsor.mensagem.length }}/300</small>
        </fieldset>

        <div class="text-right mb-4">
          <b-button variant="outline-secondary" class="mr-2" :to="{ name: 'listSponsors' }">Cancelar</b-button>
          <b-button type="submit" variant="success"><i class="fas fa-save mr-2"></i>Guardar</b-button>
        </div>
      </form>
    </b-col>

    <!-- Pré-visualização -->
    <b-col lg="4">
      <aside class="preview card p-3 mb-4" aria-label="Pré-visualização">
        <h2 class="h6 text-muted text-uppercase">Pré-visualização</h2>
        <div class="d-flex align-items-center">
          <img v-if="sponsor.logotipo" :src="sponsor.logotipo" alt="" class="preview-img mr-3" />
          <span v-else class="preview-img mr-3" aria-hidden="true"><i class="fas fa-building"></i></span>
          <div>
            <strong>{{ sponsor.nome || "Nome do patrocinador" }}</strong>
            <div class="small text-muted">{{ sponsor.tipo || "Tipo" }}</div>
            <span v-if="sponsor.nivel" :class="`chip nivel-${sponsor.nivel}`">{{ sponsor.nivel }}</span>
          </div>
        </div>
        <p v-if="sponsor.mensagem" class="small font-italic mt-2 mb-1">“{{ sponsor.mensagem }}”</p>
        <div class="mt-2">
          <span v-for="a in selectedAnimals" :key="a._id" class="chip">{{ a.name }}</span>
        </div>
        <p class="small mt-2 mb-0">
          <i class="far fa-calendar mr-1"></i>{{ periodo }}
          <span class="badge ml-1" :class="sponsor.ativo ? 'badge-success' : 'badge-secondary'">
            {{ sponsor.ativo ? "Ativo" : "Inativo" }}
          </span>
        </p>
      </aside>
    </b-col>
  </b-row>
</template>

<script>
import { mapGetters } from "vuex";
import AnimalChecklist from "@/components/AnimalChecklist.vue";
import { formatDay, toInputDate } from "@/helpers/format";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "SponsorForm",
  components: { AnimalChecklist },
  props: {
    value: { type: Object, default: null },
    initialAnimal: { type: String, default: "" },
  },
  data() {
    const base = {
      nome: "",
      tipo: "",
      nivel: "",
      email: "",
      telefone: "",
      website: "",
      logotipo: "",
      animais: this.initialAnimal ? [this.initialAnimal] : [],
      dataInicio: toInputDate(new Date()),
      dataFim: "",
      valorAnual: "",
      ativo: true,
      mensagem: "",
    };
    const sponsor = this.value ? { ...base, ...JSON.parse(JSON.stringify(this.value)) } : base;
    sponsor.animais = sponsor.animais.map((a) => a._id || a);
    sponsor.dataInicio = toInputDate(sponsor.dataInicio);
    sponsor.dataFim = toInputDate(sponsor.dataFim);
    sponsor.valorAnual = sponsor.valorAnual === null ? "" : sponsor.valorAnual;
    sponsor.mensagem = sponsor.mensagem || "";
    return {
      sponsor,
      touched: false,
      tipos: ["Empresa", "ONG", "Instituição", "Particular"],
      niveis: ["Ouro", "Prata", "Bronze"],
    };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"]),
    selectedAnimals() {
      return this.getAnimals.filter((a) => this.sponsor.animais.includes(a._id));
    },
    // Regra 2: dataFim >= dataInicio
    datasValidas() {
      return !this.sponsor.dataFim || !this.sponsor.dataInicio || this.sponsor.dataFim >= this.sponsor.dataInicio;
    },
    periodo() {
      if (!this.sponsor.dataInicio) return "Sem data de início";
      const fim = this.sponsor.dataFim ? formatDay(this.sponsor.dataFim) : "sem fim";
      return `${formatDay(this.sponsor.dataInicio)} – ${fim}`;
    },
  },
  created() {
    if (!this.getAnimals.length) this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
  },
  methods: {
    submit() {
      this.touched = true;
      const form = this.$refs.form;
      // validação HTML5 + regras de negócio antes de enviar
      if (!form.checkValidity()) return form.reportValidity();
      if (!this.sponsor.animais.length) return this.$alert("Associa pelo menos um animal.", "Dados em falta", "warning");
      if (!this.datasValidas) return this.$alert("A data de fim não pode ser anterior à de início.", "Datas inválidas", "warning");
      const payload = {
        ...this.sponsor,
        dataFim: this.sponsor.dataFim || null,
        valorAnual: this.sponsor.valorAnual === "" ? null : Number(this.sponsor.valorAnual),
      };
      this.$emit("submit", payload);
    },
  },
};
</script>
