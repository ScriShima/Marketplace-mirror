import React, { useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  FlatList,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  HistoryContainerState,
  IZoomMeeting,
} from 'containers/HistoryContainer/slice/types';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { translate } from 'i18n';
import messages from './messages';
import { format } from 'date-fns';
import FastImage from 'react-native-fast-image';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';

const ZoomMeetingsScreen: React.FC<IZoomMeetingsScreenProps> = ({}) => {
  const onlineMeetingBufIcon = require('../../assets/onlineMeetingBufIcon.png');
  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();

  const { actions: navigationActions } = useNavigationProviderSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const zoomMeetings = useSelector(
    historySelectors.zoomMeetings,
  ) as IZoomMeeting[];
  const loading = useSelector(
    historySelectors.loading,
  ) as HistoryContainerState['loading'];

  useEffect(() => {
    dispatch(historyActions.getZoomMeetings({}));
  }, []);

  function openZoomLink(item: IZoomMeeting) {
    Linking.openURL(item.join_url);
    return;
    // const meetingName = item.join_url.replace(
    //   'https://meeting.clinicsoftware.com/meeting/',
    //   '',
    // );

    // dispatch({
    //   type: 'meeting-key',
    //   value: (meetingName.replace(/[^-A-Za-z0-9]+/g, `-`) || '').toLowerCase(),
    // });

    // dispatch(
    //   navigationActions.navigate({
    //     screen: SCREENS.ZOOM_MEETINGS_COMPONENT_SCREEN as never,
    //     params: {},
    //   }),
    // );
  }

  if (loading.getZoomMeetings) {
    return <ActivityIndicator />;
  }

  if (!zoomMeetings.length) {
    return (
      <ListEmptyComponent
        title={translate(
          messages.noMeetings.scope,
          messages.noMeetings.options,
        )}
        description={translate(
          messages.noMeetingsRightNow.scope,
          messages.noMeetingsRightNow.options,
        )}
      />
    );
  }

  return (
    <FlatList
      data={zoomMeetings}
      style={styles.container}
      renderItem={({ item }) => {
        const x = item?.schedule_ts?.split(' ');
        let date = x?.length > 0 ? new Date(`${x[0]}T${x[1]}.000Z`) : '';
        if (!date) date = new Date();
        if (date instanceof Date && !isNaN(date))
          date = format(date, 'dd-MM-yy HH:mm:ss');
        // const formattedDate = new Date(item.schedule_ts);

        return (
          <TouchableOpacity
            style={styles.zoomItem}
            onPress={() => openZoomLink(item)}>
            <FastImage
              style={{
                width: '100%',
                height: 180,
                borderRadius: theme.space.s,
              }}
              source={
                item.location_data.avatar
                  ? { uri: item.location_data.avatar }
                  : onlineMeetingBufIcon
              }
            />

            <View
              style={{ flexDirection: 'row', paddingVertical: theme.space.s }}>
              <View>
                <FormattedMessage
                  style={styles.zoomItemTitle}
                  customFontFamily="POPPINS_BOLD">
                  {item.meeting_title} at {item.location_data.title}
                </FormattedMessage>
                <FormattedMessage
                  style={styles.zoomItemText}
                  customFontFamily="POPPINS_MEDIUM">
                  {date}
                </FormattedMessage>
              </View>
              <Ionicons
                name={'arrow-forward'}
                color={theme.colors.textColor}
                size={30}
              />
            </View>
          </TouchableOpacity>
        );
      }}></FlatList>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.s,
  },
  zoomItem: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.space.s,
    backgroundColor: theme.colors.background,
    borderRadius: theme.space.s,
    ...theme.defaultShadow,
  },
  zoomItemTitle: {
    fontSize: theme.fontSizes.medium,
  },
  zoomItemText: {
    fontSize: 14,
  },
}));
export interface IZoomMeetingsScreenProps {}
export default ZoomMeetingsScreen;
