import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IUser } from 'containers/AuthHelper/slice/types';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import Octicons from 'react-native-vector-icons/Octicons';

const GreetingHeaderComponent: React.FC<
  IGreetingHeaderComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const { actions: authHelperActions, selectors: authHelperSelectors } =
    useAuthHelperSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const user = useSelector(authHelperSelectors.user) as IUser;

  return (
    <>
      <View style={styles.container}>
        {user ? (
          <View style={styles.greetingContainer}>
            <View>
              <FormattedMessage
                style={styles.greetingText}
                customFontFamily={'POPPINS_BOLD'}>{`${translate(
                messages.greeting.scope,
                messages.greeting.options,
              )}, ${user.name}`}</FormattedMessage>
            </View>
            <TouchableOpacity
              style={{
                padding: theme.space.s,
                borderRadius: 50,
                backgroundColor: '#aeaeae10',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1,
                // marginLeft: theme.space.s,
              }}
              onPress={() => {
                dispatch(
                  navigationProviderActions.navigate({
                    screen: SCREENS.NOTIFICATIONS_SCREEN as never,
                  }),
                );
              }}>
              <Octicons
                name="bell"
                color={theme.colors.primary}
                size={25}
                style={{
                  // marginRight: theme.space.s,
                  marginLeft: 2,
                }}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.greetingContainer}>
            <FormattedMessage
              // customFontFamily={'POPPINS_BOLD'}
              style={styles.greetingText}
              {...messages.guestGreeting}
            />
          </View>
        )}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  greetingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 65,
    paddingHorizontal: theme.space.s,
    paddingBottom: theme.space.xxs,
    paddingTop: theme.space.s,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  exploreText: {
    paddingTop: theme.space.s,
    paddingHorizontal: theme.space.s,
    fontSize: theme.fontSizes.small,
    color: theme.colors.grayColor,
  },
}));
export interface IGreetingHeaderComponentProps {}
export default GreetingHeaderComponent;
