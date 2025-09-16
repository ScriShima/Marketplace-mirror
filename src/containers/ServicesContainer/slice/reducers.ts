/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import {
  IPopularTreatement,
  IPopularTreatementList,
  ISectionsMap,
  IServicesCategoriesList,
  IServicesList,
  IServicesSection,
  IServicesSectionsList,
  IServicesWithCategoriesList,
  ITreeSectionList,
  ServicesContainerState,
} from './types';

export const initialState: ServicesContainerState = {
  loading: {
    servicesSections: false,
    servicesCategories: false,
    services: false,
    popularTreatements: false,
    servicesTree: false,
    locationsMap: false,
    currentLocationMap: false,
    locationsMapDiscounted: false,
  },
  error: {
    servicesSections: false,
    servicesCategories: false,
    services: false,
    popularTreatements: false,
    servicesTree: false,
    locationsMap: false,
    currentLocationMap: false,
    locationsMapDiscounted: false,
  },
  servicesSections: [],
  // selectedSection: null,
  servicesCategories: [],
  // selectedCategory: null,
  services: [],
  popularTreatements: [],
  // selectedPopularTreatement: null,
  servicesTree: [],
  locationsMap: [],
  locationsMapDiscounted: [],
  currentLocationMap: [],
  locationsMapPage: 10,
  locationsMapPageDiscounted: 10,
};

export default {
  nullifyServices: (
    state: ServicesContainerState,
    action: PayloadAction<{}>,
  ) => {
    state.services = [];
    state.servicesTree = [];
  },
  getServicesTree: (
    state: ServicesContainerState,
    action: PayloadAction<{ location_id: string }>,
  ) => {
    state.loading = { ...state.loading, servicesTree: true };
    state.error = { ...state.error, servicesTree: false };
  },

  getServicesTreeSuccess: (
    state: ServicesContainerState,
    {
      payload: { servicesTree },
    }: PayloadAction<{ servicesTree: ITreeSectionList }>,
  ) => {
    state.loading = { ...state.loading, servicesTree: false };
    state.error = { ...state.error, servicesTree: false };
    state.servicesTree = servicesTree;
  },

  getServicesTreeError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, servicesTree: false };
    state.error = { ...state.error, servicesTree: error };
  },

  setServicecategoryShown: (
    state: ServicesContainerState,
    { payload: { id } }: PayloadAction<{ id?: string | string[] }>,
  ) => {
    state.servicesTree = state.servicesTree.map((category) => {
      return {
        ...category,
        dataShown:
          id?.includes && id.includes(category.id)
            ? !category.dataShown
            : category.dataShown,
      };
    });
  },

  getMostPopularTreatments: (
    state: ServicesContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, popularTreatements: true };
    state.error = { ...state.error, popularTreatements: false };
  },

  getMostPopularTreatmentsSuccess: (
    state: ServicesContainerState,
    {
      payload: { popularTreatements },
    }: PayloadAction<{ popularTreatements: IPopularTreatementList }>,
  ) => {
    state.loading = { ...state.loading, popularTreatements: false };
    state.error = { ...state.error, popularTreatements: false };
    state.popularTreatements = popularTreatements;
  },

  getMostPopularTreatmentsError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, popularTreatements: false };
    state.error = { ...state.error, popularTreatements: error };
  },

  // setSelectedPopularTreatment: (
  //   state: ServicesContainerState,
  //   {
  //     payload: { popularTreatement },
  //   }: PayloadAction<{ popularTreatement: IPopularTreatement }>,
  // ) => {
  //   state.selectedPopularTreatement = popularTreatement;
  // },

  getServices: (
    state: ServicesContainerState,
    action: PayloadAction<{
      location_id: string;
      limit?: number;
      offset?: number;
      search?: string;
    }>,
  ) => {
    state.loading = { ...state.loading, services: true };
    state.error = { ...state.error, services: false };
  },

  getServicesSuccess: (
    state: ServicesContainerState,
    { payload: { services } }: PayloadAction<{ services: IServicesList }>,
  ) => {
    state.loading = { ...state.loading, services: false };
    state.error = { ...state.error, services: false };
    state.services = services;
  },

  getServicesError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, services: false };
    state.error = { ...state.error, services: error };
  },

  getServicesCategories: (
    state: ServicesContainerState,
    action: PayloadAction<{ section_id: string | (string | null)[] }>,
  ) => {
    state.loading = { ...state.loading, servicesCategories: true };
    state.error = { ...state.error, servicesCategories: false };
  },

  getServicesCategoriesSuccess: (
    state: ServicesContainerState,
    {
      payload: { servicesCategories },
    }: PayloadAction<{ servicesCategories: IServicesCategoriesList }>,
  ) => {
    state.loading = { ...state.loading, servicesCategories: false };
    state.error = { ...state.error, servicesCategories: false };
    state.servicesCategories = servicesCategories;
  },

  getServicesCategoriesError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, servicesCategories: false };
    state.error = { ...state.error, servicesCategories: error };
  },

  getCurrentLocationMap: (
    state: ServicesContainerState,
    action: PayloadAction<{
      location_id: string;
    }>,
  ) => {
    state.loading = { ...state.loading, currentLocationMap: true };
    state.error = { ...state.error, currentLocationMap: false };
  },

  getCurrentLocationMapSuccess: (
    state: ServicesContainerState,
    {
      payload: { currentLocationMap },
    }: PayloadAction<{ currentLocationMap: ISectionsMap[] }>,
  ) => {
    state.loading = { ...state.loading, currentLocationMap: false };
    state.error = { ...state.error, currentLocationMap: false };
    state.currentLocationMap = Object.values(currentLocationMap);
  },

  getCurrentLocationMapError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locationsMap: false };
    state.error = { ...state.error, locationsMap: error };
  },
  getLocationsMap: (
    state: ServicesContainerState,
    action: PayloadAction<{
      categories_page?: number;
      categories_limit?: number;
      sections?: (string | null)[];
      discounted_only?: boolean;
      refresh?: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, locationsMap: true };
    state.error = { ...state.error, locationsMap: false };
  },

  getLocationsMapSuccess: (
    state: ServicesContainerState,
    {
      payload: { locationsMap, discounted, page, refresh },
    }: PayloadAction<{
      locationsMap: ISectionsMap[];
      discounted: boolean;
      page: number;
      refresh?: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, locationsMap: false };
    state.error = { ...state.error, locationsMap: false };

    if (discounted) {
      if (refresh) {
        state.locationsMapDiscounted = locationsMap;
      } else {
        state.locationsMapDiscounted =
          state.locationsMapDiscounted.concat(locationsMap);
      }
      state.locationsMapPageDiscounted = page;
    } else {
      if (refresh) {
        state.locationsMap = locationsMap;
      } else {
        state.locationsMap = state.locationsMap.concat(locationsMap);
      }
      state.locationsMapPage = page;
    }
  },

  getLocationsMapError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, locationsMap: false };
    state.error = { ...state.error, locationsMap: error };
  },

  getServicesSections: (
    state: ServicesContainerState,
    action: PayloadAction<{ location_id?: string }>,
  ) => {
    state.loading = { ...state.loading, servicesSections: true };
    state.error = { ...state.error, servicesSections: false };
  },

  getServicesSectionsSuccess: (
    state: ServicesContainerState,
    {
      payload: { servicesSections },
    }: PayloadAction<{ servicesSections: IServicesSectionsList }>,
  ) => {
    state.loading = { ...state.loading, servicesSections: false };
    state.error = { ...state.error, servicesSections: false };
    state.servicesSections = servicesSections;
  },

  getServicesSectionsError: (
    state: ServicesContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, servicesSections: false };
    state.error = { ...state.error, servicesSections: error };
  },

  // setSelectedServicesSection: (
  //   state: ServicesContainerState,
  //   {
  //     payload: { selectedSection },
  //   }: PayloadAction<{ selectedSection: IServicesSection }>,
  // ) => {
  //   state.selectedSection = selectedSection;
  // },
};
