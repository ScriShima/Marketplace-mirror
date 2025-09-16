/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { mixpanel } from 'containers/App';
import { State } from 'react-native-gesture-handler';
import { AuthHelperState, IUser } from './types';
import HistoryContainerStateActions from 'containers/HistoryContainer/slice/reducers';
export const initialState: AuthHelperState = {
  loading: {
    login: false,
    register: false,
    updateProfile: false,
    checkIsGuest: false,
    updateMyAvatar: false,
    getMyAvatar: false,
    getFacebookLoginLink: false,
    signInAsGuest: false,
    deleteProfile: false,
    getSumSubToken: false,
    updateVerificationStatus: false,
    getVerificationStatus: false,
  },
  error: {
    login: false,
    register: false,
    updateProfile: false,
    checkIsGuest: false,
    updateMyAvatar: false,
    getMyAvatar: false,
    getFacebookLoginLink: false,
    signInAsGuest: false,
    deleteProfile: false,
    getSumSubToken: false,
    updateVerificationStatus: false,
    getVerificationStatus: false,
  },
  token: null,
  user: null,
  userAvatar: null,
  facebookLoginLink: null,
  firstTime: false,
  isGuest: false,
  guestToken: '',
  sumsubToken: '',
  logOut: 1,
  verified: false,
};

export default {
  setFirstTime: (
    state: AuthHelperState,
    { payload: { firstTime } }: PayloadAction<{ firstTime: boolean }>,
  ) => {
    state.firstTime = firstTime;
  },

  updateVerificationStatus: (
    state: AuthHelperState,
    payload: PayloadAction<{ verified: boolean; client_id: string }>,
  ) => {
    state.loading = { ...state.loading, updateVerificationStatus: false };
    state.error = { ...state.error, updateVerificationStatus: false };
  },

  updateVerificationStatusSuccess: (
    state: AuthHelperState,
    { payload: { verified } }: PayloadAction<{ verified: boolean }>,
  ) => {
    state.loading = { ...state.loading, updateVerificationStatus: false };
    state.error = { ...state.error, updateVerificationStatus: false };
    state.verified = verified;
  },

  updateVerificationStatusError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, updateVerificationStatus: false };
    state.error = { ...state.error, updateVerificationStatus: error };
  },

  getVerificationStatus: (
    state: AuthHelperState,
    payload: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getVerificationStatus: false };
    state.error = { ...state.error, getVerificationStatus: false };
  },

  getVerificationStatusSuccess: (
    state: AuthHelperState,
    { payload: { verified } }: PayloadAction<{ verified: boolean }>,
  ) => {
    state.loading = { ...state.loading, getVerificationStatus: false };
    state.error = { ...state.error, getVerificationStatus: false };
    state.verified = verified;
  },

  getVerificationStatusError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getVerificationStatus: false };
    state.error = { ...state.error, getVerificationStatus: error };
  },

  getSumSubToken: (state: AuthHelperState, action: PayloadAction<{}>) => {
    state.loading = { ...state.loading, getSumSubToken: true };
    state.error = { ...state.error, getSumSubToken: false };
  },

  getSumSubTokenSuccess: (
    state: AuthHelperState,
    { payload: { token } }: PayloadAction<{ token: string }>,
  ) => {
    state.loading = { ...state.loading, getSumSubToken: false };
    state.error = { ...state.error, getSumSubToken: false };
    state.sumsubToken = token;
  },

  getSumSubTokenError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getSumSubToken: true };
    state.error = { ...state.error, getSumSubToken: error };
  },

  refreshToken: (state: AuthHelperState, action: PayloadAction<any>) => {},

  refreshTokenSuccess: (
    state: AuthHelperState,
    action: PayloadAction<any>,
  ) => {},

  refreshTokenError: (state: AuthHelperState, action: PayloadAction<any>) => {},

  getFacebookLoginLink: (state: AuthHelperState, action: PayloadAction<{}>) => {
    state.loading = { ...state.loading, getFacebookLoginLink: true };
    state.error = { ...state.error, getFacebookLoginLink: false };
  },
  getFacebookLoginLinkSuccess: (
    state: AuthHelperState,
    { payload: { link } }: PayloadAction<{ link: string }>,
  ) => {
    state.loading = { ...state.loading, getFacebookLoginLink: false };
    state.error = { ...state.error, getFacebookLoginLink: false };
    state.facebookLoginLink = link;
  },
  getFacebookLoginLinkError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getMyAvatar: false };
    state.error = { ...state.error, getMyAvatar: error };
  },

  getMyAvatar: (state: AuthHelperState, action: PayloadAction<{}>) => {
    state.loading = { ...state.loading, getMyAvatar: true };
    state.error = { ...state.error, getMyAvatar: false };
  },

  getMyAvatarSuccess: (
    state: AuthHelperState,
    { payload: { avatar_img } }: PayloadAction<{ avatar_img: string }>,
  ) => {
    state.loading = { ...state.loading, getMyAvatar: false };
    state.error = { ...state.error, getMyAvatar: false };
    state.userAvatar = 'data:image/jpeg;base64,' + avatar_img;
  },

  getMyAvatarError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getMyAvatar: false };
    state.error = { ...state.error, getMyAvatar: error };
  },
  updateMyAvatar: (
    state: AuthHelperState,
    action: PayloadAction<{ avatar_img: string }>,
  ) => {
    state.loading = { ...state.loading, updateMyAvatar: true };
    state.error = { ...state.error, updateMyAvatar: false };
  },

  updateMyAvatarSuccess: (
    state: AuthHelperState,
    { payload: { avatar_img } }: PayloadAction<{ avatar_img: string }>,
  ) => {
    state.loading = { ...state.loading, updateMyAvatar: false };
    state.error = { ...state.error, updateMyAvatar: false };
    state.userAvatar = 'data:image/jpeg;base64,' + avatar_img;
  },

  updateMyAvatarError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, updateMyAvatar: false };
    state.error = { ...state.error, updateMyAvatar: error };
  },

  deleteProfile: (state: AuthHelperState, action: PayloadAction<{}>) => {
    state.loading = { ...state.loading, deleteProfile: true };
    state.error = { ...state.error, deleteProfile: false };
  },

  deleteProfileSuccess: (
    state: AuthHelperState,
    { payload: {} }: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, deleteProfile: false };
    state.error = { ...state.error, deleteProfile: false };
  },

  deleteProfileError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, deleteProfile: false };
    state.error = { ...state.error, deleteProfile: error };
  },

  updateProfile: (
    state: AuthHelperState,
    action: PayloadAction<Partial<AuthHelperState['user']>>,
  ) => {
    state.loading = { ...state.loading, updateProfile: true };
    state.error = { ...state.error, updateProfile: false };
  },

  updateProfileSuccess: (
    state: AuthHelperState,
    {
      payload: { updatedFields, token },
    }: PayloadAction<{ updatedFields: IUser; token: string }>,
  ) => {
    state.loading = { ...state.loading, updateProfile: false };
    state.error = { ...state.error, updateProfile: false };

    state.user = { ...state.user, ...updatedFields };
    state.token = token;
  },

  updateProfileError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, updateProfile: false };
    state.error = { ...state.error, updateProfile: error };
  },
  nullifyGuest: (
    state: AuthHelperState,
    action: PayloadAction<{
      email: string;
    }>,
  ) => {
    state.isGuest = false;
  },

  checkIsGuest: (
    state: AuthHelperState,
    action: PayloadAction<{
      email: string;
    }>,
  ) => {
    state.loading = { ...state.loading, checkIsGuest: true };
    state.error = { ...state.error, checkIsGuest: false };
  },

  checkIsGuestSuccess: (
    state: AuthHelperState,
    { payload: {} }: PayloadAction<{}>,
  ) => {
    state.loading = { ...state.loading, checkIsGuest: false };
    state.error = { ...state.error, checkIsGuest: false };

    state.isGuest = true;
  },

  checkIsGuestError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, checkIsGuest: false };
    state.error = { ...state.error, checkIsGuest: error };
  },

  register: (
    state: AuthHelperState,
    action: PayloadAction<{
      email: string;
      password: string;
      name: string;
      surname: string;
      phone: string;
      sex: 'M' | 'F';
      referred_by: string;
      firebase_token: string;
    }>,
  ) => {
    state.loading = { ...state.loading, register: true };
    state.error = { ...state.error, register: false };
  },

  registerSuccess: (state: AuthHelperState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, register: false };
    state.error = { ...state.error, register: false };
  },

  registerError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, register: false };
    state.error = { ...state.error, register: error };
  },
  signInAsGuest: (
    state: AuthHelperState,
    action: PayloadAction<{
      email: string;
      phone: string;
      name: string;
      firebase_token: string;
    }>,
  ) => {
    state.loading = { ...state.loading, signInAsGuest: true };
    state.error = { ...state.error, signInAsGuest: false };
  },

  signInAsGuestSuccess: (
    state: AuthHelperState,
    action: PayloadAction<{
      token: string;
      guestData: {
        email: string;
        phone: string;
        name: string;
      };
    }>,
  ) => {
    state.loading = { ...state.loading, signInAsGuest: false };
    state.error = { ...state.error, signInAsGuest: false };
    state.guestToken = action.payload.token;
    state.user = action.payload.guestData;
  },

  signInAsGuestError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, signInAsGuest: false };
    state.error = { ...state.error, signInAsGuest: error };
  },

  refreshNotificationToken: (
    state: AuthHelperState,
    action: PayloadAction<{ firebase_token: string }>,
  ) => {},

  singIn: (
    state: AuthHelperState,
    action: PayloadAction<
      | { email: string; password: string; firebase_token: string }
      | {
          provider: string;
          code: string;
          firebase_token: string;
          idToken?: string;
        }
    >,
  ) => {
    state.loading = { ...state.loading, login: true };
    state.error = { ...state.error, login: false };
  },

  signInSuccess: (
    state: AuthHelperState,
    action: PayloadAction<{ user: any; token: string }>,
  ) => {
    state.loading = { ...state.loading, login: false };
    state.error = { ...state.error, login: false };
    state.user = action.payload.user;
    state.token = action.payload.token;
  },

  signInError: (
    state: AuthHelperState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, login: false };
    state.error = { ...state.error, login: error };
  },

  rehydrateToken: (state: AuthHelperState, action: PayloadAction<any>) => {},

  logout: (state: AuthHelperState, action: PayloadAction<any>) => {
    state.token = null;
    state.user = null;
    state.userAvatar = null;
    state.logOut = null;
  },

  persistToken: (
    state: AuthHelperState,
    { payload: { token } }: PayloadAction<{ token: string }>,
  ) => {
    state.token = token;
  },
};
