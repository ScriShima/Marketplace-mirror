import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Platform,
  Animated,
} from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import {
  ILocation,
  ILocationsList,
} from 'containers/LocationsContainer/slice/types';
import { useDispatch, useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Geolocation from '@react-native-community/geolocation';

import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { SCREENS } from 'navigators/constants';
import { ActionButton } from 'components/ActionButton';
import StarBlock from 'components/RatingBlock';
import FastImage from 'react-native-fast-image';

const { width, height } = Dimensions.get('screen');

const HomeMap = ({ closeMap }: { closeMap: () => void }) => {
  //   const { t } = useTranslation();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const [modalVisible, setModalVisible] = useState(false);
  const [initialRegion, setInitialRegion] = useState({
    latitude: 51.509865,
    longitude: -0.118092,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  });
  // For View List
  const ModalizeRef = useRef(null);
  const mapRef = useRef(null);

  const { actions, selectors } = useLocationsContainerSlice();

  const { actions: navigationActions } = useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const locations = useSelector(selectors.searchLocations) as ILocationsList;
  const locationMap = useSelector(selectors.locationsByMap) as ILocationsList;

  function searchInLocation() {
    if (!mapRef.current) return;
    let coords = mapRef.current.__lastRegion;
    if (!coords) coords = initialRegion;
    if (!coords) return;

    dispatch(
      actions.getLocationsByMap({
        latitude: coords.latitude,
        longitude: coords.longitude,
        distance: Math.round(
          ((coords.latitudeDelta + coords.longitudeDelta) / 2) * 50,
        ),
      }),
    );
  }

  useEffect(() => {
    async function start() {
      try {
        Geolocation.getCurrentPosition((info) => {
          setInitialRegion({
            latitude: Number(info.coords.latitude),
            longitude: Number(info.coords.longitude),
            latitudeDelta: 0.5,
            longitudeDelta: 0.5,
          });
        });
      } catch {}
      setTimeout(() => {
        searchInLocation();
      }, 500);
    }
    start();
  }, []);

  function goToLocation(location: ILocation) {
    dispatch(
      currentBookingActions.setLocation({
        location: location,
      }),
    );
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: { location_id: location?.id },
      }),
    );
  }

  function goToMapLocation(e: any) {
    let xOffset = e.nativeEvent.contentOffset.x;
    let contentWidth = e.nativeEvent.contentSize.width;
    let value = xOffset / contentWidth;

    const { latitude, longitude } =
      locationMap[Math.round(value * locationMap.length)];
    mapRef.current &&
      mapRef.current.animateToRegion({
        latitude,
        longitude,
      });
  }

  return (
    <View>
      <ActionButton title="close" onPress={closeMap}></ActionButton>
      <MapView
        loadingEnabled
        toolbarEnabled
        mapType="standard"
        onRegionChangeComplete={searchInLocation}
        ref={mapRef}
        provider={Platform.OS === 'ios' ? undefined : PROVIDER_GOOGLE} // remove if not using Google Maps
        style={styles.map}
        initialRegion={initialRegion}>
        {locationMap?.map((item, index) => (
          <MapView.Marker
            key={index}
            coordinate={{
              latitude: Number(item.latitude) || 0,
              longitude: Number(item.longitude) || 0,
            }}
            onPress={() => goToLocation(item)}
            title={item.title}
            description={item.address}
          />
        ))}
      </MapView>
      <Animated.View
        style={[
          {
            justifyContent: 'center',
            width: '100%',
            position: 'absolute',
            top: 30,
            flexDirection: 'row',
          },
        ]}>
        {/* <TouchableOpacity
          onPress={searchInLocation}
          style={{
            backgroundColor: theme.colors.background,
            borderWidth: 1,
            borderRadius: theme.space.s,
            padding: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <FormattedMessage
            style={{ fontSize: theme.fontSizes.large }}
            customFontFamily="POPPINS_MEDIUM"
            {...messages.searchInThisLocation}></FormattedMessage>
        </TouchableOpacity> */}
      </Animated.View>
      {/* Shown in DownSide of Map */}
      <View style={styles.flatView}>
        <FlatList
          pagingEnabled
          snapToInterval={width * 0.8 + theme.space.m}
          data={locationMap}
          keyExtractor={(value, index) => index.toString()}
          style={{ marginBottom: theme.space.m, paddingLeft: theme.space.l }}
          contentContainerStyle={{ paddingHorizontal: theme.space.l }}
          onMomentumScrollEnd={(e) => goToMapLocation(e)}
          horizontal={true}
          scrollEnabled={true}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item, index }) => {
            const parsedRating =
              parseInt(item.rating || '0') > 5
                ? parseInt(item.rating || '0') / 2
                : parseInt(item.rating || '0');
            return (
              <TouchableOpacity
                onPress={() => goToLocation(item)}
                style={{
                  width: width * 0.8,
                  height: 100,
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.space.s,
                  marginRight: theme.space.m,
                  // marginLeft: index === 0 ? theme.space.l : 0,
                  flexDirection: 'row',
                  padding: theme.space.s,
                }}>
                <FastImage
                  style={{
                    flex: 1,
                    borderRadius: theme.space.s,
                    marginRight: theme.space.s,
                  }}
                  source={{ uri: item.avatar }}
                />
                <View style={{ flex: 2 }}>
                  <FormattedMessage
                    numberOfLines={1}
                    style={{ fontSize: theme.fontSizes.small }}
                    customFontFamily="POPPINS_MEDIUM">
                    {item.title}
                  </FormattedMessage>
                  <FormattedMessage
                    numberOfLines={2}
                    style={{
                      fontSize: theme.fontSizes.xsmall,
                      color: theme.colors.grayColor,
                    }}
                    customFontFamily="POPPINS_MEDIUM">
                    {item.address}
                  </FormattedMessage>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '100%',
                    }}>
                    <FormattedMessage
                      style={{
                        color: '#f1c40f',
                        fontSize: theme.fontSizes.small,
                        fontWeight: '700',
                        paddingRight: 4,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      {parsedRating.toFixed(1)}
                    </FormattedMessage>

                    <StarBlock
                      imageSize={theme.fontSizes.small}
                      rating={parsedRating}
                      noNumber={true}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

export default HomeMap;

const makeStyles = makeStyleSheet((theme) => ({
  map: {
    height: height - theme.insets.bottom - 51,
    marginTop: 10,
  },
  Image: {
    width: width * 0.07,
    height: width * 0.07,
  },
  Round: {
    flex: 1,
    position: 'absolute',
    top: height * 0.4,
    right: width * 0.05,
    shadowOffset: { width: 0, height: 3.09 },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1,
    shadowRadius: 16.2,
  },
  RoundIcon: {
    backgroundColor: theme.colors.background,
    padding: 10,
    borderRadius: 50,
    width: width * 0.12,
    alignSelf: 'flex-end',
    marginBottom: width * 0.02,
    elevation: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ViewLIstMainView: {
    width: width * 0.33,
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 25,
    elevation: 15,
  },
  ModalStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: height * 0.82,
    flex: 1,
  },
  Container: {
    backgroundColor: theme.colors.background,
    width: width,
    paddingHorizontal: 20,
    flex: 1,
  },
  modelView: {
    alignItems: 'center',
    paddingTop: width * 0.05,
  },
  flatView: {
    position: 'absolute',
    bottom: height * 0.03,
  },
}));
