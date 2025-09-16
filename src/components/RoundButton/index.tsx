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

const RoundButton: React.FC<IRoundButton> = ({
  text,
  Icon,
  style,
  textStyle,
  onPress,
  borders = true,
  size = 50,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        borders && { borderWidth: 1, width: size, height: size },
        style,
      ]}>
      {Icon && Icon}
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.xs,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
}));
export interface IRoundButton {
  text?: string;
  onPress?: () => void;
  Icon?: any;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  borders?: boolean;
  size?: number;
}
export default RoundButton;
