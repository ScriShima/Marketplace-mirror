import {
  StyleSheet,
  FlatList,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import LocationCardComponent from 'screens/ExploreScreen/components/LocationCardComponent';
import LocationsLoader from 'screens/ExploreScreen/components/LocationsLoader';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { ILocationsList } from 'containers/LocationsContainer/slice/types';
import {
  ISectionsCategoryMap,
  ISectionsMap,
  ServicesContainerState,
} from 'containers/ServicesContainer/slice/types';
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
  page,
  setPage,
}: {
  discounted?: boolean;
  page: number;
  setPage: (page: number) => void;
}) {
  const theme = useTheme();
  const dispatch = useDispatch();

  const {
    selectors: ServicesContainerSelectors,
    actions: ServicesContainerActions,
  } = useServicesContainerSlice();

  const [locations, setLocations] = useState<LocationWithCategory[]>([]);

  const { actions: navigationActions } = useNavigationProviderSlice();

  const locationsMap = useSelector(
    discounted
      ? ServicesContainerSelectors.locationsMapDiscounted
      : ServicesContainerSelectors.locationsMap,
  ) as ISectionsMap[];

  const loading = useSelector(
    ServicesContainerSelectors.loading,
  ) as ServicesContainerState['loading'];

  useFocusEffect(
    React.useCallback(() => {
      setPage(1);
      getData(true);
    }, []),
  );

  useEffect(() => {
    getData();
  }, [page]);

  function getData(refresh?: boolean) {
    dispatch(
      ServicesContainerActions.getLocationsMap({
        // sections: sectionsIds,
        refresh,
        discounted_only: discounted,
        categories_page: page,
        categories_limit: 10,
      }), // here we are getting categories (should be sectionsIds)
    );
  }

  useEffect(() => {
    const categoriesMap = [];
    const res = locationsMap.reduce((acc, category) => {
      let final: ISectionsCategoryMap = {};

      final.category = category.title;
      final.category_id = category.id;
      final.section_id = category.section_id;

      const locations = category.locations.items;

      if (locations.length) {
        final.locations = locations.filter((item) => item.services?.length > 0);
        acc.push(final);
      }

      return acc;
    }, [] as ISectionsCategoryMap[]);
    if (res.length) categoriesMap.push(res);

    const concatedLocations = [].concat.apply([], categoriesMap);
    setLocations(concatedLocations);
  }, [locationsMap]);

  const showMoreCard = {
    id: '-1',
  };

  const test = () => {
    return <></>;
  };
  // return null;

  const renderItem = useCallback(({ item }: { item: any }) => {
    const renderLocationItem = ({ item: location }: { item: any }) => (
      <>
        {location.id !== '-1' ? (
          <LocationCardComponent discounted={discounted} location={location} />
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
                    screen: SCREENS.LOCATIONS_BY_CATEGORY_SCREEN as never,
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
                  {translate(messages.open.scope, messages.open.options)}
                  {'\n'}
                  {item.category}
                </FormattedMessage>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </>
    );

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
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => `${item.id}-${item.category}`}
          data={[...item.locations]
            .sort((a, b) => {
              return (
                (Number(b.price_rating) || 0) - (Number(a.price_rating) || 0)
              );
            })
            .concat(item.locations.length > 10 ? [showMoreCard] : [])}
          renderItem={renderLocationItem}
        />
      </View>
    );
  }, []);

  return (
    <>
      {locations
        ?.filter((item) => item.locations.length > 0)
        .map((item, index) => {
          return (
            <View key={`${item.category_id}-${index}`}>
              {renderItem({ item })}
            </View>
          );
        })}
      <View style={{ marginBottom: 50 }}>
        {loading.locationsMap ? <ActivityIndicator size={'large'} /> : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({});
