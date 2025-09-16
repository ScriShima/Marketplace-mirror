/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import {
  CouponOffer,
  GiftCard,
  ReferalContainerState,
  ReferalLink,
  Voucher,
} from './types';

export const initialState: ReferalContainerState = {
  loading: {
    getMyReferalLink: false,
    getCouponOffers: false,
    getAllGiftCards: false,
    getVouchers: false,
    buyVoucher: false,
    getReferrals: false,
  },
  error: {
    getMyReferalLink: false,
    getCouponOffers: false,
    getAllGiftCards: false,
    getVouchers: false,
    buyVoucher: false,
    getReferrals: false,
  },
  link: {
    referralLink: '',
    referrals: 0,
    referralsTotal: 0,
    referralCode: '',
  },
  couponOffers: [],
  allGiftCards: [],
  vouchers: [],
  refferals: [],
};

export default {
  getReferrals: (state: ReferalContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, getReferrals: true };
    state.error = { ...state.error, getReferrals: false };
  },

  getReferralsSuccess: (
    state: ReferalContainerState,
    { payload: { refferals } }: PayloadAction<{ refferals: any[] }>,
  ) => {
    state.loading = { ...state.loading, getReferrals: false };
    state.error = { ...state.error, getReferrals: false };
    state.refferals = refferals;
  },

  getReferralsError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getReferrals: true };
    state.error = { ...state.error, getReferrals: error };
  },
  getMyReferalLink: (
    state: ReferalContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getMyReferalLink: true };
    state.error = { ...state.error, getMyReferalLink: false };
  },

  getMyReferalLinkSuccess: (
    state: ReferalContainerState,
    { payload: { link } }: PayloadAction<{ link: ReferalLink }>,
  ) => {
    state.loading = { ...state.loading, getMyReferalLink: false };
    state.error = { ...state.error, getMyReferalLink: false };
    state.link = link;
  },

  getMyReferalLinkError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getMyReferalLink: true };
    state.error = { ...state.error, getMyReferalLink: error };
  },
  getCouponOffers: (
    state: ReferalContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getCouponOffers: true };
    state.error = { ...state.error, getCouponOffers: false };
  },

  getCouponOffersSuccess: (
    state: ReferalContainerState,
    {
      payload: { couponOffers },
    }: PayloadAction<{ couponOffers: CouponOffer[] }>,
  ) => {
    state.loading = { ...state.loading, getCouponOffers: false };
    state.error = { ...state.error, getCouponOffers: false };
    state.couponOffers = couponOffers;
  },

  getCouponOffersError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getCouponOffers: true };
    state.error = { ...state.error, getCouponOffers: error };
  },
  getVouchers: (state: ReferalContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, getVouchers: true };
    state.error = { ...state.error, getVouchers: false };
  },

  getVouchersSuccess: (
    state: ReferalContainerState,
    { payload: { vouchers } }: PayloadAction<{ vouchers: Voucher[] }>,
  ) => {
    state.loading = { ...state.loading, getVouchers: false };
    state.error = { ...state.error, getVouchers: false };
    state.vouchers = vouchers;
  },

  getVouchersError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getVouchers: false };
    state.error = { ...state.error, getVouchers: error };
  },
  getAllGiftCards: (
    state: ReferalContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getAllGiftCards: true };
    state.error = { ...state.error, getAllGiftCards: false };
  },

  getAllGiftCardsSuccess: (
    state: ReferalContainerState,
    { payload: { allGiftCards } }: PayloadAction<{ allGiftCards: GiftCard[] }>,
  ) => {
    state.loading = { ...state.loading, getAllGiftCards: false };
    state.error = { ...state.error, getAllGiftCards: false };
    state.allGiftCards = allGiftCards;
  },

  getAllGiftCardsError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getAllGiftCards: false };
    state.error = { ...state.error, getAllGiftCards: error };
  },

  buyVoucher: (
    state: ReferalContainerState,
    action: PayloadAction<{
      message: string;
      email: string;
      id: string | number;
      stripePaymentID: string;
    }>,
  ) => {
    state.loading = { ...state.loading, buyVoucher: true };
    state.error = { ...state.error, buyVoucher: false };
  },
  buyVoucherSuccess: (
    state: ReferalContainerState,
    { payload: {} }: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, buyVoucher: false };
    state.error = { ...state.error, buyVoucher: false };
  },
  buyVoucherError: (
    state: ReferalContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, buyVoucher: false };
    state.error = { ...state.error, buyVoucher: error };
  },
};
