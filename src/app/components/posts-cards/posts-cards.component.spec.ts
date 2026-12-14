import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, ParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { PostsCardsComponent } from './posts-cards.component';

describe('PostsCardsComponent', () => {
  let queryParamMap: BehaviorSubject<ParamMap>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    queryParamMap = new BehaviorSubject(convertToParamMap({}));
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    router.navigate.and.returnValue(Promise.resolve(true));

    await TestBed.configureTestingModule({
      imports: [PostsCardsComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: queryParamMap.asObservable(),
            snapshot: { queryParamMap: queryParamMap.value },
          },
        },
        { provide: Router, useValue: router },
      ],
    }).compileComponents();
  });

  it('initializes the selected category from query parameter changes', () => {
    const component = TestBed.runInInjectionContext(() => new PostsCardsComponent());
    const category = component.categories[0];

    queryParamMap.next(convertToParamMap({ category: category.name }));

    expect(component.currentCategory()).toEqual(category);
    expect(component.filteredPosts().every((post) => post.category === category.name)).toBeTrue();
  });

  it('writes category selection to the URL and clears search and category filters', async () => {
    const component = TestBed.runInInjectionContext(() => new PostsCardsComponent());
    const initialPostCount = component.filteredPosts().length;
    const category = component.categories[0];

    await component.selectCategory(category);

    expect(router.navigate).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        relativeTo: TestBed.inject(ActivatedRoute),
        queryParams: { category: category.name },
        queryParamsHandling: 'merge',
      }),
    );

    queryParamMap.next(convertToParamMap({ category: category.name }));
    component.setSearchQuery('no-matching-post-7f6a');

    expect(component.filteredPosts()).toEqual([]);
    expect(component.paginatedPosts()).toEqual([]);

    await component.clearFilters();

    expect(component.searchQuery()).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({ queryParams: { category: null } }),
    );

    queryParamMap.next(convertToParamMap({}));

    expect(component.currentCategory()).toBeNull();
    expect(component.filteredPosts().length).toBe(initialPostCount);
    expect(component.paginatedPosts().length).toBe(Math.min(initialPostCount, 6));
  });
});
