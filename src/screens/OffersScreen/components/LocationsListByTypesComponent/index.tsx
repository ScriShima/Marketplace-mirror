import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  FlatList,
  Text,
  SafeAreaView,
  ActivityIndicator,
  ScrollView,
  Animated,
  SectionList,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import {
  ILocation,
  ILocationsList,
  ILongLat,
  ITag,
  LocationsContainerState,
} from 'containers/LocationsContainer/slice/types';
import LocationCardComponent from 'screens/ExploreScreen/components/LocationCardComponent';
import LocationsLoader from 'screens/ExploreScreen/components/LocationsLoader';

import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';

import JSONTree from 'react-native-json-tree';
import LocationsSearchComponent from './LocationsSearchComponent';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import {
  IOrderByTypes,
  SearchLocationsContainerState,
} from 'containers/SearchLocationsContainer/slice/types';
import { format } from 'date-fns';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import ImageSlider from 'components/ImageSlider';
import SpecialOfferImageSlider from 'components/SpecialOfferImageSlider';
import {
  ISectionsCategoryMap,
  ISectionsMap,
  ServicesContainerState,
} from 'containers/ServicesContainer/slice/types';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { CouponOffer } from 'containers/ReferalContainer/slice/types';
import { useFocusEffect } from '@react-navigation/native';
import ServicesSectionsListComponent from 'screens/ExploreScreen/components/ServicesSectionsListComponent';
import { loadState } from 'utils/localStorage';
import AskForLocationComponent from '../AskForLocationComponent';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { AuthHelperState } from 'containers/AuthHelper/slice/types';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { TouchableOpacity } from 'react-native-gesture-handler';
import { translate } from 'i18n';
import SearchModalComponent from './SearchModalComponent';
import SuggestionsBlock from 'components/suggestionsBlock';
import ServicesSectionsCategoriesListComponent from 'screens/ExploreScreen/components/ServicesSectionsCategoriesListComponent';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import LocationMapSearchComponent, {
  LocationWithCategory,
} from './LocationMapSearchComponent';
import HeaderSearchComponent from './HeaderSearchComponent';
import CouponImagesComponent from '../CouponImagesComponent';

const LocationsListByTypesComponent: React.FC<
  ILocationsListByTypesComponentProps
> = () => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [filterBySearchLocations, setfilterBySearchLocations] = useState<
    LocationWithCategory[] | null
  >(null);

  const { actions, selectors } = useLocationsContainerSlice();
  const { actions: authActions, selectors: authSelectors } =
    useAuthHelperSlice();
  const {
    selectors: searchLocationsContainerSelectors,
    actions: searchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();

  const {
    selectors: ServicesContainerSelectors,
    actions: ServicesContainerActions,
  } = useServicesContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();

  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const locationsMapPageDiscounted = useSelector(
    ServicesContainerSelectors.locationsMapPageDiscounted,
  ) as number;

  const myLocation = useSelector(
    selectors.myLocation,
  ) as LocationsContainerState['myLocation'];
  const token = useSelector(authSelectors.token) as AuthHelperState['token'];

  const couponOffers = useSelector(
    ReferalContainerSelectors.couponOffers,
  ) as CouponOffer[];
  const categories = useSelector(
    ServicesContainerSelectors.servicesCategories,
  ) as ILocationsList;

  const locationsByCategory = useSelector(
    selectors.locationsByCategory,
  ) as ILocationsList;
  const loading = useSelector(
    selectors.loading,
  ) as ServicesContainerState['loading'];

  // useEffect(() => {
  //   const categoryIds = categories?.map((item) => item.id);
  //   dispatch(actions.getLocationsByCategory({ category_id: categoryIds }));
  // }, [categories]);

  useEffect(() => {
    dispatch(ReferalContainerActions.getCouponOffers({}));
  }, [myLocation]);

  function handleSearch(keyword: string) {
    setKeyword(keyword);

    if (!keyword || !keyword.toLowerCase) {
      // onToggleSearch();
      setShowSearch(false);
      return setfilterBySearchLocations(null);
    }
    // onToggleSearch(true);
    setShowSearch(true);

    dispatch(
      searchLocationsContainerActions.setSearchText({
        text: keyword || '',
      }),
    );

    // dispatch(
    //   searchLocationsContainerActions.persistSearchHistory({
    //     text: keyword || '',
    //   }),
    // );
  }
  // return null;sdjlsdjspdsdkjskoj

  // // [1212, 223, 22]
  // // {121:ssdfsd, 223:ssdsd}
  // const locationsByType = locationsByCategory?.reduce(
  //   (acc, location) => {
  //     location.categories.forEach((item) => {
  //       if (categoriesWithNames[item]) {
  //         if (acc[categoriesWithNames[item].category]) {
  //           acc[categoriesWithNames[item].category].push(location);
  //           return;
  //         } else {
  //           acc[categoriesWithNames[item].category] = [location];
  //           return;
  //         }
  //       } else {
  //         acc.Others.push(location);
  //       }
  //     });

  //     return acc;
  //   },
  //   { Others: [] },
  // );

  // const locationsByTypeFiltered = Object.keys(locationsByType).map((item) => {
  //   const locations = locationsByType[key];
  //   locations.filter(item);
  //   return locations.filter(function (item, pos) {
  //     return locations.indexOf(item) == pos;
  //   });
  // });
  const [showSearch, setShowSearch] = useState(false);

  const isCloseToBottom = ({
    layoutMeasurement,
    contentOffset,
    contentSize,
  }) => {
    const paddingToBottom = 20;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };

  function onEndReached() {
    const newPage = locationsMapPageDiscounted > page ? page + 1 : page;

    if (newPage <= page || loading.locationsMap) return;

    setPage(newPage);
  }
  const locationMapSearchComponent = (
    <LocationMapSearchComponent setPage={setPage} page={page} discounted />
  );

  const sections = [
    {
      title: 'Coupons',
      data: [
        {
          key: 'CouponImages',
          component: !!couponOffers && (
            <CouponImagesComponent couponOffers={couponOffers} />
          ),
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
    {
      title: 'Services',
      data: [
        {
          key: 'ServicesSectionList',
          component: <ServicesSectionsListComponent icon horizontal />,
        },
      ],
      renderItem: ({ item }) => (
        <View key={item.key} style={{ marginBottom: theme.space.s }}>
          {item.component}
        </View>
      ),
    },
    {
      title: 'Location',
      data: [
        {
          key: 'AskForLocation',
          component: !!token && <AskForLocationComponent />,
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
    {
      title: 'Message',
      data: [
        {
          key: 'FormatedMessage',
          component: (
            <FormattedMessage
              style={{
                fontWeight: 'bold',
                textAlign: 'center',
              }}
              {...messages.findBestOffers}
            />
          ),
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
    {
      title: 'LocationMapSearch',
      data: [
        {
          key: 'LocationMapSearch',
          component: locationMapSearchComponent,
        },
      ],
      renderItem: ({ item, index }) => (
        <View key={`${item.key}-${index}`}>{item.component}</View>
      ),
    },
  ];

  return (
    <>
      <HeaderSearchComponent
        keyword={keyword}
        handleSearch={handleSearch}
        show={showSearch}
      />
      <View style={{ height: 80, width: '100%' }}>
        <LocationsSearchComponent
          onPress={() => {
            dispatch(
              searchLocationsContainerActions.setOnlyOffers({
                onlyOffers: true,
              }),
            );
            dispatch(
              navigationActions.navigate({
                screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                params: { icon: true },
              }),
            );
            dispatch(
              searchLocationsContainerActions.setSelectedServicesSection({
                selectedSection: null,
                refresh: true,
              }),
            );
          }}
          keyword={keyword}
          onCancel={() => {
            setKeyword('');
            setShowSearch(false);
          }}
          handleSearch={handleSearch}
        />
      </View>
      <SectionList
        keyExtractor={({ item, index }) => `${index}`}
        scrollEventThrottle={16}
        sections={sections}
        onScroll={({ nativeEvent }) => {
          if (isCloseToBottom(nativeEvent) && loading.locationsMap) {
            onEndReached();
          }
        }}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
}));
export interface ILocationsListByTypesComponentProps {}
export default LocationsListByTypesComponent;

// {/* <ScrollView
//         scrollEventThrottle={16}
//         onScroll={({ nativeEvent }) => {
//           if (isCloseToBottom(nativeEvent) && loading.locationsMap) {
//             onEndReached();
//           }
//         }}
//         stickyHeaderIndices={[0]}>
//         {/* <JSONTree hideRoot data={{ locationsByType }} /> */}
//         <LocationsSearchComponent
//           onPress={() => {
//             dispatch(
//               searchLocationsContainerActions.setOnlyOffers({
//                 onlyOffers: true,
//               }),
//             );
//             dispatch(
//               navigationActions.navigate({
//                 screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
//                 params: { icon: true },
//               }),
//             );
//             dispatch(
//               searchLocationsContainerActions.setSelectedServicesSection({
//                 selectedSection: null,
//                 refresh: true,
//               }),
//             );
//           }}
//           keyword={keyword}
//           onCancel={() => {
//             setKeyword('');
//             setShowSearch(false);
//           }}
//           handleSearch={handleSearch}
//         />

//         <View style={{ paddingBottom: 150 }}>
//           {!!couponOffers.length && (
//             <CouponImagesComponent couponOffers={couponOffers} />
//           )}

//           <View style={{ marginBottom: theme.space.s }}>
//             <ServicesSectionsListComponent icon horizontal />
//           </View>
//           {!!token && <AskForLocationComponent></AskForLocationComponent>}
//           <FormattedMessage
//             style={{
//               fontWeight: 'bold',
//               textAlign: 'center',
//             }}
//             {...messages.findBestOffers}
//           />
//           <LocationMapSearchComponent
//             setPage={setPage}
//             page={page}
//             discounted></LocationMapSearchComponent>
//         </View>
//       </ScrollView> */}
