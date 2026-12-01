import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { XMLParser } from 'fast-xml-parser';
import { site, topics } from './site.config';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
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
      cover: image().optional(),
      coverAlt: z.string().min(1).optional(),
      github: z.url().optional(),
      demo: z.url().optional(),
      order: z.number().optional(),
    }).superRefine((data, ctx) => {
      if (data.cover && !data.coverAlt) {
        ctx.addIssue({ code: 'custom', path: ['coverAlt'], message: 'coverAlt is required when cover is set' });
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
      if (!URL.canParse(url)) throw new Error(`Substack feed ${feedUrl} has an item without a valid link: ${JSON.stringify(item.title)}`);
      const id = new URL(url).pathname.split('/').filter(Boolean).pop() ?? url;
      const data = await parseData({ id, data: { title: item.title, url, date: item.pubDate } });
      store.set({ id, data });
    }
    logger.info(`Loaded ${items.length} posts from ${feedUrl}`);
  },
};

const writing = defineCollection({ loader: writingLoader, schema: postSchema });

export const collections = { projects, writing };
