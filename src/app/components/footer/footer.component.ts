import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  private readonly blogContent = inject(BlogContentService);

  public readonly categories = this.blogContent.categories;
  public readonly siteInfo = this.blogContent.siteInfo;
}
