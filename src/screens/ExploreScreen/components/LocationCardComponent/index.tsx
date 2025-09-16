import React, { useEffect, useMemo, useState } from 'react';
import { SCREENS } from 'navigators/constants';
import { View, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { BASE_URL } from 'utils';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import StarBlock from 'components/RatingBlock';
import FastImage from 'react-native-fast-image';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { Rating } from 'react-native-ratings';
const LocationCardComponent: React.FC<ILocationCardComponentProps> = ({
  location,
  discounted,
}) => {
  const { selectors: SearchLocationsContainerSelectors } =
    useSearchLocationsContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as ICurrency;
  const searchString = useSelector(
    SearchLocationsContainerSelectors.searchString,
  ) as string;

  function getDiscount(discount_type: number, discount: number) {
    return `${discount_type === 2 ? currency.prefix : ''}${Math.round(
      discount,
    )}${discount_type === 1 ? '%' : ''}`;
  }

  const locationServices = location?.services || [];

  // if (locationServices?.length === 1) {
  //   locationServices.push(locationServices[0]);
  // }
  // if (locationServices?.length === 2) {
  //   locationServices.push(locationServices[0]);
  // }

  function goToLocation() {
    dispatch(
      currentBookingActions.setLocation({
        location,
      }),
    );
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: {
          location_id: location?.id,
          searchServices: locationServices,
        },
      }),
    );
  }
  const parsedRating = Number(location.rating);
  return (
    <View>
      <View style={styles.cardContainer}>
        <TouchableOpacity onPress={goToLocation} style={styles.locationCard}>
          <View style={{ width: '100%', height: 110 }}>
            {location?.avatar?.substring(0, 5) === 'https' ? (
              <FastImage
                style={{
                  flex: 1,
                  width: '100%',
                  borderRadius: 10,
                }}
                source={{ uri: location.avatar }}
                resizeMode={FastImage.resizeMode.cover}
              />
            ) : (
              <FastImage
                style={{
                  flex: 1,
                  width: '100%',

                  borderRadius: 10,
                }}
                resizeMode={'cover'}
                source={{
                  uri: BASE_URL + (location?.avatar ? location.avatar : ''),
                }}
              />
            )}
          </View>
          <View style={{ padding: 8, width: '100%' }}>
            <FormattedMessage
              style={{
                color: theme.colors.secondary,
                fontWeight: '700',
                fontSize: 16,
                paddingVertical: 8,
                width: 200,
              }}>
              {location.title}
            </FormattedMessage>
            {!(location.address === '') && (
              <View style={styles.defaultRowBlock}>
                <FontAwesome
                  name="map-marker"
                  color={theme.colors.secondary}
                  size={16}
                />
                <FormattedMessage
                  numberOfLines={1}
                  style={{
                    color: theme.colors.grayColor,
                    fontSize: 14,
                    flex: 1,
                    flexWrap: 'wrap',
                    width: 270,
                    marginLeft: theme.space.xxs,
                  }}>
                  {location.address}
                </FormattedMessage>
              </View>
            )}
            <View
              style={[
                styles.defaultRowBlock,
                {
                  marginTop: 8,
                },
              ]}>
              <FormattedMessage
                style={{
                  color: '#f1c40f',
                  fontSize: 16,
                  fontWeight: '700',
                  paddingHorizontal: 4,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {parsedRating.toFixed(1)}
              </FormattedMessage>
              <Rating
                type="star"
                ratingCount={5}
                imageSize={16}
                readonly
                startingValue={parsedRating}
              />
              <FormattedMessage
                style={{
                  color: theme.colors.secondary,
                  fontSize: 14,
                  flex: 1,
                  flexWrap: 'wrap',
                  marginLeft: 6,
                }}>
                {location.review_count &&
                  location.review_count +
                    ' ' +
                    translate(messages.reviews.scope, messages.reviews.options)}
              </FormattedMessage>
            </View>
            <FlatList
              data={locationServices}
              keyExtractor={(item, index) => `${index}`}
              renderItem={({ item, index }) => {
                // console.log(index, 'INDEX-------');
                // console.log(!!item?.title, '=> !!item?.title');
                // console.log(item?.title, '=> item?.title');
                // console.log(item?.duration, '=> item?.duration');
                // console.log(
                //   Math.round(Number(item?.price)),
                //   '=> Math.round(Number(item?.price))',
                // );
                // console.log(Number(item?.price), '=> Number(item?.price)');
                // console.log(
                //   !!Number(item?.discount_value),
                //   '=> !!Number(item?.discount_value)',
                // );
                // console.log(item?.discount_value, '=> item?.discount_value');

                // console.log(
                //   Number(item?.discount_type),
                //   '=> Number(item?.discount_type)',
                // );
                return !!item && index > 2 ? (
                  <></>
                ) : (
                  <View
                    style={{
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    {/* <View
                      style={{
                        width: 200,
                        marginBottom: 3,
                      }}>
                      {!!item?.title && (
                        <FormattedMessage
                          numberOfLines={1}
                          style={{
                            fontWeight: '500',
                            fontSize: theme.fontSizes.small,
                          }}>
                          {item?.title}
                        </FormattedMessage>
                      )}
                      <FormattedMessage
                        style={{
                          color: theme.colors.grayColor,
                          fontSize: theme.fontSizes.small,
                        }}>
                        {item?.duration}min
                      </FormattedMessage>
                    </View>
                    <View style={{ justifyContent: 'center' }}>
                      <FormattedMessage
                        style={{
                          textAlign: 'right',
                          fontWeight: '500',
                          fontSize: 14,
                        }}>
                        {Math.round(Number(item?.price)) === 0
                          ? translate(
                              messages.free.scope,
                              messages.free.options,
                            )
                          : `${currency.prefix}${Math.round(
                              Number(item?.price),
                            )}`}
                      </FormattedMessage>
                      {!!Number(item?.discount_value) &&
                        !!Number(item?.discount_type) && (
                          <FormattedMessage
                            style={{
                              textAlign: 'right',
                              color: theme.colors.attention,
                              fontSize: 14,
                              fontWeight: '500',
                            }}>
                            {`${translate(
                              messages.save.scope,
                              messages.save.options,
                            )} ${getDiscount(
                              Number(item?.discount_type),
                              Number(item?.discount_value),
                            )}`}
                          </FormattedMessage>
                        )}
                    </View> */}
                  </View>
                );
              }}></FlatList>

            {locationServices?.length > 3 && (
              <TouchableOpacity onPress={goToLocation}>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    paddingVertical: theme.space.xxs,
                    fontSize: theme.fontSizes.medium,
                    fontWeight: '500',
                    color: theme.colors.primary,
                  }}
                  {...messages.showAllServices}></FormattedMessage>
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
  cardContainer: {
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  locationCard: {
    flexDirection: 'column',
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    ...theme.defaultShadow,
  },
  showAllServices: {
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 14,
    paddingVertical: 6,
  },
  serviceTitle: {
    color: theme.colors.secondary,
    fontWeight: '700',
    flex: 1,
  },
  defaultRowBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 20,
  },
}));

export interface ILocationCardComponentProps {
  location: ILocation;
  discounted?: boolean;
}
export default React.memo(LocationCardComponent);
