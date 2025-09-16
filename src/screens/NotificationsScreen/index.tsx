import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Share,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList } from 'react-native-gesture-handler';
import { loadState } from 'utils/localStorage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { NotificationContainerState } from 'containers/NotificationsContainer/slice/types';
import { getAppointmentFunction } from 'containers/CurrentBooking/slice/saga';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { IAppointment } from 'containers/HistoryContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { IBookingDetailsScreenProps } from 'screens/BookingDetailsScreen';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';

const NotificationsScreen: React.FC<INotificationsScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: notificationsActions, selectors: notificationSelectors } =
    useNotificationContainerSlice();
  const notifications = useSelector(
    notificationSelectors.notifications,
  ) as NotificationContainerState['notifications'];
  const loading = useSelector(
    notificationSelectors.loading,
  ) as NotificationContainerState['loading'];

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const notificationBooking: NotificationBooking = useSelector(
    currentBookingSelectors.currentAppointmentData,
  );

  const loadingBookingSelectors = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];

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

  useEffect(() => {
    dispatch(notificationsActions.getMyNotifications({}));
  }, []);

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
      console.log(services, 'SERVICES');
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

  const handlePressOnNotification = (notification: any) => {
    if (notification.item_type === 'appointment') {
      dispatch(
        currentBookingActions.getAppointment({
          id: notification.booking_id,
        }),
      );
    }
  };
  {
  }
  function RenderItems(item, index) {
    return (
      <TouchableOpacity onPress={() => handlePressOnNotification(item)}>
        <View style={styles.RenderBox}>
          <View style={styles.TitleMainView}>
            <View style={styles.TitleSubView}>
              <FormattedMessage
                style={{ marginHorizontal: theme.space.s, fontWeight: 'bold' }}>
                {item.subject}
              </FormattedMessage>
            </View>
            {item.date_added && (
              <FormattedMessage
                style={{
                  marginHorizontal: theme.space.s,
                  color: theme.colors.grayColor,
                  fontWeight: 'bold',
                }}>
                {item.date_added}
              </FormattedMessage>
            )}
          </View>
          <FormattedMessage
            style={{
              paddingHorizontal: theme.space.xl,
              marginTop: theme.space.xxs,
            }}>
            {item.message}
          </FormattedMessage>
          <View style={styles.HorizontalBar} />
        </View>
      </TouchableOpacity>
    );
  }
  return (
    <SafeAreaView style={styles.safe}>
      {/* <NotificationHeader
        Name={t('NOTI')}
        navigation={() => props.navigation.goBack()}
        icon={true}
      /> */}
      <FlatList
        scrollEnabled
        ListEmptyComponent={
          <>
            {!loading.getMyNotifications && (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginVertical: 100,
                }}>
                <MaterialIcons
                  name="notifications-paused"
                  size={75}
                  color={theme.colors.secondary}
                />
                <FormattedMessage
                  style={{
                    fontWeight: '700',
                    fontSize: theme.fontSizes.medium,
                    textAlign: 'center',
                    width: '60%',
                  }}
                  {...messages.noNotifications}></FormattedMessage>
              </View>
            )}
          </>
        }
        data={notifications}
        keyExtractor={(value, index) => index.toString()}
        renderItem={({ item, index }) => RenderItems(item, index)}
      />

      {loading.getMyNotifications && (
        <ActivityIndicator size={'large'}></ActivityIndicator>
      )}
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  RenderBox: {
    borderBottomcolor: theme.colors.textColor,
    paddingVertical: theme.space.xxs,
  },
  TitleMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.space.s,
  },
  TitleSubView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  HorizontalBar: {
    borderWidth: 0.5,
    borderColor: '#00000050',
    width: '90%',
    alignSelf: 'center',
    marginTop: theme.space.s,
  },
  NewEraMainView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.space.s,
    justifyContent: 'space-between',
    marginVertical: theme.space.xxs,
  },
  img: {
    width: theme.space.s,
    height: theme.space.s,
  },
  text: {
    width: '70%',
    alignSelf: 'center',
    color: theme.colors.grayColor,
  },
  safe: {},
  time: {
    color: theme.colors.grayColor,
  },
  notiImage: { width: '27%', height: theme.space.s, borderRadius: 10 },
}));
export interface INotificationsScreenProps {
  appointment: IAppointment;
  pastBooking?: boolean;
}

interface NotificationBooking {}
export default NotificationsScreen;
