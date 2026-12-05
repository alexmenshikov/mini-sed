<script setup lang="ts">
const route = useRoute();
const id = Number(route.params.id);
</script>

<template>
  Документ № {{ Number.isInteger(id) && id > 0 ? id : 'Некорректный номер' }}
</template>

<style scoped>

</style>