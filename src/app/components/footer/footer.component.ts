import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Category } from '../../models/blog';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  public readonly categories: Category[] = blogData.categories;
}
