import {

    AvailabilityStatus,
    PricingOffer,
    ResidencePrice
  
  } from '../models/pricing.model';
  
  import {
  
    AVAILABILITY_LABELS,
    ENQUIRY_ELIGIBLE_STATUSES,
    PRICING_CONFIG
  
  } from '../constants/pricing.constants';
  
  // =============================================
  // CURRENCY FORMATTING
  // =============================================
  
  export function formatCurrency(
  
    amount: number,
  
    currency: string = PRICING_CONFIG.defaultCurrency,
  
    locale: string = PRICING_CONFIG.locale
  
  ): string {
  
    if (!Number.isFinite(amount) || amount < 0) {
  
      return PRICING_CONFIG.priceOnRequestLabel;
  
    }
  
    try {
  
      if (currency === 'KES') {
  
        const formatted = new Intl.NumberFormat(
  
          locale,
  
          {
  
            maximumFractionDigits: 2,
  
            minimumFractionDigits: 0
  
          }
  
        ).format(amount);
  
        return `KSh ${formatted}`;
  
      }
  
      return new Intl.NumberFormat(
  
        locale,
  
        {
  
          style: 'currency',
  
          currency,
  
          maximumFractionDigits: 2
  
        }
  
      ).format(amount);
  
    } catch {
  
      return PRICING_CONFIG.priceOnRequestLabel;
  
    }
  
  }
  
  // =============================================
  // PRICE LABEL
  // =============================================
  
  export function formatResidencePrice(
  
    price: ResidencePrice
  
  ): string {
  
    if (price.type === 'on-request') {
  
      return PRICING_CONFIG.priceOnRequestLabel;
  
    }
  
    const amount = formatCurrency(
  
      price.amount,
  
      price.currency
  
    );
  
    const prefix =
  
      price.type === 'from'
  
        ? 'From '
  
        : '';
  
    const suffix =
  
      price.billingPeriod === 'monthly'
  
        ? ' / month'
  
        : '';
  
    return `${prefix}${amount}${suffix}`;
  
  }
  
  // =============================================
  // NUMERIC PRICE
  // =============================================
  
  export function getNumericPrice(
  
    price: ResidencePrice
  
  ): number | null {
  
    return price.type === 'on-request'
  
      ? null
  
      : price.amount;
  
  }
  
  // =============================================
  // AVAILABILITY LABEL
  // =============================================
  
  export function getAvailabilityLabel(
  
    status: AvailabilityStatus
  
  ): string {
  
    return AVAILABILITY_LABELS[status];
  
  }
  
  // =============================================
  // AVAILABLE INVENTORY
  // =============================================
  
  export function hasAvailableInventory(
  
    offer: PricingOffer
  
  ): boolean {
  
    const status = offer.availability.status;
  
    const units = offer.availability.availableUnits;
  
    return (
  
      offer.active &&
  
      (
  
        status === 'available' ||
  
        status === 'limited'
  
      ) &&
  
      (
  
        units === undefined ||
  
        units > 0
  
      )
  
    );
  
  }
  
  // =============================================
  // ENQUIRY ELIGIBILITY
  // =============================================
  
  export function canEnquire(
  
    offer: PricingOffer
  
  ): boolean {
  
    return (
  
      offer.active &&
  
      ENQUIRY_ELIGIBLE_STATUSES.includes(
  
        offer.availability.status
  
      )
  
    );
  
  }
  
  // =============================================
  // COMMERCIAL DATA VALIDATION
  // =============================================
  
  export function validatePricingOffer(
  
    offer: PricingOffer
  
  ): readonly string[] {
  
    const errors: string[] = [];
  
    const price = offer.price;
  
    const availability = offer.availability;
  
    // -------------------------------------------
    // REQUIRED IDENTIFIERS
    // -------------------------------------------
  
    if (!offer.id.trim()) {
  
      errors.push('Offer ID is required.');
  
    }
  
    if (!offer.title.trim()) {
  
      errors.push('Offer title is required.');
  
    }
  
    // -------------------------------------------
    // CURRENCY
    // -------------------------------------------
  
    if (!/^[A-Z]{3}$/.test(price.currency)) {
  
      errors.push('Invalid currency code.');
  
    } else {
  
      try {
  
        new Intl.NumberFormat('en-KE', {
  
          style: 'currency',
  
          currency: price.currency
  
        });
  
      } catch {
  
        errors.push('Unsupported currency format.');
  
      }
  
    }
  
    // -------------------------------------------
    // PRICE
    // -------------------------------------------
  
    if (price.type !== 'on-request') {
  
      if (
  
        !Number.isFinite(price.amount) ||
  
        price.amount <= 0
  
      ) {
  
        errors.push(
  
          'Price must be a positive finite number.'
  
        );
  
      }
  
    }
  
    // -------------------------------------------
    // BILLING PERIOD
    // -------------------------------------------
  
    if (
  
      offer.transactionType === 'sale' &&
  
      price.billingPeriod !== 'one-time'
  
    ) {
  
      errors.push(
  
        'Sale offers require one-time pricing.'
  
      );
  
    }
  
    if (
  
      offer.transactionType === 'rent' &&
  
      price.billingPeriod !== 'monthly'
  
    ) {
  
      errors.push(
  
        'Rental offers require monthly pricing.'
  
      );
  
    }
  
    // -------------------------------------------
    // INVENTORY QUANTITIES
    // -------------------------------------------
  
    const quantities = [
  
      availability.totalUnits,
  
      availability.availableUnits,
  
      availability.reservedUnits,
  
      availability.soldUnits,
  
      availability.rentedUnits
  
    ];
  
    for (const quantity of quantities) {
  
      if (
  
        quantity !== undefined &&
  
        (
  
          !Number.isInteger(quantity) ||
  
          quantity < 0
  
        )
  
      ) {
  
        errors.push(
  
          'Inventory quantities must be non-negative integers.'
  
        );
  
      }
  
    }
  
    const allocatedUnits =
  
      (availability.availableUnits ?? 0) +
  
      (availability.reservedUnits ?? 0) +
  
      (availability.soldUnits ?? 0) +
  
      (availability.rentedUnits ?? 0);
  
    if (
  
      availability.totalUnits !== undefined &&
  
      allocatedUnits > availability.totalUnits
  
    ) {
  
      errors.push(
  
        'Allocated units exceed total inventory.'
  
      );
  
    }
  
    // -------------------------------------------
    // STATUS CONSISTENCY
    // -------------------------------------------
  
    if (
  
      (
  
        availability.status === 'available' ||
  
        availability.status === 'limited'
  
      ) &&
  
      availability.availableUnits === 0
  
    ) {
  
      errors.push(
  
        'Available offers cannot have zero available units.'
  
      );
  
    }
  
    if (
  
      ['reserved', 'sold', 'rented', 'unavailable']
  
        .includes(availability.status) &&
  
      (availability.availableUnits ?? 0) > 0
  
    ) {
  
      errors.push(
  
        'Unavailable inventory cannot contain available units.'
  
      );
  
    }
  
    // -------------------------------------------
    // TRANSACTION CONSISTENCY
    // -------------------------------------------
  
    if (
  
      offer.transactionType === 'sale' &&
  
      (
  
        availability.status === 'rented' ||
  
        (availability.rentedUnits ?? 0) > 0
  
      )
  
    ) {
  
      errors.push(
  
        'Sale offers cannot contain rented inventory.'
  
      );
  
    }
  
    if (
  
      offer.transactionType === 'rent' &&
  
      (
  
        availability.status === 'sold' ||
  
        (availability.soldUnits ?? 0) > 0
  
      )
  
    ) {
  
      errors.push(
  
        'Rental offers cannot contain sold inventory.'
  
      );
  
    }
  
    return errors;
  
  }