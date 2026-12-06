import Vue from "vue";
import VueRouter from "vue-router";
import store from "@/store";
import Home from "@/views/Home.vue";

Vue.use(VueRouter);

const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/login", name: "login", component: () => import("@/views/Login.vue") },
  { path: "/register", name: "register", component: () => import("@/views/Register.vue") },
  { path: "/ranking", name: "ranking", component: () => import("@/views/Ranking.vue") },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/Profile.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/profile/edit",
    name: "editProfile",
    component: () => import("@/views/EditProfile.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/animals",
    name: "animals",
    component: () => import("@/views/Animals.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/animals/:animalId",
    name: "animal",
    component: () => import("@/views/Animal.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/quizzes",
    name: "quizzes",
    component: () => import("@/views/Quizzes.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/quizzes/:quizId",
    name: "quiz",
    component: () => import("@/views/Quiz.vue"),
    meta: { requiresAuth: true },
  },

  // Back-office (só administradores): layout com menu lateral + páginas filhas
  {
    path: "/admin",
    component: () => import("@/views/admin/AdminLayout.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: "", name: "admin", component: () => import("@/views/admin/Admin.vue") },

      { path: "users", name: "listUsers", component: () => import("@/views/users/ListUsers.vue") },
      { path: "users/add", name: "addUser", component: () => import("@/views/users/AddUser.vue") },
      { path: "users/:userId/edit", name: "editUser", component: () => import("@/views/users/EditUser.vue") },

      { path: "animals", name: "listAnimals", component: () => import("@/views/animals/ListAnimals.vue") },
      { path: "animals/add", name: "addAnimal", component: () => import("@/views/animals/AddAnimal.vue") },
      { path: "animals/:animalId/edit", name: "editAnimal", component: () => import("@/views/animals/EditAnimal.vue") },

      { path: "quizzes", name: "listQuizzes", component: () => import("@/views/quizzes/ListQuizzes.vue") },
      { path: "quizzes/add", name: "addQuiz", component: () => import("@/views/quizzes/AddQuiz.vue") },
      { path: "quizzes/:quizId/edit", name: "editQuiz", component: () => import("@/views/quizzes/EditQuiz.vue") },

      { path: "questions", name: "listQuestions", component: () => import("@/views/questions/ListQuestions.vue") },
      { path: "questions/add", name: "addQuestion", component: () => import("@/views/questions/AddQuestion.vue") },
      {
        path: "questions/:questionId/edit",
        name: "editQuestion",
        component: () => import("@/views/questions/EditQuestion.vue"),
      },

      // Novas entidades (tarefa 3.1)
      { path: "sponsors", name: "listSponsors", component: () => import("@/views/sponsors/ListSponsors.vue") },
      { path: "sponsors/add", name: "addSponsor", component: () => import("@/views/sponsors/AddSponsor.vue") },
      {
        path: "sponsors/:sponsorId/edit",
        name: "editSponsor",
        component: () => import("@/views/sponsors/EditSponsor.vue"),
      },
      { path: "experts", name: "listExperts", component: () => import("@/views/experts/ListExperts.vue") },
      { path: "experts/add", name: "addExpert", component: () => import("@/views/experts/AddExpert.vue") },
      {
        path: "experts/:expertId/edit",
        name: "editExpert",
        component: () => import("@/views/experts/EditExpert.vue"),
      },
    ],
  },

  { path: "*", redirect: { name: "home" } },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { selector: to.hash, behavior: "smooth" };
    return { x: 0, y: 0 };
  },
});

// Guardas de rota: autenticação e perfil de administrador
router.beforeEach((to, from, next) => {
  const loggedIn = store.getters["auth/isUserLoggedIn"];
  const isAdmin = store.getters["auth/getUserType"] === "admin";

  if (to.matched.some((r) => r.meta.requiresAuth) && !loggedIn) {
    return next({ name: "login", query: { redirect: to.fullPath } });
  }
  if (to.matched.some((r) => r.meta.requiresAdmin) && !isAdmin) {
    return next({ name: "home" });
  }
  next();
});

export default router;
