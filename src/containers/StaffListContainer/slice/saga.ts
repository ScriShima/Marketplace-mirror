import AsyncStorage from '@react-native-async-storage/async-storage';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { selectors } from 'containers/CurrentBooking/slice';

import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all, select } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { GET_STAFF_LIST_API } from './api';

export function* getStaffListFunction() {
  const booking: IBooking = yield select(selectors.booking);

  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_STAFF_LIST_API, {
        location_id: booking.location?.id,
      });
    });
    yield put(actions.getStaffListSuccess({ staffList: response.data }));
  } catch (error) {
    yield put(actions.getStaffListError(error));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getStaffList, getStaffListFunction);
}
