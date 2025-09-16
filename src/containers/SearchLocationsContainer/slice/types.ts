import {
  IPopularTreatement,
  IServicesSection,
} from 'containers/ServicesContainer/slice/types';

export type IOrderByTypes =
  | 'any'
  | 'newest'
  | 'recommended'
  | 'popularity'
  | 'rating'
  | 'price_desc'
  | 'price_asc'
  | 'discount';

export interface SearchLocationsContainerState {
  selectedPostCode: string;
  searchString: string;
  locationSearch: string;
  searchHistory: Array<string>;
  orderBy: IOrderByTypes;
  startTimeDate: Date | null;
  endTimeDate: Date | null;
  selectedDate: string[];
  maxRating: number;
  maxPrice: number;
  onlyOffers: boolean;
  selectedSection?: IServicesSection | null;
  selectedSections?: IServicesSection[];
  selectedPopularTreatement?: IPopularTreatement | null;
}
