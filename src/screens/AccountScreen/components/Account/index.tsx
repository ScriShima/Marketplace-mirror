import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import JSONTree from 'react-native-json-tree';
import { FormattedMessage } from 'components/FormattedMessage';
import { IUser } from 'containers/AuthHelper/slice/types';
import UserProfileCardComponent from '../UserProfileCardComponent';
import AccountmenuComponent from '../AccountmenuComponent';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import messages from 'screens/AccountScreen/messages';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';

const Account: React.FC<IAccountProps> = ({}) => {
  const { actions, selectors } = useAuthHelperSlice();
  const { actions: HistoryContainerStateActions } = useHistoryContainerSlice();
  const { actions: CurrentBookingStateActions } = useCurrentBookingSlice();
  const { actions: PaymentContainerActions } = usePaymentContainerSlice();

  const theme = useTheme();
  const dispatch = useDispatch();
  const styles = makeStyles();
  const user = useSelector(selectors.user) as IUser;
  return (
    <>
      <ScrollView style={{}}>
        <View style={styles.container}>
          <UserProfileCardComponent />
          <AccountmenuComponent />
          <View style={{}}>
            <TouchableOpacity
              onPress={() => {
                dispatch(CurrentBookingStateActions.nullifyBooking({}));
                dispatch(HistoryContainerStateActions.nullifyAppointments({}));
                dispatch(PaymentContainerActions.setInitialValues({}));

                dispatch(actions.logout({}));
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: theme.space.s,
                padding: theme.space.s,
              }}>
              <MaterialIcons
                name="logout"
                color={theme.colors.attention}
                size={25}
              />
              <FormattedMessage
                style={{
                  paddingLeft: theme.space.s,
                  color: theme.colors.attention,
                }}
                {...messages.logout}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    // height: '100%',
    flex: 1,
  },
  row: {
    height: 200,
    padding: 10,
  },
}));
export interface IAccountProps {}
export default Account;
