import { RootState } from 'types';
import { createSelector } from 'reselect';

export const makeSelectors: <T>(
  key: keyof RootState,
  initialState: T,
) => Record<keyof T, ReturnType<typeof createSelector>> = <T>(
  key: keyof RootState,
  initialState: T,
) => {
  const selectDomain = (state: RootState) => state[key] || initialState;

  const selectors: Record<
    keyof T,
    ReturnType<typeof createSelector>
  > = Object.keys(initialState || {}).reduce((acc: any, k: string) => {
    acc[k] = createSelector(
      [selectDomain],
      (substate) => substate[k as keyof T],
    );
    return acc;
  }, {});

  return selectors;
};

// export const makeSlice: <T>(
//   key: keyof RootState,
//   initialState: T,
//   reducers: any,
// ) => {
//   selectors: Record<keyof T, ReturnType<typeof createSelector>>;
//   actions: CaseReducerActions<any>;
//   reducer: Reducer<T, AnyAction>;
// } = <T>(key: keyof RootState, initialState: T, reducers: any) => {
//   const { reducer, actions } = createSlice({
//     name: key,
//     initialState,
//     reducers,
//   });

//   const selectors = makeSelectors<T>(key, initialState);

//   return { actions, reducer, selectors };
// };
