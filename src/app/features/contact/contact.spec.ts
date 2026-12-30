import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact], providers: [provideRouter([])]
    }).compileComponents();
  });

  it('renders general contact with dedicated property inquiry and viewing links', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent).toContain('conversation');
    expect(root.querySelector('a[href="/inquiries"]')).not.toBeNull();
    expect(root.querySelector('a[href="/book-viewing"]')).not.toBeNull();
  });

  it('requires a message and contact consent', () => {
    const fixture = TestBed.createComponent(Contact);
    const page = fixture.componentInstance;
    page.onReview();
    expect(page.fieldError('message')).not.toBeNull();
    expect(page.fieldError('consentToContact')).not.toBeNull();
    expect(page.reviewed()).toBe(false);
  });

  it('reviews valid input without submitting or storing it and clears on editing', () => {
    const fixture = TestBed.createComponent(Contact);
    const page = fixture.componentInstance;
    page.form.patchValue({
      fullName: 'Test Visitor', email: 'visitor@example.com',
      message: 'I would like more details.', consentToContact: true
    });
    page.onReview();
    fixture.detectChanges();
    expect(page.reviewed()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('No request has been sent.');
    page.form.controls.message.setValue('Changed message');
    expect(page.reviewed()).toBe(false);
    page.resetDetails();
    expect(page.form.controls.fullName.value).toBe('');
    expect(page.form.controls.consentToContact.value).toBe(false);
  });

  it('completes the reviewed demo request without sending data and clears state on edit', async () => {
    const fixture = TestBed.createComponent(Contact);
    const page = fixture.componentInstance;
    fixture.detectChanges();
    page.form.patchValue({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      message: 'General question',
      consentToContact: true
    });
    page.onReview();
    fixture.detectChanges();
    expect(page.issues()).toEqual([]);
    expect(page.reviewed()).toBe(true);
    page.onSubmit();
    fixture.detectChanges();
    expect(page.submission.state().status).toBe('preview');
    expect(fixture.nativeElement.textContent).toContain('Demonstration complete.');
    page.form.controls.fullName.setValue('Changed Visitor');
    expect(page.submission.state().status).toBe('idle');
    expect(page.reviewed()).toBe(false);
  });
});
