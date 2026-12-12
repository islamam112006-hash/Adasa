import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { BlogData, Category, Post } from '../../models/blog';
import { PostCardComponent } from '../posts-cards/components/post-card/post-card.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, PostCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly data: BlogData = blogData;
  private readonly posts: Post[] = this.data.posts;
  public readonly featuredPosts: Post[] = this.posts
    .filter((post) => post.featured)
    .slice(0, 3);
  public readonly categories: Category[] = this.data.categories;
  public readonly recentPosts: Post[] = this.posts.slice(0, 3);

  public formatDate(dateString: string | undefined): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ar-EG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }
  public getCategoryIcon(categoryName: string): string {
    switch (categoryName) {
      case 'إضاءة':
        return 'fa-sun';
      case 'بورتريه':
        return 'fa-user';
      case 'مناظر طبيعية':
        return 'fa-mountain-sun';
      case 'تقنيات':
        return 'fa-sliders';
      default:
        return 'fa-sun';
    }
  }
}
