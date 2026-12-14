import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LegalPageLayoutComponent } from '../legal-page-layout/legal-page-layout.component';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink, LegalPageLayoutComponent],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.css',
})
export class PrivacyComponent {
  public readonly siteInfo = inject(BlogContentService).siteInfo;
}
