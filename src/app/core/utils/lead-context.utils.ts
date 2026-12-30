import type { PricingOffer, ResidenceType, TransactionType } from '../models/pricing.model';
import type {
  LeadContext,
  LeadContextIssue,
  LeadContextResolution,
  LeadIntent,
  LeadQuery,
  LeadSource
} from '../models/lead.model';
import { canEnquire } from './pricing.utils';

/** Minimal catalogue projection; no contact details or images needed. */
export interface LeadResidenceReference {
  readonly id: string;
  readonly isPreview?: boolean;
}

function normalize(value: string | null | undefined): string | undefined {
  return value?.trim() || undefined;
}

function isResidenceType(value: string | undefined): value is ResidenceType {
  return value === 'studio' ||
    value === 'one-bedroom' ||
    value === 'two-bedroom' ||
    value === 'three-bedroom';
}

function resolveIntent(
  source: LeadSource,
  query: LeadQuery
): LeadIntent {

  if (source === 'book-viewing') {
    return 'viewing';
  }

  if (
    query.enquiry === 'pricing' ||
    normalize(query.offer)
  ) {
    return 'pricing';
  }

  if (
    source === 'inquiries' ||
    query.enquiry === 'availability'
  ) {
    return 'availability';
  }

  return 'general';
}

/**
 * Treat query parameters as hints, not authoritative commercial information.
 * For a known offer, the catalogue is authoritative.
 */
export function resolveLeadContext(
  source: LeadSource,
  query: LeadQuery,
  offers: readonly PricingOffer[],
  residences: readonly LeadResidenceReference[],
  previewMode: boolean
): LeadContextResolution {
  const issues: LeadContextIssue[] = [];
  const requestedResidence = normalize(query.residence);
  const requestedOffer = normalize(query.offer);
  const requestedTransaction = normalize(query.transaction);

  const verifiedResidences = residences.filter(
    item => previewMode || !item.isPreview
  );
  const verifiedOffers = offers.filter(
    item => item.active && (previewMode || !item.isPreview)
  );

  let transactionType: TransactionType | undefined;
  if (requestedTransaction === 'sale' || requestedTransaction === 'rent') {
    transactionType = requestedTransaction;
  } else if (requestedTransaction) {
    issues.push({
      code: 'invalid-transaction',
      message: 'The transaction selection was not recognized.'
    });
  }

  let residenceId: string | undefined;
  let residenceType: ResidenceType | undefined;
  let offerId: string | undefined;

  const selectedOffer = requestedOffer
    ? verifiedOffers.find(item => item.id === requestedOffer)
    : undefined;

  if (selectedOffer) {
    if (transactionType && transactionType !== selectedOffer.transactionType) {
      issues.push({
        code: 'transaction-mismatch',
        message: 'The transaction was corrected to match the selected offer.'
      });
    }
    if (requestedResidence &&
        requestedResidence !== selectedOffer.residenceId &&
        requestedResidence !== selectedOffer.residenceType) {
      issues.push({
        code: 'residence-mismatch',
        message: 'The residence selection was corrected to match the selected offer.'
      });
    }

    transactionType = selectedOffer.transactionType;
    residenceType = selectedOffer.residenceType;
    residenceId = verifiedResidences.find(
      item => item.id === selectedOffer.residenceId
    )?.id;

    if (canEnquire(selectedOffer)) {
      offerId = selectedOffer.id;
    } else {
      issues.push({
        code: 'offer-unavailable',
        message: 'That offer is not open for inquiries. You may request general information about this residence.'
      });
    }
  } else {
    if (requestedOffer) {
      issues.push({
        code: 'unknown-offer',
        message: 'The selected offer could not be found. Please choose a current offer or make a general inquiry.'
      });
    }

    if (requestedResidence) {
      residenceId = verifiedResidences.find(
        item => item.id === requestedResidence
      )?.id;

      if (isResidenceType(requestedResidence)) {
        residenceType = requestedResidence;
      } else if (!residenceId) {
        issues.push({
          code: 'unknown-residence',
          message: 'The selected residence could not be found.'
        });
      }
    }
  }

  const residence = verifiedResidences.find(item => item.id === residenceId);
  const context: LeadContext = {
    source,
    intent: resolveIntent(source, query),
    isPreview: previewMode ||
      selectedOffer?.isPreview === true ||
      residence?.isPreview === true,
    ...(residenceId ? { residenceId } : {}),
    ...(residenceType ? { residenceType } : {}),
    ...(offerId ? { offerId } : {}),
    ...(transactionType ? { transactionType } : {})
  };

  return { context, issues };
}
