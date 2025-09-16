import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as CurrentBookingActions } from 'containers/CurrentBooking/slice';

import {
  GET_LOCATIONS_API,
  GET_LOCATION_API,
  GET_REVIEWS_API,
  GET_MARKET_PLACE_TAGS_API,
  GET_LOCATIONS_BY_SERVICE_CATEGORY_API,
  GET_NEARBY_LOCATION_API,
  SET_MY_LOCATION,
  GET_LOCATIONS_MAP_API,
} from './api';
import { loadState, saveState } from 'utils/localStorage';
import Geolocation from '@react-native-community/geolocation';

export function* getLocationsFunction({ payload }: AnyAction) {
  try {
    yield put(actions.updateMyLocation({}));

    let requestData = payload;
    const { data: response } = yield call(async () => {
      const myLocation = await loadState('myLocation');
      if (myLocation) {
        requestData = { ...requestData, ...myLocation };
      }
      return await request.runAction(GET_LOCATIONS_API, payload);
    });
    yield put(actions.getLocationsSuccess({ locations: response.data.items }));
  } catch (error) {
    yield put(actions.getLocationsError({ error }));
  }
}

export function* getRecentlyViewedLocationsFunction({
  payload: { location_id },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATION_API, { location_id });
    });

    yield put(
      actions.getRecentlyViewedLocationsSuccess({
        recentlyViewedLocations: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getRecentlyViewedLocationsError({ error }));
  }
}

export function* getLocationsByServiceCategoryFunction({
  payload: { category_id },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATIONS_BY_SERVICE_CATEGORY_API, {
        category_id,
      });
    });
    yield put(
      actions.getLocationsByCategorySuccess({
        locationsByCategory: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getLocationsByCategoryError({ error }));
  }
}

export function* searchLocationsFunction({
  payload: {
    page,
    limit,
    search_tags,
    search_postcode,
    search_type,
    price_min,
    max_price,
    min_rating,
    order_by,
    search_category,
    search_date_from,
    search_date_to,
    search_time_from,
    search_time_to,
    search_services,
    search_treatment,
    only_offers,
    location_name,
    refresh,
  },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATIONS_API, {
        page,
        limit,
        location_name,
        search_tags,
        search_postcode,
        search_type: search_type || null,
        price_min: price_min || 0,
        max_price,
        min_rating,
        order_by,
        search_categoty: search_category,
        search_treatment,
        search_date_from: search_date_from || null,
        search_date_to,
        search_time_from: search_time_from || null,
        search_time_to: search_time_to || null,
        search_services,
        only_offers,
      });
    });
    console.log(response.data, 'RESPONSE-------------------------');
    yield put(
      actions.searchLocationsSuccess({
        searchLocations: response.data,
        refresh,
      }),
    );
  } catch (error) {
    yield put(actions.searchLocationsError({ error }));
  }
}
export function* getLocationFunction({ payload: { location_id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATION_API, { location_id });
    });
    yield put(actions.getLocationSuccess({ location: response.data }));

    //:W1C1DU
  } catch (error) {
    yield put(actions.getLocationError({ error }));
  }
}

export function* getLocationsByMapCategoryFunction({
  payload: { categories, sections },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_LOCATIONS_MAP_API, {
        categories,
        sections,
      });
    });

    yield put(
      actions.getLocationsByMapCategorySuccess({
        locations: response.data.items[0].categories[0]?.locations?.items || [],
      }),
    );
  } catch (error) {
    yield put(actions.getLocationsByMapCategoryError({ error }));
  }
}

export function* getLocationsByMapFunction({
  payload: { longitude, latitude, distance },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_NEARBY_LOCATION_API, {
        longitude,
        latitude,
        distance,
      });
    });
    yield put(actions.getLocationsByMapSuccess({ locations: response.data }));
  } catch (error) {
    yield put(actions.getLocationsByMapError({ error }));
  }
}

export function* getReviewsFunction({ payload: { location_id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_REVIEWS_API, { location_id });
    });
    yield put(actions.getReviewsSuccess({ reviews: response.data }));
  } catch (error) {
    yield put(actions.getReviewsError({ error }));
  }
}
export function* getMarketPlaceTagsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MARKET_PLACE_TAGS_API, payload);
    });
    yield put(
      actions.getMarketPlaceTagsSuccess({ marketplaceTags: response.data }),
    );
  } catch (error) {
    yield put(actions.getMarketPlaceTagsError({ error }));
  }
}
export function* setMyLocation({ payload }: AnyAction) {
  try {
    const { latitude, longitude } = payload.coords;
    const { data: response } = yield call(async () => {
      return await request.runAction(SET_MY_LOCATION, {
        latitude,
        longitude,
      });
    });
    yield put(
      actions.setMyLocationSuccess({ myLocation: { latitude, longitude } }),
    );
  } catch (error) {
    yield put(actions.setMyLocationError({ error }));
  }
}

export function* updateMyLocation({}: AnyAction) {
  try {
    let coords = <any>{};

    const { data: response } = yield call(async () => {
      const myLocation = await loadState('myLocation');
      if (myLocation) {
        Geolocation.getCurrentPosition(
          (data) => (coords = data.coords),
          (error) => {},
        );
        await saveState('myLocation', coords);
      }

      return await request.runAction(SET_MY_LOCATION, {
        ...coords,
      });
    });
    yield put(actions.updateMyLocationSuccess({ myLocation: { ...coords } }));
  } catch (error) {
    yield put(actions.updateMyLocationError({ error }));
  }
}

export default function* Saga() {
  yield takeLatest(actions.getMarketPlaceTags, getMarketPlaceTagsFunction);
  yield takeLatest(actions.getReviews, getReviewsFunction);
  yield takeLatest(actions.getLocation, getLocationFunction);
  yield takeLatest(actions.getLocations, getLocationsFunction);
  yield takeLatest(actions.searchLocations, searchLocationsFunction);
  yield takeLatest(actions.getLocationsByMap, getLocationsByMapFunction);
  yield takeLatest(
    actions.getLocationsByMapCategory,
    getLocationsByMapCategoryFunction,
  );

  yield takeLatest(
    actions.getRecentlyViewedLocations,
    getRecentlyViewedLocationsFunction,
  );
  yield takeLatest(
    actions.getLocationsByCategory,
    getLocationsByServiceCategoryFunction,
  );
  yield takeLatest(actions.setMyLocation, setMyLocation);
}
