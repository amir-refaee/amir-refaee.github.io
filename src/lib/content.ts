import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts are visible in `npm run dev` and left out of production builds. */
const isVisible = (entry: { data: { draft?: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export async function getProjects() {
  const projects = await getCollection('projects', isVisible);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getOutside() {
  const items = await getCollection('outside', isVisible);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export type Project = CollectionEntry<'projects'>;
