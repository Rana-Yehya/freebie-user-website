import { cache } from 'react';
import { catalog } from './neon-query';
import type { Catalog } from './types';
const unavailable: Catalog = { mode: 'unavailable', products: [], categories: [], occasions: [] };
/** Server-only database access, memoized per React render/request. No mock fallback. */
export const getCatalog = cache(async (): Promise<Catalog> => {
  const response = await catalog(new Request('https://freebie.local/api/catalog'), process.env.DATABASE_URL);
  if (!response.ok) return unavailable;
  const data = await response.json() as Catalog;
  return data.mode === 'live' ? data : unavailable;
});
export const getProduct = cache(async (id: string) => (await getCatalog()).products.find(p => p.id === id));
