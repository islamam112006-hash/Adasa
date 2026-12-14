import { TestBed } from '@angular/core/testing';
import { ArabicDatePipe } from '../../pipes/arabic-date.pipe';
import { PostBylineComponent } from './post-byline.component';

describe('PostBylineComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostBylineComponent],
    }).compileComponents();
  });

  it('renders the author identity and role for catalog cards', () => {
    const fixture = TestBed.createComponent(PostBylineComponent);
    fixture.componentRef.setInput('author', {
      name: 'Author name',
      avatar: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
      role: 'Photographer',
    });
    fixture.detectChanges();

    const image: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(image.getAttribute('src')).toBe(
      'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
    );
    expect(image.alt).toBe('Author name');
    expect(fixture.nativeElement.textContent).toContain('Photographer');
  });

  it('uses the featured date treatment without the role', () => {
    const fixture = TestBed.createComponent(PostBylineComponent);
    fixture.componentRef.setInput('author', {
      name: 'Author name',
      avatar: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
      role: 'Photographer',
    });
    fixture.componentRef.setInput('date', '2026-01-02');
    fixture.componentRef.setInput('variant', 'featured');
    fixture.detectChanges();

    const image: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(image.getAttribute('src')).toBe(
      'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
    );
    expect(fixture.nativeElement.textContent).toContain(
      new ArabicDatePipe().transform('2026-01-02'),
    );
    expect(fixture.nativeElement.textContent).not.toContain('Photographer');
    expect(fixture.nativeElement.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });
});
