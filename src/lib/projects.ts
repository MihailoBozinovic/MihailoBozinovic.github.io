import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/site';

export interface Project {
  slug: string;
  entry: CollectionEntry<'projects'>;
  data: CollectionEntry<'projects'>['data'];
  /** true when the Markdown file has a body, i.e. a case-study page exists */
  study: boolean;
}

export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (e) => e.id.startsWith(`${lang}/`));
  return all
    .map((entry) => ({
      slug: entry.id.slice(lang.length + 1),
      entry,
      data: entry.data,
      study: Boolean(entry.body && entry.body.trim()),
    }))
    .sort((a, b) => a.data.order - b.data.order);
}
