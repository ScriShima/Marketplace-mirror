import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IAppointmentsList } from 'containers/HistoryContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { format } from 'date-fns';
import messages from 'screens/ExploreScreen/messages';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { IBookingDetailsScreenProps } from 'screens/BookingDetailsScreen';
import FastImage from 'react-native-fast-image';
import { sr } from 'date-fns/locale';

const UpcomingBookings: React.FC<IUpcomingBookingsProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors: historyContainerSelectors } = useHistoryContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const upcomingBookings = useSelector(
    historyContainerSelectors.upcomingAppointments,
  ) as IAppointmentsList;

  const balance = upcomingBookings.map(
    (booking) => booking.items_total.total_balance_used,
  );
  const coupon = upcomingBookings.map(
    (booking) => booking.items_total.total_coupon_used,
  );
  let selectedTotalDiscount = null;

  const currentCouponType = () => {
    if (coupon === 0) {
      if (balance === 0) {
        return undefined;
      } else {
        return 'balance';
      }
    } else {
      return 'coupon';
    }
  };
  const totalUsedValue = () => {
    if (coupon === 0) {
      if (balance === 0) {
        return 0;
      } else {
        return balance;
      }
    } else {
      return coupon;
    }
  };

  const couponType = currentCouponType();
  const usedValue = totalUsedValue();

  return (
    <>
      {upcomingBookings &&
      upcomingBookings.length > 0 &&
      upcomingBookings.every((item) => item.status === 'canceled') ? (
        <></>
      ) : (
        <>
          {(upcomingBookings || []).length > 0 ? (
            <>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <FormattedMessage
                  style={{ padding: theme.space.s, fontWeight: 'bold' }}
                  {...messages.upcomingBookings}></FormattedMessage>
                <TouchableOpacity
                  onPress={() => {
                    dispatch(
                      navigationProviderActions.navigate({
                        screen: SCREENS.BOOKINGS as never,
                      }),
                    );
                  }}>
                  <FormattedMessage
                    style={{
                      padding: theme.space.s,
                      fontWeight: '500',
                      color: theme.colors.grayColor,
                    }}
                    {...messages.viewAll}></FormattedMessage>
                </TouchableOpacity>
              </View>
              <FlatList
                horizontal
                contentContainerStyle={{ paddingVertical: theme.space.s }}
                showsHorizontalScrollIndicator={false}
                data={upcomingBookings.filter(
                  (item) => item.status !== 'canceled',
                )}
                renderItem={({ item: booking }) => {
                  const x = (booking.date_time || '').split(' ');
                  let date =
                    x.length > 0
                      ? new Date(`${x[0]}T${x[1]}.000Z`)
                      : new Date();
                  date = new Date(
                    date.valueOf() + date.getTimezoneOffset() * 60 * 1000,
                  );

                  return (
                    <TouchableOpacity
                      disabled={booking.status === 'canceled'}
                      style={{
                        flexDirection: 'row',
                        padding: theme.space.xs,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: theme.colors.background,
                        marginLeft: theme.space.s,
                        borderRadius: theme.space.s,
                        // maxWidth: (theme.dimensions.width * 2) / 3,
                        ...theme.defaultShadow,
                      }}
                      key={booking.id}
                      onPress={() => {
                        console.log(
                          booking.items_total.total_services_discounts,
                          'SELECTED TOTAL DISCOUNT',
                        );
                        dispatch(
                          navigationProviderActions.navigate({
                            screen: SCREENS.BOOKING_DETAILS_SCREEN as never,
                            params: {
                              booking: {
                                items_total: booking.items_total,
                                id: booking.id,
                                uuid: booking.uuid,
                                location_data: booking.location_data,
                                date_time: booking.date_time,
                                duration: booking.duration,
                                services: [
                                  ...booking.items,
                                  {
                                    price:
                                      booking.items_total.total_coupon_used ===
                                      0
                                        ? booking.items_total
                                            .total_balance_used === 0
                                          ? 0
                                          : booking.items_total
                                              .total_balance_used
                                        : booking.items_total.total_coupon_used,
                                    type:
                                      booking.items_total.total_coupon_used ===
                                      0
                                        ? booking.items_total
                                            .total_balance_used === 0
                                          ? undefined
                                          : 'balance'
                                        : 'coupon',
                                  },
                                ],
                                totalDiscount:
                                  booking.items_total.total_services_discounts,
                                status: booking.status,
                                review: booking.review,
                                staff_data: booking.staff_data,
                                total: booking.items_total.total,
                              },
                            } as unknown as IBookingDetailsScreenProps['route']['params'],
                          }),
                        );
                      }}>
                      {/* title: string;
          duration: string;
          coupon: boolean;
          value: number;
          calculated_service_price: number;
          price: string;
          service_price: string;
          discount_value: string;
          discount_type: string;
          type?: string;
          item?: string; */}
                      <FastImage
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: theme.space.s,
                        }}
                        source={{
                          uri: booking?.location_data?.avatar,
                        }}
                      />
                      <View style={{ paddingLeft: theme.space.s }}>
                        {/* {console.log(
                      booking.items,
                      'BOOKING UPCOMING BOOKINGS---------------------------',
                    )} */}
                        <FormattedMessage
                          style={{
                            fontWeight: '600',
                            fontSize: theme.fontSizes.large,
                            width: theme.dimensions.width / 2,
                          }}>
                          {booking?.items[0]?.title}
                        </FormattedMessage>
                        <FormattedMessage
                          style={{
                            fontWeight: '600',
                            width: theme.dimensions.width / 2,
                          }}>
                          {booking?.location_data?.title}
                        </FormattedMessage>

                        {booking.status === 'canceled' && (
                          <FormattedMessage
                            style={{
                              fontWeight: 'bold',
                              width: theme.dimensions.width / 2,
                            }}
                            {...messages.canceled}></FormattedMessage>
                        )}
                        <FormattedMessage>
                          {format(date, 'eee dd-MM-yyyy hh:mm aa')}
                        </FormattedMessage>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            </>
          ) : (
            <></>
          )}
        </>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IUpcomingBookingsProps {}
export default UpcomingBookings;
