import { createClient } from '@sanity/client';
import { createMockAuthStore } from 'sanity';
import { apiVersion, dataset, projectId } from './project-details';

/**
 * `pnpm sanity:extract` only reads the schema from these files, but Sanity's
 * tool still asks its server who is signed in. That fails for a site without a
 * Sanity project of its own and in a fresh checkout without `.env`, so the type
 * check was red from the first commit. With `SANITY_SCHEMA_ONLY=1` nobody is
 * signed in and no server is asked. The Studio never sets this.
 */
export const schemaOnlyAuth =
  typeof process !== 'undefined' && process.env?.SANITY_SCHEMA_ONLY === '1'
    ? createMockAuthStore({
        client: createClient({ projectId, dataset, apiVersion, useCdn: false }),
        currentUser: null,
      })
    : undefined;
