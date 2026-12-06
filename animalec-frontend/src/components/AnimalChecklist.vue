<template>
  <!-- Grupo de checkboxes de animais (regra 1: pelo menos um) -->
  <div>
    <div
      class="animal-checks"
      :class="{ 'is-invalid': touched && !value.length }"
      role="group"
      :aria-labelledby="labelId"
      :aria-describedby="`${labelId}-erro`"
    >
      <b-form-checkbox
        v-for="animal in animals"
        :key="animal._id"
        :checked="value.includes(animal._id)"
        @change="toggle(animal._id, $event)"
      >
        {{ animal.name }}
        <small v-if="animal.family" class="text-muted">({{ animal.family }})</small>
      </b-form-checkbox>
    </div>
    <small v-if="touched && !value.length" :id="`${labelId}-erro`" class="text-danger">
      Associa pelo menos um animal.
    </small>
  </div>
</template>

<script>
export default {
  name: "AnimalChecklist",
  props: {
    value: { type: Array, required: true }, // ids selecionados (v-model)
    animals: { type: Array, required: true },
    labelId: { type: String, required: true },
    touched: { type: Boolean, default: false },
  },
  methods: {
    toggle(id, checked) {
      const ids = checked ? [...this.value, id] : this.value.filter((v) => v !== id);
      this.$emit("input", ids);
    },
  },
};
</script>
