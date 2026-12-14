import { Injectable } from '@angular/core';
import blogData from '../../../public/assets/data/posts.json';
import { BlogData } from '../models/blog';
import { getCategoriesWithCounts, getUniqueAuthors } from '../utils/blog-data';

@Injectable({ providedIn: 'root' })
export class BlogContentService {
  private readonly data: BlogData = blogData;

  readonly posts = this.data.posts;
  readonly categories = getCategoriesWithCounts(this.posts, this.data.categories);
  readonly siteInfo = this.data.siteInfo;
  readonly authors = getUniqueAuthors(this.posts);
  readonly featuredPosts = this.posts.filter((post) => post.featured);
  readonly articleCount = this.posts.length;
  readonly categoryCount = this.categories.length;
  readonly featuredPostCount = this.featuredPosts.length;
}
