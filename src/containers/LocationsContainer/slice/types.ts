import {
  IService,
  IServicesList,
} from 'containers/ServicesContainer/slice/types';

export type ILocation = {
  tags: any;
  id: string | null;
  business_alias: string | null;
  location_id: string | null;
  title: string | null;
  company_name: string | null;
  avatar: string;
  description: string | null;
  about_us: string | null;
  address: string | null;
  address2: string | null;
  post_code: string | null;
  city: string | null;
  state: string | null;
  email: string | null;
  phone: string | null;
  price_rating: string | null;
  type: string | null;
  is_deleted: string | null;
  public: string | null;
  rating: string | null;
  review_count: string | null;
  service_count: string | null;
  marketplace_salon: string | null;
  close_date: string | null;
  time_zone: string | null;
  client_id: string | null;
  server_id: string | null;
  open_time: string | null;
  close_time: string | null;
  pictures?: Array<string>;
  services?: Array<IService>;
  geo?: { lat: number; lon: number };
  latitude?: number;
  longitude?: number;
  category: string;
};
export type ILocationsList = Array<ILocation>;

export type IReview = {
  review_id: string;
  name: string;
  stars: string;
  message: string;
};

export type ITag = {
  id: string;
  tag: string;
  description: string | null;
  parent_tags: null | any[];
};
export type IReviewsList = Array<IReview>;

export type ILocationsContainerStateLoading = {
  locations: boolean;
  getLocation: boolean;
  getReviews: boolean;
  marketplaceTags: boolean;
  searchLocations: boolean;
  locationsByCategory: boolean;
  recentlyViewedLocations: boolean;
  locationsByMap: boolean;
  updateMyLocation: any;
  setMyLocation: boolean;
  tags: boolean;
  locationsByMapCategory: boolean;
};

export type IMarketPlaceTagsList = Array<IMarketPlaceTag>;
export type IMarketPlaceTag = {
  id: string | null;
  tag: string | null;
  description: string | null;
  parent_tags: string | null;
};

export type ILongLat = {
  latitude: number;
  longitude: number;
};
export interface LocationsContainerState {
  loading: ILocationsContainerStateLoading;
  error: {
    locations: any;
    getLocation: any;
    getReviews: any;
    marketplaceTags: any;
    searchLocations: any;
    locationsByCategory: any;
    recentlyViewedLocations: any;
    locationsByMap: any;
    setMyLocation: any;
    updateMyLocation: any;
    locationsByMapCategory: any;
  };
  locations: ILocationsList;
  searchLocations: {
    totalPages: number;
    items: ILocationsList;
  };
  location: ILocation | null;
  reviews: IReviewsList;
  marketplaceTags: IMarketPlaceTagsList;
  locationsByCategory: ILocationsList;
  recentlyViewedLocations: any;
  locationsByMap: ILocationsList;
  myLocation: null | ILongLat;
  locationsByMapCategory: ILocationsList;
}
