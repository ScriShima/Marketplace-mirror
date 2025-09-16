import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { TextInput } from 'react-native-gesture-handler';
import { Modalize } from 'react-native-modalize';
import { translate } from 'i18n';
import messages from 'screens/LocationsSearchScreen/messages';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { IMarketPlaceTagsList } from 'containers/LocationsContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCombinedRefs } from 'utils/useCombinedRefs';
import SuggestionsBlock from 'components/suggestionsBlock';
import SearchModalComponent from 'screens/OffersScreen/components/LocationsListByTypesComponent/SearchModalComponent';
import { SCREENS } from 'navigators/constants';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';

export const SearchTreatementModelizer = forwardRef(
  ({ actionFunction }: { actionFunction: () => void }, ref) => {
    const modalizeRef = useRef(null);
    const combinedRef = useCombinedRefs(ref, modalizeRef);
    const timeout = useRef<NodeJS.Timeout | any>(null);

    const [locationText, setLocationText] = useState('');

    const dispatch = useDispatch();

    const theme = useTheme();
    const styles = makeStyles();
    const { actions: navigationActions } = useNavigationProviderSlice();

    const {
      actions: SearchLocationsContainerActions,
      selectors: SearchLocationsContainerSelectors,
    } = useSearchLocationsContainerSlice();

    const { selectors: locationsContainerSelectors } =
      useLocationsContainerSlice();

    const searchString = useSelector(
      SearchLocationsContainerSelectors.searchString,
    ) as string;
    const [inputValue, setInputValue] = useState<string>(searchString || '');

    const marketPlaceTagsList = useSelector(
      locationsContainerSelectors.marketplaceTags,
    ) as IMarketPlaceTagsList;

    const {
      selectors: searchLocationsSelectors,
      actions: searchLocationsActions,
    } = useSearchLocationsContainerSlice();
    const searchHistory = useSelector(
      searchLocationsSelectors.searchHistory,
    ) as Array<string>;

    function onChangeLocationText(text: string) {
      setLocationText(text);

      timeout.current && clearTimeout(timeout.current);
      timeout.current = setTimeout(() => {
        dispatch(
          SearchLocationsContainerActions.setLocationSearch({
            text: text,
          }),
        );
      }, 1000);
    }

    return (
      <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        ref={combinedRef}
        HeaderComponent={
          <View style={styles.header}>
            <TextInput
              placeholder={translate(
                messages.searchPlaceHolder.scope,
                messages.searchPlaceHolder.options,
              )}
              style={{ paddingVertical: theme.space.s }}
              onChangeText={(text) => {
                setInputValue(text);
              }}
              onEndEditing={() => {
                dispatch(
                  SearchLocationsContainerActions.setSearchText({
                    text: inputValue,
                  }),
                );
                actionFunction();
              }}
              value={inputValue}
            />
          </View>
        }>
        <></>
        <SearchModalComponent
          goToSearch={() =>
            dispatch(
              navigationActions.navigate({
                screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
              }),
            )
          }
          inputValue={inputValue}
          onSetText={(text) => setInputValue(text)}
          noEmpty
          locations={[]}
        />
      </Modalize>
    );
  },
);

const makeStyles = makeStyleSheet((theme) => ({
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
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
}));

export default SearchTreatementModelizer;
