import { createSlice } from '@reduxjs/toolkit';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducers, { initialState } from './reducers';
import saga from './saga';
import { NavigationProviderState } from './types';
import { makeSelectors } from 'utils/makeSeletors';

const key = 'NavigationProvider';

const selectors = makeSelectors<NavigationProviderState>(key, initialState);

const { actions, reducer } = createSlice({
  name: key,
  initialState,
  reducers,
});

export const useNavigationProviderSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
  return { actions, selectors };
};

export { actions, selectors, reducer };
