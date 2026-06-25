<script setup lang="ts">
import type { User } from '../api/client';

const { user } = defineProps<{ user: User }>();
</script>

<template>
  <div class="user-card">
    <img
      :src="`https://q.trap.jp/api/v3/public/icon/${user.name}`"
      :alt="user.displayName"
      class="avatar"
    />
    <p>{{ user.displayName }}</p>
  </div>
</template>

<style scoped>
.user-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 1px solid #000;
  width: 120px;
  background: #fff;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}

p {
  margin: 0;
  font-size: 14px;
  text-align: center;
}
</style>
