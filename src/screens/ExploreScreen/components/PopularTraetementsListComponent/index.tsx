import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IPopularTreatementList } from 'containers/ServicesContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';

const PopularTraetementsListComponent: React.FC<
  IPopularTraetementsListComponentProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();

  const dispatch = useDispatch();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const {
    selectors: servicesContainerSelectors,
    actions: servicesContainerActions,
  } = useServicesContainerSlice();

  const {
    selectors: searchLocationsContainerSelectors,
    actions: searchLocationsContainerActions,
  } = useSearchLocationsContainerSlice();

  const popularTreatements = useSelector(
    servicesContainerSelectors.popularTreatements,
  ) as IPopularTreatementList;

  return (
    <>
      <View>
        <FormattedMessage
          {...messages.poplartreatmens}
          style={{
            padding: theme.space.s,
            fontWeight: 'bold',
          }}></FormattedMessage>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={popularTreatements}
          renderItem={({ item: popularTreatement }) => (
            <TouchableOpacity
              onPress={() => {
                dispatch(
                  searchLocationsContainerActions.setSelectedPopularTreatment({
                    popularTreatement,
                  }),
                );
                dispatch(
                  navigationProviderActions.navigate({
                    screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
                  }),
                );
              }}
              key={popularTreatement.tag}
              style={{
                margin: theme.space.xxs,
                paddingVertical: theme.space.xxs,
                paddingHorizontal: theme.space.s,
                borderRadius: 50,
                borderColor: `${theme.colors.primary}80`,
                borderWidth: 1,
                backgroundColor: `${theme.colors.primary}20`,
              }}>
              <FormattedMessage>{popularTreatement.tag}</FormattedMessage>
            </TouchableOpacity>
          )}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPopularTraetementsListComponentProps {}
export default PopularTraetementsListComponent;
