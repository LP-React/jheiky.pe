<script setup lang="ts">
import { computed, ref } from 'vue';

interface Material {
  name: string;
  category: string;
}

const props = defineProps<{ materials: Material[] }>();
const selectedCategory = ref('');
const categories = computed(() => [...new Set(props.materials.map(({ category }) => category))]);
const visibleMaterials = computed(() => {
  if (!selectedCategory.value) return props.materials;
  return props.materials.filter(({ category }) => category === selectedCategory.value);
});
</script>

<template>
  <label class="category-filter">
    Categoría
    <select v-model="selectedCategory">
      <option value="">Todas</option>
      <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
    </select>
  </label>
  <ul class="card-grid material-list" aria-live="polite">
    <li v-for="material in visibleMaterials" :key="material.name" class="card">
      <h2>{{ material.name }}</h2>
      <p>{{ material.category }}</p>
    </li>
  </ul>
</template>
