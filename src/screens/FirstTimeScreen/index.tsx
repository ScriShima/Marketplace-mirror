import React, { useEffect, useRef } from 'react';
import { Animated, PermissionsAndroid, Platform } from 'react-native';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { SafeAreaView } from 'react-native-safe-area-context';
import LocationComponent from './LocationComponent';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import ChoosePreferenceComponent from './ChoosePreferenceComponent';
import Geolocation from '@react-native-community/geolocation';
import GiveGeoComponent from './GiveGeoComponent';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';
import { useRoute } from '@react-navigation/native';

const FirstTimeScreen: React.FC<IFirstTimeScreenProps> = ({}) => {
  const route = useRoute();
  // const data = route?.params?.data;
  const styles = makeStyles();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const fadeLocationAnim = useRef(new Animated.Value(0)).current;
  const blockMargin = 50;
  const geolocationTranslateAnim = useRef(
    new Animated.Value(blockMargin * 3),
  ).current;
  const choosePreferenceTranslateAnim = useRef(
    new Animated.Value(blockMargin * 2),
  ).current;
  const locationTranslateAnim = useRef(new Animated.Value(blockMargin)).current;

  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const { actions: locationActions } = useLocationsContainerSlice();

  async function requestLocation(value: any) {
    async function requestLocationPermission() {
      try {
        if (Platform.OS === 'android') {
          const permission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          );
          if (permission === PermissionsAndroid.RESULTS.DENIED) {
            return;
          }
        } else Geolocation.requestAuthorization();
        Geolocation.getCurrentPosition((data) => {
          dispatch(locationActions.setMyLocation({ coords: data.coords }));
        });
      } catch (err) {
        console.warn(err);
      }
    }

    if (value === 'no') return finish();

    await requestLocationPermission();

    finish();
  }

  function onChooseLocation() {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(locationTranslateAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(choosePreferenceTranslateAnim, {
      toValue: blockMargin,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }

  function onChoosePreference() {
    Animated.timing(fadeLocationAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(locationTranslateAnim, {
      toValue: -blockMargin,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(choosePreferenceTranslateAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(geolocationTranslateAnim, {
      toValue: blockMargin,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }

  function finish() {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.OFFERS as never,
        params: {
          // data
        },
      }),
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={{
          transform: [{ translateY: locationTranslateAnim }],
        }}>
        <LocationComponent onChoose={onChooseLocation} />
      </Animated.View>
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: choosePreferenceTranslateAnim }],
        }}>
        <ChoosePreferenceComponent onChoose={onChoosePreference} />
      </Animated.View>
      <Animated.View
        style={{
          opacity: fadeLocationAnim,
          transform: [{ translateY: geolocationTranslateAnim }],
        }}>
        <GiveGeoComponent onChoose={requestLocation} />
      </Animated.View>
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    paddingBottom: 0,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.l,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  titleContainer: {
    flexDirection: 'row',
  },
}));
export interface IFirstTimeScreenProps {}
export default FirstTimeScreen;
