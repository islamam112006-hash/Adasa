import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PostCardComponent } from './components/post-card/post-card.component';
import { ActivatedRoute } from '@angular/router';
import { Category } from '../../models/blog';
import { BlogContentService } from '../../services/blog-content.service';

@Component({
  selector: 'app-posts-cards',
  imports: [PostCardComponent],
  templateUrl: './posts-cards.component.html',
  styleUrl: './posts-cards.component.css',
})
export class PostsCardsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly blogContent = inject(BlogContentService);
  private readonly posts = this.blogContent.posts;
  public readonly categories: Category[] = this.blogContent.categories;
  private readonly routeQueryParams = toSignal(this.activatedRoute.queryParamMap, {
    initialValue: this.activatedRoute.snapshot.queryParamMap,
  });
  private readonly postsPerPage = 6;
  public readonly currentCategory = signal<Category | null>(null);
  public readonly searchQuery = signal<string | null>(null);
  public readonly currentPage = signal(1);
  public readonly isListView = signal(false);
  private readonly categoryFromRoute = computed(() => {
    const categoryName = this.routeQueryParams().get('category');
    return this.categories.find((category) => category.name === categoryName) ?? null;
  });
  // Apply URL category changes and restart pagination so the new filter begins on page one.
  private readonly syncCategoryFromRoute = effect(() => {
    this.currentCategory.set(this.categoryFromRoute());
    this.currentPage.set(1);
  });
  public readonly filteredPosts = computed(() => {
    const normalizedSearchQuery = this.searchQuery()?.toLowerCase();
    const currentCategory = this.currentCategory();
    return this.posts.filter((post) => {
      const matchesCategory = !currentCategory || post.category === currentCategory.name;
      const matchesSearch =
        !normalizedSearchQuery ||
        post.title.toLowerCase().includes(normalizedSearchQuery) ||
        post.excerpt.toLowerCase().includes(normalizedSearchQuery);

      return matchesCategory && matchesSearch;
    });
  });
  public readonly totalPages = computed(() =>
    Math.ceil(this.filteredPosts().length / this.postsPerPage),
  );
  public readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );
  public readonly paginatedPosts = computed(() =>
    this.filteredPosts().slice(
      (this.currentPage() - 1) * this.postsPerPage,
      this.currentPage() * this.postsPerPage,
    ),
  );

  public selectCategory(category: Category | null): void {
    this.currentCategory.set(category);
  }

  public setSearchQuery(searchQuery: string | null): void {
    this.searchQuery.set(searchQuery?.trim() || null);
    this.goToPage(1);
  }

  public goToPage(pageNumber: number): void {
    const lastPage = this.totalPages();
    if (pageNumber >= lastPage) this.currentPage.set(lastPage);
    else if (pageNumber <= 1) this.currentPage.set(1);
    else this.currentPage.set(pageNumber);
  }

  public clearFilters(): void {
    this.setSearchQuery(null);
    this.selectCategory(null);
    this.goToPage(1);
  }
}
