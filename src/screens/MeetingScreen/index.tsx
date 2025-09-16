import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import Utils from '../../providers/actions/utils';
import Actions from '../../providers/actions';

import UIMatrix from './UIMatrix';
import UIPinned from './UIPinned';
import MeetingBar from './MeetingBar';
import useTheme from 'hooks/useTheme';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { SCREENS } from 'navigators/constants';

const makeStyles = makeStyleSheet((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.videoMeetingVars.meeting.background,
  },
  meetingUI: {
    flex: 1,
  },
}));

function MeetingManager() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const joined = useSelector((state) => state.media.joined);
  const ended = useSelector((state) => state.meeting.ended);
  const { actions: NavigationActions } = useNavigationProviderSlice();

  useEffect(() => {
    if (ended) {
      dispatch(NavigationActions.goBack({}));

      dispatch(
        NavigationActions.navigate({
          screen: SCREENS.MODAL_OK as never,
          params: {
            onCancelCallback: () => {
              dispatch(NavigationActions.goBack({}));
              dispatch(NavigationActions.goBack({}));
              dispatch(NavigationActions.goBack({}));
            },
            title: 'Thank you for the meeting! It is over.',
          },
        }),
      );
    } else if (!joined) {
      dispatch(NavigationActions.goBack({}));
    } else {
      dispatch(Actions.Media.joinMeeting());
    }
  }, [joined, ended]);

  return null;
}

function MeetingUI() {
  const orientation = Utils.useOrientation();
  const ui = useSelector((state) => state.media.settings.ui);
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.videoMeetingVars.meeting.background}
      />
      <SafeAreaView
        edges={orientation === 'PORTRAIT' ? ['top', 'left', 'right'] : ['top']}
        flex={1}>
        <View style={styles.meetingUI}>
          {ui === 'matrix' && <UIMatrix />}
          {ui === 'pinned' && <UIPinned />}
        </View>
        <MeetingBar />
      </SafeAreaView>
    </View>
  );
}

function MeetingScreen() {
  return (
    <>
      <MeetingUI />
      <MeetingManager />
    </>
  );
}

export default MeetingScreen;
