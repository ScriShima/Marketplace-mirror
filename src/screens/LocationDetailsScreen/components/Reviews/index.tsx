import { FormattedMessage } from 'components/FormattedMessage';
import StarBlock from 'components/RatingBlock';
import useTheme from 'hooks/useTheme';
import React from 'react';
import { View, Text, FlatList } from 'react-native';
import JSONTree from 'react-native-json-tree';
import { Rating } from 'react-native-ratings';
import { color } from 'react-native-reanimated';
import AntDesign from 'react-native-vector-icons/AntDesign';
import messages from 'screens/LocationDetailsScreen/messages';
import { fontSizes } from 'theme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import ReviewsComponent from './ReviewsComponent';

type Props = {
  reviews: any;
};

const Reviews = ({ reviews }: Props) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <>
      <View style={styles.overallContainer}>
        <View
          style={{
            width: '100%',
            paddingVertical: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}>
          <FormattedMessage style={[styles.starsCount, { fontSize: 54 }]}>
            {Number(reviews.rating).toFixed(1)}
          </FormattedMessage>
          <View style={{ alignItems: 'center' }}>
            <Rating
              style={{ marginBottom: 10 }}
              type="star"
              ratingCount={5}
              imageSize={36}
              fractions={2}
              startingValue={reviews.rating}
              readonly
            />
            <FormattedMessage
              style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: theme.colors.grayColor,
              }}>
              Based on {reviews.review_count} reviews
            </FormattedMessage>
          </View>
        </View>
        {/* <StarBlock imageSize={40} rating={reviews.rating} noNumber={true} /> */}
        <ReviewsComponent
          ratings={[
            { name: 'Enviroment', value: reviews.rating_environment },
            { name: 'Care', value: reviews.rating_care },
            { name: 'Service', value: reviews.rating_service_quality },
            { name: 'Price', value: reviews.rating_money },
            { name: 'Referral', value: reviews.rating_referral },
          ]}
        />
      </View>
      <View style={{ paddingHorizontal: theme.space.m }}>
        {reviews?.list?.map((item: any, index: number) => {
          // const parsedRating =
          //   parseInt(item.overall || '0') > 5
          //     ? parseInt(item.overall) / 2
          //     : parseInt(item.overall || '0');
          return (
            <View
              key={index}
              style={{
                backgroundColor: theme.colors.background,
                borderBottomWidth: 1,
                borderColor: '#0e0e0e30',
                paddingBottom: theme.space.m,
                marginTop: theme.space.m,
              }}>
              <View style={styles.ratingsContainer}>
                <StarBlock
                  imageSize={20}
                  rating={Number(item.rating)}
                  noNumber={true}
                />
              </View>
              <View style={{ width: '100%' }}>
                <FormattedMessage
                  style={{ color: theme.colors.textColor, fontSize: 16 }}>
                  {item.comment}
                </FormattedMessage>
              </View>

              <FormattedMessage
                style={{
                  color: theme.colors.textColor,
                  fontWeight: '700',
                  fontSize: 16,
                  opacity: 0.4,
                }}>
                {item.name}
              </FormattedMessage>
            </View>
          );
        })}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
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
    marginBottom: 5,
  },
  overallContainer: {
    paddingHorizontal: theme.space.m,
    width: '100%',
    shadowColor: 'black',
    backgroundColor: theme.colors.background,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 2,
    alignItems: 'center',
  },
}));

export default Reviews;
