import { selectors } from 'containers/CurrentBooking/slice';

import { IBooking } from 'containers/CurrentBooking/slice/types';
import { format } from 'date-fns';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all, select } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as currentBookingActions } from 'containers/CurrentBooking/slice';
import { GET_BOOKING_AVAILABILITY_API } from './api';

export function* getBookingAvailabilityBookedFunction({
  payload: { date, services, location_id },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_BOOKING_AVAILABILITY_API, {
        location_id,
        services,
        date,
      });
    });

    const timeRange = (response.data || [])
      .reduce((acc: Array<{ time: string; selected: boolean }>, staff: any) => {
        return [
          ...new Map(
            acc.concat(staff.hours).map((time) => [time, time]),
          ).values(),
        ];
      }, [])
      .map((time: string) => ({
        time,
        selected: false,
        noShow: false,
      }));

    yield put(
      actions.getBookingAvailabilityBookedSuccess({
        location_id,
        services,
        bookingAvailabilities: response.data,
        timeRange,
      }),
    );
  } catch (error) {
    console.log(error);

    yield put(actions.getBookingAvailabilityBookedError(error));
  }
}

export function* getBookingAvailabilityFunction({}: AnyAction) {
  const booking: IBooking = yield select(selectors.booking);
  const tomorrow = new Date(booking.date).setDate(booking.date.getDate() + 1);

  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_BOOKING_AVAILABILITY_API, {
        location_id: booking.location?.id,
        services: booking.services.map((service) => service.id),
        date: format(booking.date, 'yyyy-MM-dd'),
      });
    });

    const timeRange = (response.data || [])
      .reduce((acc: Array<{ time: string; selected: boolean }>, staff: any) => {
        return [
          ...new Map(
            acc.concat(staff.hours).map((time) => [time, time]),
          ).values(),
        ];
      }, [])
      .map((time: string) => ({
        time,
        selected: false,
        noShow: false,
      }));

    if (
      timeRange.length == 0 &&
      booking.date.getDate() === new Date().getDate()
    ) {
      yield put(
        currentBookingActions.setBookingDate({
          date: new Date(tomorrow),
        }),
      );
    } else {
      yield put(
        actions.getBookingAvailabilitySuccess({
          bookingAvailabilities: response.data,
          timeRange,
        }),
      );
    }
  } catch (error) {
    if (booking.date.getDate() === new Date().getDate()) {
      yield put(
        currentBookingActions.setBookingDate({
          date: new Date(tomorrow),
        }),
      );
    } else {
      yield put(actions.getBookingAvailabilityError(error));
    }
  }
}
export default function* Saga() {
  yield takeLatest(
    actions.getBookingAvailability,
    getBookingAvailabilityFunction,
  );
  yield takeLatest(
    actions.getBookingAvailabilityBooked,
    getBookingAvailabilityBookedFunction,
  );
}
