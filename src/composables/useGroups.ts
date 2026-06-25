import { onMounted, ref } from 'vue';

import client, { type Group } from '../api/client';

export function useGroups() {
  const groups = ref<Group[]>([]);

  onMounted(async () => {
    const { data } = await client.GET('/api/groups.json');
    if (data) groups.value = data;
  });

  return { groups };
}
