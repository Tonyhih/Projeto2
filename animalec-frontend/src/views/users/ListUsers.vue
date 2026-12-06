<template>
  <div>
    <HeaderPage title="Gestão de utilizadores" :crumbs="[{ text: 'Utilizadores' }]">
      <template #actions>
        <b-button variant="success" class="mr-2" :to="{ name: 'addUser' }"><i class="fas fa-plus mr-2"></i>ADICIONAR UTILIZADOR</b-button>
        <b-button variant="outline-secondary" :to="{ name: 'admin' }"><i class="fas fa-bars mr-2"></i>MENU PRINCIPAL</b-button>
      </template>
    </HeaderPage>

    <div class="table-responsive">
      <table class="table table-striped bg-white">
        <thead class="thead-dark">
          <tr>
            <th scope="col">
              NOME
              <i
                :class="sortType === 1 ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"
                role="button"
                aria-label="Ordenar por nome"
                @click="sortUsers()"
              ></i>
            </th>
            <th scope="col">TIPO</th>
            <th scope="col">DATA DE CRIAÇÃO</th>
            <th scope="col">AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user of users" :key="user._id">
            <td>{{ user.name }}</td>
            <td>{{ user.type === "admin" ? "Administrador" : "Utilizador normal" }}</td>
            <td>{{ formatDate(user.registration_date) }}</td>
            <td class="text-nowrap">
              <router-link :to="{ name: 'editUser', params: { userId: user._id } }" class="btn btn-sm btn-primary mr-1">
                <i class="fa fa-edit"></i> EDITAR
              </router-link>
              <button type="button" class="btn btn-sm btn-warning mr-1" @click="viewUser(user._id)">
                <i class="fa fa-search"></i> VER
              </button>
              <button type="button" class="btn btn-sm btn-danger" @click="removeUser(user._id)">
                <i class="fa fa-trash-alt"></i> REMOVER
              </button>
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
import { formatDate, escapeHtml } from "@/helpers/format";
import { MODULE_NAME, FETCH_USERS, REMOVE_USER } from "@/store/user/user.constants";

export default {
  name: "ListUsers",
  components: { HeaderPage },
  data: () => ({ users: [], sortType: 1 }),
  computed: {
    ...mapGetters("user", ["getUsers", "getMessage"]),
    ...mapGetters(["getUserLevelByPoints"]),
  },
  created() {
    this.fetchUsers();
  },
  methods: {
    formatDate,
    fetchUsers() {
      this.$store
        .dispatch(`${MODULE_NAME}/${FETCH_USERS}`)
        .then(() => (this.users = [...this.getUsers]))
        .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
    },
    sortUsers() {
      this.users.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(u1, u2) {
      return u1.name.localeCompare(u2.name, "pt") * this.sortType;
    },
    generateTemplate(user) {
      const level = this.getUserLevelByPoints(user.gamification.points);
      return `
        <p class="mb-1"><strong>${user.gamification.points} pontos (${level.name})</strong></p>
        <p class="font-italic">${escapeHtml(user.description || "")}</p>
        <div style="text-align:left">
          <p class="mb-1">Nome: ${escapeHtml(user.name)}</p>
          <p class="mb-1">Tipo de utilizador: ${user.type === "admin" ? "Administrador" : "Utilizador normal"}</p>
          <p class="mb-1">Data de registo: ${formatDate(user.registration_date)}</p>
          <p class="mb-1">Data de nascimento: ${user.birth_date ? user.birth_date.slice(0, 10) : "—"}</p>
          <p class="mb-1">Cidade: ${escapeHtml((user.location && user.location.city) || "—")}</p>
          <p class="mb-1">País: ${escapeHtml((user.location && user.location.country) || "—")}</p>
        </div>`;
    },
    viewUser(id) {
      const user = this.users.find((user) => user._id === id);
      this.$fire({
        title: user.auth.username,
        html: this.generateTemplate(user),
        imageUrl: require(`@/assets/avatars/${this.getUserLevelByPoints(user.gamification.points).avatar}.svg`),
        imageWidth: 150,
        imageHeight: 150,
        imageAlt: "Avatar",
      });
    },
    removeUser(id) {
      this.$confirm("Se sim, clique em OK", "Deseja mesmo remover o utilizador?", "warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancelar",
      })
        .then(() => {
          this.$store
            .dispatch(`${MODULE_NAME}/${REMOVE_USER}`, id)
            .then(() => {
              this.$alert(this.getMessage, "Utilizador removido!", "success");
              this.fetchUsers();
            })
            .catch((err) => this.$alert(`${err.message}`, "Erro", "error"));
        })
        .catch(() => this.$alert("Remoção cancelada!", "Informação", "info"));
    },
  },
};
</script>
