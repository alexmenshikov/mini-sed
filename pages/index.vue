<script setup lang="ts">
import type {Doc, Status} from "~/types/doc";

const { data: serverDocs, pending, error } = await useFetch<Doc[]>('/api/docs');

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

  <span v-if="pending">Загрузка...</span>
  <span v-else-if="error">Ошибка: {{error}}</span>
  <ul v-else-if="serverDocs?.length">
    <li v-for="doc in serverDocs" :key="doc.id">
      {{ doc.title }} | {{ doc.status }}
    </li>
  </ul>
  <span v-else>Документов нет</span>
</template>

<style scoped>

</style>