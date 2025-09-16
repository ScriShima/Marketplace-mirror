import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Linking } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as historyContainerActions } from '../../HistoryContainer/slice';
import { actions as NavigationProviderActions } from 'providers/NavigationProvider/slice';
import { actions as paymentContainerActions } from '../../PaymentContainer/slice';

import {
  LOGIN,
  REGISTER,
  UPDATE_PROFILE_API,
  REFRESH_TOKEN_API,
  UPDATE_MY_AVATAR,
  GET_MY_AVATAR,
  SIGN_IN_AS_GUEST,
  DELETE_MY_PROFILE,
  CHECK_IS_GUEST,
  GET_SUM_SUB_ACCESS_TOKEN,
  GET_VERIFICATION_STATUS,
  UPDATE_VERIFICATION_STATUS,
} from './api';
import jwt_decode from 'jwt-decode';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { SCREENS } from 'navigators/constants';

export function* updateVerificationStatus({
  payload: { verified, client_id },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(UPDATE_VERIFICATION_STATUS, {
        client_id,
        verification_status: verified,
      });
    });
    if (response.type == 'error') {
      yield put(actions.updateVerificationStatusError(response));
    } else {
      yield put(actions.updateVerificationStatusSuccess({ verified }));
      yield put(
        showAlertAction({
          title: response.type,
          duration: 5000,
          gravity: 'top',
          type: 'success',
        }),
      );
    }
  } catch (error) {
    yield put(actions.updateVerificationStatusError({ error }));
  }
}
export function* getVerificationStatus({ payload: { client_id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_VERIFICATION_STATUS, {
        client_id,
      });
    });
    if (response.type == 'error') {
      yield put(actions.getVerificationStatusError(response));
    } else {
      yield put(
        actions.getVerificationStatusSuccess({
          verified: !!Number(response.data?.[0]?.verification_status),
        }),
      );
      yield put(
        showAlertAction({
          title: response.type,
          duration: 5000,
          gravity: 'top',
          type: 'success',
        }),
      );
    }
  } catch (error) {
    yield put(actions.getVerificationStatusError({ error }));
  }
}
export function* getSumSubTokenFunction({ payload: { id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_SUM_SUB_ACCESS_TOKEN, {
        user_id: id,
      });
    });
    if (response?.data?.token) {
      yield put(actions.getSumSubTokenSuccess({ token: response.data.token }));
    } else {
      yield put(actions.getSumSubTokenError({ error }));
    }
  } catch (error) {
    yield put(actions.getSumSubTokenError({ error }));
  }
}

export function* updateMyAvatar({ payload: { avatar_img } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(UPDATE_MY_AVATAR, {
        avatar_img,
      });
    });
    if (response.type == 'error') {
      yield put(actions.updateMyAvatarError(response));
    } else {
      yield put(actions.updateMyAvatarSuccess({ avatar_img: avatar_img }));
      yield put(
        showAlertAction({
          title: response.type,
          duration: 5000,
          gravity: 'top',
          type: 'success',
        }),
      );
    }
  } catch (error) {
    yield put(actions.updateMyAvatarError({ error }));
  }
}

export function* refreshNotificationTokenFunction({
  payload: { firebase_token },
}: AnyAction) {
  try {
    yield call(async () => {
      return await request.runAction(REFRESH_TOKEN_API, { firebase_token });
    });
  } catch {}
}

export function* getFacebookLoginLink({ payload: {} }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(LOGIN, { provider: 'facebook' });
    });

    if (response.type == 'error') {
      yield put(actions.getFacebookLoginLinkError(response));
    } else {
      yield put(
        actions.getFacebookLoginLinkSuccess({
          link: response.data.authorizationUrl,
        }),
      );
    }
  } catch (error) {
    yield put(actions.getFacebookLoginLinkError({ error }));
  }
}
export function* getMyAvatar({ payload: {} }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_AVATAR, {});
    });
    if (response.type == 'error') {
      yield put(actions.getMyAvatarError(response));
    } else {
      yield put(
        actions.getMyAvatarSuccess({ avatar_img: response.data.avatarImage }),
      );
    }
  } catch (error) {
    yield put(actions.getMyAvatarError({ error }));
  }
}

export function* deleteProfile({ payload: {} }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(DELETE_MY_PROFILE, {});
    });
    if (response.type == 'error') {
      yield put(actions.deleteProfileError(response));
    } else {
      yield put(actions.deleteProfileSuccess({}));
      yield put(actions.logout({}));
    }
  } catch (error) {
    yield put(actions.deleteProfileError({ error }));
  }
}

export function* checkIsGuest({ payload: { email } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(CHECK_IS_GUEST, { email });
    });
    if (response.type == 'error') {
      yield put(actions.checkIsGuestError(response));
    } else {
      yield put(actions.checkIsGuestSuccess({}));
    }
  } catch (error) {
    yield put(actions.checkIsGuestError({ error }));
  }
}

export function* signInAsGuest({
  payload: { email, phone, name, code },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        SIGN_IN_AS_GUEST,
        {
          code,
          email,
          phone,
          name,
        },
        false,
      );
    });

    if (response.type == 'error') {
      yield put(
        showAlertAction({
          title: response.error,
          duration: 5000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(actions.signInAsGuestError(response));
    } else {
      yield put(
        actions.signInAsGuestSuccess({
          token: response.data.token,
          guestData: {
            email,
            phone,
            name,
          },
        }),
      );
    }
  } catch (error) {
    yield put(actions.signInAsGuestError({ error }));
  }
}

export function* signIn({
  payload: { email, password, provider, code, firebase_token, idToken },
}: AnyAction) {
  try {
    console.log(provider, 'PROVIDER');
    console.log(email, 'email');
    console.log(password, 'password');
    console.log(firebase_token, 'token');
    console.log(idToken, 'token');

    const { data: response } = yield call(async () => {
      return await request.runAction(
        LOGIN,
        {
          provider,
          code,
          email,
          password,
          firebase_token,
          idToken,
        },
        false,
      );
    });

    if (!response || response.type == 'error') {
      //TODO
      yield put(
        showAlertAction({
          title: response?.error || 'Login failed',
          duration: 5000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(actions.signInError(response));
    } else {
      const decodedToken: { data: any } = jwt_decode(response.data);
      yield all([
        put(
          historyContainerActions.getUpcomingAppointments({
            limit: 10,
            page: 0,
          }),
        ),
        put(
          historyContainerActions.getPastAppointments({ limit: 10, page: 0 }),
        ),
        put(actions.getMyAvatar({})),
        put(
          actions.getVerificationStatus({ client_id: decodedToken?.data.id }),
        ),

        put(paymentContainerActions.getStipeApiKey({})),
        put(actions.refreshNotificationToken({ firebase_token })),
      ]);
      yield put(
        actions.signInSuccess({
          token: response.data,
          user: decodedToken?.data,
        }),
      );
    }
  } catch (error) {
    console.log(error, 'LKALKDLKAD:LK');

    yield put(actions.signInError({ error }));
    yield put(
      showAlertAction({
        title: error.response.data.error || error,
        duration: 5000,
        gravity: 'top',
        type: 'error',
      }),
    );
  }
}

export function* register({
  payload: {
    email,
    password,
    name,
    surname,
    phone,
    sex,
    referred_by,
    firebase_token,
    address,
    city,
    postcode,
    country_code,
    is_billing_address,
    is_shipping_address,
  },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        REGISTER,
        {
          email,
          password,
          name,
          surname,
          phone,
          sex,
          referred_by,
          firebase_token,
        },
        false,
      );
    });

    if (response.type == 'error') {
      yield put(actions.registerError({ error: response }));
      yield put(
        showAlertAction({
          title: response.error,
          duration: 5000,
          gravity: 'top',
          type: 'error',
        }),
      );
    } else {
      yield all([
        put(actions.registerSuccess({})),
        put(actions.setFirstTime({ firstTime: true })),
        put(
          NavigationProviderActions.navigate({
            screen: SCREENS.FIRST_TIME_SCREEN as never,
            params: {
              // data: {
              //   email,
              //   name,
              //   surname,
              //   phone,
              //   address,
              //   city,
              //   postcode,
              //   country_code,
              //   is_billing_address,
              //   is_shipping_address,
              // },
            },
          }),
        ),
        put(
          historyContainerActions.getUpcomingAppointments({
            limit: 10,
            page: 0,
          }),
        ),
        put(
          historyContainerActions.getPastAppointments({ limit: 10, page: 0 }),
        ),
        put(actions.singIn({ email, password, firebase_token })),
      ]);
    }
  } catch (error) {
    yield put(
      showAlertAction({
        title: error.response.data.error,
        duration: 5000,
        gravity: 'top',
        type: 'error',
      }),
    );
    yield put(actions.registerError({ error }));
  }
}

export function* updateProfile({
  payload: {
    email,
    name,
    surname,
    phone,
    sex,
    dob,
    email_appointments_optin,
    email_marketing_optin,
    email_notifications_enabled,
    email_other_optin,
    email_purchases_optin,
    sms_notifications_enabled,
    sms_marketing_optin,
    sms_appointments_optin,
    noBack,
    country,
    company_name,
  },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(UPDATE_PROFILE_API, {
        email,
        name,
        surname,
        phone,
        sex,
        dob,
        email_appointments_optin,
        email_marketing_optin,
        email_notifications_enabled,
        email_other_optin,
        email_purchases_optin,
        sms_notifications_enabled,
        sms_marketing_optin,
        sms_appointments_optin,
        country,
        company_name,
      });
    });

    if (response.type == 'error') {
      yield put(actions.updateProfileError({ error: response }));
      yield put(
        showAlertAction({
          title: response.error,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    } else {
      if (Object.values(response.data.updatedFields)?.length && !noBack) {
        yield put(
          showAlertAction({
            title: response.type,
            duration: 5000,
            gravity: 'top',
            type: 'success',
          }),
        );
        yield put(NavigationProviderActions.goBack({}));
      }

      yield all([
        put(
          actions.updateProfileSuccess({
            updatedFields: response.data.updatedFields,
            token: response.data.token,
          }),
        ),
        put(actions.persistToken({ token: response.data.token })),
      ]);
    }
  } catch (error) {
    yield put(actions.updateProfileError({ error }));
  }
}

export function* persistToken({ payload: { token } }: AnyAction) {
  try {
    yield call(async () => {
      await AsyncStorage.setItem('@token', token);
    });
  } catch (error) {}
}

export function* logout() {
  try {
    yield call(async () => {
      await AsyncStorage.removeItem('@token');
    });
  } catch (error) {}
}

export function* rehydrateToken() {
  try {
    const token: string | null = yield call(async () => {
      const token = await AsyncStorage.getItem('@token');
      return token;
    });
    if (token && token != '') {
      yield put(actions.refreshToken({}));
      // const decodedToken: { data: any } = jwt_decode(token);
      // yield put(
      //   actions.signInSuccess({
      //     token: token,
      //     user: decodedToken?.data,
      //   }),
      // );
    }
  } catch (error) {}
}

// Individual exports for testing
export function* refreshTokenFunction() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(REFRESH_TOKEN_API, {});
    });
    if (response.type == 'success') {
      const token = response.data;
      if (token && token != '') {
        const decodedToken: { data: any } = jwt_decode(token);

        yield put(
          actions.signInSuccess({
            token: token,
            user: decodedToken?.data,
          }),
        );
        put(paymentContainerActions.getStipeApiKey({})),
          yield all([
            put(actions.persistToken({ token })),
            put(
              historyContainerActions.getUpcomingAppointments({
                limit: 10,
                page: 0,
              }),
            ),
            put(
              historyContainerActions.getPastAppointments({
                limit: 10,
                page: 0,
              }),
            ),
            put(historyContainerActions.getMyInvoices({})),
            put(actions.getMyAvatar({})),
          ]);
      }
    }
  } catch (error) {
    yield put(actions.refreshTokenError(error));
  }
}
export default function* Saga() {
  yield takeLatest(actions.refreshToken, refreshTokenFunction);
  yield takeLatest(actions.register, register);
  yield takeLatest(actions.singIn, signIn);
  yield takeLatest(actions.checkIsGuest, checkIsGuest);
  yield takeLatest(actions.signInAsGuest, signInAsGuest);
  yield takeLatest(actions.signInSuccess, persistToken);
  yield takeLatest(actions.persistToken, persistToken);
  yield takeLatest(actions.rehydrateToken, rehydrateToken);
  yield takeLatest(actions.updateProfile, updateProfile);
  yield takeLatest(actions.updateMyAvatar, updateMyAvatar);
  yield takeLatest(actions.deleteProfile, deleteProfile);
  yield takeLatest(actions.updateVerificationStatus, updateVerificationStatus);
  yield takeLatest(actions.getVerificationStatus, getVerificationStatus);

  yield takeLatest(actions.getMyAvatar, getMyAvatar);
  yield takeLatest(actions.getFacebookLoginLink, getFacebookLoginLink);
  yield takeLatest(
    actions.refreshNotificationToken,
    refreshNotificationTokenFunction,
  );
  yield takeLatest(actions.getSumSubToken, getSumSubTokenFunction);

  yield takeLatest(actions.logout, logout);
}
