import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Animated,
  Platform,
  Easing,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import ModalSelector from 'react-native-modal-selector';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useSelector, useDispatch } from 'react-redux';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { translate } from 'i18n';
import messages from 'screens/AccountScreen/messages';
import Octicons from 'react-native-vector-icons/Octicons';
import Foundation from 'react-native-vector-icons/Foundation';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import SocialMediaButtons from '../SocialMediaButtons';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import CheckboxRow from 'components/CheckboxRow';
import { mixpanel } from 'containers/App';
import CountryPicker, { ICountryPickerRef } from 'components/CountryPicker';
import Spinner from 'components/Spinner';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { firebase } from '@react-native-firebase/messaging';
import Entypo from 'react-native-vector-icons/Entypo';
import Icon from 'components/Icon';
import AddressPicker, { IAddressPickerRef } from 'components/AddressPicker';
import { usePostCodeContainerSlice } from 'containers/PostCodeContainer/slice';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';
import countries from '../../../../assets/country-by-flag.json';
import { Picker } from '@react-native-picker/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SignUpForm: React.FC<ISignUpFormProps> = ({
  onSignUpExit,
  referral_code,
}) => {
  const { actions, selectors } = useAuthHelperSlice();
  const { selectors: notificationSelectors } = useNotificationContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const [countryCode, setCountryCode] = useState('+44');
  const [marketingNotifications, setMarketingNotifications] = useState(true);
  const [privacyPolicy, setPrivacyPolicy] = useState(false);
  const [registered, setRegistered] = useState(false);

  const countryPickerRef = useRef<ICountryPickerRef | null>(null);

  function handleCountryPicker() {
    countryPickerRef.current?.toggleCountry();
  }

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  // const [selectedCountry, setSelectedCountry] = useState('United Kingdom');
  // const animAddress = useRef(new Animated.Value(0)).current;
  // const animCountry = useRef(new Animated.Value(0)).current;
  // const [addressOpened, setAddressOpened] = useState(false);
  // const [countryOpened, setCountryOpened] = useState(false);
  // const addressPickerRef = useRef<IAddressPickerRef | null>(null);
  // const countryPickerDropDownRef = useRef<ICountryPickerRef | null>(null);
  // const [selectedAddress, setSelectedAddress] = useState('');

  // const {
  //   selectors: PostCodeContainerSelector,
  //   actions: PostCodeContainerAction,
  // } = usePostCodeContainerSlice();

  const { register: loading } = useSelector(selectors.loading) as {
    register: boolean;
  };
  const { register: error } = useSelector(selectors.error) as {
    register: boolean;
  };
  const notificationToken = useSelector(
    notificationSelectors.notificationToken,
  ) as string;

  // const openingCountry = Animated.timing(animCountry, {
  //   toValue: Platform.OS === 'ios' ? 220 : 50,
  //   duration: 300,
  //   easing: Easing.ease,
  //   useNativeDriver: false,
  // });
  // const closingCountry = Animated.timing(animCountry, {
  //   toValue: 0,
  //   duration: 300,
  //   easing: Easing.ease,
  //   useNativeDriver: false,
  // });
  // const opacityCountry = animCountry.interpolate({
  //   inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
  //   outputRange: [0, 1],
  // });

  // const openingAddress = Animated.timing(animAddress, {
  //   toValue: Platform.OS === 'ios' ? 220 : 50,
  //   duration: 300,
  //   easing: Easing.ease,
  //   useNativeDriver: false,
  // });

  // const closingAddress = Animated.timing(animAddress, {
  //   toValue: 0,
  //   duration: 300,
  //   easing: Easing.ease,
  //   useNativeDriver: false,
  // });

  // const opacityAddress = animAddress.interpolate({
  //   inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
  //   outputRange: [0, 1],
  // });

  const [deviceToken, setDeviceToken] = useState('');

  useEffect(() => {
    const getDeviceToken = async () => {
      try {
        const token = await firebase.messaging().getToken();
        console.log('FCM Token:', token);
        setDeviceToken(token);
        // Отправьте полученный токен на ваш сервер для сохранения
        // или выполните другую необходимую логику.
      } catch (error) {
        console.log('Ошибка при получении FCM Token:', error);
      }
    };

    getDeviceToken();
  }, []);

  const data = [
    { key: 'm', label: 'Male' },
    { key: 'f', label: 'Female' },
    { key: 'unknown', label: 'Other' },
  ];

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors, isValid },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });
  function onFacebookSubmit() {}
  function onAppleSubmit() {}
  const onGoogleSubmit = (payload: any) => {
    // const { idToken } = payload;
    // if (!idToken) return;
    // const { name, email, phone, password } = payload;
    // dispatch(
    //   actions.register({
    //     name: name,
    //     surname: '',
    //     email: email,
    //     phone: phone,
    //     password: password,
    //     sex: 'M',
    //   }),
    // );
  };

  const onSubmit = (payload: any) => {
    const { name, surname, email, phone, password, postcode, address } =
      payload;

    // const data = {
    //   address: getValues('address'),
    //   city: getValues('city'),
    //   postcode: getValues('postcode'),
    //   country_code: getValues('country_code'),
    //   is_billing_address: false,
    //   is_shipping_address: false,
    // };
    dispatch(
      actions.register({
        name: name,
        surname: surname,
        email: email,
        phone: countryCode + phone,
        password: password,
        sex: 'M',
        referred_by: referral_code || '',
        firebase_token: deviceToken,
      }),
    );
    setRegistered(true);
  };
  const { actions: addressesActions, selectors: addressesSelectors } =
    useAddressesContainerSlice();

  useEffect(() => {
    if (loading === false && !error && registered) {
      mixpanel.trackWithGroups(
        'register',
        { registered: true },
        { login: 'registerSucess' },
      );
    }
    if (error) {
      setRegistered(false);
      dispatch(
        navigationActions.navigate({
          screen: SCREENS.FORGOT_PASSWORD as never,
        }),
      );
      console.log('REGISTER FALSE');
    }
  }, [loading]);

  const [showPassword, setShowPaasword] = useState<boolean>(false);

  // const handleEndEditing = () => {
  //   if (getValues('postcode') !== '') {
  //     console.log(getValues('postcode'));
  //     dispatch(
  //       PostCodeContainerAction.getAddressByPostCode({
  //         postcode: getValues('postcode'),
  //       }),
  //     );
  //   }
  // };

  // function handleCountryPickerDropDown() {
  //   countryPickerDropDownRef.current?.toggleCountry();
  //   if (!countryOpened) openingCountry.start();
  //   else closingCountry.start();
  //   setCountryOpened(!countryOpened);
  // }

  // function handleAddressPicker() {
  //   addressPickerRef.current?.toggleAddress();
  //   if (!addressOpened) openingAddress.start();
  //   else closingAddress.start();
  //   setAddressOpened(!addressOpened);
  // }

  if (loading) {
    return <Spinner />;
  }

  return (
    <>
      <View style={styles.container}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={[
            styles.brandName,
            {
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.s,
              paddingBottom: theme.space.s,
            },
          ]}
          {...messages.registerToClincSoft}></FormattedMessage>
        {/* <FormattedMessage
          style={{
            paddingHorizontal: theme.space.m,
            paddingBottom: theme.space.s,
            color: theme.colors.grayColor,
          }}
          {...messages.fillInYourInfo}></FormattedMessage> */}
        <View style={{ flex: 1 }}>
          <View style={{ marginHorizontal: theme.space.m }}>
            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.name}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.name?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={
                    {
                      // width: 50,
                      // justifyContent: 'center',
                      // alignItems: 'center',
                    }
                  }>
                  <MaterialCommunityIcons
                    name="card-account-details-outline"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View>
                  <ControlledTextInput
                    control={control}
                    label="Name"
                    name="name"
                    placeholderTextColor={'#aaa'}
                    staticHolder={translate(
                      messages.enterFirstName.scope,
                      messages.enterFirstName.options,
                    )}
                    errorMessage={''}
                    keyboardType={'default'}
                    inputStyle={styles.input}
                  />
                </View>
                <Text style={styles.mandatoryStar}>*</Text>
              </View>
              {errors.name?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.name?.message}
                </FormattedMessage>
              )}
            </View>

            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.surname}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.surname?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="card-account-details-star-outline"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View style={{ flex: 1 }}>
                  <ControlledTextInput
                    control={control}
                    label="Surname"
                    name="surname"
                    placeholderTextColor={'#aaa'}
                    staticHolder={translate(
                      messages.enterSurName.scope,
                      messages.enterSurName.options,
                    )}
                    errorMessage={''}
                    keyboardType={'default'}
                    inputStyle={styles.input}
                  />
                </View>
              </View>
            </View>

            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.phone}></FormattedMessage>
              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.phone?.message ? 'red' : '#aaa',
                  },
                ]}>
                <TouchableOpacity
                  style={{
                    width: 50,
                    height: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRightColor: '#aaa',
                    borderRightWidth: 1,
                    marginHorizontal: 10,
                  }}
                  onPress={handleCountryPicker}>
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
                    <FormattedMessage>{countryCode}</FormattedMessage>
                  </View>
                </TouchableOpacity>
                <ControlledTextInput
                  keyboardType="number-pad"
                  inputStyle={[styles.input]}
                  control={control}
                  errorMessage={''}
                  name={'phone'}
                  label={'Phone'}
                  staticHolder={translate(
                    messages.enterPhone.scope,
                    messages.enterPhone.options,
                  )}
                  placeholderTextColor={'#aaa'}
                />
                <Text style={styles.mandatoryStar}>*</Text>
              </View>
              <CountryPicker
                selectedCountry={countryCode}
                setSelectedCountry={setCountryCode}
                dialCode={true}
                ref={countryPickerRef}
              />
              {errors.phone?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.phone?.message}
                </FormattedMessage>
              )}
            </View>

            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.email}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.email?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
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
                  <ControlledTextInput
                    control={control}
                    label="Email"
                    name="email"
                    placeholderTextColor={'#aaa'}
                    staticHolder={translate(
                      messages.enterEmail.scope,
                      messages.enterEmail.options,
                    )}
                    errorMessage={''}
                    keyboardType={'email-address'}
                    inputStyle={styles.input}
                  />
                </View>
                <Text style={styles.mandatoryStar}>*</Text>
              </View>
              {errors.email?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.email?.message}
                </FormattedMessage>
              )}
            </View>

            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.password}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.password?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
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
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Feather
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={25}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
                <Text style={styles.mandatoryStar}>*</Text>
              </View>
              {errors.password?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.password?.message}
                </FormattedMessage>
              )}
            </View>
            {/* <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.postCode}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.postcode?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Entypo
                    name="address"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View style={{ flex: 1 }}>
                  <ControlledTextInput
                    control={control}
                    label="PostCode"
                    name="postcode"
                    placeholderTextColor={'#aeaeaeb0'}
                    errorMessage={''}
                    onEndEditing={() => handleEndEditing()}
                    staticHolder={translate(
                      messages.enterPostCode.scope,
                      messages.enterPostCode.options,
                    )}
                    inputStyle={styles.input}
                  />
                </View>
              </View>
              {errors.postcode?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.postcode?.message}
                </FormattedMessage>
              )}
            </View>
            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.streetFlatNum}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.postcode?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="google-street-view"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <ControlledTextInput
                    control={control}
                    label={'Address'}
                    name={'address'}
                    inputStyle={styles.input}
                    // errorMessage={errors.address?.message || ''}
                    placeholderTextColor={theme.colors.secondary}
                    staticHolder={translate(
                      messages.enterAddress.scope,
                      messages.enterAddress.options,
                    )}
                  />
                  <TouchableOpacity onPress={handleAddressPicker}>
                    <Icon
                      family={'AntDesign'}
                      name={addressOpened ? 'up' : 'down'}
                      color={theme.colors.primary}
                      size={22}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <Animated.View
                style={{ height: animAddress, opacity: opacityAddress }}>
                <AddressPicker
                  selectedAddress={selectedAddress}
                  setSelectedAddress={setSelectedAddress}
                  setValue={setValue}
                  ref={addressPickerRef}
                />
              </Animated.View>
            </View>
            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.city}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.city?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="town-hall"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View style={{ flex: 1 }}>
                  <ControlledTextInput
                    control={control}
                    label="City"
                    name="city"
                    placeholderTextColor={'#aeaeaeb0'}
                    errorMessage={''}
                    staticHolder={translate(
                      messages.enterCity.scope,
                      messages.enterCity.options,
                    )}
                    inputStyle={styles.input}
                  />
                </View>
              </View>
              {errors.city?.message && (
                <FormattedMessage
                  style={{ color: 'red', paddingBottom: theme.space.xs }}>
                  {errors.city?.message}
                </FormattedMessage>
              )}
            </View>
            <View>
              <FormattedMessage
                style={styles.textInputLabel}
                {...messages.country}></FormattedMessage>

              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor: errors.country?.message ? 'red' : '#aaa',
                  },
                ]}>
                <View
                  style={{
                    width: 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Ionicons
                    name="earth"
                    size={25}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.separator} />
                <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <ControlledTextInput
                    control={control}
                    label={'Country'}
                    name={'country_code'}
                    inputStyle={styles.input}
                    // errorMessage={errors.address?.message || ''}
                    placeholderTextColor={theme.colors.secondary}
                    staticHolder={translate(
                      messages.enterCountry.scope,
                      messages.enterCountry.options,
                    )}
                  />
                  <TouchableOpacity onPress={handleCountryPickerDropDown}>
                    <Icon
                      family={'AntDesign'}
                      name={countryOpened ? 'up' : 'down'}
                      color={theme.colors.primary}
                      size={22}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <Animated.View
                style={{ height: animCountry, opacity: opacityCountry }}>
                {Platform.OS === 'ios' ? (
                  <Picker
                    selectedValue={selectedCountry}
                    onValueChange={(itemValue, itemIndex) => {
                      setSelectedCountry(itemValue);
                      setValue('country_code', itemValue);
                    }}
                    itemStyle={{ color: theme.colors.textColor }}>
                    {countries.map((item, key) => (
                      <Picker.Item
                        color={theme.colors.textColor}
                        style={{ color: theme.colors.textColor }}
                        key={key}
                        label={item.country}
                        value={item.country}></Picker.Item>
                    ))}
                  </Picker>
                ) : (
                  <CountryPicker
                    selectedCountry={selectedCountry}
                    setSelectedCountry={setSelectedCountry}
                    setValue={setValue}
                    ref={countryPickerDropDownRef}
                    dialCode={false}
                  />
                )}
              </Animated.View>
            </View> */}
          </View>
        </View>
        {/* <SocialMediaButtons
            onFacebookSubmit={onFacebookSubmit}
            onAppleSubmit={onAppleSubmit}
            onGoogleSubmit={onGoogleSubmit}
            action="signup"
          /> */}
        <CheckboxRow
          value={marketingNotifications}
          onPress={(a) => setMarketingNotifications(a.value)}
          sys="marketing"
          title={translate(
            messages.agreeToReceiveMarketing.scope,
            messages.agreeToReceiveMarketing.options,
          )}></CheckboxRow>
        <CheckboxRow
          value={privacyPolicy}
          onPress={(a) => setPrivacyPolicy(a.value)}
          sys="marketing"
          title={translate(
            messages.agreeToPolicy.scope,
            messages.agreeToPolicy.options,
          )}></CheckboxRow>
        <View style={{ padding: theme.space.m }}>
          <TouchableOpacity
            disabled={!privacyPolicy}
            onPress={handleSubmit(onSubmit)}
            style={[
              styles.submitButton,
              !privacyPolicy && { backgroundColor: theme.colors.grayColor },
            ]}>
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
        <View
          style={{ flexDirection: 'row', paddingHorizontal: theme.space.m }}>
          <FormattedMessage {...messages.alreadyHavAccount} />
          <TouchableOpacity
            style={{ marginLeft: theme.space.xxs }}
            onPress={onSignUpExit}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                color: theme.colors.primary,
              }}
              {...messages.signIn}
            />
          </TouchableOpacity>
        </View>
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
    width: '80%',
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
    height: 40,
    backgroundColor: '#aaa',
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
  checkBoxContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'center',
    height: 20,
  },
  checkbox: {
    height: 20,
    width: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  textInputLabel: {
    fontSize: theme.fontSizes.large,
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
  brandName: {
    fontSize: 16,
  },
  mandatoryStar: {
    color: theme.colors.attention,
    position: 'absolute',
    top: 0,
    right: 10,
    fontSize: theme.fontSizes.h2.sm,
  },
}));
export interface ISignUpFormProps {
  onSignUpExit: () => void;
  referral_code?: string;
}
export default SignUpForm;
