/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import {
  HistoryContainerState,
  IAppointmentsList,
  IBalanceList,
  ISignedForm,
  ISignedFormList,
} from './types';

export const initialState: HistoryContainerState = {
  loading: {
    myInvoices: false,
    mySignedForms: false,
    upcomingAppointments: false,
    pastAppointments: false,
    getInvoicePdf: false,
    formToLoad: false,
    apiTheme: false,
    getZoomMeetings: false,
  },

  error: {
    myInvoices: false,
    mySignedForms: false,
    upcomingAppointments: false,
    pastAppointments: false,
    getInvoicePdf: false,
    formToLoad: false,
    apiTheme: false,
    getZoomMeetings: false,
  },
  myInvoices: [],
  mySignedForms: [],
  upcomingAppointments: [],
  pastAppointments: [],
  zoomMeetings: [],
  upcomingAppointmentsPage: 10,
  pastAppointmentsPage: 10,
  invoicePdf: null,
  formToLoad: null,
  apiTheme: null,
};

export default {
  getTheme: (state: HistoryContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, apiTheme: true };
    state.error = { ...state.error, apiTheme: false };
  },

  getThemeSuccess: (
    state: HistoryContainerState,
    { payload: { apiTheme } }: PayloadAction<{ apiTheme: any }>,
  ) => {
    state.loading = { ...state.loading, apiTheme: false };
    state.error = { ...state.error, apiTheme: false };
    state.apiTheme = apiTheme;
  },

  getThemeError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, apiTheme: false };
    state.error = { ...state.error, apiTheme: error };
  },
  getZoomMeetings: (
    state: HistoryContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getZoomMeetings: true };
    state.error = { ...state.error, getZoomMeetings: false };
  },

  getZoomMeetingsSuccess: (
    state: HistoryContainerState,
    { payload: { zoomMeetings } }: PayloadAction<{ zoomMeetings: any }>,
  ) => {
    state.loading = { ...state.loading, getZoomMeetings: false };
    state.error = { ...state.error, getZoomMeetings: false };
    state.zoomMeetings = zoomMeetings;
  },

  getZoomMeetingsError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getZoomMeetings: false };
    state.error = { ...state.error, getZoomMeetings: error };
  },
  getPastAppointments: (
    state: HistoryContainerState,
    action: PayloadAction<{
      page: number;
      limit: number;
    }>,
  ) => {
    state.loading = { ...state.loading, pastAppointments: true };
    state.error = { ...state.error, pastAppointments: false };
  },

  getPastAppointmentsSuccess: (
    state: HistoryContainerState,
    {
      payload: { pastAppointments, page, refresh },
    }: PayloadAction<{
      pastAppointments: IAppointmentsList;
      page: number;
      refresh: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, pastAppointments: false };
    state.error = { ...state.error, pastAppointments: false };
    if (refresh) {
      state.pastAppointments = pastAppointments;
    } else {
      state.pastAppointments = state.pastAppointments.concat(pastAppointments);
    }
    state.pastAppointmentsPage = page;
  },

  getPastAppointmentsError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, pastAppointments: false };
    state.error = { ...state.error, pastAppointments: error };
  },
  nullifyAppointments: (
    state: HistoryContainerState,
    action: PayloadAction<{}>,
  ) => {
    state.myInvoices = [];
    state.mySignedForms = [];
    state.upcomingAppointments = [];
    state.pastAppointments = [];
    state.zoomMeetings = [];
    state.upcomingAppointmentsPage = 10;
    state.pastAppointmentsPage = 10;
  },
  getUpcomingAppointments: (
    state: HistoryContainerState,
    action: PayloadAction<{
      page: number;
      limit: number;
    }>,
  ) => {
    state.loading = { ...state.loading, upcomingAppointments: true };
    state.error = { ...state.error, upcomingAppointments: false };
  },
  getUpcomingAppointmentsSuccess: (
    state: HistoryContainerState,
    {
      payload: { upcomingAppointments, page, refresh },
    }: PayloadAction<{
      upcomingAppointments: IAppointmentsList;
      page: number;
      refresh: boolean;
    }>,
  ) => {
    state.loading = { ...state.loading, upcomingAppointments: false };
    state.error = { ...state.error, upcomingAppointments: false };
    if (refresh) {
      state.upcomingAppointments = upcomingAppointments;
    } else {
      state.upcomingAppointments =
        state.upcomingAppointments.concat(upcomingAppointments);
    }

    state.upcomingAppointmentsPage = page;
  },

  getUpcomingAppointmentsError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, upcomingAppointments: false };
    state.error = { ...state.error, upcomingAppointments: error };
  },
  nullifySignedForm: (
    state: HistoryContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, formToLoad: true };
    state.error = { ...state.error, formToLoad: false };
    state.formToLoad = null;
  },
  getSignedForm: (
    state: HistoryContainerState,
    action: PayloadAction<{ form_id: string }>,
  ) => {
    state.loading = { ...state.loading, formToLoad: true };
    state.error = { ...state.error, formToLoad: false };
  },

  getSignedFormSuccess: (
    state: HistoryContainerState,
    { payload: { formToLoad } }: PayloadAction<{ formToLoad: any }>,
  ) => {
    state.loading = { ...state.loading, formToLoad: false };
    state.error = { ...state.error, formToLoad: false };
    state.formToLoad = formToLoad;
  },
  getSignedFormError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, formToLoad: false };
    state.error = { ...state.error, formToLoad: error };
  },

  getMySignedForms: (
    state: HistoryContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, mySignedForms: true };
    state.error = { ...state.error, mySignedForms: false };
  },

  getMySignedFormsSuccess: (
    state: HistoryContainerState,
    {
      payload: { mySignedForms },
    }: PayloadAction<{ mySignedForms: ISignedFormList }>,
  ) => {
    state.loading = { ...state.loading, mySignedForms: false };
    state.error = { ...state.error, mySignedForms: false };
    state.mySignedForms = mySignedForms;
  },
  getMySignedFormsError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, mySignedForms: false };
    state.error = { ...state.error, mySignedForms: error };
  },
  getInvoicePdf: (
    state: HistoryContainerState,
    action: PayloadAction<{ invoice_id: string }>,
  ) => {
    state.loading = { ...state.loading, getInvoicePdf: true };
    state.error = { ...state.error, getInvoicePdf: false };
  },

  getInvoicePdfSuccess: (
    state: HistoryContainerState,
    { payload: { pdf } }: PayloadAction<{ pdf: any }>,
  ) => {
    state.loading = { ...state.loading, getInvoicePdf: false };
    state.error = { ...state.error, getInvoicePdf: false };
    state.invoicePdf = pdf;
  },

  getInvoicePdfError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, getInvoicePdf: false };
    state.error = { ...state.error, getInvoicePdf: error };
  },
  getMyInvoices: (state: HistoryContainerState, action: PayloadAction<any>) => {
    state.loading = { ...state.loading, myInvoices: true };
    state.error = { ...state.error, myInvoices: false };
  },

  getMyInvoicesSuccess: (
    state: HistoryContainerState,
    { payload: { invoices } }: PayloadAction<{ invoices: any[] }>,
  ) => {
    state.loading = { ...state.loading, myInvoices: false };
    state.error = { ...state.error, myInvoices: false };
    state.myInvoices = invoices;
  },

  getMyInvoicesError: (
    state: HistoryContainerState,
    { payload: { error } }: PayloadAction<{ error: any }>,
  ) => {
    state.loading = { ...state.loading, myInvoices: false };
    state.error = { ...state.error, myInvoices: error };
  },
  //
};
