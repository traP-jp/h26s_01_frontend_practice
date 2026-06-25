<script setup lang="ts">
import GroupCard from '../components/GroupCard.vue';
import { useGroups } from '../composables/useGroups';

const { groups } = useGroups();
</script>

<template>
  <div class="page">
    <h1>グループ一覧</h1>
    <div class="group-list">
      <GroupCard v-for="group in groups" :key="group.id" :group="group" /> 
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 0 32px;
  text-align: left;
}

.group-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
</style>
