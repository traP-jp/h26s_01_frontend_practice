import { onMounted, ref } from 'vue';

import client, { type User } from '../api/client';

export function useUsers() {
  const users = ref<User[]>([]);

  onMounted(async () => {
    const { data } = await client.GET('/api/users.json');
    if (data) users.value = data;
  });

  return { users };
}
