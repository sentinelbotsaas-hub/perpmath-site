// /llms.txt: a plain-text list of what the site holds, for language-model
// crawlers. English only; lessons follow the same release rule as the pages
// (an article dated after the build day is not listed).
import type { APIRoute } from 'astro';
import { SITE, localePath } from '../i18n/config';
import { articlePath, getArticlesFor } from '../lib/articles';
import { allResults, backtestPath } from '../lib/backtests/load';
import { getTools } from '../lib/tools';

export const GET: APIRoute = async () => {
  const url = (path: string) => SITE + localePath('en', path);
  const tools = getTools('en').filter((tool) => tool.href);
  const lessons = await getArticlesFor('en');
  const lines = [
    '# perpmath',
    '',
    '> Free calculators, daily Bybit market data and reproducible backtests for crypto perpetual futures. Every backtest is published whether the strategy made or lost money. Nothing here is a recommendation to trade.',
    '',
    'Also in Traditional Chinese (/zh-hant/) and Simplified Chinese (/zh-hans/). The backtest engine is open source: https://github.com/sentinelbotsaas-hub/perpmath',
    '',
    '## Calculators',
    ...tools.map((tool) => `- [${tool.name}](${url(tool.path)}): ${tool.question}`),
    '',
    '## Market data (Bybit, updated daily)',
    `- [Daily reports](${url('/daily/')})`,
    `- [Funding rate](${url('/data/funding-rate/')})`,
    `- [Open interest](${url('/data/open-interest/')})`,
    `- [Long/short ratio](${url('/data/long-short-ratio/')})`,
    `- [Liquidation map](${url('/data/liquidation/')})`,
    '',
    '## Backtests',
    `- [All results](${url('/backtests/')})`,
    ...allResults.map((result) => `- [${result.slug}](${url(backtestPath(result.slug))})`),
    `- [The open-source engine and testnet bot](${url('/bot/')})`,
    '',
    '## Lessons',
    ...lessons.map(({ entry }) => `- [${entry.data.title}](${url(articlePath(entry.data.slug))}): ${entry.data.description}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
