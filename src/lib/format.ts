import { getCollection } from 'astro:content';

// Dates in front matter have no time, so format them in UTC to avoid an off-by-one day.
export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function getSortedNotes() {
  const notes = await getCollection('notes');
  return notes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
