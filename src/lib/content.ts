import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts are visible in `npm run dev` and left out of production builds. */
const isVisible = (entry: { data: { draft?: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export async function getNotes() {
  const notes = await getCollection('notes', isVisible);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects', isVisible);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getOutside() {
  const items = await getCollection('outside', isVisible);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export type Note = CollectionEntry<'notes'>;
export type Project = CollectionEntry<'projects'>;

export function formatDate(date: Date, style: 'short' | 'long' = 'short') {
  return date.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: style === 'long' ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}
