// The map of related lessons: what the block at the foot of a page may show.
import { describe, expect, it } from 'vitest';
import { allResults, backtestPath } from './backtests/load';
import { ENGINE_GUIDES, LISTED_ON_PAGE, MAX_RELATED, RELATED, relatedLessonSlugs, relatedSlugs } from './related';

describe('related lessons', () => {
  it('shows three at most', () => {
    expect(MAX_RELATED).toBe(3);
  });

  it('keeps every key a page path and every slug a slug, with no slug twice in a list', () => {
    for (const [path, slugs] of Object.entries(RELATED)) {
      expect(path).toMatch(/^\/([a-z0-9-]+\/)+$/);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it('has an entry for every published backtest', () => {
    for (const result of allResults) expect(RELATED[backtestPath(result.slug)]?.length).toBeGreaterThan(0);
  });

  it('leaves out what a page lists itself', () => {
    expect(LISTED_ON_PAGE['/bot/']).toBe(ENGINE_GUIDES);
    for (const slug of ENGINE_GUIDES) {
      expect(RELATED['/bot/']).toContain(slug);
      expect(relatedSlugs('/bot/')).not.toContain(slug);
    }
    // a page without such a section gets its list as it is
    expect(relatedSlugs('/backtests/')).toEqual(RELATED['/backtests/']);
    expect(relatedSlugs('/no-such-page/')).toEqual([]);
  });

  it('gives an article its closest lessons and leaves no lesson unlinked', () => {
    const lessons = [
      { slug: 'a', tags: ['backtest', 'grid'] },
      { slug: 'b', tags: ['backtest', 'ICT'] },
      { slug: 'c', tags: ['backtest', 'ict', 'fvg'] },
      { slug: 'd', tags: ['backtest', 'FVG'] },
      { slug: 'e', tags: ['fees'] },
      { slug: 'f', tags: ['backtest', 'grid'] },
    ];
    // rare shared words win over the one every lesson has; they compare without case
    expect(relatedLessonSlugs('c', lessons).slice(0, 2).sort()).toEqual(['b', 'd']);
    expect(relatedLessonSlugs('a', lessons)[0]).toBe('f');
    // words inside a tag count, and a plural meets its singular
    const zones = [
      { slug: 'k', tags: ['ICT kill zones'] },
      { slug: 'm', tags: ['other'] },
      { slug: 's', tags: ['kill zone'] },
    ];
    expect(relatedLessonSlugs('k', zones)[0]).toBe('s');
    // nothing shared: the same category first, then the lessons that follow
    const plain = [
      { slug: 'p', tags: [], category: 'x' },
      { slug: 'q', tags: [], category: 'y' },
      { slug: 'r', tags: [], category: 'y' },
      { slug: 't', tags: [], category: 'x' },
    ];
    expect(relatedLessonSlugs('p', plain)).toEqual(['t', 'q', 'r']);
    const linked = new Set<string>();
    for (const { slug } of lessons) {
      const shown = relatedLessonSlugs(slug, lessons);
      expect(shown).toHaveLength(MAX_RELATED);
      expect(shown).not.toContain(slug);
      expect(new Set(shown).size).toBe(shown.length);
      for (const s of shown) linked.add(s);
    }
    // 'e' shares no tag with anything and is still linked, by the lesson before it
    expect([...linked].sort()).toEqual(lessons.map((l) => l.slug));
    expect(relatedLessonSlugs('zzz', lessons)).toEqual([]);
    expect(relatedLessonSlugs('a', [lessons[0]])).toEqual([]);
  });

  it('lists the engine lessons on /bot/', () => {
    for (const slug of [
      'bybit-api-python',
      'bybit-testnet',
      'build-a-trading-bot-python',
      'how-to-backtest-a-trading-strategy',
      'grid-trading-bot',
      'max-drawdown',
      'seven-trading-strategies-none-passed',
    ]) {
      expect(ENGINE_GUIDES).toContain(slug);
    }
  });
});
