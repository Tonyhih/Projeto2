<template>
  <form @submit.prevent="submit">
    <b-form-row>
      <b-col md="6">
        <b-form-group label="Nome" label-for="txtName" label-class="obrigatorio">
          <b-form-input id="txtName" v-model="animal.name" required maxlength="60" placeholder="escreve o nome do animal" />
        </b-form-group>
      </b-col>
      <b-col md="3">
        <b-form-group label="Grupo" label-for="sltGroup" label-class="obrigatorio">
          <b-form-select id="sltGroup" v-model="animal.group" required>
            <option value="">-- SELECIONA GRUPO --</option>
            <option v-for="g in groups" :key="g" :value="g">{{ g }}</option>
          </b-form-select>
        </b-form-group>
      </b-col>
      <b-col md="3">
        <b-form-group label="Nível" label-for="sltLevel" label-class="obrigatorio">
          <b-form-select id="sltLevel" v-model.number="animal.level" required>
            <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
          </b-form-select>
        </b-form-group>
      </b-col>
    </b-form-row>
    <b-form-group
      label="Família (taxonómica)"
      label-for="txtFamily"
      description="Usada na especialidade dos especialistas (p. ex. Felidae)."
    >
      <b-form-input id="txtFamily" v-model="animal.family" list="familias" placeholder="p. ex. Felidae" />
      <datalist id="familias">
        <option v-for="f in families" :key="f" :value="f" />
      </datalist>
    </b-form-group>
    <b-form-group label="Descrição" label-for="txtDescription">
      <b-form-textarea id="txtDescription" v-model="animal.description" rows="3" placeholder="escreve a descrição do animal" />
    </b-form-group>

    <!-- Lista dinâmica de links multimédia -->
    <div v-if="links.length">
      <div class="row">
        <div class="col-md-9"><h4 class="h6">Lista de links</h4></div>
        <div class="col-md-3"><h4 class="h6">Ações</h4></div>
      </div>
    </div>
    <div v-for="(link, index) in links" :key="index">
      <div class="form-group">
        <div class="row">
          <div class="col-md-6 mb-1">
            <input
              v-model.lazy="link.url"
              type="url"
              class="form-control"
              required
              :aria-label="`URL do link ${index + 1}`"
              :placeholder="getPlaceHolder(index + 1)"
            />
          </div>
          <div class="col-md-3 mb-1">
            <select v-model="link.type" class="form-control" required :aria-label="`Tipo do link ${index + 1}`">
              <option value="">-- TIPO --</option>
              <option value="photo">IMAGEM</option>
              <option value="video">VÍDEO</option>
              <option value="sound">ÁUDIO</option>
            </select>
          </div>
          <div class="col-md-3">
            <button type="button" class="btn btn-outline-danger mr-2" @click="removeLink(index)">
              <i class="fa fa-trash"></i> REMOVER
            </button>
          </div>
        </div>
      </div>
    </div>

    <b-button variant="outline-success" class="mr-2 mb-2" @click="addLink()"><i class="fas fa-link mr-2"></i>ADICIONAR LINK</b-button>
    <br />
    <b-button type="submit" variant="success" class="mr-2"><i class="fas fa-save mr-2"></i>{{ value ? "ATUALIZAR" : "ADICIONAR" }}</b-button>
    <b-button variant="outline-secondary" :to="{ name: 'listAnimals' }"><i class="fas fa-times mr-2"></i>CANCELAR</b-button>
  </form>
</template>

<script>
import { mapGetters } from "vuex";
import { GROUPS } from "@/helpers/format";
import { FETCH_ANIMALS } from "@/store/animal/animal.constants";

export default {
  name: "AnimalForm",
  props: { value: { type: Object, default: null } },
  data() {
    const animal = this.value
      ? JSON.parse(JSON.stringify(this.value))
      : { name: "", group: "", family: "", level: 1, description: "", links: [] };
    return {
      animal,
      links: animal.links.map((l) => ({ url: l.url, type: l.type })),
      groups: GROUPS,
    };
  },
  computed: {
    ...mapGetters("animal", ["getAnimals"]),
    families() {
      return [...new Set(this.getAnimals.map((a) => a.family).filter(Boolean))].sort();
    },
  },
  created() {
    if (!this.getAnimals.length) this.$store.dispatch(`animal/${FETCH_ANIMALS}`).catch(() => {});
  },
  methods: {
    getPlaceHolder(n) {
      return `URL do link ${n} (https://...)`;
    },
    addLink() {
      this.links.push({ url: "", type: "" });
    },
    removeLink(index) {
      this.links.splice(index, 1);
    },
    submit() {
      this.$emit("submit", { ...this.animal, links: this.links });
    },
  },
};
</script>
