import useTheme from 'hooks/useTheme';
import { closeAlertAction } from 'providers/AlertsProvider/actions';
import React, { memo, useEffect, useRef, useState } from 'react';
import {
  Button,
  StyleSheet,
  Text,
  View,
  TouchableNativeFeedback,
  TouchableOpacity,
  Pressable,
} from 'react-native';
// import {

// } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useDispatch } from 'react-redux';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ActionButton } from '../ActionButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';

export type AlertMessageType =
  | 'success'
  | 'error'
  | 'info'
  | 'warning'
  | 'default'
  | null;

const icons = {
  success: 'checkbox-marked-circle-outline', // success,
  error: 'close-circle-outline', // error,
  info: 'information-variant', // Info,
  warning: 'alert-circle-outline', // warning,
  default: 'alert-octagram', // Info,
};

const ANIMATION_DURATION = 500;

export const AlertMessage: React.FC<IAlertMessageProps> = ({
  id,
  type,
  title,
  message,
  gravity,
  autoHide = true,
  duration = 2000,
  iconType,
}) => {
  const { colors } = useTheme();
  const styles = makeStyles();

  const animation = useSharedValue(0);
  const dispatch = useDispatch();

  const [alertHeight, setAlertHeight] = useState(0);

  useEffect(() => {
    animation.value = 1;

    if (autoHide) {
      setTimeout(() => {
        closeAlert();
      }, duration);
    }
  }, []);

  function closeAlert() {
    animation.value = 0;
    setTimeout(() => {
      dispatch(closeAlertAction({ alertId: id, gravity }));
    }, ANIMATION_DURATION);
  }

  const animationStyle = useAnimatedStyle(() => {
    return {
      height: alertHeight
        ? withTiming(animation.value * alertHeight, {
            duration: ANIMATION_DURATION,
          })
        : undefined,
      opacity: withTiming(
        animation.value,
        {
          duration: ANIMATION_DURATION,
        },
        (finished) => {
          // animation.value = 1;
        },
      ),

      marginVertical: withTiming(animation.value * 4, {
        duration: ANIMATION_DURATION,
      }),
    };
  });

  const theme = useTheme();

  return (
    <Animated.View
      onLayout={(event) => {
        setAlertHeight(event.nativeEvent.layout.height);
      }}
      style={[
        styles.container,
        animationStyle,
        {
          backgroundColor: colors[type || 'contrast'], // success error info warning
        },
      ]}>
      <View style={styles.headerContainer}>
        {iconType !== 'none' && (
          <Icon
            name={icons[iconType || type || 'default']} // Info
            size={25}
            color={colors.background}
            style={styles.icon}
          />
        )}
        {title && <Text style={[styles.title]}>{title}</Text>}
      </View>
      <View
        style={{
          flexShrink: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <Text style={[styles.message]}>{message}</Text>

        <Pressable style={styles.buttoncontainer} onPress={closeAlert}>
          <Text style={[styles.buttontextStyle]}>{'close'}</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    borderRadius: theme.space.xxs,

    marginHorizontal: theme.space.s,
    paddingRight: theme.space.m,
    paddingLeft: theme.space.s,

    paddingVertical: theme.space.m,

    marginVertical: theme.space.xxs,

    elevation: 3,
  },
  headerContainer: { flexDirection: 'row', flex: 1, alignItems: 'center' },
  icon: { color: theme.colors.background },
  title: {
    paddingHorizontal: theme.space.s,
    fontWeight: 'bold',
    color: theme.colors.background,
    flex: 1,
  },
  message: {
    paddingHorizontal: theme.space.s,
    color: theme.colors.background,
    flexShrink: 1,
    maxWidth: 100,
  },

  buttoncontainer: {
    overflow: 'hidden',
    alignItems: 'center',
    flexShrink: 1,
    // backgroundColor: theme.colors.primary,
  },
  buttontextStyle: {
    fontWeight: 'bold',
    color: theme.colors.background,
  },
}));

export interface IAlertMessageProps {
  type?: AlertMessageType;
  iconType?: AlertMessageType | 'none';
  title?: string;
  message?: string;
  id?: string;
  gravity?: 'top' | 'bottom' | 'center';
  autoHide?: boolean;
  duration?: number;
  description?: string;
  /**
   * onShow: () => {},
   * onClose: () => {},
   * onHide: () => {}, // called when Toast hides (if `autoHide` was set to `true`)
   * onPress: () => {},
   * props: {} // any custom props passed to the Toast component
   */
}

export default memo(AlertMessage, (prevProps, nextProps) => {
  return prevProps.id === nextProps.id;
});
