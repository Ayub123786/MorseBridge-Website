import { useCachedFeed } from './useCachedFeed';

const FALLBACK_PARTNERS = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name: `Client ${i + 1}`,
  logo: `/assets/logos/${i + 1}.png`,
}));

export function usePartners() {
  const { data: partners, loading, error } = useCachedFeed(
    'mb_cache_partners_v1',
    '/api/partners',
    FALLBACK_PARTNERS
  );

  return { partners, loading, error };
}
