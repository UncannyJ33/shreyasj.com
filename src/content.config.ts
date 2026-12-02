import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { XMLParser } from 'fast-xml-parser';
import { site, topics } from './site.config';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema:
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      kind: z.enum(['project', 'experiment']),
      topic: z.enum(topics),
      tags: z.array(z.string()),
      tech: z.array(z.string()),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      status: z.literal('in-progress').optional(),
      github: z.url().optional(),
      demo: z.url().optional(),
      order: z.number().optional(),
      plate: z.object({
        kind: z.enum(['bars', 'units']),
        values: z.array(z.number()).min(2).max(16),
        caption: z.string().min(1),
        highlight: z.number().int().min(0).optional(),
      }),
    }).superRefine((data, ctx) => {
      const { kind, values, highlight } = data.plate;
      const bad = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: ['plate', path], message });
      if (kind === 'units') {
        // units is "n of m": [filled, total].
        const [filled, total] = values;
        if (values.length !== 2 || !values.every((v) => Number.isInteger(v) && v >= 0)) {
          bad('values', 'a units plate takes exactly two non-negative integers: [filled, total]');
        } else if (total < 1 || filled > total) {
          bad('values', `a units plate needs total >= 1 and filled <= total, got [${filled}, ${total}]`);
        }
        if (highlight !== undefined) bad('highlight', 'a units plate has no highlight');
        return;
      }
      if (values.every((v) => v === 0)) bad('values', 'plate values cannot all be zero');
      // The experiment plate is square with 8 columns, so it holds at most 8 bars.
      if (data.kind === 'experiment' && values.length > 8) bad('values', 'an experiment plate holds at most 8 values');
      if (highlight !== undefined && (highlight >= values.length || values[highlight] === 0)) {
        bad('highlight', 'highlight must be an index of a non-zero value');
      }
    }),
});

const postSchema = z.object({
  title: z.string().min(1),
  url: z.url(),
  date: z.coerce.date(),
});

const FEED_TIMEOUT_MS = 15_000;

async function fetchFeedItems(feedUrl: string): Promise<Record<string, unknown>[]> {
  let res: Response;
  try {
    res = await fetch(feedUrl, { signal: AbortSignal.timeout(FEED_TIMEOUT_MS) });
  } catch (err) {
    throw new Error(`Could not fetch the Substack feed ${feedUrl}: ${err}`, { cause: err });
  }
  if (!res.ok) throw new Error(`Substack feed ${feedUrl} returned status ${res.status}`);

  // item is always an array (a one-post feed would otherwise parse to an object);
  // parseTagValue off keeps a numeric title like "2026" a string.
  const parser = new XMLParser({ isArray: (name) => name === 'item', parseTagValue: false });
  const parsed = parser.parse(await res.text());
  const channel = parsed?.rss?.channel;
  // A 200 without rss.channel (for example an HTML challenge page) is a failure, not "zero posts".
  if (!channel) throw new Error(`Substack feed ${feedUrl} returned status ${res.status} but no rss.channel`);
  return channel.item ?? [];
}

// Stores title, url and date only, never post bodies.
// Substack RSS caps at about 20 items, so /writing will need the archive once SJ passes that.
const writingLoader: Loader = {
  name: 'substack-feed',
  async load({ store, logger, parseData }) {
    const feedUrl = site.substackFeed;
    let items: Record<string, unknown>[];
    try {
      items = await fetchFeedItems(feedUrl);
    } catch (err) {
      if (import.meta.env.DEV) {
        // Fails open only in `astro dev` so offline work is possible.
        // `astro build` and `astro check` sync in production mode and still throw.
        logger.error(String(err));
        store.clear();
        return;
      }
      throw err;
    }

    // Clear first so posts deleted from the feed do not linger in the cached data store.
    store.clear();
    if (items.length === 0) {
      logger.warn(`Substack feed ${feedUrl} parsed but has no posts; the Writing section will render nothing`);
      return;
    }
    for (const item of items) {
      const url = String(item.link ?? '');
      let id: string;
      try {
        id = new URL(url).pathname.split('/').filter(Boolean).pop() ?? url;
      } catch (err) {
        throw new Error(`Substack feed item "${String(item.title ?? '')}" has an invalid URL: ${JSON.stringify(url)}`, { cause: err });
      }
      const data = await parseData({ id, data: { title: item.title, url, date: item.pubDate } });
      store.set({ id, data });
    }
    logger.info(`Loaded ${items.length} posts from ${feedUrl}`);
  },
};

const writing = defineCollection({ loader: writingLoader, schema: postSchema });

export const collections = { projects, writing };
