import { Author, CategoryDefinition, Post } from '../models/blog';
import { getCategoriesWithCounts, getUniqueAuthors } from './blog-data';

describe('blog data helpers', () => {
  it('derives category counts from posts and includes empty categories', () => {
    const categories: CategoryDefinition[] = [
      { name: 'Portrait', icon: 'fa-user' },
      { name: 'Landscape', icon: 'fa-mountain' },
    ];
    const posts: Pick<Post, 'category'>[] = [
      { category: 'Portrait' },
      { category: 'Portrait' },
    ];

    expect(getCategoriesWithCounts(posts, categories)).toEqual([
      { name: 'Portrait', icon: 'fa-user', count: 2 },
      { name: 'Landscape', icon: 'fa-mountain', count: 0 },
    ]);
  });

  it('returns each author once in first-seen order', () => {
    const firstAuthor: Author = { name: 'A. Writer', avatar: 'first.jpg', role: 'Writer' };
    const duplicateAuthor: Author = { name: 'A. Writer', avatar: 'second.jpg', role: 'Editor' };
    const secondAuthor: Author = { name: 'B. Writer', avatar: 'third.jpg', role: 'Writer' };
    const posts: Pick<Post, 'author'>[] = [
      { author: firstAuthor },
      { author: duplicateAuthor },
      { author: secondAuthor },
    ];

    expect(getUniqueAuthors(posts)).toEqual([firstAuthor, secondAuthor]);
  });
});
