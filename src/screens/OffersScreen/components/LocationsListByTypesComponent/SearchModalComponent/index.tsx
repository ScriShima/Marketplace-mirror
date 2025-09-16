import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  ILocation,
  ILocationsList,
} from 'containers/LocationsContainer/slice/types';
import { Rating } from 'react-native-ratings';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SuggestionsBlock from 'components/suggestionsBlock';
import PromocodesListComponent from 'screens/PromoCodesScreen/PromocodesListComponent';
import StarBlock from 'components/RatingBlock';

const SearchModalComponent: React.FC<ISearchModalComponentProps> = ({
  onSetText,
  inputValue,
  goToSearch,
  noEmpty = true,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const timeout = useRef<NodeJS.Timeout | any>(null);

  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { selectors, actions } = useLocationsContainerSlice();
  // const [locations, setLocations] = useState([]);
  const locations = useSelector(selectors.searchLocations) as ILocationsList;
  const {
    selectors: searchLocationsSelectors,
    actions: searchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();
  const searchHistory = useSelector(
    searchLocationsSelectors.searchHistory,
  ) as Array<string>;

  function handleSearch() {
    timeout.current && clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      dispatch(
        searchLocationsContainerActions.setSearchText({
          text: inputValue || '',
        }),
      );

      dispatch(
        actions.searchLocations({
          refresh: true,
          limit: 100,
          search_treatment: inputValue || '',
          only_offers: 0,
        }),
      );
    }, 1000);
  }

  useEffect(() => {
    handleSearch();
  }, [inputValue]);

  function goToLocation(item: ILocation) {
    dispatch(
      searchLocationsContainerActions.persistSearchHistory({
        text: inputValue || '',
      }),
    );
    dispatch(
      currentBookingActions.setLocation({
        location: item,
      }),
    );
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: {
          location_id: item.id,
          services: item.services,
        },
      }),
    );
  }
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        style={{
          flexDirection: 'row',
        }}>
        {searchHistory.map((searchText, index) => (
          <TouchableOpacity
            style={[styles.postCodeContainer]}
            key={searchText + index}
            onPress={() => {
              dispatch(
                searchLocationsContainerActions.setSearchText({
                  text: searchText || '',
                }),
              );
              onSetText(searchText || '');
              goToSearch && goToSearch();
            }}>
            <FormattedMessage>{searchText}</FormattedMessage>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <SuggestionsBlock
        actionFunction={(str) => {
          dispatch(
            searchLocationsContainerActions.setSearchText({
              text: str || '',
            }),
          );
          onSetText(str || '');
          goToSearch && goToSearch();
        }}
        inputValue={inputValue || ''}></SuggestionsBlock>
      {!!locations.items.length ? (
        <>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.mainTitle}
            {...messages.searchresults}></FormattedMessage>

          <FlatList
            pointerEvents="auto"
            data={locations.items}
            renderItem={({ item }) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  goToLocation(item);
                }}
                style={styles.locationBlock}>
                <FormattedMessage
                  customFontFamily="POPPINS_BOLD"
                  style={styles.locationTitle}>
                  {item.title}
                </FormattedMessage>
                <FormattedMessage style={styles.locationAddress}>
                  {item.address}
                </FormattedMessage>
                <View style={styles.ratingsContainer}>
                  <FormattedMessage style={styles.starsCount}>
                    {parseInt(item.rating || '0').toFixed(1)}
                  </FormattedMessage>

                  <StarBlock
                    imageSize={16}
                    rating={parseInt(item.rating || '0')}
                    noNumber={true}
                  />
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      ) : (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 30,
          }}>
          <MaterialIcons name="local-offer" size={75} color="#283346" />
          <FormattedMessage
            style={{
              fontWeight: '700',
              fontSize: 20,
              width: '80%',
              textAlign: 'center',
            }}
            {...messages.noOffers}></FormattedMessage>
        </View>
      )}
      {/* <FormattedMessage
        customFontFamily="POPPINS_BOLD"
        style={styles.mainTitle}
        {...messages.promocodesToUse}></FormattedMessage>
      <View>
        <PromocodesListComponent />
      </View> */}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  mainTitle: {
    fontSize: theme.fontSizes.h2.md,
  },
  locationBlock: {
    borderBottomWidth: 1,
    paddingBottom: theme.space.xs,
    marginBottom: theme.space.xs,

    borderBottomColor: 'gray',
  },
  container: {
    paddingHorizontal: theme.space.s,
  },
  locationTitle: { fontSize: theme.fontSizes.medium },
  locationAddress: {},
  locationReviewsBlock: {},
  starsCount: {
    color: '#f1c40f',
    fontSize: theme.fontSizes.medium,
    fontWeight: '700',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewsCount: {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    flex: 1,
    flexWrap: 'wrap',
    marginLeft: 6,
  },
  ratingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postCodeContainer: {
    padding: theme.space.s,
    margin: theme.space.xxs,
    paddingVertical: theme.space.xxs,
    paddingHorizontal: theme.space.s,
    borderRadius: 50,
    borderColor: `${theme.colors.primary}80`,
    borderWidth: 1,
    backgroundColor: `${theme.colors.primary}20`,
  },
}));
export interface ISearchModalComponentProps {
  onSetText: (text: string) => void;
  inputValue?: string;
  goToSearch?: () => void;
  noEmpty?: boolean;
  locations: ILocationsList;
}
export default React.memo(SearchModalComponent);
