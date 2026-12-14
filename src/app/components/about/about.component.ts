import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  private readonly blogContent = inject(BlogContentService);

  public readonly authors = this.blogContent.authors;
  public readonly articleCount = this.blogContent.articleCount;
  public readonly categoryCount = this.blogContent.categoryCount;
  public readonly featuredPostCount = this.blogContent.featuredPostCount;
  public readonly siteInfo = this.blogContent.siteInfo;
}
