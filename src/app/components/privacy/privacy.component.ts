import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.css',
})
export class PrivacyComponent {
  public readonly siteInfo = inject(BlogContentService).siteInfo;
}
