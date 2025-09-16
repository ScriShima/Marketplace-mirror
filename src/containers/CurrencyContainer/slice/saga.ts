import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { GET_CURRENCY_API } from './api';

export function* getCurrencyFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_CURRENCY_API, payload);
    });
    yield put(
      actions.getCurrencySuccess({
        currency: {
          code: response?.data?.currency_code || '',
          prefix: response?.data?.currency_prefix || '',
          suffix: response?.data?.currency_suffix || '',
        },
      }),
    );
  } catch (error) {
    yield put(actions.getCurrencyError({ error }));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getCurrency, getCurrencyFunction);
}
