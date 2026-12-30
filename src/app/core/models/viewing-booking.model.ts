import { ViewingStatus } from '../constants/property.constants';

export interface ViewingBookingRequest {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;

  readonly unitTypeId?: string;
  readonly unitId?: string;

  readonly preferredDate: string;
  readonly preferredTime: string;

  readonly viewingType: 'physical' | 'virtual';
  readonly numberOfVisitors: number;
  readonly message?: string;

  readonly consent: boolean;
}

export interface ViewingBooking extends ViewingBookingRequest {
  readonly id: string;
  readonly status: ViewingStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
}
