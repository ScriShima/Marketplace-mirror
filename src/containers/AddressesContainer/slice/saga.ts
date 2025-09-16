import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import {
  DEFAULT_API,
  GET_ADDRESSES_API,
  ADD_ADDRESS_API,
  UPDATE_ADDRESS_API,
  DELETE_ADDRESS_API,
} from './api';
import { actions as NavigationProviderActions } from 'providers/NavigationProvider/slice';

export function* deleteAddressFunction({ payload: { id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(DELETE_ADDRESS_API, { id });
    });
    yield put(actions.deleteAddressSuccess({ id }));
  } catch (error) {
    yield put(actions.deleteAddressError(error));
  }
}
export function* getAddressesFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_ADDRESSES_API, payload);
    });
    yield put(actions.getAddressesSuccess({ addresses: response.data }));
  } catch (error) {
    yield put(actions.getAddressesError(error));
  }
}
export function* addAddressFunction({
  payload: {
    address,
    city,
    country_code,
    email,
    name,
    phone,
    postcode,
    state,
    surname,
    is_billing_address,
    is_shipping_address,
  },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      const body = {
        address,
        city,
        country_code,
        email,
        name,
        phone,
        postcode,
        state,
        surname,
        is_billing_address,
        is_shipping_address,
      };
      return await request.runAction(ADD_ADDRESS_API, body);
    });
    yield put(actions.addAddressSuccess({ address: response.data }));
    yield put(NavigationProviderActions.goBack({}));
  } catch (error) {
    console.log(error);
    yield put(actions.addAddressError({ error }));
  }
}

export function* updateAddressFunction({ payload: { address } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(UPDATE_ADDRESS_API, { ...address });
    });
    yield put(
      actions.updateAddressSuccess({
        id: address.id,
        updatedFields: response.data?.new,
      }),
    );
    yield put(NavigationProviderActions.goBack({}));
  } catch (error) {
    yield put(actions.updateAddressError({ error }));
  }
}

export default function* Saga() {
  yield takeLatest(actions.updateAddress, updateAddressFunction);
  yield takeLatest(actions.addAddress, addAddressFunction);
  yield takeLatest(actions.deleteAddress, deleteAddressFunction);
  yield takeLatest(actions.getAddresses, getAddressesFunction);
}
