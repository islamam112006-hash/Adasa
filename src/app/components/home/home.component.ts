import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';
import { PostCardComponent } from '../posts-cards/components/post-card/post-card.component';
import { PostBylineComponent } from '../post-byline/post-byline.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, PostCardComponent, PostBylineComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly blogContent = inject(BlogContentService);
  private readonly posts = this.blogContent.posts;

  public readonly featuredPosts = this.blogContent.featuredPosts.slice(0, 3);
  public readonly categories = this.blogContent.categories;
  public readonly recentPosts = this.posts.slice(0, 3);
  public readonly articleCount = this.blogContent.articleCount;
  public readonly authorCount = this.blogContent.authors.length;
  public readonly siteInfo = this.blogContent.siteInfo;
}
