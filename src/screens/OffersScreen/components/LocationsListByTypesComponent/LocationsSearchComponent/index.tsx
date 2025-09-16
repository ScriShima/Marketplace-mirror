import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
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

const LocationsSearchComponent: React.FC<ILocationsSearchComponentProps> = ({
  handleSearch,
  onFocus,
  onCancel,
  keyword,
  onPress,
}) => {
  const { actions: SearchLocationsContainerActions } =
    useSearchLocationsContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const timeout = useRef<NodeJS.Timeout | any>(null);

  const theme = useTheme();
  const styles = makeStyles();
  const [localKeyword, setLocalKeyword] = useState('');
  const [focused, setFocused] = useState(false);
  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();

  useEffect(() => {
    timeout.current && clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      handleSearch(localKeyword);
      dispatch(
        SearchLocationsContainerActions.persistSearchHistory({
          text: localKeyword,
        }),
      );
    }, 200);
  }, [localKeyword]);

  useEffect(() => {
    setLocalKeyword(keyword);
  }, [keyword]);

  const {
    selectors: searchLocationsSelectors,
    actions: searchLocationsActions,
  } = useSearchLocationsContainerSlice();
  const searchHistory = useSelector(
    searchLocationsSelectors.searchHistory,
  ) as Array<string>;

  return (
    <>
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <TextInput
            onSubmitEditing={() =>
              dispatch(
                navigationActions.navigate({
                  screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                  params: { icon: true },
                }),
              )
            }
            onFocus={() => {
              onFocus?.();
              // setFocused(true);
            }}
            value={localKeyword}
            onChangeText={(value) => {
              setLocalKeyword(value);
              setFocused(true);
            }}
            style={{
              color: theme.colors.textColor,
              padding: 10,
              width: '80%',
            }}
            placeholder={translate(
              messages.searchPlaceHolder.scope,
              messages.searchPlaceHolder.options,
            )}
            placeholderTextColor="grey"
            editable
          />
          <TouchableOpacity
            onPress={() => {
              if (onPress) return onPress();
              dispatch(
                navigationActions.navigate({
                  screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                  params: { icon: true },
                }),
              );
            }}>
            <FontAwesome
              name="search"
              style={{ padding: 15 }}
              size={20}
              color={theme.colors.secondary}
            />
          </TouchableOpacity>
        </View>
        {!!onCancel && !!localKeyword && (
          <TouchableOpacity
            onPress={() => {
              onCancel();
              setFocused(false);
            }}>
            <FormattedMessage {...messages.cancel}></FormattedMessage>
          </TouchableOpacity>
        )}
      </View>
      {/* {searchHistory && searchHistory.length > 0 && (
        <View
          style={{
            backgroundColor: theme.colors.background,
            borderBottomLeftRadius: theme.space.s,
            borderBottomRightRadius: theme.space.s,
            marginHorizontal: theme.space.s,
            marginBottom: theme.space.s,
          }}>
          <FormattedMessage
            {...messages.latestSearch}
            style={{
              fontWeight: 'bold',
              paddingVertical: theme.space.s,
            }}></FormattedMessage>
          <View
            style={{
              flexDirection: 'row',
            }}>
            {searchHistory.map((searchText, index) => (
              <TouchableOpacity
                key={searchText + index}
                onPress={() => {
                  setKeyword(searchText);
                  dispatch(
                    SearchLocationsContainerActions.setSearchText({
                      text: searchText,
                    }),
                  );
                  dispatch(
                    navigationProviderActions.navigate({
                      screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                    }),
                  );
                }}>
                <FormattedMessage style={{ paddingHorizontal: theme.space.xs }}>
                  {searchText}
                </FormattedMessage>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )} */}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  searchBarContainer: {
    backgroundColor: theme.colors.background,
    padding: theme.space.s,
    flexDirection: 'row',
    alignItems: 'center',
    height: 75,
    flex: 1,
  },
  searchBar: {
    borderRadius: theme.space.xs,
    backgroundColor: theme.colors.backgroundDarker,
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    justifyContent: 'space-between',

    marginRight: theme.space.s,
  },
}));
export interface ILocationsSearchComponentProps {
  handleSearch: (keyword: string) => void;
  onFocus?: () => void;
  onCancel: () => void;
  onPress?: () => void;
  keyword: string;
}
export default LocationsSearchComponent;
