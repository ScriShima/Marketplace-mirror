/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { mixpanel } from 'containers/App';
import { PaymentContainerState } from './types';

export const initialState: PaymentContainerState = {
  paymentMethod: 'myCards',
  paymentIntent: { id: null, client_secret: '' },
  cards: [],
  mypayments: [],
  selectedCard: '',
  loading: {
    paymentIntent: false,
    cards: false,
    addCard: false,
    stripeApiKey: false,
    removeCard: false,
    paymentDeposit: false,
    mypayment: false,
    balance: false,
    getloyaltyPoints: false,
  },
  error: {
    paymentIntent: false,
    cards: false,
    addCard: false,
    stripeApiKey: false,
    removeCard: false,
    paymentDeposit: false,
    mypayment: false,
    balance: false,
    getloyaltyPoints: false,
  },
  balance: 0,
  removeCardLoading: false,
  stripeApiKey: '',
  loyaltyPoints: '',
};

export default {
  setInitialValues: (
    state: PaymentContainerState,
    action: PayloadAction<any>,
  ) => {
    const buf_key = state.stripeApiKey;
    state = initialState;
    state.stripeApiKey = buf_key;
  },
  removeStripeCard: (
    state: PaymentContainerState,
    action: PayloadAction<{ card_token: string }>,
  ) => {
    state.loading = { ...state.loading, removeCard: true };
    state.error = { ...state.error, removeCard: false };
    state.removeCardLoading = true;
  },

  removeStripeCardSuccess: (
    state: PaymentContainerState,
    { payload: { card_token } }: PayloadAction<{ card_token: string }>,
  ) => {
    state.loading = { ...state.loading, removeCard: false };
    state.error = { ...state.error, removeCard: false };
    state.removeCardLoading = false;
    state.cards = state.cards.filter((item) => item.id !== card_token);
  },

  removeStripeCardError: (
    state: PaymentContainerState,
    { payload: error }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, stripeApiKey: false };
    state.error = { ...state.error, stripeApiKey: error };
    state.removeCardLoading = false;
  },

  getStipeApiKey: (
    state: PaymentContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, stripeApiKey: true };
    state.error = { ...state.error, stripeApiKey: false };
  },

  getStipeApiKeySuccess: (
    state: PaymentContainerState,
    { payload: { stripeApiKey } }: PayloadAction<{ stripeApiKey: string }>,
  ) => {
    state.loading = { ...state.loading, stripeApiKey: false };
    state.error = { ...state.error, stripeApiKey: false };
    state.stripeApiKey = stripeApiKey;
  },

  getStipeApiKeyError: (
    state: PaymentContainerState,
    { payload: error }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, stripeApiKey: false };
    state.error = { ...state.error, stripeApiKey: error };
  },

  setPaymentMethod: (
    state: PaymentContainerState,
    {
      payload: { paymentMethod },
    }: PayloadAction<{ paymentMethod: PaymentContainerState['paymentMethod'] }>,
  ) => {
    state.paymentMethod = paymentMethod;
  },
  setSelectedCard: (
    state: PaymentContainerState,
    { payload: { selectedCard } }: PayloadAction<{ selectedCard: string }>,
  ) => {
    state.selectedCard = selectedCard;
  },

  saveStripeCard: (
    state: PaymentContainerState,
    action: PayloadAction<{ card_token: string }>,
  ) => {
    state.loading = { ...state.loading, addCard: true };
    state.error = { ...state.error, addCard: false };
  },

  saveStripeCardSuccess: (
    state: PaymentContainerState,
    {
      payload: { card },
    }: PayloadAction<{ card: PaymentContainerState['cards'][number] }>,
  ) => {
    state.loading = { ...state.loading, addCard: false };
    state.error = { ...state.error, addCard: false };
    state.cards.push(card);
    // mixpanel.trackWithGroups(
    //   'saveStripeCard',
    //   { cards: state.cards },
    //   { payment: 'saveStripeCardSuccess' },
    // );
  },

  saveStripeCardError: (
    state: PaymentContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, addCard: false };
    state.error = { ...state.error, addCard: error };
    // mixpanel.trackWithGroups(
    //   'saveStripeCard',
    //   { cards: state.cards },
    //   { payment: 'saveStripeCardError' },
    // );
  },

  getStripeCards: (
    state: PaymentContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, cards: true };
    state.error = { ...state.error, cards: false };
  },

  getStripeCardsSuccess: (
    state: PaymentContainerState,
    {
      payload: { cards },
    }: PayloadAction<{ cards: PaymentContainerState['cards'] }>,
  ) => {
    state.loading = { ...state.loading, cards: false };
    state.error = { ...state.error, cards: false };
    state.cards = cards;
  },

  getStripeCardsError: (
    state: PaymentContainerState,
    { payload: error }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, cards: false };
    state.error = { ...state.error, cards: error };
  },

  initPaymentIntent: (
    state: PaymentContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, paymentIntent: false };
    state.error = { ...state.error, paymentIntent: false };
    state.paymentIntent = {
      id: null,
      client_secret: '',
    };
  },

  getPaymentIntent: (
    state: PaymentContainerState,
    action: PayloadAction<{ amount: number; breakdown?: any }>,
  ) => {
    state.loading = { ...state.loading, paymentIntent: true };
    state.error = { ...state.error, paymentIntent: false };
  },

  getPaymentIntentSuccess: (
    state: PaymentContainerState,
    {
      payload: { paymentIntent },
    }: PayloadAction<{ paymentIntent: PaymentContainerState['paymentIntent'] }>,
  ) => {
    state.loading = { ...state.loading, paymentIntent: false };
    state.error = { ...state.error, paymentIntent: false };
    state.paymentIntent = paymentIntent;
  },

  getPaymentIntentError: (
    state: PaymentContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, paymentIntent: false };
    state.error = { ...state.error, paymentIntent: error };
    state.paymentIntent = {
      id: null,
      client_secret: '',
    };
  },

  payDeposit: (
    state: PaymentContainerState,
    action: PayloadAction<{ paymentIntentID: string }>,
  ) => {
    state.loading = { ...state.loading, paymentDeposit: true };
    state.error = { ...state.error, paymentDeposit: false };
  },

  payDepositSuccess: (state: PaymentContainerState) => {
    state.loading = { ...state.loading, paymentDeposit: false };
    state.error = { ...state.error, paymentDeposit: false };
    // mixpanel.trackWithGroups(
    //   'payDeposit',
    //   { paymentIntent: state.paymentIntent },
    //   { payment: 'payDepositSuccess' },
    // );
    state.paymentIntent = {
      id: null,
      client_secret: '',
    };
  },

  payDepositError: (
    state: PaymentContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, paymentDeposit: false };
    state.error = { ...state.error, paymentDeposit: error };
    // mixpanel.trackWithGroups(
    //   'payDeposit',
    //   { paymentIntent: state.paymentIntent },
    //   { payment: 'payDepositError' },
    // );
  },

  getMyPayments: (
    state: PaymentContainerState,
    action: PayloadAction<{ next_page?: string }>,
  ) => {
    state.loading = { ...state.loading, mypayment: true };
    state.error = { ...state.error, mypayment: false };
  },

  getMyPaymentsSuccess: (
    state: PaymentContainerState,
    {
      payload: { mypayments, refresh },
    }: PayloadAction<{
      mypayments: PaymentContainerState['mypayments'];
      refresh: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, mypayment: false };
    state.error = { ...state.error, mypayment: false };
    const oldPayments = state.mypayments?.payments || [];
    state.mypayments = mypayments;
    if (!refresh)
      state.mypayments.payments = [...oldPayments, ...mypayments.payments];
  },

  getMyPaymentsError: (
    state: PaymentContainerState,
    { payload: error }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, mypayment: false };
    state.error = { ...state.error, mypayment: error };
  },
  getMyBalance: (state: PaymentContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, balance: true };
    state.error = { ...state.error, balance: false };
  },

  getMyBalanceSuccess: (
    state: PaymentContainerState,
    {
      payload: { balance },
    }: PayloadAction<{ balance: PaymentContainerState['balance'] }>,
  ) => {
    state.loading = { ...state.loading, balance: false };
    state.error = { ...state.error, balance: false };
    state.balance = balance;
  },

  getMyBalanceError: (
    state: PaymentContainerState,
    { payload: error }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, balance: false };
    state.error = { ...state.error, balance: error };
  },

  getMyLoyaltyPoints: (
    state: PaymentContainerState,
    action: PayloadAction<{ location_id: string }>,
  ) => {
    state.loading = { ...state.loading, getloyaltyPoints: true };
    state.error = { ...state.error, getloyaltyPoints: false };
  },

  getMyLoyaltyPointsSuccess: (
    state: PaymentContainerState,
    {
      payload: { loyaltyPoints },
    }: PayloadAction<{ loyaltyPoints: PaymentContainerState['loyaltyPoints'] }>,
  ) => {
    state.loading = { ...state.loading, getloyaltyPoints: false };
    state.error = { ...state.error, getloyaltyPoints: false };
    state.loyaltyPoints = loyaltyPoints;
  },

  getMyLoyaltyPointsError: (
    state: PaymentContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getloyaltyPoints: false };
    state.error = { ...state.error, getloyaltyPoints: error };
  },
};
