import React from 'react';
import { View, Text, Image } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { format } from 'date-fns';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const AppointmentDetailsComponent: React.FC<
  IAppointmentDetailsComponentProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currentBookingSelectors } = useCurrentBookingSlice();

  const { date, time, duration } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  const timeParts = time?.split(':');

  const openTime =
    timeParts?.length > 0
      ? new Date(
          new Date(
            new Date(new Date().setHours(Number(timeParts[0]))).setMinutes(
              Number(timeParts[1]),
            ),
          ).setSeconds(0),
        )
      : new Date();
  return (
    <>
      <View
        style={{
          padding: theme.space.s,
          backgroundColor: `${theme.colors.primary}30`,
          marginHorizontal: theme.space.s,
          borderRadius: theme.space.s,
          flexDirection: 'row',
          // justifyContent: 'space-around',
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <Ionicons
            name="calendar-outline"
            color={theme.colors.primary}
            size={22}
          />
          <FormattedMessage
            style={{
              fontWeight: 'bold',
              paddingHorizontal: theme.space.s,
            }}>{`${format(date, 'eee dd-MM-yyyy')}`}</FormattedMessage>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <MaterialIcons
            name="access-time"
            color={theme.colors.primary}
            size={25}
          />
          {timeParts?.length == 2 && (
            <FormattedMessage
              style={{
                fontWeight: 'bold',
                paddingHorizontal: theme.space.s,
              }}>
              {format(openTime, 'hh:mm aa')}
            </FormattedMessage>
          )}
        </View>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IAppointmentDetailsComponentProps {}
export default AppointmentDetailsComponent;
