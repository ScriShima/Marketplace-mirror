import { ILocation } from 'containers/LocationsContainer/slice/types';
import { Voucher } from 'containers/ReferalContainer/slice/types';

export type AppointmentType = 'service' | 'course' | 'membership';

export type IBookingService = {
  id: string;
  category_title: string;
  service_title: string;
  price: string;
  open_price_enabled: string;
  duration: number;
  title: string;
};

export type IBookingStaff = { id: string; full_name: string };

export type IBookingCourse = {
  id: string;
  session_no: string;
  title: string;
  course_installments_total: string;
  client_course_sid: string;
  duration: number;
  price: string;
};

export type IBookingProduct = {
  id: string;
  title: string;
  price: number;
};

export type IBooking = {
  items_total: any;
  id?: string;
  appointmentType: AppointmentType;
  staff: IBookingStaff | null;
  location: ILocation | null;
  date: Date;
  time: string;
  duration: { value: number; label: string };
  notes: string;
  services: Array<IBookingService>;
  courses: Array<IBookingCourse>;
  total: number;
  products: Array<IBookingProduct>;
};

export type ICurrentBookingStateLoading = {
  doBooking: boolean;
  geoCode: boolean;
  getBookingData: boolean;
  cancelBooking: boolean;
  rescheduleBooking: boolean;
  currentAppointmentData: boolean;
  shareAppointment: boolean;
  claimVoucher: boolean;
  addReview: boolean;
};

export type IBreakdown = {
  service_duration(service_duration: any): unknown;
  calculated_service_value: number;
  discount_type: number;
  discount_value: number;
  value: number;
  type: string;
  service_id: number;
  service_title: string;
  service_price: number;
  service_price_and_tax_value: number;
  tax_name: string;
  tax_value: number;
  details: any;
};
export type IItemsTotal = {
  total: number;
  total_balance_used: number;
  total_coupon_used: number;
  total_services_discounts: number;
  total_services_excl_tax: number;
  total_services_incl_tax: number;
  total_services_tax: number;
  total_vouchers_used: number;
};

export type IBookingData = {
  amountToPay: number;
  couponTotal: number;
  balanceTotal: number;
  vouchersTotal: number;
  leftToPay: number;
  breakdown: IBreakdown[];
  servicesTotal: number;
  itemsTotal: IItemsTotal[];
};

export interface CurrentBookingState {
  loading: ICurrentBookingStateLoading;
  error: {
    doBooking: any;
    geoCode: any;
    getBookingData: any;
    cancelBooking: any;
    rescheduleBooking: any;
    currentAppointmentData: any;
    shareAppointment: any;
    claimVoucher: any;
    addReview: any;
  };
  currentAppointmentData: IBooking | null;
  booking: IBooking;
  bookingData: IBookingData;
  currentVoucher: Voucher | null;
  lastlyAddedReview: {
    reviewText: string;
    currentRating: string;
    booking_id: number;
  }[];
}
