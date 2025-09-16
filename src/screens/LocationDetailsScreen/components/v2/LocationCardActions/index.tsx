import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Share,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Foundation from 'react-native-vector-icons/Foundation';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/LocationDetailsScreen/messages';
import Feather from 'react-native-vector-icons/Feather';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { BASE_URL, ICONS_BASE_URL } from 'utils';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';

const LocationCardActions: React.FC<ILocationCardActionsProps> = ({
  location,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const { actions: favouritesActions, selectors: favouritesSelectors } =
    useFavouritesContainerSlice();
  const {
    actions: navigationProviderActions,
    selectors: navigationProviderSelectors,
  } = useNavigationProviderSlice();
  const favourites = useSelector(
    favouritesSelectors.favourites,
  ) as Array<string>;

  function goToExternalMap() {
    const lat = location.latitude;
    const lng = location.longitude;
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${lng}`;
    const label = location.address;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    if (url) Linking.openURL(url);
  }

  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: theme.space.l,
          paddingTop: theme.space.xs,
        }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
          return (
            <View
              key={i}
              style={{
                height: 0.5,
                width: (theme.dimensions.width - theme.space.xs) / 20,
                backgroundColor: theme.colors.grayColor,
              }}
            />
          );
        })}
      </View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            dispatch(
              navigationProviderActions.navigate({
                screen: SCREENS.ABOUT_SCREEN as never,
              }),
            );
          }}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Foundation
            name="indent-more"
            color={theme.colors.textColor}
            size={25}
          />

          <FormattedMessage
            style={{ padding: theme.space.xs }}
            {...messages.viewVenue}
          />
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => {
            favourites.includes(location?.id || '')
              ? dispatch(
                  favouritesActions.removeFromFavourites({
                    locationId: location?.id,
                  }),
                )
              : dispatch(
                  favouritesActions.saveToFavourites({
                    location: location,
                  }),
                );
          }}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {favourites.includes(location?.id || '') ? (
            <AntDesign name="heart" color={theme.colors.primary} size={25} />
          ) : (
            <AntDesign name="hearto" color={theme.colors.textColor} size={25} />
          )}
          <FormattedMessage
            style={{ padding: theme.space.xs }}
            {...messages.save}
          />
        </TouchableOpacity> */}
        <View style={{ width: 0.5, backgroundColor: theme.colors.grayColor }} />
        <TouchableOpacity
          onPress={() => {
            Share.share({
              message: `${ICONS_BASE_URL}/location/${location.id}`,
            });
          }}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Feather name="share" color={theme.colors.textColor} size={25} />
          <FormattedMessage
            style={{ padding: theme.space.xs }}
            {...messages.share}
          />
        </TouchableOpacity>
        <View style={{ width: 0.5, backgroundColor: theme.colors.grayColor }} />
        <TouchableOpacity
          onPress={goToExternalMap}
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Feather name="map-pin" color={theme.colors.textColor} size={25} />
          <FormattedMessage
            style={{ padding: theme.space.xs }}
            {...messages.directions}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: theme.space.l,
          paddingBottom: theme.space.xs,
        }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
          return (
            <View
              key={i}
              style={{
                height: 0.5,
                width: (theme.dimensions.width - theme.space.xs) / 20,
                backgroundColor: theme.colors.grayColor,
              }}
            />
          );
        })}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: theme.space.xs,
  },
}));
export interface ILocationCardActionsProps {
  location: ILocation;
}
export default LocationCardActions;
