import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm, UseFormHandleSubmit, FieldValues } from 'react-hook-form';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import messages from 'screens/AccountScreen/messages';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import SocialMediaButtons from '../SocialMediaButtons';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import PhoneCodePicker from 'components/PhoneCodePicker';
import Spinner from 'components/Spinner';

const RegisterGuestComponent: React.FC<IRegisterGuestComponentProps> = ({
  onSignUpPress,
}) => {
  const { actions, selectors } = useAuthHelperSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { signInAsGuest: loading } = useSelector(selectors.loading) as {
    signInAsGuest: boolean;
  };
  const [phoneCodeModalVisible, setPhoneCodeModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(`+44`);
  const { selectors: notificationSelectors } = useNotificationContainerSlice();
  const notificationToken = useSelector(
    notificationSelectors.notificationToken,
  ) as string;

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (payload: any) => {
    const { email, phone, name } = payload;

    dispatch(
      actions.signInAsGuest({
        email,
        phone,
        name,
        firebase_token: notificationToken,
      }),
    );
  };

  const forgotPassNavigate = () => {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.FORGOT_PASSWORD as never,
      }),
    );
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <>
      <View style={styles.container}>
        <View
          style={{
            paddingHorizontal: theme.space.m,
          }}>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={{
              paddingTop: theme.space.s,
              paddingBottom: theme.space.xs,
              fontSize: theme.fontSizes.large,
            }}
            {...messages.bookFaster}></FormattedMessage>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TouchableOpacity
              style={[
                styles.fullLoginButton,
                { backgroundColor: theme.colors.info },
              ]}
              onPress={() => onSignUpPress(false)}>
              <FormattedMessage
                customFontFamily="POPPINS_BOLD"
                style={[
                  styles.fullLoginText,
                  { color: theme.colors.background },
                ]}
                {...messages.login}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.fullLoginButton]}
              onPress={() => onSignUpPress(true)}>
              <FormattedMessage
                customFontFamily="POPPINS_BOLD"
                style={[styles.fullLoginText, { color: theme.colors.info }]}
                {...messages.register}
              />
            </TouchableOpacity>
          </View>
        </View>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{
            paddingHorizontal: theme.space.m,
            paddingTop: theme.space.s,
            paddingBottom: theme.space.xs,
          }}
          {...messages.checkoutAsGuest}></FormattedMessage>
        <FormattedMessage
          style={{
            paddingHorizontal: theme.space.m,
            paddingBottom: theme.space.s,
            color: theme.colors.grayColor,
          }}
          {...messages.enterEmailNamePhone}></FormattedMessage>
        <View style={{ flex: 1 }}>
          <View style={{ marginHorizontal: theme.space.m }}>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: errors.email?.message ? 'red' : '#aeaeaeb0',
                },
              ]}>
              <View
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingTop: theme.space.xs,
                  paddingBottom: theme.space.xs,
                  flex: 1,
                }}>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    fontWeight: '600',
                  }}>
                  {translate(messages.email.scope, messages.email.options)}
                </FormattedMessage>
                <View style={{ flexDirection: 'row' }}>
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                      width: 50,
                    }}>
                    <Octicons
                      name="mail"
                      size={50 - theme.space.s}
                      color={theme.colors.primary}
                    />
                  </View>
                  <ControlledTextInput
                    inputStyle={styles.textInput}
                    control={control}
                    errorMessage={''}
                    name={'email'}
                    label={'Email'}
                    staticHolder={translate(
                      messages.enterEmail.scope,
                      messages.enterEmail.options,
                    )}
                  />
                  {errors.email?.message && (
                    <FormattedMessage style={{ color: 'red' }}>
                      {errors.email?.message}
                    </FormattedMessage>
                  )}
                </View>
              </View>
            </View>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: errors.email?.message ? 'red' : '#aeaeaeb0',
                },
              ]}>
              <View
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingTop: theme.space.xs,
                  paddingBottom: theme.space.xs,
                  flex: 1,
                }}>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    fontWeight: '600',
                  }}>
                  {translate(messages.name.scope, messages.name.options)}
                </FormattedMessage>
                <View style={{ flexDirection: 'row' }}>
                  <View
                    style={{
                      width: 50,
                      height: 50,
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                    }}>
                    <MaterialCommunityIcons
                      name="card-account-details-outline"
                      size={50 - theme.space.s}
                      color={theme.colors.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <ControlledTextInput
                      control={control}
                      label="Name"
                      name="name"
                      placeholderTextColor={'#aeaeaeb0'}
                      errorMessage={''}
                      secureTextEntry={false}
                      staticHolder={translate(
                        messages.enterFirstName.scope,
                        messages.enterFirstName.options,
                      )}
                      inputStyle={styles.textInput}
                    />
                  </View>
                </View>

                {errors.password?.message && (
                  <FormattedMessage style={{ color: 'red' }}>
                    {errors.password?.message}
                  </FormattedMessage>
                )}
              </View>
            </View>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: errors.email?.message ? 'red' : '#aeaeaeb0',
                },
              ]}>
              <View
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingTop: theme.space.xs,
                  paddingBottom: theme.space.xs,
                  flex: 1,
                }}>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    fontWeight: '600',
                  }}>
                  {translate(messages.phone.scope, messages.phone.options)}
                </FormattedMessage>
                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    style={{
                      width: 50,
                      height: 50,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    onPress={() => setPhoneCodeModalVisible(true)}>
                    <View
                      style={{
                        width: 50,
                        height: 50,
                        backgroundColor: 'rgba(128, 128, 128, 0.1)',
                        marginRight: theme.space.s,
                        borderRadius: theme.space.s,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <FormattedMessage>{selectedCountry}</FormattedMessage>
                    </View>
                  </TouchableOpacity>

                  <ControlledTextInput
                    keyboardType="number-pad"
                    inputStyle={styles.textInput}
                    control={control}
                    errorMessage={''}
                    name={'phone'}
                    label={'Phone'}
                    staticHolder={translate(
                      messages.enterPhone.scope,
                      messages.enterPhone.options,
                    )}
                  />
                </View>
                {errors.phone?.message && (
                  <FormattedMessage style={{ color: 'red' }}>
                    {errors.phone?.message}
                  </FormattedMessage>
                )}
              </View>
            </View>
          </View>
        </View>

        <View style={{ padding: theme.space.m }}>
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            style={styles.submitButton}>
            <FormattedMessage
              style={{
                color: theme.colors.background,
                fontWeight: '700',
                fontSize: 20,
              }}
              {...messages.signInAsGuest}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ marginTop: theme.space.l }}
            onPress={forgotPassNavigate}>
            <FormattedMessage
              style={{
                color: theme.colors.primary,
                paddingLeft: theme.space.m,
              }}
              {...messages.forgotPassword}></FormattedMessage>
          </TouchableOpacity>
        </View>
      </View>
      <PhoneCodePicker
        visible={phoneCodeModalVisible}
        onDismiss={() => setPhoneCodeModalVisible(false)}
        onChooseCountry={(country) => {
          setSelectedCountry(country);
        }}
      />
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
  fullLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    padding: theme.space.s,
    borderRadius: theme.space.xs,
    justifyContent: 'center',
    width: '45%',
  },
  fullLoginText: {
    textAlign: 'center',
    color: theme.colors.primary,
    fontSize: theme.fontSizes.large,
  },
  textInput: {
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    opacity: 0.7,
    borderWidth: 0,
    borderRadius: theme.space.m,
    flexDirection: 'row',
    padding: theme.space.s,
    paddingVertical: Platform.OS === 'ios' ? theme.space.s : 0,
    flex: 1,
  },
}));
export interface IRegisterGuestComponentProps {
  onSignUpPress: (register: boolean) => void;
}
export default RegisterGuestComponent;
