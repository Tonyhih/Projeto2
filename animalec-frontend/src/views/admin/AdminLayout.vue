<template>
  <b-container fluid class="py-3">
    <b-row>
      <!-- Menu lateral do back-office (em ecrãs pequenos fica no topo) -->
      <b-col xl="2" lg="3" class="mb-3">
        <nav class="admin-menu bg-white rounded border p-2" aria-label="Menu do back-office">
          <div class="menu-group">Visão geral</div>
          <b-nav vertical pills>
            <b-nav-item :to="{ name: 'admin' }" exact exact-active-class="active">
              <span><i class="fas fa-tachometer-alt fa-fw mr-1"></i>Painel</span>
            </b-nav-item>
          </b-nav>

          <div class="menu-group">Conteúdos (cap. A.3)</div>
          <b-nav vertical>
            <b-nav-item :to="{ name: 'listUsers' }" active-class="active">
              <span><i class="fas fa-users fa-fw mr-1"></i>Utilizadores</span>
            </b-nav-item>
            <b-nav-item :to="{ name: 'listAnimals' }" active-class="active">
              <span><i class="fas fa-dog fa-fw mr-1"></i>Animais</span>
            </b-nav-item>
            <b-nav-item :to="{ name: 'listQuizzes' }" active-class="active">
              <span><i class="fas fa-file-alt fa-fw mr-1"></i>Quizzes</span>
            </b-nav-item>
            <b-nav-item :to="{ name: 'listQuestions' }" active-class="active">
              <span><i class="fas fa-question-circle fa-fw mr-1"></i>Questões</span>
            </b-nav-item>
          </b-nav>

          <div class="menu-group">Novas entidades</div>
          <b-nav vertical>
            <b-nav-item :to="{ name: 'listSponsors' }" active-class="active">
              <span><i class="fas fa-hand-holding-heart fa-fw mr-1"></i>Patrocinadores</span>
              <span class="tag-novo">novo</span>
            </b-nav-item>
            <b-nav-item :to="{ name: 'listExperts' }" active-class="active">
              <span><i class="fas fa-user-graduate fa-fw mr-1"></i>Especialistas</span>
              <span class="tag-novo">novo</span>
            </b-nav-item>
          </b-nav>
        </nav>
      </b-col>

      <b-col xl="10" lg="9">
        <router-view />
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
export default {
  name: "AdminLayout",
};
</script>
