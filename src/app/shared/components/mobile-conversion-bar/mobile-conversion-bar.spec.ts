import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { ResidenceCatalogue } from '../../../core/services/residence-catalogue';
import { MobileConversionBar } from './mobile-conversion-bar';

@Component({ standalone: true, template: '' })
class StubPage {}

describe('MobileConversionBar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileConversionBar],
      providers: [
        provideRouter([
          { path: '', component: StubPage },
          { path: 'residences/compare', component: StubPage },
          { path: 'residences/:id', component: StubPage },
          { path: 'inquiries', component: StubPage },
          { path: 'book-viewing', component: StubPage },
          { path: '**', component: StubPage }
        ]),
        { provide: ResidenceCatalogue, useValue: {
          residences: signal([{ id: 'one-bedroom', name: 'One-Bedroom Residence' }])
        } }
      ]
    }).compileComponents();
  });

  it('uses the exact live route context and removes marketing actions on a form', async () => {
    const fixture = TestBed.createComponent(MobileConversionBar);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/residences/one-bedroom?email=private@example.com');
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const availability = page.querySelector<HTMLAnchorElement>('.conversion-availability');
    const viewing = page.querySelector<HTMLAnchorElement>('.conversion-viewing');
    expect(availability?.search).toContain('residence=one-bedroom');
    expect(viewing?.search).toContain('residence=one-bedroom');
    expect(availability?.search).not.toContain('email');
    await router.navigateByUrl('/book-viewing');
    fixture.detectChanges();
    expect(page.querySelector('.mobile-conversion-actions')).toBeNull();
  });

  it('does not show conversion controls on missing design or unknown paths', async () => {
    const fixture = TestBed.createComponent(MobileConversionBar);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/residences/missing');
    fixture.detectChanges();
    expect(fixture.componentInstance.context()).toBeNull();
    await router.navigateByUrl('/unknown');
    fixture.detectChanges();
    expect(fixture.componentInstance.context()).toBeNull();
  });
});
