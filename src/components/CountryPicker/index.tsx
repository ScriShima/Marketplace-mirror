import React, {
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { Animated, Easing, Platform, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import countries from '../../assets/country-by-flag.json';
import useTheme from 'hooks/useTheme';
import { FormattedMessage } from 'components/FormattedMessage';
import getCountryEmoji from 'common/getCountryEmoji';

const CountryPicker = forwardRef<ICountryPickerRef, ICountryPickerProps>(
  (
    {
      dialCode,
      selectedCountry,
      setSelectedCountry,
      setSelectedCountryFlag,
      setValue,
    },
    ref,
  ) => {
    const theme = useTheme();
    const [countryOpened, setCountryOpened] = useState(false);
    const animCountry = useRef(new Animated.Value(0)).current;
    const opacityCountry = animCountry.interpolate({
      inputRange: [0, 200],
      outputRange: [0, 1],
    });

    function toggleCountry() {
      if (!countryOpened) openingCountry.start();
      else closingCountry.start();
      setCountryOpened(!countryOpened);
    }

    useImperativeHandle(ref, () => ({
      toggleCountry,
    }));

    const closingCountry = Animated.timing(animCountry, {
      toValue: 0,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    });

    const openingCountry = Animated.timing(animCountry, {
      toValue: Platform.OS === 'ios' ? 220 : 50,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    });

    return (
      <Animated.View style={{ height: animCountry, opacity: opacityCountry }}>
        <Picker
          selectedValue={selectedCountry}
          onValueChange={(itemValue) => {
            setSelectedCountry(itemValue);
            setSelectedCountryFlag?.(getCountryEmoji(itemValue.slice(1)));
            setValue?.('country_code', itemValue);
          }}>
          {countries.map((item, key) => (
            <Picker.Item
              color={theme.colors.textColor}
              key={key}
              label={`${item.emoji}  ${item.country}`}
              value={!dialCode ? `${item.country}` : `${item.dial_code}`}
            />
          ))}
        </Picker>
      </Animated.View>
    );
  },
);
export interface ICountryPickerRef {
  toggleCountry: () => void;
}
export interface ICountryPickerProps {
  dialCode: boolean;
  selectedCountry: string;
  setSelectedCountry: (value: string) => void;
  setSelectedCountryFlag?: (value: string) => void;
  setValue?: (key: string, value: any) => void;
}

export default CountryPicker;
