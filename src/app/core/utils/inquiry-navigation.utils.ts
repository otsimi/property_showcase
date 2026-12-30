import type { LeadContext } from '../models/lead.model';
import type { PricingOffer } from '../models/pricing.model';

export function offerInquiryParams(offer: PricingOffer) {
  return {
    enquiry: 'pricing',
    offer: offer.id,
    transaction: offer.transactionType,
    residence: offer.residenceId ?? offer.residenceType
  };
}

/** Exact residence design takes precedence over broad commercial category. */
export function matchingInquiryOffers(
  context: LeadContext,
  offers: readonly PricingOffer[],
  previewMode: boolean
): readonly PricingOffer[] {
  if (!context.residenceId && !context.residenceType) {
    return [];
  }

  return offers.filter(offer =>
    offer.active &&
    (previewMode || !offer.isPreview) &&
    (!context.transactionType || offer.transactionType === context.transactionType) &&
    (context.residenceId
      ? offer.residenceId === context.residenceId
      : offer.residenceType === context.residenceType)
  );
}

/** Preserve only recognised commercial context when old links use /contact. */
export function legacyContactInquiryParams(
  params: { get(name: string): string | null }
): Record<string, string> | null {
  const enquiry = params.get('enquiry')?.trim();
  const offer = params.get('offer')?.trim();
  const residence = params.get('residence')?.trim();
  const transaction = params.get('transaction')?.trim();

  if (enquiry !== 'pricing' && enquiry !== 'availability' &&
      !offer && !residence && !transaction) {
    return null;
  }

  return {
    enquiry: enquiry === 'pricing' || offer ? 'pricing' : 'availability',
    ...(offer ? { offer } : {}),
    ...(residence ? { residence } : {}),
    ...(transaction ? { transaction } : {})
  };
}
