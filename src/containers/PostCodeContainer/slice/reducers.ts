/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { IPostcodeRespnse, PostCodeContainerState } from './types';

export const initialState: PostCodeContainerState = {
  loading: { posCodes: false, addressLoading: false },
  error: { posCodes: false, addressError: false },
  postCodesresponse: { postcodes: [], addresses: [] },
  allAddresses: [],
  // selectedPostCode: '',
};

export default {
  getPostCodes: (
    state: PostCodeContainerState,
    action: PayloadAction<{ search: string }>,
  ) => {
    state.loading = { ...state.loading, posCodes: true };
    state.error = { ...state.error, posCodes: false };
  },

  getPostCodesSuccess: (
    state: PostCodeContainerState,
    {
      payload: { postCodesresponse },
    }: PayloadAction<{ postCodesresponse: IPostcodeRespnse }>,
  ) => {
    state.loading = { ...state.loading, posCodes: false };
    state.error = { ...state.error, posCodes: false };
    state.postCodesresponse = postCodesresponse;
  },

  initPostCodes: (state: PostCodeContainerState, _: PayloadAction<any>) => {
    state.postCodesresponse = initialState.postCodesresponse;
    // state.selectedPostCode = '';
  },

  getPostCodesError: (
    state: PostCodeContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, posCodes: false };
    state.error = { ...state.error, posCodes: error };
  },

  getAddressByPostCode: (
    state: PostCodeContainerState,
    action: PayloadAction<{ postcode: string }>,
  ) => {
    state.loading = { ...state.loading, addressLoading: true };
    state.error = { ...state.error, addressError: false };
  },
  getAddressByPostCodeSuccess: (
    state: PostCodeContainerState,
    {
      payload: { allAddresses },
    }: PayloadAction<{ allAddresses: PostCodeContainerState['allAddresses'] }>,
  ) => {
    state.loading = { ...state.loading, addressLoading: false };
    state.error = { ...state.error, addressError: false };
    state.allAddresses = allAddresses;
  },
  getAddressByPostCodeError: (
    state: PostCodeContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, addressLoading: false };
    state.error = { ...state.error, addressError: error };
  },
};
