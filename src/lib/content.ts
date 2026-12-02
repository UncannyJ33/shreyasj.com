import { getCollection } from 'astro:content';
import { topics } from '../site.config';

// Drafts are excluded everywhere in production builds.
export async function getPublishedProjects() {
  const all = await getCollection('projects', ({ data }) => !(import.meta.env.PROD && data.draft));
  // `order` entries first (ascending), then the rest by date, newest first.
  return all.sort((a, b) => {
    const ao = a.data.order;
    const bo = b.data.order;
    if (ao !== undefined && bo !== undefined) return ao - bo;
    if (ao !== undefined) return -1;
    if (bo !== undefined) return 1;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export async function getProjects() {
  return (await getPublishedProjects()).filter(({ data }) => data.kind === 'project');
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter(({ data }) => data.featured);
}

export async function getExperiments(limit?: number) {
  return (await getPublishedProjects()).filter(({ data }) => data.kind === 'experiment').slice(0, limit);
}

export async function getProjectsByTopic() {
  const all = await getPublishedProjects();
  return topics
    .map((topic) => {
      const inTopic = all.filter(({ data }) => data.topic === topic);
      return {
        topic,
        projects: inTopic.filter(({ data }) => data.kind === 'project'),
        experiments: inTopic.filter(({ data }) => data.kind === 'experiment'),
      };
    })
    .filter(({ projects, experiments }) => projects.length + experiments.length > 0);
}

export async function getPosts(limit?: number) {
  const posts = await getCollection('writing');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()).slice(0, limit);
}

// UTC so the date does not depend on the build machine's timezone.
export const fullDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const year = (date: Date) => String(date.getUTCFullYear());

// Meta line on cards: status first when set, then topic, then year.
export const cardMeta = (data: { status?: string; topic: string; date: Date }) =>
  [data.status && 'In progress', data.topic, year(data.date)].filter(Boolean).join(', ');
