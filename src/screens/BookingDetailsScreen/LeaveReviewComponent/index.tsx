import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { IBookingDetailsScreenProps } from '..';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import messages from '../messages';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { NAVIGATORS, SCREENS } from 'navigators/constants';
import Entypo from 'react-native-vector-icons/Entypo';
import { Rating } from 'react-native-ratings';
import { ActionButton } from 'components/ActionButton';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { CurrentBookingHelperState } from 'containers/CurrentBookingHelper/slice/types';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';
import StarBlock from 'components/RatingBlock';

const LeaveReviewComponent: React.FC<ILeaveReviewComponentProps> = ({
  reviewLeaved,
  onLeaveReview,
  initialReview,
  edit,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [currentRating, setCurrentRating] = useState(
    !edit ? 5 : initialReview?.currentRating || initialReview?.rating || 5,
  );
  const [reviewText, setReviewText] = useState(
    !edit ? '' : initialReview?.reviewText || initialReview?.comment || '',
  );
  const [reviewLeavedLocal, setReviewLeavedLocal] = useState(false);

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const loading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];
  const err = useSelector(
    currentBookingSelectors.error,
  ) as CurrentBookingState['error'];

  const [ratingEnvironment, setRatingEnvironment] = useState(5);
  const [ratingCare, setRatingCare] = useState(5);
  const [ratingServiceQuality, setRatingServiceQuality] = useState(5);
  const [ratingMoney, setRatingMoney] = useState(5);
  const [ratingReferral, setRatingReferral] = useState(5);

  useEffect(() => {}, []);

  useEffect(() => {
    if (loading.addReview === false && reviewLeavedLocal && !err.addReview) {
      reviewLeaved();
    } else if (err.addReview) {
      setReviewLeavedLocal(false);
    }
  }, [loading.addReview, reviewLeavedLocal]);

  function leaveReview() {
    onLeaveReview(
      reviewText,
      currentRating,
      ratingEnvironment,
      ratingCare,
      ratingServiceQuality,
      ratingMoney,
      ratingReferral,
    );
    setReviewLeavedLocal(true);
  }

  const OverAllRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setCurrentRating(value)}
        startingValue={currentRating}
      />
    );
  };

  const EnviromentRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setRatingEnvironment(value)}
        startingValue={ratingEnvironment}
      />
    );
  };

  const CareRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setRatingCare(value)}
        startingValue={ratingCare}
      />
    );
  };
  const ServiceRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setRatingServiceQuality(value)}
        startingValue={ratingServiceQuality}
      />
    );
  };
  const PriceRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setRatingMoney(value)}
        startingValue={ratingMoney}
      />
    );
  };
  const ReferrslRating = () => {
    return (
      <Rating
        style={{ marginTop: 5 }}
        ratingCount={5}
        imageSize={32}
        jumpValue={0.5}
        fractions={20}
        onFinishRating={(value: number) => setRatingReferral(value)}
        startingValue={ratingReferral}
      />
    );
  };

  return (
    <ScrollView>
      <View style={styles.ratingsContainer}>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>
            Overall Rating
          </FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <OverAllRating />
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>
            Enviroment
          </FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <EnviromentRating />
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>Care</FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <CareRating />
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>
            Service
          </FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <ServiceRating />
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>Price</FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <PriceRating />
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <FormattedMessage style={styles.textRatings}>
            Referral
          </FormattedMessage>
          <View
            style={{
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              width: '100%',
              marginVertical: 5,
            }}></View>
          <View style={{ width: '100%', height: '100%' }}>
            <ReferrslRating />
          </View>
        </View>
        <FormattedMessage
          style={[styles.textRatings, { alignSelf: 'flex-start' }]}>
          Comment
        </FormattedMessage>
        <TextInput
          style={styles.textAreaInput}
          multiline
          value={reviewText}
          onChangeText={(text) => setReviewText(text)}
          autoCapitalize="none"
        />
        <ActionButton
          loading={loading.addReview}
          title={
            edit
              ? translate(
                  messages.editReview.scope,
                  messages.editReview.options,
                )
              : translate(
                  messages.leaveReview.scope,
                  messages.leaveReview.options,
                )
          }
          onPress={leaveReview}></ActionButton>
      </View>
    </ScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  ratingContainer: {
    width: '90%',
    height: 100,
    borderRadius: 10,
    elevation: 5,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    paddingVertical: 5,
    marginBottom: 20,
  },
  starsCount: {
    color: '#f1c40f',
    fontSize: 32,
    fontWeight: '700',
    paddingHorizontal: theme.space.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.space.s,
    backgroundColor: theme.colors.background,
    paddingVertical: theme.space.s,
    marginHorizontal: theme.space.s,
  },

  textAreaInput: {
    width: '100%',
    borderWidth: 1,
    marginVertical: theme.space.s,
    borderRadius: theme.space.s,
    padding: theme.space.xs,
    color: theme.colors.textColor,
    borderColor: theme.colors.textColor,
  },
  textRatings: {
    fontSize: 20,
    fontWeight: '700',
  },
}));
export interface ILeaveReviewComponentProps {
  reviewLeaved: () => void;
  onLeaveReview: (
    reviewText: string,
    currentRating: number,
    ratingEnvironment: number,
    ratingCare: number,
    ratingServiceQuality: number,
    ratingMoney: number,
    ratingReferral: number,
  ) => void;
  edit?: boolean;
  initialReview?: {
    reviewText: string;
    currentRating: number;
    booking_id: number;
  } | null;
}
export default LeaveReviewComponent;
