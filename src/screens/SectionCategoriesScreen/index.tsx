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
  IServicesCategoriesList,
  IServicesCategory,
  IServicesContainerStateLoading,
  IServicesSection,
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
import SectionSlider from './components/SectionSlider';
import ServicesSectionsCategoriesListComponent from 'screens/ExploreScreen/components/ServicesSectionsCategoriesListComponent';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';

const SectionCategoriesScreen: React.FC<ILocationDetailsProps> = ({
  route,
}) => {
  const { choosenSection, icon } = route.params;
  const { selectors: servicesContainerSelectors } = useServicesContainerSlice();
  const {
    selectors: searchLocationsContainerSelectors,
    actions: searchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const [selectedSection, setSelectedSection] = useState(choosenSection);
  const SelectorCategories = useSelector(
    servicesContainerSelectors.servicesCategories,
  ) as IServicesCategoriesList;

  const dispatch = useDispatch();

  function onChoose(section: IServicesSection) {
    dispatch(
      searchLocationsContainerActions.setSelectedServicesSection({
        selectedSection: section,
        refresh: true,
      }),
    );
    setSelectedSection(section);
  }

  function goToSearch(category: IServicesCategory) {
    dispatch(
      searchLocationsContainerActions.setSelectedServicesSection({
        selectedSection: category,
        refresh: true,
      }),
    );
    dispatch(
      navigationProviderActions.navigate({
        screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
        params: {
          icon: icon,

          selectedSection: category,
        },
      }),
    );
  }

  const theme = useTheme();
  const styles = makeStyles();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <SectionSlider
          chooseOne
          icon={icon}
          onChoose={onChoose}
          choosenSection={selectedSection}
        />
      </View>
      <SafeAreaView
        style={{
          flex: 1,
          paddingBottom: theme.insets.bottom,
        }}>
        <ServicesSectionsCategoriesListComponent
          icon={icon}
          noMore
          title={translate(
            messages.categories.scope,
            messages.categories.options,
          )}
          onChooseSection={onChoose}
          onPress={goToSearch}
          choosenSection={selectedSection}
        />
      </SafeAreaView>
    </SafeAreaView>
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
  route: {
    params: { choosenSection: IServicesSection; icon: boolean };
  };
}
export default SectionCategoriesScreen;
