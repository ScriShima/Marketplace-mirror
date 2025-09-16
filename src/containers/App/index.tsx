import React, { useEffect, useState } from 'react';
import InitialNavigator from 'navigators/InitialNavigator';
import AuthHelperContainer from 'containers/AuthHelper';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { ActivityIndicator, Linking, Platform, View } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { loadState, saveState } from 'utils/localStorage';
import {
  initStripe,
  StripeProvider,
  Token,
  useStripe,
} from '@stripe/stripe-react-native';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'navigators/messages';
import useTheme from 'hooks/useTheme';
import { Mixpanel } from 'mixpanel-react-native';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { IServicesSectionsList } from 'containers/ServicesContainer/slice/types';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Onboarding from 'screens/Onboarding';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { PermissionsAndroid } from 'react-native';
import { firebase } from 'FireBase/firebase';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { Notifications } from 'react-native-notifications';
import { SCREENS } from 'navigators/constants';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';
import { IBookingDetailsScreenProps } from 'screens/BookingDetailsScreen';
import { useNavigation } from '@react-navigation/native';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

export const mixpanel = new Mixpanel('25d220e61103ea1a96415b2d0682667a', true);
mixpanel.init();

PushNotification.configure({
  onRegister: function (token: any) {},
  onNotification: function (notification: any) {
    notification.finish(PushNotificationIOS.FetchResult.NoData);
  },
  onAction: function (notification: any) {},
  onRegistrationError: function (err: any) {
    console.error(err.message, err);
  },
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },
  popInitialNotification: true,
  requestPermissions: true,
});

const App: React.FC<IAppProps> = ({ showOnboarding }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const [isOnBoardingShown, setIsOnBoardingShown] = useState(false);
  const { actions: currencyContainerActions } = useCurrencyContainerSlice();
  const { actions: historyActions } = useHistoryContainerSlice();

  const { actions: paymentContainerActions } = usePaymentContainerSlice();
  const { actions: notificationsActions, selectors } =
    useNotificationContainerSlice();
  const { selectors: paymentContainerSelectors } = usePaymentContainerSlice();
  const notifications = useSelector(selectors.notifications) as Notification[];
  const notificationToken = useSelector(selectors.notificationToken) as string;
  const { actions: navigationActions, selectors: navigationSelectors } =
    useNavigationProviderSlice();

  const { actions, selectors: authHelperSelector } = useAuthHelperSlice();
  const token = useSelector(authHelperSelector?.token);

  const stripePublicKey = useSelector(
    paymentContainerSelectors.stripeApiKey,
  ) as PaymentContainerState['stripeApiKey'];
  const loading = useSelector(
    paymentContainerSelectors.loading,
  ) as PaymentContainerState['loading'];

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const loadingBookingSelectors = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];

  const notificationBooking: NotificationBooking = useSelector(
    currentBookingSelectors.currentAppointmentData,
  );

  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const currentCouponType = () => {
    if (notificationBooking.items_total.total_coupon_used === 0) {
      if (notificationBooking.items_total.total_balance_used === 0) {
        return undefined;
      } else {
        return 'balance';
      }
    } else {
      return 'coupon';
    }
  };
  const totalUsedValue = () => {
    if (notificationBooking.items_total.total_coupon_used === 0) {
      if (notificationBooking.items_total.total_balance_used === 0) {
        return 0;
      } else {
        return notificationBooking.items_total.total_balance_used;
      }
    } else {
      return notificationBooking.items_total.total_coupon_used;
    }
  };

  const [initialRouteName, setInitialRouteName] = useState(SCREENS.EXPLORE);

  async function registerToken() {
    await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    console.log(token, 'FCM TOKEN');
    dispatch(notificationsActions.addNotificationToken({ token }));
  }

  function redirectToScreenFromNotification(
    notification: any,
    howOpen: string,
  ) {
    if (notification.item_type === 'appointment') {
      dispatch(
        currentBookingActions.getAppointment({
          id: notification.item_id,
        }),
      );
    }
    if (notification.item_type === 'special_offer') {
      console.log(howOpen, 'HOW OPEN');
      if (howOpen === 'QuiteState') {
        dispatch(
          navigationProviderActions.navigate({
            screen: SCREENS.OFFERS as never,
          }),
        );
      } else {
        console.log('TRUE OPEN OFFERS SCREEN');
        setInitialRouteName(SCREENS.OFFERS);
      }
    }
  }

  useEffect(() => {
    if (
      loadingBookingSelectors.currentAppointmentData === false &&
      notificationBooking
    ) {
      const usedValue = totalUsedValue();
      const couponType = currentCouponType();
      const services = [
        ...notificationBooking.items,
        {
          price: usedValue,
          total_balance_used:
            notificationBooking.items_total.total_balance_used,
          total_coupon_used: notificationBooking.items_total.total_coupon_used,
          type: couponType,
        },
      ];
      if (services) {
        dispatch(
          navigationProviderActions.navigate({
            screen: SCREENS.BOOKING_DETAILS_SCREEN as never,
            params: {
              booking: {
                status: notificationBooking.status,
                id: notificationBooking.id,
                uuid: notificationBooking.uuid,
                location_data: notificationBooking.location_data,
                date_time: notificationBooking.date_time,
                duration: notificationBooking.duration,
                services,
                review: notificationBooking.review,
                staff_data: notificationBooking.staff_data,
                total: notificationBooking.items_total.total,
                totalDiscount:
                  notificationBooking.items_total.total_services_discounts,
                items_total: notificationBooking.items_total,
              },
            } as unknown as IBookingDetailsScreenProps['route']['params'],
          }),
        );

        dispatch(currentBookingActions.cleanAppointment());
      }
    }
  }, [loadingBookingSelectors.currentAppointmentData]);

  useEffect(() => {
    registerToken();

    function unsubscribe() {
      Notifications.events().registerNotificationOpened(
        (notification, completion) => {
          completion();
        },
      );
      messaging().setBackgroundMessageHandler(async (remoteMessage) => {
        if (!remoteMessage.data || !remoteMessage.notification) return;
        if (remoteMessage.data.clear) {
          await saveState('notifications', []);
          return;
        }
        const imageUrl = remoteMessage.data.image;
        const notification = {
          title: remoteMessage.notification.title || '',
          text: remoteMessage.notification.body || '',
          data: remoteMessage.data,
          imageUrl: imageUrl,
        };

        const notificationsState = await loadState('notifications');
        await saveState('notifications', [
          ...(notificationsState || []),
          notification,
        ]);

        dispatch(
          notificationsActions.addNotifications({
            notification,
          }),
        );
      });
      messaging().onMessage(async (remoteMessage: any) => {
        if (remoteMessage.data.clear) {
          await saveState('notifications', []);
          return;
        }
        const imageUrl = remoteMessage.data.image;
        const notification = {
          title: remoteMessage.notification.title,
          text: remoteMessage.notification.body,
          data: remoteMessage.data,
          imageUrl: imageUrl,
        };
        const notificationsState = await loadState('notifications');
        await saveState('notifications', [
          ...(notificationsState || []),
          notification,
        ]);

        dispatch(
          notificationsActions.addNotifications({
            notification,
          }),
        );
      });
    }
    unsubscribe();

    return unsubscribe;
  }, []);

  useEffect(() => {
    messaging().onNotificationOpenedApp((remoteMessage: any) => {
      if (remoteMessage) {
        console.log(remoteMessage, 'REMOTE MESSAGE opened app');
        redirectToScreenFromNotification(remoteMessage.data, 'QuiteState');
      }
    });

    messaging()
      .getInitialNotification()
      .then((remoteMessage: any) => {
        if (remoteMessage) {
          console.log(remoteMessage, 'REMOTE MESSAGE inital notification');
          redirectToScreenFromNotification(
            remoteMessage.data,
            'BackgroundState',
          );
        }
      });
  }, []);

  const currentScreen = useSelector(
    navigationSelectors.currentScreen,
  ) as string;

  const screenPassedParams = useSelector(
    navigationSelectors.passedParams,
  ) as any;
  let stripePromise: any;

  const {
    actions: ServicesContainerAcions,
    selectors: ServicesContainerSelectors,
  } = useServicesContainerSlice();

  const servicesSections = useSelector(
    ServicesContainerSelectors.servicesSections,
  ) as IServicesSectionsList;

  const serviceCategories = useSelector(
    ServicesContainerSelectors.servicesCategories,
  );

  useEffect(() => {
    if (serviceCategories?.length) return;
    const ids = servicesSections?.map((item) => item.id);
    if (ids?.length)
      dispatch(
        ServicesContainerAcions.getServicesCategories({
          section_id: servicesSections?.map((item) => item.id),
        }),
      );
  }, [servicesSections]);

  useEffect(() => {
    dispatch(currencyContainerActions.getCurrency({}));

    dispatch(ServicesContainerAcions.getServicesSections({}));

    dispatch(historyActions.getTheme({}));
    dispatch(historyActions.getUpcomingAppointments({ limit: 10, page: 0 }));
    dispatch(historyActions.getPastAppointments({ limit: 10, page: 0 }));
  }, []);

  useEffect(() => {
    if (!stripePublicKey && !loading.stripeApiKey) {
      dispatch(paymentContainerActions.getStipeApiKey({}));
    }
  }, [loading.stripeApiKey]);

  useEffect(() => {
    token === null ? setIsOnBoardingShown(true) : setIsOnBoardingShown(false);
  }, [token]);

  useEffect(() => {
    if (!!currentScreen) {
      mixpanel.track(`navigation`, {
        navigationScreen: currentScreen,
        passedParams: screenPassedParams,
      });
      mixpanel.timeEvent('navigation');
    }
  }, [currentScreen]);

  return (
    <>
      {console.log(!isOnBoardingShown, 'IS on boarding show')}
      {isOnBoardingShown ? (
        <Onboarding
          onDone={() => {
            setIsOnBoardingShown(false);
          }}
        />
      ) : (
        // ) : !!stripePublicKey ? (
        <StripeProvider
          key={stripePublicKey}
          publishableKey={stripePublicKey}
          merchantIdentifier="merchant.com.ooot.marketplace">
          <AuthHelperContainer />
          <InitialNavigator initialRouteName={initialRouteName} />
        </StripeProvider>
      )}
    </>

    // ) : (
    //   <View
    //     style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //     <ActivityIndicator size={'large'}></ActivityIndicator>
    //     <FormattedMessage
    //       customFontFamily="POPPINS_MEDIUM"
    //       style={{
    //         marginTop: theme.space.s,
    //         fontSize: theme.fontSizes.large,
    //       }}
    //       {...messages.loadingApp}></FormattedMessage>
    //   </View>
    // )}
  );
};

interface NotificationBooking {}
export interface IAppProps {
  showOnboarding: boolean;
}
export { App };
