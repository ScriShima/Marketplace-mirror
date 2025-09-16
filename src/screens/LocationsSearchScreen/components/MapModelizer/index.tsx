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
import HomeMap from './HomeMap';

export const MapModelizer = forwardRef(
  ({ actionFunction }: { actionFunction?: () => void }, ref) => {
    const modalizeRef = useRef(null);
    const combinedRef = useCombinedRefs(ref, modalizeRef);

    const dispatch = useDispatch();

    const theme = useTheme();
    const styles = makeStyles();

    const {
      actions: SearchLocationsContainerActions,
      selectors: SearchLocationsContainerSelectors,
    } = useSearchLocationsContainerSlice();

    const { selectors: locationsContainerSelectors } =
      useLocationsContainerSlice();

    const searchString = useSelector(
      SearchLocationsContainerSelectors.searchString,
    ) as string;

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

    const [inputValue, setIputValue] = useState<string>('');

    function closeMap() {
      combinedRef.current.close();
    }

    return (
      <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        scrollViewProps={{ contentContainerStyle: { height: '100%' } }}
        ref={combinedRef}
        // HeaderComponent={
        //   <View style={styles.header}>
        //     <TextInput
        //       placeholder={translate(
        //         messages.search.scope,
        //         messages.search.options,
        //       )}
        //       style={{ paddingVertical: theme.space.s }}
        //       onChangeText={(text) => {
        //         setIputValue(text);
        //       }}
        //       onEndEditing={(text) => {
        //         dispatch(
        //           // to mapSearch
        //           SearchLocationsContainerActions.setSearchText({
        //             text: inputValue,
        //           }),
        //         );
        //       }}
        //     />
        //   </View>
        // }
      >
        <HomeMap closeMap={closeMap}></HomeMap>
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

export default MapModelizer;
