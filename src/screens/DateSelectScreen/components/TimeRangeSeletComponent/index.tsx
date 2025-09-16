import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';

import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import {
  CurrentBookingHelperStateLoading,
  ITimeRange,
} from 'containers/CurrentBookingHelper/slice/types';
import messages from '../../messages';
import { FormattedMessage } from 'components/FormattedMessage';
import { format } from 'date-fns';
import TimeRangeLoader from '../TimeRangeLoader';
import { DEFAULT_TIME_RANGES } from './constants';

const TimeRangeSeletComponent: React.FC<
  ITimeRangeSeletComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { actions: bookingHelperActions, selectors: bookingHelperSelectors } =
    useCurrentBookingHelperSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { date: selectedDate, time: selectedBookingTime } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  let timeRange = useSelector(bookingHelperSelectors.timeRange) as ITimeRange;
  // let bookingAvailabilities = useSelector(
  //   bookingHelperSelectors.bookingAvailabilities,
  // ) as any;

  // if (timeRange.length == 0) {
  //   timeRange = DEFAULT_TIME_RANGES.filter((time) => {
  //     const date = new Date(
  //       selectedDate.getFullYear(),
  //       selectedDate.getMonth(),
  //       selectedDate.getDate(),
  //       Number(time.split(':')[0]),
  //       Number(time.split(':')[1]),
  //       0,
  //       0,
  //     );
  //     return date.getTime() > Date.now();
  //   }).map((time) => ({
  //     time: time,
  //     selected: false,
  //     noShow: false,
  //   }));
  // }

  const loading = useSelector(
    bookingHelperSelectors.loading,
  ) as CurrentBookingHelperStateLoading;

  useEffect(() => {
    dispatch(bookingHelperActions.getBookingAvailability({}));
  }, [selectedDate]);

  const tomorrow = useMemo(
    () => new Date(selectedDate).setDate(selectedDate.getDate() + 1),
    [selectedDate],
  );

  const display = useCallback((time: string) => {
    const timeParts = time.split(':');

    const openTime =
      timeParts.length > 0
        ? new Date(
            new Date(
              new Date(new Date().setHours(Number(timeParts[0]))).setMinutes(
                Number(timeParts[1]),
              ),
            ).setSeconds(0),
          )
        : new Date();
    return format(openTime, 'hh:mm aa');
  }, []);

  useEffect(() => {
    if (!loading.bookingAvailability) {
      const range = timeRange.concat(
        new Array(4 - (timeRange.length % 4)).fill({ noShow: true }),
      );

      console.log('alo', range[0].time);

      dispatch(
        currentBookingActions.setBookingTime({
          time: range[0].time,
        }),
      );
    }
  }, [loading.bookingAvailability]);

  let sectionData = useMemo(
    () =>
      timeRange.concat(
        new Array(4 - (timeRange.length % 4)).fill({ noShow: true }),
      ) || [],
    [timeRange],
  );

  const renderItem = useCallback(
    ({ item: { time, noShow }, index }) => {
      const selected = time === selectedBookingTime;
      return (
        <>
          {noShow ? (
            <View
              style={{
                flex: 1 / 4,
                justifyContent: 'center',
                alignItems: 'center',
                // margin: theme.space.xs,
                margin: 5,
                marginVertical: theme.space.xxs,
                padding: theme.space.xs,
              }}></View>
          ) : (
            <TouchableOpacity
              style={{
                flex: 1 / 4,
                justifyContent: 'center',
                alignItems: 'center',
                // margin: theme.space.xs,
                margin: 5,
                marginVertical: theme.space.xxs,
                padding: theme.space.xs,
                paddingVertical: theme.space.s,
                borderWidth: 1,
                borderRadius: theme.space.xs,
                borderColor: theme.colors.attention,
                backgroundColor: selected
                  ? `${theme.colors.attention}`
                  : `${theme.colors.attention}20`,
              }}
              onPress={() => {
                dispatch(
                  currentBookingActions.setBookingTime({
                    time,
                  }),
                );
              }}>
              <FormattedMessage
                numberOfLines={1}
                style={{
                  color: selected
                    ? theme.colors.background
                    : theme.colors.textColor,
                  fontSize: 12,
                }}>
                {display(time)}
              </FormattedMessage>
            </TouchableOpacity>
          )}
        </>
      );
    },
    [selectedBookingTime],
  );

  return (
    <>
      {loading.bookingAvailability ? (
        <TimeRangeLoader />
      ) : (
        <>
          <FormattedMessage
            style={{ paddingHorizontal: theme.space.s, fontWeight: 'bold' }}
            {...messages.selectTime}
          />
          {timeRange.length == 0 ? (
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text
                style={{
                  padding: theme.space.s,
                  color: theme.colors.textColor,
                }}>
                <FormattedMessage style={{}} {...messages.noTimeRangeLef} />{' '}
                {format(selectedDate, 'EEEE, dd MMMM')}
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: theme.colors.attention,
                  padding: theme.space.s,
                  borderRadius: theme.space.xs,
                }}
                onPress={() => {
                  dispatch(
                    currentBookingActions.setBookingDate({
                      date: new Date(tomorrow),
                    }),
                  );
                }}>
                <Text style={{ color: theme.colors.background }}>
                  <FormattedMessage
                    style={{ color: theme.colors.background }}
                    {...messages.goto}
                  />{' '}
                  {format(tomorrow, 'EEEE, dd MMMM')}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                padding: theme.space.s,
                justifyContent: 'center',
                alignContent: 'space-between',
              }}
              data={sectionData}
              numColumns={4}
              keyExtractor={(
                item: { time: string; selected: boolean; noShow: boolean },
                index,
              ) => item.toString() + index}
              renderItem={renderItem}
            />
          )}
        </>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ITimeRangeSeletComponentProps {}
export default memo(TimeRangeSeletComponent);
