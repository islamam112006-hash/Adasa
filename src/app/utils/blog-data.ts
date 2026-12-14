import { Author, Category, CategoryDefinition, Post } from '../models/blog';

export function getUniqueAuthors(posts: readonly Pick<Post, 'author'>[]): Author[] {
  const authorsByName = new Map<string, Author>();

  for (const { author } of posts) {
    if (!authorsByName.has(author.name)) {
      authorsByName.set(author.name, author);
    }
  }

  return [...authorsByName.values()];
}

export function getCategoriesWithCounts(
  posts: readonly Pick<Post, 'category'>[],
  categories: readonly CategoryDefinition[],
): Category[] {
  const countsByCategory = new Map<string, number>();

  for (const { category } of posts) {
    countsByCategory.set(category, (countsByCategory.get(category) ?? 0) + 1);
  }

  return categories.map((category) => ({
    ...category,
    count: countsByCategory.get(category.name) ?? 0,
  }));
}
