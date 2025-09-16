import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import {
  HistoryContainerState,
  IAppointmentsList,
} from 'containers/HistoryContainer/slice/types';
import { useDispatch, useSelector } from 'react-redux';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import JSONTree from 'react-native-json-tree';

import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/BookingsScreen/messages';
import AppointmentComponent from '../AppointmentComponent';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { translate } from 'i18n';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
const PastBookingsComponent: React.FC<IPastBookingsComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [page, setPage] = useState(0);

  const [refreshing, setRefreshing] = useState(false);
  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const pastAppointments = useSelector(
    historySelectors.pastAppointments,
  ) as IAppointmentsList;

  const pastAppointmentsPage = useSelector(
    historySelectors.pastAppointmentsPage,
  ) as number;

  const loading = useSelector(
    historySelectors.loading,
  ) as HistoryContainerState['loading'];

  function refresh() {
    setRefreshing(true);
    dispatch(historyActions.getPastAppointments({ limit: 5, page: 0 }));
    setPage(0);

    setRefreshing(false);
  }

  function onEndReached() {
    const newPage = pastAppointmentsPage > page ? page + 1 : page;

    if (page === newPage) return;

    dispatch(historyActions.getPastAppointments({ limit: 5, page }));
    setPage(newPage);
  }

  useEffect(() => {
    if (!pastAppointments.length) {
      refresh();
    }
  }, []);

  return (
    <>
      <View style={styles.container}>
        <FlatList
          onEndReached={onEndReached}
          ListEmptyComponent={
            <ListEmptyComponent
              title={translate(
                messages.noBookingHistory.scope,
                messages.noBookingHistory.options,
              )}
              buttonTitle={translate(
                messages.findSalonNearYou.scope,
                messages.findSalonNearYou.options,
              )}
              description={translate(
                messages.useCheckout.scope,
                messages.useCheckout.options,
              )}
              onPress={() =>
                dispatch(
                  navigationProviderActions.navigate({
                    screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                  }),
                )
              }
            />
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => refresh()}></RefreshControl>
          }
          ListFooterComponent={
            loading.pastAppointments ? (
              <ActivityIndicator></ActivityIndicator>
            ) : null
          }
          contentContainerStyle={{ paddingBottom: 50 }}
          showsVerticalScrollIndicator={false}
          data={pastAppointments}
          keyExtractor={(item, index) => item.id || '' + index}
          renderItem={({ item: appointment }) => {
            return (
              <AppointmentComponent pastBooking appointment={appointment} />
            );
          }}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: { padding: theme.space.s },
}));
export interface IPastBookingsComponentProps {}
export default PastBookingsComponent;
