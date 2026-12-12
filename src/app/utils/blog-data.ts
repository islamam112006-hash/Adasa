import { Author, Post } from '../models/blog';

export function getUniqueAuthors(posts: readonly Post[]): Author[] {
  const authorsByName = new Map<string, Author>();

  // Each post embeds its own author object, so deduplicate by name rather than object identity.
  for (const { author } of posts) {
    if (!authorsByName.has(author.name)) {
      authorsByName.set(author.name, author);
    }
  }

  return [...authorsByName.values()];
}
