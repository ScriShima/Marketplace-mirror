import useTheme from 'hooks/useTheme';
import React from 'react';
import {
  Text,
  TouchableNativeFeedbackProps,
  View,
  TouchableOpacity,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  ImageSourcePropType,
  TextStyle,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { makeStyleSheet } from 'utils/makeStyleSheet';

export interface IActionButtonProps extends TouchableNativeFeedbackProps {
  textStyle?: StyleProp<TextStyle>;
  title?: string;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: StyleProp<ViewStyle>;
  source?: ImageSourcePropType;
  children?: any;
  fontSize?: number;
}

const ActionButton: React.FC<IActionButtonProps> = ({
  onPress,
  textStyle,
  title,
  disabled = false,
  loading = false,
  source,
  buttonStyle,
  children,
  fontSize,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View
      style={[
        styles.container,
        disabled && styles.containerDisabled,
        buttonStyle,
      ]}>
      {loading ? (
        <TouchableOpacity
          disabled={disabled}
          style={{ padding: theme.space.xs, minWidth: 110 }}>
          <ActivityIndicator color={theme.colors.background} size={'small'} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={{
            padding: theme.space.xs,
            minWidth: title ? 110 : 0,
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
          {source && (
            <FastImage
              style={{ width: 50, height: 50 }}
              resizeMode={'contain'}
              source={source}
            />
          )}

          {title && (
            <Text style={[styles.textStyle, textStyle, { fontSize: fontSize }]}>
              {title}
            </Text>
          )}
          {children}
        </TouchableOpacity>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    borderRadius: theme.space.xxs,
    overflow: 'hidden',
    backgroundColor: theme.colors.attention,
    justifyContent: 'center',
  },
  containerDisabled: {
    backgroundColor: theme.colors.grayColor,
  },
  textStyle: {
    textAlign: 'center',
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontWeight: 'bold',
    color: theme.colors.background,
  },
}));

export { ActionButton };
