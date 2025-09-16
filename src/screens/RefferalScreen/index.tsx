import React, { useEffect } from 'react';
import {
  View,
  Image,
  Share,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { ReferalLink, Refferal } from 'containers/ReferalContainer/slice/types';
import Feather from 'react-native-vector-icons/Feather';
import { translate } from 'i18n';
import { getReferrals } from 'containers/ReferalContainer/slice/saga';
import { ReferralList } from './ReferralList';
import { SceneMap, TabView } from 'react-native-tab-view';
import InfoReferrals from './InfoReferrals';
import { ContactsList } from './ContactsList';

const RefferalScreen: React.FC<IRefferalScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions, selectors } = useReferalContainerSlice();
  const referalData = useSelector(selectors.link) as ReferalLink;
  const [index, setIndex] = React.useState(0);
  const layout = useWindowDimensions();

  function getMyReferalData() {
    dispatch(actions.getMyReferalLink({}));
    dispatch(actions.getReferrals({}));
  }

  useEffect(() => {
    getMyReferalData();
  }, []);

  const [routes] = React.useState([
    {
      key: 'info',
      title: translate(messages.info.scope, messages.info.options),
    },
    {
      key: 'refs',
      title: translate(messages.referrals.scope, messages.referrals.options),
    },
    {
      key: 'contacts',
      title: translate(messages.contacts.scope, messages.contacts.options),
    },
  ]);

  const renderScene = SceneMap({
    info: InfoReferrals,
    refs: ReferralList,
    contacts: ContactsList,
  });

  return (
    <TabView
      renderTabBar={({ navigationState, jumpTo }) => {
        return (
          <View
            style={{
              flexDirection: 'row',
              margin: theme.space.s,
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
                <FormattedMessage
                  style={[
                    {
                      textAlign: 'center',
                      color: theme.colors.primary,
                      fontWeight: 'bold',
                    },
                    navigationState.routes[navigationState.index].key ==
                      route.key && {
                      backgroundColor: theme.colors.background,
                    },
                  ]}>
                  {route.title}
                </FormattedMessage>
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
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IRefferalScreenProps {}
export default RefferalScreen;
