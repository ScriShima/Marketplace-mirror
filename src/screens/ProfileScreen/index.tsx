import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Platform,
  Text,
  Image,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IUser } from 'containers/AuthHelper/slice/types';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { FormattedMessage } from 'components/FormattedMessage';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import messages from './messages';
import { translate } from 'i18n';
import RadioButton from 'components/RadioButton';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import parsePhoneNumber from 'libphonenumber-js';
import { ActionButton } from 'components/ActionButton';
import { updateProfile } from 'containers/AuthHelper/slice/saga';
import DropDown from 'components/Dropdown/Dropdown';
import CountryPicker, { ICountryPickerRef } from 'components/CountryPicker';
import getCountryEmoji from 'common/getCountryEmoji';
import I18n from 'i18n-js';
import Icon from 'components/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import ModalScreen from 'screens/ModalScren';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
const ProfileScreen: React.FC<IProfileScreenProps> = ({
  company,
  onSubmit: onSubmitProfile,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const { actions, selectors } = useAuthHelperSlice();
  const user = useSelector(selectors.user) as IUser;
  const parsedNumber = parsePhoneNumber(user.phone || '');
  const countyDealCode = parsedNumber?.countryCallingCode || '44';
  const countryCode = parsePhoneNumber(user.phone || '')?.country || 'ENGLAND';
  const [selectedCountry, setSelectedCountry] = useState<string>(
    '+' + countyDealCode,
  );
  const [selectedCountryFlag, setSelectedCountryFlag] = useState<string>(
    getCountryEmoji(countyDealCode),
  );
  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();
  const loyaltyPoints = useSelector(paymentContainerSelectors.loyaltyPoints);
  const loyaltyLoading = useSelector(paymentContainerSelectors.loading);
  const { actions: navigationActions, selectors: navigationSelectors } =
    useNavigationProviderSlice();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const countryPickerRef = useRef<ICountryPickerRef | null>(null);

  function handleCountryPicker() {
    countryPickerRef.current?.toggleCountry();
  }

  function cringeFormatToDate(date: string | undefined) {
    if (!date) return new Date();
    if (!isNaN(Date.parse(date))) {
      return new Date(Date.parse(date));
    }
    const year = date.slice(6, 10);
    if (!Number(year)) return null;
    const month = date.slice(3, 5);

    const day = date.slice(0, 2);

    return new Date(Date.parse(`${year}-${month}-${day}`));
  }

  const [date, setDate] = useState<Date>();
  const [checkDate, setCheckDate] = useState(false);

  useEffect(() => {
    const dob = cringeFormatToDate(user.dob);
    if (dob) {
      setDate(dob);
      setCheckDate(true);
    } else {
      setDate(new Date());
      setCheckDate(false);
    }
    dispatch(paymentContainerActions.getMyLoyaltyPoints({ location_id: '63' }));
  }, []);

  const dataGender = [
    {
      key: 'm',
      label: {
        scope: messages.MaleGender.scope,
        options: messages.MaleGender.options,
      },
    },
    {
      key: 'f',
      label: {
        scope: messages.FemaleGender.scope,
        options: messages.FemaleGender.options,
      },
    },
    {
      key: 'gn',
      label: {
        scope: messages.GenderNeutral.scope,
        options: messages.GenderNeutral.options,
      },
    },
    {
      key: 'gf',
      label: {
        scope: messages.GenderFluid.scope,
        options: messages.GenderFluid.options,
      },
    },
    {
      key: 'tmtf',
      label: {
        scope: messages.TransgenderMTF.scope,
        options: messages.TransgenderMTF.options,
      },
    },
    {
      key: 'tftm',
      label: {
        scope: messages.TransgenderFTM.scope,
        options: messages.TransgenderFTM.options,
      },
    },
    {
      key: 'unknown',
      label: {
        scope: messages.OtherGender.scope,
        options: messages.OtherGender.options,
      },
    },
  ];
  const [gender, setGender] = useState(user.sex);

  const onSubmit = (payload: any) => {
    const { name, email, phone, surname, company_name } = payload;
    dispatch(
      actions.updateProfile({
        noBack: !!onSubmitProfile,
        name: name,
        surname: surname,
        dob: format(date, 'yyyy-MM-dd'),
        email: email,
        phone: selectedCountry + phone,
        sex: gender,
        company_name: company_name,
      }),
    );
    !!onSubmitProfile && onSubmitProfile();
  };

  return (
    <>
      <View style={styles.container}>
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1, paddingBottom: 100 }}>
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            <View
              style={{
                width: '100%',
                height: 250,
                paddingVertical: 5,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <LinearGradient
                colors={[theme.colors.gradiendStart, theme.colors.gradientEnd]}
                useAngle={true}
                angle={135}
                angleCenter={{ x: 0.5, y: 0.5 }}
                style={{
                  width: '100%',
                  height: 200,
                  borderRadius: 18,
                  // backgroundColor: theme.colors.primary,
                  paddingHorizontal: 10,
                  paddingVertical: 10,
                  shadowColor: 'black',
                  shadowOffset: {
                    width: 0,
                    height: 4,
                  },
                  shadowOpacity: 0.3,
                  shadowRadius: 4.65,

                  elevation: 8,
                }}>
                {!loyaltyLoading ? (
                  <ActivityIndicator></ActivityIndicator>
                ) : (
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: 30,
                      alignItems: 'center',
                    }}>
                    <FormattedMessage
                      style={{
                        fontSize: theme.fontSizes.h1.sm,
                        color: theme.colors.background,
                        fontWeight: 'bold',
                      }}
                      customFontFamily="POPPINS_MEDIUM">
                      OOOT.com
                    </FormattedMessage>
                    <TouchableOpacity
                      onPress={() =>
                        dispatch(
                          navigationActions.navigate({
                            screen: SCREENS.MODAL_COMPONENT_SCREEN as never,
                            params: {
                              childrenKey: 'questionMark',
                            },
                          }),
                        )
                      }>
                      <Icon
                        family={'AntDesign'}
                        name={'questioncircleo'}
                        color={theme.colors.background}
                        size={22}
                      />
                    </TouchableOpacity>
                  </View>
                )}

                <FormattedMessage
                  style={{
                    fontSize: theme.fontSizes.h2.sm,
                    fontWeight: '600',
                    color: theme.colors.background,
                  }}>
                  {user.name}
                </FormattedMessage>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-end',
                    marginBottom: 15,
                    height: 35,
                  }}>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h1.md,
                      fontWeight: 'bold',
                      color: theme.colors.background,
                      marginRight: 10,
                    }}>
                    {`${loyaltyPoints}`}
                  </FormattedMessage>
                  <FormattedMessage
                    style={{
                      alignSelf: 'flex-end',
                      fontSize: theme.fontSizes.h1.md,
                      fontWeight: '600',
                      color: theme.colors.background,
                      opacity: 0.8,
                    }}>
                    loyalty points
                  </FormattedMessage>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Image
                    source={require('../../assets/logoLong.png')}
                    style={{
                      width: 70,
                      height: 40,
                      bottom: 0,
                    }}></Image>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h5.sm,
                      fontWeight: '600',
                      color: theme.colors.background,
                    }}>
                    Loyalty Card
                  </FormattedMessage>
                </View>

                {/* </View> */}
              </LinearGradient>
            </View>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                fontWeight: '600',
              }}>
              {translate(messages.name.scope, messages.name.options)}
            </FormattedMessage>
            <View style={{}}>
              <ControlledTextInput
                inputStyle={styles.textInput}
                control={control}
                errorMessage={''}
                name={'name'}
                label={translate(messages.name.scope, messages.name.options)}
                defaultValue={user.name || ''}
                staticHolder={translate(
                  messages.enterName.scope,
                  messages.enterName.options,
                )}
              />
              {errors.name?.message && (
                <FormattedMessage style={{ color: 'red' }}>
                  {errors.name?.message}
                </FormattedMessage>
              )}
            </View>
          </View>
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                fontWeight: '600',
              }}>
              {translate(messages.surname.scope, messages.surname.options)}
            </FormattedMessage>
            <View style={{}}>
              <ControlledTextInput
                inputStyle={styles.textInput}
                control={control}
                errorMessage={''}
                name={'surname'}
                label={'Surname'}
                defaultValue={user.surname || ''}
                staticHolder={translate(
                  messages.enterName.scope,
                  messages.enterName.options,
                )}
              />
              {errors.surname?.message && (
                <FormattedMessage style={{ color: 'red' }}>
                  {errors.surname?.message}
                </FormattedMessage>
              )}
            </View>
          </View>
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                fontWeight: '600',
              }}>
              {company
                ? translate(
                    messages.companyPhoneNumber.scope,
                    messages.companyPhoneNumber.options,
                  )
                : translate(
                    messages.phoneNumber.scope,
                    messages.phoneNumber.options,
                  )}
            </FormattedMessage>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={handleCountryPicker}>
                <View
                  style={{
                    width: '100%',
                    height: 50,
                    backgroundColor: 'rgba(128, 128, 128, 0.1)',
                    marginRight: theme.space.s,
                    borderRadius: theme.space.s,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}>
                  <FormattedMessage>{selectedCountryFlag}</FormattedMessage>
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
                defaultValue={
                  parsePhoneNumber(user.phone || '')?.nationalNumber || ''
                }
                staticHolder={
                  company
                    ? translate(
                        messages.enterCompanyPhone.scope,
                        messages.enterCompanyPhone.options,
                      )
                    : translate(
                        messages.enterphone.scope,
                        messages.enterphone.options,
                      )
                }
              />
            </View>
            <CountryPicker
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
              setSelectedCountryFlag={setSelectedCountryFlag}
              dialCode={true}
              ref={countryPickerRef}
            />
            {errors.phone?.message && (
              <FormattedMessage style={{ color: 'red' }}>
                {errors.phone?.message}
              </FormattedMessage>
            )}
          </View>
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                fontWeight: '600',
              }}>
              {translate(messages.email.scope, messages.email.options)}
            </FormattedMessage>
            <View style={{}}>
              <ControlledTextInput
                inputStyle={styles.textInput}
                control={control}
                errorMessage={''}
                name={'email'}
                label={'Email'}
                defaultValue={user.email}
                staticHolder={translate(
                  messages.enteremail.scope,
                  messages.enteremail.options,
                )}
              />
              {errors.email?.message && (
                <FormattedMessage style={{ color: 'red' }}>
                  {errors.email?.message}
                </FormattedMessage>
              )}
            </View>
          </View>
          {!company && (
            <View
              style={{
                paddingHorizontal: theme.space.m,
                paddingTop: theme.space.xs,
                paddingBottom: theme.space.xs,
              }}>
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[
                  {
                    fontWeight: '600',
                  },
                ]}>
                {translate(
                  messages.dateOfBirth.scope,
                  messages.dateOfBirth.options,
                )}
              </FormattedMessage>
              {checkDate ? (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setIsPickerVisible(true);
                    }}>
                    <FormattedMessage
                      style={[
                        styles.textInput,
                        { paddingVertical: theme.space.s },
                      ]}>
                      {format(date, 'dd LLL yyyy')}
                    </FormattedMessage>
                  </TouchableOpacity>
                  <DateTimePickerModal
                    maximumDate={new Date()}
                    date={date}
                    isVisible={isPickerVisible}
                    mode="date"
                    onConfirm={(date) => {
                      setValue('date', format(date, 'dd LLL yyyy'));
                      setDate(date);
                      setIsPickerVisible(false);
                    }}
                    onCancel={() => setIsPickerVisible(false)}
                  />
                </>
              ) : (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setIsPickerVisible(true);
                    }}>
                    <FormattedMessage
                      style={[
                        styles.textInput,
                        { paddingVertical: theme.space.s },
                      ]}>
                      {translate(
                        messages.enterDate.scope,
                        messages.enterDate.options,
                      )}
                    </FormattedMessage>
                  </TouchableOpacity>
                  <DateTimePickerModal
                    maximumDate={new Date()}
                    date={date}
                    isVisible={isPickerVisible}
                    mode="date"
                    onConfirm={(date) => {
                      setValue('date', format(date, 'dd LLL yyyy'));
                      setDate(date);
                      setIsPickerVisible(false);
                      setCheckDate(true);
                    }}
                    onCancel={() => setIsPickerVisible(false)}
                  />
                </>
              )}
            </View>
          )}
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                fontWeight: '600',
              }}>
              {translate(
                messages.companyName.scope,
                messages.companyName.options,
              )}
            </FormattedMessage>
            <View style={{}}>
              <ControlledTextInput
                inputStyle={styles.textInput}
                control={control}
                errorMessage={''}
                defaultValue={user.company_name || ''}
                name={'company_name'}
                label={'Company name'}
                staticHolder={translate(
                  messages.enterCompanyName.scope,
                  messages.enterCompanyName.options,
                )}
              />
              {errors.name?.message && (
                <FormattedMessage style={{ color: 'red' }}>
                  {errors.company_name?.message}
                </FormattedMessage>
              )}
            </View>
          </View>
          <View
            style={{
              paddingHorizontal: theme.space.m,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.xs,
            }}>
            {!company && (
              <View>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    fontWeight: '600',
                  }}>
                  {translate(messages.gener.scope, messages.gener.options)}
                </FormattedMessage>
                <View
                  style={[
                    {
                      alignItems: 'flex-start',
                      borderWidth: 1,
                    },
                    styles.textInput,
                  ]}>
                  <DropDown
                    onSetValue={setGender}
                    selectedValue={gender}
                    data={dataGender}></DropDown>
                  {/* {dataGender.map((val, index) => (
                    <View
                      key={val.key}
                      style={{
                        borderRadius: theme.space.s,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: theme.space.xxs,
                      }}>
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                        }}
                        onPress={() => {
                          setGender(val?.key);
                        }}>
                        <RadioButton selected={val?.key == gender} size={20} />
                        <FormattedMessage
                          customFontFamily="POPINS_REGULAR"
                          style={{
                            paddingLeft: theme.space.xs,
                          }}>
                          {translate(val.label.scope, val.label.options)}
                        </FormattedMessage>
                      </TouchableOpacity>
                    </View>
                  ))} */}
                </View>
              </View>
            )}

            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: theme.space.m,
              }}></View>
          </View>
        </KeyboardAwareScrollView>
      </View>
      <View
        style={{
          padding: theme.space.m,
          flexDirection: 'row-reverse',
          justifyContent: 'space-between',
        }}>
        <ActionButton
          onPress={handleSubmit(onSubmit)}
          buttonStyle={styles.submitButton}>
          <FormattedMessage
            style={{
              color: theme.colors.background,
              fontWeight: '700',
              fontSize: 16,
            }}
            {...messages.update}
          />
        </ActionButton>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.cancelButton}>
          <FormattedMessage
            style={{
              color: theme.colors.grayColor,
              fontWeight: '700',
              fontSize: 16,
            }}
            {...messages.cancel}
          />
        </TouchableOpacity>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
    paddingHorizontal: theme.space.m,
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
  submitButton: {
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    width: 130,
    marginTop: 20,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,
    elevation: 1,
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    width: 130,
    marginTop: 20,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
}));
export interface IProfileScreenProps {
  company: boolean;
  onSubmit?: () => void;
}
export default ProfileScreen;
