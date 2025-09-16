import React, { useEffect, useRef, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import ReactNativeCalendarStrip from 'react-native-calendar-strip';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';

import TimeRangeSeletComponent from './components/TimeRangeSeletComponent';
import BookNowComponent from 'components/BookNowComponent';
import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import JSONTree from 'react-native-json-tree';
import Ionicons from 'react-native-vector-icons/Ionicons';
import messages from './messages';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';

const DateSelectScreen: React.FC<IDateSelectScreenProps> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { date: selectedDate, time: selectedTime } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  const calendarRef = useRef<ReactNativeCalendarStrip>(null);
  return (
    <>
      <View style={styles.container}>
        <View style={{ marginBottom: -30 }}>
          <TouchableOpacity
            // disabled={!leftIconVisible}
            onPress={() => {
              calendarRef.current?.getPreviousWeek();
            }}
            style={[
              styles.weekSelectButton,
              {
                left: 15,
              },
            ]}>
            <Ionicons
              name="chevron-back"
              color={theme.colors.background}
              size={20}
            />
          </TouchableOpacity>
          {/* )} */}
          <TouchableOpacity
            onPress={() => {
              calendarRef.current?.getNextWeek();
            }}
            style={[
              styles.weekSelectButton,
              {
                right: 15,
              },
            ]}>
            <Ionicons
              name="chevron-forward"
              color={theme.colors.background}
              size={20}
            />
          </TouchableOpacity>
          <ReactNativeCalendarStrip
            ref={calendarRef}
            scrollable
            calendarAnimation={{ type: 'sequence', duration: 30 }}
            numDaysInWeek={5}
            dayContainerStyle={{
              height: 40,
              width: 50,
            }}
            style={{
              height: 140,
              margin: theme.space.s,
              borderRadius: theme.space.s,
              paddingTop: theme.space.xs,
              paddingBottom: theme.space.s,
            }}
            dayComponentHeight={60}
            minDate={new Date()}
            calendarHeaderStyle={{
              fontSize: theme.fontSizes.medium,
              color: theme.colors.textColor,
            }}
            dateNameStyle={{
              fontSize: 11,
              fontWeight: '600',
              color: theme.colors.grayColor,
            }}
            dateNumberStyle={{ color: theme.colors.textColor }}
            iconContainer={{ flex: 0.1 }}
            highlightDateNameStyle={{
              color: theme.colors.attention,
              fontSize: 11,
              fontWeight: '600',
            }}
            highlightDateNumberStyle={{ color: theme.colors.attention }}
            highlightDateContainerStyle={{
              backgroundColor: `${theme.colors.attention}30`,
              borderRadius: 10,
              paddingVertical: theme.space.xs,
            }}
            maxDate={new Date()}
            selectedDate={selectedDate}
            onDateSelected={(date) => {
              dispatch(
                currentBookingActions.setBookingDate({ date: date.toDate() }),
              );
            }}
            useIsoWeekday={false}
            iconLeftStyle={{
              backgroundColor: theme.colors.background,
              width: 0,
            }}
            iconRightStyle={{
              backgroundColor: theme.colors.background,
              width: 0,
            }}
          />
        </View>
        <TimeRangeSeletComponent />
        <BookNowComponent
          customButtonTitle={translate(
            messages.selectDateAndTime.scope,
            messages.selectDateAndTime.options,
          )}
          step={2}
          buttonDisabled={!selectedTime || selectedTime === ''}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingBottom: 100,
  },
  weekSelectButton: {
    position: 'absolute',
    zIndex: 1000,
    top: 67,
    backgroundColor: theme.colors.attention,
    padding: 1,
    borderRadius: 50,
  },
}));
export interface IDateSelectScreenProps {}
export default DateSelectScreen;
