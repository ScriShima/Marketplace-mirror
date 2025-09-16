import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
  StatusBar,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Platform,
  Linking,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';

import {
  ILocation,
  ILocationsContainerStateLoading,
} from 'containers/LocationsContainer/slice/types';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';

import LocationLoader from './components/LocationLoader';

import MapView, { Marker } from 'react-native-maps';

const LocationExtendedDetailsScreen: React.FC<ILocationDetailsProps> = ({}) => {
  const { actions, selectors } = useLocationsContainerSlice();
  const location = useSelector(selectors.location) as ILocation;
  const loading = useSelector(
    selectors.loading,
  ) as ILocationsContainerStateLoading;

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { location: selectedLocation, services: selectedServices } =
    useSelector(currentBookingSelectors.booking) as IBooking;

  if (loading.getLocation) {
    return <LocationLoader />;
  }

  function goToExternalMap() {
    if (!selectedLocation?.geo) return;

    const lat = Number(selectedLocation?.geo?.lat || 0);
    const lng = Number(selectedLocation?.geo?.lon || 0);
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${lng}`;
    const label = selectedLocation.address;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    if (url) Linking.openURL(url);
  }
  return (
    // <ScrollView style={styles.container}>
    <>
      {location && (
        <>
          {/* {Platform.OS == 'ios' && ( */}
          <View style={{ height: 150 }}>
            {selectedLocation?.geo && (
              <MapView
                onPress={goToExternalMap}
                style={{ ...StyleSheet.absoluteFillObject }}
                initialRegion={{
                  latitude: Number(selectedLocation?.geo?.lat || 0),
                  longitude: Number(selectedLocation?.geo?.lon || 0),
                  latitudeDelta: 0.01922,
                  longitudeDelta: 0.01421,
                }}>
                <Marker
                  coordinate={{
                    latitude: Number(selectedLocation?.geo.lat),
                    longitude: Number(selectedLocation?.geo.lon),
                  }}></Marker>
              </MapView>
            )}
          </View>
          {/* )} */}
          {/* <LocationCard location={location} /> */}
        </>
      )}
    </>
    // </ScrollView>
  );
};

export interface ILocationDetailsProps {}
export default LocationExtendedDetailsScreen;
