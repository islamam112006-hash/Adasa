import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Category, Post } from '../../models/blog';
import { ArabicDatePipe } from '../../pipes/arabic-date.pipe';
import { getUniqueAuthors } from '../../utils/blog-data';
import { PostCardComponent } from '../posts-cards/components/post-card/post-card.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ArabicDatePipe, PostCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly posts: Post[] = blogData.posts;
  public readonly featuredPosts: Post[] = this.posts
    .filter((post) => post.featured)
    .slice(0, 3);
  public readonly categories: Category[] = blogData.categories;
  public readonly recentPosts: Post[] = this.posts.slice(0, 3);
  public readonly articleCount = this.posts.length;
  public readonly authorCount = getUniqueAuthors(this.posts).length;

  public getIconForCategory(categoryName: string): string {
    switch (categoryName) {
      case 'إضاءة':
        return 'fa-sun';
      case 'بورتريه':
        return 'fa-user';
      case 'مناظر طبيعية':
        return 'fa-mountain-sun';
      case 'تقنيات':
        return 'fa-sliders';
      case 'معدات':
        return 'fa-camera';
      default:
        return 'fa-folder';
    }
  }
}
