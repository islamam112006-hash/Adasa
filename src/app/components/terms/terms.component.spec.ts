import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BlogContentService } from '../../services/blog-content.service';
import { TermsComponent } from './terms.component';

describe('TermsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('keeps the terms heading and contact link', () => {
    const fixture = TestBed.createComponent(TermsComponent);
    fixture.detectChanges();

    const compiled: HTMLElement = fixture.nativeElement;
    const headings = Array.from(compiled.querySelectorAll('h1, h2')).map((heading) =>
      heading.textContent?.trim(),
    );
    const contactLink: HTMLAnchorElement | null =
      compiled.querySelector('a[href^="mailto:"]');

    expect(headings).toContain('شروط الخدمة');
    expect(headings.some((heading) => heading?.includes('معلومات الاتصال'))).toBeTrue();
    expect(contactLink?.getAttribute('href')).toBe(
      `mailto:${TestBed.inject(BlogContentService).siteInfo.email}`,
    );
  });
});
