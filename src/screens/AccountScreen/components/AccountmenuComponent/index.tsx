import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { NAVIGATORS, SCREENS } from 'navigators/constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FlatList } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { translate } from 'i18n';
import messages from 'screens/AccountScreen/messages';
import navigatorMessages from 'navigators/messages';
import Icon, { IIconFamily } from 'components/Icon';
import MenuElement from './MenuElement';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const AccountmenuComponent: React.FC<IAccountmenuComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { actions, selectors } = useAuthHelperSlice();

  const dispatch = useDispatch();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();
  const token = useSelector(selectors.token);

  let MENU_DATA: Array<{
    key: string;
    iconName: string;
    iconFamily: IIconFamily;
    title: string;
    action: () => void;
  }> = [
    // {
    //   key: SCREENS.MEMBERSHIP_SCREEN,

    //   iconName: 'users',
    //   iconFamily: 'Feather',
    //   title: translate(
    //     navigatorMessages.joinMembership.scope,
    //     navigatorMessages.joinMembership.options,
    //   ),
    //   action: () => {
    //     dispatch(
    //       NavigationProviderActions.navigate({
    //         screen: SCREENS.MEMBERSHIP_SCREEN as never,
    //       }),
    //     );
    //   },
    // },
    // {
    //   key: SCREENS.COURSES_SCREEN,

    //   iconName: 'users',
    //   iconFamily: 'Feather',
    //   title: translate(
    //     navigatorMessages.courses.scope,
    //     navigatorMessages.courses.options,
    //   ),
    //   action: () => {
    //     dispatch(
    //       NavigationProviderActions.navigate({
    //         screen: SCREENS.COURSES_SCREEN as never,
    //       }),
    //     );
    //   },
    // },
    // {
    //   key: SCREENS.PYMENTS_SCREEN,

    //   iconName: 'credit-card',
    //   iconFamily: 'Feather',
    //   title: translate(
    //     navigatorMessages.payments.scope,
    //     navigatorMessages.payments.options,
    //   ),
    //   action: () => {
    //     dispatch(
    //       NavigationProviderActions.navigate({
    //         screen: SCREENS.PYMENTS_SCREEN as never,
    //       }),
    //     );
    //   },
    // },

    {
      key: SCREENS.HELP_SCREEN,

      iconName: 'book-open',
      iconFamily: 'Feather',
      title: translate(
        navigatorMessages.help.scope,
        navigatorMessages.help.options,
      ),
      action: () => {
        dispatch(
          NavigationProviderActions.navigate({
            screen: SCREENS.HELP_SCREEN as never,
          }),
        );
      },
    },
    {
      key: SCREENS.SETTINGS_SCREEN,

      iconName: 'settings',
      iconFamily: 'Feather',
      title: translate(
        navigatorMessages.settings.scope,
        navigatorMessages.settings.options,
      ),
      action: () => {
        dispatch(
          NavigationProviderActions.navigate({
            screen: SCREENS.SETTINGS_SCREEN as never,
          }),
        );
      },
    },
  ];

  if (token) {
    MENU_DATA = [].concat.apply(
      [
        {
          key: SCREENS.REFFERAL_SCREEN,

          iconName: 'gift',
          iconFamily: 'Feather',
          title: translate(
            navigatorMessages.refer.scope,
            navigatorMessages.refer.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.REFFERAL_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.PROFILE_SCREEN,
          iconName: 'edit',
          iconFamily: 'AntDesign',
          title: translate(
            messages.viewProfile.scope,
            messages.viewProfile.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.PROFILE_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.MY_ADDRESSES_SCREEN,
          iconName: 'map-pin',
          iconFamily: 'Feather',
          title: translate(
            messages.myAddresses.scope,
            messages.myAddresses.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.MY_ADDRESSES_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.BOOKINGS,
          iconName: 'calendar-outline',
          iconFamily: 'Ionicons',
          title: translate(
            messages.myAppointments.scope,
            messages.myAppointments.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: NAVIGATORS.MENU as never,
                params: {
                  screen: SCREENS.BOOKINGS,
                },
              }),
            );
          },
        },
        {
          key: SCREENS.GIFT_CARDS_SCREEN,

          iconName: 'wallet-giftcard',
          iconFamily: 'MaterialCommunityIcons',
          title: translate(
            navigatorMessages.giftCards.scope,
            navigatorMessages.giftCards.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.GIFT_CARDS_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.ZOOM_MEETINGS_SCREEN,

          iconName: 'video-camera',
          iconFamily: 'FontAwesome',
          title: translate(
            navigatorMessages.zoomMeetings.scope,
            navigatorMessages.zoomMeetings.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.ZOOM_MEETINGS_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.WALLET_SCREEN,
          iconName: 'wallet-outline',
          iconFamily: 'Ionicons',
          title: translate(
            navigatorMessages.wallet.scope,
            navigatorMessages.wallet.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.WALLET_SCREEN as never,
              }),
            );
          },
        },

        {
          key: SCREENS.INVOICES_SCREEN,

          iconName: 'file-text',
          iconFamily: 'Feather',
          title: translate(
            navigatorMessages.invoices.scope,
            navigatorMessages.invoices.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.INVOICES_SCREEN as never,
              }),
            );
          },
        },
        {
          key: SCREENS.CONSTENT_FORMS_SCREEN,

          iconName: 'form',
          iconFamily: 'AntDesign',
          title: translate(
            navigatorMessages.consentForms.scope,
            navigatorMessages.consentForms.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.CONSTENT_FORMS_SCREEN as never,
              }),
            );
          },
        },

        // {
        //   key: SCREENS.WISH_LIST_SCREEN,

        //   iconName: 'list',
        //   iconFamily: 'Feather',
        //   title: translate(
        //     navigatorMessages.wishList.scope,
        //     navigatorMessages.wishList.options,
        //   ),
        //   action: () => {
        //     dispatch(
        //       NavigationProviderActions.navigate({
        //         screen: SCREENS.WISH_LIST_SCREEN as never,
        //       }),
        //     );
        //   },
        // },

        {
          key: SCREENS.PROMO_CODES_SCREEN,

          iconName: 'pricetag-outline',
          iconFamily: 'Ionicons',
          title: translate(
            navigatorMessages.promoCodes.scope,
            navigatorMessages.promoCodes.options,
          ),
          action: () => {
            dispatch(
              NavigationProviderActions.navigate({
                screen: SCREENS.PROMO_CODES_SCREEN as never,
              }),
            );
          },
        },
      ],
      MENU_DATA,
    );
  }
  return (
    <>
      <View style={{ flex: 1 }}>
        {MENU_DATA.map((item, index) => (
          <MenuElement item={item} />
        ))}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IAccountmenuComponentProps {}
export default AccountmenuComponent;
