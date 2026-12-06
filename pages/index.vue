<script setup lang="ts">
const store = useDocsStore();
</script>

<template>
<h2>Заголовок</h2>
  <NuxtLink to="/docs/1">Открыть документ</NuxtLink>
  <DocForm />

  <ul v-if="store.items.length > 0">
    <li v-for="doc in store.items" :key="doc.id">
      {{ doc.title }} | {{ doc.status }} <button @click="store.setStatus(doc.id, 'review')">На проверку</button>
    </li>
  </ul>
  <span v-else>Документов пока нет</span>
</template>

<style scoped>

</style>