import { presentGooglePay, useGooglePay } from '@stripe/stripe-react-native';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import useTheme from 'hooks/useTheme';
import React, { useEffect, useState } from 'react';
import {
  ColorValue,
  ImageSourcePropType,
  StyleProp,
  Text,
  TouchableNativeFeedbackProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import FastImage from "react-native-fast-image";
import messages from "./messages";
import { translate } from "../../i18n";

// import {  } from 'react-native-gesture-handler';

export interface IGooglePlayButtonProps extends TouchableNativeFeedbackProps {
  textColor?: ColorValue;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: StyleProp<ViewStyle>;
  source?: ImageSourcePropType;
  children?: any;
  initPayDeposit?: () => void;
}

const GooglePayButton: React.FC<IGooglePlayButtonProps> = ({
  initPayDeposit,
  disabled = false,
  buttonStyle,
}) => {
  const [googlePaySupported, setGooglePaySupported] = useState(false);
  const dispatch = useDispatch();

  const theme = useTheme();
  const styles = makeStyles();
  const { isGooglePaySupported, initGooglePay } = useGooglePay();
  const [initedByLocal, setInitedByLocal] = useState(false);
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];

  useEffect(() => {
    async function googleInit() {
      if (!(await isGooglePaySupported({ testEnv: true }))) {
        return;
      }
      setGooglePaySupported(true);
    }

    googleInit();
  }, []);

  async function payByGoogle() {
    const { error: errorInit } = await initGooglePay({
      testEnv: true,
      merchantName: 'ooot.marketplace',
      countryCode: 'UK',
      billingAddressConfig: {
        format: 'FULL',
        isPhoneNumberRequired: true,
        isRequired: false,
      },
      existingPaymentMethodRequired: false,
      isEmailRequired: true,
    });

    if (errorInit) {
      return;
    }

    const { error } = await presentGooglePay({
      clientSecret: fetchedPaymentIntent.client_secret,
      forSetupIntent: false,
    });

    if (error) {
      // Update UI to prompt user to retry payment (and possibly another payment method)
      return;
    }
  }

  useEffect(() => {
    if (fetchedPaymentIntent?.id && initedByLocal) {
      setInitedByLocal(false);
      payByGoogle();
    }
  }, [fetchedPaymentIntent]);

  const pay = async () => {
    setInitedByLocal(true);
    initPayDeposit && initPayDeposit();
    if (fetchedPaymentIntent?.id) {
      payByGoogle();
    }
  };
  if (!googlePaySupported) return null;
  return (
    <View
      style={[
        styles.container,
        disabled && styles.containerDisabled,
        buttonStyle,
      ]}>
      <TouchableOpacity
        onPress={pay}
        disabled={disabled}
        style={{
          minWidth: 110,
          flexDirection: 'row',
          justifyContent: 'center',
        }}>

        <Text style={[styles.textStyle]}>
          {translate(messages.payButton.scope, messages.payButton.options)}
        </Text>
        <FastImage
          style={{ width: 50 }}
          resizeMode={'contain'}
          source={require('../../assets/gpay.png')}
        />
      </TouchableOpacity>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    overflow: 'hidden',
    justifyContent: 'center',
    padding: theme.space.xs,
    borderRadius: 24,
    height: 48,
    borderColor: theme.colors.textColor,
    borderWidth: 1,
    backgroundColor: theme.colors.background,
  },
  containerDisabled: {
    backgroundColor: theme.colors.grayColor,
  },
  textStyle: {
    textAlign: 'center',
    alignSelf: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: theme.space.xs,
    fontWeight: 'bold',
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
  },
}));

export { GooglePayButton };
