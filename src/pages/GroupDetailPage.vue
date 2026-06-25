<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

import UserCard from '../components/UserCard.vue';
import { useGroups } from '../composables/useGroups';
import { useUsers } from '../composables/useUsers';

const route = useRoute();
const groupId = route.params['id'] as string;

const { groups } = useGroups();
const { users } = useUsers();

const group = computed(() => groups.value.find((g) => g.id === groupId));
const memberIds = computed(
  () => new Set(group.value?.members.map((m) => m.id) ?? []),
);
const members = computed(() =>
  users.value.filter((u) => memberIds.value.has(u.id)),
);
</script>

<template>
  <div class="page">
    <h1>{{ group?.name }}</h1>
    <RouterLink to="/" class="back-link">← グループ一覧へ</RouterLink>
    <div class="user-list">
      <UserCard v-for="member in members" :key="member.id" :user="member" />
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 0 32px;
  text-align: left;
}

.back-link {
  display: inline-block;
  color: #000;
  text-decoration: none;
  font-size: 15px;
}

.back-link:hover {
  text-decoration: underline;
}

.user-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
