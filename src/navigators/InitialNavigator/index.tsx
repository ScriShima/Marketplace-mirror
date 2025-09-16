import React, { useEffect } from 'react';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';

import { DefaultStackNavigator } from 'navigators/DefaultStackNavigator';
import { navigationRef } from 'utils/rootNavigation';
import { ActivityIndicator, Linking } from 'react-native';
import { NAVIGATORS, SCREENS } from 'navigators/constants';
import { ICONS_BASE_URL } from 'utils';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';

export const appScheme = 'ooot';

const makeAppPrefix = (scheme: string) => `${scheme}://`;

const appPrefix = makeAppPrefix(appScheme);
const httpsPrefix = ICONS_BASE_URL;

const prefixes = [...new Set([appPrefix, httpsPrefix])];

const subscribe: LinkingOptions<any>['subscribe'] = (listener) => {
  const onReceiveURL = ({ url }: { url: string }) => {
    listener(url);
  };

  // Listen to incoming links from deep linking
  const linkingSubscription = Linking.addEventListener('url', onReceiveURL);

  return () => {
    // Clean up the event listeners
    linkingSubscription.remove();
  };
};

const config = {
  screens: {
    [SCREENS.BOOKING_DETAILS_SCREEN]: { path: 'appoint/:booking_id' },
    [SCREENS.LOCATION_DETAILS]: { path: 'location/:location_id' },
    [NAVIGATORS.MENU]: {
      screens: {
        [SCREENS.ACCOUNT]: { path: 'ref/:referral_code' },
        [SCREENS.EXPLORE]: '*',
      },
    },
  },
};

export const linking: LinkingOptions<any> = {
  prefixes,
  config,
  subscribe,
};

export const isAppLink = (link: string) => {
  for (let i = 0; i < linking.prefixes.length; i += 1) {
    const prefix = linking.prefixes[i];
    console.log(
      prefix,
      'PREFIX LINK ------------------------------------------',
    );
    console.log(
      link.indexOf(prefix) === 0,
      'LINK INDEXOF --------------------------------------',
    );
    if (link.indexOf(prefix) === 0) return true;
  }
  return false;
};

const InitialNavigator = ({ initialRouteName }: any) => {
  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      fallback={<ActivityIndicator color="blue" size="large" />}>
      <DefaultStackNavigator initialRouteName={initialRouteName} />
    </NavigationContainer>
  );
};

export default InitialNavigator;
