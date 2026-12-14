import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PrivacyComponent } from './privacy.component';

describe('PrivacyComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacyComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('keeps the policy heading and contact link', () => {
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();

    const compiled: HTMLElement = fixture.nativeElement;
    const headings = Array.from(compiled.querySelectorAll('h1, h2')).map((heading) =>
      heading.textContent?.trim(),
    );
    const contactLink: HTMLAnchorElement | null =
      compiled.querySelector('a[href^="mailto:"]');

    expect(headings).toContain('سياسة الخصوصية');
    expect(headings.some((heading) => heading?.includes('تواصل معنا'))).toBeTrue();
    expect(contactLink?.getAttribute('href')).toBe('mailto:islamam112006@gmail.com');
  });
});
