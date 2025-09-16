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
  SafeAreaView,
  Easing,
  Platform,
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
import GiftCardElement from '../GiftCardsScreen/GiftCardElement';
import Clipboard from '@react-native-clipboard/clipboard';
import VouchersList from '../GiftCardsScreen/VouchersList';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import RowButton from 'components/RowButton';
import GiftCardPreview from './GiftCardPreview/GiftCardPreview';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { IUser } from 'containers/AuthHelper/slice/types';

const CardPaymentScreen: React.FC<ICardPaymentScreenProps> = ({
  route: {
    params: { chosenVoucher },
  },
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [amount, setAmount] = useState(1);
  const [cardPreviewOpened, setCardPreviewOpened] = useState(false);
  const animCardPreview = useRef(new Animated.Value(0)).current;
  const { selectors } = useAuthHelperSlice();
  const user = useSelector(selectors.user) as IUser;

  const giftCardModalizeRef = useRef<Modalize>(null);
  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const { confirmPayment } = useStripe();

  const fetchedPaymentIntent = useSelector(
    paymentContainerSelectors.paymentIntent,
  ) as PaymentContainerState['paymentIntent'];
  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;
  const loading = useSelector(
    ReferalContainerSelectors.loading,
  ) as ReferalContainerState['loading'];

  const {
    control,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    dispatch(ReferalContainerActions.getAllGiftCards({}));
    dispatch(ReferalContainerActions.getVouchers({}));
  }, []);

  useEffect(() => {
    if (!loading.buyVoucher) {
      giftCardModalizeRef.current?.close();
    }
  }, [loading.buyVoucher]);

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
          title: error?.localizedMessage || error?.message,
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
    setPaymentLoading(false);
  }

  function onChooseVoucher() {
    giftCardModalizeRef.current?.open();
  }

  useEffect(() => {
    if (cardPreviewOpened) openingCardPreview.start();
  }, [amount]);

  function onChangeAmount(number: number) {
    setAmount(number);
  }

  const openingCardPreview = Animated.timing(animCardPreview, {
    toValue: amount * 100 + 250,
    duration: 500,
    useNativeDriver: false,
  });
  const closingCardPreview = Animated.timing(animCardPreview, {
    toValue: 0,
    duration: 500,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const opacityCardPreview = animCardPreview.interpolate({
    inputRange: [0, amount * 100 + 250],
    outputRange: [0, 1],
  });
  const rotateCardPreview = animCardPreview.interpolate({
    inputRange: [0, 100],
    outputRange: ['0deg', '0deg'],
  });

  function toggleCardPreview() {
    if (!cardPreviewOpened) openingCardPreview.start();
    else closingCardPreview.start();
    setCardPreviewOpened(!cardPreviewOpened);
  }

  return (
    <>
      <SafeAreaView
        style={{
          marginTop: theme.space.s,
          flex: 1,
        }}>
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ marginHorizontal: theme.space.s }}>
          <View style={{ flex: 1 }}>
            <GiftCardElement
              onChangeAmount={onChangeAmount}
              item={chosenVoucher}
            />
            <View style={styles.inputContainer}>
              {/* <Animated.View
                style={{
                  height: animCardPreview,
                  opacity: opacityCardPreview,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                  }}>
                  <GiftCardPreview
                    amount={amount}
                    item={chosenVoucher}></GiftCardPreview>
                </View>
              </Animated.View> */}
              <FormattedMessage {...messages.addMagicMessage} />

              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.orderForFriend}
              />

              <ControlledTextInput
                inputStyle={styles.textInput}
                control={control}
                label="Email"
                name="email"
                placeholderTextColor={'#aeaeaeb0'}
                staticHolder={translate(
                  messages.enterEmail.scope,
                  messages.enterEmail.options,
                )}
                errorMessage={''}
                keyboardType={'email-address'}
              />

              <ControlledTextInput
                inputStyle={[styles.textInput, { height: 100 }]}
                control={control}
                label="Text"
                name="message"
                multiline
                placeholderTextColor={'#aeaeaeb0'}
                staticHolder={translate(
                  messages.enterMessage.scope,
                  messages.enterMessage.options,
                )}
                errorMessage={''}
                defaultValue={
                  `${translate(
                    messages.defaultMessage.scope,
                    messages.defaultMessage.options,
                  )}${user?.name} ${user?.surname}` + '.'
                }
              />
              <RowButton
                onPress={() => {
                  dispatch(
                    NavigationProviderActions.navigate({
                      screen: SCREENS.GIFT_CARD_PREVIEW_SCREEN as never,
                      params: {
                        amount,
                        email: getValues('email'),
                        message: getValues('message'),
                        item: chosenVoucher,
                      },
                    }),
                  );
                }}
                style={[styles.rowButtonStyle]}
                textStyle={{ color: theme.colors.attention }}
                text={translate(
                  messages.goToPreview.scope,
                  messages.goToPreview.options,
                )}
                rightArrow
                rotate={rotateCardPreview}
              />
              <ActionButton
                buttonStyle={{ margin: theme.space.s }}
                title="Pay"
                onPress={onChooseVoucher}
              />
            </View>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
      <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        modalTopOffset={100}
        childrenStyle={{
          paddingHorizontal: theme.space.s,
          marginBottom: theme.insets.bottom,
        }}
        scrollViewProps={{ showsVerticalScrollIndicator: false }}
        ref={giftCardModalizeRef}>
        <PaymentBlock
          loading={paymentLoading}
          title={translate(
            messages.sendGiftCard.scope,
            messages.sendGiftCard.options,
          )}
          amount={Number(chosenVoucher?.price)}
          paymentAmounts={amount}
          onPay={() => {
            onBuy(getValues());
          }}></PaymentBlock>
      </Modalize>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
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
    borderWidth: 1,
    padding: Platform.OS === 'ios' ? theme.space.s : 0,
  },
  textInputLabel: {
    fontSize: theme.fontSizes.small,
    fontWeight: 'bold',
  },
  amountStyle: {
    fontSize: theme.fontSizes.large,
  },
  inputContainer: {
    marginVertical: theme.space.s,
  },
  rowButtonStyle: {
    paddingVertical: theme.space.s,
  },
}));
export interface ICardPaymentScreenProps {
  route: {
    params: any;
  };
}
export default CardPaymentScreen;
