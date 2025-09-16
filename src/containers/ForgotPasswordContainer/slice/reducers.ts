/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { ForgotPasswordState } from './types';

export const initialState: ForgotPasswordState = {
  loading: { getMyPassword: false },
  error: { getMyPassword: false },
};

export default {
  getMyPassword: (
    state: ForgotPasswordState,
    action: PayloadAction<{ email: string }>,
  ) => {
    state.loading = { ...state.loading, getMyPassword: true };
    state.error = { ...state.error, getMyPassword: false };
  },

  getMyPasswordSuccess: (state: ForgotPasswordState) => {
    state.loading = { ...state.loading, getMyPassword: false };
    state.error = { ...state.error, getMyPassword: false };
  },

  getMyPasswordError: (
    state: ForgotPasswordState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getMyPassword: false };
    state.error = { ...state.error, getMyPassword: error };
  },
};
