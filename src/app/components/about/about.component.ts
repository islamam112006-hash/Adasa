import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { getUniqueAuthors } from '../../utils/blog-data';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  public readonly authors = getUniqueAuthors(blogData.posts);
  public readonly articleCount = blogData.posts.length;
  public readonly categoryCount = blogData.categories.length;
  public readonly featuredPostCount = blogData.posts.filter((post) => post.featured).length;
}
