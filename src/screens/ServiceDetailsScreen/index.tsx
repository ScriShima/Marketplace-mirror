import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
  StatusBar,
  Image,
  ImageBackground,
  Linking,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import Feather from 'react-native-vector-icons/Feather';

import JSONTree from 'react-native-json-tree';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ILocation,
  ILocationsContainerStateLoading,
} from 'containers/LocationsContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import BookNowComponent from 'components/BookNowComponent';

import {
  IService,
  IServicesContainerStateLoading,
} from 'containers/ServicesContainer/slice/types';
// import ServicesLoader from './components/ServicesLoader';

import { loadState, saveState } from 'utils/localStorage';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import messages from './messages';
import { format, parseISO } from 'date-fns';
import { SCREENS } from 'navigators/constants';
import ServiceComponent from 'screens/BookingDetailsScreen/ServiceComponent';
import LeaveReviewComponent from 'screens/BookingDetailsScreen/LeaveReviewComponent';

const ServiceDetailsScreen: React.FC<ILocationDetailsProps> = ({ route }) => {
  const { service } = route.params || {};

  useEffect(() => {
    //get service on mount

    return () => {
      //clear service on dismount
    };
  }, []);

  const theme = useTheme();
  const styles = makeStyles();

  return (
    <View style={styles.container}>
      <ServiceComponent noDetails service={service} />
      {!!service.m_description && (
        <View style={{ marginTop: theme.space.s }}>
          <FormattedMessage
            style={{ fontSize: theme.fontSizes.h4.md }}
            customFontFamily="POPPINS_BOLD">
            Description
          </FormattedMessage>
          <FormattedMessage customFontFamily="POPPINS_MEDIUM">
            {service.m_description}
          </FormattedMessage>
          {/* <LeaveReviewComponent
            reviewLeaved={() => {
              setReviewLeaved(true);
            }}
            onLeaveReview={() => {}}></LeaveReviewComponent> */}
        </View>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.m,
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: theme.space.s,
    resizeMode: 'cover',
    marginRight: theme.space.s,
  },
  locationDataItem: {
    flexDirection: 'row',
    marginBottom: theme.space.s,
  },
}));
export interface ILocationDetailsProps {
  route: { params: any };
}
export default ServiceDetailsScreen;
