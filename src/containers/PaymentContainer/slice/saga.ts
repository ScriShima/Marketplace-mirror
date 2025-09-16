import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as NavigationProviderActions } from 'providers/NavigationProvider/slice';
import {
  GET_PAYMENT_INTENT_API,
  GET_STRIPE_CARDS_API,
  SAVE_STRIPE_CARD_API,
  GET_STIPE_API_KEY_API,
  REMOVE_STRIPE_CARD_API,
  GET_DEPOSIT_PAYMENT_API,
  GET_MY_PAYMENTS_API,
  GET_BALANCE_API,
  GET_MP_AVAILABLE_LOYALTY_POINTS,
} from './api';
import { showAlertAction } from 'providers/AlertsProvider/actions';

export function* getPaymentIntentFunction({
  payload: { amount, breakdown },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_PAYMENT_INTENT_API, {
        amount,
        breakdown,
      });
    });
    yield put(
      actions.getPaymentIntentSuccess({
        paymentIntent: {
          id: response?.data?.id,
          client_secret: response?.data?.client_secret,
        },
      }),
    );
  } catch (error) {
    console.log(error);
    yield put(actions.getPaymentIntentError({ error }));
  }
}

export function* getStripeCardsFunction() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_STRIPE_CARDS_API, {});
    });

    const cards = response?.data?.data || [];
    const uniqueIds = <string[]>[];

    const filteredCards = cards.filter((element: any) => {
      const isDuplicate = uniqueIds.includes(element.fingerprint);

      if (!isDuplicate) {
        uniqueIds.push(element.fingerprint);

        return true;
      }

      return false;
    });

    yield put(actions.getStripeCardsSuccess({ cards: filteredCards }));
  } catch (error) {
    yield put(actions.getStripeCardsError({ error }));
  }
}

export function* saveStripeCardFunction({
  payload: { card_token },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(SAVE_STRIPE_CARD_API, { card_token });
    });
    yield put(actions.saveStripeCardSuccess({ card: response.data }));

    yield put(NavigationProviderActions.goBack({}));

    if (response?.data?.id) {
      yield put(actions.setSelectedCard({ selectedCard: response.data.id }));
    }
  } catch (error) {
    yield put(actions.saveStripeCardError({ error }));
  }
}

export function* getStipeApiKeyFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_STIPE_API_KEY_API, payload);
    });
    yield put(
      actions.getStipeApiKeySuccess({
        stripeApiKey: response?.data?.stripe_connect_stripe_publishable_key,
      }),
    );
  } catch (error) {
    yield put(actions.getStipeApiKeyError({ error }));
  }
}
export function* removeStripeCardFunction({
  payload: { card_token },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(REMOVE_STRIPE_CARD_API, { card_token });
    });
    yield put(actions.removeStripeCardSuccess({ card_token }));
    yield put(actions.getStripeCards({}));
  } catch (error) {
    yield put(actions.removeStripeCardError({ error }));
  }
}

export function* payDepositFunction({
  payload: { paymentIntentID },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_DEPOSIT_PAYMENT_API, {
        paymentIntentID,
      });
    });

    yield put(actions.getMyPayments({}));

    yield put(actions.payDepositSuccess());
    yield put(
      showAlertAction({
        title: response.data.message,
        duration: 5000,
        gravity: 'top',
        type: 'success',
      }),
    );
    yield put(NavigationProviderActions.goBack({}));
  } catch (error) {
    console.log(error);
    yield put(actions.payDepositError({ error }));
  }
}

export function* getBalanceFunction({ payload: {} }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_BALANCE_API, {});
    });
    yield put(
      actions.getMyBalanceSuccess({
        balance: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getMyPaymentsError({ error }));
  }
}

export function* getMyPaymentsFunction({ payload: { next_page } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_PAYMENTS_API, { next_page });
    });
    yield put(
      actions.getMyPaymentsSuccess({
        mypayments: response.data,
        refresh: !next_page,
      }),
    );
  } catch (error) {
    yield put(actions.getMyPaymentsError({ error }));
  }
}

export function* getLoyaltyPointsFunction({ payload: {} }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MP_AVAILABLE_LOYALTY_POINTS, {});
    });
    yield put(
      actions.getMyLoyaltyPointsSuccess({
        loyaltyPoints: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getMyPaymentsError({ error }));
  }
}

export default function* Saga() {
  yield takeLatest(actions.removeStripeCard, removeStripeCardFunction);
  yield takeLatest(actions.getStipeApiKey, getStipeApiKeyFunction);
  yield takeLatest(actions.saveStripeCard, saveStripeCardFunction);
  yield takeLatest(actions.getStripeCards, getStripeCardsFunction);
  yield takeLatest(actions.getPaymentIntent, getPaymentIntentFunction);
  yield takeLatest(actions.payDeposit, payDepositFunction);
  yield takeLatest(actions.getMyPayments, getMyPaymentsFunction);
  yield takeLatest(actions.getMyBalance, getBalanceFunction);
  yield takeLatest(actions.getMyLoyaltyPoints, getLoyaltyPointsFunction);
}
