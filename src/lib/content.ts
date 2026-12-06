import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getOutside() {
  const items = await getCollection('outside');
  return items.sort((a, b) => a.data.order - b.data.order);
}
