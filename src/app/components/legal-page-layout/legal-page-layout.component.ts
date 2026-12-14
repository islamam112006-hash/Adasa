import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-legal-page-layout',
  imports: [RouterLink],
  templateUrl: './legal-page-layout.component.html',
})
export class LegalPageLayoutComponent {
  readonly pageTitle = input.required<string>();
  readonly updatedOn = input.required<string>();
}
