import createClient from 'openapi-fetch';

import type { components, paths } from './schema';

export type Group = components['schemas']['Group'];
export type GroupMember = components['schemas']['GroupMember'];
export type User = components['schemas']['User'];

const client = createClient<paths>({ baseUrl: '/' });

export default client;
