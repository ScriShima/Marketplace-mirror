import useTheme from 'hooks/useTheme';
import React, { useEffect, useRef, useState } from 'react';
import {
  Text,
  SafeAreaView,
  View,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { ScrollView } from 'react-native-gesture-handler';

import { Modalize } from 'react-native-modalize';
import { useDispatch, useSelector } from 'react-redux';

import { translate } from 'i18n';
import { format } from 'date-fns';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import {
  ILocationsList,
  IMarketPlaceTagsList,
  LocationsContainerState,
} from 'containers/LocationsContainer/slice/types';
import ModalSelector from 'react-native-modal-selector';
import Slider from '@react-native-community/slider';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import {
  IOrderByTypes,
  SearchLocationsContainerState,
} from 'containers/SearchLocationsContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import {
  IPopularTreatement,
  IPopularTreatementList,
  IServicesSection,
  IServicesSectionsList,
} from 'containers/ServicesContainer/slice/types';
import SearchTreatementModelizer from './components/SearchTreatementModelizer';
import MapModelizer from './components/MapModelizer';

import PostCodeSearchModelizer from './components/PostCodeSearchModelizer';
import DatePickerModelizer from './components/DatePickerModelizer';
import FiltersModelizer from './components/FiltersModelizer';
import SearchInputsComponent from './components/SearchInputsComponent';
import SearchResultsListComponent from './components/SearchResultsList';
import { useNavigation } from '@react-navigation/native';
import SectionSlider from 'screens/SectionCategoriesScreen/components/SectionSlider';
import { ReloadInstructions } from 'react-native/Libraries/NewAppScreen';
import LocationsSearchComponent from 'screens/ExploreScreen/components/LocationsSearchComponent';
import { PermissionsAndroid } from 'react-native';
async function requestLocationPermission() {
  try {
    return await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
  } catch (err) {
    console.warn(err);
  }
}
const LocationsSearchScreen: React.FC<ILocationsSearchScreenProps> = ({
  route,
}) => {
  const { selectedSection: choosenSectionParam, icon } = route?.params || {};
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const postCodeModelizeRef = useRef<Modalize>(null);
  const dateSelectModelizeRef = useRef<Modalize>(null);
  const searchModelizeRef = useRef<Modalize>(null);
  const filtersModelizeRef = useRef<Modalize>(null);
  const mapModelizeRef = useRef<Modalize>(null);
  const timeout = useRef<NodeJS.Timeout | any>(null);
  const locationTextInput = useRef(null);
  const treatmentTextInput = useRef(null);

  const {
    actions: locationsContainerActions,
    selectors: locationsContainerSelectors,
  } = useLocationsContainerSlice();

  const {
    selectors: SearchLocationsContainerSelectors,
    actions: SearchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();

  const selectedPostCode = useSelector(
    SearchLocationsContainerSelectors.selectedPostCode,
  ) as string;
  const loading = useSelector(
    locationsContainerSelectors.loading,
  ) as LocationsContainerState['loading'];

  const selectedPopularTreatement = useSelector(
    SearchLocationsContainerSelectors.selectedPopularTreatement,
  ) as IPopularTreatement;
  const selectedSection = useSelector(
    SearchLocationsContainerSelectors.selectedSection,
  ) as IServicesSection;
  const selectedSections = useSelector(
    SearchLocationsContainerSelectors.selectedSections,
  ) as IServicesSection[];

  const orderBy = useSelector(
    SearchLocationsContainerSelectors.orderBy,
  ) as IOrderByTypes;

  const locations = useSelector(
    locationsContainerSelectors.searchLocations,
  ) as ILocationsList;
  const searchString = useSelector(
    SearchLocationsContainerSelectors.searchString,
  ) as string;
  const [localSearchStringText, setLocalSearchStringText] =
    useState(searchString);

  const locationSearch = useSelector(
    SearchLocationsContainerSelectors.locationSearch,
  ) as string;
  const onlyOffers = useSelector(
    SearchLocationsContainerSelectors.onlyOffers,
  ) as boolean;

  const maxPrice = useSelector(
    SearchLocationsContainerSelectors.maxPrice,
  ) as number;

  const startTimeDate = useSelector(
    SearchLocationsContainerSelectors.startTimeDate,
  ) as Date;
  const endTimeDate = useSelector(
    SearchLocationsContainerSelectors.endTimeDate,
  ) as Date;
  const selectedDate = useSelector(
    SearchLocationsContainerSelectors.selectedDate,
  ) as string[];
  const maxRating = useSelector(
    SearchLocationsContainerSelectors.maxRating,
  ) as number;

  let endDate: string;
  let startDate: string;
  const choosenSection = choosenSectionParam || selectedSection;
  const navigation = useNavigation();
  const isCloseToBottom = ({
    layoutMeasurement,
    contentOffset,
    contentSize,
  }: any) => {
    const paddingToBottom = 0;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };

  if (selectedDate.length === 1) {
    if (new Date(selectedDate[0]) < new Date()) startDate = selectedDate[0];
    else endDate = selectedDate[0];
  } else if (selectedDate.length === 2) {
    startDate = selectedDate[0];
    endDate = selectedDate[1];
  }

  useEffect(() => {
    searchLocations(true);
  }, [
    selectedSections,
    selectedPopularTreatement,
    searchString,
    endTimeDate,
    startTimeDate,
    selectedDate,
    locationSearch,
  ]);

  function chooseSection(section: IServicesSection) {
    console.log('TRIGGER');
    dispatch(
      SearchLocationsContainerActions.setSelectedServicesSection({
        selectedSection: section,
      }),
    );
  }

  function onEndReached() {
    searchLocations();
  }

  const searchLocations = (refresh?: boolean) => {
    // searchString != '' &&
    //   dispatch(
    //     SearchLocationsContainerActions.persistSearchHistory({
    //       text: searchString,
    //     }),
    //   );

    const newPage = refresh ? 1 : locations.totalPages > page ? page + 1 : page;

    if (page === newPage && !refresh) return;

    let anyDate =
      format(new Date(startTimeDate), 'HH:mm:ss') ===
      format(new Date(endTimeDate), 'HH:mm:ss');

    dispatch(
      locationsContainerActions.searchLocations({
        refresh,
        page: newPage,
        limit: 10,
        order_by: orderBy,
        location_name: locationSearch,
        search_treatment: searchString,
        search_postcode: selectedPostCode,
        search_tags: [],
        // searchString != '' ? [searchString] :
        search_services: searchString,
        search_date_from: startDate,
        only_offers: onlyOffers ? 1 : 0,
        search_date_to: endDate,
        search_time_from: !anyDate
          ? startTimeDate
            ? format(new Date(startTimeDate), 'HH:mm:ss')
            : ''
          : undefined,
        search_time_to: !anyDate
          ? endTimeDate
            ? format(new Date(endTimeDate), 'HH:mm:ss')
            : ''
          : undefined,
        // price_min: 0,
        max_price: maxPrice,
        min_rating: maxRating > 0 ? maxRating + 1 : 0,
        search_category: selectedSections.map((item) => item.id) || [],
      }),
    );

    setPage(newPage);
  };

  // function onChangeLocationText(text: string) {
  //   setLocationText(text);

  //   timeout.current && clearTimeout(timeout.current);
  //   timeout.current = setTimeout(() => {
  //     dispatch(
  //       SearchLocationsContainerActions.setLocationSearch({
  //         text: text,
  //       }),
  //     );
  //   }, 1000);
  // }

  const onChangeSearchText = (text: string) => {
    setLocalSearchStringText(text);
    timeout.current && clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      dispatch(SearchLocationsContainerActions.setSearchText({ text }));
    }, 1000);
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <ScrollView
          scrollEventThrottle={1}
          onScroll={({ nativeEvent }) => {
            if (
              isCloseToBottom(nativeEvent) &&
              !loading.searchLocations &&
              !loading.locations
            ) {
              onEndReached();
            }
          }}
          style={{ width: '100%' }}
          stickyHeaderIndices={[0, 3]}>
          <TouchableOpacity
            onPress={() => treatmentTextInput.current?.focus()}
            style={styles.searchBoxContainer}>
            <View style={[styles.searchBox]}>
              <TouchableOpacity
                style={{
                  justifyContent: 'center',
                  // backgroundColor: 'blue',
                  paddingHorizontal: theme.space.s,
                  position: 'absolute',
                  zIndex: 2,
                }}
                onPress={() => {
                  navigation.goBack();
                }}>
                <Ionicons
                  name="arrow-back"
                  size={25}
                  color={theme.colors.textColor}
                />
              </TouchableOpacity>

              <View style={styles.searchInput}>
                <TextInput
                  ref={treatmentTextInput}
                  onChangeText={onChangeSearchText}
                  placeholderTextColor={theme.colors.grayColor}
                  placeholder={translate(
                    messages.ByTreatment.scope,
                    messages.ByTreatment.options,
                  )}
                  style={{
                    color: theme.colors.textColor,
                    width: '100%',
                    textAlign: 'center',
                  }}
                  value={localSearchStringText}
                />
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => locationTextInput.current?.focus()}
            style={[
              {
                marginHorizontal: theme.space.s,
                flexDirection: 'row',
                paddingVertical: theme.space.s,
                justifyContent: 'center',
                marginTop: theme.space.s,
              },
              styles.searchBoxContainer,
            ]}>
            <TextInput
              style={{ color: theme.colors.textColor }}
              ref={locationTextInput}
              onChangeText={(text) => {
                dispatch(
                  SearchLocationsContainerActions.setLocationSearch({
                    text,
                  }),
                );
              }}
              placeholder={translate(
                messages.Venue.scope,
                messages.Venue.options,
              )}
              placeholderTextColor={theme.colors.grayColor}
              value={locationSearch}></TextInput>
          </TouchableOpacity>
          <SectionSlider
            icon={icon}
            categories={!!selectedSection?.section_id}
            onChoose={chooseSection}
            choosenSection={choosenSection}
          />
          <SearchInputsComponent
            opendateSelect={() => {
              dateSelectModelizeRef.current?.open();
            }}
            openPostCodesSelect={() => postCodeModelizeRef.current?.open()}
            openFiltersSelect={() => filtersModelizeRef.current?.open()}
            openSearchSelect={() => searchModelizeRef.current?.open()}
            openSearchMap={async () => {
              if (Platform.OS === 'android') {
                const permission = await requestLocationPermission();

                if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
                  return;
                }
              }
              mapModelizeRef.current?.open();
            }}
          />
          <SearchResultsListComponent />
        </ScrollView>
        <PostCodeSearchModelizer
          ref={postCodeModelizeRef}
          actionFunction={() => {
            searchLocations(true);
            postCodeModelizeRef.current?.close();
          }}
        />
        <MapModelizer ref={mapModelizeRef} />
        <SearchTreatementModelizer
          ref={searchModelizeRef}
          actionFunction={() => {
            searchLocations(true);
            searchModelizeRef.current?.close();
          }}
        />
        <DatePickerModelizer
          ref={dateSelectModelizeRef}
          actionFunction={() => {
            dateSelectModelizeRef.current?.close();
          }}
          onSetSelectedDate={(date) => {
            dispatch(
              SearchLocationsContainerActions.setSelectedDate({
                date: date.date,
              }),
            );
          }}
          onSetEndTimeDate={(date) => {
            dispatch(SearchLocationsContainerActions.setEndTimeDate(date));
          }}
          onSetStartTimeDate={(date) => {
            dispatch(SearchLocationsContainerActions.setStartTimeDate(date));
          }}
        />

        <FiltersModelizer
          actionFunction={() => {
            searchLocations(true);
            filtersModelizeRef.current?.close();
          }}
          ref={filtersModelizeRef}
        />
      </SafeAreaView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchBoxContainer: {
    backgroundColor: theme.colors.backgroundDarker,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.s,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    paddingVertical: Platform.OS === 'ios' ? theme.space.s : 0,
  },
  searchBox: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: '#ffffff70',
    borderRadius: theme.space.xxs,
    paddingHorizontal: theme.space.s,
  },
  timeInputText: {
    fontSize: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    flex: 1,
  },
  searchInput: {
    flex: 1,
    alignItems: 'center',
    textAlignVertical: 'center',
    fontSize: 14,

    textAlign: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
}));
export interface ILocationsSearchScreenProps {
  route: {
    params: { selectedSection: IServicesSection; icon?: boolean };
  };
}
export default LocationsSearchScreen;
