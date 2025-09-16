import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
  Linking,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import {
  CurrentBookingState,
  IBooking,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import LocationCard from '../LocationCard';
import AppointmentDetailsComponent from '../AppointmentDetailsComponent';
import SelectedServicesComponent from '../SelectedServicesComponent';
import messages from 'screens/CheckoutScreen/messages';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { SCREENS } from 'navigators/constants';
import { IBookingDetailsScreenProps } from 'screens/BookingDetailsScreen';
import { format } from 'date-fns';
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import Feather from 'react-native-vector-icons/Feather';

const BookingSummaryModal: React.FC<IBookingSummaryModalProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const {
    selectors: navigationProviderselectors,
    actions: navigationProviderActions,
  } = useNavigationProviderSlice();

  const summaryModalVisible = useSelector(
    navigationProviderselectors.summaryModalVisible,
  ) as boolean;

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const { location, services, date, time, id, staff, duration, items_total } =
    useSelector(currentBookingSelectors.booking) as IBooking;

  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;

  const booking = useSelector(
    currentBookingSelectors.booking,
  ) as CurrentBookingState['booking'];
  const currency = useSelector(currencySelectors.currency) as ICurrency;
  async function addToCalendar() {
    const startDate = date;
    const duration = bookingData.breakdown.reduce((acc, srv) => {
      const num = Number(srv.service_duration);
      acc += isNaN(num) ? 0 : num;
      return acc;
    }, 0);

    const endDate = new Date(startDate.getTime() + duration * 60000);

    const eventConfig = {
      title: `Appointment at ${location?.title}`,
      location: location?.address,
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

  function goToExternalMap() {
    if (!location) return;

    const lat = location.latitude;
    const lng = location.longitude;
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${lng}`;
    const label = location.address;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    if (url) Linking.openURL(url);
  }
  const total = booking?.items_total?.total;
  const totalDiscount =
    booking?.items_total?.total_services_discounts +
    booking?.items_total?.total_coupon_used +
    booking?.items_total?.total_balance_used;
  return (
    <Modal
      visible={summaryModalVisible}
      animationType={'slide'}
      onRequestClose={() => {
        dispatch(
          navigationProviderActions.toggleSummaryModal({
            visible: false,
          }),
        );
      }}>
      {console.log(booking?.items_total, 'items_total')}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 150 }}>
        <>
          <TouchableOpacity
            style={{
              alignSelf: 'flex-end',
              marginTop: theme.insets.top,
              margin: theme.space.s,
              padding: theme.space.s,
            }}
            onPress={() => {
              dispatch(
                navigationProviderActions.toggleSummaryModal({
                  visible: false,
                }),
              );
            }}>
            <AntDesign
              name="closecircleo"
              size={30}
              color={theme.colors.textColor}
            />
          </TouchableOpacity>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.space.xl,
            }}>
            <AntDesign
              name="checkcircle"
              size={50}
              color={theme.colors.attention}
            />
            <FormattedMessage
              {...messages.ordersSuccess}
              style={{
                fontWeight: 'bold',
                fontSize: theme.fontSizes.large,
                padding: theme.space.xl,
              }}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: theme.space.l,
              paddingBottom: theme.space.xs,
            }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
              return (
                <View
                  key={i}
                  style={{
                    height: 0.5,
                    width: (theme.dimensions.width - theme.space.xs) / 20,
                    backgroundColor: theme.colors.grayColor,
                  }}
                />
              );
            })}
          </View>
          <SelectedServicesComponent />
          {bookingData?.servicesTotal - bookingData?.amountToPay !== 0 && (
            <View
              style={{
                flexDirection: 'row',
                padding: theme.space.s,
                justifyContent: 'space-between',
                marginTop: theme.space.s,
              }}>
              <FormattedMessage
                style={{ fontWeight: 'bold', color: theme.colors.attention }}
                {...messages.Discount}
              />
              <FormattedMessage
                style={{
                  fontWeight: 'bold',
                  paddingHorizontal: theme.space.xs,
                  textAlign: 'right',
                }}>
                - {currency.prefix}
                {(
                  bookingData?.servicesTotal - bookingData?.amountToPay
                )?.toFixed(2)}
                {currency.suffix}
              </FormattedMessage>
            </View>
          )}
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
                textAlign: 'right',
              }}>
              {currency.prefix}
              {bookingData?.leftToPay.toFixed(2)}
              {currency.suffix}
            </FormattedMessage>
          </View>
        </>
      </ScrollView>
      <View
        style={{
          backgroundColor: theme.colors.background,
        }}>
        <TouchableOpacity
          onPress={() => goToExternalMap()}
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
            {location?.address}
          </FormattedMessage>
        </TouchableOpacity>
        <ActionButton
          buttonStyle={{
            margin: theme.space.s,
          }}
          title={'Add to calendar'}
          onPress={addToCalendar}></ActionButton>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          backgroundColor: theme.colors.background,
          paddingHorizontal: theme.space.s,
          paddingBottom: theme.insets.bottom,
        }}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            onPress={() => {
              dispatch(
                navigationProviderActions.toggleSummaryModal({
                  visible: false,
                }),
              );
              dispatch(currentBookingActions.nullifyBooking({}));
            }}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <FormattedMessage {...messages.goBackExplore} />
          </TouchableOpacity>
        </View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActionButton
            title={translate(
              messages.viewDetails.scope,
              messages.viewDetails.options,
            )}
            onPress={() => {
              dispatch(
                navigationProviderActions.toggleSummaryModal({
                  visible: false,
                }),
              );
              dispatch(
                navigationProviderActions.navigate({
                  screen: SCREENS.BOOKING_DETAILS_SCREEN as never,
                  params: {
                    booking: {
                      id: id,
                      items_total,
                      location_data: {
                        id: location?.id,
                        avatar: location?.avatar,
                        title: location?.title,
                        address: location?.address,
                        latitude: location?.latitude,
                        longitude: location?.longitude,
                      },

                      //2022-05-30 18:45:00
                      date_time: `${format(date, 'yyyy-MM-dd')} ${time}:00`,
                      duration:
                        bookingData.breakdown.reduce((acc, srv) => {
                          const num = Number(srv.service_duration);
                          acc += isNaN(num) ? 0 : num;
                          return acc;
                        }, 0) + '',
                      staff_data: { id: staff?.id, name: staff?.full_name },

                      services: bookingData.breakdown.map((srv) => ({
                        id: srv.service_id,
                        title: srv.service_title || '',
                        calculated_service_price:
                          srv.calculated_service_value || 0,
                        discount_type: srv.discount_type || 0,
                        discount_value: srv.discount_value || 0,
                        duration: srv.service_duration,
                        price: srv.service_price || srv.value,
                        coupon: srv.type === 'coupon',
                        couponTotal: bookingData.couponTotal || 0,
                      })),
                      totalDiscount: totalDiscount,
                      total: total,
                    },
                  } as unknown as IBookingDetailsScreenProps['route']['params'],
                }),
              );
              dispatch(currentBookingActions.nullifyBooking({}));
            }}
            style={{ flex: 1, backgroundColor: theme.colors.primary }}
            disabled={false}
            loading={false}
          />
        </View>
      </View>
    </Modal>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    paddingBottom: 70 + theme.insets.bottom,
  },
  greyText: {
    flex: 1,
    paddingHorizontal: theme.space.xs,
    // fontWeight: '700',
    color: theme.colors.grayColor,
  },
}));
export interface IBookingSummaryModalProps {}
export default BookingSummaryModal;
