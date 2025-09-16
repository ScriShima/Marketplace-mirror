import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { LanguageProvider } from 'providers/LanguageProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-get-random-values';
import ThemeProvider from 'providers/ThemeProvider';
import AlertsProvider from 'providers/AlertsProvider';
import { Provider as PaperProvider } from 'react-native-paper';
import { App } from 'containers/App';
import configureStore from './src/configureStore';
import { NavigationProvider } from 'providers/NavigationProvider';
// import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import { Linking, LogBox, PermissionsAndroid, Platform } from 'react-native';
import { Alert } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import firebase from '@react-native-firebase/app';
import { SplashScreenProvider } from 'providers/SplashScreenProvider';
import { Settings } from 'react-native-fbsdk-next';

import AsyncStorage from '@react-native-async-storage/async-storage';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { loadState, saveState } from 'utils/localStorage';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { PERMISSIONS, check, RESULTS, request } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';

Settings.setAppID('875815812891296');
Settings.initializeSDK();

export type IAppProps = {};

const initialState = {};
export const store = configureStore(initialState);

export const app: React.FC<IAppProps> = () => {
  let firstTime = false;

  const requestNotificationsPermission = async () => {
    const apiLevel = DeviceInfo.getSystemVersion();
    if (apiLevel > '10') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('You can use the Notifications');
        } else {
          console.log('Notifications permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      const permission = PERMISSIONS.ANDROID.POST_NOTIFICATIONS;

      try {
        const result = await check(permission);

        if (result === RESULTS.DENIED) {
          const requestResult = await request(permission);

          if (requestResult === RESULTS.GRANTED) {
            console.log('Permission granted');
          }
        } else if (result === RESULTS.GRANTED) {
          console.log('Permission has already been received');
        }
      } catch (error) {
        console.log('Error:', error);
      }
    }
  };

  useEffect(() => {
    async function checkFirstTime() {
      firstTime = !!(await AsyncStorage.getItem('@firstTime'));
      if (!firstTime) await AsyncStorage.setItem('@firstTime', 'true');
    }
    requestNotificationsPermission();
    checkFirstTime();
  }, []);

  // const navigationRef = React.useRef();
  return (
    <SplashScreenProvider isAppReady={!!store}>
      <SafeAreaProvider>
        <Provider store={store}>
          <ThemeProvider>
            <PaperProvider>
              <LanguageProvider>
                <AlertsProvider>
                  <NavigationProvider>
                    <App showOnboarding={!firstTime} />
                  </NavigationProvider>
                </AlertsProvider>
              </LanguageProvider>
            </PaperProvider>
          </ThemeProvider>
        </Provider>
      </SafeAreaProvider>
    </SplashScreenProvider>
  );
};

export default app;
