import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useDispatch, useSelector } from 'react-redux';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/PaymentPageScreen/messages';
import { translate } from 'i18n';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const PaymentMethodSelector: React.FC<IPaymentMethodSelectorProps> = ({
  noCash,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const token = useSelector(authHelperSelectors.token) as string;
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const METHODS: Array<{
    name: string;
    value: PaymentContainerState['paymentMethod'];
    icon: string;
  }> = [
    {
      name: translate(messages.cash.scope, messages.cash.options),
      value: 'cash',
      icon: 'cash',
    },
  ].filter((item) => !(noCash && item.value === 'cash'));

  if (token || guestToken) {
    METHODS.push({
      name: translate(
        messages.creditDebitCard.scope,
        messages.creditDebitCard.options,
      ),
      value: 'card',
      icon: 'credit-card-alt',
    });

    if (token)
      METHODS.push({
        name: translate(messages.myCards.scope, messages.myCards.options),
        value: 'myCards',
        icon: 'cc-mastercard',
      });
  }

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const paymentMethod = useSelector(
    paymentContainerSelectors.paymentMethod,
  ) as string;

  return (
    <View>
      <FormattedMessage
        {...messages.selectPaymentMethod}
        customFontFamily="POPPINS_MEDIUM"
        style={{ padding: theme.space.s }}></FormattedMessage>
      <View>
        <View style={styles.paymentTabItems}>
          {METHODS.map(({ name, value, icon }) => {
            const isSelected = paymentMethod === value;
            return (
              <TouchableOpacity
                key={value}
                style={[
                  { flex: 1 },
                  isSelected
                    ? styles.paymentTabActive
                    : styles.paymentTabInactive,
                ]}
                onPress={() => {
                  dispatch(
                    paymentContainerActions.setPaymentMethod({
                      paymentMethod: value,
                    }),
                  );
                }}>
                <View>
                  {value === 'cash' ? (
                    <MaterialCommunityIcons
                      name={icon}
                      color={
                        isSelected
                          ? theme.colors.background
                          : theme.colors.textColor
                      }
                      size={30}
                    />
                  ) : (
                    <FontAwesome
                      name={icon}
                      color={
                        isSelected
                          ? theme.colors.background
                          : theme.colors.textColor
                      }
                      size={20}
                    />
                  )}
                </View>
                <View>
                  <FormattedMessage
                    style={[
                      {
                        textAlign: 'center',
                        paddingVertical: theme.space.s,
                      },
                      isSelected && styles.tabActiveText,
                    ]}>
                    {name}
                  </FormattedMessage>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  paymentTabItems: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  paymentTabActive: {
    height: 90,

    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.space.xs,
    padding: theme.space.s,
    margin: theme.space.xs,
  },
  paymentTabInactive: {
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.space.xs,
    borderWidth: 1,
    padding: theme.space.s,
    margin: theme.space.xs,
  },
  tabActiveText: {
    color: theme.colors.background,
  },
}));
export interface IPaymentMethodSelectorProps {
  noCash?: boolean;
}
export default PaymentMethodSelector;
