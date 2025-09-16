import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  PermissionsAndroid,
  Platform,
} from 'react-native';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import messages from '../../messages';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import Geolocation from '@react-native-community/geolocation';
import { useDispatch, useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { ILocationsContainerStateLoading } from 'containers/LocationsContainer/slice/types';
import { useIsFocused } from '@react-navigation/native';
import DeviceInfo, { LocationProviderInfo } from 'react-native-device-info';
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';

const AskForLocationComponent: React.FC<
  IAskForLocationComponentProps
> = ({}) => {
  const isFocused = useIsFocused();
  const [locationGranted, setLocationGranted] = useState<null | boolean>(null);
  const dispatch = useDispatch();
  const { selectors: locationSelectors, actions: locationActions } =
    useLocationsContainerSlice();

  const loading = useSelector(
    locationSelectors.loading,
  ) as ILocationsContainerStateLoading;

  const myLocation = useSelector(
    locationSelectors.myLocation,
  ) as ILocationsContainerStateLoading;

  let watchId: number;

  const [isLocationEnabled, setIsLocationEnabled] = useState(
    DeviceInfo.isLocationEnabledSync(),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLocationEnabled(DeviceInfo.isLocationEnabledSync());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (locationGranted !== true)
      return typeof watchId === 'number'
        ? () => Geolocation.clearWatch(watchId)
        : undefined;

    watchId = Geolocation.watchPosition(
      (data) => {
        dispatch(locationActions.setMyLocation({ coords: data.coords }));
      },
      (e) => {
        setLocationGranted(null);
      },
    );
    return () => Geolocation.clearWatch(watchId);
  }, [locationGranted, isLocationEnabled]);

  async function requestLocation() {
    console.log('requestLocation');
    try {
      if (Platform.OS === 'android') {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
          interval: 10000,
          fastInterval: 5000,
        });
        if (permission === 'denied') {
          return setLocationGranted(null);
          // show some message
        } else if (permission === 'never_ask_again') {
          return setLocationGranted(false);
        }

        setLocationGranted(true);
      } else Geolocation.requestAuthorization();

      // Geolocation.getCurrentPosition((data) => {
      //   dispatch(locationActions.setMyLocation({ coords: data.coords }));
      // });
    } catch (err) {
      console.warn(err);
    }
  }
  useEffect(() => {
    if (locationGranted !== null) requestLocation();
    if (myLocation !== null) {
      setLocationGranted(true);
    }
  }, [isFocused, myLocation]);

  const theme = useTheme();
  const styles = makeStyles();
  if (locationGranted !== null) return null;
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{
            fontSize: theme.fontSizes.medium,
            marginRight: theme.space.s,
          }}>
          {translate(
            messages.shareLocation.scope,
            messages.enableLocation.options,
          )}
        </FormattedMessage>
        <FontAwesome5Icon
          color={theme.colors.attention}
          size={20}
          name="location-arrow"></FontAwesome5Icon>
      </View>
      <FormattedMessage
        style={{ paddingVertical: theme.space.s }}
        customFontFamily="POPPINS_MEDIUM">
        {translate(
          messages.shareLocationToReceiveOffers.scope,
          messages.shareLocationToReceiveOffers.options,
        )}
      </FormattedMessage>
      <ActionButton
        loading={loading.setMyLocation}
        onPress={requestLocation}
        title={translate(
          messages.enableLocation.scope,
          messages.enableLocation.options,
        )}></ActionButton>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    margin: theme.space.s,
    padding: theme.space.s,
    backgroundColor: theme.colors.background,
    borderRadius: theme.space.s,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
}));
export interface IAskForLocationComponentProps {}
export default AskForLocationComponent;
