import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

// Framework CSS (Bootstrap sem jQuery) e componentes BootstrapVue
import { BootstrapVue } from "bootstrap-vue";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";

// Ícones FontAwesome 5 (o livro usa o CDN; aqui é instalado via npm para funcionar offline)
import "@fortawesome/fontawesome-free/css/all.css";

// Janelas de notificação personalizadas ($alert, $confirm, $fire)
import VueSimpleAlert from "vue-simple-alert";

// Estilos e identidade visual verde do Animalec
import "./assets/style.css";

Vue.use(BootstrapVue);
Vue.use(VueSimpleAlert, { confirmButtonColor: "#2e7d32", cancelButtonColor: "#6c757d" });

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
