/**
 * Combine all reducers in this file and export the combined reducers.
 */

import { combineReducers, createStore, applyMiddleware } from 'redux';

import languageProviderReducer from './providers/LanguageProvider/reducer';
import meetingProviderReducer from './providers/MeetingProvider/reducers';
import videoProviderReducer from './providers/VideoProvider/reducers';
import userProviderReducer from './providers/UserProvider/reducers';
import thunk from 'redux-thunk';

// function lastAction(state = null, action: string) {
//   return action;
// }

/**
 * Merges the main reducer with the router state and dynamically injected reducers
 */

const rootReducer = (injectedReducers = {}) =>
  combineReducers({
    language: languageProviderReducer,
    meeting: meetingProviderReducer,
    media: videoProviderReducer,
    user: userProviderReducer,
    ...injectedReducers,
    // lastAction,
  });
export const store = createStore(rootReducer);

export default rootReducer;
