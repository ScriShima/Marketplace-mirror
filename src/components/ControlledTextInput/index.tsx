/**
 *
 * ControlledTextInput
 *
 */

import React, { useRef, useEffect, useState } from 'react';
import {
  Text,
  TextInput,
  TextInputProps,
  StyleProp,
  TextStyle,
  View,
  TouchableOpacity,
} from 'react-native';
import { Control, Controller, FieldValues } from 'react-hook-form';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import PhoneCodePicker from 'components/PhoneCodePicker';
import Feather from 'react-native-vector-icons/Feather';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';

const ControlledTextInput: React.FC<IControlledTextInputProps> = (props) => {
  const {
    control,
    errorMessage,
    name,
    label,
    defaultValue,
    staticHolder,
    inputStyle,
    showLabel,
    placeHolder = '',
    alwaysFocused = false,
    phone,
    setCountryCode,
    disabledButton,
    countryCode,
    ...inputProps
  } = props;
  const theme = useTheme();
  const styles = makeStyles();
  const textIn = useRef(null); //declare ref
  const [phoneCodeModalVisible, setPhoneCodeModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(
    '+' + (countryCode || '44'),
  );
  useEffect(() => {
    if (alwaysFocused) {
      (
        textIn.current || { setNativeProps: (selection: any) => {} }
      ).setNativeProps({
        selection: { start: 0, end: 0 },
      });
    }
  });

  return (
    <>
      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange, onBlur, value } }) => (
          <TouchableOpacity
            disabled={disabledButton}
            onPress={() => textIn?.current?.focus()}
            style={[
              inputStyle,
              { alignItems: 'center', justifyContent: 'space-between' },
            ]}>
            {phone && (
              <>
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
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: 50,
                      backgroundColor: 'rgba(128, 128, 128, 0.1)',
                      borderRadius: theme.space.s,
                    }}>
                    <FormattedMessage>{selectedCountry}</FormattedMessage>
                  </View>
                  <PhoneCodePicker
                    visible={phoneCodeModalVisible}
                    onDismiss={() => setPhoneCodeModalVisible(false)}
                    onChooseCountry={(country) => {
                      setSelectedCountry(country);
                      setCountryCode && setCountryCode(country);
                    }}
                  />
                </TouchableOpacity>
                <View style={styles.separator} />
              </>
            )}
            {showLabel && <Text style={styles.title}>{label}</Text>}
            <TextInput
              ref={textIn}
              style={[{ width: '100%', color: theme.colors.textColor }]}
              autoCapitalize="none"
              {...inputProps}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder={staticHolder}
            />
          </TouchableOpacity>
        )}
      />

      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  input: {
    padding: theme.space.s,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    color: theme.colors.text?.primary,
    fontSize: theme.fontSizes.small,
    letterSpacing: 0.3,
  },
  title: {
    paddingRight: theme.space.s,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    textAlignVertical: 'center',
    color: theme.colors.textColor,
  },
  error: {
    alignSelf: 'flex-start',
    marginVertical: theme.space.xxs,
    color: 'red',
  },
  separator: {
    width: 1,
    height: 40,
    backgroundColor: '#aaa',
    marginHorizontal: theme.space.s,
  },
}));

export interface IControlledTextInputProps extends TextInputProps {
  control: Control<FieldValues> | undefined;
  errorMessage: string;
  name: string;
  label: string;
  staticHolder: string;
  showLabel?: boolean;
  inputStyle?: StyleProp<TextStyle>;
  placeHolder?: string;
  alwaysFocused?: boolean;
  phone?: boolean;
  disabledButton?: boolean;
  setCountryCode?: (text: string) => void;
  countryCode?: string;
}
export default ControlledTextInput;
