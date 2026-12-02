import type { CollectionEntry } from 'astro:content';

type Section = 'projects' | 'blog';
export type ReviewEntry<C extends Section> = Pick<CollectionEntry<C>, 'id' | 'data'> & {
  preview: { html: string; headings: { depth: number; slug: string; text: string }[] };
};

export async function loadReview<C extends Section>(_collection: C): Promise<ReviewEntry<C>[]> {
  return [];
}
