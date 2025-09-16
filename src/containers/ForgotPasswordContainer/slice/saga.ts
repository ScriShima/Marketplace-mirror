import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { PASSWORD_RESET } from './api';

export function* getMyPassword({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(PASSWORD_RESET, payload);
    });
    yield put(actions.getMyPasswordSuccess());
  } catch (error) {
    console.log(error);
    yield put(actions.getMyPasswordError(error));
  }
}

export default function* Saga() {
  yield takeLatest(actions.getMyPassword, getMyPassword);
}
