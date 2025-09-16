import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useEffect, useState } from 'react';
// import Validator from 'validator';
import Utils from '../../providers/actions/utils';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { IUser } from 'containers/AuthHelper/slice/types';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const makeStyles = makeStyleSheet((theme) => ({
  root: {
    paddingTop: 32,
    paddingBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonWrapper: {
    width: '100%',
    maxWidth: 480,
  },
  button: {
    width: '100%',
    maxWidth: 480,
  },
}));

function JoinButton() {
  const socketId = useSelector((state) => state.media.socketId);
  const name = useSelector((state) => state.user.name);
  const email = useSelector((state) => state.user.email);
  const key = useSelector((state) => state.meeting.key);
  const { actions: navigationActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.root}>
      <View style={styles.buttonWrapper}>
        <Button
          style={styles.button}
          buttonColor={theme.videoMeetingVars.primary}
          textColor={theme.videoMeetingVars.textOnPrimary}
          mode="contained"
          onPress={() => {
            dispatch({ type: 'user-errors-clear' });
            if (!name) {
              dispatch({ type: 'user-errors-name', error: 'Name required' });
              return;
            }
            if (!email) {
              dispatch({ type: 'user-errors-email', error: 'Email required' });
              return;
            }
            const isValidEmail = email
              .toLowerCase()
              .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
              );

            if (!isValidEmail) {
              dispatch({ type: 'user-errors-email', error: 'Invalid email' });
              return;
            }
            if (name && !!isValidEmail) {
              console.log(name && !!isValidEmail);

              dispatch({ type: 'join', name, email });

              dispatch(
                navigationActions.navigate({
                  screen: SCREENS.MEETING_SCREEN as never,
                }),
              );
              console.log(name && !!isValidEmail);

              // navigation.navigate('Meeting', { key });
            }
          }}
          uppercase
          disabled={!socketId}>
          Join the Meeting
        </Button>
      </View>
    </View>
  );
}

export default JoinButton;
