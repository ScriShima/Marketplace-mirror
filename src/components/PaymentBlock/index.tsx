import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { GooglePayButton } from 'components/GooglePayButton';
import { CardField } from '@stripe/stripe-react-native';
import PaymentMethodSelector from 'screens/PaymentPageScreen/components/PaymentMethodSelector';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CardFlatList from 'screens/PaymentPageScreen/components/CardList/CardFlatList';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { ApplePayButton } from 'components/ApplePayButton';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const PaymentBlock = ({
  amount,
  onPay,
  title,
  loading,
  paymentAmounts = 1,
  breakdown,
}: {
  amount: number;
  onPay: () => void;
  title: string;
  loading?: boolean;
  paymentAmounts?: number;
  breakdown?: any;
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [localPaymentIntentInited, setLocalPaymentIntentInited] =
    useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    // resolver: yupResolver(schema),
  });
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const token = useSelector(authHelperSelectors.token) as string;
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const [cardInputComplete, setCardInputComplete] = useState<boolean>(false);
  const paymentMethod = useSelector(
    paymentContainerSelectors.paymentMethod,
  ) as PaymentContainerState['paymentMethod'];
  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;

  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const paymentContainerLoading = useSelector(
    paymentContainerSelectors.loading,
  ) as PaymentContainerState['loading'];

  const cards = useSelector(
    paymentContainerSelectors.cards,
  ) as PaymentContainerState['cards'];

  useEffect(() => {
    dispatch(paymentContainerActions.getStripeCards({}));
  }, []);

  useEffect(() => {
    if (fetchedPaymentIntent?.id && localPaymentIntentInited) {
      onPay();
    }
  }, [localPaymentIntentInited, fetchedPaymentIntent?.id]);

  const initPayDeposit = async (payAnyway?: any) => {
    const payByGoogleOrApple = typeof payAnyway === 'boolean' && payAnyway;
    if (
      payByGoogleOrApple ||
      cardInputComplete ||
      (paymentMethod === 'myCards' && selectedCard)
    ) {
      setLocalPaymentIntentInited(true);
      console.log('paymentContainerActions.getPaymentIntent');

      Array.from({ length: paymentAmounts }).forEach(() => {
        dispatch(
          paymentContainerActions.getPaymentIntent({
            amount,
            breakdown,
          }),
        );
      });
    } else {
      dispatch(
        showAlertAction({
          title: translate(
            messages.cardDetailsIncomplete.scope,
            messages.cardDetailsIncomplete.options,
          ),
          duration: 1000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
  };

  return (
    <>
      <PaymentMethodSelector noCash />

      {paymentMethod === 'card' && (token || guestToken) && (
        <View>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            {...messages.cardDetails}
            style={{
              padding: theme.space.m,
              paddingBottom: 0,
            }}></FormattedMessage>

          <CardField
            autofocus
            postalCodeEnabled={false}
            placeholders={{ number: '4242 4242 4242 4242' }}
            cardStyle={{
              backgroundColor: theme.colors.background,
            }}
            style={{
              width: '100%',
              height: 50,
            }}
            onCardChange={(e) => {
              setCardInputComplete(e.complete);
            }}
          />
          <View style={{ padding: theme.space.m }}>
            <ActionButton
              title={title}
              onPress={
                amount === 0 ? handleSubmit(initPayDeposit) : initPayDeposit
              }
              loading={paymentContainerLoading.paymentIntent || loading}
            />
          </View>
        </View>
      )}
      {paymentMethod === 'myCards' && token && (
        <>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{ padding: theme.space.s }}
              {...messages.yourCards}></FormattedMessage>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{ padding: theme.space.s }}>
              {translate(
                messages.totalCards.scope,
                messages.totalCards.options,
              )}{' '}
              :{cards.length}
            </FormattedMessage>
          </View>
          <CardFlatList></CardFlatList>
          <View style={{ padding: theme.space.m }}>
            <ActionButton
              disabled={!selectedCard}
              title={title}
              onPress={
                amount === 0
                  ? () => handleSubmit(initPayDeposit)
                  : () => initPayDeposit()
              }
              loading={paymentContainerLoading.paymentIntent || loading}
            />
          </View>
        </>
      )}
      <View
        style={{
          marginHorizontal: theme.space.m,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <GooglePayButton initPayDeposit={() => initPayDeposit(true)} />
        <ApplePayButton
          sum={amount}
          loading={paymentContainerLoading.paymentIntent || loading}
          title={title}
          initPayDeposit={() => initPayDeposit(true)}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPaymentBlockProps {}
export default PaymentBlock;
