import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { IAppointment } from 'containers/HistoryContainer/slice/types';
import JSONTree from 'react-native-json-tree';
import statusColors from 'theme/statusColors';
import { ColorTypes } from './types';
import ImageSlider from 'components/ImageSlider';
import { FormattedMessage } from 'components/FormattedMessage';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns';
import messages from 'screens/BookingsScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch, useSelector } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { IBookingDetailsScreenProps } from 'screens/BookingDetailsScreen';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';

const AppointmentComponent: React.FC<IAppointmentComponentProps> = ({
  appointment,
  pastBooking,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const currency = useSelector(currencySelectors.currency) as ICurrency;
  const {
    date_time,
    duration,
    items: services,
    items_total,
    location_data,
  } = appointment;

  const x = (date_time || '').split(' ');
  let date = x.length > 0 ? new Date(`${x[0]}T${x[1]}.000Z`) : new Date();
  date = new Date(date.valueOf() + date.getTimezoneOffset() * 60 * 1000);

  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  function goToLocation() {
    dispatch(
      currentBookingActions.setLocation({
        location: appointment.location_data,
      }),
    );
    dispatch(
      navigationProviderActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: {
          location_id: appointment.location_data.id,
          services: appointment.items,
        },
      }),
    );
  }

  const currentCouponType = () => {
    if (appointment.items_total.total_coupon_used === 0) {
      if (appointment.items_total.total_balance_used === 0) {
        return undefined;
      } else {
        return 'balance';
      }
    } else {
      return 'coupon';
    }
  };
  const totalUsedValue = () => {
    if (appointment.items_total.total_coupon_used === 0) {
      if (appointment.items_total.total_balance_used === 0) {
        return 0;
      } else {
        return appointment.items_total.total_balance_used;
      }
    } else {
      return appointment.items_total.total_coupon_used;
    }
  };

  const couponType = currentCouponType();
  const totalDiscount = appointment.items_total.total_services_discounts;
  const usedValue = totalUsedValue();
  const servicesData = [
    ...services,
    {
      // coupon: couponType,
      price: usedValue,
      total_balance_used: appointment.items_total.total_balance_used,
      total_coupon_used: appointment.items_total.total_coupon_used,
      type: couponType,
    },
  ];

  return (
    <>
      {console.log(appointment.id, 'ID--------------------------')}
      {/* <JSONTree hideRoot data={{ appointment }} /> */}
      <TouchableOpacity
        disabled={appointment.status === 'canceled'}
        style={styles.container}
        onPress={() => {
          dispatch(
            navigationProviderActions.navigate({
              screen: SCREENS.BOOKING_DETAILS_SCREEN as never,
              params: {
                booking: {
                  status: appointment.status,
                  pastBooking,
                  id: appointment.id,
                  uuid: appointment.uuid,
                  location_data: appointment.location_data,
                  date_time: date_time,
                  duration: duration,
                  services: servicesData,
                  review: appointment.review,
                  staff_data: appointment.staff_data,
                  total: appointment.items_total.total,
                  totalDiscount,
                  items_total: appointment.items_total,
                },
              } as unknown as IBookingDetailsScreenProps['route']['params'],
            }),
          );
        }}>
        {location_data?.avatar && (
          <ImageSlider
            //maybe need later  disabled={appointment.status === 'canceled'}
            height={theme.dimensions.height * 0.15}
            width={
              theme.dimensions.width - (theme.space.s + theme.space.xs) * 2
            }
            data={[location_data?.avatar || '']}
            autoPlay={false}
            onPress={() => {
              dispatch(
                navigationProviderActions.navigate({
                  screen: SCREENS.BOOKING_DETAILS_SCREEN as never,
                  params: {
                    booking: {
                      status: appointment.status,
                      pastBooking,
                      id: appointment.id,
                      uuid: appointment.uuid,
                      location_data: appointment.location_data,
                      date_time: date_time,
                      duration: duration,
                      services,
                      review: appointment.review,
                      staff_data: appointment.staff_data,
                      items_total: appointment.items_total,
                    },
                  } as unknown as IBookingDetailsScreenProps['route']['params'],
                }),
              );
            }}
          />
        )}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.locationTitle}>
            {location_data?.title}
          </FormattedMessage>
          {appointment.status === 'canceled' ? (
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={styles.locationTitle}
              {...messages.canceled}></FormattedMessage>
          ) : (
            appointment.zoom_meeting && (
              <TouchableOpacity
                onPress={() =>
                  appointment.zoom_meeting &&
                  Linking.openURL(appointment.zoom_meeting)
                }>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={styles.zoomTitle}
                  {...messages.zoomMeeting}></FormattedMessage>
              </TouchableOpacity>
            )
          )}
        </View>
        {/* {appointment.status === 'canceled' && !!appointment.cancellations && (
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={styles.locationTitle}>
            {Array.isArray(appointment.cancellations)
              ? appointment.cancellations.join(', ')
              : appointment.cancellations}
          </FormattedMessage>
        )} */}
        {location_data?.address && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.space.s,
            }}>
            <Feather name="map-pin" color={theme.colors.primary} size={20} />
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                flex: 1,
                paddingHorizontal: theme.space.xs,
                color: theme.colors.grayColor,
              }}>
              {location_data?.address}
            </FormattedMessage>
          </View>
        )}
        <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: theme.space.s,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 5 }}>
            <Ionicons
              name="calendar-outline"
              color={theme.colors.primary}
              size={20}
            />
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                paddingHorizontal: theme.space.xs,
              }}>
              {format(date, 'dd-MM-yyyy')}
            </FormattedMessage>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 4 }}>
            <MaterialIcons
              name="access-time"
              color={theme.colors.primary}
              size={23}
            />
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                paddingHorizontal: theme.space.xxs,
              }}>
              {format(date, 'hh:mm aa')}
            </FormattedMessage>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: `${theme.colors.primary}30`,
              borderRadius: theme.space.s,
              padding: theme.space.xs,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={{
                paddingHorizontal: theme.space.xxs,
              }}>
              {duration} min
            </FormattedMessage>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingTop: theme.space.xs,
          }}>
          <FormattedMessage
            customFontFamily="POPPINS_SEMI_BOLD"
            {...(services.length === 1
              ? messages.service
              : messages.totalServices)}
            style={{
              paddingLeft: theme.space.s,
              marginRight: theme.space.s,
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              flex: 1,
            }}>
            {services.length === 1 ? (
              <FormattedMessage>{services[0].title}</FormattedMessage>
            ) : (
              <View
                style={{
                  backgroundColor: `${theme.colors.primary}30`,
                  borderRadius: 50,
                }}>
                <FormattedMessage
                  style={{
                    padding: theme.space.xs,
                    paddingHorizontal: theme.space.m,
                    color: theme.colors.primary,
                    fontWeight: 'bold',
                  }}>
                  {services.length}
                </FormattedMessage>
              </View>
            )}
            {!!items_total?.total_services_discounts && (
              <View
                style={{ flexDirection: 'row', marginRight: theme.space.s }}>
                <FormattedMessage
                  customFontFamily="POPPINS_SEMI_BOLD"
                  style={{
                    color: theme.colors.success,
                    paddingVertical: theme.space.xs,
                  }}>
                  {currency.prefix}
                  {Math.abs(items_total.total_services_discounts)}
                </FormattedMessage>
              </View>
            )}
          </View>

          <TouchableOpacity onPress={goToLocation}>
            <FormattedMessage
              customFontFamily="POPPINS_SEMI_BOLD"
              {...messages.bookAgain}
              style={{
                color: theme.colors.attention,
                paddingHorizontal: theme.space.s,
              }}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.space.s,
    margin: theme.space.xs,
    paddingBottom: theme.space.s,
    ...theme.defaultShadow,
  },
  locationTitle: {
    fontSize: theme.fontSizes.medium,
    paddingHorizontal: theme.space.s,
    paddingTop: theme.space.xs,
  },
  zoomTitle: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.info,
    paddingHorizontal: theme.space.s,
    paddingTop: theme.space.xs,
  },
}));
export interface IAppointmentComponentProps {
  appointment: IAppointment;
  pastBooking?: boolean;
}
export default AppointmentComponent;
