import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import {
  GET_FAVORITE_LOCATIONS,
  ADD_TO_FAVORITE_LOCATIONS,
  REMOVE_FROM_FAVORITE_LOCATIONS,
} from './api';

export function* setLocationFavorites() {
  try {
    const { data: apiResponse } = yield call(async () => {
      return await request.runAction(GET_FAVORITE_LOCATIONS, {});
    });

    yield put(
      actions.setLocationFavoritesSuccess({ favourites: apiResponse.data }),
    );
  } catch (error) {
    yield put(actions.setLocationFavoritesError(error));
  }
}
export function* saveToFavourites({ payload: { location } }: AnyAction) {
  try {
    const location_id = location.id;
    yield call(async () => {
      return await request.runAction(ADD_TO_FAVORITE_LOCATIONS, {
        location_id,
      });
    });

    yield put(
      actions.setLocationFavoritesSuccess({
        favourites: location,
        refresh: true,
      }),
    );
  } catch (error) {}
}

export function* removeFromFavourites({ payload }: AnyAction) {
  try {
    yield call(async () => {
      return await request.runAction(REMOVE_FROM_FAVORITE_LOCATIONS, {
        location_id: payload.locationId,
      });
    });

    yield put(
      actions.setLocationFavoritesSuccess({
        favourites: payload.locationId,
        remove: true,
      }),
    );
  } catch (error) {}
}

export default function* Saga() {
  yield takeLatest(actions.setLocationFavorites, setLocationFavorites);
  yield takeLatest(actions.saveToFavourites, saveToFavourites);
  yield takeLatest(actions.removeFromFavourites, removeFromFavourites);
}
