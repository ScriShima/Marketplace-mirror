import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm, UseFormHandleSubmit, FieldValues } from 'react-hook-form';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import messages from 'screens/AccountScreen/messages';
import Octicons from 'react-native-vector-icons/Octicons';
import Foundation from 'react-native-vector-icons/Foundation';
import Feather from 'react-native-vector-icons/Feather';
import SocialMediaButtons from '../SocialMediaButtons';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import logoLong from '../../../../assets/logoLong.png';
import { AuthHelperState } from 'containers/AuthHelper/slice/types';

import FastImage from 'react-native-fast-image';
import Spinner from 'components/Spinner';

const LoginForm: React.FC<ILoginFormProps> = ({ onSignUpPress }) => {
  const { actions, selectors } = useAuthHelperSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { login: loading, checkIsGuest: isGuestLoading } = useSelector(
    selectors.loading,
  ) as {
    login: boolean;
    checkIsGuest: boolean;
  };

  const user = useSelector(selectors.user) as AuthHelperState['user'];

  const error = useSelector(selectors.error) as AuthHelperState['error'];
  const isGuest = useSelector(selectors.isGuest) as boolean;
  const [checked, setChecked] = useState<boolean>(false);

  const { selectors: notificationSelectors } = useNotificationContainerSlice();
  const notificationToken = useSelector(
    notificationSelectors.notificationToken,
  ) as string;

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
  });

  function onFacebookSubmit(payload: any) {
    const { idToken } = payload;
    console.log(idToken, 'onFacebookSubmit');
    if (!idToken) return;
    if (checked) {
      dispatch(actions.rehydrateToken({}));
    }
    dispatch(
      actions.singIn({
        provider: 'facebook',
        code: idToken,
        firebase_token: notificationToken,
      }),
    );
  }

  function onAppleSubmit(payload: any) {
    const { idToken } = payload;
    if (!idToken) return;
    if (checked) {
      dispatch(actions.rehydrateToken({}));
    }
    dispatch(
      actions.singIn({
        provider: 'apple',
        code: idToken,
        firebase_token: notificationToken,
      }),
    );
  }

  const onGoogleSubmit = (payload: any) => {
    const { idToken } = payload;
    if (!idToken) return;
    if (checked) {
      dispatch(actions.rehydrateToken({}));
    }
    dispatch(
      actions.singIn({
        provider: 'google',
        code: idToken,
        firebase_token: notificationToken,
      }),
    );
  };

  useEffect(() => {
    if (error.login)
      dispatch(
        actions.checkIsGuest({
          email: getValues('email'),
        }),
      );
  }, [error.login]);

  const onSubmit = (payload: any) => {
    const { email, password } = payload;

    if (checked) {
      dispatch(actions.rehydrateToken({}));
    }
    dispatch(
      actions.singIn({
        email,
        password,
        firebase_token: notificationToken,
      }),
    );
  };

  useEffect(() => {
    if (isGuestLoading === false) {
      if (isGuest === true) {
        dispatch(actions.nullifyGuest({}));

        dispatch(
          navigationActions.navigate({
            screen: SCREENS.MODAL_OK as never,
            params: {
              onCancelCallback: () => {
                dispatch(navigationActions.goBack({}));
                dispatch(
                  navigationActions.navigate({
                    screen: SCREENS.FORGOT_PASSWORD as never,
                  }),
                );
              },
              title:
                'You was logged in as guest before please set your password by a forgot password email.',
            },
          }),
        );
      }
    }
  }, [isGuestLoading]);

  const [showPassword, setShowPaasword] = useState<boolean>(false);
  if (loading) {
    return <Spinner />;
  }

  const handleCheckboxPress = () => {
    setChecked((prev) => {
      return !prev;
    });
  };

  const forgotPassNavigate = () => {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.FORGOT_PASSWORD as never,
      }),
    );
  };

  return (
    <>
      <View style={styles.container}>
        <FastImage
          source={logoLong}
          style={{
            height: 100,
            maxWidth: 400,
            width: '80%',

            alignSelf: 'center',
          }}
          resizeMode={'cover'}
        />
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{
            paddingHorizontal: theme.space.m,
            paddingTop: theme.space.s,
            paddingBottom: theme.space.xs,
          }}
          {...messages.loginToClincSoft}></FormattedMessage>
        {/* <FormattedMessage
          style={{
            paddingHorizontal: theme.space.m,
            paddingBottom: theme.space.s,
            color: theme.colors.grayColor,
          }}
          {...messages.enterEmailAndPass}></FormattedMessage> */}
        <View style={{ flex: 1 }}>
          <View style={{ marginHorizontal: theme.space.m }}>
            <View>
              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.email?.message ? 'red' : '#aeaeaeb0',
                  },
                ]}>
                <View
                  style={{
                    marginLeft: theme.space.xs,
                    width: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Octicons
                    name="mail"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View style={{ flex: 1 }}>
                  <FormattedMessage {...messages.email}></FormattedMessage>
                  <ControlledTextInput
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
                    inputStyle={styles.input}
                  />
                </View>
              </View>
              {errors.email?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.s }}>
                  {errors.email?.message}
                </FormattedMessage>
              )}
            </View>

            <View>
              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.password?.message ? 'red' : '#aeaeaeb0',
                  },
                ]}>
                <View
                  style={{
                    marginLeft: theme.space.xs,
                    width: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Foundation
                    name="key"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View style={{ flex: 1 }}>
                  <FormattedMessage {...messages.password}></FormattedMessage>
                  <ControlledTextInput
                    control={control}
                    label="Password"
                    name="password"
                    placeholderTextColor={'#aeaeaeb0'}
                    errorMessage={''}
                    secureTextEntry={!showPassword}
                    staticHolder={translate(
                      messages.enterPassword.scope,
                      messages.enterPassword.options,
                    )}
                    inputStyle={styles.input}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => setShowPaasword(!showPassword)}
                  style={{
                    width: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Feather
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={25}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
              </View>
              {errors.password?.message && (
                <FormattedMessage style={{ color: 'red' }}>
                  {errors.password?.message}
                </FormattedMessage>
              )}
            </View>
          </View>
        </View>
        <View style={{ marginTop: theme.space.m }}>
          <View style={[styles.separator, { height: 1, width: '100%' }]}></View>
          <FormattedMessage
            style={{
              alignSelf: 'center',
              color: theme.colors.grayColor,

              marginTop: -10,
              backgroundColor: theme.colors.background,
              paddingHorizontal: theme.space.s,
            }}>
            OR
          </FormattedMessage>
        </View>

        <View
          style={{
            padding: theme.space.m,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            style={styles.submitButton}>
            <FormattedMessage
              style={{
                color: theme.colors.background,
                fontWeight: '700',
                fontSize: 20,
              }}
              {...messages.signIn}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onSignUpPress} style={styles.submitButton}>
            <FormattedMessage
              style={{
                color: theme.colors.background,
                fontWeight: '700',
                fontSize: 20,
              }}
              {...messages.signUp}
            />
          </TouchableOpacity>
        </View>

        {/* <View
          style={{ flexDirection: 'row', paddingHorizontal: theme.space.m }}>
          <FormattedMessage {...messages.dontHavAccount} />
          <TouchableOpacity onPress={onSignUpPress}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                color: theme.colors.primary,
                paddingLeft: theme.space.s,
              }}
              {...messages.signUp}
            />
          </TouchableOpacity>
        </View> */}
        <TouchableOpacity
          style={{ alignSelf: 'flex-end', paddingHorizontal: theme.space.m }}
          onPress={forgotPassNavigate}>
          <FormattedMessage
            style={{
              color: theme.colors.primary,
              paddingLeft: theme.space.m,
              fontSize: theme.fontSizes.h4.sm,
            }}
            {...messages.forgotPassword}></FormattedMessage>
        </TouchableOpacity>
        <SocialMediaButtons
          onFacebookSubmit={onFacebookSubmit}
          onAppleSubmit={onAppleSubmit}
          onGoogleSubmit={onGoogleSubmit}
          action="login"
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  input: {
    backgroundColor: theme.colors.background,
    borderWidth: 0,
    flexDirection: 'row',
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: theme.space.xxs,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.space.xxs,
    marginBottom: theme.space.xs,
  },
  separator: {
    width: 1,
    height: 60,
    backgroundColor: '#aeaeaeb0',
    marginHorizontal: theme.space.s,
  },
  submitButton: {
    width: '48%',
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
  },
  signupButton: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.primary,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    marginTop: 20,
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
  },
}));
export interface ILoginFormProps {
  onSignUpPress: () => void;
}
export default LoginForm;
