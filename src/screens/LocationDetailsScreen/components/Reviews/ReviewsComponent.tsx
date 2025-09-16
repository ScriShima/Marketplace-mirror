import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { Rating } from 'react-native-ratings';

export default function ReviewsComponent({ ratings }: any) {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      {ratings?.map((rating) => (
        <View style={styles.container}>
          <FormattedMessage style={{ fontSize: 16, fontWeight: '600' }}>
            {rating.name}
          </FormattedMessage>
          <View style={{ flexDirection: 'row' }}>
            <FormattedMessage style={styles.starsCount}>
              {Number(rating.value).toFixed(1)}
            </FormattedMessage>
            <Rating
              type="star"
              ratingCount={5}
              imageSize={24}
              fractions={2}
              startingValue={rating.value}
              readonly
            />
          </View>
        </View>
      ))}
    </>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  starsCount: {
    color: '#f1c40f',
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: theme.space.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
