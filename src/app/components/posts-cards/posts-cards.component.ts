import { Component, ElementRef, inject, viewChild, OnInit } from '@angular/core';
import { PostCardComponent } from './components/post-card/post-card.component';
import { ActivatedRoute } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Category, Post } from '../../models/blog';

@Component({
  selector: 'app-posts-cards',
  imports: [PostCardComponent],
  templateUrl: './posts-cards.component.html',
  styleUrl: './posts-cards.component.css',
})
export class PostsCardsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly filterInput = viewChild<ElementRef<HTMLInputElement>>('filterSelector');
  private readonly categories: Category[] = blogData.categories;
  private readonly posts: Post[] = blogData.posts;
  private currentCategory: Category | null = null;
  private filter: string | null = null;
  private currentPageNumber = 1;
  private readonly postsPerPage = 6;
  public isListView = false;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const categoryName = params.get('category');

      if (categoryName) {
        const foundCategory = this.categories.find((category) => category.name === categoryName);
        this.currentCategory = foundCategory ?? null;
      } else {
        this.currentCategory = null;
      }

      this.openPageNumber(1);
    });
  }

  public getAllPosts(): Post[] {
    const search = this.filter?.toLowerCase();
    return this.posts.filter((post) => {
      const matchesCategory = !this.currentCategory || post.category === this.currentCategory.name;
      const matchesSearch =
        !search ||
        post.title.toLowerCase().includes(search) ||
        post.excerpt.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  public getPosts(): Post[] {
    return this.getAllPosts().slice(
      (this.currentPageNumber - 1) * this.postsPerPage,
      this.currentPageNumber * this.postsPerPage,
    );
  }

  public getCategories(): Category[] {
    return this.categories;
  }

  public getCurrentCategory(): Category | null {
    return this.currentCategory;
  }

  public setCurrentCategory(category: Category | null): void {
    this.currentCategory = category;
  }

  public getFilter(): string | null {
    return this.filter;
  }

  public setFilter(filter: string | null): void {
    this.filter = filter?.trim() || null;
    this.openPageNumber(1);
  }

  public getCurrentPageNumber(): number {
    return this.currentPageNumber;
  }

  public getMaxPageNumber(): number {
    return Math.ceil(this.getAllPosts().length / this.postsPerPage);
  }

  public getPageNumbers(): number[] {
    return Array.from({ length: this.getMaxPageNumber() }, (_, i) => i + 1);
  }

  public openPageNumber(pageNumber: number): void {
    const maxPageNumber = this.getMaxPageNumber();
    if (pageNumber >= maxPageNumber) this.currentPageNumber = maxPageNumber;
    else if (pageNumber <= 1) this.currentPageNumber = 1;
    else this.currentPageNumber = pageNumber;
  }

  public resetPosts(): void {
    this.setCurrentCategory(null);
    this.setFilter(null);
    const filterInput = this.filterInput();
    if (filterInput) {
      filterInput.nativeElement.value = '';
    }
    this.openPageNumber(1);
  }
}
