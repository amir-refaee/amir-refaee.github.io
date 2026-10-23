import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { getNotes } from '../lib/content';

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: `${site.name} · Notes`,
    description: 'Short write-ups on papers and ideas.',
    site: context.site!,
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      link: `/notes/${note.id}/`,
    })),
  });
}
