import type { LeadContext } from '../models/lead.model';
import type { ResidenceType, TransactionType } from '../models/pricing.model';

export interface ConversionPreference {
  readonly residenceId?: string;
  readonly residenceType?: ResidenceType;
  readonly transactionType?: TransactionType;
}
export interface ConversionLinks {
  readonly inquiryParams: Readonly<Record<string, string>>;
  readonly viewingParams: Readonly<Record<string, string>>;
  readonly browsePath: readonly string[];
  readonly browseLabel: string;
}
export interface MarketingConversionContext extends ConversionPreference {
  readonly residenceLabel?: string;
}

/**
 * Build new URLs from a whitelist of validated commercial preferences.
 * Never forward personal fields, dates, free text, or a previously selected offer.
 */
export function conversionLinks(preference?: ConversionPreference | LeadContext | null): ConversionLinks {
  const residence = preference?.residenceId ?? preference?.residenceType;
  const transaction = preference?.transactionType;
  const viewingParams: Record<string, string> = {
    ...(residence ? { residence } : {}),
    ...(transaction === 'sale' || transaction === 'rent' ? { transaction } : {})
  };
  return {
    inquiryParams: { enquiry: 'availability', ...viewingParams },
    viewingParams,
    browsePath: preference?.residenceId ? ['/residences', preference.residenceId] : ['/residences'],
    browseLabel: preference?.residenceId ? 'Explore Residence Details' : 'Explore Residences'
  };
}

const marketingPages = new Set(['about', 'residences', 'showroom', 'amenities', 'location', 'pricing', 'floor-plans']);

/**
 * Only the public marketing routes get mobile conversion actions.
 * Forms, development previews and unknown routes are deliberately excluded.
 * On a detail route the exact residence must be present in the catalogue.
 */
export function marketingConversionContext(
  segments: readonly string[],
  residences: readonly { readonly id: string; readonly name: string }[]
): MarketingConversionContext | null {
  if (segments.length === 0 ||
      (segments.length === 1 && marketingPages.has(segments[0]!)) ||
      (segments.length === 2 && segments[0] === 'residences' && segments[1] === 'compare')) {
    return {};
  }
  if (segments.length === 2 && segments[0] === 'residences') {
    const design = residences.find(residence => residence.id === segments[1]);
    return design ? { residenceId: design.id, residenceLabel: design.name } : null;
  }
  return null;
}

/** Map an explicit catalogue bedroom/purpose preference without inventing a design ID. */
export function catalogueInquiryParams(filters: {
  readonly bedrooms: number | null;
  readonly purpose: string;
}): Readonly<Record<string, string>> {
  const types: Readonly<Record<number, ResidenceType>> = {
    0: 'studio', 1: 'one-bedroom', 2: 'two-bedroom', 3: 'three-bedroom'
  };
  const residenceType = filters.bedrooms === null ? undefined : types[filters.bedrooms];
  const transactionType = filters.purpose === 'buy' ? 'sale' :
    filters.purpose === 'rent' ? 'rent' : undefined;
  return conversionLinks({ residenceType, transactionType }).inquiryParams;
}
