import React from 'react';
import AddCardScreen from 'screens/AddCardScreen';

import PreconfirmationScreen from 'screens/PreconfirmationScreen';

import AboutScreen from 'screens/AboutScreen';

import ReviewsScreen from 'screens/ReviewsScreen';

import BookingDetailsScreen from 'screens/BookingDetailsScreen';

import PaymentPageScreen from 'screens/PaymentPageScreen';

import LocationExtendedDetailsScreen from 'screens/LocationExtendedDetailsScreen';

import SettingsScreen from 'screens/SettingsScreen';

import HelpScreen from 'screens/HelpScreen';

import CoursesScreen from 'screens/CoursesScreen';

import MembershipScreen from 'screens/MembershipScreen';

import PromoCodesScreen from 'screens/PromoCodesScreen';

import GiftCardsScreen from 'screens/GiftCardsScreen';

import RefferalScreen from 'screens/RefferalScreen';

import WishListScreen from 'screens/WishListScreen';

import ConstentFormsScreen from 'screens/ConstentFormsScreen';

import InvoicesScreen from 'screens/InvoicesScreen';

import WalletScreen from 'screens/WalletScreen';

import MyAddressesScreen from 'screens/MyAddressesScreen';

import ProfileScreen from 'screens/ProfileScreen';

import LocationsSearchScreen from 'screens/LocationsSearchScreen';

import CheckoutScreen from 'screens/CheckoutScreen';
import { translate } from 'i18n';

import { NAVIGATORS, SCREENS } from 'navigators/constants';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import messages from 'navigators/messages';
import messagesAccount from 'screens/AccountScreen/messages';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
  Share,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import BookingsScreen from 'screens/BookingsScreen';
import FavouritesScreen from 'screens/FavouritesScreen';
import ExploreScreen from 'screens/ExploreScreen';
import AccountScreen from 'screens/AccountScreen';
import OffersScreen from 'screens/OffersScreen';
import DateSelectScreen from 'screens/DateSelectScreen';
import StaffSelectScreen from 'screens/StaffSelectScreen';
import LocationDetailsScreen from 'screens/LocationDetailsScreen';
import LoginForm from 'screens/AccountScreen/components/LoginForm';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import ForgotPassword from 'screens/AccountScreen/components/ForgotPassword';
import { ModalOk } from 'components/ModalOk/ModalOk';
import NotificationsScreen from 'screens/NotificationsScreen';
import CommunicationPreferences from 'screens/SettingsScreen/CommunicationPreferences';
import InvoicesDetailsScreen from 'screens/InvoiceDetailsScreen';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import FirstTimeScreen from 'screens/FirstTimeScreen';
import ChangeCountryScreen from 'screens/ChangeCountryScreen';
import AccountMenuScreen from 'screens/AccountMenuScreen';
import ServiceDetailsScreen from 'screens/ServiceDetailsScreen';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import CardPaymentScreen from 'screens/CardPaymentScreen';
import SectionCategoriesScreen from 'screens/SectionCategoriesScreen';
import { GiftCardPreviewScreen } from 'screens/GiftCardPreviewScreen';
import SpecialOffersEnlargeScreen from 'screens/SpecialOffersEnlargeScreen';
import ZoomMeetingsScreen from 'screens/ZoomMeetingsScreen';
import ReviewScreen from 'screens/ReviewScreen';
import LocationsByCategoryScreen from 'screens/LocationsByCategoryScreen';
import BookingConfirmationScreen from 'screens/BookingConfirmationScreen';
import PassportVerificationScreen from 'screens/PassportVerificationScreen';
import { ICONS_BASE_URL } from 'utils';
import ZoomMeetingComponenet from 'screens/ZoomMeetingsScreen/ZoomMeetingsComponent';
import JoinScreen from 'screens/JoinScreen';
import MeetingScreen from 'screens/MeetingScreen';
import MeetingChat from 'screens/MeetingScreen/MeetingChat';
import ModalScreen from 'screens/ModalScren';
const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();

export const BottomTabNavigator: React.FC<{ initialRouteName: string }> = ({
  initialRouteName,
}) => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: {
          paddingBottom: theme.insets.bottom,
          backgroundColor: theme.colors.background,
        },
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        name={SCREENS.EXPLORE}
        component={ExploreScreen}
        options={{
          headerShown: false,
          tabBarLabel: translate(
            messages.explore.scope,
            messages.explore.options,
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.OFFERS}
        component={OffersScreen}
        options={{
          headerShown: false,
          tabBarLabel: translate(
            messages.offers.scope,
            messages.offers.options,
          ),
          tabBarIcon: ({ color, size }) => (
            <Feather name="percent" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.BOOKINGS}
        component={BookingsScreen}
        options={{
          headerShown: false,
          tabBarLabel: translate(
            messages.bookings.scope,
            messages.bookings.options,
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.FAVOURITES}
        component={FavouritesScreen}
        options={{
          headerShown: false,
          tabBarLabel: translate(
            messages.favourites.scope,
            messages.favourites.options,
          ),
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="hearto" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.ACCOUNT}
        component={AccountScreen}
        options={{
          headerShown: false,
          tabBarLabel: translate(
            messages.account.scope,
            messages.account.options,
          ),
          tabBarIcon: ({ color, size }) => (
            <Octicons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const DefaultStackNavigator = ({ initialRouteName }: any) => {
  const navigation = useNavigation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const { selectors: navigationProviderselectors } =
    useNavigationProviderSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const currentTitle = useSelector(navigationProviderselectors.currentTitle) as
    | string
    | null;

  const { location } = useSelector(currentBookingSelectors.booking) as IBooking;
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        cardStyle: {
          backgroundColor: theme.colors.background,
        },

        headerStyle: {
          backgroundColor: theme.colors.background,
          ...theme.defaultShadow,
        },
        headerTitleStyle: { color: theme.colors.textColor },
        headerLeft: (props) => {
          return (
            <TouchableOpacity
              style={{ padding: theme.space.s }}
              onPress={() => {
                if (navigation.canGoBack()) {
                  navigation.goBack();
                } else navigation.navigate(NAVIGATORS.MENU, {});
              }}>
              <Ionicons
                name={'arrow-back'}
                color={theme.colors.textColor}
                size={25}
              />
            </TouchableOpacity>
          );
        },
        ...TransitionPresets.SlideFromRightIOS,
      }}>
      <Stack.Screen
        options={{ headerShown: false }}
        key={NAVIGATORS.MENU}
        name={NAVIGATORS.MENU}>
        {(props) => (
          <BottomTabNavigator {...props} initialRouteName={initialRouteName} />
        )}
      </Stack.Screen>
      <Stack.Screen
        key={SCREENS.DATE_SELECT}
        name={SCREENS.DATE_SELECT}
        options={{
          title: translate(
            messages.selectDate.scope,
            messages.selectDate.options,
          ),
        }}
        component={DateSelectScreen}
      />
      {/* <Stack.Screen
        name={SCREENS.MEETING_CHAT}
        key={SCREENS.MEETING_CHAT}
        component={MeetingChat}
      /> */}
      <Stack.Screen
        key={SCREENS.STAFF_SELECT}
        name={SCREENS.STAFF_SELECT}
        options={{
          title: translate(
            messages.selectStaff.scope,
            messages.selectStaff.options,
          ),
        }}
        component={StaffSelectScreen}
      />
      <Stack.Screen
        key={SCREENS.MODAL_OK}
        name={SCREENS.MODAL_OK}
        options={{
          headerShown: false,
          presentation: 'transparentModal',
          animationEnabled: true,
          gestureEnabled: false,
          title: translate(
            messages.selectStaff.scope,
            messages.selectStaff.options,
          ),
        }}
        component={ModalOk}
      />
      {/* <Stack.Screen
        key={SCREENS.MEETING_SCREEN}
        name={SCREENS.MEETING_SCREEN}
        options={{
          title: translate(
            messages.allLocations.scope,
            messages.allLocations.options,
          ),
        }}
        component={MeetingScreen}
      /> */}

      <Stack.Screen
        key={SCREENS.LOCATIONS_BY_CATEGORY_SCREEN}
        name={SCREENS.LOCATIONS_BY_CATEGORY_SCREEN}
        options={{
          title: translate(
            messages.allLocations.scope,
            messages.allLocations.options,
          ),
        }}
        component={LocationsByCategoryScreen}
      />

      <Stack.Screen
        key={SCREENS.CHECKOUT_SCREEN}
        name={SCREENS.CHECKOUT_SCREEN}
        options={{
          title: translate(messages.checkout.scope, messages.checkout.options),
        }}
        component={CheckoutScreen}
      />
      <Stack.Screen
        options={{ headerShown: false, title: location?.title || '' }}
        key={SCREENS.LOCATION_DETAILS}
        name={SCREENS.LOCATION_DETAILS}
        component={LocationDetailsScreen}
      />
      <Stack.Screen
        options={{ headerShown: true, title: location?.title || '' }}
        key={SCREENS.REVIEW_SCREEN}
        name={SCREENS.REVIEW_SCREEN}
        component={ReviewScreen}
      />
      <Stack.Screen
        options={{ headerShown: true, title: currentTitle || '' }}
        key={SCREENS.SERVICE_DETAILS}
        name={SCREENS.SERVICE_DETAILS}
        component={ServiceDetailsScreen}
      />
      <Stack.Screen
        options={{ headerShown: true, title: currentTitle || '' }}
        key={SCREENS.JOIN_SCREEN}
        name={SCREENS.JOIN_SCREEN}
        component={JoinScreen}
      />

      <Stack.Screen
        options={{ headerShown: true, title: 'Notifications' }}
        key={SCREENS.NOTIFICATIONS_SCREEN}
        name={SCREENS.NOTIFICATIONS_SCREEN}
        component={NotificationsScreen}
      />
      <Stack.Screen
        options={{ headerShown: true, title: 'Communication Preferences' }}
        key={SCREENS.COMMUNICATION_PREFERENCES}
        name={SCREENS.COMMUNICATION_PREFERENCES}
        component={CommunicationPreferences}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        key={SCREENS.LOGIN}
        name={SCREENS.LOGIN}
        component={LoginForm}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: messagesAccount.forgotPasswordNoQuestion.options.defaultValue,
        }}
        key={SCREENS.FORGOT_PASSWORD}
        name={SCREENS.FORGOT_PASSWORD}
        component={ForgotPassword}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        key={SCREENS.LOCATIONS_SEARCH_SCREEN}
        name={SCREENS.LOCATIONS_SEARCH_SCREEN}
        component={LocationsSearchScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        key={SCREENS.SPECIAL_OFFERS_ENLARGE_SCREEN}
        name={SCREENS.SPECIAL_OFFERS_ENLARGE_SCREEN}
        component={SpecialOffersEnlargeScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(
            messages.previewGiftCard.scope,
            messages.previewGiftCard.options,
          ),
        }}
        key={SCREENS.GIFT_CARD_PREVIEW_SCREEN}
        name={SCREENS.GIFT_CARD_PREVIEW_SCREEN}
        component={GiftCardPreviewScreen}
      />
      <Stack.Screen
        options={{
          title: translate(messages.profile.scope, messages.profile.options),
        }}
        key={SCREENS.PROFILE_SCREEN}
        name={SCREENS.PROFILE_SCREEN}
        component={ProfileScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          headerRight: (props) => {
            return (
              <TouchableOpacity
                style={{ padding: theme.space.s }}
                onPress={() => {
                  navigation.navigate(SCREENS.LOCATIONS_SEARCH_SCREEN);
                }}>
                <Ionicons
                  name={'search'}
                  color={theme.colors.background}
                  size={25}
                />
              </TouchableOpacity>
            );
          },
          title: translate(
            messages.SectionCategoriesScreen.scope,
            messages.SectionCategoriesScreen.options,
          ),
        }}
        key={SCREENS.SECTION_CATEGORIES_SCREEN}
        name={SCREENS.SECTION_CATEGORIES_SCREEN}
        component={SectionCategoriesScreen}
      />

      <Stack.Screen
        options={{
          title: translate(
            messages.myAddresses.scope,
            messages.myAddresses.options,
          ),
        }}
        key={SCREENS.MY_ADDRESSES_SCREEN}
        name={SCREENS.MY_ADDRESSES_SCREEN}
        component={MyAddressesScreen}
      />
      <Stack.Screen
        options={{
          title: translate(messages.wallet.scope, messages.wallet.options),
        }}
        key={SCREENS.WALLET_SCREEN}
        name={SCREENS.WALLET_SCREEN}
        component={WalletScreen}
      />
      <Stack.Screen
        options={{
          title: translate(messages.invoices.scope, messages.invoices.options),
        }}
        key={SCREENS.INVOICES_SCREEN}
        name={SCREENS.INVOICES_SCREEN}
        component={InvoicesScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.consentForms.scope,
            messages.consentForms.options,
          ),
        }}
        key={SCREENS.CONSTENT_FORMS_SCREEN}
        name={SCREENS.CONSTENT_FORMS_SCREEN}
        component={ConstentFormsScreen}
      />
      {/* <Stack.Screen
        options={{
          title: translate(
            messages.zoomMeetings.scope,
            messages.zoomMeetings.options,
          ),
        }}
        key={SCREENS.ZOOM_MEETINGS_COMPONENT_SCREEN}
        name={SCREENS.ZOOM_MEETINGS_COMPONENT_SCREEN}
        component={ZoomMeetingComponenet}
      /> */}

      <Stack.Screen
        options={{
          title: translate(
            messages.zoomMeetings.scope,
            messages.zoomMeetings.options,
          ),
        }}
        key={SCREENS.ZOOM_MEETINGS_SCREEN}
        name={SCREENS.ZOOM_MEETINGS_SCREEN}
        component={ZoomMeetingsScreen}
      />

      <Stack.Screen
        options={{
          title: translate(messages.wishList.scope, messages.wishList.options),
        }}
        key={SCREENS.WISH_LIST_SCREEN}
        name={SCREENS.WISH_LIST_SCREEN}
        component={WishListScreen}
      />
      <Stack.Screen
        options={{
          title: translate(messages.refer.scope, messages.refer.options),
        }}
        key={SCREENS.REFFERAL_SCREEN}
        name={SCREENS.REFFERAL_SCREEN}
        component={RefferalScreen}
      />

      <Stack.Screen
        options={{
          title: translate(
            messages.confirmBooking.scope,
            messages.confirmBooking.options,
          ),
        }}
        key={SCREENS.BOOKING_CONFIRMATION_SCREEN}
        name={SCREENS.BOOKING_CONFIRMATION_SCREEN}
        component={BookingConfirmationScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.SendAMessageWithCard.scope,
            messages.SendAMessageWithCard.options,
          ),
        }}
        key={SCREENS.CARD_PAYMENT_SCREEN}
        name={SCREENS.CARD_PAYMENT_SCREEN}
        component={CardPaymentScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.giftCards.scope,
            messages.giftCards.options,
          ),
        }}
        key={SCREENS.GIFT_CARDS_SCREEN}
        name={SCREENS.GIFT_CARDS_SCREEN}
        component={GiftCardsScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.promoCodes.scope,
            messages.promoCodes.options,
          ),
        }}
        key={SCREENS.PROMO_CODES_SCREEN}
        name={SCREENS.PROMO_CODES_SCREEN}
        component={PromoCodesScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.joinMembership.scope,
            messages.joinMembership.options,
          ),
        }}
        key={SCREENS.MEMBERSHIP_SCREEN}
        name={SCREENS.MEMBERSHIP_SCREEN}
        component={MembershipScreen}
      />
      <Stack.Screen
        options={{
          title: translate(messages.courses.scope, messages.courses.options),
        }}
        key={SCREENS.COURSES_SCREEN}
        name={SCREENS.COURSES_SCREEN}
        component={CoursesScreen}
      />

      <Stack.Screen
        options={{
          title: translate(messages.help.scope, messages.help.options),
        }}
        key={SCREENS.HELP_SCREEN}
        name={SCREENS.HELP_SCREEN}
        component={HelpScreen}
      />

      <Stack.Screen
        options={{
          title: translate(messages.settings.scope, messages.settings.options),
        }}
        key={SCREENS.SETTINGS_SCREEN}
        name={SCREENS.SETTINGS_SCREEN}
        component={SettingsScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.changeCountry.scope,
            messages.changeCountry.options,
          ),
        }}
        key={SCREENS.CHANGE_COUNTRY_SCREEN}
        name={SCREENS.CHANGE_COUNTRY_SCREEN}
        component={ChangeCountryScreen}
      />

      <Stack.Screen
        options={{
          title: location ? location.title || 'Details' : 'Details',
        }}
        key={SCREENS.LOCATION_EXTENDED_DETAILS_SCREEN}
        name={SCREENS.LOCATION_EXTENDED_DETAILS_SCREEN}
        component={LocationExtendedDetailsScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(messages.payments.scope, messages.payments.options),
        }}
        key={SCREENS.PAYMENT_PAGE_SCREEN}
        name={SCREENS.PAYMENT_PAGE_SCREEN}
        component={PaymentPageScreen}
      />
      <Stack.Screen
        options={({ navigation, route }) => ({
          headerShown: true,
          headerRight: (props) => {
            const { booking } = route.params;
            return (
              <TouchableOpacity
                style={{
                  width: 25,
                  height: 25,
                  zIndex: 1,
                  marginRight: theme.space.s,
                }}
                onPress={() => {
                  dispatch(
                    currentBookingActions.shareAppointment({
                      id: booking.id,
                      mode: 1,
                    }),
                  );
                  Share.share({
                    message:
                      `${ICONS_BASE_URL}/location/` + booking.location_data.id, //'marketplace://appoint/' + (booking.id || booking_id),
                  });
                }}>
                <FontAwesome5Icon
                  color={theme.colors.background}
                  name="share"
                  size={25}
                />
              </TouchableOpacity>
            );
          },
          title: translate(
            messages.bookingDetails.scope,
            messages.bookingDetails.options,
          ),
        })}
        key={SCREENS.BOOKING_DETAILS_SCREEN}
        name={SCREENS.BOOKING_DETAILS_SCREEN}
        component={BookingDetailsScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(
            messages.invoiceDetails.scope,
            messages.invoiceDetails.options,
          ),
        }}
        key={SCREENS.INVOICES_DETAILS}
        name={SCREENS.INVOICES_DETAILS}
        component={InvoicesDetailsScreen}
      />
      <Stack.Screen
        options={{
          headerShown: false,
        }}
        key={SCREENS.FIRST_TIME_SCREEN}
        name={SCREENS.FIRST_TIME_SCREEN}
        component={FirstTimeScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(messages.reviews.scope, messages.reviews.options),
        }}
        key={SCREENS.REVIEWS_SCREEN}
        name={SCREENS.REVIEWS_SCREEN}
        component={ReviewsScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: location ? location.title || 'About' : 'About',
        }}
        key={SCREENS.ABOUT_SCREEN}
        name={SCREENS.ABOUT_SCREEN}
        component={AboutScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(
            messages.personalInfo.scope,
            messages.personalInfo.options,
          ),
        }}
        key={SCREENS.PRECONFIRMATION_SCREEN}
        name={SCREENS.PRECONFIRMATION_SCREEN}
        component={PreconfirmationScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(messages.menu.scope, messages.menu.options),
        }}
        key={SCREENS.ACCOUNT_MENU_SCREEN}
        name={SCREENS.ACCOUNT_MENU_SCREEN}
        component={AccountMenuScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(
            messages.verification.scope,
            messages.verification.options,
          ),
        }}
        key={SCREENS.VERIFY_SCREEN}
        name={SCREENS.VERIFY_SCREEN}
        component={PassportVerificationScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          title: translate(messages.addCard.scope, messages.addCard.options),
        }}
        key={SCREENS.ADD_CARD_SCREEN}
        name={SCREENS.ADD_CARD_SCREEN}
        component={AddCardScreen}
      />
      <Stack.Screen
        options={{
          cardStyle: {
            backgroundColor: 'transparent',
          },
          headerShown: false,
          presentation: 'transparentModal',
          animationEnabled: false,
        }}
        key={SCREENS.MODAL_COMPONENT_SCREEN}
        name={SCREENS.MODAL_COMPONENT_SCREEN}
        component={ModalScreen}
      />
    </Stack.Navigator>
  );
};
