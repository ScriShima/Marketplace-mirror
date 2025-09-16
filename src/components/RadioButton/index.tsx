import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const RadioButton: React.FC<IRadioButtonProps> = ({
  selected,
  color,
  size,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View
      style={[
        {
          height: size,
          width: size,
          borderRadius: size / 2,
          borderWidth: 2,
          borderColor: color || theme.colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
        },
      ]}>
      {selected ? (
        <View
          style={{
            height: size / 2,
            width: size / 2,
            borderRadius: size / 4,
            backgroundColor: color || theme.colors.primary,
          }}
        />
      ) : null}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IRadioButtonProps {
  selected: boolean;
  style?: any;
  color?: string;
  size: number;
}
export default RadioButton;
