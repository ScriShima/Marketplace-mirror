import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Animated,
  Easing,
  StyleSheet,
  Pressable,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSizes } from 'theme';
import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import messages from 'screens/SettingsScreen/messages';

export default function ActionPopUp({ visible, onClose, deleteProfile }: any) {
  const scale = useRef(new Animated.Value(0)).current;
  const theme = useTheme();
  const styles = makeStyles(theme);

  useEffect(() => {
    if (visible) {
      Animated.timing(scale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 200,
        easing: Easing.linear,
      }).start();
    } else {
      Animated.timing(scale, {
        toValue: 0,
        useNativeDriver: true,
        duration: 200,
        easing: Easing.linear,
      }).start();
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible}>
      <SafeAreaProvider
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {visible && <View style={styles.overlay}></View>}
        <Animated.View
          style={[
            styles.popup,
            {
              transform: [{ scale }],
              opacity: scale.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
              }),
            },
          ]}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>
              {translate(
                messages.popUpHeader.scope,
                messages.popUpHeader.options,
              )}
            </Text>
          </View>
          <View style={styles.messageView}>
            <Text style={styles.messageText}>
              {translate(
                messages.popUpMessage.scope,
                messages.popUpMessage.options,
              )}
            </Text>
          </View>
          <View style={styles.rowViewButtons}>
            <Pressable
              onPress={() => {
                deleteProfile();
                onClose();
              }}>
              <Text style={styles.text}>
                {' '}
                {translate(
                  messages.popUpDelete.scope,
                  messages.popUpDelete.options,
                )}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                onClose();
              }}>
              <Text style={styles.text}>
                {translate(
                  messages.popUpCancel.scope,
                  messages.popUpCancel.options,
                )}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </SafeAreaProvider>
    </Modal>
  );
}

const makeStyles = (theme: any) =>
  StyleSheet.create({
    popup: {
      width: 350,
      height: 250,
      justifyContent: 'space-between',
      backgroundColor: theme.colors.background,
      borderRadius: 10,
      position: 'absolute',
    },
    overlay: {
      flex: 1,
      width: '100%',
      height: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    rowViewButtons: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      paddingVertical: 10,
      paddingHorizontal: 10,
    },
    text: {
      color: theme.colors.text.primary,
      fontSize: theme.fontSizes.h2.md,
      fontWeight: 'bold',
    },
    messageView: {
      width: '100%',
      alignItems: 'center',
    },
    headerView: {
      width: '100%',
      paddingVertical: 10,
      paddingHorizontal: 10,
      backgroundColor: theme.colors.primary,
      borderTopStartRadius: 10,
      borderTopEndRadius: 10,
    },
    headerText: {
      fontSize: theme.fontSizes.h1.lg,
      fontWeight: 'bold',
      color: theme.colors.text.primary,
    },
    messageText: {
      fontSize: theme.fontSizes.h3.sm,
      color: theme.colors.textColor,
    },
  });
