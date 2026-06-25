import { createRouter, createWebHistory } from 'vue-router';

import GroupDetailPage from '../pages/GroupDetailPage.vue';
import GroupListPage from '../pages/GroupListPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: GroupListPage },
    { path: '/groups/:id', component: GroupDetailPage },
  ],
});

export default router;
