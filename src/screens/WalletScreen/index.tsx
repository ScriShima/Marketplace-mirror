import { useFocusEffect } from '@react-navigation/native';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  SafeAreaView,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import { TabView, SceneMap } from 'react-native-tab-view';
import { useDispatch, useSelector } from 'react-redux';
import CardFlatList from 'screens/PaymentPageScreen/components/CardList/CardFlatList';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import PaymentDepositComponent from './components/PayementDepositComponent';
import PaymentHistoryComponent from './components/PayementHistoryComponent';
import messages from './messages';

const WalletScreen: React.FC<IWalletScreenProps> = (props) => {
  const theme = useTheme();
  const styles = makeStyles();

  const dispatch = useDispatch();

  const {
    actions: paymentContainerActions,
    selectors: paymentContainerSelectors,
  } = usePaymentContainerSlice();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  useFocusEffect(
    React.useCallback(() => {
      dispatch(paymentContainerActions.getMyBalance({}));
      dispatch(paymentContainerActions.getStripeCards({}));
    }, []),
  );

  const balance = useSelector(paymentContainerSelectors.balance);
  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    {
      key: 'deposit',
      title: translate(
        messages.paymentDeposit.scope,
        messages.paymentDeposit.options,
      ),
    },
    {
      key: 'history',
      title: translate(messages.payHistory.scope, messages.payHistory.options),
    },
    {
      key: 'cards',
      title: translate(messages.myCards.scope, messages.myCards.options),
    },
  ]);

  const renderScene = SceneMap({
    deposit: PaymentDepositComponent,
    history: PaymentHistoryComponent,
    cards: () => <CardFlatList noSelect />,
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ paddingHorizontal: theme.space.s }}>
        <FormattedMessage
          style={{
            fontSize: theme.fontSizes.large,
            textAlign: 'center',
            fontWeight: '600',
            marginTop: theme.space.xxs,
          }}>
          {translate(messages.balance.scope, messages.balance.options)}{' '}
          {currency.prefix} {balance}
        </FormattedMessage>
      </View>
      <TabView
        renderTabBar={({ navigationState, jumpTo }) => {
          return (
            <View
              style={{
                flexDirection: 'row',
                margin: theme.space.s,
                padding: theme.space.xxs,
                justifyContent: 'space-around',
                backgroundColor: `${theme.colors.primary}15`,
                borderRadius: theme.space.xs,
              }}>
              {navigationState.routes.map((route) => (
                <TouchableOpacity
                  key={route.key}
                  onPress={() => jumpTo(route.key)}
                  style={[
                    {
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: theme.space.s,
                      borderRadius: theme.space.xs,
                    },
                    navigationState.routes[navigationState.index].key ==
                      route.key && {
                      backgroundColor: theme.colors.background,
                    },
                  ]}>
                  <Text
                    style={[
                      {
                        textAlign: 'center',
                        color: theme.colors.primary,
                        fontWeight: 'bold',
                      },
                      navigationState.routes[navigationState.index].key ==
                        route.key && {
                        backgroundColor: theme.colors.background,
                      },
                    ]}>
                    {route.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          );
        }}
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
      />
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));

export interface IWalletScreenProps {}
export default WalletScreen;
