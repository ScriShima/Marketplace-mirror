import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { GET_POST_CODES_API, GET_POST_CODE_ADDRESS_API } from './api';

export function* getPostCodesFunction({ payload: { search } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_POST_CODES_API, { search });
    });
    if (response.type == 'error') {
      yield put(actions.getPostCodesError({ error: response.message }));
    } else {
      yield put(
        actions.getPostCodesSuccess({ postCodesresponse: response.data }),
      );
    }
  } catch (error) {
    yield put(actions.getPostCodesError({ error }));
  }
}

export function* getAddressByPostCodeFunction({
  payload: { postcode },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_POST_CODE_ADDRESS_API, { postcode });
    });
    yield put(
      actions.getAddressByPostCodeSuccess({
        allAddresses: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getAddressByPostCodeError({ error }));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getPostCodes, getPostCodesFunction);
  yield takeLatest(actions.getAddressByPostCode, getAddressByPostCodeFunction);
}
