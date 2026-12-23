<script setup lang="ts">
const title = ref('')
const error = ref('');
const store = useDocsStore();

async function submit() {
  if (title.value.trim() === '') {
    error.value = 'Введите название';
    return;
  }

  store.add({
    id: Date.now(),
    title: title.value.trim(),
    status: 'draft'
  });

  await $fetch('/api/docs', {
    method: 'POST',
    body: { title: title.value.trim() },
  })
  await refreshNuxtData()

  title.value = '';
  error.value = '';
}
</script>

<template>
  <BaseInput v-model="title" />
  <button @click="submit()">Создать документ</button>
  <span v-if="error">{{ error }}</span>
  <span>{{ store.draftCount }}</span>
</template>

<style scoped>

</style>