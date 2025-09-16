/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { CurrencyContainerState, ICurrency } from './types';

export const initialState: CurrencyContainerState = {
  loading: { getCurrency: false },
  error: { getCurrency: false },
  currency: {
    prefix: '',
    suffix: '',
    code: '',
  },
};

export default {
  getCurrency: (state: CurrencyContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, getCurrency: true };
    state.error = { ...state.error, getCurrency: false };
  },

  getCurrencySuccess: (
    state: CurrencyContainerState,
    { payload: { currency } }: PayloadAction<{ currency: ICurrency }>,
  ) => {
    state.loading = { ...state.loading, getCurrency: false };
    state.error = { ...state.error, getCurrency: false };
    state.currency = currency;
  },

  getCurrencyError: (
    state: CurrencyContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getCurrency: false };
    state.error = { ...state.error, getCurrency: error };
  },
};
