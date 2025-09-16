/** UNSAFE_REMOVE_IMPORT */
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { TopRatedLocationsState } from 'containers/TopRatedLocations/slice/types';
import { SearchLocationsContainerState } from 'containers/SearchLocationsContainer/slice/types';
import { PostCodeContainerState } from 'containers/PostCodeContainer/slice/types';
import { FavouritesContainerState } from 'containers/FavouritesContainer/slice/types';
import { CurrencyContainerState } from 'containers/CurrencyContainer/slice/types';
import { LocationsContainerState } from 'containers/LocationsContainer/slice/types';
import { ServicesContainerState } from 'containers/ServicesContainer/slice/types';
import { HistoryContainerState } from 'containers/HistoryContainer/slice/types';
import { AddressesContainerState } from 'containers/AddressesContainer/slice/types';
import { StaffListContainerState } from 'containers/StaffListContainer/slice/types';
import { CurrentBookingHelperState } from 'containers/CurrentBookingHelper/slice/types';

// import { GetLocationsState } from 'containers/GetLocations/slice/types';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';

import { AuthHelperState } from 'containers/AuthHelper/slice/types';
import { NavigationProviderState } from 'providers/NavigationProvider/slice/types';
export interface RootState {
  PaymentContainer: PaymentContainerState;
  TopRatedLocations: TopRatedLocationsState;
  SearchLocationsContainer: SearchLocationsContainerState;
  PostCodeContainer: PostCodeContainerState;
  FavouritesContainer: FavouritesContainerState;
  CurrencyContainer: CurrencyContainerState;
  LocationsContainer: LocationsContainerState;
  ServicesContainer: ServicesContainerState;
  // GetLocations: GetLocationsState;
  HistoryContainer: HistoryContainerState;

  AddressesContainer: AddressesContainerState;
  StaffListContainer: StaffListContainerState;
  CurrentBookingHelper: CurrentBookingHelperState;
  NavigationProvider: NavigationProviderState;
  CurrentBooking: CurrentBookingState;
  authHelper: AuthHelperState;
}
