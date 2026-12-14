import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../../../models/blog';
import { ArabicDatePipe } from '../../../../pipes/arabic-date.pipe';
import { PostBylineComponent } from '../../../post-byline/post-byline.component';

@Component({
  selector: 'app-post-card',
  imports: [RouterLink, ArabicDatePipe, PostBylineComponent],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css',
})
export class PostCardComponent {
  readonly post = input.required<Post>();
  readonly isListView = input(false);
}
