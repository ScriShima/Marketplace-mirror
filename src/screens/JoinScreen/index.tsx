import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Text } from 'react-native-paper';
import logo from '../../assets/logoSmall.png';
import NameInput from './NameInput';
import EmailInput from './EmailInput';
import JoinButton from './JoinButton';
import MeetingURL from './MeetingURL';
import CameraToggle from './CameraToggle';
import MicrophoneToggle from './MicrophoneToggle';
import LocalVideo from './LocalVideo';
import Actions from '../../providers/actions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { IUser } from 'containers/AuthHelper/slice/types';

function JoinManager() {
  const key = useSelector((state) => state.meeting.key);
  const dispatch = useDispatch();
  const socket = useSelector((state) => state.media.socketId);

  useEffect(() => {
    if (socket) {
      dispatch(Actions.IO.joinRoom(key));
    }
  }, [socket]);

  return null;
}

function JoinUI() {
  const styles = makeStyles();
  const key = useSelector((state) => state.meeting.key);
  const name = useSelector((state) => state.user.name);
  const email = useSelector((state) => state.user.email);

  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const { selectors: authHelperSelectors } = useAuthHelperSlice();

  const user = useSelector(authHelperSelectors.user) as IUser;

  useEffect(() => {
    if (!name) dispatch({ type: 'user-name', value: user.name });
  }, [name]);

  useEffect(() => {
    if (!email) dispatch({ type: 'user-email', value: user.email });
  }, [email]);
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      enabled
      keyboardVerticalOffset={64 + insets.top}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.logoWrapper}>
          <Image source={logo} style={styles.logo} />
        </View>
        <View style={styles.titleWrapper}>
          <Text variant="titleSmall" style={styles.text}>
            Meeting ID: {key}
          </Text>
        </View>
        <NameInput />
        <EmailInput />
        <LocalVideo />
        <View style={styles.togglesWrapper}>
          <MicrophoneToggle />
          <CameraToggle />
        </View>
        <JoinButton />
        <MeetingURL />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function JoinScreen() {
  return (
    <>
      <JoinUI />
      <JoinManager />
    </>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.videoMeetingVars.background,
  },
  scrollView: {
    paddingHorizontal: 24,
    backgroundColor: theme.videoMeetingVars.background,
  },
  scrollContainer: {
    alignItems: 'center',
    backgroundColor: theme.videoMeetingVars.background,
    paddingBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    objectFit: 'contain',
  },
  titleWrapper: {
    paddingTop: 16,
  },
  logoWrapper: {
    paddingTop: 24,
  },
  togglesWrapper: {
    flexDirection: 'row',
    width: '100%',
    paddingTop: 16,
    maxWidth: 480,
  },
  text: {
    color: theme.videoMeetingVars.textPrimary,
  },
}));

export default JoinScreen;
