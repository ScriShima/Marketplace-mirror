import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Platform,
  Easing,
  Pressable,
} from 'react-native';
import { Image, SvgUri } from 'react-native-svg';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useSelector, useDispatch } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { FormattedMessage } from 'components/FormattedMessage';
import ControlledTextInput from 'components/ControlledTextInput';
import messages from 'screens/MyAddressesScreen/messages';
import { translate } from 'i18n';
import { fontSizes } from 'theme';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import MapView, { Marker } from 'react-native-maps';
// import Location from '@timwangdev/react-native-geocoder';
import Geocoder from 'react-native-geocoding';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ModalSelector from 'react-native-modal-selector';
import countries from '../../../../assets/country-by-flag.json';
import { Picker } from '@react-native-picker/picker';
import { SvgXml } from 'react-native-svg';
import { decode } from 'base-64';
import axios from 'axios';
import CountryPicker, { ICountryPickerRef } from 'components/CountryPicker';
import Icon from 'components/Icon';
import AddressPicker, { IAddressPickerRef } from 'components/AddressPicker';
import { usePostCodeContainerSlice } from 'containers/PostCodeContainer/slice';
import { event } from 'react-native-reanimated';
import { getAddressByPostCodeFunction } from 'containers/PostCodeContainer/slice/saga';

const AddAddressComponent: React.FC<IAddAddressComponentProps> = ({
  listAddresses,
  address,
}) => {
  const { actions: addressesActions, selectors: addressesSelectors } =
    useAddressesContainerSlice();
  const { selectors: authSelectors } = useAuthHelperSlice();
  const user = useSelector(authSelectors.user) as {
    name: any;
    surname: any;
    email: any;
    phone: any;
    country: string;
  };

  const [shipingAddress, setShipingAddress] = useState<boolean>(false);
  const [billingAddress, setBillingAddress] = useState<boolean>(false);
  const [addressPosition, setAddressPosition] = useState<any>({});
  Geocoder.init('AIzaSyC0sNPvGP7hcw5OJdUwyMDQueBpaXbDlbM');

  const [selectedCountry, setSelectedCountry] = useState(
    user?.country || 'United Kingdom',
  );
  const [selectedAddress, setSelectedAddress] = useState('');
  const mapRef = useRef<MapView>(null);
  const countryPickerRef = useRef<ICountryPickerRef | null>(null);
  const addressPickerRef = useRef<IAddressPickerRef | null>(null);
  const animCountry = useRef(new Animated.Value(0)).current;
  const animAddress = useRef(new Animated.Value(0)).current;
  const [addressOpened, setAddressOpened] = useState(false);
  const [countryOpened, setCountryOpened] = useState(false);

  const {
    selectors: PostCodeContainerSelector,
    actions: PostCodeContainerAction,
  } = usePostCodeContainerSlice();

  const allAddresses = useSelector(PostCodeContainerSelector.allAddresses);

  const openingCountry = Animated.timing(animCountry, {
    toValue: Platform.OS === 'ios' ? 220 : 50,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const closingCountry = Animated.timing(animCountry, {
    toValue: 0,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });
  const opacityCountry = animCountry.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: [0, 1],
  });

  const openingAddress = Animated.timing(animAddress, {
    toValue: Platform.OS === 'ios' ? 220 : 50,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });

  const closingAddress = Animated.timing(animAddress, {
    toValue: 0,
    duration: 300,
    easing: Easing.ease,
    useNativeDriver: false,
  });

  const opacityAddress = animAddress.interpolate({
    inputRange: [0, Platform.OS === 'ios' ? 220 : 50],
    outputRange: [0, 1],
  });

  const theme = useTheme();
  const styles = makeStyles();

  const dispatch = useDispatch();
  const {
    control,
    getValues,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const {
      country_code,
      state,
      city,
      address: addressString,
      postcode,
      is_billing_address,
      is_shipping_address,
    } = address;

    setValue('country_code', user?.country || country_code);
    setValue('state', state);
    setValue('city', city);
    setValue('address', addressString);
    setValue('postcode', postcode);
    if (!!Number(is_billing_address)) setBillingAddress(true);
    if (!!Number(is_shipping_address)) setShipingAddress(true);
  }, [address]);
  const [postCodeData, setPostCodeData] = useState();

  // useEffect(() => {
  //   const fetchPostCodes = async (postCode: string) => {
  //     try {
  //       console.log(postCode);
  //       const response = await axios.post(URL, { postcodes: [postCode] });
  //       setPostCodeData(response.data.result);
  //       return console.log(response.data.result, 'DATA');
  //     } catch (error) {
  //       console.log('Error =>', error);
  //     }
  //   };

  //   fetchPostCodes(postCode);
  // }, []);

  // useEffect(() => {
  //   if (postCodeData) {
  //     setLatitude(postCodeData[0].result.latitude);
  //     setLongitude(postCodeData[0].result.longitude);

  //     console.log(latitude, 'Latitude');
  //     console.log(longitude, 'Longtitude');
  //   }
  // }, [postCodeData, latitude]);

  async function getCoordsFromAddress(addressString: string) {
    let response = await Geocoder.from(addressString)
      .then((json) => {
        let location = json.results[0].geometry.location;
        console.log(location);
        if (!location?.lat && !location.lng) return;
        setAddressPosition({
          latitude: location.lat,
          longitude: location.lng,
        });
        mapRef.current?.animateToRegion({
          latitude: location.lat,
          longitude: location.lng,
          latitudeDelta: 0.03,
          longitudeDelta: 0.03,
        });
      })
      .catch((error) => console.log(error, 'ERROR'));

    // let response = await Location.geocodeAddress(addressString);
    // if (!response[0]?.position) return;
    // setAddressPosition({
    //   latitude: response[0].position.lat,
    //   longitude: response[0].position.lng,
    // });
    // mapRef.current?.animateToRegion({
    //   latitude: response[0].position.lat,
    //   longitude: response[0].position.lng,
    //   latitudeDelta: 0.03,
    //   longitudeDelta: 0.03,
    // });
  }

  function handleCountryPicker() {
    countryPickerRef.current?.toggleCountry();
    if (!countryOpened) openingCountry.start();
    else closingCountry.start();
    setCountryOpened(!countryOpened);
  }

  function handleAddressPicker() {
    addressPickerRef.current?.toggleAddress();
    if (!addressOpened) openingAddress.start();
    else closingAddress.start();
    setAddressOpened(!addressOpened);
  }

  // function toggleCountry() {
  //   if (!countryOpened) openingCountry.start();
  //   else closingCountry.start();
  //   setCountryOpened(!countryOpened);
  // }

  const checkAddress = async (payload: any) => {
    const {
      country_code,
      state,
      city,
      address: addressString,
      postcode,
    } = payload;

    getCoordsFromAddress(`${country_code}, ${city}, ${addressString}`);
  };

  const onSubmit = async (payload: any) => {
    const { name, email, phone, surname } = user;

    const data = {
      name: name,
      surname: surname?.trim() || 'None',
      email: email,
      phone: phone,
      is_billing_address: billingAddress,
      is_shipping_address: shipingAddress,
      ...payload,
    };

    if (address.id)
      dispatch(
        addressesActions.updateAddress({
          address: { ...data, address_id: address.id },
        }),
      );
    else dispatch(addressesActions.addAddress({ ...data }));
  };

  const textInputRef = useRef(null);
  const [postCodeValue, setPostCodeValue] = useState('');
  const handleEndEditing = () => {
    if (getValues('postcode') !== '') {
      dispatch(
        PostCodeContainerAction.getAddressByPostCode({
          postcode: getValues('postcode'),
        }),
      );
    }
  };

  // useEffect(() => {
  //   if (allAddresses) {
  //     console.log(allAddresses.addresses);
  //   }
  // }, [allAddresses]);

  return (
    <>
      <KeyboardAwareScrollView contentContainerStyle={styles.container}>
        <MapView style={{ height: 200 }} ref={mapRef} loadingEnabled>
          {!!addressPosition?.latitude && (
            <Marker
              coordinate={{
                longitude: addressPosition.longitude
                  ? addressPosition.longitude
                  : 0,
                latitude: addressPosition.latitude
                  ? addressPosition.latitude
                  : 0,
              }}></Marker>
          )}
        </MapView>
        <FormattedMessage
          style={{
            fontWeight: '500',
            fontSize: 18,
            marginTop: theme.space.s,
          }}>
          {translate(
            messages.addressDetails.scope,
            messages.addressDetails.options,
          )}
        </FormattedMessage>
        <ControlledTextInput
          onChangeText={(value) => setPostCodeValue(value)}
          ref={textInputRef}
          control={control}
          label={'Post Code'}
          name={'postcode'}
          inputStyle={styles.input}
          onEndEditing={() => handleEndEditing()}
          errorMessage={errors.postcode?.message || ''}
          placeholderTextColor={theme.colors.secondary}
          staticHolder={translate(
            messages.enterPostCode.scope,
            messages.enterPostCode.options,
          )}
          showLabel
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <ControlledTextInput
            style={{ width: '70%', marginTop: 5 }}
            control={control}
            label={translate(
              messages.streetFlatNum.scope,
              messages.streetFlatNum.options,
            )}
            name={'address'}
            inputStyle={styles.input}
            // errorMessage={errors.address?.message || ''}
            placeholderTextColor={theme.colors.secondary}
            staticHolder={translate(
              messages.enterAddress.scope,
              messages.enterAddress.options,
            )}
            showLabel
          />
          <TouchableOpacity onPress={handleAddressPicker}>
            <Icon
              family={'AntDesign'}
              name={addressOpened ? 'up' : 'down'}
              color={'black'}
              size={22}
            />
          </TouchableOpacity>
        </View>
        <Animated.View style={{ height: animAddress, opacity: opacityAddress }}>
          <AddressPicker
            selectedAddress={selectedAddress}
            setSelectedAddress={setSelectedAddress}
            setValue={setValue}
            ref={addressPickerRef}
          />
        </Animated.View>

        <Pressable onPress={handleCountryPicker}>
          <ControlledTextInput
            disabledButton
            pointerEvents="none"
            // onPressIn={toggleCountry}
            // onPressOut={toggleCountry}
            control={control}
            label={'Country'}
            name={'country_code'}
            inputStyle={styles.input}
            placeholderTextColor={theme.colors.secondary}
            errorMessage={errors.country_code?.message || ''}
            staticHolder={translate(
              messages.enterCountryCode.scope,
              messages.enterCountryCode.options,
            )}
            editable={false}
            showLabel
          />
        </Pressable>
        <Animated.View style={{ height: animCountry, opacity: opacityCountry }}>
          {/* <View style={{ height: 200, width: 200, backgroundcolor: theme.colors.textColor }}> */}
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
              ref={countryPickerRef}
              dialCode={false}
            />
          )}
        </Animated.View>
        {/* <ControlledTextInput
          control={control}
          label={'State'}
          name={'state'}
          inputStyle={styles.input}
          errorMessage={errors.state?.message || ''}
          placeholderTextColor={theme.colors.secondary}
          staticHolder={translate(
            messages.enterState.scope,
            messages.enterState.options,
          )}
        /> */}
        <ControlledTextInput
          control={control}
          label={'City'}
          name={'city'}
          inputStyle={styles.input}
          errorMessage={errors.city?.message || ''}
          placeholderTextColor={theme.colors.secondary}
          staticHolder={translate(
            messages.enterCity.scope,
            messages.enterCity.options,
          )}
          showLabel
        />

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit(checkAddress)}>
          <FormattedMessage
            style={{
              fontWeight: '700',
              fontSize: 20,
              color: theme.colors.background,
            }}>
            {translate(
              messages.checkAddress.scope,
              messages.checkAddress.options,
            )}
          </FormattedMessage>
        </TouchableOpacity>
        <FormattedMessage
          style={{
            fontWeight: '500',
            fontSize: 18,
            marginTop: theme.space.s,
          }}>
          {translate(messages.addressType.scope, messages.addressType.options)}
        </FormattedMessage>
        <View style={styles.checkBoxContainer}>
          <TouchableOpacity
            onPress={() => setBillingAddress((perv) => !perv)}
            style={styles.checkbox}>
            <AnimatedCheckbox
              checked={billingAddress}
              highlightColor={theme.colors.attention}
              checkmarkColor={theme.colors.background}
              boxOutlineColor={theme.colors.attention}
            />
          </TouchableOpacity>
          <FormattedMessage style={{ marginHorizontal: 6 }}>
            {translate(messages.home.scope, messages.home.options)}
          </FormattedMessage>
        </View>
        <View style={styles.checkBoxContainer}>
          <TouchableOpacity
            onPress={() => setShipingAddress((perv) => !perv)}
            style={styles.checkbox}>
            <AnimatedCheckbox
              checked={shipingAddress}
              highlightColor={theme.colors.attention}
              checkmarkColor={theme.colors.background}
              boxOutlineColor={theme.colors.attention}
            />
          </TouchableOpacity>
          <FormattedMessage style={{ marginHorizontal: 6 }}>
            {translate(
              messages.customAddress.scope,
              messages.customAddress.options,
            )}
          </FormattedMessage>
        </View>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit(onSubmit)}>
          <FormattedMessage
            style={{
              fontWeight: '700',
              fontSize: 20,
              color: theme.colors.background,
            }}>
            {address.postcode
              ? translate(
                  messages.updateAddress.scope,
                  messages.updateAddress.options,
                )
              : translate(
                  messages.addAddress.scope,
                  messages.addAddress.options,
                )}
          </FormattedMessage>
        </TouchableOpacity>
      </KeyboardAwareScrollView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: 20,
    backgroundColor: theme.colors.background,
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
  input: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.background,
    borderRadius: 10,
    marginVertical: 10,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
    height: 50,
    paddingHorizontal: 20,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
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
export interface IAddAddressComponentProps {
  listAddresses: () => void;
  address?: any;
}
export default AddAddressComponent;
