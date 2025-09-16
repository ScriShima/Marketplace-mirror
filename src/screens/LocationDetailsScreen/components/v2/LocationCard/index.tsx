import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import ImageSlider from 'components/ImageSlider';
import { FormattedMessage } from 'components/FormattedMessage';
import { Rating } from 'react-native-ratings';
import { translate } from 'i18n';
import messages from 'screens/LocationDetailsScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch, useSelector } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import StarBlock from 'components/RatingBlock';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';

const LocationCard: React.FC<ILocationCardProps> = ({ location }) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions: favouritesActions, selectors: favouritesSelectors } =
    useFavouritesContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();

  const favourites = useSelector(
    favouritesSelectors.favourites,
  ) as Array<ILocation>;

  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  console.log(location.rating, 'RATING');
  const parsedRating = Number(location.rating);

  return (
    <>
      <View style={styles.container}>
        <View
          style={{
            position: 'absolute',
            zIndex: 1,
            marginHorizontal: 30,
            top: theme.insets.top + theme.space.s,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: theme.dimensions.width - 60,
            // flex: 1,
            // justifyContent: 'center',
            // alignItems: 'center',
          }}>
          <TouchableOpacity
            onPress={() => {
              dispatch(navigationActions.goBack({}));
            }}>
            <Ionicons name="arrow-back" size={25} color={'#fff'} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              favourites.find((item) => item.id === location?.id || '')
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
            }}>
            {favourites.find((item) => item.id === location?.id) ? (
              <AntDesign
                name="heart"
                color={theme.colors.attention}
                size={25}
              />
            ) : (
              <AntDesign name="hearto" color={'#fff'} size={25} />
            )}
          </TouchableOpacity>
        </View>

        <ImageSlider
          style={{ paddingTop: theme.insets.top }}
          noBorderRadius
          height={theme.dimensions.height * 0.3}
          width={theme.dimensions.width}
          data={[location.avatar || '', ...(location.pictures || [])]}
        />
        <FormattedMessage style={styles.locationTitle}>
          {location.title}
        </FormattedMessage>
        <TouchableOpacity
          style={styles.ratingsContainer}
          onPress={() => {
            dispatch(
              navigationProviderActions.navigate({
                screen: SCREENS.REVIEWS_SCREEN as never,
              }),
            );
          }}>
          {/* TODO */}
          <FormattedMessage style={styles.starsCount}>
            {parsedRating.toFixed(1)}
          </FormattedMessage>
          <Rating
            type="star"
            ratingCount={5}
            imageSize={16}
            readonly
            startingValue={parsedRating}
          />
          {location.review_count && (
            <FormattedMessage style={styles.reviewsCount}>
              {`${location.review_count} ${translate(
                messages.reviews.scope,
                messages.reviews.options,
              )}`}
            </FormattedMessage>
          )}
        </TouchableOpacity>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    // paddingTop: theme.insets.top,
    // paddingHorizontal: theme.dimensions.width * 0.03,
  },
  locationTitle: {
    fontWeight: 'bold',
    padding: theme.space.xs,
    fontSize: theme.fontSizes.large,
  },
  starsCount: {
    color: '#f1c40f',
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: theme.space.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewsCount: {
    color: theme.colors.secondary,
    fontSize: 14,
    flex: 1,
    flexWrap: 'wrap',
    marginLeft: 6,
  },
  ratingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
}));
export interface ILocationCardProps {
  location: ILocation;
}
export default LocationCard;
