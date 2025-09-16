import { View, Text } from 'react-native';
import React from 'react';
import { Voucher } from 'containers/ReferalContainer/slice/types';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useSelector } from 'react-redux';
import messages from '../messages';

const GiftCardPreview = ({
  item,
  amount,
  email,
  message,
}: {
  item: any;
  amount: number;
  email: string;
  message: string;
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const currency = useSelector(currencySelectors.currency) as ICurrency;
  //'rgb(242,242,242)'
  return (
    <View style={styles.container}>
      {Array.from({ length: amount }, (x, i) => (
        <View style={styles.cardBlock}>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={[styles.cardBlockTitle]}>
            {currency.prefix}
            {Number(item.price).toFixed(2)}
          </FormattedMessage>
          <View style={styles.cardBlockDescriptionContainer}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={[styles.cardBlockDescriptionNumber]}>
              {currency.prefix}
              {Number(item.price)}
            </FormattedMessage>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={[styles.cardBlockDescriptionText]}
              {...messages.voucherPrice}></FormattedMessage>
          </View>
        </View>
      ))}
      <View style={[styles.summaryBlock, styles.cardBlock]}>
        <View style={styles.summaryCircleBlocks}>
          <View style={styles.summaryCircle}></View>
          <View style={styles.summaryCircleBlocksContainer}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={[styles.cardBlockDescriptionText]}
              {...messages.voucherPrice}></FormattedMessage>
            <FormattedMessage
              customFontFamily="POPPINS_BOLD"
              style={styles.priceText}>
              {' '}
              {currency.prefix}
              {(Number(item.price) * amount).toFixed(2)}
            </FormattedMessage>
          </View>
          <View style={styles.summaryCircle}></View>
        </View>
      </View>
      <View style={[styles.cardBlock, { borderBottomWidth: 0 }]}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={[styles.cardBlockTitle]}>
          {'some info here'}
        </FormattedMessage>
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          style={[styles.cardBlockDescriptionText]}>
          {'more info here'}
        </FormattedMessage>
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          style={[styles.cardBlockDescriptionText]}>
          {'end info here'}
        </FormattedMessage>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
    backgroundColor: theme.colors.info,
    flex: 1,
    borderRadius: theme.space.s,
  },
  cardBlock: {
    height: 100,
    paddingVertical: theme.space.s,
    borderBottomColor: theme.colors.background,
    borderBottomWidth: 1,
  },
  cardBlockTitle: {
    fontSize: theme.fontSizes.h2.md,
    color: theme.colors.background,
    textAlign: 'center',
  },
  cardBlockDescriptionContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  cardBlockDescriptionNumber: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.background,
    textAlign: 'center',
    fontWeight: '600',
    marginRight: theme.space.xs,
  },
  cardBlockDescriptionText: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.background,
    textAlign: 'center',
  },
  summaryCircleBlocks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: theme.dimensions.width - theme.space.s * 2 + 70,
    marginLeft: -35 - theme.space.s,
    borderBottomColor: theme.colors.background,
    marginTop: 3.75,
  },
  summaryBlock: {},
  summaryCircle: {
    backgroundColor: 'rgb(242,242,242)',
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  priceText: {
    fontSize: theme.fontSizes.h2.md,
    color: theme.colors.background,
    textAlign: 'center',
  },
  summaryCircleBlocksContainer: {
    justifyContent: 'center',
  },
}));

export default GiftCardPreview;
