import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('keeps collapsed mobile links inert and restores focus after Escape', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();

    const toggle: HTMLButtonElement = fixture.nativeElement.querySelector(
      'button[aria-controls="mobile-navigation"]',
    );
    const mobileNavigation: HTMLElement = fixture.nativeElement.querySelector('#mobile-navigation');
    toggle.classList.remove('md:hidden');

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(mobileNavigation.inert).toBeTrue();

    toggle.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(mobileNavigation.inert).toBeFalse();

    mobileNavigation.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(mobileNavigation.inert).toBeTrue();
    expect(document.activeElement).toBe(toggle);
  });
});
