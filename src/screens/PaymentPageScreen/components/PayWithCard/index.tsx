import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import messages from 'screens/PaymentPageScreen/messages';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import {
  CurrentBookingState,
  IBooking,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import BookNowComponent from 'components/BookNowComponent';
import { GooglePayButton } from 'components/GooglePayButton';
import { ApplePayButton } from 'components/ApplePayButton';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const PayWithCard: React.FC<IPayWithCardProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: paymentContainerSelectors } = usePaymentContainerSlice();
  const { selectors: authHelperSelectors } = useAuthHelperSlice();

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const { total: bookingTotal } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  const currentBookingLoading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];

  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;

  const { confirmPayment, confirmApplePayPayment } = useStripe();

  const [confirmPaymentLoading, setConfirmPaymentLoading] =
    useState<boolean>(false);

  const payAppointment = async () => {
    if (fetchedPaymentIntent?.id) {
      setConfirmPaymentLoading(true);

      let result;

      result = await confirmPayment(fetchedPaymentIntent?.client_secret, {
        paymentMethodType: 'Card',
      });
      let error = result.error;

      if (!error) {
        dispatch(
          currentBookingActions.doBooking({
            payment_method: 'stripe',
            stripe_payment_intent: fetchedPaymentIntent?.id,
            token: guestToken,
            breakdown: bookingData.breakdown,
          }),
        );
      } else {
        dispatch(
          showAlertAction({
            title: error.localizedMessage,
            duration: 3000,
            gravity: 'top',
            type: 'warning',
          }),
        );
      }
      setConfirmPaymentLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FormattedMessage
        customFontFamily="POPPINS_MEDIUM"
        {...messages.cardDetails}
        style={{
          padding: theme.space.m,
          paddingBottom: 0,
        }}></FormattedMessage>

      <CardField
        postalCodeEnabled={false}
        placeholders={{ number: '4242 4242 4242 4242' }}
        cardStyle={{
          backgroundColor: theme.colors.background,
        }}
        style={{
          width: '100%',
          height: 50,
          marginVertical: 30,
        }}
      />
      <View style={{ paddingHorizontal: theme.space.s }}>
        <GooglePayButton />
        <ApplePayButton
          paidByApple={() =>
            dispatch(
              currentBookingActions.doBooking({
                payment_method: 'stripe',
                stripe_payment_intent: fetchedPaymentIntent?.id,
                token: guestToken,
              }),
            )
          }
          sum={bookingData.leftToPay}
          title={translate(messages.pay.scope, messages.pay.options)}
        />
      </View>
      <BookNowComponent
        step={6}
        navigationHandler={() => payAppointment()}
        customButtonTitle={`${translate(
          messages.pay.scope,
          messages.pay.options,
        )} ${currency.prefix}${bookingData.leftToPay.toFixed(2)}${
          currency.suffix
        }`}
        loading={confirmPaymentLoading || currentBookingLoading.doBooking}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPayWithCardProps {}
export default PayWithCard;
