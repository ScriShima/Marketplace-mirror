import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Easing, Platform } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { translate } from 'i18n';
import messages from './messages';
import RowButton from 'components/RowButton';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import { Picker } from '@react-native-picker/picker';
import Octicons from 'react-native-vector-icons/Octicons';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch, useSelector } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { changeLocaleAction } from 'providers/LanguageProvider/actions';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { createSelector } from 'reselect';
import { makeSelectLocale } from 'providers/LanguageProvider/selectors';
import CountryPicker, { ICountryPickerRef } from 'components/CountryPicker';
import ActionPopUp from 'components/ActionPopUp';

const SettingsScreen: React.FC<ISettingsScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions, selectors } = useAuthHelperSlice();

  const animCountry = useRef(new Animated.Value(0)).current;
  const animLanguage = useRef(new Animated.Value(0)).current;
  const animPrefs = useRef(new Animated.Value(0)).current;
  const animSocial = useRef(new Animated.Value(0)).current;
  const { actions: navigationActions } = useNavigationProviderSlice();
  const token = useSelector(selectors.token);
  const user = useSelector(selectors.user);
  const verified = useSelector(selectors.verified);

  const stateSelector = createSelector(makeSelectLocale(), (locale) => ({
    locale,
  }));
  const { locale } = useSelector(stateSelector);

  const [selectedLanguage, setSelectedLanguage] = useState(locale || 'en');
  const [selectedCountry, setSelectedCountry] = useState(
    user?.country === '0'
      ? 'United Kingdom'
      : user?.country || 'United Kingdom',
  );
  const [selectedPrefs, setSelectedPrefs] = useState('male');
  const [languageOpened, setlanguageOpened] = useState(false);
  const [prefsOpened, setPrefsOpened] = useState(false);
  const [socialOpened, setSocialOpened] = useState(false);
  const [popUpVisible, setPopUpVisible] = useState(false);

  const countryPickerRef = useRef<ICountryPickerRef | null>(null);

  function handleCountryPicker() {
    countryPickerRef.current?.toggleCountry();
  }

  function updateCountry() {
    dispatch(
      actions.updateProfile({
        noBack: true,
        country: selectedCountry,
      }),
    );
  }

  function updatePreference() {
    dispatch(
      actions.updateProfile({
        noBack: true,
        contentPreference: selectedPrefs,
      }),
    );
  }

  useEffect(() => {
    updateCountry();
  }, [selectedCountry]);

  useEffect(() => {
    updatePreference();
  }, [selectedPrefs]);

  const openingSocial = Animated.timing(animSocial, {
    toValue: 70,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const closingSocial = Animated.timing(animSocial, {
    toValue: 0,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const opacitySocial = animSocial.interpolate({
    inputRange: [0, 70],
    outputRange: [0, 1],
  });
  const rotateSocial = animSocial.interpolate({
    inputRange: [0, 70],
    outputRange: ['0deg', '90deg'],
  });

  const rotateCountry = animCountry.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: ['0deg', '90deg'],
  });
  const openingLanguage = Animated.timing(animLanguage, {
    toValue: Platform.OS === 'ios' ? 220 : 50,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const closingLanguage = Animated.timing(animLanguage, {
    toValue: 0,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const opacityLanguage = animLanguage.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: [0, 1],
  });
  const rotateLanguage = animLanguage.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: ['0deg', '90deg'],
  });

  const openingPrefs = Animated.timing(animPrefs, {
    toValue: Platform.OS === 'ios' ? 220 : 50,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const closingPrefs = Animated.timing(animPrefs, {
    toValue: 0,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const opacityPrefs = animPrefs.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: [0, 1],
  });
  const rotatePrefs = animPrefs.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: ['0deg', '90deg'],
  });

  function toggleLanguage() {
    if (!languageOpened) openingLanguage.start();
    else closingLanguage.start();
    setlanguageOpened(!languageOpened);
  }

  function togglePrefs() {
    if (!prefsOpened) openingPrefs.start();
    else closingPrefs.start();
    setPrefsOpened(!prefsOpened);
  }
  function toggleSocial() {
    if (!socialOpened) openingSocial.start();
    else closingSocial.start();
    setSocialOpened(!socialOpened);
  }
  const onOpen = () => {
    setPopUpVisible(true);
  };
  const onClose = () => {
    setPopUpVisible(false);
  };
  const deleteProfile = () => {
    dispatch(actions.deleteProfile({}));
  };
  return (
    <ScrollView>
      <View style={styles.container}>
        <RowButton
          onPress={handleCountryPicker}
          style={styles.rowButtonStyle}
          text={translate(messages.country.scope, messages.country.options)}
          Icon={
            <Entypo color={theme.colors.textColor} name="globe" size={26} />
          }
          rightArrow
          rotate={rotateCountry}
          rightText={selectedCountry}
        />
        <CountryPicker
          selectedCountry={selectedCountry}
          setSelectedCountry={setSelectedCountry}
          ref={countryPickerRef}
          dialCode={false}
        />
        <RowButton
          onPress={toggleLanguage}
          style={styles.rowButtonStyle}
          text={translate(messages.language.scope, messages.language.options)}
          Icon={
            <Ionicons
              color={theme.colors.textColor}
              name="language-sharp"
              size={26}
            />
          }
          rightArrow
          rotate={rotateLanguage}
          rightText={selectedLanguage}
        />
        <Animated.View
          style={{ height: animLanguage, opacity: opacityLanguage }}>
          <Picker
            selectedValue={selectedLanguage}
            onValueChange={(itemValue, itemIndex) => {
              setSelectedLanguage(itemValue);
              dispatch(changeLocaleAction(itemValue));
            }}
            itemStyle={{ color: theme.colors.textColor }}>
            <Picker.Item label="English" value="en" />
            <Picker.Item label="Română" value="ro" />
            <Picker.Item label="Български" value="bg" />
            <Picker.Item label="Čeština" value="cs" />
            <Picker.Item label="Dansk" value="da" />
            <Picker.Item label="Deutsch" value="de" />
            <Picker.Item label="Ελληνικά" value="el" />
            <Picker.Item label="Español" value="es" />
            <Picker.Item label="Eestlane" value="et" />
            <Picker.Item label="Suomalainen" value="fi" />
            <Picker.Item label="Français" value="fr" />
            <Picker.Item label="Magyar" value="hu" />
            <Picker.Item label="Italiano" value="it" />
            <Picker.Item label="Lietuviškas" value="lt" />
            <Picker.Item label="Latvietis" value="lv" />
            <Picker.Item label="Nederlands" value="nl" />
            <Picker.Item label="Polski" value="pl" />
            <Picker.Item label="Português" value="pt" />
            <Picker.Item label="Русский" value="ru" />
            <Picker.Item label="Slovenský" value="sk" />
            <Picker.Item label="Slovenščina" value="sl" />
            <Picker.Item label="Svenska" value="sv" />
            <Picker.Item label="中国人" value="zh" />
          </Picker>
        </Animated.View>
        <RowButton
          onPress={togglePrefs}
          style={styles.rowButtonStyle}
          text={translate(
            messages.contentPreference.scope,
            messages.contentPreference.options,
          )}
          Icon={
            <Ionicons
              color={theme.colors.textColor}
              name="ios-person-circle-sharp"
              size={26}
            />
          }
          rightArrow
          rightText={selectedPrefs}
          rotate={rotatePrefs}
        />
        <Animated.View style={{ height: animPrefs, opacity: opacityPrefs }}>
          <Picker
            selectedValue={selectedPrefs}
            onValueChange={(itemValue, itemIndex) => {
              setSelectedPrefs(itemValue);
            }}>
            <Picker.Item label="Men's" value="male" />
            <Picker.Item label="Women's" value="female" />
            <Picker.Item label="Both" value="both" />
          </Picker>
        </Animated.View>
        {!!token && (
          <>
            <RowButton
              onPress={() =>
                dispatch(
                  navigationActions.navigate({
                    screen: SCREENS.COMMUNICATION_PREFERENCES as never,
                  }),
                )
              }
              style={styles.rowButtonStyle}
              text={translate(
                messages.communicationPreference.scope,
                messages.communicationPreference.options,
              )}
              Icon={
                <MaterialIcons
                  color={theme.colors.textColor}
                  name="app-settings-alt"
                  size={26}
                />
              }
            />
            <ActionPopUp
              visible={popUpVisible}
              onClose={onClose}
              deleteProfile={deleteProfile}
            />
            <RowButton
              onPress={() => onOpen()}
              borders
              textStyle={{ color: theme.colors.primary }}
              buttonStyle={styles.borderButtonStyle}
              style={{ marginTop: theme.space.s }}
              text={translate(
                messages.deleteProfile.scope,
                messages.deleteProfile.options,
              )}
              Icon={
                <Feather
                  name="minus-circle"
                  color={theme.colors.primary}
                  size={26}
                />
              }
            />
            <RowButton
              onPress={() => {
                dispatch(
                  navigationActions.navigate({
                    screen: SCREENS.VERIFY_SCREEN as never,
                  }),
                );
              }}
              buttonStyle={styles.borderButtonStyle}
              style={{ marginTop: theme.space.s }}
              text={translate(
                messages.verifyIdentity.scope,
                messages.verifyIdentity.options,
              )}
              Icon={
                verified ? (
                  <Octicons
                    name="verified"
                    color={theme.colors.textColor}
                    size={26}
                  />
                ) : (
                  <Octicons
                    name="unverified"
                    color={theme.colors.textColor}
                    size={26}
                  />
                )
              }
            />
          </>
        )}
      </View>
    </ScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.s,
    paddingBottom: theme.space.xxl,
  },
  rowButtonStyle: {
    paddingVertical: theme.space.s,
  },
  borderButtonStyle: {
    paddingVertical: theme.space.m,
  },
}));

export interface ISettingsScreenProps {}
export default SettingsScreen;
