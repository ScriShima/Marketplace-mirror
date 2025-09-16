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
import AppointmentComponent from '../AppointmentComponent';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/BookingsScreen/messages';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';

const UpcomingBookingsComponent: React.FC<
  IUpcomingBookingsComponentProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(0);
  const dispatch = useDispatch();

  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  function refresh() {
    setRefreshing(true);
    dispatch(historyActions.getUpcomingAppointments({ limit: 10, page: 0 }));
    setPage(0);

    setRefreshing(false);
  }

  const upcomingAppointments = useSelector(
    historySelectors.upcomingAppointments,
  ) as IAppointmentsList;
  const upcomingAppointmentsPage = useSelector(
    historySelectors.upcomingAppointmentsPage,
  ) as number;
  const loading = useSelector(
    historySelectors.loading,
  ) as HistoryContainerState['loading'];

  function onEndReached() {
    const newPage = upcomingAppointmentsPage > page ? page + 1 : page;
    if (page === newPage) return;
    dispatch(historyActions.getUpcomingAppointments({ limit: 10, page }));
    setPage(newPage);
  }
  useEffect(() => {
    if (!upcomingAppointments.length) {
      refresh();
    }
  }, []);

  return (
    <>
      {!!upcomingAppointments.length && (
        <ActionButton
          buttonStyle={{ marginHorizontal: theme.space.l }}
          title={translate(
            messages.findSalonNearYou.scope,
            messages.findSalonNearYou.options,
          )}
          onPress={() => {
            dispatch(
              navigationProviderActions.navigate({
                screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
              }),
            );
          }}
        />
      )}
      <View style={styles.container}>
        <FlatList
          onEndReached={onEndReached}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => refresh()}
            />
          }
          ListFooterComponent={
            loading.upcomingAppointments ? (
              <ActivityIndicator></ActivityIndicator>
            ) : null
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 50 }}
          data={upcomingAppointments || []}
          ListEmptyComponent={
            <ListEmptyComponent
              title={translate(
                messages.noAppointments.scope,
                messages.noAppointments.options,
              )}
              buttonTitle={translate(
                messages.findSalonNearYou.scope,
                messages.findSalonNearYou.options,
              )}
              description={translate(
                messages.youHaveNoBookings.scope,
                messages.youHaveNoBookings.options,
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
          keyExtractor={(item, index) => item.id || '' + index}
          renderItem={({ item: appointment }) => {
            return <AppointmentComponent appointment={appointment} />;
          }}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: { padding: theme.space.s },
}));
export interface IUpcomingBookingsComponentProps {}
export default UpcomingBookingsComponent;
