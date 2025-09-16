import { AnyAction } from 'redux';
import { call, takeLatest, put, all, select } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as locationActions } from '../../LocationsContainer/slice';

import {
  GET_SERVICES_SECTIONS_API,
  GET_SERVICES_CATEGORIES_API,
  GET_SERVICES_API,
  GET_MOST_POPULAR_TREATMENTS_API,
  GET_SERVICES_TREE_API,
  GET_LOCATIONS_MAP_API,
} from './api';
import { selectors as currentBookingSelectors } from 'containers/CurrentBooking/slice';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { loadState } from 'utils/localStorage';

export function* getServicesSectionsFunction({
  payload: { location_id },
}: AnyAction) {
  try {
    yield put(locationActions.updateMyLocation({}));
    let requestData = <any>{};
    const { data: response } = yield call(async () => {
      const myLocation = await loadState('myLocation');
      if (myLocation) {
        requestData = { ...requestData, ...myLocation };
      }
      return await request.runAction(GET_SERVICES_SECTIONS_API, {
        location_id,
      });
    });
    yield put(
      actions.getServicesSectionsSuccess({ servicesSections: response.data }),
    );
  } catch (error) {
    yield put(actions.getServicesSectionsError({ error }));
  }
}

export function* getServicesCategoriesFunction({
  payload: { section_id },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_SERVICES_CATEGORIES_API, {
        section_id,
      });
    });

    yield put(
      actions.getServicesCategoriesSuccess({
        servicesCategories: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getServicesCategoriesError({ error }));
  }
}

export function* getServicesFunction({
  payload: { location_id, limit, offset, search },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_SERVICES_API, {
        location_id,
        limit,
        offset,
        search,
      });
    });

    yield put(actions.getServicesSuccess({ services: response.data }));
  } catch (error) {
    yield put(actions.getServicesError({ error }));
  }
}

export function* getCurrentLocationMapFunction({ payload }: AnyAction) {
  try {
    yield put(locationActions.updateMyLocation({}));
    let requestData = <any>{};

    const { data: response } = yield call(async () => {
      const myLocation = await loadState('myLocation');
      if (myLocation) {
        requestData = { ...requestData, ...myLocation };
      }
      return await request.runAction(GET_LOCATIONS_MAP_API, payload);
    });
    yield put(
      actions.getCurrentLocationMapSuccess({
        currentLocationMap: response?.data,
      }),
    );
  } catch (error) {
    yield put(actions.getCurrentLocationMapError({ error }));
  }
}

export function* getLocationsMapFunction({ payload }: AnyAction) {
  try {
    let requestData = payload;

    const { data: response } = yield call(async () => {
      const myLocation = await loadState('myLocation');
      if (myLocation) {
        requestData = { ...requestData, ...myLocation };
      }
      return await request.runAction(GET_LOCATIONS_MAP_API, {
        ...requestData,
        alternative: 1,
      });
    });

    yield put(
      actions.getLocationsMapSuccess({
        locationsMap: response?.data.items,
        discounted: requestData.discounted_only,
        page: response.data.categories_total_pages,
        refresh: requestData.refresh,
      }),
    );
  } catch (error) {
    yield put(actions.getLocationsMapError({ error }));
  }
}
export function* getMostPopularTreatmentsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MOST_POPULAR_TREATMENTS_API, payload);
    });
    yield put(
      actions.getMostPopularTreatmentsSuccess({
        popularTreatements: response?.data,
      }),
    );
  } catch (error) {
    yield put(actions.getMostPopularTreatmentsError({ error }));
  }
}
export function* getServicesTreeFunction({
  payload: { location_id },
}: AnyAction) {
  const booking: IBooking = yield select(currentBookingSelectors.booking);

  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_SERVICES_TREE_API, { location_id });
    });

    yield put(
      actions.getServicesTreeSuccess({
        servicesTree: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getServicesTreeError({ error }));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getServicesTree, getServicesTreeFunction);
  yield takeLatest(
    actions.getMostPopularTreatments,
    getMostPopularTreatmentsFunction,
  );
  yield takeLatest(actions.getServices, getServicesFunction);
  yield takeLatest(
    actions.getServicesCategories,
    getServicesCategoriesFunction,
  );
  yield takeLatest(actions.getLocationsMap, getLocationsMapFunction);
  yield takeLatest(
    actions.getCurrentLocationMap,
    getCurrentLocationMapFunction,
  );

  yield takeLatest(actions.getServicesSections, getServicesSectionsFunction);
}
