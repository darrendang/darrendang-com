import type { MetadataRoute } from 'next';
import { ideas } from '@/content/seed';

export const dynamic = 'force-static';

const indexableIdeaSlugs = new Set([
  'generative-dialogue',
  'living-legacy',
  'wisdom-has-no-rank',
  'collect-dots-connect-dots-create-something-new',
  'automate-the-repetition-preserve-human-judgment',
  'make-knowledge-travel',
  'have-a-north-star',
  'leadership-is-not-indispensability',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://darrendang.com';
  const routes = [
    '',
    '/the-way/',
    '/use-the-way/',
    '/the-way/constitution/',
    '/the-way/music/',
    '/explore/',
    '/your-way/',
    '/the-way-forward/',
    '/letters/',
    '/letters/why-these-letters/',
    '/letters/the-way-is-not-my-way/',
    '/letters/know-where-you-came-from-then-keep-going/',
    '/the-way-forward/prologue/',
    '/letters/bo-oi/',
    '/letters/me-oi/',
    '/letters/bo-me/',
    '/letters/the-way-was-us/',
    '/letters/to-nathan-the-way-you-see/',
    '/letters/the-watch-goes-on/',
    '/books/',
    '/buy/',
    '/ideas/',
    '/genome/',
    '/dots/',
    '/papers/',
    '/papers/leadership-as-an-anchor-amid-change/',
    '/papers/critical-thinking-is-king/',
    '/papers/building-human-capacity/',
    '/papers/staying-in-sync/',
    '/papers/building-agency-before-agents/',
    '/papers/from-ai-experiments-to-institutional-capability/',
    '/the-way-in-motion/',
    '/speaking/',
    '/shared-wisdom/',
    '/contribute/',
    '/books/for-those-who-come-after-us/',
    '/books/for-those-who-come-after-us/prologue/',
    '/books/for-those-who-come-after-us/connect-the-dots/',
    '/books/for-those-who-come-after-us/integrity-when-it-costs-something/',
    '/books/for-those-who-come-after-us/chapter-29-excerpt/',
    '/books/wisdom-has-no-rank/',
    '/books/wisdom-has-no-rank/prologue-excerpt/',
    '/books/wisdom-has-no-rank/person-i-developed/',
    '/books/wisdom-has-no-rank/the-word-english-could-not-hold/',
    '/books/dots/',
    '/books/dots/the-idea-that-did-not-belong/',
    '/books/dots/who-has-no-choice-but-to-be-good-at-this/',
    '/books/dots/what-did-reality-actually-say/',
    '/books/the-making-of-the-way/',
    '/about/',
    '/connect/',
    '/independence/',
    '/privacy/',
    '/accessibility/',
  ];

  return [
    ...routes.map((path) => ({ url: base + path })),
    ...ideas
      .filter((idea) => indexableIdeaSlugs.has(idea.slug))
      .map((idea) => ({
        url: `${base}/ideas/${idea.slug}/`,
      })),
  ];
}
