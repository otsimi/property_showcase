import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { legacyContactInquiryParams } from '../utils/inquiry-navigation.utils';

/** Old commercial links should open Inquiries, while /contact stays general. */
export const contactInquiryGuard: CanActivateFn = route => {
  const params = legacyContactInquiryParams(route.queryParamMap);
  return params
    ? inject(Router).createUrlTree(['/inquiries'], { queryParams: params })
    : true;
};
