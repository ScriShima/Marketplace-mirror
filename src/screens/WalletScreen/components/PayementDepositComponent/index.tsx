import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import messages from '../../messages';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import ControlledTextInput from 'components/ControlledTextInput';
import CardFlatList from 'screens/PaymentPageScreen/components/CardList/CardFlatList';
import PaymentMethodSelector from 'screens/PaymentPageScreen/components/PaymentMethodSelector';
import { GooglePayButton } from 'components/GooglePayButton';
import { ApplePayButton } from 'components/ApplePayButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const PaymentDeposit: React.FC<IPaymentDepositProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const [selectedAmount, setSelectedAmount] = useState<number>(20);
  const [amountText, setAmountText] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;
  const cards = useSelector(
    paymentContainerSelectors.cards,
  ) as PaymentContainerState['cards'];
  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const paymentContainerLoading = useSelector(
    paymentContainerSelectors.loading,
  ) as PaymentContainerState['loading'];

  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const paymentMethod = useSelector(
    paymentContainerSelectors.paymentMethod,
  ) as PaymentContainerState['paymentMethod'];
  const { confirmPayment, confirmApplePayPayment } = useStripe();

  useEffect(() => {
    dispatch(paymentContainerActions.initPaymentIntent({}));
  }, [selectedAmount, amountText]);

  const payDeposit = async () => {
    console.log('payDeposit', fetchedPaymentIntent);
    if (fetchedPaymentIntent?.id) {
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

      let result;
      if (
        !cardData.paymentMethodData &&
        cardInputComplete &&
        cardData.paymentMethodType !== 'Card'
      ) {
        result = await confirmApplePayPayment(
          fetchedPaymentIntent?.client_secret,
        );
      } else {
        result = await confirmPayment(
          fetchedPaymentIntent?.client_secret,
          cardData,
        );
      }

      let error = result.error;

      if (error) {
        console.log(
          'payDepositErr',
          error.message,
          error.localizedMessage,
          error.declineCode,
          error.code,
        );

        setLoading(false);

        dispatch(
          showAlertAction({
            title: error.message,
            duration: 3000,
            gravity: 'top',
            type: 'warning',
          }),
        );
      } else {
        dispatch(
          paymentContainerActions.payDeposit({
            paymentIntentID: fetchedPaymentIntent?.id,
          }),
        );
      }
    }
  };

  useEffect(() => {
    if (
      fetchedPaymentIntent?.id &&
      (cardInputComplete || (paymentMethod === 'myCards' && selectedCard))
    ) {
      payDeposit();
    }
  }, [fetchedPaymentIntent]);

  const [cardInputComplete, setCardInputComplete] = useState<boolean>(false);

  const initPayDeposit = async (payAnyway?: boolean) => {
    const payByGoogleOrApple = typeof payAnyway === 'boolean' && payAnyway;
    if (payByGoogleOrApple) setCardInputComplete(true);
    if (
      payByGoogleOrApple ||
      cardInputComplete ||
      (paymentMethod === 'myCards' && selectedCard)
    ) {
      setLoading(true);
      dispatch(
        paymentContainerActions.getPaymentIntent({
          amount: selectedAmount === 0 ? Number(amountText) : selectedAmount,
        }),
      );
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
    <KeyboardAwareScrollView>
      <FormattedMessage
        customFontFamily="POPPINS_MEDIUM"
        style={{ padding: theme.space.s }}
        {...messages.selectValue}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        {[20, 50, 100, 0].map((value, index) => (
          <TouchableOpacity
            key={index}
            style={{
              flex: 1 / 4,
              justifyContent: 'center',
              alignItems: 'center',
              margin: theme.space.xs,
              marginVertical: theme.space.xxs,
              padding: theme.space.xs,
              paddingVertical: theme.space.s,
              borderWidth: 1,
              borderRadius: theme.space.xs,
              borderColor: theme.colors.primary,
              backgroundColor:
                value == selectedAmount
                  ? theme.colors.primary
                  : `${theme.colors.primary}20`,
            }}
            onPress={() => {
              {
                setSelectedAmount(value);
              }
            }}>
            <FormattedMessage
              style={[
                {
                  color:
                    value == selectedAmount
                      ? theme.colors.background
                      : theme.colors.primary,
                },
              ]}>
              {value == 0 ? 'Other' : currency.prefix + ' ' + value}
            </FormattedMessage>
          </TouchableOpacity>
        ))}
      </View>
      {selectedAmount == 0 && (
        <>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={{ padding: theme.space.s }}
            {...messages.typeValue}
          />
          <View style={{ padding: theme.space.s }}>
            <ControlledTextInput
              control={control}
              label="Value"
              name="value"
              placeholderTextColor={theme.colors.secondary}
              staticHolder={translate(
                messages.typeValue.scope,
                messages.typeValue.options,
              )}
              errorMessage={errors.value?.message}
              defaultValue={amountText}
              onChange={(text) => setAmountText(text.nativeEvent.text)}
              inputStyle={{
                borderRadius: theme.space.s,
                borderWidth: 1,
                textAlign: 'center',
                paddingVertical: theme.space.s,
                paddingHorizontal: theme.space.xs,
              }}
              keyboardType="number-pad"
            />
          </View>
        </>
      )}
      <PaymentMethodSelector noCash />

      {paymentMethod === 'card' && (
        <View>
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
            }}
            onCardChange={(e) => {
              setCardInputComplete(e.complete);
            }}
          />
          <View style={{ padding: theme.space.m }}>
            <ActionButton
              title={translate(
                messages.topUpBalance.scope,
                messages.topUpBalance.options,
              )}
              onPress={
                selectedAmount === 0
                  ? handleSubmit(initPayDeposit)
                  : initPayDeposit
              }
              loading={
                loading ||
                paymentContainerLoading.paymentDeposit ||
                paymentContainerLoading.paymentIntent
              }
            />
          </View>
          <View
            style={{
              marginHorizontal: theme.space.m,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <GooglePayButton initPayDeposit={() => initPayDeposit(true)} />
            <ApplePayButton
              sum={selectedAmount === 0 ? Number(amountText) : selectedAmount}
              title={translate(
                messages.paymentDeposit.scope,
                messages.paymentDeposit.options,
              )}
              initPayDeposit={() => initPayDeposit(true)}
            />
          </View>
        </View>
      )}
      {paymentMethod === 'myCards' && (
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
              )}
              : {cards.length}
            </FormattedMessage>
          </View>
          <CardFlatList noAdd={true}></CardFlatList>
          <View style={{ padding: theme.space.m }}>
            <ActionButton
              title={translate(
                messages.topUpBalance.scope,
                messages.topUpBalance.options,
              )}
              onPress={
                selectedAmount === 0
                  ? () => handleSubmit(initPayDeposit())
                  : () => initPayDeposit()
              }
              disabled={
                loading ||
                paymentContainerLoading.paymentDeposit ||
                paymentContainerLoading.paymentIntent
              }
              loading={
                loading ||
                paymentContainerLoading.paymentDeposit ||
                paymentContainerLoading.paymentIntent
              }
            />
          </View>
        </>
      )}
    </KeyboardAwareScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPaymentDepositProps {}
export default PaymentDeposit;
