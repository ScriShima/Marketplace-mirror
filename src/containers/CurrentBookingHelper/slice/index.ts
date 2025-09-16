import { createSlice } from '@reduxjs/toolkit';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducers, { initialState } from './reducers';
import saga from './saga';
import { CurrentBookingHelperState } from './types';
import { makeSelectors } from 'utils/makeSeletors';

const key = 'CurrentBookingHelper';

const selectors = makeSelectors<CurrentBookingHelperState>(key, initialState);

const { actions, reducer } = createSlice({
  name: key,
  initialState,
  reducers,
});

export const useCurrentBookingHelperSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
  return { actions, selectors };
};

export { actions, selectors, reducer };
