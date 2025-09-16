import { format } from 'date-fns';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all, select } from 'redux-saga/effects';
import { request } from 'utils';
import { actions, selectors } from '.';
import { actions as navigationActions } from 'providers/NavigationProvider/slice';
import { actions as historyActions } from '../../HistoryContainer/slice';

import {
  ADD_REVIEW,
  CANCEL_BOOKING_API,
  CLAIM_VOUCHER,
  DO_BOOKING_API,
  GET_CART_PRICE_API,
  GET_GEO_FRM_POST_CODE_API,
  GET_GEO_FROM_ADDRESS_API,
  GET_MY_APPOINTMENT,
  RESCHEDULE_BOOKING_API,
  SHARE_MY_APPOINTMENT,
  UPDATE_REVIEW,
} from './api';
import { IBooking } from './types';
import { translate } from 'i18n';
import messages from 'screens/CheckoutScreen/messages';
import { data } from 'screens/LocationsSearchScreen/components/FiltersModelizer/constants';

export function* rescheduleBookingFunction({
  payload: { location_id, booking_id, date, token },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        RESCHEDULE_BOOKING_API,
        {
          location_id,
          booking_id,
          date,
        },
        true,
        token,
      );
    });

    if (response.type == 'error') {
      yield put(actions.rescheduleBookingError({ error: response.message }));
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    } else {
      yield all([
        put(actions.rescheduleBookingSuccess({})),
        put(historyActions.getUpcomingAppointments({ limit: 10, page: 0 })),
        put(
          showAlertAction({
            title: 'Booking rescheduled',
            duration: 3000,
            gravity: 'top',
            type: 'success',
          }),
        ),
        put(navigationActions.goBack({})),
      ]);
    }
  } catch (error) {
    yield all([
      put(actions.rescheduleBookingError({ error })),
      put(
        showAlertAction({
          title: error?.response?.data?.error || 'Reschedule Failed',
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      ),
    ]);
  }
}
export function* cancelBookingFunction({
  payload: { location_id, booking_id, reason, token },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        CANCEL_BOOKING_API,
        {
          location_id,
          booking_id,
          reason,
        },
        true,
        token,
      );
    });
    if (response.type == 'error') {
      yield put(actions.cancelBookingError({ error: response.message }));
      yield put(
        showAlertAction({
          title: response.error,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    } else {
      yield all([
        put(actions.cancelBookingSuccess({})),
        put(historyActions.getUpcomingAppointments({ limit: 10, page: 0 })),
        put(
          showAlertAction({
            title: 'Booking Canceled',
            duration: 3000,
            gravity: 'top',
            type: 'success',
          }),
        ),
        put(navigationActions.goBack({})),
      ]);
    }
  } catch (error) {
    yield all([
      put(actions.doBookingError({ error })),
      put(
        showAlertAction({
          // title: 'Booking Failed',
          title: error?.localizedMessage || 'Booking Failed',
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      ),
    ]);
  }
}
export function* doBookingFunction({
  payload: { payment_method, stripe_payment_intent, token, breakdown },
}: AnyAction) {
  const booking: IBooking = yield select(selectors.booking);
  try {
    const { data: response } = yield call(async () => {
      console.log(data, 'DATA');
      return await request.runAction(
        DO_BOOKING_API,
        {
          payment_method,
          location_id: booking.location?.id,
          services: booking.services.map((service) => service.id),
          staff_id: Number(booking.staff?.id),
          stripe_payment_intent,
          breakdown,
          date: `${format(booking.date, 'dd-MM-yyyy')} ${booking.time}:00`,
        },
        true,
        token,
      );
    });

    if (response.type == 'error') {
      yield put(actions.doBookingError({ error: response.message }));
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    } else {
      yield all([
        put(actions.doBookingSuccess({ booking: response.data })),
        put(navigationActions.reset({})),
        put(navigationActions.toggleSummaryModal({ visible: true })),
        put(
          showAlertAction({
            title: 'Booking Success',
            duration: 3000,
            gravity: 'top',
            type: 'success',
          }),
        ),
      ]);
    }
  } catch (error) {
    console.log(
      error,
      {
        payment_method,
        location_id: booking.location?.id,
        services: booking.services.map((service) => service.id),
        staff_id: Number(booking.staff?.id),
        date: `${format(booking.date, 'dd-MM-yyyy')} ${booking.time}:00`,
        stripe_payment_intent,
      },
      'kljfeljkfejl;vljevljelvj4ljt4vvlj',
    );
    yield all([
      put(actions.doBookingError({ error })),
      put(
        showAlertAction({
          // title: 'Booking Failed',
          title: error?.response?.data?.error || 'Booking Failed',
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      ),
    ]);
  }
}
export function* getGeoFrmPostCodeFunction({
  payload: {
    location: { post_code, lat, lng },
    location,
  },
}: AnyAction) {
  try {
    if (lat && lng) {
      yield put(
        actions.getGeoFrmPostCodeSuccess({
          lat,
          lon: lng,
        }),
      );
    } else {
      const { data: response } = yield call(async () => {
        return await request.runAction(GET_GEO_FRM_POST_CODE_API, {
          postcode: post_code,
        });
      });
      yield put(
        actions.getGeoFrmPostCodeSuccess({
          lat: response.data.latitude,
          lon: response.data.longitude,
        }),
      );
    }
  } catch (error) {
    yield put(actions.getGeoFromAddress({ location }));
  }
}
export function* getBookingDataFunction({
  payload: { location_id, services, coupon, vouchers, balance, token },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        GET_CART_PRICE_API,
        {
          location_id,
          services,
          coupon,
          vouchers,
          balance,
        },
        true,
        token,
      );
    });

    if (!response?.data) {
      yield put(
        showAlertAction({
          title:
            response?.error ||
            translate(
              messages.wrongCouponVoucher.scope,
              messages.wrongCouponVoucher.options,
            ),
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(actions.getBookingDataError({ error: response }));
    } else
      yield put(
        actions.getBookingDataSuccess({
          bookingData: response.data,
        }),
      );
  } catch (error) {
    yield put(
      showAlertAction({
        title: translate(
          messages.wrongCouponVoucher.scope,
          messages.wrongCouponVoucher.options,
        ),
        duration: 3000,
        gravity: 'top',
        type: 'error',
      }),
    );
    yield put(actions.getBookingDataError({ error }));
  }
}

export function* getAppointmentFunction({ payload: { id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_APPOINTMENT, { id });
    });
    if (response?.data) {
      yield put(
        actions.getAppointmentSuccess({
          booking: response.data,
        }),
      );
    }
  } catch (error) {
    yield put(actions.getAppointmentError({ error }));
  }
}
export function* shareAppointmentFunction({
  payload: { id, mode },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(SHARE_MY_APPOINTMENT, { id, mode });
    });
    if (response?.data && response.data[0]) {
      yield put(actions.shareAppointmentSuccess({}));
    }
  } catch (error) {
    yield put(actions.shareAppointmentError({ error }));
  }
}
export function* claimVoucherFunction({ payload: { code, token } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(CLAIM_VOUCHER, { code }, true, token);
    });
    if (response?.data) {
      yield put(actions.claimVoucherSuccess({ voucher: response.data }));
    } else {
      yield put(actions.claimVoucherError({ error: response.error }));
      // yield put(
      //   showAlertAction({
      //     title: response.error || 'Wrong voucher',
      //     duration: 3000,
      //     gravity: 'top',
      //     type: 'error',
      //   }),
      // );
    }
  } catch (error) {
    console.log(error);

    yield put(actions.claimVoucherError({ error }));
  }
}
export function* getGeoFromAddressFunction({
  payload: {
    location: { address },
  },
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_GEO_FROM_ADDRESS_API, { address });
    });
    if (response?.data && response.data[0]) {
      yield put(
        actions.getGeoFromAddressSuccess({
          lat: response.data[0].geometry.lat,
          lon: response.data[0].geometry.lng,
        }),
      );
    }
  } catch (error) {
    yield put(actions.getGeoFromAddressError({ error }));
  }
}

export function* addReviewFunction({
  payload: {
    reviewText: message,
    currentRating: rating,
    booking_id,
    edit,
    ratingEnvironment,
    ratingCare,
    ratingServiceQuality,
    ratingMoney,
    ratingReferral,
  },
}: AnyAction) {
  try {
    console.log(edit, 'SAGA EDIT');
    if (edit) {
      console.log('TRUE');
      yield call(async () => {
        return await request.runAction(UPDATE_REVIEW, {
          comment: message,
          rating,
          rating_environment: ratingEnvironment,
          rating_care: ratingCare,
          rating_service_quality: ratingServiceQuality,
          rating_money: ratingMoney,
          rating_referral: ratingReferral,
          booking_id,
        });
      });
    } else
      yield call(async () => {
        return await request.runAction(ADD_REVIEW, {
          comment: message,
          rating,
          rating_environment: ratingEnvironment,
          rating_care: ratingCare,
          rating_service_quality: ratingServiceQuality,
          rating_money: ratingMoney,
          rating_referral: ratingReferral,
          booking_id,
        });
      });
    yield put(
      actions.addReviewSuccess({
        reviewText: message,
        currentRating: rating,
        booking_id,
      }),
    );
  } catch (error) {
    console.log(error);
    yield put(actions.addReviewError({ error }));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getGeoFromAddress, getGeoFromAddressFunction);
  yield takeLatest(actions.doBooking, doBookingFunction);
  yield takeLatest(actions.cancelBooking, cancelBookingFunction);
  yield takeLatest(actions.rescheduleBooking, rescheduleBookingFunction);
  yield takeLatest(actions.setLocation, getGeoFrmPostCodeFunction);
  yield takeLatest(actions.getBookingData, getBookingDataFunction);
  yield takeLatest(actions.getAppointment, getAppointmentFunction);
  yield takeLatest(actions.shareAppointment, shareAppointmentFunction);
  yield takeLatest(actions.claimVoucher, claimVoucherFunction);
  yield takeLatest(actions.addReview, addReviewFunction);
}
