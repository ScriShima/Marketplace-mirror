import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { actions as NavigationProviderActions } from 'providers/NavigationProvider/slice';

import { showAlertAction } from 'providers/AlertsProvider/actions';

export default function* Saga() {}
