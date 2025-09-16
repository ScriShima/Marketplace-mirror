import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
  Linking,
  PermissionsAndroid,
  Animated,
  Share,
  SafeAreaView,
  Image,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import JSONTree from 'react-native-json-tree';

import { FormattedMessage } from 'components/FormattedMessage';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { format } from 'date-fns';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import messages from './messages';
import ServiceComponent from './ServiceComponent';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import Foundation from 'react-native-vector-icons/Foundation';
import RNCalendarEvents from 'react-native-calendar-events';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';

import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import DatePickerModelizer from 'screens/LocationsSearchScreen/components/DatePickerModelizer';
import { Modalize } from 'react-native-modalize';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import LeaveReviewComponent from './LeaveReviewComponent';
import { ActionButton } from 'components/ActionButton';
import { Rating } from 'react-native-ratings';
import StarBlock from 'components/RatingBlock';
import { CurrentBookingState } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import { mixpanel } from 'containers/App';
import { useIsMount } from '../../hooks/useIsMount';
import { useMixpanel } from 'hooks/useMixpanel';
import moment from 'moment';

const BookingDetailsScreen: React.FC<IBookingDetailsScreenProps> = ({
  route: {
    params: { booking, booking_id },
  },
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const dateSelectModelizeRef = useRef<Modalize>(null);
  const isMount = useIsMount();

  const { selectors: authHelperSelectors } = useAuthHelperSlice();
  const guestToken = useSelector(authHelperSelectors.guestToken) as string;

  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as ICurrency;
  const { actions: navigationActions } = useNavigationProviderSlice();

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { actions: currentBookingHelperActions } =
    useCurrentBookingHelperSlice();
  const loadingBookingSelectors = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];
  const errorsBookingSelectors = useSelector(
    currentBookingSelectors.error,
  ) as CurrentBookingState['error'];
  const currentAppointmentData = useSelector(
    currentBookingSelectors.currentAppointmentData,
  ) as ICurrency;

  useMixpanel({
    loading: loadingBookingSelectors.cancelBooking,
    error: errorsBookingSelectors.cancelBooking,
    mixpanelErrorFunction: () =>
      mixpanel.trackWithGroups(
        'cancelBooking',
        { canceled: false, error: errorsBookingSelectors.cancelBooking },
        { doBooking: 'cancelBookingError' },
      ),
    mixpanelSuccesFunction: () =>
      mixpanel.trackWithGroups(
        'cancelBooking',
        { canceled: true },
        { doBooking: 'cancelBookingSuccess' },
      ),
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [startTime, setStartTime] = useState('');

  let lastlyAddedReviews = useSelector(
    currentBookingSelectors.lastlyAddedReview,
  ) as CurrentBookingState['lastlyAddedReview'];

  let lastlyAddedReview: {
    reviewText: string;
    currentRating: string;
    booking_id: number;
  } | null =
    lastlyAddedReviews.find((item) => item.booking_id === booking.id) || null;

  function onAddCalendarSuccess() {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }

  function rescheduleAppointment() {
    const newDate = moment(booking.date_time).format(
      'YYYY-MM-DDTHH:mm:ss.SSSZ',
    );
    if (!booking.services?.map((item) => item.id).length) {
      dispatch(currentBookingHelperActions.SetBookingAvailabilityBookedAny({}));
    } else
      dispatch(
        currentBookingHelperActions.getBookingAvailabilityBooked({
          date: newDate,
          location_id: booking.location_data.id,
          services: booking.services
            ?.map((item) => item.id || null)
            .filter((id) => id !== null),
        }),
      );
    dateSelectModelizeRef.current?.open();
  }

  async function addToCalendar() {
    let startDate = new Date(booking.date_time.split(' ').join('T'));
    // this is not right now, it was right before. CEO wants it to be his time but its actually his here.
    // we need to make some date provider to translate Date that comes from backend with GMT 00:00 to users time
    startDate = new Date(
      startDate.valueOf() + startDate.getTimezoneOffset() * 60 * 1000,
    );
    const endDate = new Date(
      startDate.getTime() + Number(booking.duration) * 60000,
    );

    console.log(startDate, endDate, startDate.getTimezoneOffset());

    const eventConfig = {
      title: `Appointment at ${booking.location_data.title}`,
      location: booking.location_data.address,
      alarms: [
        {
          date: new Date(startDate.getTime() - 60 * 60000).toISOString(),
        },
      ],
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      // and other options
    };
    AddCalendarEvent.presentEventCreatingDialog(eventConfig);
  }

  function cancelAppointment() {
    dispatch(
      currentBookingActions.cancelBooking({
        location_id: booking.location_data.id,
        booking_id: booking.id || booking_id,
        reason: '',
        token: guestToken,
      }),
    );
  }

  useEffect(() => {
    if (!loadingBookingSelectors.cancelBooking && !isMount)
      if (!!errorsBookingSelectors.cancelBooking) {
        mixpanel.trackWithGroups(
          'cancelBooking',
          { canceled: true },
          { doBooking: 'cancelBookingSuccess' },
        );
      } else {
        mixpanel.trackWithGroups(
          'cancelBooking',
          { canceled: false, error: errorsBookingSelectors.cancelBooking },
          { doBooking: 'cancelBookingError' },
        );
      }
  }, [loadingBookingSelectors.cancelBooking]);

  function goToLocation() {
    dispatch(
      currentBookingActions.setLocation({
        location: booking.location_data,
      }),
    );
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: {
          location_id: booking.location_data.id,
          services: booking.services,
        },
      }),
    );
  }

  function goToExternalMap() {
    if (!booking.location_data) return;

    const lat = booking.location_data.latitude;
    const lng = booking.location_data.longitude;
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${lng}`;
    const label = booking.location_data.address;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    if (url) Linking.openURL(url);
  }

  useEffect(() => {
    if (booking_id) {
      dispatch(
        currentBookingActions.getAppointment({
          id: booking_id,
        }),
      );
    }
  }, []);

  if (!booking && !currentAppointmentData) return null;

  const x = (booking.date_time || '').split(' ');

  let date = x.length > 0 ? new Date(`${x[0]}T${x[1]}.000Z`) : new Date();
  date = new Date(date.valueOf() + date.getTimezoneOffset() * 60 * 1000);

  const datePlusDay = new Date(
    date.valueOf() + date.getTimezoneOffset() * 60 * 1000,
  );
  datePlusDay.setDate(datePlusDay.getDate() + 1);
  const noCancel = new Date() > date;

  if (!booking?.services) return null;
  return (
    <>
      <SafeAreaView>
        <ScrollView contentContainerStyle={{ minHeight: '100%' }}>
          <TouchableOpacity
            onPress={() =>
              dispatch(
                navigationActions.navigate({
                  screen: SCREENS.LOCATION_DETAILS as never,
                  params: {
                    location_id: booking.location_data.id,
                  },
                }),
              )
            }
            style={{ paddingHorizontal: theme.dimensions.width * 0.04 }}>
            <Image
              style={{
                height: theme.dimensions.height * 0.15,
                width: theme.dimensions.width * 0.92,
                borderRadius: 15,
                borderBottomLeftRadius: 15,
                borderBottomRightRadius: 15,
                marginTop: 5,
              }}
              source={{ uri: booking?.location_data?.avatar || '' }}
              // noBorderBottom
            />
          </TouchableOpacity>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.locationTitle}>
            {booking?.location_data?.title}
          </FormattedMessage>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
            <TouchableOpacity onPress={addToCalendar} style={styles.button}>
              <Foundation
                name="calendar"
                size={40}
                color={theme.colors.primary}
              />
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[styles.blackText]}
                {...messages.toCalendar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={rescheduleAppointment}
              disabled={noCancel}
              style={styles.button}>
              <MaterialIcons
                name="schedule"
                size={40}
                color={theme.colors.primary}
                style={{ opacity: noCancel ? 0.5 : 1 }}
              />
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[styles.blackText, { opacity: noCancel ? 0.5 : 1 }]}
                {...messages.reschedule}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={goToLocation} style={styles.button}>
              <Feather
                name="refresh-cw"
                size={40}
                color={theme.colors.attention}
              />
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[styles.blackText, { color: theme.colors.attention }]}
                {...messages.rebook}
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={noCancel}
              onPress={cancelAppointment}
              style={[styles.button]}>
              <MaterialIcons
                name="cancel"
                size={40}
                color={theme.colors.primary}
                style={{ opacity: noCancel ? 0.5 : 1 }}
              />
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={[styles.blackText, { opacity: noCancel ? 0.5 : 1 }]}
                {...messages.cancel}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={goToExternalMap}
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.space.s,
            }}>
            <Feather name="map-pin" color={theme.colors.primary} size={20} />
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={styles.greyText}>
              {booking?.location_data?.address}
            </FormattedMessage>
          </TouchableOpacity>
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: theme.space.s,
            }}>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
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
            <View
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <MaterialIcons
                name="access-time"
                color={theme.colors.primary}
                size={23}
              />
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={{
                  paddingHorizontal: theme.space.xs,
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
                  paddingHorizontal: theme.space.s,
                }}>
                {booking.duration} min
              </FormattedMessage>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingTop: theme.space.m,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_SEMI_BOLD"
              {...messages.appointmentWith}
              style={{
                paddingHorizontal: theme.space.s,
                flex: 1,
              }}
            />
            <View
              style={{
                // backgroundColor: `${theme.colors.primary}30`,
                // padding: theme.space.xs,
                marginHorizontal: theme.space.s,
                borderRadius: 50,
              }}>
              <FormattedMessage
                style={{
                  padding: theme.space.xs,
                  paddingHorizontal: theme.space.m,
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {booking?.staff_data?.name ||
                  booking.staff_data?.full_name ||
                  booking.staff_data?.nickName ||
                  'Any doctor'}
              </FormattedMessage>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: theme.space.s,
              paddingTop: theme.space.m,
            }}>
            <FormattedMessage
              customFontFamily="POPPINS_SEMI_BOLD"
              {...messages.totalServices}
              style={{
                paddingHorizontal: theme.space.s,
                flex: 1,
              }}
            />
            <View
              style={{
                backgroundColor: `${theme.colors.primary}30`,
                // padding: theme.space.xs,
                marginHorizontal: theme.space.s,
                borderRadius: 50,
              }}>
              <FormattedMessage
                style={{
                  padding: theme.space.xs,
                  paddingHorizontal: theme.space.m,
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {
                  booking.services?.filter(
                    (item) =>
                      item.type === 'service' || item.barcode || item.duration,
                  ).length
                }
              </FormattedMessage>
            </View>
          </View>
          {booking.services?.map((service) => (
            <ServiceComponent
              showCategory
              noDetails={service.coupon || !service.title}
              key={service.title}
              service={service}
            />
          ))}
          <View
            style={{
              flexDirection: 'row',
              padding: theme.space.s,
              justifyContent: 'space-between',
              marginTop: theme.space.s,
            }}>
            <FormattedMessage
              style={{ fontWeight: 'bold' }}
              {...messages.Total}
            />
            <FormattedMessage
              style={{
                fontWeight: 'bold',
                paddingHorizontal: theme.space.xs,
              }}>
              {currency.prefix}
              {/* {booking.services
                ?.reduce((acc, srv) => acc + srv.calculated_service_price, 0)
                .toFixed(2)} */}
              {booking.total}
              {currency.suffix}
            </FormattedMessage>
          </View>
          {!!booking.totalDiscount && (
            <View
              style={{
                flexDirection: 'row',
                padding: theme.space.s,
                justifyContent: 'space-between',
              }}>
              <FormattedMessage
                style={{ fontWeight: 'bold', color: theme.colors.primary }}
                {...messages.TotalDiscount}
              />
              <FormattedMessage
                style={{
                  fontWeight: 'bold',
                  paddingHorizontal: theme.space.xs,
                }}>
                - {currency.prefix}
                {/* {booking.services
               ?.reduce((acc, srv) => acc + srv.calculated_service_price, 0)
               .toFixed(2)} */}
                {booking.totalDiscount ||
                  !!booking.items_total.total_services_discounts}
                {currency.suffix}
              </FormattedMessage>
            </View>
          )}
          {!!(lastlyAddedReview?.reviewText || booking.review) && (
            <View
              style={{
                backgroundColor: theme.colors.background,
                borderRadius: theme.space.s,
                marginHorizontal: theme.space.s,
                padding: theme.space.s,
                alignItems: 'flex-start',
                shadowColor: '#000',
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.2,
                shadowRadius: 1.41,
                elevation: 2,
              }}>
              <FormattedMessage
                style={{
                  fontWeight: 'bold',
                  color: theme.colors.textColor,
                  marginBottom: theme.space.xs,
                }}>
                My Review
              </FormattedMessage>
              <Rating
                style={{ marginBottom: theme.space.xs }}
                type="star"
                ratingCount={5}
                imageSize={28}
                fractions={2}
                startingValue={
                  lastlyAddedReview?.currentRating || booking?.review?.rating
                }
                readonly
              />
              <FormattedMessage
                style={{ fontSize: 16, color: theme.colors.textColor }}>
                {lastlyAddedReview?.reviewText || booking.review.comment}
              </FormattedMessage>
            </View>
          )}
          {booking.pastBooking && (
            <ActionButton
              onPress={() => {
                dispatch(
                  navigationActions.navigate({
                    screen: SCREENS.REVIEW_SCREEN as never,
                    params: {
                      booking_id: booking.id || booking_id,
                      edit: !!(lastlyAddedReview || booking.review),
                      review: lastlyAddedReview || booking.review,
                    },
                  }),
                );
              }}
              buttonStyle={{ margin: theme.space.m }}
              title={
                !!(lastlyAddedReview || booking.review)
                  ? translate(
                      messages.editReview.scope,
                      messages.editReview.options,
                    )
                  : translate(
                      messages.leaveReview.scope,
                      messages.leaveReview.options,
                    )
              }></ActionButton>
          )}
          {/* {booking.pastBooking && !reviewLeaved && (
            <LeaveReviewComponent
              reviewLeaved={() => {
                setReviewLeaved(true);
              }}
              onLeaveReview={(reviewText, currentRating) => {
                dispatch(
                  currentBookingActions.addReview({
                    reviewText,
                    currentRating,
                    booking_id,
                  }),
                );
              }}
            />
          )} */}
          {!!booking.status && (
            <View
              style={{
                flexDirection: 'row',
                padding: theme.space.s,
                justifyContent: 'space-between',
                marginBottom: theme.space.xl,
              }}>
              <FormattedMessage {...messages.bookingStatus} />
              <FormattedMessage
                style={{
                  fontWeight: 'bold',
                }}>
                {booking.status}
              </FormattedMessage>
            </View>
          )}

          {booking.location_data.phone && booking.pastBooking && (
            <TouchableOpacity
              style={{
                backgroundColor: theme.colors.background,
                width: '100%',
                padding: 5,
                position: 'absolute',
                bottom: 0,
              }}
              onPress={() => {
                Linking.openURL(`tel:${booking.location_data.phone}`);
              }}>
              <FormattedMessage
                style={{
                  fontWeight: 'bold',
                  paddingHorizontal: theme.space.xs,
                  textAlign: 'center',
                }}>
                {translate(
                  messages.callClinic.scope,
                  messages.callClinic.options,
                )}{' '}
                {booking.location_data.phone}
              </FormattedMessage>
            </TouchableOpacity>
          )}
        </ScrollView>

        <Animated.View
          style={[
            { opacity: fadeAnim },
            {
              justifyContent: 'center',
              width: '100%',
              position: 'absolute',
              bottom: -40,
              flexDirection: 'row',
            },
          ]}>
          <View
            style={{
              backgroundColor: theme.colors.background,
              borderRadius: theme.space.s,
              padding: 10,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <FormattedMessage
              style={{ fontSize: theme.fontSizes.large }}
              customFontFamily="POPPINS_MEDIUM"
              {...messages.addedToCalendar}></FormattedMessage>
          </View>
        </Animated.View>
      </SafeAreaView>
      <DatePickerModelizer
        reschedule
        singleDate
        location_id={booking.location_data.id}
        services={booking.services?.map((item) => item.id)}
        ref={dateSelectModelizeRef}
        minDate={format(datePlusDay, 'yyyy-MM-dd')}
        initialDate={format(datePlusDay, 'yyyy-MM-dd')?.slice(0, 10)}
        actionFunction={(date) => {
          try {
            dispatch(
              currentBookingActions.rescheduleBooking({
                date: format(new Date(date.date[0]), 'dd-MM-yyyy ') + startTime,
                booking_id: booking.id || booking_id,
                location_id: booking.location_data.id,
                token: guestToken,
              }),
            );
            dateSelectModelizeRef.current?.close();
          } catch {}
        }}
        onSetSelectedDate={() => {}}
        onSetStartTimeDate={(date) => {
          setStartTime(format(date.startTimeDate || new Date(), 'HH:mm:ss'));
        }}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  locationTitle: {
    fontSize: theme.fontSizes.medium,
    paddingHorizontal: theme.space.s,
    paddingTop: theme.space.xs,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.space.xxs,
    borderRadius: theme.space.s,
    flex: 1,
  },
  greyText: {
    flex: 1,
    paddingHorizontal: theme.space.xs,
    // fontWeight: '700',
    color: theme.colors.grayColor,
  },
  blackText: {
    flex: 1,
    fontSize: theme.fontSizes.small,
    textAlign: 'center',
  },
}));
export interface IBookingDetailsScreenProps {
  route: {
    params: {
      booking_id: number;
      booking: {
        status?: string;
        pastBooking?: boolean;
        id?: number;
        uuid?: string;
        location_data: {
          id: number;
          title: string;
          address: string;
          avatar: string;
        };
        date_time: string;
        duration: string;
        services: Array<{
          title: string;
          duration: string;
          coupon: boolean;
          value: number;
          calculated_service_price: number;
          total_coupon_used: number;
          total_balance_used: number;
          price: string;
          service_price: string;
          discount_value: string;
          discount_type: string;
          type?: string;
          item?: string;
        }>;
        totalDiscount: number;
        total: number;
        staff_data?: {
          id: number;
          name: string;
          user_type: string;
          image_file: string;
        };
      };
    };
  };
}
export default BookingDetailsScreen;
