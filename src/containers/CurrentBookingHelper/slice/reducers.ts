/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { IServicesList } from 'containers/ServicesContainer/slice/types';
import { DRAFT_STATE } from 'immer/dist/internal';
import { CurrentBookingHelperState } from './types';

export const initialState: CurrentBookingHelperState = {
  timeRange: [],
  loading: { bookingAvailability: false, bookingAvailabilityBooked: false },
  error: { bookingAvailability: false, bookingAvailabilityBooked: false },
  bookingAvailabilities: [],
  bookingAvailabilitiesBooked: [],
  bookingAvailabilityBookedAny: false,
};

export default {
  SetBookingAvailabilityBookedAny: (
    state: CurrentBookingHelperState,
    action: PayloadAction<{}>,
  ) => {
    state.bookingAvailabilityBookedAny = true;
  },
  getBookingAvailabilityBooked: (
    state: CurrentBookingHelperState,
    action: PayloadAction<{
      date: string;
      location_id: number;
      services: string[];
    }>,
  ) => {
    state.bookingAvailabilityBookedAny = false;

    state.loading = { ...state.loading, bookingAvailabilityBooked: true };
    state.error = { ...state.error, bookingAvailabilityBooked: false };
  },

  getBookingAvailabilityBookedSuccess: (
    state: CurrentBookingHelperState,
    { payload: { bookingAvailabilities, timeRange } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, bookingAvailabilityBooked: false };
    state.error = { ...state.error, bookingAvailabilityBooked: false };
    state.bookingAvailabilitiesBooked = bookingAvailabilities || [];
    state.timeRange = timeRange;
  },

  getBookingAvailabilityBookedError: (
    state: CurrentBookingHelperState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, bookingAvailabilityBooked: false };
    state.error = { ...state.error, bookingAvailabilityBooked: error };
  },
  getBookingAvailability: (
    state: CurrentBookingHelperState,
    action: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, bookingAvailability: true };
    state.error = { ...state.error, bookingAvailability: false };
  },

  getBookingAvailabilitySuccess: (
    state: CurrentBookingHelperState,
    { payload: { bookingAvailabilities, timeRange } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, bookingAvailability: false };
    state.error = { ...state.error, bookingAvailability: false };
    state.bookingAvailabilities = bookingAvailabilities || [];
    state.timeRange = timeRange;
  },

  getBookingAvailabilityError: (
    state: CurrentBookingHelperState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, bookingAvailability: false };
    state.error = { ...state.error, bookingAvailability: error };
  },
};
