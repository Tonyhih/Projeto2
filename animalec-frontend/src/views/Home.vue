<template>
  <div>
    <!-- Cabeçalho -->
    <header class="home-header text-center">
      <img src="@/assets/animalec.svg" alt="Logótipo do Animalec" width="120" height="120" />
      <h1 class="display-4 font-weight-bold mt-3">Animalec</h1>
      <p class="lead">Aprender tudo sobre animais de uma forma divertida!</p>
      <b-button variant="light" class="m-2 text-animalec font-weight-bold" href="#regras">
        <i class="fa fa-info-circle mr-2"></i>COMO JOGAR?
      </b-button>
      <b-button variant="danger" class="m-2 font-weight-bold" @click="showRanking()">
        <i class="fa fa-chart-line mr-2"></i>VER RANKING
      </b-button>
    </header>

    <!-- Regras (como jogar?) -->
    <section id="regras" class="home-section home-rules text-center mt-4">
      <h2 class="font-weight-bold mb-4">REGRAS</h2>
      <b-row class="justify-content-center">
        <b-col v-for="rule in rules" :key="rule.title" sm="6" lg="3" class="mb-4">
          <i :class="`fa fa-${rule.icon} fa-3x`" style="color: white"></i>
          <h3 class="h5 mt-3 font-weight-bold">{{ rule.title }}</h3>
          <p class="mb-0">{{ rule.text }}</p>
        </b-col>
      </b-row>
    </section>

    <!-- Contactos -->
    <section id="contactos" class="home-section">
      <h2 class="page-title text-center">Contactos</h2>
      <b-row class="justify-content-center">
        <b-col md="8" lg="6">
          <form @submit.prevent="send">
            <b-form-group label="Nome" label-for="txtName">
              <b-form-input id="txtName" v-model="contact.name" required maxlength="80" placeholder="escreve o teu nome" />
            </b-form-group>
            <b-form-group label="Email" label-for="txtEmail">
              <b-form-input id="txtEmail" v-model="contact.email" type="email" required placeholder="escreve o teu email" />
            </b-form-group>
            <b-form-group label="Mensagem" label-for="txtMessage">
              <b-form-textarea id="txtMessage" v-model="contact.message" rows="4" required maxlength="1000" placeholder="escreve a tua mensagem" />
            </b-form-group>
            <b-button type="submit" variant="success" :disabled="sending">
              <i class="fa fa-paper-plane mr-2"></i>ENVIAR
            </b-button>
          </form>
        </b-col>
      </b-row>
    </section>

    <!-- Rodapé -->
    <footer class="home-footer home-section">
      <b-row class="text-center">
        <b-col md="4" class="mb-3">
          <h3 class="h6 font-weight-bold">CRIADORES</h3>
          <p class="mb-0">Projeto do livro <em>Desenvolvimento Avançado para a Web</em> (FCA)</p>
          <p class="mb-0">Reconstruído no MiniProj2 — Tarefa 3.2</p>
        </b-col>
        <b-col md="4" class="mb-3">
          <h3 class="h6 font-weight-bold">PRESENÇA DIGITAL</h3>
          <a href="https://github.com/Tonyhih" class="mx-2" aria-label="GitHub"><i class="fab fa-github fa-2x"></i></a>
          <a href="https://facebook.com/tonyhihjose" class="mx-2" aria-label="Facebook"><i class="fab fa-facebook fa-2x"></i></a>
        </b-col>
        <b-col md="4" class="mb-3">
          <h3 class="h6 font-weight-bold">SOBRE O ANIMALEC</h3>
          <p class="mb-0">O Animalec usa o template baseado no StartBootstrap, com BootstrapVue.</p>
        </b-col>
      </b-row>
    </footer>

    <!-- Copyright -->
    <div class="copyright text-center py-3">Copyright © Animalec {{ year }} · Licença MIT</div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, SEND_EMAIL } from "@/store/contact/contact.constants";

export default {
  name: "Home",
  data() {
    return {
      contact: { name: "", email: "", message: "" },
      sending: false,
      year: new Date().getFullYear(),
      rules: [
        { icon: "hippo", title: "Descobre animais", text: "Consulta o catálogo e aprende tudo sobre cada animal." },
        { icon: "star", title: "Gosta e comenta", text: "Dá estrelas aos teus animais preferidos e deixa comentários." },
        { icon: "question-circle", title: "Joga os quizzes", text: "Responde certo a todas as perguntas e ganha pontos." },
        { icon: "medal", title: "Sobe de nível", text: "Com mais pontos desbloqueias novos animais e quizzes." },
      ],
    };
  },
  computed: {
    ...mapGetters("contact", ["getMessage"]),
  },
  methods: {
    showRanking() {
      this.$router.push({ name: "ranking" });
    },
    send() {
      this.sending = true;
      this.$store
        .dispatch(`${MODULE_NAME}/${SEND_EMAIL}`, this.contact)
        .then(() => {
          this.$alert(this.getMessage, "E-mail enviado!", "success");
          this.contact = { name: "", email: "", message: "" };
        })
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"))
        .finally(() => (this.sending = false));
    },
  },
};
</script>
