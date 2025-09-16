import { ILocationsList } from 'containers/LocationsContainer/slice/types';

export type ITopRatedLocationsState = {
  getLocationsTypes: boolean;
};

export type ITopRatedLocations = Map<
  string,
  {
    locations: ILocationsList;
    loading: boolean;
    error: any;
  }
>;

export interface TopRatedLocationsState {
  loading: ITopRatedLocationsState;
  error: {
    getLocationsTypes: any;
  };
  locationsTypes: Array<string>;
  topRatedLocations: ITopRatedLocations;
}
