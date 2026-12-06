<template>
  <b-container class="py-4">
    <h1 class="page-title text-center">Ranking</h1>
    <div class="table-responsive">
      <table class="table table-striped bg-white">
        <caption>Utilizadores ordenados por pontos (decrescente)</caption>
        <thead class="thead-dark">
          <tr>
            <th scope="col">POSIÇÃO</th>
            <th scope="col">NOME</th>
            <th scope="col">NÍVEL</th>
            <th scope="col">PONTOS</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in users" :key="user._id">
            <td class="pt-3">{{ index + 1 }}</td>
            <td class="pt-3">
              <img
                :src="require(`@/assets/avatars/${getUserLevelByPoints(user.gamification.points).avatar}.svg`)"
                alt=""
                width="32"
                class="mr-2"
              />{{ user.name }}
            </td>
            <td class="pt-3">{{ getUserLevelByPoints(user.gamification.points).name }}</td>
            <td class="pt-3">{{ user.gamification.points }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <b-button variant="outline-success" @click="$router.back()"><i class="fa fa-arrow-left mr-2"></i>VOLTAR</b-button>
  </b-container>
</template>

<script>
import { mapGetters } from "vuex";
import { MODULE_NAME, FETCH_RANKING } from "@/store/user/user.constants";

export default {
  name: "Ranking",
  data: function () {
    return {
      users: [],
    };
  },
  computed: {
    ...mapGetters(["getUserLevelByPoints"]),
  },
  created() {
    this.$store
      .dispatch(`${MODULE_NAME}/${FETCH_RANKING}`)
      .then((users) => {
        this.users = users;
        this.users.sort(this.comparePoints);
      })
      .catch((err) => {
        this.$alert(`${err.message}`, "Erro", "error");
      });
  },
  methods: {
    comparePoints(u1, u2) {
      if (u1.gamification.points > u2.gamification.points) return -1;
      if (u1.gamification.points < u2.gamification.points) return 1;
      return 0;
    },
  },
};
</script>
