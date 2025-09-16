import React from 'react';

import { View, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';

import { ILocationsList } from 'containers/LocationsContainer/slice/types';
import LocationCardComponent from '../LocationCardComponent';

const LocationsListComponent: React.FC<ILocationsListComponentProps> = () => {
  const theme = useTheme();
  const styles = makeStyles();

  const { actions, selectors } = useLocationsContainerSlice();
  const locations = useSelector(selectors.locations) as ILocationsList;

  return (
    <View>
      <FlatList
        contentContainerStyle={{ paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
        data={locations}
        renderItem={({ item: location }) => (
          <LocationCardComponent location={location} />
        )}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
}));
export interface ILocationsListComponentProps {}
export default LocationsListComponent;
