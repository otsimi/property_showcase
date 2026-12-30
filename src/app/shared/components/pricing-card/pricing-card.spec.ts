import {
    ComponentFixture,
    TestBed
  } from '@angular/core/testing';
  
  import {
    describe,
    it,
    expect,
    beforeEach,
    vi
  } from 'vitest';
  
  import {
    PricingCard
  } from './pricing-card';
  
  import {
    PricingOffer
  } from '../../../core/models/pricing.model';
  
  import {
    PREVIEW_PRICING_OFFERS
  } from '../../../core/constants/pricing.constants';
  
  describe('PricingCard', () => {
  
    let fixture: ComponentFixture<PricingCard>;
  
    let component: PricingCard;
  
    const saleOffer = PREVIEW_PRICING_OFFERS.find(
  
      offer => offer.id === 'studio-sale'
  
    )!;
  
    const rentalOffer = PREVIEW_PRICING_OFFERS.find(
  
      offer => offer.id === 'one-bedroom-rent'
  
    )!;
  
    const reservedOffer = PREVIEW_PRICING_OFFERS.find(
  
      offer => offer.id === 'two-bedroom-rent'
  
    )!;
  
    const onRequestOffer = PREVIEW_PRICING_OFFERS.find(
  
      offer => offer.id === 'three-bedroom-rent'
  
    )!;
  
    beforeEach(async () => {
  
      await TestBed.configureTestingModule({
  
        imports: [PricingCard]
  
      }).compileComponents();
  
      fixture = TestBed.createComponent(PricingCard);
  
      component = fixture.componentInstance;
  
      fixture.componentRef.setInput(
  
        'offer',
  
        saleOffer
  
      );
  
      fixture.detectChanges();
  
    });
  
    function setOffer(offer: PricingOffer): void {
  
      fixture.componentRef.setInput('offer', offer);
  
      fixture.detectChanges();
  
    }
  
    function getText(selector: string): string {
  
      const element =
  
        fixture.nativeElement.querySelector(selector);
  
      return element?.textContent?.trim() ?? '';
  
    }
  
    // =============================================
    // INITIALIZATION
    // =============================================
  
    it('should create the pricing card', () => {
  
      expect(component).toBeTruthy();
  
    });
  
    it('should render the residence title', () => {
  
      expect(getText('.residence-title'))
  
        .toBe('Studio Residence');
  
    });
  
    // =============================================
    // SALE PRICING
    // =============================================
  
    it('should render the sale transaction label', () => {
  
      expect(component.transactionLabel())
  
        .toBe('For Sale');
  
    });
  
    it('should format the starting sale price', () => {
  
      expect(getText('.price-value'))
  
        .toBe('KSh 4,500,000');
  
      expect(getText('.price-eyebrow'))
  
        .toBe('Starting from');
  
    });
  
    // =============================================
    // RENTAL PRICING
    // =============================================
  
    it('should render monthly rental pricing', () => {
  
      setOffer(rentalOffer);
  
      expect(component.transactionLabel())
  
        .toBe('For Rent');
  
      expect(getText('.price-value'))
  
        .toBe('KSh 55,000');
  
      expect(getText('.billing-label'))
  
        .toBe('Per month');
  
    });
  
    // =============================================
    // PRICE ON REQUEST
    // =============================================
  
    it('should render price-on-request offers', () => {
  
      setOffer(onRequestOffer);
  
      expect(getText('.price-value'))
  
        .toBe('Price on request');
  
      expect(component.enquiryLabel())
  
        .toBe('Request Pricing');
  
    });
  
    // =============================================
    // AVAILABILITY
    // =============================================
  
    it('should render the availability label', () => {
  
      expect(getText('.availability-indicator'))
  
        .toBe('Available');
  
    });
  
    it('should render illustrative inventory', () => {
  
      expect(getText('.inventory-label'))
  
        .toBe('4 illustrative units available');
  
    });
  
    it('should disable enquiries for reserved offers', () => {
  
      setOffer(reservedOffer);
  
      const button =
  
        fixture.nativeElement.querySelector(
  
          '.enquiry-button'
  
        ) as HTMLButtonElement;
  
      expect(button.disabled).toBe(true);
  
      expect(component.enquiryAllowed()).toBe(false);
  
    });
  
    // =============================================
    // ENQUIRY EVENTS
    // =============================================
  
    it('should emit the selected commercial offer', () => {
  
      const listener = vi.fn();
  
      component.enquiryRequested.subscribe(listener);
  
      const button =
  
        fixture.nativeElement.querySelector(
  
          '.enquiry-button'
  
        ) as HTMLButtonElement;
  
      button.click();
  
      expect(listener)
  
        .toHaveBeenCalledWith(saleOffer);
  
    });
  
    it('should not emit enquiries for reserved offers', () => {
  
      setOffer(reservedOffer);
  
      const listener = vi.fn();
  
      component.enquiryRequested.subscribe(listener);
  
      component.onEnquire();
  
      expect(listener).not.toHaveBeenCalled();
  
    });
  
    // =============================================
    // IMAGE MANAGEMENT
    // =============================================
  
    it('should provide a preview residence image', () => {
  
      expect(component.imageSrc()).toBeTruthy();
  
      expect(component.hasImage()).toBe(true);
  
    });
  
    it('should display a fallback when an image fails', () => {
  
      component.onImageError();
  
      fixture.detectChanges();
  
      expect(component.hasImage()).toBe(false);
  
      expect(
  
        fixture.nativeElement.querySelector(
  
          '.pricing-card-image-fallback'
  
        )
  
      ).not.toBeNull();
  
    });
  
    it('should reset image failure when the source changes', () => {
  
      component.onImageError();
  
      fixture.componentRef.setInput(
  
        'imageUrl',
  
        '/images/property/test-residence.webp'
  
      );
  
      fixture.detectChanges();
  
      expect(component.imageFailed()).toBe(false);
  
      expect(component.hasImage()).toBe(true);
  
    });
  
    it('should not use demonstration images for confirmed offers', () => {
  
      setOffer({
  
        ...saleOffer,
  
        isPreview: false
  
      });
  
      expect(component.imageSrc()).toBeNull();
  
      expect(component.hasImage()).toBe(false);
  
    });
  
    // =============================================
    // COMPACT MODE
    // =============================================
  
    it('should support compact mode', () => {
  
      fixture.componentRef.setInput('compact', true);
  
      fixture.detectChanges();
  
      expect(
  
        fixture.nativeElement.querySelector(
  
          '.pricing-card-compact'
  
        )
  
      ).not.toBeNull();
  
      expect(
  
        fixture.nativeElement.querySelector(
  
          '.residence-description'
  
        )
  
      ).toBeNull();
  
    });
  
    // =============================================
    // RESIDENCE ACTIONS
    // =============================================
  
    it('should hide residence actions without a residence ID', () => {
  
      expect(
  
        fixture.nativeElement.querySelector(
  
          '.residence-button'
  
        )
  
      ).toBeNull();
  
    });
  
    it('should emit a linked residence offer', () => {
  
      const linkedOffer: PricingOffer = {
  
        ...saleOffer,
  
        residenceId: 'test-residence'
  
      };
  
      setOffer(linkedOffer);
  
      const listener = vi.fn();
  
      component.residenceRequested.subscribe(listener);
  
      const button =
  
        fixture.nativeElement.querySelector(
  
          '.residence-button'
  
        ) as HTMLButtonElement;
  
      button.click();
  
      expect(listener)
  
        .toHaveBeenCalledWith(linkedOffer);
  
    });
  
    // =============================================
    // DISCLOSURES
    // =============================================
  
    it('should disclose demonstration pricing', () => {
  
      expect(getText('.commercial-disclosure'))
  
        .toBe('Illustrative pricing and availability.');
  
    });
  
  });