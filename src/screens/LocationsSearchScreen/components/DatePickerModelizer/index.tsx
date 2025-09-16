import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { Modalize } from 'react-native-modalize';
import { translate } from 'i18n';
import messages from 'screens/LocationsSearchScreen/messages';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCombinedRefs } from 'utils/useCombinedRefs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { format } from 'date-fns';
import DatePicker from 'react-native-date-picker';
import { Calendar } from 'react-native-calendars';
import { ActionButton } from 'components/ActionButton';
import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import { acc } from 'react-native-reanimated';
import { CurrentBookingHelperState } from 'containers/CurrentBookingHelper/slice/types';

export const DatePickerModelizer = forwardRef(
  (
    {
      actionFunction,
      onSetSelectedDate,
      onSetStartTimeDate,
      onSetEndTimeDate,
      singleDate,
      minDate,
      maxDate,
      initialDate,
      reschedule,
      location_id,
      services,
    }: {
      actionFunction: ({ date }: { date: string[] }) => void;
      onSetSelectedDate: ({ date }: { date: string[] }) => void;
      onSetStartTimeDate: ({
        startTimeDate,
      }: {
        startTimeDate: Date | null;
      }) => void;
      onSetEndTimeDate?: ({
        endTimeDate,
      }: {
        endTimeDate: Date | null;
      }) => void;
      singleDate?: boolean;
      minDate?: string;
      maxDate?: string;
      initialDate?: string;
      reschedule?: boolean;
      location_id?: string;
      services?: string[];
    },
    ref,
  ) => {
    const modalizeRef = useRef(null);
    const combinedRef = useCombinedRefs(ref, modalizeRef);
    const {
      actions: currentBookingHelperActions,
      selectors: currentBookingHelperSelectors,
    } = useCurrentBookingHelperSlice();

    const bookingAvailabilitiesBooked = useSelector(
      currentBookingHelperSelectors.bookingAvailabilitiesBooked,
    ) as any;
    const loading = useSelector(
      currentBookingHelperSelectors.loading,
    ) as CurrentBookingHelperState['loading'];
    const bookingAvailabilityBookedAny = useSelector(
      currentBookingHelperSelectors.bookingAvailabilityBookedAny,
    ) as boolean;
    const dispatch = useDispatch();

    const theme = useTheme();
    const styles = makeStyles();

    const {
      actions: SearchLocationsContainerActions,
      selectors: SearchLocationsContainerSelectors,
    } = useSearchLocationsContainerSlice();

    let defaultMarkeddate: any = {};
    defaultMarkeddate[format(new Date(), 'yyyy-MM-dd') as string] = {
      selected: true,
      marked: true,
      selectedColor: theme.colors.primary,
    };

    const [firstDate, setFirstDate] = useState(
      bookingAvailabilityBookedAny || !reschedule ? undefined : new Date(),
    );

    const [lastDate, setLastDate] = useState(
      bookingAvailabilityBookedAny || !reschedule ? undefined : new Date(),
    );

    let availableTime: string[] = [];

    console.log(firstDate, lastDate);
    useEffect(() => {
      onDayPress({ timestamp: new Date().setDate(new Date().getDate() + 1) });
    }, []);

    useEffect(() => {
      if (
        bookingAvailabilitiesBooked &&
        reschedule &&
        !bookingAvailabilityBookedAny
      ) {
        // here we connect all available time from the request and delete the duplicates by new Set()
        availableTime = [
          ...new Set(
            bookingAvailabilitiesBooked
              .map((item: any) => item.hours)
              .reduce((acc: string[], item: string) => {
                return [...item, ...acc];
              }, [] as string[]),
          ),
        ];

        if (availableTime.length) {
          const LocalFirstDate = new Date();
          const localLastDate = new Date();

          LocalFirstDate.setHours(0, 0, 0, 0);
          localLastDate.setHours(0, 0, 0, 0);

          const timeFirstMS =
            Number(availableTime[0].split(':')[0]) * 60 * 60 * 1000 +
            Number(availableTime[0].split(':')[1]) * 60 * 1000;
          const timeLastMS =
            Number(availableTime[availableTime.length - 1].split(':')[0]) *
              60 *
              60 *
              1000 +
            Number(availableTime[availableTime.length - 1].split(':')[1]) *
              60 *
              1000;
          const timeToSetFirst = LocalFirstDate.getTime() + timeFirstMS;
          const timeToSetLast = LocalFirstDate.getTime() + timeLastMS;

          LocalFirstDate.setTime(timeToSetFirst);
          localLastDate.setTime(timeToSetLast);
          setLastDate(localLastDate);
          setFirstDate(LocalFirstDate);
        }
      }
    }, [bookingAvailabilitiesBooked]);

    function resetDateTime() {
      onSetSelectedDate({ date: [] });
      setSelectedMarkedDates({});

      onSetStartTimeDate({
        startTimeDate: null,
      });

      setStartTime(new Date());
      if (!!onSetEndTimeDate) {
        onSetEndTimeDate({
          endTimeDate: null,
        });
        setEndTime(new Date());
      }
    }

    const selectedDate = useSelector(
      SearchLocationsContainerSelectors.selectedDate,
    ) as string[];
    const startTimeDate = useSelector(
      SearchLocationsContainerSelectors.startTimeDate,
    ) as Date;
    const endTimeDate = useSelector(
      SearchLocationsContainerSelectors.endTimeDate,
    ) as Date;

    const [selectedMarkedDates, setSelectedMarkedDates] =
      useState(selectedDate);
    const [startTime, setStartTime] = useState(startTimeDate || new Date());
    const [endTime, setEndTime] = useState(endTimeDate || new Date());

    function onDayPress(day: any) {
      defaultMarkeddate = {};
      defaultMarkeddate[
        format(new Date(day.timestamp), 'yyyy-MM-dd') as string
      ] = {
        selected: true,
        marked: true,
        selectedColor: theme.colors.primary,
      };

      const markedDatesKeys = Object.keys(selectedMarkedDates);

      if (markedDatesKeys.length === 0 || singleDate) {
        const newDate = {
          // ...selectedMarkedDates,
          ...defaultMarkeddate,
        };

        setSelectedMarkedDates(newDate);
        const keys = Object.keys(newDate);

        onSetSelectedDate({
          date: keys,
        });
        console.log(new Date(keys[0].split(' ').join('T')), services);
        dispatch(
          currentBookingHelperActions.getBookingAvailabilityBooked({
            date: new Date(keys[0].split(' ')[0]),
            location_id,
            services: services?.filter(
              (item) => !!item && item !== 'undefined',
            ),
          }),
        );
        return;
      }

      const markedDatesTimestamps = markedDatesKeys.map((item) => ({
        date: item,
        closeToChosen: Math.abs(new Date(item) - day.timestamp),
      }));
      const closestTimestamp = Math.max(
        ...markedDatesTimestamps.map((item) => item.closeToChosen),
      );

      const closestDate = markedDatesTimestamps.find(
        (item) => item.closeToChosen === closestTimestamp,
      )?.date;
      if (!closestDate) return;

      const markedDate = {
        [closestDate]: {
          selected: true,
          marked: true,
          selectedColor: theme.colors.primary,
        },
      };

      setSelectedMarkedDates({
        ...markedDate,
        ...defaultMarkeddate,
      });

      const selectedDateKeys = Object.keys({
        ...markedDate,
        ...defaultMarkeddate,
      });

      onSetSelectedDate({
        date: selectedDateKeys,
      });
    }

    return (
      <Modalize
        ref={combinedRef}
        modalTopOffset={100}
        modalStyle={{ backgroundColor: theme.colors.background }}
        HeaderComponent={
          <View
            style={{
              paddingVertical: 15,
            }}
          />
        }>
        <View>
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Ionicons
              name="time-outline"
              size={20}
              color={theme.colors.textColor}
            />
            <FormattedMessage
              {...messages.time}
              style={{
                paddingHorizontal: theme.space.xxs,
                flex: 1,
                fontWeight: 'bold',
              }}
            />
            {!singleDate ? (
              <FormattedMessage style={{ fontWeight: 'bold' }}>
                <FormattedMessage>
                  {format(startTime, 'HH:mm')}
                </FormattedMessage>{' '}
                <FormattedMessage
                  {...messages.to}
                  style={{ paddingHorizontal: theme.space.s }}
                />{' '}
                <FormattedMessage>{format(endTime, 'HH:mm')}</FormattedMessage>
              </FormattedMessage>
            ) : (
              <FormattedMessage style={{ fontWeight: 'bold' }}>
                <FormattedMessage
                  {...messages.to}
                  style={{ paddingHorizontal: theme.space.s }}
                />{' '}
                <FormattedMessage>
                  {format(startTime, 'HH:mm')}
                </FormattedMessage>{' '}
              </FormattedMessage>
            )}
          </View>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            {loading.bookingAvailabilityBooked ? (
              <ActivityIndicator
                style={{
                  ...Platform.select({
                    ios: {
                      height: 216,
                    },
                    android: { height: 180 },
                  }),
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                size={'large'}></ActivityIndicator>
            ) : !!bookingAvailabilitiesBooked?.length || !reschedule ? (
              <DatePicker
                style={{
                  width: (theme.dimensions.width - theme.space.xl) / 3,
                }}
                minimumDate={firstDate !== lastDate ? firstDate : undefined}
                maximumDate={firstDate !== lastDate ? lastDate : undefined}
                // excludeTimes={} // need to change the library to do this. For now just time range
                date={startTime}
                fadeToColor="none"
                // minimumDate={new Date()}
                onDateChange={(date) => {
                  setStartTime(date);
                  onSetStartTimeDate({
                    startTimeDate: date,
                  });
                }}
                minuteInterval={15}
                mode="time"
                locale="fr"
              />
            ) : (
              <View
                style={{
                  ...Platform.select({
                    ios: {
                      height: 216,
                    },
                    android: { height: 180 },
                  }),
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <FormattedMessage
                  style={{
                    textAlign: 'center',
                  }}
                  {...messages.noAvailability}></FormattedMessage>
              </View>
            )}
            {onSetEndTimeDate && (
              <DatePicker
                style={{
                  width: (theme.dimensions.width - theme.space.xl) / 3,
                }}
                date={endTime}
                minimumDate={startTime}
                fadeToColor="none"
                onDateChange={(date) => {
                  setEndTime(date);
                  onSetEndTimeDate({
                    endTimeDate: date,
                  });
                }}
                minuteInterval={15}
                mode="time"
                locale="fr"
              />
            )}
          </View>
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Fontisto name="date" size={18} color={theme.colors.textColor} />
            <FormattedMessage
              {...messages.date}
              style={{
                paddingHorizontal: theme.space.xs,
                flex: 1,
                fontWeight: 'bold',
              }}
            />
            {Object.keys(selectedMarkedDates)
              .sort()
              .map((date) => {
                return (
                  <FormattedMessage
                    style={{
                      fontWeight: 'bold',
                      marginLeft: 10,
                    }}>
                    {format(new Date(Date.parse(date)), 'dd MMMM yyyy')}
                  </FormattedMessage>
                );
              })}
          </View>
          <Calendar
            monthStyle={{ backgroundColor: theme.colors.background }}
            style={{ backgroundColor: theme.colors.background }}
            initialDate={initialDate}
            minDate={minDate}
            maxDate={maxDate}
            theme={{
              // foregroundColor: theme.colors.background,
              calendarBackground: theme.colors.background,
              backgroundColor: theme.colors.background,
              dayTextColor: theme.colors.textColor,
              textDisabledColor: theme.colors.grayColor,
              todayTextColor: theme.colors.primary,
              arrowColor: theme.colors.primary,
              monthTextColor: theme.colors.primary,
              indicatorColor: theme.colors.primary,
            }}
            markedDates={selectedMarkedDates}
            onDayPress={onDayPress}
            monthFormat={'MMMM'}
            hideExtraDays={false}
            firstDay={1}
            onPressArrowLeft={(subtractMonth) => subtractMonth()}
            onPressArrowRight={(addMonth) => addMonth()}
            enableSwipeMonths={true}
          />
          <View
            style={{
              paddingHorizontal: theme.space.xxl,
              flexDirection: 'row',
              justifyContent: 'space-evenly',
            }}>
            <ActionButton
              loading={loading.bookingAvailabilityBooked}
              disabled={reschedule && !bookingAvailabilitiesBooked?.length}
              title={translate(messages.ok.scope, messages.ok.options)}
              onPress={() =>
                actionFunction({ date: Object.keys(selectedMarkedDates) })
              }
            />
            <ActionButton
              title={translate(
                messages.resetDateTime.scope,
                messages.resetDateTime.options,
              )}
              onPress={resetDateTime}
            />
          </View>
        </View>
      </Modalize>
    );
  },
);

const makeStyles = makeStyleSheet((theme) => ({
  postCodeContainer: {
    padding: theme.space.s,
    margin: theme.space.xxs,
    paddingVertical: theme.space.xxs,
    paddingHorizontal: theme.space.s,
    borderRadius: 50,
    borderColor: `${theme.colors.primary}80`,
    borderWidth: 1,
    backgroundColor: `${theme.colors.primary}20`,
  },
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
}));

export default DatePickerModelizer;
