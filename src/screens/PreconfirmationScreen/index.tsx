import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  Alert,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import { AuthHelperState } from 'containers/AuthHelper/slice/types';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { translate } from 'i18n';
import messages from './messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import RadioButton from 'components/RadioButton';
import BookNowComponent from 'components/BookNowComponent';
import { ActionButton } from 'components/ActionButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LoginRegisterComponent from 'screens/AccountScreen/components/LoginRegisterComponent';
import { BASE_URL } from 'utils';
import RegisterGuestComponent from 'screens/AccountScreen/components/RegisterGuestComponent';
import PhoneCodePicker from 'components/PhoneCodePicker';
import parsePhoneNumber from 'libphonenumber-js';

const PreconfirmationScreen: React.FC<IPreconfirmationScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { selectors: authHelperSelectors, actions: authHelperActions } =
    useAuthHelperSlice();
  const { actions: navigatioProviderActions } = useNavigationProviderSlice();
  const user = useSelector(authHelperSelectors.user) as AuthHelperState['user'];

  const token = useSelector(authHelperSelectors.token) as string;
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const [phoneCodeModalVisible, setPhoneCodeModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(
    `+${
      (user?.phone && parsePhoneNumber(user.phone || '')?.countryCallingCode) ||
      '44'
    }`,
  );

  const [tickButton, setTickButton] = useState<boolean>(true);
  const [fullLogin, setFullLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const onSubmit = (payload: any) => {
    const { name, email, phone } = payload;
    if (user && !guestToken) {
      dispatch(
        authHelperActions.updateProfile({
          noBack: true,
          name: name,
          email: email,
          phone: selectedCountry + phone,
          newsletter: tickButton,
        }),
      );
    }
    dispatch(
      navigatioProviderActions.navigate({
        screen: SCREENS.CHECKOUT_SCREEN as never,
      }),
    );
  };

  // useEffect(() => {
  //   if (guestToken)
  //     dispatch(
  //       navigatioProviderActions.navigate({
  //         screen: SCREENS.CHECKOUT_SCREEN as never,
  //       }),
  //     );
  // }, [guestToken]);

  console.log(errors);

  return (
    <>
      <ScrollView style={styles.container}>
        {token || guestToken ? (
          <>
            <View style={styles.inputContainer}>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.yourEmail}></FormattedMessage>
              <ControlledTextInput
                control={control}
                label="Email"
                name="email"
                placeholderTextColor={theme.colors.secondary}
                staticHolder={translate(
                  messages.enterEmail.scope,
                  messages.enterEmail.options,
                )}
                errorMessage={''}
                defaultValue={user?.email}
                inputStyle={styles.input}
              />
            </View>
            <View style={styles.inputContainer}>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.yourName}></FormattedMessage>
              <ControlledTextInput
                control={control}
                label="Name"
                name="name"
                placeholderTextColor={theme.colors.secondary}
                staticHolder={translate(
                  messages.enterName.scope,
                  messages.enterName.options,
                )}
                errorMessage={errors.name?.message}
                defaultValue={user?.name || ''}
                inputStyle={styles.input}
              />
            </View>
            <View style={styles.inputContainer}>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.yourPhone}></FormattedMessage>
              <View
                style={[
                  { flexDirection: 'row', alignItems: 'center' },
                  styles.input,
                ]}>
                <TouchableOpacity
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  onPress={() => setPhoneCodeModalVisible(true)}>
                  <View
                    style={{
                      width: 50,
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: 50,
                      backgroundColor: 'rgba(128, 128, 128, 0.1)',
                      marginRight: theme.space.s,
                      borderRadius: theme.space.s,
                    }}>
                    <FormattedMessage>{selectedCountry}</FormattedMessage>
                  </View>
                </TouchableOpacity>
                <PhoneCodePicker
                  visible={phoneCodeModalVisible}
                  onDismiss={() => setPhoneCodeModalVisible(false)}
                  onChooseCountry={(country) => {
                    setSelectedCountry(country);
                  }}
                />
                <ControlledTextInput
                  control={control}
                  label="Phone"
                  name="phone"
                  placeholderTextColor={theme.colors.secondary}
                  staticHolder={translate(
                    messages.enterPhone.scope,
                    messages.enterPhone.options,
                  )}
                  errorMessage={errors.phone?.message}
                  defaultValue={
                    parsePhoneNumber(user?.phone || '')?.nationalNumber ||
                    user?.phone ||
                    ''
                  }
                />
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <View
                style={{
                  paddingTop: theme.space.l,
                  paddingLeft: theme.space.s,
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setTickButton(!tickButton);
                  }}>
                  <RadioButton
                    color={theme.colors.primary}
                    size={25}
                    selected={tickButton}
                  />
                </TouchableOpacity>
              </View>
              <View style={{ padding: theme.space.s }}>
                <View style={{}}>
                  <FormattedMessage
                    {...messages.tickTheBox}
                    style={{
                      width: theme.dimensions.width * 0.85,
                    }}></FormattedMessage>
                </View>
                <View style={{ paddingTop: theme.space.m }}>
                  <FormattedMessage
                    {...messages.forMoreInfo}
                    style={{
                      width: theme.dimensions.width * 0.85,
                    }}></FormattedMessage>
                </View>
              </View>
            </View>
            <View style={{ padding: theme.space.m, marginTop: -10 }}>
              <FormattedMessage style={{}}>
                {translate(
                  messages.unsubscribe.scope,
                  messages.unsubscribe.options,
                )}
                <Pressable
                  style={{
                    ...Platform.select({
                      ios: {},
                      android: { height: theme.fontSizes.medium },
                    }),
                    transform: [{ translateY: 2 }],
                  }}
                  onPress={() => {
                    Linking.openURL(BASE_URL);
                  }}>
                  <FormattedMessage style={{ color: 'blue' }}>
                    {' '}
                    {translate(
                      messages.privacyPolicy.scope,
                      messages.privacyPolicy.options,
                    )}
                    .
                  </FormattedMessage>
                </Pressable>
              </FormattedMessage>
            </View>
          </>
        ) : (
          <KeyboardAwareScrollView
            style={{ marginBottom: 110 }}
            extraScrollHeight={50}
            extraHeight={100}>
            {fullLogin ? (
              <LoginRegisterComponent isSignUp={isSignUp} />
            ) : (
              <RegisterGuestComponent
                onSignUpPress={(value) => {
                  setFullLogin(true);
                  setIsSignUp(value);
                }}
              />
            )}
          </KeyboardAwareScrollView>
        )}
      </ScrollView>
      <BookNowComponent
        step={4}
        buttonDisabled={
          !!(!token && !guestToken) ||
          !!errors?.email?.message ||
          !!errors?.phone?.message ||
          !!errors?.name?.message
        }
        navigationHandler={handleSubmit(onSubmit)}
        customButtonTitle={translate(
          messages.goToCheckout.scope,
          messages.goToCheckout.options,
        )}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    marginBottom: 100,
  },
  ActionButtonContainer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.space.s,
    paddingBottom: theme.insets.bottom + theme.space.s,
    backgroundColor: theme.colors.background,
    height: 70 + theme.insets.bottom,
    width: theme.dimensions.width,
    ...theme.defaultShadow,
  },
  inputContainer: {
    padding: theme.space.s,
  },
  input: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderColor: '#aeaeae',
  },
  inputLabel: {
    color: theme.colors.grayColor,
  },
}));
export interface IPreconfirmationScreenProps {}
export default PreconfirmationScreen;
