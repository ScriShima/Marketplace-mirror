import React, { useEffect, useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';

const LocationsSearchComponent: React.FC<
  ILocationsSearchComponentProps
> = () => {
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const { actions: searchLocationsActions } =
    useSearchLocationsContainerSlice();

  const theme = useTheme();
  const styles = makeStyles();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(searchLocationsActions.rehydrateSearchHistory({}));
  }, []);

  const handleSearch = () => {
    dispatch(
      navigationProviderActions.navigate({
        screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
      }),
    );
    dispatch(
      searchLocationsActions.setOnlyOffers({
        onlyOffers: false,
      }),
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => {
          handleSearch();
        }}>
        <FormattedMessage
          {...messages.searchPlaceHolder}
          style={{
            flex: 1,
            paddingHorizontal: theme.space.s,
            color: '#15093E90',
          }}
        />
        <TouchableOpacity
          onPress={() => {
            handleSearch();
          }}>
          <AntDesign
            name="search1"
            style={{ padding: theme.space.s }}
            size={22}
            color={'#15093E90'}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
    backgroundColor: theme.colors.background,
  },

  searchBar: {
    backgroundColor: theme.colors.backgroundDarker,
    borderRadius: theme.space.xs,
    alignItems: 'center',
    flexDirection: 'row',
  },
}));
export interface ILocationsSearchComponentProps {}
export default LocationsSearchComponent;
