import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  TextStyle,
  Animated,
  Pressable,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const RowButton: React.FC<IRowButton> = ({
  text,
  Icon,
  rightArrow,
  rightText,
  style,
  borders,
  buttonStyle,
  textStyle,
  onPress,
  rotate,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <Pressable onPress={onPress} style={style}>
      {borders && <View style={styles.border}></View>}
      <View style={[styles.button, buttonStyle]}>
        <View style={styles.button}>
          {Icon && Icon}
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={[styles.text, textStyle]}>
            {text}
          </FormattedMessage>
        </View>
        {(rightArrow || rightText) && (
          <View style={styles.button}>
            {rightText && (
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[styles.text, styles.rightText]}>
                {rightText}
              </FormattedMessage>
            )}
            {rightArrow && (
              <Animated.View
                style={rotate && { transform: [{ rotate: rotate }] }}>
                <MaterialIcons
                  name="arrow-forward-ios"
                  color={theme.colors.grayColor}
                  size={17}
                />
              </Animated.View>
            )}
          </View>
        )}
      </View>
      {borders && <View style={styles.border}></View>}
    </Pressable>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.s,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: theme.fontSizes.medium,
    marginLeft: theme.space.xs,
  },
  rightText: { color: theme.colors.grayColor, marginRight: 10 },
  border: {
    height: 1,
    width: '100%',
    backgroundColor: theme.colors.grayColor,
  },
}));
export interface IRowButton {
  text: string;
  onPress?: () => void;
  rightText?: string;
  rightArrow?: boolean;
  borders?: boolean;
  image?: { uri: string } | number;
  Icon?: any;
  style?: StyleProp<ViewStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  rotate?: any;
}
export default RowButton;
