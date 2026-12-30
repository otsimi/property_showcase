import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { About } from './about';
import { ABOUT_CONTENT } from '../../core/constants/about-content.constants';
import { PROPERTY_CONFIG } from '../../core/config/property.config';
import { DEMO_IMAGES } from '../../core/constants/demo-images.constants';

describe('About', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('uses the configured property identity and dedicated page heading', () => {
    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent?.trim()).toBe(ABOUT_CONTENT.hero.heading);
    expect(root.textContent).toContain(PROPERTY_CONFIG.identity.description);
  });

  it('provides residence and viewing navigation', () => {
    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('a[href="/residences"]')).not.toBeNull();
    expect(root.querySelector('a[href="/book-viewing"]')).not.toBeNull();
  });

  it('uses demonstration images only in preview mode', () => {
    const fixture = TestBed.createComponent(About);
    const component = fixture.componentInstance;
    expect(component.heroImage).toBe(
      PROPERTY_CONFIG.development.previewMode
        ? DEMO_IMAGES.property.hero
        : ABOUT_CONTENT.confirmedImages.hero
    );
    expect(component.interiorImage).toBe(
      PROPERTY_CONFIG.development.previewMode
        ? DEMO_IMAGES.property.lifestyle
        : ABOUT_CONTENT.confirmedImages.interior
    );
  });

  it('handles failed images without hiding page content', () => {
    const fixture = TestBed.createComponent(About);
    const component = fixture.componentInstance;
    component.onHeroError();
    component.onInteriorError();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.hero-image')).toBeNull();
    expect(root.querySelector('.visual-placeholder')).not.toBeNull();
    expect(root.querySelector('h1')?.textContent?.trim()).toBe(ABOUT_CONTENT.hero.heading);
  });
});
