/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import {
  IPopularTreatement,
  IServicesSection,
} from 'containers/ServicesContainer/slice/types';
import { IOrderByTypes, SearchLocationsContainerState } from './types';

export const initialState: SearchLocationsContainerState = {
  selectedPostCode: '',
  searchString: '',
  orderBy: 'any',
  locationSearch: '',
  startTimeDate: new Date(),
  endTimeDate: new Date(),
  selectedDate: [],
  maxRating: 0,
  maxPrice: 1000,
  selectedSection: null,
  selectedPopularTreatement: null,
  searchHistory: [],
  onlyOffers: false,
  selectedSections: [],
};

export default {
  setSelectedPostCode: (
    state: SearchLocationsContainerState,
    {
      payload: { selectedPostCode },
    }: PayloadAction<{ selectedPostCode: string }>,
  ) => {
    state.selectedPostCode = selectedPostCode;
  },

  setSearchText: (
    state: SearchLocationsContainerState,
    { payload: { text } }: PayloadAction<{ text: string }>,
  ) => {
    state.searchString = text;
  },
  setLocationSearch: (
    state: SearchLocationsContainerState,
    { payload: { text } }: PayloadAction<{ text: string }>,
  ) => {
    state.locationSearch = text;
  },

  persistSearchHistory: (
    state: SearchLocationsContainerState,
    { payload: { text } }: PayloadAction<{ text: string }>,
  ) => {
    state.searchString = text;
  },

  rehydrateSearchHistory: (
    state: SearchLocationsContainerState,
    _: PayloadAction<any>,
  ) => {},

  rehydrateSearchHistorySuccess: (
    state: SearchLocationsContainerState,
    {
      payload: { searchHistory },
    }: PayloadAction<{ searchHistory: Array<string> }>,
  ) => {
    state.searchHistory = searchHistory;
  },

  setOrderBy: (
    state: SearchLocationsContainerState,
    { payload: { orderBy } }: PayloadAction<{ orderBy: IOrderByTypes }>,
  ) => {
    state.orderBy = orderBy;
  },

  setStartTimeDate: (
    state: SearchLocationsContainerState,
    {
      payload: { startTimeDate },
    }: PayloadAction<{ startTimeDate: Date | null }>,
  ) => {
    state.startTimeDate = startTimeDate;
  },

  setEndTimeDate: (
    state: SearchLocationsContainerState,
    { payload: { endTimeDate } }: PayloadAction<{ endTimeDate: Date | null }>,
  ) => {
    state.endTimeDate = endTimeDate;
  },

  setSelectedDate: (
    state: SearchLocationsContainerState,
    { payload: { date } }: PayloadAction<{ date: string[] }>,
  ) => {
    state.selectedDate = Array.isArray(date) ? date.sort() : date;
  },

  setMaxRating: (
    state: SearchLocationsContainerState,
    { payload: { maxRating } }: PayloadAction<{ maxRating: number }>,
  ) => {
    state.maxRating = maxRating;
  },
  setOnlyOffers: (
    state: SearchLocationsContainerState,
    { payload: { onlyOffers } }: PayloadAction<{ onlyOffers: boolean }>,
  ) => {
    state.onlyOffers = onlyOffers;
  },

  setmaxPrice: (
    state: SearchLocationsContainerState,
    { payload: { maxPrice } }: PayloadAction<{ maxPrice: number }>,
  ) => {
    state.maxPrice = maxPrice;
  },
  setSelectedServicesSection: (
    state: SearchLocationsContainerState,
    {
      payload: { selectedSection, refresh },
    }: PayloadAction<{
      selectedSection?: IServicesSection | null;
      refresh?: boolean;
    }>,
  ) => {
    let newSelectedSections: IServicesSection[] = refresh
      ? []
      : state.selectedSections || [];

    if (selectedSection !== null) {
      const isSelected = newSelectedSections?.find(
        (item) => item.id === selectedSection.id,
      );

      newSelectedSections = newSelectedSections?.filter(
        (item) => item.id !== selectedSection.id,
      );
      if (!isSelected) newSelectedSections?.push(selectedSection);
    }
    state.selectedSection = selectedSection;
    state.selectedSections = newSelectedSections || [];
  },
  setSelectedPopularTreatment: (
    state: SearchLocationsContainerState,
    {
      payload: { popularTreatement },
    }: PayloadAction<{ popularTreatement?: IPopularTreatement | null }>,
  ) => {
    state.selectedPopularTreatement = popularTreatement;
  },
};
