// Which lessons a tool, data, daily or backtest page links to.
// Key: locale-less page path. Value: article slugs, most relevant first.
// A slug that has no article in the page's locale is skipped, so one map
// serves every locale. An article that is not released yet (dated after the
// build day) does not exist for this purpose either, so a slug can be listed
// here before its article goes live.
export const RELATED: Record<string, string[]> = {
  '/tools/liquidation-price-calculator/': ['what-is-liquidation', 'what-is-funding-rate', 'grid-trading-bot'],
  '/tools/leverage-calculator/': ['what-is-liquidation', 'grid-trading-bot', 'what-is-funding-rate'],
  '/tools/position-size-calculator/': ['what-is-liquidation', 'pairs-trading', 'max-drawdown'],
  '/tools/drawdown-calculator/': ['max-drawdown', 'monte-carlo-simulation-trading', 'what-is-liquidation'],
  '/tools/risk-of-ruin-calculator/': ['monte-carlo-simulation-trading', 'max-drawdown', 'how-to-backtest-a-trading-strategy', 'what-is-liquidation'],
  '/tools/risk-reward-calculator/': ['order-block', 'what-is-liquidation', 'market-structure-shift'],
  '/tools/kelly-criterion-calculator/': ['max-drawdown', 'how-to-backtest-a-trading-strategy', 'what-is-liquidation'],
  '/tools/dca-calculator/': ['dca-bot', 'what-is-liquidation', 'grid-trading-bot'],
  '/tools/crypto-profit-calculator/': ['what-is-funding-rate', 'what-is-liquidation', 'paper-trading-crypto'],
  '/tools/sharpe-ratio-calculator/': ['how-to-backtest-a-trading-strategy', 'walk-forward-analysis', 'max-drawdown'],
  '/data/liquidation/': ['what-is-liquidation', 'liquidity-sweep', 'what-is-funding-rate'],
  '/data/funding-rate/': ['what-is-funding-rate', 'grid-trading-bot', 'bybit-api-python', 'pairs-trading'],
  '/data/open-interest/': ['what-is-funding-rate', 'what-is-liquidation', 'mean-reversion-strategy'],
  '/data/long-short-ratio/': ['what-is-funding-rate', 'what-is-liquidation', 'mean-reversion-strategy'],
  '/daily/btc/': ['what-is-liquidation', 'what-is-funding-rate', 'ict-kill-zones'],
  '/daily/eth/': ['what-is-liquidation', 'what-is-funding-rate', 'pairs-trading'],
  '/daily/sol/': ['what-is-liquidation', 'what-is-funding-rate', 'pairs-trading'],
  '/backtests/': ['seven-trading-strategies-none-passed', 'how-to-backtest-a-trading-strategy', 'walk-forward-analysis', 'max-drawdown', 'ict-trading'],
  '/backtests/fvg-btcusdt/': ['fair-value-gap', 'inverse-fair-value-gap', 'silver-bullet-strategy', 'ict-trading', 'how-to-backtest-a-trading-strategy'],
  '/backtests/grid-btcusdt/': ['grid-trading-bot', 'dca-bot', '3commas-alternative', 'how-to-backtest-a-trading-strategy'],
  '/backtests/liquidity-sweep-btcusdt/': ['liquidity-sweep', 'judas-swing', 'ict-kill-zones', 'ict-trading', 'fair-value-gap'],
  '/backtests/ma-cross-btcusdt/': ['walk-forward-analysis', 'mean-reversion-strategy', 'monte-carlo-simulation-trading', 'how-to-backtest-a-trading-strategy', 'max-drawdown'],
  '/backtests/order-block-btcusdt/': ['order-block', 'breaker-block', 'ict-trading'],
  '/backtests/break-of-structure-btcusdt/': ['break-of-structure', 'market-structure-shift', 'ict-trading'],
  '/backtests/breaker-block-btcusdt/': ['breaker-block', 'order-block', 'ict-trading'],
  // /bot/ lists the engine lessons in a section of its own (ENGINE_GUIDES and
  // LISTED_ON_PAGE below). They are repeated here because the home page reads
  // this map the other way round, to say which pages go with a lesson.
  '/bot/': [
    'bybit-api-python',
    'bybit-testnet',
    'build-a-trading-bot-python',
    'how-to-backtest-a-trading-strategy',
    'grid-trading-bot',
    'max-drawdown',
    'paper-trading-crypto',
    '3commas-alternative',
    'seven-trading-strategies-none-passed',
    'fair-value-gap',
  ],
};

/**
 * The lessons built on the open-source engine, in reading order: backtesting
 * first, then the grid, then the exchange API and its testnet, then a bot of
 * your own. /bot/ lists the ones that exist in the page's locale under
 * "Guides that use this engine"; the same skipping rule as RELATED applies.
 */
export const ENGINE_GUIDES: string[] = [
  'how-to-backtest-a-trading-strategy',
  'max-drawdown',
  'grid-trading-bot',
  'bybit-api-python',
  'bybit-testnet',
  'build-a-trading-bot-python',
  'paper-trading-crypto',
  '3commas-alternative',
  'seven-trading-strategies-none-passed',
];

/** A page shows at most this many related lessons: the first ones of its list that exist in its locale. */
export const MAX_RELATED = 3;

/**
 * Lessons a page already lists in a section of its own. The related-lessons
 * block at the foot of that page leaves them out, so no card appears twice.
 */
export const LISTED_ON_PAGE: Record<string, string[]> = {
  '/bot/': ENGINE_GUIDES,
};

/**
 * The lessons shown at the foot of an article: the two that share the most
 * with it, then the next lesson in alphabetical order.
 *
 * "Share" counts the words their tags have in common, a rare word for more
 * than a common one (a word on n lessons is worth 1/n), so "BTCUSDT" or
 * "backtest" alone decide nothing. Equal scores go to the same category
 * first, then to the lessons that follow in alphabetical order.
 * The third slot walks the alphabet in a ring: every lesson is the next one
 * of exactly one other lesson, so no lesson is left without a link to it,
 * however its tags fall. `lessons` are the lessons of one locale.
 */
const GENERIC = ['crypto', 'trading'];

export function relatedLessonSlugs(
  slug: string,
  lessons: Array<{ slug: string; tags: string[]; category?: string }>,
): string[] {
  const self = lessons.find((lesson) => lesson.slug === slug);
  const others = lessons.filter((lesson) => lesson.slug !== slug).sort((a, b) => a.slug.localeCompare(b.slug));
  if (!self || others.length === 0) return [];
  // ponytail: words are split on spaces and a plural "s" is dropped ("kill
  // zones" meets "kill zone"); a real stemmer if the tags ever need more.
  // Latin words under three letters ("of", "a") are left out, and so are the
  // words in GENERIC, which say nothing about what a lesson is about.
  const words = (lesson: { tags: string[] }) =>
    new Set(
      lesson.tags
        .flatMap((tag) => tag.toLowerCase().split(/\s+/))
        .map((word) => (word.length > 3 && word.endsWith('s') ? word.slice(0, -1) : word))
        .filter((word) => (word.length > 2 || /[^\x00-\x7f]/.test(word)) && !GENERIC.includes(word)),
    );
  const count = new Map<string, number>();
  for (const lesson of lessons) for (const word of words(lesson)) count.set(word, (count.get(word) ?? 0) + 1);
  const own = words(self);
  const score = (lesson: { tags: string[] }) =>
    [...words(lesson)].reduce((sum, word) => (own.has(word) ? sum + 1 / (count.get(word) as number) : sum), 0);
  const sameCategory = (lesson: { category?: string }) =>
    lesson.category !== undefined && lesson.category === self.category ? 1 : 0;
  // The ring: the lessons after this one in alphabetical order, then the ones before it.
  const ring = [...others.filter((lesson) => lesson.slug > slug), ...others.filter((lesson) => lesson.slug < slug)];
  // Array.sort is stable: what is still equal stays in ring order.
  const closest = [...ring]
    .sort((a, b) => score(b) - score(a) || sameCategory(b) - sameCategory(a))
    .slice(0, MAX_RELATED - 1)
    .map((lesson) => lesson.slug);
  // The ring neighbour always gets a card: as one of the closest, or in the third slot.
  const third = ring.find((lesson) => !closest.includes(lesson.slug));
  return [...closest, ...(third ? [third.slug] : [])].slice(0, MAX_RELATED);
}

/**
 * The slugs the related-lessons block of a page may show, in order. The
 * caller drops the ones that have no article in the page's locale and keeps
 * the first MAX_RELATED.
 */
export function relatedSlugs(path: string): string[] {
  const own = LISTED_ON_PAGE[path] ?? [];
  return (RELATED[path] ?? []).filter((slug) => !own.includes(slug));
}
