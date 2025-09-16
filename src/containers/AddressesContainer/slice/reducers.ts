/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { AddressesContainerState, IAddress, IAddressList } from './types';

export const initialState: AddressesContainerState = {
  loading: {
    getAddresses: false,
    addAddress: false,
    updateAddress: false,
    deleteAddress: false,
  },
  error: {
    getAddresses: false,
    addAddress: false,
    updateAddress: false,
    deleteAddress: false,
  },
  addresses: [],
};

export default {
  updateAddress: (
    state: AddressesContainerState,
    action: PayloadAction<{ address: IAddress }>,
  ) => {
    state.loading = { ...state.loading, updateAddress: true };
    state.error = { ...state.error, updateAddress: false };
  },

  updateAddressSuccess: (
    state: AddressesContainerState,
    {
      payload: { id, updatedFields },
    }: PayloadAction<{ id: string; updatedFields: IAddress }>,
  ) => {
    state.loading = { ...state.loading, updateAddress: false };
    state.error = { ...state.error, updateAddress: false };
    state.addresses = state.addresses.map((address) => {
      return id === address.id ? { ...address, ...updatedFields } : address;
    });
  },

  updateAddressError: (
    state: AddressesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, updateAddress: false };
    state.error = { ...state.error, updateAddress: error };
  },

  addAddress: (
    state: AddressesContainerState,
    action: PayloadAction<{
      address: string;
      city: string;
      country_code: string;
      email: string;
      name: string;
      phone: string;
      postcode: string;
      state?: string;
      surname: string;
      is_billing_address?: boolean;
      is_shipping_address?: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, addAddress: true };
    state.error = { ...state.error, addAddress: false };
  },

  addAddressSuccess: (
    state: AddressesContainerState,
    { payload: { address } }: PayloadAction<{ address: IAddress }>,
  ) => {
    state.loading = { ...state.loading, addAddress: false };
    state.error = { ...state.error, addAddress: false };
    state.addresses = [...state.addresses, address];
  },

  addAddressError: (
    state: AddressesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, addAddress: false };
    state.error = { ...state.error, addAddress: error };
  },

  deleteAddress: (
    state: AddressesContainerState,
    action: PayloadAction<{ id: string }>,
  ) => {
    state.loading = { ...state.loading, deleteAddress: true };
    state.error = { ...state.error, deleteAddress: false };
  },

  deleteAddressSuccess: (
    state: AddressesContainerState,
    { payload: { id } }: PayloadAction<{ id: string }>,
  ) => {
    state.loading = { ...state.loading, deleteAddress: false };
    state.error = { ...state.error, deleteAddress: false };
    state.addresses = state.addresses.filter((item) => item.id !== id);
  },

  deleteAddressError: (
    state: AddressesContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, deleteAddress: true };
    state.error = { ...state.error, deleteAddress: error };
  },

  getAddresses: (
    state: AddressesContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getAddresses: true };
    state.error = { ...state.error, getAddresses: false };
  },

  getAddressesSuccess: (
    state: AddressesContainerState,
    { payload: { addresses } }: PayloadAction<{ addresses: IAddressList }>,
  ) => {
    state.loading = { ...state.loading, getAddresses: false };
    state.error = { ...state.error, getAddresses: false };
    state.addresses = addresses;
  },

  getAddressesError: (
    state: AddressesContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getAddresses: true };
    state.error = { ...state.error, getAddresses: error };
  },
};
