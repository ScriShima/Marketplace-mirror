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
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import JSONTree from 'react-native-json-tree';
import LocationCard from './components/v2/LocationCard';
import Reviews from './components/Reviews';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ILocation,
  ILocationsContainerStateLoading,
} from 'containers/LocationsContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import ServiceListComponent from './components/v2/ServiceListComponent';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import BookNowComponent from 'components/BookNowComponent';
import LocationLoader from './components/LocationLoader';

import {
  IService,
  IServicesContainerStateLoading,
} from 'containers/ServicesContainer/slice/types';
// import ServicesLoader from './components/ServicesLoader';
import LocationCardActions from './components/v2/LocationCardActions';
import { loadState, saveState } from 'utils/localStorage';
import { translate } from 'i18n';
import messages from './messages';
import SearchedServices from './components/SearchedServices';
import { useNavigation } from '@react-navigation/native';

const LocationDetailsScreen: React.FC<ILocationDetailsProps> = ({ route }) => {
  const { location_id, services, searchServices } = route.params || {};
  const { actions, selectors } = useLocationsContainerSlice();
  const navigation = useNavigation();

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const location = useSelector(selectors.location) as ILocation;
  const loading = useSelector(
    selectors.loading,
  ) as ILocationsContainerStateLoading;

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const {
    actions: servicesContainerActions,
    selectors: servicesContainerSelectors,
  } = useServicesContainerSlice();

  const { actions: locationActions } = useLocationsContainerSlice();
  const [page, setPage] = useState(0);

  const serviceContainerLoading = useSelector(
    servicesContainerSelectors.loading,
  ) as IServicesContainerStateLoading;

  const { location: selectedLocation, services: selectedServices } =
    useSelector(currentBookingSelectors.booking) as IBooking;

  const reviews = useSelector(selectors.reviews);

  useEffect(() => {
    async function saveRecentlyViewed() {
      const recentlyViewed = await loadState('recentlyViewed');

      await saveState('recentlyViewed', [
        location_id,
        ...(recentlyViewed?.filter((id: string) => id !== location_id) || []),
      ]);
    }

    saveRecentlyViewed();

    dispatch(currentBookingActions.intiateBooking({}));
    dispatch(actions.getLocation({ location_id: location_id || '' }));
    dispatch(actions.getReviews({ location_id: location_id || '' }));
    if (services)
      dispatch(
        currentBookingActions.addServices({
          services: services.filter((service) => service.id) as IService[],
        }),
      );
  }, []);

  useEffect(() => {
    dispatch(
      servicesContainerActions.getServicesTree({
        location_id: location_id || '',
      }),
    );
  }, []);

  useEffect(() => {
    if (!selectedLocation && location) {
      dispatch(currentBookingActions.setLocation({ location }));
    }
  }, [location]);

  useEffect(() => {
    navigation.addListener('beforeRemove', (e: any) => {
      //clear setInterval here and go back
      console.log(e);
      if (['POP', 'GO_BACK'].includes(e.data.action.type)) {
        dispatch(locationActions.nullifyLocation({}));
        dispatch(currentBookingActions.nullifyBooking({}));
        dispatch(servicesContainerActions.nullifyServices({}));
      }
    });
    return () => {
      navigation.removeListener('beforeRemove', () => {});
    };
  }, []);

  function onEndReached() {
    if (serviceContainerLoading.services) return;
    const newPage = page + 1;

    setPage(newPage);
  }

  if (loading.getLocation) {
    return <LocationLoader />;
  }
  return (
    <View
      style={[
        styles.container,
        !!selectedServices.length && {
          paddingBottom: 70 + theme.insets.bottom,
        },
      ]}>
      <ServiceListComponent
        onEndReached={onEndReached}
        header={{
          title: 'LocationHeader',
          data: [
            {
              key: 'locationHeader',
              component: (
                <>
                  {location && <LocationCard location={location} />}
                  {location && <LocationCardActions location={location} />}
                  {location &&
                    !!searchServices?.length &&
                    Number(searchServices[0].id) !== -1 && (
                      <SearchedServices
                        searchServices={searchServices}></SearchedServices>
                    )}
                </>
              ),
            },
          ],
          renderItem: ({ item }) => (
            <View key={item.key}>{item.component}</View>
          ),
        }}
      />

      {!!selectedServices.length && (
        <BookNowComponent
          customButtonTitle={translate(
            messages.checkAvailability.scope,
            messages.checkAvailability.options,
          )}
          step={1}
          buttonDisabled={selectedServices.length == 0}
        />
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    // paddingBottom: 70 + theme.insets.bottom,
    ...theme.defaultShadow,
  },
  spinner: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
export interface ILocationDetailsProps {}
export default LocationDetailsScreen;
