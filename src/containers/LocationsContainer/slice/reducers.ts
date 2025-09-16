/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { saveState } from 'utils/localStorage';
import {
  ILocation,
  ILocationsList,
  ILongLat,
  IMarketPlaceTagsList,
  IReviewsList,
  LocationsContainerState,
} from './types';

export const initialState: LocationsContainerState = {
  loading: {
    locations: false,
    getLocation: false,
    getReviews: false,
    marketplaceTags: false,
    searchLocations: false,
    locationsByCategory: false,
    recentlyViewedLocations: false,
    locationsByMap: false,
    setMyLocation: false,
    updateMyLocation: false,
    tags: false,
    locationsByMapCategory: false,
  },
  error: {
    locations: false,
    getLocation: false,
    getReviews: false,
    marketplaceTags: false,
    searchLocations: false,
    locationsByCategory: false,
    recentlyViewedLocations: false,
    locationsByMap: false,
    setMyLocation: false,
    updateMyLocation: false,
    locationsByMapCategory: false,
  },
  locations: [],
  searchLocations: {
    totalPages: 10,
    items: [],
  },
  location: null,
  reviews: [],
  marketplaceTags: [],
  locationsByCategory: [],
  recentlyViewedLocations: {},
  locationsByMap: [],
  myLocation: null,
  locationsByMapCategory: [],
};

export default {
  nullifyLocation: (
    state: LocationsContainerState,
    action: PayloadAction<{}>,
  ) => {
    state.location = null;
  },
  updateMyLocation: (
    state: LocationsContainerState,
    action: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, updateMyLocation: true };
    state.error = { ...state.error, updateMyLocation: false };
  },

  updateMyLocationSuccess: (
    state: LocationsContainerState,
    {
      payload: { myLocation },
    }: PayloadAction<{
      myLocation: ILongLat;
    }>,
  ) => {
    state.loading = { ...state.loading, updateMyLocation: false };
    state.error = { ...state.error, updateMyLocation: false };
    state.myLocation = myLocation;
  },

  updateMyLocationError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, setMyLocation: false };
    state.error = { ...state.error, setMyLocation: error };
  },

  setMyLocation: (
    state: LocationsContainerState,
    action: PayloadAction<{ coords: ILongLat }>,
  ) => {
    state.loading = { ...state.loading, setMyLocation: true };
    state.error = { ...state.error, setMyLocation: false };
  },

  setMyLocationSuccess: (
    state: LocationsContainerState,
    {
      payload: { myLocation },
    }: PayloadAction<{
      myLocation: ILongLat;
    }>,
  ) => {
    state.loading = { ...state.loading, setMyLocation: false };
    state.error = { ...state.error, setMyLocation: false };
    saveState('myLocation', myLocation);
    state.myLocation = myLocation;
  },

  setMyLocationError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, setMyLocation: false };
    state.error = { ...state.error, setMyLocation: error };
  },
  getMarketPlaceTags: (
    state: LocationsContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, marketplaceTags: true };
    state.error = { ...state.error, marketplaceTags: false };
  },

  getMarketPlaceTagsSuccess: (
    state: LocationsContainerState,
    {
      payload: { marketplaceTags },
    }: PayloadAction<{ marketplaceTags: IMarketPlaceTagsList }>,
  ) => {
    state.loading = { ...state.loading, marketplaceTags: false };
    state.error = { ...state.error, marketplaceTags: false };
    state.marketplaceTags = marketplaceTags;
  },

  getMarketPlaceTagsError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, marketplaceTags: false };
    state.error = { ...state.error, marketplaceTags: error };
  },

  getReviews: (
    state: LocationsContainerState,
    action: PayloadAction<{ location_id: string }>,
  ) => {
    state.loading = { ...state.loading, getReviews: true };
    state.error = { ...state.error, getReviews: false };
  },

  getReviewsSuccess: (
    state: LocationsContainerState,
    { payload: { reviews } }: PayloadAction<{ reviews: IReviewsList }>,
  ) => {
    state.loading = { ...state.loading, getReviews: false };
    state.error = { ...state.error, getReviews: false };
    state.reviews = reviews;
  },

  getReviewsError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getReviews: false };
    state.error = { ...state.error, getReviews: error };
  },

  getLocation: (
    state: LocationsContainerState,
    action: PayloadAction<{ location_id: string }>,
  ) => {
    state.loading = { ...state.loading, getLocation: true };
    state.error = { ...state.error, getLocation: false };
  },

  getLocationSuccess: (
    state: LocationsContainerState,
    { payload: { location } }: PayloadAction<{ location: ILocation }>,
  ) => {
    state.loading = { ...state.loading, getLocation: false };
    state.error = { ...state.error, getLocation: false };
    state.location = location;
  },

  getLocationError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getLocation: false };
    state.error = { ...state.error, getLocation: error };
  },

  getLocationsByMapCategory: (
    state: LocationsContainerState,
    action: PayloadAction<{
      sections: number[];
      categories: number[];
    }>,
  ) => {
    state.loading = { ...state.loading, locationsByMapCategory: true };
    state.error = { ...state.error, locationsByMapCategory: false };
  },

  getLocationsByMapCategorySuccess: (
    state: LocationsContainerState,
    { payload: { locations } }: PayloadAction<{ locations: ILocationsList }>,
  ) => {
    state.loading = { ...state.loading, locationsByMapCategory: false };
    state.error = { ...state.error, locationsByMapCategory: false };
    state.locationsByMapCategory = locations;
  },

  getLocationsByMapCategoryError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locationsByMapCategory: false };
    state.error = { ...state.error, locationsByMapCategory: error };
  },

  getLocationsByMap: (
    state: LocationsContainerState,
    action: PayloadAction<{
      latitude: number;
      longitude: number;
      distance: number;
    }>,
  ) => {
    state.loading = { ...state.loading, locationsByMap: true };
    state.error = { ...state.error, locationsByMap: false };
  },

  getLocationsByMapSuccess: (
    state: LocationsContainerState,
    { payload: { locations } }: PayloadAction<{ locations: ILocationsList }>,
  ) => {
    state.loading = { ...state.loading, locationsByMap: false };
    state.error = { ...state.error, locationsByMap: false };
    state.locationsByMap = locations;
  },

  getLocationsByMapError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locationsByMap: false };
    state.error = { ...state.error, locationsByMap: error };
  },
  getLocations: (
    state: LocationsContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, locations: true };
    state.error = { ...state.error, locations: false };
  },

  getLocationsSuccess: (
    state: LocationsContainerState,
    { payload: { locations } }: PayloadAction<{ locations: ILocationsList }>,
  ) => {
    state.loading = { ...state.loading, locations: false };
    state.error = { ...state.error, locations: false };
    state.locations = locations;
  },

  getLocationsError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locations: false };
    state.error = { ...state.error, locations: error };
  },
  searchLocations: (
    state: LocationsContainerState,
    action: PayloadAction<{
      only_offers: number;
      page?: number;
      refresh?: boolean;
      search_treatment: string;
      limit?: number;
      location_name?: string;
      search_tags?: Array<string>;
      search_postcode?: string;
      search_services?: string;
      search_category?: (string | null)[];
      search_date_from?: string;
      search_date_to?: string;
      search_time_from?: string;
      search_time_to?: string;
      search_type?: Array<string>;
      price_min?: number;
      max_price?: number;
      min_rating?: number;
      order_by?:
        | 'any'
        | 'newest'
        | 'recommended'
        | 'popularity'
        | 'rating'
        | 'price_desc'
        | 'price_asc'
        | 'discount';
    }>,
  ) => {
    state.loading = { ...state.loading, searchLocations: true };
    state.error = { ...state.error, searchLocations: false };
  },
  searchLocationsSuccess: (
    state: LocationsContainerState,
    {
      payload: { searchLocations, refresh },
    }: PayloadAction<{
      refresh: boolean;
      searchLocations: { totalPages: number; items: ILocationsList };
    }>,
  ) => {
    state.loading = { ...state.loading, searchLocations: false };
    state.error = { ...state.error, searchLocations: false };
    if (refresh) {
      state.searchLocations.items = searchLocations.items;
    } else {
      state.searchLocations.items = state.searchLocations.items.concat(
        searchLocations.items,
      );
    }
    state.searchLocations.totalPages = searchLocations.totalPages;
  },

  searchLocationsError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, searchLocations: false };
    state.error = { ...state.error, searchLocations: error };
  },
  getRecentlyViewedLocations: (
    state: LocationsContainerState,
    action: PayloadAction<{ location_id: string[] }>,
  ) => {
    state.loading = { ...state.loading, recentlyViewedLocations: true };
    state.error = { ...state.error, recentlyViewedLocations: false };
  },
  getRecentlyViewedLocationsSuccess: (
    state: LocationsContainerState,
    {
      payload: { recentlyViewedLocations },
    }: PayloadAction<{ recentlyViewedLocations: ILocationsList }>,
  ) => {
    state.loading = { ...state.loading, recentlyViewedLocations: false };
    state.error = { ...state.error, recentlyViewedLocations: false };
    state.recentlyViewedLocations = recentlyViewedLocations;
  },

  getRecentlyViewedLocationsError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, recentlyViewedLocations: false };
    state.error = { ...state.error, recentlyViewedLocations: error };
    state.recentlyViewedLocations = [];
  },
  getLocationsByCategory: (
    state: LocationsContainerState,
    action: PayloadAction<{
      category_id: string | (string | null)[];
    }>,
  ) => {
    state.loading = { ...state.loading, locationsByCategory: true };
    state.error = { ...state.error, locationsByCategory: false };
  },
  getLocationsByCategorySuccess: (
    state: LocationsContainerState,
    {
      payload: { locationsByCategory },
    }: PayloadAction<{ locationsByCategory: ILocationsList }>,
  ) => {
    state.loading = { ...state.loading, locationsByCategory: false };
    state.error = { ...state.error, locationsByCategory: false };
    state.locationsByCategory = locationsByCategory;
  },

  getLocationsByCategoryError: (
    state: LocationsContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locationsByCategory: false };
    state.error = { ...state.error, locationsByCategory: error };
    state.locationsByCategory = [];
  },
};
