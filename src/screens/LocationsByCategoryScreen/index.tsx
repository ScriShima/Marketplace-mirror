import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
  StatusBar,
  ImageBackground,
  RefreshControl,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import JSONTree from 'react-native-json-tree';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ILocation,
  ILocationsContainerStateLoading,
  ILocationsList,
} from 'containers/LocationsContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import BookNowComponent from 'components/BookNowComponent';

import {
  IService,
  IServicesContainerStateLoading,
} from 'containers/ServicesContainer/slice/types';
// import ServicesLoader from './components/ServicesLoader';

import { loadState, saveState } from 'utils/localStorage';
import { translate } from 'i18n';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import LocationCardComponent from 'screens/ExploreScreen/components/LocationCardComponent';

const LocationsByCategoryScreen: React.FC<ILocationsByCategoryProps> = ({
  route,
}) => {
  const { category_id, section_id } = route.params || {};
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const {
    selectors: locationsContainerSelectors,
    actions: locationsContainerActions,
  } = useLocationsContainerSlice();

  const [refreshing, setRefreshing] = useState(false);

  const locations = useSelector(
    locationsContainerSelectors.locationsByMapCategory,
  ) as ILocationsList;

  const loading = useSelector(locationsContainerSelectors['loading']) as {
    locationsByMapCategory: boolean;
  };

  function getLocations() {
    dispatch(
      locationsContainerActions.getLocationsByMapCategory({
        sections: [section_id],
        categories: [category_id],
      }),
    );
  }

  useEffect(() => {
    getLocations();
  }, []);

  function refresh() {
    getLocations();
  }

  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={loading.locationsByMapCategory}
          onRefresh={() => refresh()}></RefreshControl>
      }>
      {!loading.locationsByMapCategory &&
        locations.map((location) => (
          <LocationCardComponent location={location} key={location.id} />
        ))}
    </ScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    // paddingBottom: 70 + theme.insets.bottom,
  },
  spinner: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
export interface ILocationsByCategoryProps {
  route: { params: { category_id: number; section_id: number } };
}
export default LocationsByCategoryScreen;
