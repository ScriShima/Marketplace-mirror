import React from 'react';

import { View, FlatList, Text } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';

import { ILocationsList } from 'containers/LocationsContainer/slice/types';
import LocationCardComponent from '../LocationCardComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';
import { useTopRatedLocationsSlice } from 'containers/TopRatedLocations/slice';
import { ITopRatedLocations } from 'containers/TopRatedLocations/slice/types';
import { translate } from 'i18n';

const TopRatedLocations: React.FC<ITopRatedLocationsProps> = () => {
  const theme = useTheme();
  const styles = makeStyles();

  const { selectors: topRatedLocationsSelectors } = useTopRatedLocationsSlice();
  const topRatedLocations = useSelector(
    topRatedLocationsSelectors.topRatedLocations,
  ) as ITopRatedLocations;
  const locationsTypes = useSelector(
    topRatedLocationsSelectors.locationsTypes,
  ) as Array<string>;

  const capitalise = (text: string) => {
    return text.length > 0
      ? `${text.charAt(0).toLocaleUpperCase()}${text.substring(1)}`
      : text;
  };
  return (
    <View>
      {locationsTypes?.map((type) => {
        return (
          <>
            {(topRatedLocations?.get(type)?.locations || []).length > 0 ? (
              <View key={type}>
                <FormattedMessage
                  style={{ padding: theme.space.s, fontWeight: 'bold' }}>
                  {`${translate(
                    messages.topRated.scope,
                    messages.topRated.options,
                  )} ${capitalise(type)}`}
                </FormattedMessage>
                <FlatList
                  horizontal
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  data={topRatedLocations.get(type)?.locations}
                  renderItem={({ item: location }) => (
                    <>
                      <LocationCardComponent location={location} />
                    </>
                  )}
                />
              </View>
            ) : (
              <></>
            )}
          </>
        );
      })}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
}));
export interface ITopRatedLocationsProps {}
export default TopRatedLocations;
