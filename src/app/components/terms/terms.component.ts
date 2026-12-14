import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-terms',
  imports: [RouterLink],
  templateUrl: './terms.component.html',
  styleUrl: './terms.component.css',
})
export class TermsComponent {
  public readonly siteInfo = inject(BlogContentService).siteInfo;
}
