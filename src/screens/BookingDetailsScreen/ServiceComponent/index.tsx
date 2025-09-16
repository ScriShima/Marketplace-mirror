import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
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

const ServiceComponent: React.FC<IServiceComponentProps> = ({
  service,
  onAdd,
  checked,
  noDetails,
  showCategory,
}) => {
  const {
    item: itemTitle,
    title: titleDefault,
    type,
    price,
    duration,
    discount_value,
    discount_type,
    total_balance_used,
    total_coupon_used,
    coupon: couponParam,
    cat,
  } = service;
  const title = itemTitle || titleDefault;
  const coupon =
    couponParam || (!type && title === 'Coupon' ? true : type === 'coupon');
  const balance =
    !coupon && !title && !duration
      ? true
      : !type && title === 'Use from account balance'
      ? true
      : type === 'customer_balance';

  // const TestCoupon = total_coupon_used != 0 ? true : false;
  // const Testbalance = total_balance_used != 0 ? true : false;

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as ICurrency;

  function goToDetails() {
    dispatch(
      NavigationProviderActions.setCurrentTitle({
        title,
      }),
    );
    dispatch(
      NavigationProviderActions.navigate({
        screen: SCREENS.SERVICE_DETAILS as never,
        params: { service },
      }),
    );
  }

  function getDiscount(discount_type: number, discount: number) {
    return `${discount_type === 2 ? currency.prefix : ''}${Math.round(
      discount,
    )}${discount_type === 1 ? '%' : ''}`;
  }
  if ((coupon || !title) && Number(price) === 0) return null;

  console.log(type, price);

  return (
    <>
      <TouchableOpacity
        onPress={onAdd}
        disabled={!onAdd}
        style={[styles.container]}>
        {!!onAdd && (
          <View style={{ width: 30, height: 30, marginRight: theme.space.s }}>
            <AnimatedCheckbox
              checked={checked}
              highlightColor={theme.colors.attention}
              checkmarkColor={theme.colors.background}
              boxOutlineColor={theme.colors.attention}
            />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color:
                coupon || balance
                  ? theme.colors.primary
                  : theme.colors.textColor,
              fontWeight: '500',
              fontSize: theme.fontSizes.small,
              paddingRight: theme.space.xs,
            }}>
            {!!coupon ? 'Coupon' : !balance ? title : 'Balance'}
          </Text>
          {!coupon && !balance && showCategory && !!cat && (
            <Text
              style={{
                color: theme.colors.grayColor,
                fontWeight: '500',
                fontSize: theme.fontSizes.xsmall,
                paddingRight: theme.space.xs,
              }}>
              {cat}
            </Text>
          )}

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {!noDetails && (
              <TouchableOpacity
                onPress={goToDetails}
                style={{
                  paddingRight: theme.space.xs,
                  alignItems: 'center',
                  marginTop: theme.space.xxs,
                  flexDirection: 'row',
                }}>
                <Entypo size={10} color={'#4CCDDC'} name="info"></Entypo>
                <FormattedMessage
                  style={{
                    color: '#4CCDDC',
                    fontWeight: '500',
                    fontSize: theme.fontSizes.small,
                  }}
                  {...messages.details}></FormattedMessage>
              </TouchableOpacity>
            )}
            {duration && (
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
          {/* {console.log(service, 'SERVICECOMPONENT')} */}
        </View>

        {coupon || balance ? (
          <Text style={{ color: theme.colors.textColor, fontWeight: '600' }}>
            - {currency.prefix}
            {Math.abs(Number(price)).toFixed(2)}
            {currency.suffix}
          </Text>
        ) : Number(discount_type) === 1 ? (
          <View>
            <Text style={{ fontWeight: '600', color: theme.colors.textColor }}>
              {Number(price) === 0
                ? translate(messages.free.scope, messages.free.options)
                : `${currency.prefix}${Math.abs(Number(price)).toFixed(2)}${
                    currency.suffix
                  }`}
            </Text>
            <FormattedMessage
              style={{
                textAlign: 'right',
                color: theme.colors.attention,
                fontSize: 14,
                fontWeight: '500',
              }}>
              {`${translate(
                messages.save.scope,
                messages.save.options,
              )} ${getDiscount(Number(discount_type), Number(discount_value))}`}
            </FormattedMessage>
          </View>
        ) : (
          <Text
            style={{
              color: theme.colors.textColor,
              fontWeight: '600',
            }}>
            {Number(price) === 0
              ? translate(messages.free.scope, messages.free.options)
              : Number(price) > 0
              ? `${currency.prefix}${Number(price).toFixed(2)}${
                  currency.suffix
                }`
              : `- ${currency.prefix}${Math.abs(Number(price)).toFixed(2)}${
                  currency.suffix
                }`}
          </Text>
        )}
      </TouchableOpacity>
    </>
  );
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
  service: IBookingDetailsScreenProps['route']['params']['booking']['services'][number];
  onAdd?: (item: any) => void;
  checked?: boolean;
  noDetails?: boolean;
  showCategory?: boolean;
}
export default ServiceComponent;
