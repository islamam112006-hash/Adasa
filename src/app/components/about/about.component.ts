import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Author } from '../../models/blog';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  public authors: Author[] = [];

  constructor() {
    for (const post of blogData.posts) {
      if (!this.authors.includes(post.author)) {
        this.authors.push(post.author);
      }
    }
  }
}
