<script setup lang="ts">
import type {Status} from "~/types/doc";

const store = useDocsStore();
const filter = ref<Status | 'all'>('all');
const filteredItems = computed(() => {
  return (filter.value === 'all') ? store.items : store.items.filter((doc) => doc.status === filter.value);
});
</script>

<template>
<h2>Заголовок</h2>
  <NuxtLink to="/docs/1">Открыть документ</NuxtLink>
  <DocForm />

  <label for="status">Статус</label>
  <select id="status" v-model="filter">
    <option value="draft">Черновик</option>
    <option value="review">На проверке</option>
    <option value="signed">Подписан</option>
    <option value="all">Все</option>
  </select>

  <ul v-if="filteredItems.length > 0">
    <li v-for="doc in filteredItems" :key="doc.id">
      {{ doc.title }} | {{ doc.status }} <button @click="store.setStatus(doc.id, 'review')">На проверку</button>
    </li>
  </ul>
  <span v-else>Документов нет</span>
</template>

<style scoped>

</style>