import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import Reviews from 'screens/LocationDetailsScreen/components/Reviews';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import LeaveReviewComponent from 'screens/BookingDetailsScreen/LeaveReviewComponent';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';

const ReviewScreen: React.FC<IReviewScreenProps> = ({ route }) => {
  const { booking_id, edit, review } = route.params;
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { selectors: locationContainerSelectors } =
    useLocationsContainerSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();

  const lastlyAddedReviews = useSelector(
    currentBookingSelectors.lastlyAddedReview,
  ) as CurrentBookingState['lastlyAddedReview'];

  let lastlyAddedReview =
    lastlyAddedReviews.find((item) => item?.booking_id === booking_id) || null;

  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();

  return (
    <>
      <View style={styles.container}>
        {
          <LeaveReviewComponent
            edit={!!lastlyAddedReview || edit}
            initialReview={review || lastlyAddedReview}
            reviewLeaved={() => {
              dispatch(navigationActions.goBack({}));
            }}
            onLeaveReview={(
              reviewText,
              currentRating,
              ratingEnvironment,
              ratingCare,
              ratingServiceQuality,
              ratingMoney,
              ratingReferral,
            ) => {
              dispatch(
                currentBookingActions.addReview({
                  reviewText,
                  currentRating,
                  ratingEnvironment,
                  ratingCare,
                  ratingServiceQuality,
                  ratingMoney,
                  ratingReferral,
                  booking_id,
                  edit: !!lastlyAddedReview || edit,
                }),
              );
              dispatch(
                historyActions.getPastAppointments({ limit: 5, page: 0 }),
              );
            }}
          />
        }
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    marginVertical: theme.space.s,
  },
}));
export interface IReviewScreenProps {
  route: { params: { booking_id: number; edit?: boolean; review: any } };
}
export default ReviewScreen;
