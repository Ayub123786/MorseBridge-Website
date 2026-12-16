import { useCachedFeed } from './useCachedFeed';

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    title: 'Startup Voices from MorseBridge | Real Reactions',
    youtubeUrl: 'https://www.youtube.com/shorts/Cgl0gJpd268',
    videoId: 'Cgl0gJpd268',
    tag: 'FOUNDER VOICES',
    category: 'Founders',
    speaker: 'Elena & Cohort Founders',
  },
  {
    id: 2,
    title: 'Mo Khaldi on Why Every Founder Should Join the Bootcamp',
    youtubeUrl: 'https://www.youtube.com/shorts/TAGRO208seA',
    videoId: 'TAGRO208seA',
    tag: 'BOOTCAMP ADVICE',
    category: 'Bootcamp',
    speaker: 'Mo Khaldi',
  },
  {
    id: 3,
    title: 'Inside the Global Fundraising Bootcamp | Founder Journey',
    youtubeUrl: 'https://www.youtube.com/shorts/gIw3kw30wgc',
    videoId: 'gIw3kw30wgc',
    tag: 'FOUNDER JOURNEY',
    category: 'Founders',
    speaker: 'Bootcamp Alumni',
  },
  {
    id: 4,
    title: 'MyGatePass Founder on Scaling in UAE & Bootcamp Experience',
    youtubeUrl: 'https://www.youtube.com/shorts/dLgAo8CekmE',
    videoId: 'dLgAo8CekmE',
    tag: 'UAE SCALING',
    category: 'Founders',
    speaker: 'MyGatePass Founder',
  },
  {
    id: 5,
    title: 'Pitch Fast, Negotiate Smart | Startup Demo Day Reactions',
    youtubeUrl: 'https://www.youtube.com/shorts/PNKRx4EwrBk',
    videoId: 'PNKRx4EwrBk',
    tag: 'DEMO DAY',
    category: 'Investors',
    speaker: 'Demo Day Judges',
  },
  {
    id: 6,
    title: 'How Startups Can Fix Pitch Decks, Numbers & GTM',
    youtubeUrl: 'https://www.youtube.com/shorts/2200y9BUmac',
    videoId: '2200y9BUmac',
    tag: 'PITCH & GTM',
    category: 'Bootcamp',
    speaker: 'Venture Advisors',
  },
  {
    id: 7,
    title: 'Fundraise Ready: Legal Masterclass with Top GCC Counsel',
    youtubeUrl: 'https://www.youtube.com/shorts/OXquRPVm_7E',
    videoId: 'OXquRPVm_7E',
    tag: 'LEGAL MASTERCLASS',
    category: 'Investors',
    speaker: 'Top GCC Counsel',
  },
  {
    id: 8,
    title: 'Inside the B2B SaaS Sales Workshop & GTM Strategy',
    youtubeUrl: 'https://www.youtube.com/shorts/ZzAFGdNmXsI',
    videoId: 'ZzAFGdNmXsI',
    tag: 'B2B SAAS',
    category: 'Founders',
    speaker: 'Enterprise Builders',
  },
];

const DEFAULT_METADATA = {
  1: { tag: 'FOUNDER VOICES', category: 'Founders', speaker: 'Elena & Cohort Founders' },
  2: { tag: 'BOOTCAMP ADVICE', category: 'Bootcamp', speaker: 'Mo Khaldi' },
  3: { tag: 'FOUNDER JOURNEY', category: 'Founders', speaker: 'Bootcamp Alumni' },
  4: { tag: 'UAE SCALING', category: 'Founders', speaker: 'MyGatePass Founder' },
  5: { tag: 'DEMO DAY', category: 'Investors', speaker: 'Demo Day Judges' },
  6: { tag: 'PITCH & GTM', category: 'Bootcamp', speaker: 'Venture Advisors' },
  7: { tag: 'LEGAL MASTERCLASS', category: 'Investors', speaker: 'Top GCC Counsel' },
  8: { tag: 'B2B SAAS', category: 'Founders', speaker: 'Enterprise Builders' },
};

const enrichTestimonials = (data) =>
  data.map((item, idx) => {
    const meta = DEFAULT_METADATA[item.id] || DEFAULT_METADATA[(idx % 8) + 1] || {};
    return {
      ...item,
      tag: item.tag || meta.tag || 'COMMUNITY VOICE',
      category: item.category || meta.category || 'Founders',
      speaker: item.speaker || meta.speaker || 'Founder & Investor',
    };
  });

export function useTestimonials() {
  const { data: testimonials, loading, error } = useCachedFeed(
    'mb_cache_testimonials_v1',
    '/api/testimonials',
    FALLBACK_TESTIMONIALS,
    enrichTestimonials
  );

  return { testimonials, loading, error };
}
