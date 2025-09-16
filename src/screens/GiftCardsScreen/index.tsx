import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  useWindowDimensions,
  Animated,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import {
  GiftCard,
  ReferalContainerState,
  Voucher,
} from 'containers/ReferalContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import messages from './messages';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Modalize } from 'react-native-modalize';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './schema';
import { translate } from 'i18n';
import { ActionButton } from 'components/ActionButton';
import PaymentBlock from 'components/PaymentBlock';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useStripe } from '@stripe/stripe-react-native';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { BASE_URL } from 'utils';
import GiftCardElement from './GiftCardElement';
import Clipboard from '@react-native-clipboard/clipboard';
import VouchersList from './VouchersList';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';

const GiftCardsScreen: React.FC<IGiftCardsScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [chosenVoucher, setChosenVoucher] = useState<GiftCard | null>(null);
  const [amount, setAmount] = useState(1);

  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const [copiedValue, setCopiedValue] = useState('');
  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const { confirmPayment } = useStripe();

  const giftCards = useSelector(
    ReferalContainerSelectors.allGiftCards,
  ) as GiftCard[];

  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;
  const loading = useSelector(
    ReferalContainerSelectors.loading,
  ) as ReferalContainerState['loading'];
  const currency = useSelector(currencySelectors.currency) as ICurrency;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    dispatch(ReferalContainerActions.getAllGiftCards({}));
    dispatch(ReferalContainerActions.getVouchers({}));
  }, []);

  async function onBuy(payload: { message: string; email: string }) {
    if (!fetchedPaymentIntent.id) return;
    setPaymentLoading(true);
    const { message, email } = payload;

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

    if (!error && chosenVoucher?.id) {
      dispatch(
        ReferalContainerActions.buyVoucher({
          stripePaymentID: paymentIntent.id,
          id: chosenVoucher.id,
          message,
          email,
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
    setPaymentLoading(false);
  }

  function onChooseVoucher(item: GiftCard) {
    dispatch(
      NavigationProviderActions.navigate({
        screen: SCREENS.CARD_PAYMENT_SCREEN as never,
        params: { chosenVoucher: item },
      }),
    );

    setChosenVoucher(item);
  }

  function onChangeAmount(number: number) {
    setAmount(number);
  }

  function onChoose(voucher: Voucher) {
    setCopiedValue(voucher.barcode);
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }

  return (
    <>
      <View style={styles.container}>
        {!!giftCards.length ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 20,
              padding: theme.space.s,
            }}>
            {giftCards.map((item) => (
              <View style={{ marginBottom: theme.space.s }}>
                <GiftCardElement
                  item={item}
                  onChooseVoucher={onChooseVoucher}
                />
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={{ marginTop: 100 }}>
            <ActivityIndicator></ActivityIndicator>
          </View>
        )}
      </View>
      {/* <View
        style={{
          width: '100%',
          marginBottom: theme.insets.bottom,
        }}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{
            marginLeft: theme.space.s,
            fontSize: theme.fontSizes.medium,
          }}
          {...messages.yourCards}></FormattedMessage>

        <VouchersList></VouchersList>
      </View> */}

      <Animated.View
        style={[
          { opacity: fadeAnim },
          {
            justifyContent: 'center',
            width: '100%',
            position: 'absolute',
            bottom: 30,
            flexDirection: 'row',
            zIndex: -1,
          },
        ]}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            borderRadius: theme.space.s,
            padding: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <FormattedMessage
            style={{ fontSize: theme.fontSizes.large }}
            customFontFamily="POPPINS_MEDIUM">
            Chosen
          </FormattedMessage>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={{
              fontSize: theme.fontSizes.large,
              marginLeft: theme.space.xxs,
            }}>
            {copiedValue}
          </FormattedMessage>
        </View>
      </Animated.View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingBottom: 0,
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  title: {
    fontSize: theme.fontSizes.large,
  },
  text: {
    fontSize: theme.fontSizes.small,
  },
  giftCardItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    color: theme.colors.success,
  },
  addArrows: {
    flexDirection: 'row',
  },
  textInput: {
    borderRadius: theme.space.xs,
    marginBottom: theme.space.s,
  },
  amountStyle: {
    fontSize: theme.fontSizes.large,
  },
}));
export interface IGiftCardsScreenProps {}
export default GiftCardsScreen;
