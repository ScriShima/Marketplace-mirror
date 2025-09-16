import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all, takeEvery } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { GET_LOCATIONS_TYPES_API, GET_TOP_RATED_LOCATIONS_API } from './api';

export function* getLocationsTypesFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATIONS_TYPES_API, payload);
    });
    yield put(
      actions.getLocationsTypesSuccess({ locationsTypes: response.data }),
    );
    yield all([
      ...(response.data || []).map((type: any) =>
        put(actions.getTopRatedLocations({ type })),
      ),
    ]);
  } catch (error) {
    yield put(actions.getLocationsTypesError({ error }));
  }
}
export function* getTopRatedLocationsFunction({
  payload: { type },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_TOP_RATED_LOCATIONS_API, { type });
    });
    yield put(
      actions.getTopRatedLocationsSuccess({ type, locations: response.data }),
    );
  } catch (error) {
    yield put(actions.getTopRatedLocationsError({ type, error }));
  }
}
export default function* Saga() {
  yield takeEvery(actions.getTopRatedLocations, getTopRatedLocationsFunction);
  yield takeLatest(actions.getLocationsTypes, getLocationsTypesFunction);
}
