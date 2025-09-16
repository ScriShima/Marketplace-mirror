import React, { useEffect, useState } from 'react';

import { View, FlatList, Text } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';

import { ILocationsList } from 'containers/LocationsContainer/slice/types';
import LocationCardComponent from '../LocationCardComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';
import { translate } from 'i18n';
import { loadState } from 'utils/localStorage';
import { useFocusEffect } from '@react-navigation/native';

const RecentlyViewed: React.FC<IRecentlyViewedProps> = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const styles = makeStyles();
  const { actions, selectors } = useLocationsContainerSlice();
  const recentlyViewed = useSelector(selectors.recentlyViewedLocations);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      loadState('recentlyViewed').then((res) => {
        if (!res) return;
        setRecentlyViewedIds(res.filter((item) => !!item));
        dispatch(
          actions.getRecentlyViewedLocations({
            location_id: res.filter((item) => !!item),
          }),
        );
      });
    }, []),
  );

  let recentlyViewedFiltered = [];
  if (recentlyViewed)
    recentlyViewedFiltered = Object.values(recentlyViewed)
      ?.sort((a: any, b: any) => {
        if (!a || !b) return 0;
        recentlyViewedIds.indexOf(a.id) - recentlyViewedIds.indexOf(b.id);
      })
      .filter((item) => item?.id);

  if (recentlyViewedFiltered?.length)
    return (
      <View>
        <FormattedMessage
          style={{ padding: theme.space.s, fontWeight: 'bold' }}>
          {`${translate(
            messages.recentlyViewed.scope,
            messages.recentlyViewed.options,
          )}`}
        </FormattedMessage>
        <FlatList
          horizontal
          contentContainerStyle={{}}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          data={recentlyViewedFiltered}
          renderItem={({ item: location }) => (
            <LocationCardComponent location={location} />
          )}
        />
      </View>
    );

  return null;
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
}));
export interface IRecentlyViewedProps {}
export default RecentlyViewed;
