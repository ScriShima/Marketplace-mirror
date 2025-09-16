import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';

import {
  CurrentBookingState,
  IBooking,
  IBookingData,
} from 'containers/CurrentBooking/slice/types';
import ServiceComponent from '../ServiceComponent';
import { useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/CheckoutScreen/messages';

const SelectedServicesComponent: React.FC<
  ISelectedServicesComponentProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { services: selectedServices, staff } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;
  const bookingData = useSelector(
    currentBookingSelectors.bookingData,
  ) as IBookingData;
  const loading = useSelector(
    currentBookingSelectors.loading,
  ) as CurrentBookingState['loading'];
  const breakdown = bookingData?.breakdown;

  function toHoursAndMinutes(totalMinutes: number) {
    if (!totalMinutes) return '';
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);

    return `${hours ? `${hours} hrs ` : ''}${minutes} mins`;
  }

  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <FormattedMessage
          {...messages.appointmentWith}
          style={{
            padding: theme.space.s,
            fontWeight: 'bold',
            flex: 1,
          }}
        />
        <View>
          <FormattedMessage
            style={{
              padding: theme.space.xs,
              paddingHorizontal: theme.space.s,
              color: theme.colors.primary,
              fontWeight: 'bold',
            }}>
            {staff?.full_name || 'Any doctor'}
          </FormattedMessage>
        </View>
      </View>
      {loading.getBookingData ? (
        <ActivityIndicator
          style={{ marginVertical: theme.space.s }}
          size={'large'}></ActivityIndicator>
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <FormattedMessage
              {...messages.Services}
              style={{
                padding: theme.space.s,
                fontWeight: 'bold',
                flex: 1,
              }}
            />
            <View>
              <FormattedMessage
                style={{
                  padding: theme.space.xs,
                  paddingHorizontal: theme.space.s,
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {toHoursAndMinutes(
                  selectedServices.reduce((acc, item) => {
                    return (acc += item.duration);
                  }, 0),
                )}
              </FormattedMessage>
            </View>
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
                  paddingHorizontal: theme.space.s,
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                }}>
                {selectedServices?.length}
              </FormattedMessage>
            </View>
          </View>
          {console.log(breakdown, 'BREAKDOWN')}
          <View>
            {breakdown?.map((service) => (
              <ServiceComponent key={service.service_id} service={service} />
            ))}
          </View>
        </>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ISelectedServicesComponentProps {}
export default SelectedServicesComponent;
