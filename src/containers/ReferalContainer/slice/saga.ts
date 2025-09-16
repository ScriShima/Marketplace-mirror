import { showAlertAction } from 'providers/AlertsProvider/actions';

import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import {
  GET_ALL_GIFT_CARDS,
  GET_COUPON_OFFERS,
  GET_MY_CODE,
  BUY_VOUCHER,
  GET_VOUCHERS,
  GET_REFERRALS,
} from './api';
import { actions as NavigationProviderActions } from 'providers/NavigationProvider/slice';

export function* getVouchers({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_VOUCHERS, payload);
    });

    yield put(actions.getVouchersSuccess({ vouchers: response.data }));
  } catch (error) {
    yield put(actions.getVouchersError(error));
  }
}

export function* getReferrals({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_REFERRALS, payload);
    });

    yield put(actions.getReferralsSuccess({ refferals: response.data }));
  } catch (error) {
    yield put(actions.getReferralsError(error));
  }
}

export function* getAllGiftCardsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_ALL_GIFT_CARDS, payload);
    });

    yield put(actions.getAllGiftCardsSuccess({ allGiftCards: response.data }));
  } catch (error) {
    yield put(actions.getAllGiftCardsError(error));
  }
}
export function* buyVoucherFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(BUY_VOUCHER, { ...payload, isGift: true });
    });
    yield put(
      showAlertAction({
        title: response.data.notes,
        duration: 3000,
        gravity: 'top',
        type: 'success',
      }),
    );
    yield put(actions.buyVoucherSuccess({}));
    yield put(NavigationProviderActions.goBack({}));
  } catch (error) {
    console.log(error);
    yield put(actions.buyVoucherError(error));
  }
}
export function* getMyReferralCode({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_CODE, payload);
    });
    const { referral_link, referrals, referrals_total, referral_code } =
      response.data;
    const returnData = {
      referralLink: referral_link,
      referrals,
      referralsTotal: referrals_total,
      referralCode: referral_code,
    };
    yield put(actions.getMyReferalLinkSuccess({ link: returnData }));
  } catch (error) {
    yield put(actions.getMyReferalLinkError(error));
  }
}

export function* getCouponOffersFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_COUPON_OFFERS, payload);
    });

    yield put(actions.getCouponOffersSuccess({ couponOffers: response.data }));
  } catch (error) {
    yield put(actions.getCouponOffersError(error));
  }
}

export default function* Saga() {
  yield takeLatest(actions.getMyReferalLink, getMyReferralCode);
  yield takeLatest(actions.getCouponOffers, getCouponOffersFunction);
  yield takeLatest(actions.getAllGiftCards, getAllGiftCardsFunction);
  yield takeLatest(actions.getVouchers, getVouchers);
  yield takeLatest(actions.buyVoucher, buyVoucherFunction);
  yield takeLatest(actions.getReferrals, getReferrals);
}
