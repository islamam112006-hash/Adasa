import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the accessible application shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar')).not.toBeNull();
    expect(compiled.querySelector('router-outlet')).not.toBeNull();
    expect(compiled.querySelector('app-footer')).not.toBeNull();
    expect(compiled.querySelector('nav[aria-label="التنقل الرئيسي"]')).not.toBeNull();
    expect(compiled.querySelector('nav[aria-label="روابط الاستكشاف"]')).not.toBeNull();
    expect(compiled.querySelector('nav[aria-label="روابط قانونية"]')).not.toBeNull();
    expect(compiled.querySelector('[data-discover]')).toBeNull();
  });
});
