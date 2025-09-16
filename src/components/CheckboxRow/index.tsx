import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  TextStyle,
  Animated,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';

const CheckboxRow: React.FC<ICheckboxRow> = ({
  title,
  value,
  sys,
  onPress,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <TouchableOpacity
      onPress={() => onPress({ title, value: !value, sys })}
      style={styles.container}>
      <View style={styles.checkbox}>
        <AnimatedCheckbox
          checked={value}
          highlightColor={theme.colors.attention}
          checkmarkColor={theme.colors.background}
          boxOutlineColor={theme.colors.attention}
        />
      </View>
      <FormattedMessage customFontFamily="POPPINS_MEDIUM" style={[styles.text]}>
        {title}
      </FormattedMessage>
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  checkbox: {
    width: 50,
    height: 50,
    paddingVertical: theme.space.s,
    // backgroundColor: 'red',
  },
  text: {
    fontSize: theme.fontSizes.medium,
    flex: 1,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.space.s,
  },
}));
export interface ICheckboxRow {
  title: string;
  value: boolean;
  sys: string;
  onPress: ({
    title,
    value,
    sys,
  }: {
    title: string;
    value: boolean;
    sys: string;
  }) => void;
}
export default CheckboxRow;
