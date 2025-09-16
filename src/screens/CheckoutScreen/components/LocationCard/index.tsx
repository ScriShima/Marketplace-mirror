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
import Feather from 'react-native-vector-icons/Feather';

const LocationCard: React.FC<ILocationCardProps> = ({ location }) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View style={styles.container}>
        <ImageSlider
          height={theme.dimensions.height * 0.2}
          width={theme.dimensions.width * 0.94}
          data={[location.avatar || '', ...(location.pictures || [])]}
        />
        <FormattedMessage style={styles.locationTitle}>
          {location.title}
        </FormattedMessage>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.space.s,
            paddingBottom: theme.space.m,
          }}>
          <Feather name="map-pin" color={theme.colors.primary} size={25} />
          <FormattedMessage
            style={{
              flex: 1,
              paddingHorizontal: theme.space.xs,
              fontWeight: '700',
              color: theme.colors.grayColor,
            }}>
            {location.address}
          </FormattedMessage>
        </View>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingTop: theme.space.xs,
    paddingHorizontal: theme.dimensions.width * 0.03,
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
