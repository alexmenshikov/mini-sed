<script setup lang="ts">
const route = useRoute();
// const id = {
//   value: Number(route.params.id),
//   status: !!Number(route.params.id),
// };

const id = Number(route.params.id);
</script>

<template>
<!--  Документ № {{ id.status ? id.value : 'Некорректный номер'}}-->
  Документ № {{ Number.isNaN(id) ? 'Некорректный номер' : id }}
</template>

<style scoped>

</style>