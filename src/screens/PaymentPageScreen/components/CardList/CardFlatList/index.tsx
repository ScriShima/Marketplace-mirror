import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import RadioButton from 'components/RadioButton';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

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
} from 'containers/CurrentBooking/slice/types';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import BookNowComponent from 'components/BookNowComponent';

type Props = {
  noAdd?: boolean;
  noSelect?: boolean;
};
const CARD_ICONS_NAMES = {
  'American Express': 'cc-amex',
  DinersClub: 'cc-diners-club',
  Discover: 'cc-discover',
  JCB: 'cc-jcb',
  MasterCard: 'cc-mastercard',
  UnionPay: 'cc-stripe',
  Visa: 'cc-visa',
  Unknown: 'cc-stripe',
};

const CardFlatList = (props: Props) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const selectedCard = useSelector(
    paymentContainerSelectors.selectedCard,
  ) as string;
  const removeCardLoading = useSelector(
    paymentContainerSelectors.removeCardLoading,
  ) as boolean;
  const cards = useSelector(
    paymentContainerSelectors.cards,
  ) as PaymentContainerState['cards'];

  const loading = useSelector(
    paymentContainerSelectors.loading,
  ) as PaymentContainerState['loading'];

  if (loading.cards)
    return (
      <ActivityIndicator
        style={{ marginVertical: theme.space.s }}
        size={'large'}></ActivityIndicator>
    );
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ width: '100%' }}
      data={cards}
      renderItem={({ item }) => {
        if (!item?.last4) return null;
        return (
          <>
            {removeCardLoading && (
              <View
                style={{
                  backgroundColor: '#00000055',
                  position: 'absolute',
                  flex: 1,
                  width: '100%',
                  height: '100%',
                  justifyContent: 'center',
                  zIndex: 2,
                }}>
                <ActivityIndicator
                  color={theme.colors.background}
                  size={'large'}
                />
              </View>
            )}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                disabled={props.noSelect}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  padding: theme.space.s,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => {
                  dispatch(
                    paymentContainerActions.setSelectedCard({
                      selectedCard: item.id,
                    }),
                  );
                }}>
                {!props.noSelect && (
                  <RadioButton
                    selected={item?.id == selectedCard}
                    size={25}
                    color={theme.colors.primary}
                  />
                )}
                <View
                  style={{
                    marginLeft: theme.space.s,
                    backgroundColor: props.noSelect
                      ? theme.colors.background
                      : item?.id == selectedCard
                      ? `${theme.colors.primary}be`
                      : theme.colors.background,
                    borderWidth: 1,
                    borderColor: `${theme.colors.primary}be`,
                    flex: 1,
                    borderRadius: theme.space.s,
                    padding: theme.space.s,
                    height: 120,
                  }}>
                  <FormattedMessage
                    customFontFamily="POPPINS_SEMI_BOLD"
                    style={{
                      flex: 1,
                      paddingHorizontal: theme.space.s,
                      paddingVertical: theme.space.xl,
                      color:
                        item?.id == selectedCard
                          ? theme.colors.background
                          : `${theme.colors.primary}be`,
                    }}>
                    xxxx-xxxx-xxxx-{item?.last4}
                  </FormattedMessage>
                  <View>
                    <FontAwesome5
                      style={{ alignSelf: 'flex-end' }}
                      name={
                        CARD_ICONS_NAMES[
                          (item?.brand || 'Unknown') as
                            | 'American Express'
                            | 'DinersClub'
                            | 'Discover'
                            | 'JCB'
                            | 'MasterCard'
                            | 'UnionPay'
                            | 'Visa'
                            | 'Unknown'
                        ] || 'cc-stripe'
                      }
                      color={
                        item?.id == selectedCard
                          ? theme.colors.background
                          : `${theme.colors.primary}be`
                      }
                      size={25}
                    />
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={removeCardLoading}
                style={{ flexDirection: 'row', padding: theme.space.s }}
                onPress={() => {
                  dispatch(
                    paymentContainerActions.removeStripeCard({
                      card_token: item.id,
                    }),
                  );
                }}>
                <AntDesign
                  name={'delete'}
                  color={theme.colors.primary}
                  size={25}
                />
              </TouchableOpacity>
            </View>
          </>
        );
      }}
      ListHeaderComponent={
        props.noAdd
          ? null
          : () => (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  padding: theme.space.s,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => {
                  dispatch(
                    navigationProviderActions.navigate({
                      screen: SCREENS.ADD_CARD_SCREEN as never,
                    }),
                  );
                }}>
                <AntDesign
                  name={'pluscircleo'}
                  size={25}
                  color={theme.colors.primary}
                />
                <FormattedMessage
                  {...messages.addCard}
                  style={{
                    flex: 1,
                    paddingHorizontal: theme.space.s,
                  }}></FormattedMessage>
              </TouchableOpacity>
            )
      }
    />
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
  },
}));
export default CardFlatList;
