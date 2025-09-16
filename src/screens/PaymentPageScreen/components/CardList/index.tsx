import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import RadioButton from 'components/RadioButton';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useStripe } from '@stripe/stripe-react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import messages from 'screens/PaymentPageScreen/messages';
import { Modalize } from 'react-native-modalize';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import {
  CurrentBookingState,
  IBooking,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import BookNowComponent from 'components/BookNowComponent';
import CardFlatList from './CardFlatList';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const CardList: React.FC<ICardListProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: paymentContainerSelectors } = usePaymentContainerSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { selectors: authHelperSelectors } = useAuthHelperSlice();

  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;

  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;
  const currentBookingLoading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];

  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const { confirmPayment } = useStripe();

  const [confirmPaymentLoading, setConfirmPaymentLoading] =
    useState<boolean>(false);

  const payAppointmentWithSavedCard = async () => {
    if (fetchedPaymentIntent?.id && selectedCard != '') {
      setConfirmPaymentLoading(true);

      const cardData: {
        paymentMethodType: string;
        paymentMethodData?: any;
      } = {
        paymentMethodType: 'Card',
      };

      if (selectedCard) {
        cardData.paymentMethodData = {
          paymentMethodId: selectedCard,
        };
      }

      const { paymentIntent, error } = await confirmPayment(
        fetchedPaymentIntent?.client_secret,
        cardData,
      );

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
    <>
      <View style={{ paddingBottom: 260 }}>
        <CardFlatList />
      </View>
      <BookNowComponent
        step={6}
        navigationHandler={payAppointmentWithSavedCard}
        customButtonTitle={`${translate(
          messages.pay.scope,
          messages.pay.options,
        )} ${currency.prefix}${bookingData.leftToPay.toFixed(2)}${
          currency.suffix
        }`}
        loading={confirmPaymentLoading || currentBookingLoading.doBooking}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
  },
}));
export interface ICardListProps {}
export default CardList;
