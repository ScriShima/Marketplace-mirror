import React, { useEffect, useState } from 'react';

import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';

import {
  ILocationsList,
  ILocationsContainerStateLoading,
} from 'containers/LocationsContainer/slice/types';
import LocationCardComponent from 'screens/ExploreScreen/components/LocationCardComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';
import JSONTree from 'react-native-json-tree';
import {
  ISectionsCategoryMap,
  IService,
} from 'containers/ServicesContainer/slice/types';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const SearchResultsListComponent: React.FC<
  ISearchResultsListComponentProps
> = () => {
  const theme = useTheme();
  const styles = makeStyles();

  const { actions, selectors } = useLocationsContainerSlice();
  const [normalizedLocations, setNormalizedLocations] = useState([]);
  // const [locations, setLocations] = useState([]);
  const locations = useSelector(selectors.searchLocations) as ILocationsList;

  const loading = useSelector(
    selectors.loading,
  ) as ILocationsContainerStateLoading;

  // useEffect(() => {
  //   if (locations) {
  //     if (
  //       typeof locations === 'object' &&
  //       locations !== null &&
  //       'items' in locations
  //     ) {
  //       const items = locations.items;
  //       let normalizedItems = [];

  //       if (Array.isArray(items)) {
  //         normalizedItems = items;
  //       } else if (typeof items === 'object' && items !== null) {
  //         normalizedItems = Object.values(items);
  //       }

  //       setNormalizedLocations(
  //         Object.values(locations?.items || {}).map((location) => {
  //           if (typeof location === 'object' && location !== null) {
  //             return { ...location };
  //           }
  //           return location;
  //         }),
  //       );
  //     }
  //   }
  // }, [locations]);

  // useEffect(() => {
  //   const test = searchLocations?.reduce((acc, section) => {
  //     const res = section.categories.reduce((acc, category) => {

  //       return acc;
  //     }, [] as ISectionsCategoryMap[]);

  //   }, [] as ISectionsCategoryMap[][]);
  //   const concatedLocations = [].concat.apply([], test);
  //   setLocations(concatedLocations);
  // }, [searchLocations])
  return (
    <View>
      {/* <JSONTree hideRoot data={{ locationsByType }} /> */}
      {locations?.items.length > 0 ? (
        <View>
          <FormattedMessage
            style={{ padding: theme.space.s, fontWeight: 'bold' }}
            {...messages.results}></FormattedMessage>
          {locations?.items
            .filter(
              (v: { id: any }, i: any, a: any[]) =>
                a.findIndex((v2: { id: any }) => v2.id === v.id) === i,
            )
            .map(
              (location: {
                id: any;
                tags?: any;
                business_alias?: string | null;
                location_id?: string | null;
                title?: string | null;
                company_name?: string | null;
                avatar?: string;
                description?: string | null;
                about_us?: string | null;
                address?: string | null;
                address2?: string | null;
                post_code?: string | null;
                city?: string | null;
                state?: string | null;
                email?: string | null;
                phone?: string | null;
                price_rating?: string | null;
                type?: string | null;
                is_deleted?: string | null;
                public?: string | null;
                rating?: string | null;
                review_count?: string | null;
                service_count?: string | null;
                marketplace_salon?: string | null;
                close_date?: string | null;
                time_zone?: string | null;
                client_id?: string | null;
                server_id?: string | null;
                open_time?: string | null;
                close_time?: string | null;
                pictures?: string[] | undefined;
                services?: IService[] | undefined;
                geo?: { lat: number; lon: number } | undefined;
                latitude?: number | undefined;
                longitude?: number | undefined;
                category?: string;
              }) => (
                <>
                  <LocationCardComponent
                    location={location}
                    key={location.id}
                  />
                </>
              ),
            )}
        </View>
      ) : loading.searchLocations ? (
        <ActivityIndicator
          style={{ padding: theme.space.s }}
          size={'large'}></ActivityIndicator>
      ) : (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: 100,
          }}>
          <MaterialCommunityIcons
            name="magnify-remove-outline"
            size={75}
            color={theme.colors.secondary}
          />
          <FormattedMessage
            style={{ fontWeight: '600', fontSize: 20 }}
            {...messages.noResultsFound}></FormattedMessage>
        </View>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
}));
export interface ISearchResultsListComponentProps {}
export default SearchResultsListComponent;
