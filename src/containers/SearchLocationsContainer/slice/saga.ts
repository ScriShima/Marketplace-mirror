import AsyncStorage from '@react-native-async-storage/async-storage';

import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { DEFAULT_API } from './api';

export function* persistSearchHistory({ payload: { text } }: AnyAction) {
  try {
    if (text != '') {
      const listAsString: string = yield call(async () => {
        return await AsyncStorage.getItem('search_history');
      });

      if (listAsString) {
        const list = JSON.parse(listAsString);
        yield put(
          actions.rehydrateSearchHistorySuccess({
            searchHistory: [text]
              .concat(list)
              .filter((v, i, a) => a.indexOf(v) === i)
              .slice(0, 5),
          }),
        );
        yield call(async () => {
          await AsyncStorage.setItem(
            'search_history',
            JSON.stringify(
              [text]
                .concat(list)
                .filter((v, i, a) => a.indexOf(v) === i)
                .slice(0, 5),
            ),
          );
        });
      } else {
        yield put(
          actions.rehydrateSearchHistorySuccess({ searchHistory: [text] }),
        );
        yield call(async () => {
          await AsyncStorage.setItem('search_history', JSON.stringify([text]));
        });
      }
    }
  } catch (error) {}
}

export function* rehydrateSearchHistory() {
  try {
    const listAsString: string = yield call(async () => {
      return await AsyncStorage.getItem('search_history');
    });

    if (listAsString) {
      const list = JSON.parse(listAsString);
      yield put(actions.rehydrateSearchHistorySuccess({ searchHistory: list }));
    }
  } catch (error) {}
}

export default function* Saga() {
  yield takeLatest(actions.persistSearchHistory, persistSearchHistory);
  yield takeLatest(actions.rehydrateSearchHistory, rehydrateSearchHistory);
}
