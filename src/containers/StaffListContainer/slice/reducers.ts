/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { BASE_URL } from 'utils';
import { IStaff, StaffListContainerState } from './types';

export const initialState: StaffListContainerState = {
  loading: { staffList: false },
  error: { staffList: false },
  staffList: [],
};

export default {
  getStaffList: (state: StaffListContainerState, action: PayloadAction<{}>) => {
    state.loading = { ...state.loading, staffList: true };
    state.error = { ...state.error, staffList: false };
  },

  getStaffListSuccess: (
    state: StaffListContainerState,
    { payload: { staffList } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, staffList: false };
    state.error = { ...state.error, staffList: false };
    state.staffList = (staffList || []).map((staff: IStaff) => ({
      ...staff,
      image_file: staff.image_file?.includes('http')
        ? staff.image_file
        : `${BASE_URL}${staff.image_file}`,
    }));
  },

  getStaffListError: (
    state: StaffListContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, staffList: false };
    state.error = { ...state.error, staffList: error };
  },
};
