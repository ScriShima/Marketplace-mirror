import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/PaymentPageScreen/messages';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { IBooking, IBookingData } from 'containers/CurrentBooking/slice/types';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import CardList from './components/CardList';
import PaymentMethodSelector from './components/PaymentMethodSelector';
import { doBookingFunction } from 'containers/CurrentBooking/slice/saga';
import PayWithCard from './components/PayWithCard';
import BookNowComponent from 'components/BookNowComponent';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const PaymentPageScreen: React.FC<IPaymentPageScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;

  const paymentMethod = useSelector(
    paymentContainerSelectors.paymentMethod,
  ) as PaymentContainerState['paymentMethod'];
  const paymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];

  useEffect(() => {
    dispatch(paymentContainerActions.getStripeCards({}));
  }, []);

  const doBooking = () => {
    dispatch(
      currentBookingActions.doBooking({
        payment_method: 'cash',
        token: guestToken,
        breakdown: bookingData.breakdown,
      }),
    );
  };

  return (
    <View style={styles.container}>
      <PaymentMethodSelector />
      {paymentMethod === 'myCards' && <CardList />}
      {paymentMethod === 'card' && <PayWithCard />}
      {paymentMethod === 'cash' && (
        <BookNowComponent step={6} navigationHandler={doBooking} />
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: theme.space.s,
  },
}));
export interface IPaymentPageScreenProps {}
export default PaymentPageScreen;
