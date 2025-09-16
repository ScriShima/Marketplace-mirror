import { StyleSheet, FlatList, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import LocationCardComponent from 'screens/ExploreScreen/components/LocationCardComponent';
import LocationsLoader from 'screens/ExploreScreen/components/LocationsLoader';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import {
  ILocationsList,
  LocationsContainerState,
} from 'containers/LocationsContainer/slice/types';
import {
  ISectionsCategoryMap,
  ISectionsMap,
} from 'containers/ServicesContainer/slice/types';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useFocusEffect } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
export type LocationWithCategory = {
  category: string;
  section_id: string;
  category_id: string;
  locations: ILocationsList;
};

export default function LocationMapSearchComponent({
  discounted,
}: {
  discounted?: boolean;
}) {
  const theme = useTheme();
  const dispatch = useDispatch();

  const {
    selectors: ServicesContainerSelectors,
    actions: ServicesContainerActions,
  } = useServicesContainerSlice();
  const { actions, selectors } = useLocationsContainerSlice();
  const [locations, setLocations] = useState<LocationWithCategory[]>([]);

  const { actions: navigationActions } = useNavigationProviderSlice();
  const sections = useSelector(
    ServicesContainerSelectors.servicesSections,
  ) as ILocationsList;
  const locationsMap = useSelector(ServicesContainerSelectors.locationsMap) as {
    items: ISectionsMap[];
  };
  const myLocation = useSelector(
    selectors.myLocation,
  ) as LocationsContainerState['myLocation'];

  const locationsByCategory = useSelector(
    selectors.locationsByCategory,
  ) as ILocationsList;
  const loading = useSelector(
    selectors.loading,
  ) as LocationsContainerState['loading'];

  //   useEffect(() => {
  //     dispatch(
  //       ServicesContainerActions.getServicesSections({}), // here we are getting sections
  //     );
  //   }, [myLocation]);
  useEffect(() => {
    // const sectionsIds = sections?.map((item) => item.id);
    dispatch(
      ServicesContainerActions.getLocationsMap({
        // sections: sectionsIds,
        discounted_only: discounted,
      }), // here we are getting categories (should be sectionsIds)
    );
  }, []);

  useEffect(() => {
    const test = locationsMap.items?.reduce((acc, section) => {
      const res = section.categories.reduce((acc, category) => {
        let final: ISectionsCategoryMap = {};

        final.category = category.title;
        final.category_id = category.id;
        final.section_id = category.section_id;

        const locations = category.locations.items;

        if (locations.length) {
          final.locations = locations.filter(
            (item) => item.services?.length > 0,
          );
          acc.push(final);
        }

        return acc;
      }, [] as ISectionsCategoryMap[]);
      if (res.length) acc.push(res);
      return acc;
    }, [] as ISectionsCategoryMap[][]);

    const concatedLocations = [].concat.apply([], test);
    setLocations(concatedLocations);
  }, [locationsMap]);

  const showMoreCard = {
    id: '-1',
  };

  return (
    <>
      {locations.length
        ? locations.map((item) => {
            if (!item.category) return null;
            return (
              <View key={`${item.category}`}>
                <FormattedMessage
                  style={{
                    padding: theme.space.s,
                    paddingTop: 0,
                    fontWeight: 'bold',
                  }}>
                  {item.category}
                </FormattedMessage>
                <FlatList
                  horizontal
                  contentContainerStyle={{}}
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => `${item.id}-${item.category}`}
                  data={[...item.locations]
                    .sort((a, b) => {
                      return (
                        (Number(b.price_rating) || 0) -
                        (Number(a.price_rating) || 0)
                      );
                    })
                    .concat(item.locations.length < 9 ? [showMoreCard] : [])}
                  renderItem={({ item: location }) => (
                    <>
                      {location.id !== '-1' ? (
                        <LocationCardComponent location={location} />
                      ) : (
                        <View
                          style={{
                            marginVertical: 10,
                            paddingHorizontal: 10,
                          }}>
                          <TouchableOpacity
                            onPress={() =>
                              dispatch(
                                navigationActions.navigate({
                                  screen:
                                    SCREENS.LOCATIONS_BY_CATEGORY_SCREEN as never,
                                  params: {
                                    section_id: Number(item.section_id),
                                    category_id: Number(item.category_id),
                                  },
                                }),
                              )
                            }
                            style={{
                              flexDirection: 'column',
                              borderRadius: 10,
                              backgroundColor: theme.colors.background,
                              ...theme.defaultShadow,
                              height: 257,
                            }}>
                            <View
                              style={{
                                padding: 8,
                                width: '100%',
                                flex: 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                              <FormattedMessage
                                style={{
                                  color: theme.colors.secondary,
                                  fontWeight: '700',
                                  fontSize: 16,
                                  paddingVertical: 8,
                                  width: 200,
                                  textAlign: 'center',
                                }}>
                                {translate(
                                  messages.open.scope,
                                  messages.open.options,
                                )}
                                {'\n'}
                                {item.category}
                              </FormattedMessage>
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    </>
                  )}
                />
              </View>
            );
          })
        : (loading.locationsByMap ||
            loading.locations ||
            loading.locationsByCategory) && <LocationsLoader></LocationsLoader>}
    </>
  );
}

const styles = StyleSheet.create({});
