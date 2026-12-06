<template>
  <b-col md="6" lg="4" class="mb-4">
    <b-card
      :title="animal.name"
      :img-src="photo"
      :img-alt="`Animal: ${animal.name}`"
      img-top
      class="h-100 card-animal card-hover"
    >
      <!-- Grupo e descrição -->
      <b-card-text>
        <kbd class="bg-animalec">{{ animal.group }}</kbd>
        <small v-if="animal.family" class="text-muted ml-2 font-italic">{{ animal.family }}</small>
      </b-card-text>
      <b-card-text class="small">{{ shortDescription }}</b-card-text>

      <!-- Estatísticas -->
      <b-card-text align="left">
        <i
          class="fa fa-star fa-lg star"
          :style="{ color }"
          role="button"
          tabindex="0"
          :aria-label="liked ? 'Retirar gosto' : 'Gostar'"
          @click="evaluate()"
          @keyup.enter="evaluate()"
        ></i>
        {{ animal.evaluation.length }}
        <i class="fa fa-comment fa-lg ml-2 text-muted"></i>
        {{ animal.comments.length }}
        <i class="fa fa-medal fa-lg ml-2 text-warning"></i>
        nível {{ animal.level }}
      </b-card-text>

      <!-- Botões -->
      <template #footer>
        <b-button :to="{ name: 'animal', params: { animalId: animal._id } }" variant="success" size="sm" class="mr-2">
          <i class="fa fa-search mr-2"></i>Ver animal
        </b-button>
        <b-button
          variant="info"
          size="sm"
          :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(photo)}`"
          target="_blank"
          rel="noopener"
        >
          <i class="fab fa-facebook mr-2"></i>Partilhar
        </b-button>
      </template>
    </b-card>
  </b-col>
</template>

<script>
import { mapGetters } from "vuex";
import { mediaUrl } from "@/api/api";
import { MODULE_NAME, EDIT_ANIMAL } from "@/store/animal/animal.constants";

export default {
  name: "Animal",
  props: ["animal"],
  computed: {
    ...mapGetters("auth", ["getProfile"]),
    photo() {
      const link = this.animal.links.find((l) => l.type === "photo");
      return link ? mediaUrl(link.url) : "";
    },
    shortDescription() {
      const d = this.animal.description || "";
      return d.length > 120 ? `${d.slice(0, 117)}...` : d;
    },
    liked() {
      return this.animal.evaluation.map(String).includes(String(this.getProfile._id));
    },
    color() {
      return this.liked ? "red" : "black";
    },
  },
  methods: {
    // Acrescenta/retira o id do utilizador do array evaluation do animal
    evaluate() {
      const me = this.getProfile._id;
      const evaluation = this.liked
        ? this.animal.evaluation.filter((user) => String(user) !== String(me))
        : [...this.animal.evaluation, me];
      const liked = !this.liked;

      this.$store
        .dispatch(`${MODULE_NAME}/${EDIT_ANIMAL}`, { ...this.animal, evaluation })
        .then(() => {
          if (liked) this.$alert(`Obrigado por gostares do ${this.animal.name}!`, "Gosto", "success");
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
  },
};
</script>
