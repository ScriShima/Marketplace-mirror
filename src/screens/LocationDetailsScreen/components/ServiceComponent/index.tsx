import React, { memo, useState } from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { IService } from 'containers/ServicesContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import {
  IBooking,
  IBookingService,
} from 'containers/CurrentBooking/slice/types';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import Entypo from 'react-native-vector-icons/Entypo';

const ServiceComponent: React.FC<IServiceComponentProps> = ({
  service,
  last,
  onRemoveService,
  onAddService,
}) => {
  const { title, price, duration, id, discount_value, discount_type } = service;
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as ICurrency;
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { services: selectedServices } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  const selected = selectedServices.findIndex((srv) => srv.id == id) !== -1;
  const [localSelected, setLocalSelected] = useState(selected);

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

  return (
    <>
      <Pressable
        style={[styles.container, last && styles.last]}
        onPress={() => {
          setLocalSelected(!selected);
          selected
            ? onRemoveService && onRemoveService(service)
            : onAddService && onAddService(service);
        }}>
        <View style={styles.checkbox}>
          <AnimatedCheckbox
            checked={localSelected}
            highlightColor={theme.colors.attention}
            checkmarkColor={theme.colors.background}
            boxOutlineColor={theme.colors.attention}
          />
        </View>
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={goToDetails}
              style={{
                paddingRight: theme.space.xs,
                alignItems: 'center',
                marginTop: theme.space.xxs,
                flexDirection: 'row',
              }}>
              <Entypo color={'#4CCDDC'} size={10} name="info"></Entypo>
              <FormattedMessage
                style={{
                  fontWeight: '500',
                  fontSize: theme.fontSizes.small,
                  color: '#4CCDDC',
                }}
                {...messages.details}></FormattedMessage>
            </TouchableOpacity>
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
        </View>
        <PriceSection
          price={price}
          currency={currency}
          discount_type={discount_type}
          discount_value={discount_value}
        />
      </Pressable>
    </>
  );
};

const PriceSection = memo(
  ({
    price,
    currency,
    discount_value,
    discount_type,
  }: {
    price: string;
    currency: any;
    discount_value: string;
    discount_type: string;
  }) => {
    function getDiscount(discount_type: string, discount: string) {
      return `${discount_type === '2' ? currency.prefix : ''}${Math.round(
        Number(discount),
      )}${discount_type === '1' ? '%' : ''}`;
    }

    const theme = useTheme();

    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}>
        <Text
          style={{
            color: theme.colors.textColor,
          }}>
          {Number(price) === 0
            ? translate(messages.free.scope, messages.free.options)
            : `${currency.prefix}${Number(price).toFixed(2)}${currency.suffix}`}
        </Text>
        {!!Number(discount_value) && !!Number(discount_type) && (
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
            )} ${getDiscount(discount_type, discount_value)}`}
          </FormattedMessage>
        )}
      </View>
    );
  },
);

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    marginHorizontal: theme.space.s,
    padding: theme.space.s,
    paddingLeft: 0,
    alignItems: 'center',
    borderColor: '#aeaeae80',
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  last: {
    borderBottomLeftRadius: theme.space.xs,
    borderBottomRightRadius: theme.space.xs,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 50,
    height: 50,
    padding: theme.space.s,
    // backgroundColor: 'red',
  },
}));
export interface IServiceComponentProps {
  service: IService | IBookingService;
  last?: boolean;
  checked?: boolean;
  onRemoveService?: (service: IService | IBookingService) => void;
  onAddService?: (service: IService | IBookingService) => void;
  isOpen?: boolean;
}
export default memo(ServiceComponent);
