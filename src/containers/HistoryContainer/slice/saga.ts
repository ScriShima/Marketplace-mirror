import { format } from 'date-fns';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { BASE_URL, request } from 'utils';
import { actions } from '.';
import {
  GET_INVOICES_API,
  GET_MY_SIGNED_FORMS_API,
  GET_MY_APPOINTMENTS_API,
  GET_INVOICE_PDF_API,
  GET_SIGNED_FORM_API,
  GET_THEME_API,
  GET_MY_ZOOM_MEETINGS_API,
} from './api';

export function* getMyInvoicesFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_INVOICES_API, payload);
    });
    yield put(
      actions.getMyInvoicesSuccess({
        invoices: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getMyInvoicesError({ error }));
  }
}

export function* getInvoicePdf({ payload: { invoice_id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_INVOICE_PDF_API, { invoice_id });
    });
    yield put(
      actions.getInvoicePdfSuccess({
        pdf: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getInvoicePdfError({ error }));
  }
}

export function* getMySignedFormsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_SIGNED_FORMS_API, payload);
    });
    yield put(
      actions.getMySignedFormsSuccess({ mySignedForms: response.data }),
    );
  } catch (error) {
    yield put(actions.getMySignedFormsError({ error }));
  }
}

export function* getUpcomingAppointmentsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_APPOINTMENTS_API, {
        ...payload,
        from_date: format(new Date(), 'dd-MM-yyyy HH:mm:ss'),
      });
    });
    yield put(
      actions.getUpcomingAppointmentsSuccess({
        page: response.data.totalPages,
        refresh: payload.page === 0,

        upcomingAppointments: (response?.data?.items || []).map(
          (booking: any) => ({
            ...booking,
            location_data: booking?.location_data ?? {
              avatar: `${BASE_URL}//storage/marketplace/ThrapieClinicBrentCross/0.jpg`,
              title: booking.title,
              address: 'London',
            },
          }),
        ),
      }),
    );
  } catch (error) {
    yield put(actions.getUpcomingAppointmentsError({ error }));
  }
}

export function* getPastAppointmentsFunction({ payload }: AnyAction) {
  try {
    console.log();
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_APPOINTMENTS_API, {
        ...payload,
        to_date: format(new Date(), 'dd-MM-yyyy HH:mm:ss'),
      });
    });
    console.log(payload, 'PAYLOAD');
    console.log(response, 'RESPONSE------------');
    yield put(
      actions.getPastAppointmentsSuccess({
        page: response.totalPages,
        refresh: Number(payload.page) === 0,
        pastAppointments: (response?.data?.items || []).map((booking: any) => ({
          ...booking,
          location_data: booking?.location_data ?? {
            avatar: `${BASE_URL}/storage/marketplace/ThrapieClinicBrentCross/0.jpg`,
            title: booking.title,
            address: 'London',
          },
        })),
      }),
    );
  } catch (error) {
    console.log('get_my_appointments: ', error);
    yield put(actions.getPastAppointmentsError({ error }));
  }
}

export function* getThemeFunction({}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_THEME_API, {});
    });

    yield put(
      actions.getThemeSuccess({
        apiTheme: response.data,
      }),
    );
  } catch (error) {
    console.log(error, 'ERROR HISTORY1');
    yield put(actions.getThemeError({ error }));
  }
}

export function* getZoomMeetingsFunction({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_MY_ZOOM_MEETINGS_API, {});
    });

    yield put(
      actions.getZoomMeetingsSuccess({
        zoomMeetings: response.data,
      }),
    );
  } catch (error) {
    console.log(error, 'ERROR HISTORY2');
    yield put(actions.getZoomMeetingsError({ error }));
  }
}
export function* getSignedFormFunction({ payload: { form_id } }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(GET_SIGNED_FORM_API, {
        form_id,
      });
    });

    yield put(
      actions.getSignedFormSuccess({
        formToLoad: response.data.pdf,
      }),
    );
  } catch (error) {
    console.log(error, 'ERROR HISTORY2');
    yield put(actions.getSignedFormError({ error }));
  }
}
export default function* Saga() {
  yield takeLatest(actions.getSignedForm, getSignedFormFunction);

  yield takeLatest(actions.getPastAppointments, getPastAppointmentsFunction);
  yield takeLatest(
    actions.getUpcomingAppointments,
    getUpcomingAppointmentsFunction,
  );
  yield takeLatest(actions.getMySignedForms, getMySignedFormsFunction);
  yield takeLatest(actions.getMyInvoices, getMyInvoicesFunction);
  yield takeLatest(actions.getInvoicePdf, getInvoicePdf);
  yield takeLatest(actions.getTheme, getThemeFunction);
  yield takeLatest(actions.getZoomMeetings, getZoomMeetingsFunction);
}
