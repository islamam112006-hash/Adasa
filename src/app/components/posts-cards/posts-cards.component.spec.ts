import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PostsCardsComponent } from './posts-cards.component';

describe('PostsCardsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsCardsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('updates filtered and visible posts when the search changes', () => {
    const fixture = TestBed.createComponent(PostsCardsComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const initialPostCount = component.filteredPosts().length;

    component.setSearchQuery('no-matching-post-7f6a');

    expect(component.filteredPosts()).toEqual([]);
    expect(component.paginatedPosts()).toEqual([]);

    component.clearFilters();

    expect(component.searchQuery()).toBeNull();
    expect(component.filteredPosts().length).toBe(initialPostCount);
    expect(component.paginatedPosts().length).toBe(Math.min(initialPostCount, 6));
  });
});
