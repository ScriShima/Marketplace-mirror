import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import messages from './messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch, useSelector } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import {
  IBooking,
  IBookingData,
  ICurrentBookingStateLoading,
} from 'containers/CurrentBooking/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { IServicesList } from 'containers/ServicesContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';

const BookNowComponent: React.FC<IBookNowComponentProps> = ({
  step,
  buttonDisabled = false,
  navigationHandler,
  customButtonTitle,
  loading,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { selectors: servicesContainerSelectors } = useServicesContainerSlice();

  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const {
    services: selectedServices,
    total: bookingTotal,
    location: selectedLocation,
  } = useSelector(currentBookingSelectors.booking) as IBooking;

  const currentBookingLoading = useSelector(
    currentBookingSelectors.loading,
  ) as ICurrentBookingStateLoading;

  const services = useSelector(
    servicesContainerSelectors.services,
  ) as IServicesList;
  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const handleNavigation = () => {
    switch (step) {
      case 1:
        dispatch(
          navigationActions.navigate({ screen: SCREENS.DATE_SELECT as never }),
        );
        break;
      case 2:
        // if (selectedLocation?.business_alias) {
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.STAFF_SELECT as never,
          }),
        );
        // } else {
        //   dispatch(
        //     navigationActions.navigate({
        //       screen: SCREENS.CHECKOUT_SCREEN as never,
        //     }),
        //   );
        // }
        break;
      case 3:
        // dispatch(
        //   navigationActions.navigate({
        //     screen: SCREENS.CHECKOUT_SCREEN as never,
        //   }),
        // );
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.PRECONFIRMATION_SCREEN as never,
          }),
        );
        break;
      case 4:
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.CHECKOUT_SCREEN as never,
          }),
        );
        // dispatch(
        //   navigationActions.navigate({
        //     screen: SCREENS.PAYMENT_PAGE_SCREEN as never,
        //   }),
        // );
        break;
      case 5:
        // dispatch(
        //   navigationActions.navigate({
        //     screen: SCREENS.CHECKOUT_SCREEN as never,
        //   }),
        // );

        if (Number(bookingData.leftToPay) === 0) {
          return dispatch(
            navigationActions.navigate({
              screen: SCREENS.BOOKING_CONFIRMATION_SCREEN as never,
            }),
          );
        }
        dispatch(
          paymentContainerActions.getPaymentIntent({
            amount: bookingData.leftToPay,
            breakdown: bookingData.breakdown,
          }),
        );

        dispatch(
          navigationActions.navigate({
            screen: SCREENS.PAYMENT_PAGE_SCREEN as never,
          }),
        );
        break;
    }
  };
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <FormattedMessage style={{ color: theme.colors.textColor }}>
          {translate(messages.step.scope, messages.step.options)} {step}{' '}
          {translate(messages.of.scope, messages.of.options)} 6
        </FormattedMessage>
        <FormattedMessage>
          {translate(messages.totalToPay.scope, messages.totalToPay.options)}{' '}
          {loading ? (
            <ActivityIndicator></ActivityIndicator>
          ) : (
            <>
              {currency.prefix}
              {step > 4 ? bookingData?.leftToPay.toFixed(2) : bookingTotal}
              {currency.suffix}
            </>
          )}
        </FormattedMessage>
      </View>
      <ActionButton
        title={
          customButtonTitle ??
          translate(messages.bookNow.scope, messages.bookNow.options)
        }
        onPress={async () => {
          if (navigationHandler) {
            navigationHandler();
          } else {
            handleNavigation();
          }
        }}
        textStyle={{
          color: buttonDisabled ? '#ffffffaa' : '#fff',
        }}
        buttonStyle={{
          height: 43,
          backgroundColor: buttonDisabled ? 'gray' : theme.colors.attention,
        }}
        disabled={buttonDisabled}
        loading={loading || currentBookingLoading.doBooking}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.space.s,
    paddingBottom: theme.insets.bottom + theme.space.s,
    backgroundColor: theme.colors.background,
    height: 70 + theme.insets.bottom,
    width: theme.dimensions.width,
    ...theme.defaultShadow,
  },
}));
export interface IBookNowComponentProps {
  step: number;
  buttonDisabled?: boolean;
  customButtonTitle?: string;
  navigationHandler?: () => any;
  loading?: boolean;
}
export default BookNowComponent;
