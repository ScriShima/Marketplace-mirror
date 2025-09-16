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
import { format } from 'date-fns';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GiftCardPreviewNew = ({
  item,
  amount,
  email,
  message,
}: {
  item: any;
  amount: number;
  email?: string;
  message?: string;
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const currency = useSelector(currencySelectors.currency) as ICurrency;
  return (
    <View style={styles.container}>
      <FormattedMessage style={styles.title}>Gift card</FormattedMessage>
      <FormattedMessage customFontFamily="POPPINS_BOLD" style={[styles.title]}>
        {item.title}
        {amount > 0 ? ` x ${amount}` : ''}
      </FormattedMessage>
      <View style={styles.giftCardBlock}>
        <View style={styles.circlesContainer}>
          <View style={[styles.summaryCircle]}></View>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={[styles.cardBlockTitle]}>
            {currency.prefix}
            {Number(item.price).toFixed(0)}
          </FormattedMessage>
          <View style={[{ marginRight: -10 }, styles.summaryCircle]}></View>
        </View>
      </View>
      <View style={styles.giftCardInfo}>
        {!!email && (
          <View style={styles.iconRow}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                color={theme.colors.background}
                name="email"
                size={25}
              />
            </View>
            <FormattedMessage
              customFontFamily="POPPINS_BOLD"
              style={[styles.infoText]}>
              Email: {email}
            </FormattedMessage>
          </View>
        )}
        <View style={styles.iconRow}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: theme.colors.primary },
            ]}>
            <MaterialCommunityIcons
              color={theme.colors.background}
              name="update"
              size={25}
            />
          </View>
          <FormattedMessage style={[styles.infoText]}>
            Expires:{' '}
            {format(
              new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
              'dd-MM-yyyy',
            )}
          </FormattedMessage>
        </View>
        {!!message && (
          <View style={styles.iconRow}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: theme.colors.primary },
              ]}>
              <MaterialCommunityIcons
                name="message-badge-outline"
                size={25}
                color={theme.colors.background}
              />
            </View>

            <FormattedMessage style={[styles.infoText]}>
              Message: {message}
            </FormattedMessage>
          </View>
        )}
      </View>
      <View style={styles.footerInfoContainer}>
        <View style={styles.footerDivider}></View>
        <View style={styles.footerInfoTextContainer}>
          <FormattedMessage style={styles.footerInfoText}>
            Quantity:
          </FormattedMessage>
          <FormattedMessage style={styles.footerInfoText}>
            {amount}
          </FormattedMessage>
        </View>
        <View style={styles.footerDivider}></View>
        <View style={styles.footerInfoTextContainer}>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.footerInfoText}>
            Total to pay:
          </FormattedMessage>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.footerInfoText}>
            {currency.prefix}
            {amount * item.price}
          </FormattedMessage>
        </View>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSizes.h4.md,
    textAlign: 'center',
  },
  circlesContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: -10,
    paddingVertical: theme.space.s,
  },
  giftCardBlock: {
    marginVertical: theme.space.l,
    width: 150,
    backgroundColor: theme.colors.info,
    flexDirection: 'row',
  },
  summaryCircle: {
    backgroundColor: theme.colors.background,
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  cardBlockTitle: {
    padding: theme.space.s,
    fontSize: theme.fontSizes.h1.lg,
    color: theme.colors.background,
  },
  giftCardInfo: {
    width: '80%',
    justifyContent: 'flex-start',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.space.xs,
  },
  iconCircle: {
    borderRadius: theme.space.l,
    padding: theme.space.xs,
    backgroundColor: theme.colors.info,
  },
  infoText: {
    fontSize: theme.fontSizes.medium,
    marginLeft: theme.space.xs,
  },
  footerInfoContainer: {
    width: '100%',
    alignSelf: 'flex-start',
    marginVertical: theme.space.s,
  },
  footerDivider: {
    borderWidth: 1,
    borderColor: theme.colors.grayColor,
  },
  footerInfoTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerInfoText: {
    fontSize: theme.fontSizes.medium,
    paddingVertical: theme.space.s,
  },
}));

export default GiftCardPreviewNew;
