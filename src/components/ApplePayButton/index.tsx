import {
  useApplePay,
  useStripe,
  ApplePayButton as ApplePayButtonBlock,
} from '@stripe/stripe-react-native';
import { ActionButton } from 'components/ActionButton';
import { mixpanel } from 'containers/App';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import useTheme from 'hooks/useTheme';
import React, { useEffect, useState } from 'react';
import {
  ColorValue,
  StyleSheet,
  Text,
  TouchableNativeFeedbackProps,
  View,
  TouchableNativeFeedback,
  TouchableOpacity,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  ImageProps,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'utils/makeStyleSheet';
// import {  } from 'react-native-gesture-handler';
export interface IApplePayButtonProps extends TouchableNativeFeedbackProps {
  textColor?: ColorValue;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: StyleProp<ViewStyle>;
  source?: ImageSourcePropType;
  children?: any;
  title: string;
  sum: number;
  initPayDeposit?: () => void;
  paidByApple?: () => void;
}

const ApplePayButton: React.FC<IApplePayButtonProps> = ({
  initPayDeposit,
  disabled = false,
  buttonStyle,
  sum,
  title,
  paidByApple,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { presentApplePay, isApplePaySupported, confirmApplePayPayment } =
    useApplePay();

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const currency = useSelector(currencySelectors.currency) as ICurrency;
  async function payByApple() {
    const { error } = await confirmApplePayPayment(
      fetchedPaymentIntent.client_secret,
    );
    if (!error) {
      paidByApple && paidByApple();
      mixpanel.trackWithGroups(
        'applePay',
        { applePayment: true },
        { payment: 'applePaymentSuccess', applePay: 'applePaymentSuccess' },
      );
    }
  }
  useEffect(() => {
    if (fetchedPaymentIntent?.id) {
      payByApple();
    }
  }, [fetchedPaymentIntent?.id]);

  const pay = async () => {
    mixpanel.trackWithGroups(
      'applePay',
      { presentApplePay: true },
      { payment: 'openApplePay', applePay: 'openApplePay' },
    );
    const { error } = await presentApplePay({
      cartItems: [
        {
          label: title,
          amount: sum.toFixed(2),
        },
        {
          label: 'OOOT.COM',
          amount: sum.toFixed(2),
        },
      ],
      country: 'UK',
      currency: currency.code,

      requiredShippingAddressFields: ['emailAddress'],
      requiredBillingContactFields: ['phoneNumber', 'name'],
    });
    if (!error) {
      initPayDeposit && initPayDeposit();
      if (fetchedPaymentIntent?.id) {
        payByApple();
      }
    }
  };
  if (!isApplePaySupported) return null;

  return (
    <View
      style={[
        styles.container,
        disabled && styles.containerDisabled,
        buttonStyle,
      ]}>
      <ApplePayButtonBlock
        type="buy"
        buttonStyle="black"
        width={200}
        height={45}
        onPress={pay}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    borderRadius: theme.space.xxs,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  containerDisabled: {
    backgroundColor: 'grey',
  },
  textStyle: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontWeight: 'bold',
    color: theme.colors.background,
  },
}));

export { ApplePayButton };
