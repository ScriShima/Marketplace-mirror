import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { FormattedMessage } from 'components/FormattedMessage';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';

import { useFocusEffect } from '@react-navigation/native';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import AntDesign from 'react-native-vector-icons/AntDesign';
import EmptyFavouritesComponent from '../EmptyFavouritesComponent';
import { BASE_URL } from 'utils';
import FastImage from 'react-native-fast-image';
import { FavouritesContainerState } from 'containers/FavouritesContainer/slice/types';
import { ActionButton } from 'components/ActionButton';

const FavouritesListComponent: React.FC<IFavouritesListComponentProps> = ({
  heading,
}) => {
  const { actions: locationsAction, selectors: locationsSelectors } =
    useLocationsContainerSlice();
  const { actions: favoritesActions, selectors: favoritesSelectors } =
    useFavouritesContainerSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const favourites = useSelector(
    favoritesSelectors.favourites,
  ) as Array<ILocation>;
  const loading = useSelector(
    favoritesSelectors.loading,
  ) as FavouritesContainerState['loading'];
  const locationsData = useSelector(locationsSelectors.locations) as any;
  const locations = locationsData.items;
  const dispatch = useDispatch();

  const { actions: navigationActions } = useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  useFocusEffect(
    React.useCallback(() => {
      dispatch(favoritesActions.setLocationFavorites({}));
    }, []),
  );

  return (
    <>
      {favourites[0] ? (
        <View style={styles.container}>
          <View style={styles.headerTextHolder}>
            <FormattedMessage numberOfLines={1} style={styles.headerText}>
              {heading}
            </FormattedMessage>
          </View>
          <FlatList
            data={favourites}
            renderItem={({ item, index }) => {
              return (
                <>
                  {!!item && item && (
                    <>
                      <TouchableOpacity
                        onPress={() => {
                          dispatch(
                            currentBookingActions.setLocation({
                              location: item,
                            }),
                          );
                          dispatch(
                            navigationActions.navigate({
                              screen: SCREENS.LOCATION_DETAILS as never,
                              params: { location_id: item?.id },
                            }),
                          );
                        }}
                        style={styles.locationCard}>
                        <View style={{ width: 120, height: 120 }}>
                          {item.avatar.substring(0, 5) === 'https' ? (
                            <FastImage
                              style={styles.locationCardImage}
                              source={{ uri: item.avatar }}
                              resizeMode={FastImage.resizeMode.cover}
                            />
                          ) : (
                            <FastImage
                              style={styles.locationCardImage}
                              source={{
                                uri: BASE_URL + item.avatar,
                              }}
                              resizeMode={FastImage.resizeMode.cover}
                            />
                          )}
                        </View>
                        <View
                          style={{ padding: 8, width: '100%', height: 120 }}>
                          <FormattedMessage
                            numberOfLines={2}
                            style={{
                              color: theme.colors.secondary,
                              fontWeight: '700',
                              fontSize: 16,
                              paddingVertical: 4,
                              width: 200,
                            }}>
                            {item.title}
                          </FormattedMessage>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              width: 200,
                            }}>
                            <FormattedMessage
                              numberOfLines={2}
                              style={{
                                color: theme.colors.grayColor,
                                fontSize: 14,
                                flex: 1,
                                flexWrap: 'wrap',
                              }}>
                              <FontAwesome
                                name="map-marker"
                                color={theme.colors.secondary}
                                size={14}
                                style={{ marginRight: 2 }}
                              />{' '}
                              {item.address}
                            </FormattedMessage>
                          </View>
                          <TouchableOpacity
                            onPress={() => {
                              favourites.find((el) => item?.id === el.id)
                                ? dispatch(
                                    favoritesActions.removeFromFavourites({
                                      locationId: item?.id || '',
                                    }),
                                  )
                                : dispatch(
                                    favoritesActions.saveToFavourites({
                                      location: item,
                                    }),
                                  );
                            }}
                            style={{ paddingVertical: 10 }}>
                            {favourites.find((el) => item?.id === el.id) ? (
                              <AntDesign
                                name="heart"
                                color={theme.colors.primary}
                                size={20}
                              />
                            ) : (
                              <AntDesign
                                name="hearto"
                                color={theme.colors.textColor}
                                size={20}
                              />
                            )}
                          </TouchableOpacity>
                        </View>
                      </TouchableOpacity>
                      <FormattedMessage
                        numberOfLines={4}
                        style={{
                          color: theme.colors.grayColor,
                          fontSize: 14,
                        }}>
                        {item.description}
                      </FormattedMessage>
                    </>
                  )}
                </>
              );
            }}
            keyExtractor={(item) => {
              return item.id || '';
            }}
          />
        </View>
      ) : (
        <>
          <EmptyFavouritesComponent />
          {!!loading.setId ? (
            <ActivityIndicator
              size={'large'}
              style={{ marginTop: theme.space.m }}></ActivityIndicator>
          ) : (
            <ActionButton
              buttonStyle={{
                marginHorizontal: theme.space.m,
                marginTop: theme.space.m,
              }}
              onPress={() => {
                dispatch(
                  navigationActions.navigate({
                    screen: SCREENS.EXPLORE as never,
                    params: {},
                  }),
                );
              }}
              title="Explore!"></ActionButton>
          )}
        </>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
    padding: 20,
  },
  locationCard: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    marginVertical: 10,
  },
  headerTextHolder: {
    padding: 10,
    marginVertical: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
  },
  locationCardImage: {
    flex: 1,
    width: 120,
    height: 120,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
}));
export interface IFavouritesListComponentProps {
  heading: any;
}
export default FavouritesListComponent;
