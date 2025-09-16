import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import Reviews from 'screens/LocationDetailsScreen/components/Reviews';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useSelector } from 'react-redux';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { translate } from 'i18n';
import messages from './messages';

const ReviewsScreen: React.FC<IReviewsScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: locationContainerSelectors } =
    useLocationsContainerSlice();
  const reviews = useSelector(locationContainerSelectors.reviews) as any;
  return (
    <>
      <View style={styles.container}>
        {!!reviews ? (
          <Reviews reviews={reviews} />
        ) : (
          <ListEmptyComponent
            title={translate(
              messages.noReviews.scope,
              messages.noReviews.options,
            )}
            description={translate(
              messages.noReviewsDetailed.scope,
              messages.noReviewsDetailed.options,
            )}
          />
        )}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingBottom: theme.insets.bottom,
  },
}));
export interface IReviewsScreenProps {}
export default ReviewsScreen;
