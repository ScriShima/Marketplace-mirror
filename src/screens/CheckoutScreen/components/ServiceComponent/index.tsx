import React from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { IService } from 'containers/ServicesContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useSelector } from 'react-redux';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import {
  IBooking,
  IBookingService,
  IBreakdown,
} from 'containers/CurrentBooking/slice/types';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/CheckoutScreen/messages';
import { translate } from 'i18n';

const ServiceComponent: React.FC<IServiceComponentProps> = ({ service }) => {
  const {
    service_title: title,
    service_price: price,
    service_duration: duration,
    service_id: id,
    type,
    value,
    details,
    discount_type,
    discount_value,
  } = service;

  function getDiscount(discount_type: number, discount: number) {
    return `${discount_type === 2 ? currency.prefix : ''}${Math.round(
      discount,
    )}${discount_type === 1 ? '%' : ''}`;
  }

  const theme = useTheme();
  const styles = makeStyles();

  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as ICurrency;

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { services: selectedServices } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;
  console.log(type, 'TYPE');
  if (type === 'service/product')
    return (
      <>
        <View style={[styles.container]}>
          {/* {console.log(service, 'SERVICE COMPONENT')}
          {console.log(discount_type, 'DISCOUNT TYPE')} */}
          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: theme.colors.textColor,
                fontWeight: '500',
                fontSize: theme.fontSizes.small,
                paddingRight: theme.space.xs,
              }}>
              {title}
            </Text>
            {!!duration && (
              <Text
                style={{
                  color: theme.colors.grayColor,
                  fontSize: theme.fontSizes.small,
                  marginTop: theme.space.xxs,
                }}>
                {duration}min
              </Text>
            )}
          </View>
          <View>
            <Text
              style={{
                fontWeight: '600',
                color: theme.colors.textColor,
                textAlign: 'right',
              }}>
              {Number(price) === 0
                ? translate(messages.free.scope, messages.free.options)
                : `${currency.prefix}${Number(price).toFixed(2)}${
                    currency.suffix
                  }`}
            </Text>
            {Number(discount_type) !== 0 && (
              <FormattedMessage
                style={{
                  textAlign: 'right',
                  color: '#4CCDDC',
                  fontSize: 14,
                  fontWeight: '500',
                }}>
                {`${translate(
                  messages.saved.scope,
                  messages.saved.options,
                )} ${getDiscount(
                  Number(discount_type),
                  Number(discount_value),
                )}`}
              </FormattedMessage>
            )}
          </View>
        </View>
      </>
    );

  if (
    (type === 'coupon' || type === 'voucher' || type === 'balance') &&
    value !== 0
  )
    return (
      <>
        <View style={[styles.container]}>
          <View style={{ flex: 1 }}>
            {type === 'coupon' ? (
              <FormattedMessage
                style={{
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {translate(messages.coupon.scope, messages.coupon.options)}
                {title}
              </FormattedMessage>
            ) : type === 'balance' ? (
              <FormattedMessage
                style={{
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {translate(messages.balance.scope, messages.balance.options)}
              </FormattedMessage>
            ) : (
              <FormattedMessage
                style={{
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {translate(messages.voucher.scope, messages.voucher.options)}
                {details?.barcode}
              </FormattedMessage>
            )}
            {!!duration && (
              <Text
                style={{
                  color: theme.colors.grayColor,
                  fontSize: theme.fontSizes.small,
                  marginTop: theme.space.xxs,
                }}>
                {duration}min
              </Text>
            )}
          </View>
          <Text style={{ color: theme.colors.textColor, fontWeight: '600' }}>
            - {currency.prefix}
            {Math.abs(Number(value)).toFixed(2)}
            {currency.suffix}
          </Text>
        </View>
      </>
    );
  return null;
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    marginHorizontal: theme.space.s,
    padding: theme.space.s,
    paddingLeft: 0,
    alignItems: 'center',
    borderColor: '#aeaeae80',
    borderBottomWidth: 1,
  },
}));
export interface IServiceComponentProps {
  service: IService | IBookingService | IBreakdown;
}
export default ServiceComponent;
