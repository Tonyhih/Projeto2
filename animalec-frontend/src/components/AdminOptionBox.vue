<template>
  <b-card
    :bg-variant="isNew ? 'light' : 'secondary'"
    :text-variant="isNew ? 'dark' : 'white'"
    :header="title.toUpperCase()"
    :header-bg-variant="isNew ? 'warning' : ''"
    class="text-center card-hover mb-3"
  >
    <router-link :to="{ name: routeName }" :class="isNew ? 'text-animalec' : 'text-white'" :aria-label="title">
      <i :class="'fa fa-' + iconName + ' fa-4x'"></i>
    </router-link>
    <p v-if="count !== null" class="mt-2 mb-0">
      <strong class="h4">{{ count }}</strong> <small>{{ countLabel }}</small>
    </p>
  </b-card>
</template>

<script>
export default {
  name: "AdminOptionBox",
  props: {
    routeName: { type: String, required: true },
    iconName: { type: String, required: true },
    title: { type: String, required: true },
    count: { type: Number, default: null },
    countLabel: { type: String, default: "registos" },
    isNew: { type: Boolean, default: false },
  },
};
</script>
