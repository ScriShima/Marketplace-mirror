import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/LocationExtendedDetailsScreen/messages';

const OpenCloseTimeComponent: React.FC<IOpenCloseTimeComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();

  const { selectors: currentBookingSelectors } = useCurrentBookingSlice();

  const { location } = useSelector(currentBookingSelectors.booking) as IBooking;
  const dates = new Array(
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  );
  return (
    <>
      {location?.open_time && location?.close_time && (
        <FormattedMessage
          style={{ padding: theme.space.s, fontWeight: 'bold' }}
          {...messages.openingHours}
        />
      )}
      {location?.open_time && location?.close_time && (
        <View style={styles.container}>
          <>
            {dates.map((d) => (
              <View
                style={{
                  flexDirection: 'row',
                  paddingVertical: theme.space.xxs,
                }}>
                <FormattedMessage style={{ flex: 1 }}>{d}</FormattedMessage>
                <FormattedMessage>
                  {location.open_time?.substring(0, 5)}
                </FormattedMessage>
                <FormattedMessage> - </FormattedMessage>
                <FormattedMessage>
                  {location.close_time?.substring(0, 5)}
                </FormattedMessage>
              </View>
            ))}
          </>
        </View>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
  },
}));
export interface IOpenCloseTimeComponentProps {}
export default OpenCloseTimeComponent;
