import { Component, input } from '@angular/core';
import { Author } from '../../models/blog';
import { ArabicDatePipe } from '../../pipes/arabic-date.pipe';

@Component({
  selector: 'app-post-byline',
  imports: [ArabicDatePipe],
  templateUrl: './post-byline.component.html',
})
export class PostBylineComponent {
  readonly author = input.required<Author>();
  readonly date = input<string>();
  readonly variant = input<'featured' | 'grid' | 'list'>('grid');
}
