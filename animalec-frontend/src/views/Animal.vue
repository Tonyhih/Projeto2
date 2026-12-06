<template>
  <b-container class="py-4">
    <p v-if="!animal" class="text-center text-muted">A carregar...</p>

    <b-card v-else no-body class="overflow-hidden">
      <b-row no-gutters>
        <!-- Carrossel de imagens -->
        <b-col md="6" align="center" class="p-3">
          <b-card-img
            v-if="animalImgs.length"
            :src="mediaUrl(animalImgs[currentImg].url)"
            :alt="`${animal.name} (imagem ${currentImg + 1})`"
            class="rounded-0 mb-2"
          ></b-card-img>
          <br />
          <!-- Botões de navegação -->
          <b-button variant="danger" class="mr-2" :disabled="currentImg === 0" @click="currentImg--" aria-label="Imagem anterior">
            <i class="fa fa-arrow-alt-circle-left"></i>
          </b-button>
          {{ animalImgs.length ? currentImg + 1 : 0 }} de {{ animalImgs.length }}
          <b-button
            variant="danger"
            class="mx-2"
            :disabled="currentImg + 1 >= animalImgs.length"
            @click="currentImg++"
            aria-label="Imagem seguinte"
          >
            <i class="fa fa-arrow-alt-circle-right"></i>
          </b-button>
        </b-col>

        <b-col md="6">
          <b-card-body>
            <h1 class="h2 text-uppercase text-animalec font-weight-bold">{{ animal.name }}</h1>
            <p class="text-muted">
              {{ animal.group }}<span v-if="animal.family"> · <em>{{ animal.family }}</em></span>
            </p>
            <b-card-text>{{ animal.description }}</b-card-text>

            <!-- Estatísticas -->
            <b-card-text>
              <i class="fa fa-medal fa-lg text-warning"></i> nível {{ animal.level }}
              <i class="fa fa-star fa-lg ml-3" style="color: red"></i> {{ animal.evaluation.length }}
              <i class="fa fa-comment fa-lg ml-3 text-muted"></i> {{ animal.comments.length }}
              <i class="fa fa-trophy fa-lg ml-3 text-animalec"></i> {{ rankingPosition }}º mais gostado
            </b-card-text>

            <!-- Comentários -->
            <b-card-text v-if="animal.comments.length">
              <strong>Comentários:</strong>
              <b-alert v-for="comment in animal.comments" :key="comment._id" show variant="success" class="mt-2 mb-1 py-2">
                <strong>{{ comment.user && comment.user.name ? comment.user.name : "Utilizador" }}</strong>
                <small class="ml-1">({{ formatDate(comment.date) }})</small>
                <br />
                {{ comment.body }}
              </b-alert>
            </b-card-text>

            <b-form-textarea v-model="comment" rows="2" maxlength="500" placeholder="escreve um comentário" class="mb-2" aria-label="Comentário" />

            <!-- Botões de ação -->
            <b-button variant="success" class="mr-2 mb-2" :disabled="!comment.trim()" @click="setComment()">
              <i class="fa fa-comment mr-2"></i>Comentar
            </b-button>
            <b-button variant="success" class="mr-2 mb-2" :disabled="animalVideo.length === 0" @click="showVideo()">
              <i class="fa fa-video mr-2"></i>Ver Vídeo
            </b-button>
            <b-button variant="outline-success" class="mb-2" :to="{ name: 'animals' }">
              <i class="fa fa-arrow-left mr-2"></i>Voltar
            </b-button>
          </b-card-body>
        </b-col>
      </b-row>

      <!-- Novas entidades na página pública do animal (só ativos/disponíveis; sem valores nem contactos) -->
      <b-card-body class="border-top">
        <b-row>
          <b-col md="6" class="mb-3">
            <h2 class="h5 text-animalec"><i class="fas fa-hand-holding-heart mr-2"></i>Patrocinadores</h2>
            <p v-if="!sponsors.length" class="text-muted small mb-0">Este animal ainda não tem patrocinadores.</p>
            <div v-for="s in sponsors" :key="s._id" class="d-flex align-items-start mb-3">
              <img v-if="s.logotipo" :src="s.logotipo" alt="" class="preview-img mr-3" />
              <span v-else class="preview-img mr-3" aria-hidden="true"><i class="fas fa-building"></i></span>
              <div>
                <strong>{{ s.nome }}</strong>
                <span :class="`chip nivel-${s.nivel} ml-1`">{{ s.nivel }}</span>
                <div class="small text-muted">{{ s.tipo }}</div>
                <div v-if="s.mensagem" class="small font-italic">“{{ s.mensagem }}”</div>
                <a v-if="s.website" :href="s.website" target="_blank" rel="noopener" class="small">{{ s.website }}</a>
              </div>
            </div>
          </b-col>
          <b-col md="6" class="mb-3">
            <h2 class="h5 text-animalec"><i class="fas fa-user-graduate mr-2"></i>Conteúdo validado por</h2>
            <p v-if="!experts.length" class="text-muted small mb-0">Ainda não há especialistas associados.</p>
            <div v-for="e in experts" :key="e._id" class="d-flex align-items-start mb-3">
              <img v-if="e.fotografia" :src="e.fotografia" alt="" class="preview-img mr-3" />
              <span v-else class="preview-img mr-3" aria-hidden="true"><i class="fas fa-user"></i></span>
              <div>
                <strong>{{ e.titulo }} {{ e.nome }}</strong>
                <div class="small text-muted">{{ e.instituicao }}<span v-if="e.pais"> · {{ e.pais }}</span></div>
                <div class="small">Especialidade: {{ e.especialidade }}</div>
              </div>
            </div>
          </b-col>
        </b-row>
      </b-card-body>
    </b-card>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { mediaUrl } from "@/api/api";
import { animalService } from "@/api/animal.service";
import { formatDate, escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_ANIMALS, EDIT_ANIMAL } from "@/store/animal/animal.constants";

export default {
  name: "AnimalDetail",
  data: () => ({
    currentImg: 0,
    comment: "",
    sponsors: [],
    experts: [],
  }),
  computed: {
    ...mapGetters("animal", ["getAnimalsById", "getAnimals"]),
    ...mapGetters("auth", ["getProfile"]),
    animal() {
      return this.getAnimalsById(this.$route.params.animalId);
    },
    animalImgs() {
      return this.animal ? this.animal.links.filter((link) => link.type === "photo") : [];
    },
    animalVideo() {
      return this.animal ? this.animal.links.filter((link) => link.type === "video") : [];
    },
    // Posição do animal no ranking dos mais gostados
    rankingPosition() {
      const sorted = [...this.getAnimals].sort((a, b) => b.evaluation.length - a.evaluation.length);
      return sorted.findIndex((a) => a._id === this.animal._id) + 1;
    },
  },
  created() {
    const id = this.$route.params.animalId;
    if (!this.animal) {
      this.$store.dispatch(`${MODULE_NAME}/${FETCH_ANIMALS}`).catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    }
    animalService.getSponsors(id).then((s) => (this.sponsors = s)).catch(() => {});
    animalService.getExperts(id).then((e) => (this.experts = e)).catch(() => {});
  },
  methods: {
    mediaUrl,
    formatDate,
    setComment() {
      const comments = [
        ...this.animal.comments,
        { body: this.comment.trim(), user: this.getProfile._id, date: new Date().toISOString() },
      ];
      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_ANIMAL}`, { ...this.animal, comments })
        .then(() => {
          this.comment = "";
          this.$alert("Obrigado pelo comentário!", "Comentários", "success");
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
    showVideo() {
      this.$fire({
        title: "<strong>Vídeo</strong>",
        icon: "info",
        width: 560,
        html: `<iframe width="100%" height="315" src="${escapeHtml(this.animalVideo[0].url)}" frameborder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`,
        focusConfirm: false,
        confirmButtonText: '<i class="fa fa-thumbs-up"></i> OK',
      });
    },
  },
};
</script>
