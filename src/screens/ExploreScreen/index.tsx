import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  SectionList,
  TouchableOpacity,
  View,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import {
  ILocation,
  ILocationsContainerStateLoading,
  ILocationsList,
  ILongLat,
  ITag,
} from 'containers/LocationsContainer/slice/types';

import LocationsLoader from './components/LocationsLoader';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import ServicesSectionsListComponent from './components/ServicesSectionsListComponent';
import TopRatedLocations from './components/TopRatedLocations';

import GreetingHeaderComponent from './components/GreetingHeaderComponent';
import { useTopRatedLocationsSlice } from 'containers/TopRatedLocations/slice';
import UpcomingBookings from './components/UpcomingBookings';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import RecentlyViewed from './components/RecentlyViewedComponent';
import ServicesSectionsCategoriesListComponent from './components/ServicesSectionsCategoriesListComponent';
import LocationsSearchComponent from 'screens/OffersScreen/components/LocationsListByTypesComponent/LocationsSearchComponent';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { ITopRatedLocations } from 'containers/TopRatedLocations/slice/types';
import { SCREENS } from 'navigators/constants';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import SearchModalComponent from 'screens/OffersScreen/components/LocationsListByTypesComponent/SearchModalComponent';
import LocationMapSearchComponent from 'screens/OffersScreen/components/LocationsListByTypesComponent/LocationMapSearchComponent';
import PopularTraetementsListComponent from './components/PopularTraetementsListComponent';
import { ServicesContainerState } from 'containers/ServicesContainer/slice/types';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import Octicons from 'react-native-vector-icons/Octicons';

const ExploreScreen: React.FC<IExploreScreenProps> = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [searchToggled, setSearchToggled] = useState(false);
  const { actions, selectors } = useLocationsContainerSlice();
  const { selectors: authSelectors } = useAuthHelperSlice();

  const { actions: servicesListActions, selectors: servicesListSelectors } =
    useServicesContainerSlice();
  const [filterBySearchLocations, setfilterBySearchLocations] = useState<
    ILocation[] | null
  >([]);
  const {
    actions: topRatedLocationsActions,
    selectors: topRatedLocationsSelectors,
  } = useTopRatedLocationsSlice();
  const topRatedLocations = useSelector(
    topRatedLocationsSelectors.topRatedLocations,
  ) as ITopRatedLocations;
  const {
    selectors: searchLocationsContainerSelectors,
    actions: searchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const locationsMapPage = useSelector(
    servicesListSelectors.locationsMapPage,
  ) as number;
  const locationsTypes = useSelector(
    topRatedLocationsSelectors.locationsTypes,
  ) as Array<string>;
  const {
    actions: historyContainerActions,
    selectors: historyContainerSelectors,
  } = useHistoryContainerSlice();

  const loading = useSelector(
    servicesListSelectors.loading,
  ) as ServicesContainerState;

  const user = useSelector(authSelectors.user) as ServicesContainerState;

  useEffect(() => {
    dispatch(topRatedLocationsActions.getLocationsTypes({}));
    dispatch(
      historyContainerActions.getUpcomingAppointments({ limit: 10, page: 0 }),
    );
    dispatch(
      actions.getLocations({
        search_tags: [''],
      }),
    );
    dispatch(servicesListActions.getMostPopularTreatments({}));
  }, []);

  function handleSearch(keyword: string) {
    setKeyword(keyword);

    if (!keyword || !keyword.toLowerCase) {
      onToggleSearch();

      return setfilterBySearchLocations(null);
    }
    onToggleSearch(true);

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

    // const final = topRatedLocations.locations.reduce(
    //   (acc: ILocation[], location: ILocation) => {
    //     const includedLocation = location.title
    //       ?.toLowerCase()
    //       .includes(keyword.toLowerCase());
    //     if (includedLocation) {
    //       acc.push(location);
    //       return acc;
    //     }
    //     for (let index = 0; index < item.locations.length; index++) {
    //       if (
    //         item.locations[index].services?.findIndex((service) =>
    //           service.title?.toLowerCase().includes(keyword.toLowerCase()),
    //         ) !== -1
    //       ) {
    //         includedLocations.push(item.locations[index]);
    //       }
    //       if (
    //         item.locations[index].tags?.findIndex((tag: ITag) =>
    //           tag.tag?.toLowerCase().includes(keyword.toLowerCase()),
    //         ) !== -1
    //       ) {
    //         includedLocations.push(item.locations[index]);
    //       }
    //     }
    //     if (!!includedLocations) {
    //       acc.push({ category: item.category, locations: includedLocations });
    //     }
    //     return acc;
    //   },
    //   [] as ILocation[],
    // );
    const final = locationsTypes?.reduce((acc, type) => {
      acc = acc.concat(...(topRatedLocations.get(type)?.locations || []));
      return acc;
    }, [] as ILocation[]);
    setfilterBySearchLocations(final);
  }

  const translateAnim = useRef(
    new Animated.Value(-theme.dimensions.height - 70),
  ).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  function onToggleSearch(show?: boolean) {
    if (show) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateAnim, {
        toValue: -theme.dimensions.height - 70,
        duration: 500,
        useNativeDriver: true,
      }).start();
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }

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
    const newPage = locationsMapPage > page ? page + 1 : page;

    if (newPage <= page || loading.locationsMap) return;

    setPage(newPage);
  }

  const sections = [
    {
      title: 'Greeting',
      data: [
        {
          key: 'greetingHeader',
          component: !searchToggled && <GreetingHeaderComponent />,
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
    {
      title: 'Search',
      data: [
        {
          key: 'locationsSearch',
          component: null,
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
    {
      title: 'Another',
      data: [
        {
          key: 'upcomingBookings',
          component: user && <UpcomingBookings />,
        },
        // {
        //   key: 'popularTreatmentsList',
        //   component: <PopularTraetementsListComponent />,
        // },
        {
          key: 'servicesSectionsList',
          component: <ServicesSectionsListComponent numColumns={1} />,
        },
        // {
        //   key: 'topRatedLocations',
        //   component: <TopRatedLocations />,
        // },
        {
          key: 'locationMapSearch',
          component: (
            <LocationMapSearchComponent page={page} setPage={setPage} />
          ),
        },
        {
          key: 'recentlyViewed',
          component: <RecentlyViewed />,
        },
      ],
      renderItem: ({ item }) => <View key={item.key}>{item.component}</View>,
    },
  ];

  return (
    <>
      <SafeAreaView style={styles.container}>
        <SectionList
          scrollEnabled={!keyword}
          stickySectionHeadersEnabled={true}
          stickyHeaderIndices={[1]}
          onScroll={({ nativeEvent }) => {
            if (isCloseToBottom(nativeEvent) && !loading.locationsMap) {
              onEndReached();
            }
          }}
          renderSectionHeader={(props) => {
            if (props.section.data[0].key === 'upcomingBookings')
              return (
                <LocationsSearchComponent
                  onPress={() => {
                    dispatch(
                      searchLocationsContainerActions.setOnlyOffers({
                        onlyOffers: false,
                      }),
                    );
                    dispatch(
                      navigationActions.navigate({
                        screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                        params: { icon: false },
                      }),
                    );
                    dispatch(
                      searchLocationsContainerActions.setSelectedServicesSection(
                        {
                          selectedSection: null,
                          refresh: true,
                        },
                      ),
                    );
                  }}
                  keyword={keyword}
                  onFocus={() => {}}
                  onCancel={() => {
                    setKeyword('');
                    onToggleSearch();
                  }}
                  handleSearch={handleSearch}
                />
              );

            return null;
          }}
          sections={sections}
          keyExtractor={(item, index) => item.key + index}
        />
      </SafeAreaView>

      <Animated.View
        style={{
          zIndex: !!keyword ? 1 : -1,
          height: theme.dimensions.height,
          width: theme.dimensions.width,
          top: 140 + theme.insets.top,
          position: 'absolute',
          opacity: fadeAnim,
          backgroundColor: theme.colors.background,
          transform: [{ translateY: translateAnim }],
        }}>
        <SearchModalComponent
          goToSearch={() =>
            dispatch(
              navigationActions.navigate({
                screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                params: { icon: false },
              }),
            )
          }
          inputValue={keyword}
          onSetText={(text) => handleSearch(text)}
          locations={filterBySearchLocations}
        />
      </Animated.View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  cardContainer: {
    marginVertical: 10,
    paddingHorizontal: 10,
    flex: 1,
  },
  locationCard: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  cardButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    width: 250,
    height: 50,
    paddingBottom: 10,
    paddingRight: 10,
    paddingVertical: 2,
  },
  blueButton: {
    backgroundColor: theme.colors.secondary,
    padding: 4,
    borderRadius: 10,
    width: 80,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  pinkButton: {
    backgroundColor: '#fb646f',
    padding: 4,
    borderRadius: 10,
    width: 80,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  searchBar: {
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    marginHorizontal: 10,
    marginVertical: 10,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
}));
export interface IExploreScreenProps {}
export default ExploreScreen;

// <ScrollView
// scrollEventThrottle={5}
// onScroll={({ nativeEvent }) => {
//   if (isCloseToBottom(nativeEvent) && !loading.locationsMap) {
//     onEndReached();
//   }
// }}
// showsVerticalScrollIndicator={false}
// stickyHeaderIndices={[1]}>
// {!searchToggled && <GreetingHeaderComponent />}

// <LocationsSearchComponent
//   onPress={() => {
//     dispatch(
//       searchLocationsContainerActions.setOnlyOffers({
//         onlyOffers: false,
//       }),
//     );
//     dispatch(
//       navigationActions.navigate({
//         screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
//         params: { icon: false },
//       }),
//     );
//     dispatch(
//       searchLocationsContainerActions.setSelectedServicesSection({
//         selectedSection: null,
//         refresh: true,
//       }),
//     );
//   }}
//   keyword={keyword}
//   onFocus={() => {
//     onToggleSearch(true);
//   }}
//   onCancel={() => {
//     setKeyword('');
//     onToggleSearch();
//   }}
//   handleSearch={handleSearch}
// />
// {user && <UpcomingBookings />}
// {/* <PopularTraetementsListComponent /> */}
// <ServicesSectionsListComponent numColumns={1} />
// {/* <TopRatedLocations /> */}
// <LocationMapSearchComponent page={page} setPage={setPage} />
// <RecentlyViewed />
// </ScrollView>
