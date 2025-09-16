import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { IAppointmentsList } from 'containers/HistoryContainer/slice/types';
import useTheme from 'hooks/useTheme';
import React, { useEffect } from 'react';
import {
  Text,
  View,
  SafeAreaView,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import JSONTree from 'react-native-json-tree';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { TabView, SceneMap } from 'react-native-tab-view';
import { useDispatch, useSelector } from 'react-redux';
import LoginRegisterComponent from 'screens/AccountScreen/components/LoginRegisterComponent';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import UpcomingBookingsComponent from './components/UpcomingBookingsComponent';
import PastBookingsComponent from './components/PastBookingsComponent';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import { IIconFamily } from 'components/Icon';
import MenuElement from 'screens/AccountScreen/components/AccountmenuComponent/MenuElement';
import navigatorMessages from 'navigators/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { AuthHelperState } from 'containers/AuthHelper/slice/types';

const BookingsScreen: React.FC<IBookingsScreenProps> = (props) => {
  const { actions, selectors } = useAuthHelperSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();

  const token = useSelector(selectors.token);
  const dispatch = useDispatch();
  const loading = useSelector(selectors.loading) as AuthHelperState['loading'];

  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();

  useEffect(() => {
    dispatch(historyActions.getPastAppointments({ limit: 10, page: 0 }));
    dispatch(historyActions.getUpcomingAppointments({ limit: 10, page: 0 }));
  }, []);

  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'upcoming', title: 'Upcoming' },
    { key: 'history', title: 'History' },
  ]);

  const renderScene = SceneMap({
    upcoming: UpcomingBookingsComponent,
    history: PastBookingsComponent,
  });

  const MENU_DATA: Array<{
    key: string;
    iconName: string;
    iconFamily: IIconFamily;
    title: string;
    action: () => void;
  }> = [
    {
      key: SCREENS.ACCOUNT_MENU_SCREEN,

      iconName: 'menu',
      iconFamily: 'Feather',
      title: translate(
        navigatorMessages.menu.scope,
        navigatorMessages.menu.options,
      ),
      action: () => {
        dispatch(
          NavigationProviderActions.navigate({
            screen: SCREENS.ACCOUNT_MENU_SCREEN as never,
          }),
        );
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {token ? (
        <TabView
          renderTabBar={({ navigationState, jumpTo }) => {
            return (
              <View
                style={{
                  flexDirection: 'row',
                  margin: theme.space.xs,
                  padding: theme.space.xxs,
                  justifyContent: 'space-around',
                  backgroundColor: `${theme.colors.primary}15`,
                  borderRadius: theme.space.xs,
                }}>
                {navigationState.routes.map((route) => (
                  <TouchableOpacity
                    key={route.key}
                    onPress={() => jumpTo(route.key)}
                    style={[
                      {
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: theme.space.s,
                        borderRadius: theme.space.xs,
                      },
                      navigationState.routes[navigationState.index].key ==
                        route.key && {
                        backgroundColor: theme.colors.background,
                      },
                    ]}>
                    <Text
                      style={[
                        {
                          color: theme.colors.primary,
                          fontWeight: 'bold',
                        },
                        navigationState.routes[navigationState.index].key ==
                          route.key && {
                          backgroundColor: theme.colors.background,
                          color: theme.colors.attention,
                        },
                      ]}>
                      {route.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            );
          }}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
        />
      ) : (
        <KeyboardAwareScrollView extraScrollHeight={50} extraHeight={100}>
          <LoginRegisterComponent />
          {!loading.login && !loading.register && (
            <View
              style={{
                zIndex: -1,
                width: '100%',
                marginBottom: theme.space.m,
              }}>
              {MENU_DATA.map((item, index) => (
                <MenuElement item={item} />
              ))}
            </View>
          )}
        </KeyboardAwareScrollView>
      )}
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));

export interface IBookingsScreenProps {}
export default BookingsScreen;
