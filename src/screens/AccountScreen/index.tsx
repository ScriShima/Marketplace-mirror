import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  SafeAreaView,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import LoginForm from './components/LoginForm';
import Account from './components/Account';
import LoginRegisterComponent from './components/LoginRegisterComponent';
import useTheme from 'hooks/useTheme';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import { IIconFamily } from 'components/Icon';
import navigatorMessages from 'navigators/messages';

import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import MenuElement from './components/AccountmenuComponent/MenuElement';
import { AuthHelperState } from 'containers/AuthHelper/slice/types';
import { useMixpanel } from 'hooks/useMixpanel';
import { mixpanel } from 'containers/App';

const AccountScreen: React.FC<IAccountScreenProps> = ({ route }) => {
  const { params } = route || {};
  const { actions, selectors } = useAuthHelperSlice();
  const theme = useTheme();
  const token = useSelector(selectors.token);
  const dispatch = useDispatch();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const loading = useSelector(selectors.loading) as AuthHelperState['loading'];
  const user = useSelector(selectors.user) as AuthHelperState['user'];
  const error = useSelector(selectors.error) as AuthHelperState['error'];

  useMixpanel({
    loading: loading.login,
    error: error.login,
    mixpanelErrorFunction: () => {
      mixpanel.trackWithGroups('SignIn', { error }, { login: 'signInError' });
    },
    mixpanelSuccesFunction: (actionData: any) => {
      console.log(actionData, 'mixpanelSuccesFunction');
      mixpanel.identify(actionData.email);
      mixpanel.clearSuperProperties();
      mixpanel.registerSuperProperties({
        userId: actionData.id,
        name: actionData.name,
        email: actionData.email,
      });
      mixpanel.getPeople().set('UserId', actionData.id);
      mixpanel.getPeople().set('$name', actionData.name);
      mixpanel.getPeople().set('$email', actionData.email);

      mixpanel.trackWithGroups(
        'SignIn',
        { user: actionData },
        { login: 'signInSuccess' },
      );
    },
    actionData: user,
  });

  const MENU_DATA: Array<{
    key: string;
    iconName: string;
    iconFamily: IIconFamily;
    title: string;
    action: () => void;
  }> = [
    {
      key: SCREENS.ACCOUNT_MENU_SCREEN,

      iconName: 'menu',
      iconFamily: 'Feather',
      title: translate(
        navigatorMessages.menu.scope,
        navigatorMessages.menu.options,
      ),
      action: () => {
        dispatch(
          NavigationProviderActions.navigate({
            screen: SCREENS.ACCOUNT_MENU_SCREEN as never,
          }),
        );
      },
    },
  ];
  return (
    <>
      {token ? (
        <View
          style={{
            backgroundColor: theme.colors.background,
            flex: 1,
          }}>
          <Account />
        </View>
      ) : (
        <View
          style={{
            paddingTop: theme.insets.top,
            backgroundColor: theme.colors.background,
            flex: 1,
          }}>
          <KeyboardAwareScrollView style={{ flex: 1, paddingBottom: 100 }}>
            <LoginRegisterComponent referral_code={params?.referral_code} />
            {!loading.login && !loading.register && (
              <View
                style={{
                  zIndex: -1,
                  width: '100%',
                  marginBottom: theme.space.m,
                }}>
                {MENU_DATA.map((item, index) => (
                  <MenuElement key={index} item={item} />
                ))}
              </View>
            )}
          </KeyboardAwareScrollView>
        </View>
      )}
    </>
  );
};
export interface IAccountScreenProps {
  route: any;
}
export default AccountScreen;
