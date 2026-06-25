<script setup lang="ts">
import { RouterLink } from 'vue-router';

import type { Group } from '../api/client';

const { group } = defineProps<{ group: Group }>()
</script>

<template>
  <RouterLink :to="`/groups/${group.id}`" class="group-card">
    <h2>{{ group.name }}</h2>
    <p>{{ group.description }}</p>
  </RouterLink>
</template>

<style scoped>
.group-card {
  display: block;
  padding: 24px;
  border: 1px solid #000;
  text-decoration: none;
  color: inherit;
  text-align: left;
  background: #fff;
}

.group-card:hover {
  background: #f0f0f0;
}

h2 {
  margin: 0 0 8px;
}

p {
  font-size: 15px;
  line-height: 1.6;
}
</style>
