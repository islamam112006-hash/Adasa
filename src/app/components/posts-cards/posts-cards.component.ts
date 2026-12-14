import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from '../../models/blog';
import { BlogContentService } from '../../services/blog-content.service';
import { PostCardComponent } from './components/post-card/post-card.component';

@Component({
  selector: 'app-posts-cards',
  imports: [PostCardComponent],
  templateUrl: './posts-cards.component.html',
  styleUrl: './posts-cards.component.css',
})
export class PostsCardsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly blogContent = inject(BlogContentService);
  private readonly posts = this.blogContent.posts;
  public readonly categories: Category[] = this.blogContent.categories;
  private readonly routeQueryParams = toSignal(this.activatedRoute.queryParamMap, {
    initialValue: this.activatedRoute.snapshot.queryParamMap,
  });
  private readonly pageSize = 6;
  public readonly currentCategory = computed(() => {
    const categoryName = this.routeQueryParams().get('category');
    return this.categories.find((category) => category.name === categoryName) ?? null;
  });
  public readonly searchQuery = signal<string | null>(null);
  public readonly currentPage = signal(1);
  public readonly isListView = signal(false);

  private readonly resetPageOnCategoryChange = effect(() => {
    this.currentCategory();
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
    Math.ceil(this.filteredPosts().length / this.pageSize),
  );
  public readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );
  public readonly paginatedPosts = computed(() =>
    this.filteredPosts().slice(
      (this.currentPage() - 1) * this.pageSize,
      this.currentPage() * this.pageSize,
    ),
  );

  public selectCategory(category: Category | null): Promise<boolean> {
    return this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { category: category?.name ?? null },
      queryParamsHandling: 'merge',
    });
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

  public clearFilters(): Promise<boolean> {
    this.setSearchQuery(null);
    this.goToPage(1);
    return this.selectCategory(null);
  }
}
