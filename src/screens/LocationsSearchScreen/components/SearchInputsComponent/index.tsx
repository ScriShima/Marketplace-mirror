import useTheme from 'hooks/useTheme';
import React from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/LocationsSearchScreen/messages';

import { useDispatch, useSelector } from 'react-redux';
import { usePostCodeContainerSlice } from 'containers/PostCodeContainer/slice';

import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';

import {
  IPopularTreatement,
  IServicesSection,
} from 'containers/ServicesContainer/slice/types';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';

const SearchInputsComponent: React.FC<ISearchInputsComponentProps> = ({
  opendateSelect,
  openPostCodesSelect,
  openFiltersSelect,
  openSearchSelect,
  openSearchMap,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions: postCodeContainerActions } = usePostCodeContainerSlice();

  const {
    actions: SearchLocationsContainerActions,
    selectors: SearchLocationsContainerSelectors,
  } = useSearchLocationsContainerSlice();

  const selectedPostCode = useSelector(
    SearchLocationsContainerSelectors.selectedPostCode,
  ) as string;
  const selectedPopularTreatement = useSelector(
    SearchLocationsContainerSelectors.selectedPopularTreatement,
  ) as IPopularTreatement;
  const selectedSection = useSelector(
    SearchLocationsContainerSelectors.selectedSection,
  ) as IServicesSection;
  const selectedSections = useSelector(
    SearchLocationsContainerSelectors.selectedSections,
  ) as IServicesSection[];
  const selectedDate = useSelector(
    SearchLocationsContainerSelectors.selectedDate,
  ) as string[];

  const searchString = useSelector(
    SearchLocationsContainerSelectors.searchString,
  ) as string;

  const navigation = useNavigation();
  return (
    <>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={{ justifyContent: 'space-between' }}>
        <View>
          {/* <View>
          <View style={[styles.searchBox]}>
            <TouchableOpacity
              style={{
                justifyContent: 'center',
                // backgroundColor: 'blue',
                height: '100%',
                paddingHorizontal: theme.space.s,
                position: 'absolute',
                zIndex: 1000,
                left: 0,
              }}
              onPress={() => {
                navigation.goBack();
              }}>
              <Ionicons name="arrow-back" size={25} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.searchInput}
              onPress={() => {
                dispatch(
                  SearchLocationsContainerActions.setSearchText({ text: '' }),
                );

                openSearchSelect();
              }}>
              {searchString != '' ? (
                <FormattedMessage style={styles.timeInputText}>
                  {searchString}
                </FormattedMessage>
              ) : (
                <FormattedMessage
                  style={styles.timeInputText}
                  {...messages.ByTreatmentVenue}
                />
              )}
            </TouchableOpacity>
          </View>
        </View> */}
        </View>

        <View style={styles.headerIconRow}>
          <TouchableOpacity
            onPress={opendateSelect}
            style={[styles.headerIconContainer]}>
            <MaterialCommunityIcons
              name="calendar"
              size={25}
              style={styles.headerIconColor}
            />
            <>
              {!!selectedDate.length ? (
                selectedDate.map((item) => (
                  <FormattedMessage style={[styles.timeInputText]}>
                    {item === '0'
                      ? format(new Date(), 'dd MMMM yyyy')
                      : format(new Date(item), 'dd MMMM yyyy')}
                    {/* {format(new Date(item), 'dd MMMM yyyy')} */}
                  </FormattedMessage>
                ))
              ) : (
                <FormattedMessage
                  style={[styles.timeInputText]}
                  {...messages.anyTime}></FormattedMessage>
              )}
            </>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              openFiltersSelect();
            }}
            style={styles.headerIconContainer}>
            <Ionicons name="options" style={styles.headerIconColor} size={30} />
            {
              <>
                {selectedSection || selectedPopularTreatement ? (
                  <FormattedMessage numberOfLines={1} style={{ maxWidth: 150 }}>
                    {selectedPopularTreatement?.tag}
                    {selectedSections
                      .map((item) => item?.title)
                      .join(', ')}{' '}
                  </FormattedMessage>
                ) : (
                  <FormattedMessage
                    style={[
                      styles.headerIconColor,
                      { paddingLeft: theme.space.xs },
                    ]}
                    {...messages.filters}
                  />
                )}
              </>
            }
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              dispatch(postCodeContainerActions.initPostCodes({}));
              openPostCodesSelect();
            }}
            style={[styles.headerIconContainer]}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={25}
              style={styles.headerIconColor}
            />

            <View style={styles.searchInput}>
              {selectedPostCode != '' ? (
                <FormattedMessage style={styles.timeInputText}>
                  {selectedPostCode}
                </FormattedMessage>
              ) : (
                <FormattedMessage
                  style={styles.timeInputText}
                  {...messages.location}
                />
              )}
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerIconContainer}
            onPress={() => {
              dispatch(
                SearchLocationsContainerActions.setSearchText({ text: '' }),
              );

              openSearchMap();
            }}>
            <Feather
              color={theme.colors.textColor}
              name={'map'}
              size={25}
              style={{ marginRight: theme.space.xxs }}
            />

            <FormattedMessage
              style={styles.headerIconColor}
              {...messages.searchMap}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchIcon: {
    marginLeft: theme.space.s,
  },
  searchBox: {
    marginVertical: theme.space.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff70',
    // backgroundColor: '#ffffff70',
    borderRadius: theme.space.xxs,
    marginHorizontal: theme.space.s,
    paddingVertical: theme.space.xs,
  },
  searchInput: {
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    textAlignVertical: 'center',
    fontSize: 14,

    textAlign: 'center',
    flexDirection: 'row',
  },
  icon: {
    fontSize: 24,
    textAlignVertical: 'center',
  },
  timeInputText: {
    fontSize: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    marginLeft: theme.space.xs,
  },

  headerIconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.space.s,
    backgroundColor: theme.colors.background,
    paddingVertical: theme.space.xs,
  },
  headerIconContainer: {
    backgroundColor: theme.colors.backgroundDarker,
    marginRight: theme.space.l,
    borderRadius: theme.space.s,
    paddingVertical: theme.space.xxs,
    paddingHorizontal: theme.space.xs,

    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconColor: {
    color: theme.colors?.text?.primary,
  },
  searchResultsText: {
    paddingHorizontal: theme.space.s,
    fontSize: theme.fontSizes.medium,
  },
  postCodeContainer: { padding: theme.space.s },
}));

export interface ISearchInputsComponentProps {
  opendateSelect: () => void;
  openPostCodesSelect: () => void;
  openFiltersSelect: () => void;
  openSearchSelect: () => void;
  openSearchMap: () => void;
}
export default SearchInputsComponent;
