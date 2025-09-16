/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { IService } from 'containers/ServicesContainer/slice/types';
import { IStaff } from 'containers/StaffListContainer/slice/types';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import { CurrentBookingState, IBooking, IBookingData } from './types';
import { Voucher } from 'containers/ReferalContainer/slice/types';
import { mixpanel } from 'containers/App';

export const initialState: CurrentBookingState = {
  loading: {
    doBooking: false,
    geoCode: false,
    getBookingData: false,
    cancelBooking: false,
    addReview: false,
    rescheduleBooking: false,
    currentAppointmentData: false,
    shareAppointment: false,
    claimVoucher: false,
  },
  error: {
    doBooking: false,
    geoCode: false,
    getBookingData: false,
    cancelBooking: false,
    addReview: false,
    rescheduleBooking: false,
    currentAppointmentData: false,
    shareAppointment: false,
    claimVoucher: false,
  },
  booking: {
    appointmentType: 'service',
    staff: null,
    date: new Date(),
    time: '',
    duration: { value: 0, label: '0min' },
    notes: '',
    services: [],
    courses: [],
    total: 0,
    products: [],
    location: null,
    itemsTotal: null,
  },
  currentAppointmentData: null,
  bookingData: {
    amountToPay: 0,
    couponTotal: 0,
    balanceTotal: 0,
    vouchersTotal: 0,
    leftToPay: 0,
    breakdown: [],
  },
  currentVoucher: null,
  lastlyAddedReview: [],
};

export default {
  nullifyBooking: (state: CurrentBookingState, action: PayloadAction<{}>) => {
    state.lastlyAddedReview = initialState.lastlyAddedReview;
    state.bookingData = initialState.bookingData;
    state.currentAppointmentData = initialState.currentAppointmentData;
    state.booking = initialState.booking;
  },
  shareAppointment: (
    state: CurrentBookingState,
    action: PayloadAction<{ id: number; mode: number }>,
  ) => {
    state.loading = { ...state.loading, shareAppointment: true };
    state.error = { ...state.error, shareAppointment: false };
  },
  shareAppointmentSuccess: (
    state: CurrentBookingState,
    { payload: {} }: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, shareAppointment: false };
    state.error = { ...state.error, shareAppointment: false };
  },
  shareAppointmentError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, shareAppointment: false };
    state.error = { ...state.error, shareAppointment: error };
  },
  getAppointment: (
    state: CurrentBookingState,
    action: PayloadAction<{ id: number }>,
  ) => {
    state.loading = { ...state.loading, currentAppointmentData: true };
    state.error = { ...state.error, currentAppointmentData: false };
    state.currentAppointmentData = null;
  },
  getAppointmentSuccess: (
    state: CurrentBookingState,
    { payload: { booking } }: PayloadAction<{ booking: IBooking }>,
  ) => {
    state.loading = { ...state.loading, currentAppointmentData: false };
    state.error = { ...state.error, currentAppointmentData: false };
    state.currentAppointmentData = booking;
  },

  getAppointmentError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, currentAppointmentData: false };
    state.error = { ...state.error, currentAppointmentData: error };
  },

  cleanAppointment: (state: CurrentBookingState) => {
    state.currentAppointmentData = null;
    console.log(
      state.currentAppointmentData,
      'CLEAN APPOINTMENT DATA ------------------------------------------------------------',
    );
  },

  claimVoucher: (
    state: CurrentBookingState,
    action: PayloadAction<{ code: string; token: string }>,
  ) => {
    state.loading = { ...state.loading, claimVoucher: true };
    state.error = { ...state.error, claimVoucher: false };
  },

  claimVoucherSuccess: (
    state: CurrentBookingState,
    { payload: { voucher } }: PayloadAction<{ voucher: Voucher }>,
  ) => {
    state.loading = { ...state.loading, claimVoucher: false };
    state.error = { ...state.error, claimVoucher: false };
    state.currentVoucher = voucher;
  },

  claimVoucherError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, claimVoucher: false };
    state.error = { ...state.error, claimVoucher: error };
  },

  getGeoFromAddress: (
    state: CurrentBookingState,
    action: PayloadAction<{ location: ILocation }>,
  ) => {
    state.loading = { ...state.loading, geoCode: true };
    state.error = { ...state.error, geoCode: false };
  },

  getGeoFromAddressSuccess: (
    state: CurrentBookingState,
    { payload: { lat, lon } }: PayloadAction<{ lat: number; lon: number }>,
  ) => {
    state.loading = { ...state.loading, geoCode: false };
    state.error = { ...state.error, geoCode: false };
    if (state.booking.location) {
      state.booking.location.geo = { lat, lon };
    }
  },

  getGeoFromAddressError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, doBooking: false };
    state.error = { ...state.error, doBooking: error };
  },

  getGeoFrmPostCode: (
    state: CurrentBookingState,
    action: PayloadAction<{ location: ILocation }>,
  ) => {
    state.loading = { ...state.loading, geoCode: true };
    state.error = { ...state.error, geoCode: false };
  },

  getGeoFrmPostCodeSuccess: (
    state: CurrentBookingState,
    { payload: { lat, lon } }: PayloadAction<{ lat: number; lon: number }>,
  ) => {
    state.loading = { ...state.loading, geoCode: false };
    state.error = { ...state.error, geoCode: false };
    if (state.booking.location) {
      state.booking.location.geo = { lat, lon };
    }
  },

  getGeoFrmPostCodeError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, doBooking: false };
    state.error = { ...state.error, doBooking: error };
  },

  // setBookingData: (
  //   state: CurrentBookingState,
  //   { payload: { data } }: PayloadAction<{ data: any }>,
  // ) => {
  //   state.bookingData = data;
  // },

  getBookingData: (
    state: CurrentBookingState,
    action: PayloadAction<{
      token: string;
      location_id: string | null | undefined;
      services: string[];
      coupon: string;
      balance: number;
      vouchers: { voucher: string; amount: string | number }[];
    }>,
  ) => {
    state.loading = { ...state.loading, getBookingData: true };
    state.error = { ...state.error, getBookingData: false };
  },
  getBookingDataSuccess: (
    state: CurrentBookingState,
    { payload: { bookingData } }: PayloadAction<{ bookingData: IBookingData }>,
  ) => {
    state.loading = { ...state.loading, getBookingData: false };
    state.error = { ...state.error, getBookingData: false };
    state.bookingData = bookingData;
  },

  getBookingDataError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getBookingData: false };
    state.error = { ...state.error, getBookingData: error };
  },
  doBooking: (
    state: CurrentBookingState,

    action: PayloadAction<{
      payment_method: string;
      stripe_payment_intent?: string;
      token?: string;
      breakdown: any;
    }>,
  ) => {
    state.loading = { ...state.loading, doBooking: true };
    state.error = { ...state.error, doBooking: false };
  },

  doBookingSuccess: (
    state: CurrentBookingState,
    { payload: { booking } }: PayloadAction<{ booking?: any }>,
  ) => {
    state.loading = { ...state.loading, doBooking: false };
    state.error = { ...state.error, doBooking: false };
    state.booking.items_total = booking.items_total;
    state.booking.id = booking.id;
  },

  doBookingError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, doBooking: false };
    state.error = { ...state.error, doBooking: error };
  },

  rescheduleBooking: (
    state: CurrentBookingState,
    action: PayloadAction<{
      date: string;
      location_id: number;
      booking_id: number;
      token?: string;
    }>,
  ) => {
    state.loading = { ...state.loading, rescheduleBooking: true };
    state.error = { ...state.error, rescheduleBooking: false };
  },

  rescheduleBookingSuccess: (
    state: CurrentBookingState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, rescheduleBooking: false };
    state.error = { ...state.error, rescheduleBooking: false };
  },

  rescheduleBookingError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, rescheduleBooking: false };
    state.error = { ...state.error, rescheduleBooking: error };
  },
  cancelBooking: (
    state: CurrentBookingState,
    action: PayloadAction<{
      location_id: number;
      booking_id: number;
      reason: string;
      token?: string;
    }>,
  ) => {
    state.loading = { ...state.loading, cancelBooking: true };
    state.error = { ...state.error, cancelBooking: false };
  },

  cancelBookingSuccess: (
    state: CurrentBookingState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, cancelBooking: false };
    state.error = { ...state.error, cancelBooking: false };
  },

  cancelBookingError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, cancelBooking: false };
    state.error = { ...state.error, cancelBooking: error };
  },
  setBookingDate: (
    state: CurrentBookingState,
    { payload }: PayloadAction<{ date: Date }>,
  ) => {
    state.booking.date = payload.date;
    state.booking.time = '';
  },

  setBookingTime: (
    state: CurrentBookingState,
    { payload: { time } }: PayloadAction<{ time: string }>,
  ) => {
    state.booking.time = time;
  },

  setStaff: (
    state: CurrentBookingState,
    { payload: { staff } }: PayloadAction<{ staff: IStaff }>,
  ) => {
    state.booking.staff = staff;
  },

  addServices: (
    state: CurrentBookingState,
    { payload: { services } }: PayloadAction<{ services: IService[] }>,
  ) => {
    state.booking.services = state.booking.services.concat(services);
    state.booking.total = state.booking.services.reduce((acc, service) => {
      return acc + Number(service.price);
    }, 0);
  },

  addReview: (
    state: CurrentBookingState,
    action: PayloadAction<{
      reviewText: string;
      currentRating: number;
      booking_id: number;
      edit: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, addReview: true };
    state.error = { ...state.error, addReview: false };
  },

  addReviewSuccess: (
    state: CurrentBookingState,
    {
      payload: { reviewText, currentRating, booking_id },
    }: PayloadAction<{
      reviewText: string;
      currentRating: string;
      booking_id: number;
    }>,
  ) => {
    state.loading = { ...state.loading, addReview: false };
    state.error = { ...state.error, addReview: false };
    state.lastlyAddedReview = [
      { reviewText, currentRating, booking_id },
    ].concat(
      state.lastlyAddedReview.filter((item) => item.booking_id !== booking_id),
    );
  },

  addReviewError: (
    state: CurrentBookingState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, addReview: false };
    state.error = { ...state.error, addReview: error };
  },

  addService: (
    state: CurrentBookingState,
    { payload: { service } }: PayloadAction<{ service: IService }>,
  ) => {
    state.booking.services.push({
      id: service.id || '',
      price: service.price || '0',
      open_price_enabled: service.open_price_enabled || '',
      duration: Number(service.duration),
      category_title: '',
      service_title: '',
      title: service.title || '',
    });
    state.booking.total = state.booking.services.reduce((acc, service) => {
      return acc + Number(service.price);
    }, 0);
  },

  deleteService: (
    state: CurrentBookingState,
    { payload: { service } }: PayloadAction<{ service: IService }>,
  ) => {
    state.booking.services = state.booking.services.filter(
      (srv) => srv.id != service.id,
    );
    state.booking.total = state.booking.services.reduce((acc, service) => {
      return acc + Number(service.price);
    }, 0);
  },

  intiateBooking: (state: CurrentBookingState, {}: PayloadAction<any>) => {
    state.booking = {
      ...initialState.booking,
      location: state.booking.location,
    };
    state.booking.total = state.booking.services.reduce((acc, service) => {
      return acc + Number(service.price);
    }, 0);
  },

  setLocation: (
    state: CurrentBookingState,
    { payload: { location } }: PayloadAction<{ location: ILocation }>,
  ) => {
    state.booking.location = location;
  },
};
