import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SelectedServicesComponent from './components/SelectedServicesComponent';
import LocationCard from './components/LocationCard';
import BookNowComponent from 'components/BookNowComponent';
import AppointmentDetailsComponent from './components/AppointmentDetailsComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useDispatch, useSelector } from 'react-redux';
import {
  CurrentBookingState,
  IBooking,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import LoginForm from 'screens/AccountScreen/components/LoginForm';
import LoginRegisterComponent from 'screens/AccountScreen/components/LoginRegisterComponent';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import messages from './messages';
import { ScrollView } from 'react-native-gesture-handler';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { request } from 'utils';
import { GET_CART_PRICE_API } from 'containers/CurrentBooking/slice/api';
import VouchersList from 'screens/GiftCardsScreen/VouchersList';
import {
  ReferalContainerState,
  Voucher,
} from 'containers/ReferalContainer/slice/types';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { CurrentBookingHelperState } from 'containers/CurrentBookingHelper/slice/types';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';

function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

const CheckoutScreen: React.FC<ICheckoutScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [promocode, setPromocode] = useState('');
  const [promocodeLocked, setPromocodeLocked] = useState(false);
  const [balanceReserved, setBalanceReserved] = useState(0);
  const [chosenVouchers, setChosenVouchers] = useState<Voucher[]>([]);
  const [isBalanceUsed, setIsBalanceUsed] = useState(false);

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const {
    actions: paymentContainerActions,
    selectors: paymentContainerSelectors,
  } = usePaymentContainerSlice();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const {
    services: selectedServices,
    location,
    staff,
  } = useSelector(currentBookingSelectors.booking) as IBooking;

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;

  const currency = useSelector(currencySelectors.currency) as ICurrency;
  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const token = useSelector(authHelperSelectors.token) as string;
  const error = useSelector(currentBookingSelectors.error) as string;
  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const vouchers = useSelector(ReferalContainerSelectors.vouchers) as Voucher[];
  const currentVoucher = useSelector(
    currentBookingSelectors.currentVoucher,
  ) as Voucher;
  const balanceString = useSelector(
    paymentContainerSelectors.balance,
  ) as string;
  const balance = balanceString ? Number(balanceString?.replace(',', '')) : 0;
  const loading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  function getBookingData() {
    dispatch(
      currentBookingActions.getBookingData({
        token: token || guestToken,
        coupon: promocode,
        location_id: location?.id,
        services: selectedServices.map((item) => item.id),
        vouchers: chosenVouchers.map((item) => ({
          voucher: item.barcode,
          amount: item.newAmount,
        })),
        balance: balanceReserved,
      }),
    );
  }

  useEffect(() => {
    // console.log(bookingData.balanceTotal, 'bookingData.balanceTotal useEffect');
    if (bookingData.balanceTotal !== balanceReserved)
      setBalanceReserved(bookingData.balanceTotal);
  }, [bookingData.balanceTotal]);

  function toggleBalancePayment() {
    if (balanceReserved) {
      setIsBalanceUsed(false);
      setBalanceReserved(0);
      return;
    }

    if (balance <= 0) {
      return;
    }

    setIsBalanceUsed(true);

    if (Number(balance) > Number(bookingData?.leftToPay)) {
      setBalanceReserved(bookingData?.leftToPay);
    } else {
      console.log(balance, bookingData?.leftToPay, '___________ALO_________');

      setBalanceReserved(balance);
    }
  }

  function deletePromoVoucherCode() {
    setPromocode('');
    setPromocodeLocked(false);
  }

  useEffect(() => {
    if (!guestToken) dispatch(paymentContainerActions.getMyBalance({}));
  }, []);

  // function onChooseVoucher() {
  //   const item = vouchers.find((item) => item.barcode === newVoucher);
  //   if (!item) return;

  //   const textToNum =
  //     bookingData?.leftToPay < Number(item.amount)
  //       ? bookingData?.leftToPay
  //       : Number(item.amount);
  //   const newItem = JSON.parse(JSON.stringify(item));
  //   newItem.newAmount = textToNum;

  //   setChosenVouchers([
  //     ...chosenVouchers.filter((el) => el.id !== item.id),
  //     newItem,
  //   ]);
  // }

  function changeVoucherText(item: Voucher, text: string) {
    // const textToNum = Number(text);
    // let newNumber = !isNaN(textToNum) ? textToNum : 0;
    // if (bookingData?.amountToPay < newNumber)
    //   newNumber = bookingData.amountToPay;
    // if (newNumber <= item.value + item.value_left) {
    //   const newItem = JSON.parse(JSON.stringify(item));
    //   newItem.newAmount = newNumber;
    //   const newIndex = chosenVouchers.findIndex(
    //     (el) => el.barcode === item.barcode,
    //   );
    //   const newChosenVouchers = JSON.parse(JSON.stringify(chosenVouchers));
    //   newChosenVouchers[newIndex] = newItem;
    //   setChosenVouchers(newChosenVouchers);
    // }
  }

  function deleteVoucher(id: string | number) {
    setChosenVouchers([...chosenVouchers.filter((el) => el.id !== id)]);
  }

  // useEffect(() => {
  //   if (balanceReserved > 0 && bookingData.leftToPay > 0)
  //     if (balance > bookingData?.leftToPay) {
  //       setBalanceReserved(balanceReserved + bookingData?.leftToPay);
  //     } else {
  //       setBalanceReserved(balance);
  //     }
  // }, [bookingData.leftToPay]);

  useEffect(() => {
    getBookingData();
  }, [chosenVouchers, balanceReserved, promocodeLocked]);

  function checkPromoVoucher() {
    dispatch(
      currentBookingActions.claimVoucher({
        code: promocode,
        token: token || guestToken,
      }),
    );
  }

  useEffect(() => {
    if (!loading.claimVoucher) {
      if (currentVoucher) {
        setChosenVouchers([
          ...chosenVouchers.filter(
            (el) => el.barcode !== currentVoucher.barcode,
          ),
          currentVoucher,
        ]);
      }
      getBookingData();
    }
  }, [loading.claimVoucher, currentVoucher]);

  useEffect(() => {
    if (bookingData?.couponTotal) setPromocodeLocked(true);
    else setPromocodeLocked(false);
  }, [bookingData?.couponTotal]);
  return (
    <>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        enableAutomaticScroll={Platform.OS === 'ios'}
        showsVerticalScrollIndicator={false}
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 150 }}>
        {!!token || !!guestToken ? (
          <>
            {!!location && <LocationCard location={location} />}
            <AppointmentDetailsComponent />
            <View
              style={{
                height: 1,
                backgroundColor: '#aeaeae80',
                margin: theme.space.s,
              }}
            />
            <SelectedServicesComponent />
            {!!bookingData?.servicesTotal &&
              bookingData?.servicesTotal - bookingData?.amountToPay !== 0 && (
                <View
                  style={{
                    flexDirection: 'row',
                    padding: theme.space.s,
                    justifyContent: 'space-between',
                    marginTop: theme.space.s,
                  }}>
                  <FormattedMessage
                    style={{
                      fontWeight: 'bold',
                      color: theme.colors.attention,
                    }}
                    {...messages.Discount}
                  />
                  {
                    <FormattedMessage
                      style={{
                        fontWeight: 'bold',
                        paddingHorizontal: theme.space.xs,
                      }}>
                      - {currency.prefix}
                      {(
                        bookingData?.servicesTotal - bookingData?.amountToPay
                      )?.toFixed(2)}
                      {currency.suffix}
                    </FormattedMessage>
                  }
                </View>
              )}

            <View
              style={{
                flexDirection: 'row',
                padding: theme.space.s,
                justifyContent: 'space-between',
                marginTop: theme.space.s,
              }}>
              <FormattedMessage
                style={{ fontWeight: 'bold' }}
                {...messages.Total}
              />
              {loading.getBookingData ? (
                <ActivityIndicator></ActivityIndicator>
              ) : (
                <FormattedMessage
                  style={{
                    fontWeight: 'bold',
                    paddingHorizontal: theme.space.xs,
                  }}>
                  {currency.prefix}
                  {bookingData?.leftToPay?.toFixed(2)}
                  {currency.suffix}
                </FormattedMessage>
              )}
            </View>
            {!chosenVouchers.length && (
              <View
                style={{
                  paddingHorizontal: theme.space.s,
                  paddingVertical: theme.space.xxs,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <TextInput
                  editable={!isBalanceUsed}
                  value={promocode}
                  placeholder={
                    !isBalanceUsed
                      ? translate(
                          messages.yourPromo.scope,
                          messages.yourPromo.options,
                        )
                      : translate(
                          messages.yourPromoBlocked.scope,
                          messages.yourPromoBlocked.options,
                        )
                  }
                  style={{
                    color: theme.colors.textColor,
                    flex: 1,
                    paddingHorizontal: theme.space.xs,
                    marginRight: theme.space.xs,
                    paddingVertical: theme.space.s,
                    borderRadius: theme.space.xxs,
                    borderWidth: 1,
                    height: 43,
                  }}
                  onChangeText={(text) => {
                    if (!promocodeLocked) setPromocode(text);
                  }}
                />
                {/* Add code */}
                <ActionButton
                  disabled={
                    !isBalanceUsed ? loading.claimVoucher : isBalanceUsed
                  }
                  loading={loading.claimVoucher}
                  title={
                    promocodeLocked
                      ? translate(
                          messages.deleteCode.scope,
                          messages.deleteCode.options,
                        )
                      : translate(
                          messages.addCode.scope,
                          messages.addCode.options,
                        )
                  }
                  onPress={() =>
                    !promocodeLocked
                      ? checkPromoVoucher()
                      : deletePromoVoucherCode()
                  }
                  buttonStyle={[
                    styles.buttonStyle,
                    {
                      backgroundColor: !isBalanceUsed
                        ? theme.colors.primary
                        : theme.colors.secondary,
                    },
                  ]}
                />
              </View>
            )}
            {!promocodeLocked && !!chosenVouchers.length && (
              <View
                style={{
                  width: '100%',
                }}>
                <FormattedMessage
                  customFontFamily="POPPINS_BOLD"
                  style={{
                    marginLeft: theme.space.s,
                    fontSize: theme.fontSizes.medium,
                    marginTop: theme.space.m,
                  }}
                  {...messages.yourVouchers}></FormattedMessage>
                {chosenVouchers.map((item) => {
                  return (
                    <>
                      <FormattedMessage
                        customFontFamily="POPPINS_MEDIUM"
                        style={{
                          marginLeft: theme.space.s,
                          fontSize: theme.fontSizes.small,
                        }}>
                        {item.barcode}
                        {'  '}
                        {translate(
                          messages.max.scope,
                          messages.max.options,
                        )}{' '}
                        {currency.prefix}
                        {item.value}
                      </FormattedMessage>
                      <View
                        style={{
                          flexDirection: 'row',
                          marginBottom: theme.space.s,
                          marginHorizontal: theme.space.s,
                        }}>
                        <TextInput
                          value={`${
                            item.newAmount >= 0 ? item.newAmount : item.value
                          }`}
                          keyboardType="number-pad"
                          placeholder={translate(
                            messages.voucherAmount.scope,
                            messages.voucherAmount.options,
                          )}
                          style={{
                            flex: 1,
                            paddingHorizontal: theme.space.xs,
                            paddingVertical: theme.space.s,
                            borderRadius: theme.space.xxs,
                            marginRight: theme.space.xs,

                            borderWidth: 1,
                            height: 43,
                          }}
                          onChangeText={(text) => {
                            changeVoucherText(item, text);
                          }}
                        />
                        <ActionButton
                          title={translate(
                            messages.deleteVoucher.scope,
                            messages.deleteVoucher.options,
                          )}
                          onPress={() => deleteVoucher(item.id)}
                          buttonStyle={{
                            height: 43,
                            backgroundColor: theme.colors.primary,
                          }}
                        />
                      </View>
                    </>
                  );
                })}
                {/* <View
                  style={{
                    paddingHorizontal: theme.space.s,
                    paddingVertical: theme.space.xxs,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <TextInput
                    value={newVoucher}
                    placeholder={translate(
                      messages.yourVoucherCode.scope,
                      messages.yourVoucherCode.options,
                    )}
                    style={{
                      flex: 1,
                      paddingHorizontal: theme.space.xs,
                      marginRight: theme.space.xs,
                      paddingVertical: theme.space.s,
                      borderRadius: theme.space.xxs,
                      borderWidth: 1,
                      height: 43,
                    }}
                    onChangeText={(text) => {
                      setNewVoucher(text);
                    }}
                  />
                  <ActionButton
                    title={
                      promocodeLocked
                        ? translate(
                            messages.deleteCode.scope,
                            messages.deleteCode.options,
                          )
                        : translate(
                            messages.addVoucher.scope,
                            messages.addVoucher.options,
                          )
                    }
                    onPress={() => checkVoucher()}
                    buttonStyle={{
                      height: 43,
                      backgroundColor: theme.colors.primary,
                    }}
                  />
                </View> */}
              </View>
            )}
            {!!balance && (
              <View
                style={{
                  paddingHorizontal: theme.space.s,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: theme.space.s,
                }}>
                <FormattedMessage
                  style={{
                    fontSize: theme.fontSizes.medium,
                    textAlign: 'center',
                    fontWeight: '600',
                    marginTop: theme.space.xxs,
                  }}>
                  {promocodeLocked
                    ? `${translate(
                        messages.balanceLocked.scope,
                        messages.balanceLocked.options,
                      )}`
                    : `${translate(
                        messages.balance.scope,
                        messages.balance.options,
                      )} ${': '} ${currency.prefix} ${numberWithCommas(
                        balance - balanceReserved,
                      )}`}
                </FormattedMessage>
                {/* PayWith */}
                {balance > 0 && (
                  <ActionButton
                    disabled={promocodeLocked}
                    onPress={toggleBalancePayment}
                    buttonStyle={[
                      styles.buttonStyle,
                      {
                        backgroundColor: promocodeLocked
                          ? theme.colors.secondary
                          : theme.colors.primary,
                      },
                    ]}
                    title={
                      !!balanceReserved
                        ? translate(
                            messages.removeBalancePayment.scope,
                            messages.removeBalancePayment.options,
                          )
                        : translate(
                            messages.payWithBalance.scope,
                            messages.payWithBalance.options,
                          )
                    }
                  />
                )}
              </View>
            )}
          </>
        ) : (
          <KeyboardAwareScrollView extraScrollHeight={50} extraHeight={100}>
            <LoginRegisterComponent />
          </KeyboardAwareScrollView>
        )}
      </KeyboardAwareScrollView>
      <BookNowComponent
        customButtonTitle={translate(
          messages.goToCheckout.scope,
          messages.goToCheckout.options,
        )}
        step={5}
        loading={loading.getBookingData}
        buttonDisabled={(!token && !guestToken) || loading.getBookingData}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingBottom: 70 + theme.insets.bottom,
  },
  buttonStyle: {
    height: 43,
    backgroundColor: theme.colors.primary,
    width: 145,
  },
}));
export interface ICheckoutScreenProps {}
export default CheckoutScreen;
