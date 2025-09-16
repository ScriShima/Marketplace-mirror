export type IBalance = {
  id: string | null;
  client_id: string | null;
  salon_id: string | null;
  user_id: string | null;
  type: string | null;
  value: string | null;
  balance_before: string | null;
  notes: string | null;
  date_added: string | null;
  is_adjustment: string | null;
  salon_name: string | null;
  employee_name: string | null;
  date_added_f: string | null;
  balance_after: string | null;
  amount: string | null;
};
export type IBalanceList = Array<IBalance>;

export type IAppointment = {
  review: any;
  id: string;
  uuid: string;
  user_id: string;
  salon_id: string;
  zoom_meeting: null | string;
  cancellations: null | string | string[];
  items_total: any;
  location_data: {
    title: string;
    address: string;
    post_code: string;
    city: string;
    avatar: string;
    id: string;
  };
  date: string;
  time: string;
  date_time: string;
  duration: string;
  staff: string;
  staff_data: {
    name: string;
    image_file: string | null;
  };
  client_id: string;
  client_data: {
    name: string;
    surname: string;
  };
  status: string;
  title: string;
  notes: string;
  type: string;
  items: [
    {
      title: string;
      price: string;
      duration: string;
      total_excl_tax: number;
      total_incl_tax: number;
      total_tax: number;
      discount_value: number;
      discount: number;
      discount_type: number;
    },
  ];
};
export type IAppointmentsList = Array<IAppointment>;

export type ISignedForm = {
  id: string | null;
  client_id: string | null;
  consent_form_id: string | null;
  form_name: string | null;
  form_head: string | null;
  form_content: string | null;
  date_created: string | null;
  date_modified: string | null;
  date_verified: string | null;
  created_by: string | null;
  modified_by: string | null;
  client_signature: string | null;
  staff_signature: string | null;
  guardian_signature: string | null;
  doctor_signature: string | null;
  manager_signature: string | null;
  partner_signature: string | null;
  storage_filename: string | null;
  storage_hash: string | null;
  storage_date_db: string | null;
  storage_date_fs: string | null;
  business_consent_forms_btc_queue_id: string | null;
  business_consent_forms_btc_queue_date_added: string | null;
  business_client_btc_transaction_id: string | null;
  business_client_btc_transaction_txid: string | null;
  business_client_btc_transaction_date_added: string | null;
  business_client_btc_transaction_date_confirmed: string | null;
  is_staff_form: string | null;
  is_deleted: string | null;
  imported_id: string | null;
  require_client_sms_confirmation: string | null;
};
export type ISignedFormList = Array<ISignedForm>;

export type IZoomMeeting = {
  location_data: any;
  id: string;
  t_user_id: string | null;
  client_id: string;
  user_id: string;
  meeting_id: string;
  meeting_title: string;
  start_url: string;
  join_url: string;
  has_ended: string;
  ts: string;
  schedule_ts: string;
};

export interface HistoryContainerState {
  loading: {
    myInvoices: boolean;
    mySignedForms: boolean;
    upcomingAppointments: boolean;
    pastAppointments: boolean;
    getInvoicePdf: boolean;
    formToLoad: boolean;
    apiTheme: boolean;
    getZoomMeetings: boolean;
  };
  error: {
    myInvoices: any;
    mySignedForms: any;
    upcomingAppointments: any;
    pastAppointments: any;
    getInvoicePdf: any;
    formToLoad: any;
    apiTheme: any;
    getZoomMeetings: any;
  };
  myInvoices: any[];
  mySignedForms: ISignedFormList;
  upcomingAppointments: IAppointmentsList;
  pastAppointments: IAppointmentsList;
  invoicePdf: any;
  formToLoad: any;
  apiTheme: any;
  zoomMeetings: IZoomMeeting[];
  upcomingAppointmentsPage: number;
  pastAppointmentsPage: number;
}
