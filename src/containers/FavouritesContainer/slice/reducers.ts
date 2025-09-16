/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { FavouritesContainerState } from './types';

export const initialState: FavouritesContainerState = {
  loading: { setId: false, save: false, remove: false },
  error: { setId: false, save: false, remove: false },
  favourites: [],
};

export default {
  setLocationFavorites: (
    state: FavouritesContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, setId: true };
    state.error = { ...state.error, setId: false };
  },
  setLocationFavoritesSuccess: (
    state: FavouritesContainerState,
    action: PayloadAction<{
      favourites: any;
      refresh?: boolean;
      remove?: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, setId: false };
    state.error = { ...state.error, setId: false };
    if (!action.payload.favourites) return;
    if (action.payload.remove)
      state.favourites = state.favourites.filter(
        (item: any) => item.id !== action.payload.favourites,
      );
    else if (action.payload.refresh)
      state.favourites = [...state.favourites, action.payload.favourites];
    else state.favourites = action.payload.favourites;
  },
  setLocationFavoritesError: (
    state: FavouritesContainerState,
    action: PayloadAction<any>,
  ) => {
    (state.loading = { ...state.error, setId: false }),
      (state.error = { ...state.error, setId: action.payload.error });
  },
  saveToFavourites: (
    state: FavouritesContainerState,
    action: PayloadAction<{ location: any }>,
  ) => {
    state.loading = { ...state.loading, save: true };
    state.error = { ...state.error, save: false };
  },
  saveToFavouritesSuccess: (
    state: FavouritesContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, save: false };
    state.error = { ...state.error, save: false };
  },
  saveToFavouritesError: (
    state: FavouritesContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.error, save: false };
    state.error = { ...state.error, save: action.payload.error };
  },
  removeFromFavourites: (
    state: FavouritesContainerState,
    action: PayloadAction<{ locationId: string }>,
  ) => {
    state.loading = { ...state.loading, remove: true };
    state.error = { ...state.error, remove: false };
  },
};
