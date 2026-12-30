import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { NotFound } from './not-found';

describe('NotFound recovery page', () => {
  it('offers meaningful recovery links to existing marketing and contact routes', async () => {
    await TestBed.configureTestingModule({
      imports: [NotFound], providers: [provideRouter([])]
    }).compileComponents();
    const fixture = TestBed.createComponent(NotFound);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('back on track');
    expect(page.querySelector('a[href="/residences"]')).not.toBeNull();
    expect(page.querySelector('a[href="/"]')).not.toBeNull();
    expect(page.querySelector('a[href="/contact"]')).not.toBeNull();
  });
});
