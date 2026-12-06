<template>
  <header class="mb-3">
    <nav v-if="crumbs.length" aria-label="Caminho" class="small text-muted mb-1">
      <router-link :to="{ name: 'admin' }">Painel</router-link>
      <span v-for="c in crumbs" :key="c.text">
        ›
        <router-link v-if="c.to" :to="c.to">{{ c.text }}</router-link>
        <span v-else>{{ c.text }}</span>
      </span>
    </nav>
    <div class="d-flex flex-wrap justify-content-between align-items-center">
      <h1 class="page-title text-left my-2">{{ title }}</h1>
      <div class="my-2">
        <slot name="actions"></slot>
      </div>
    </div>
    <p v-if="subtitle" class="text-muted mb-0">{{ subtitle }}</p>
  </header>
</template>

<script>
export default {
  name: "HeaderPage",
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    crumbs: { type: Array, default: () => [] }, // [{ text, to? }]
  },
};
</script>
