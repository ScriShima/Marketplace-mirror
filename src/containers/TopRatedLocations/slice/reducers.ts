/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { ILocationsList } from 'containers/LocationsContainer/slice/types';
import { TopRatedLocationsState } from './types';

export const initialState: TopRatedLocationsState = {
  loading: {
    getLocationsTypes: false,
  },
  error: {
    getLocationsTypes: false,
  },
  locationsTypes: ['spa', 'salon', 'clinic', 'in_person', 'online'],
  topRatedLocations: new Map(),
};

export default {
  getTopRatedLocations: (
    state: TopRatedLocationsState,
    { payload: { type } }: PayloadAction<{ type: string }>,
  ) => {
    state.topRatedLocations.set(type, {
      locations: [],
      loading: true,
      error: false,
    });
  },

  getTopRatedLocationsSuccess: (
    state: TopRatedLocationsState,
    {
      payload: { type, locations },
    }: PayloadAction<{ type: string; locations: ILocationsList }>,
  ) => {
    state.topRatedLocations.set(type, {
      locations,
      loading: false,
      error: false,
    });
  },

  getTopRatedLocationsError: (
    state: TopRatedLocationsState,
    { payload: { type, error } }: PayloadAction<{ type: string; error: any }>,
  ) => {
    state.topRatedLocations.set(type, {
      locations: [],
      loading: false,
      error,
    });
  },

  getLocationsTypes: (
    state: TopRatedLocationsState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getLocationsTypes: true };
    state.error = { ...state.error, getLocationsTypes: false };
  },

  getLocationsTypesSuccess: (
    state: TopRatedLocationsState,
    {
      payload: { locationsTypes },
    }: PayloadAction<{ locationsTypes: Array<string> }>,
  ) => {
    state.loading = { ...state.loading, getLocationsTypes: false };
    state.error = { ...state.error, getLocationsTypes: false };
    state.locationsTypes = locationsTypes;
  },

  getLocationsTypesError: (
    state: TopRatedLocationsState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getLocationsTypes: false };
    state.error = { ...state.error, getLocationsTypes: error };
  },
};
