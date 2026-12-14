import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LegalPageLayoutComponent } from '../legal-page-layout/legal-page-layout.component';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-terms',
  imports: [RouterLink, LegalPageLayoutComponent],
  templateUrl: './terms.component.html',
  styleUrl: './terms.component.css',
})
export class TermsComponent {
  public readonly siteInfo = inject(BlogContentService).siteInfo;
}
