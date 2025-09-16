import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';

import useTheme from 'hooks/useTheme';
import isEmpty from 'utils/isEmpty';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import messages from './messages';

const styles = StyleSheet.create({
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
});

function GoToButton({ disabled }: { disabled?: boolean }) {
  const key = useSelector((state) => state.meeting.key);

  const { actions: navigationActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();
  const theme = useTheme();

  return (
    <View style={styles.root}>
      <View style={styles.buttonWrapper}>
        <Button
          disabled={disabled}
          style={styles.button}
          buttonColor={theme.colors.attention}
          textColor={'#fff'}
          mode="contained"
          onPress={() => {
            dispatch({ type: 'meeting-errors-clear' });
            if (isEmpty(key)) {
              dispatch({
                type: 'meeting-errors-key',
                error: 'Meeting key required',
              });
              return;
            }
            const regex = /^[a-zA-Z0-9-]+$/;
            if (key.search(regex) === -1) {
              dispatch({
                type: 'meeting-errors-key',
                error: 'Only alphanumerical and dashes',
              });
              return;
            }
            if (key) {
              dispatch(
                navigationActions.navigate({
                  screen: SCREENS.JOIN_SCREEN as never,
                }),
              );
            }
          }}
          uppercase>
          {translate(messages.goToMeeting.scope, messages.goToMeeting.options)}
        </Button>
      </View>
    </View>
  );
}

export default GoToButton;
