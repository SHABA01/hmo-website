// News posts from src/content/news/*.md, newest first. Drafts are left out.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'news'>['data'] & { slug: string; date: string; entry: CollectionEntry<'news'> };

export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('news', (e) => !e.data.draft);
  return entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime()) // a time (2026-10-13T14:00) orders same-day posts
    .map((e) => ({ ...e.data, slug: e.id, date: e.data.date.toISOString().slice(0, 10), entry: e }));
}
