import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import messages from './messages';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import {
  CurrentBookingState,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';

const BookingConfirmationScreen: React.FC<
  IBookingConfirmationScreenProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const paymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;

  const loading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];

  let pressed = false;

  const doBooking = () => {
    if (pressed) return;

    pressed = true;
    dispatch(
      currentBookingActions.doBooking({
        payment_method: 'balance',
        token: guestToken,
        breakdown: bookingData.breakdown,
      }),
    );
  };

  useEffect(() => {
    if (loading.doBooking === false) {
      pressed = false;
    }
  }, [loading.doBooking]);

  return (
    <View
      style={{
        paddingHorizontal: theme.space.s,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
      }}>
      <FormattedMessage
        style={{
          color: theme.colors.textColor,
          fontSize: theme.fontSizes.h2.md,
          textAlign: 'center',
          marginBottom: theme.space.s,
        }}>
        {translate(messages.orderIsPaid.scope, messages.orderIsPaid.options)}
      </FormattedMessage>
      <ActionButton
        disabled={pressed || loading.doBooking}
        loading={pressed || loading.doBooking}
        onPress={doBooking}
        title={translate(
          messages.confirmOrder.scope,
          messages.confirmOrder.options,
        )}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IBookingConfirmationScreenProps {}
export default BookingConfirmationScreen;
